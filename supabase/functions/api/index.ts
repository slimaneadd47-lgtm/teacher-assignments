// منصة إسنادات الأساتذة — الواجهة الخلفية (Supabase Edge Function)
// نفس واجهة api_* التي كانت في Google Apps Script: POST { fn, args }
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false } },
);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const ROLES: Record<string, string> = { admin: "مدير", editor: "محرر", exams: "مسؤول الامتحانات", quran: "مشرف القرآن الكريم", activities: "مسؤولة الأنشطة اللاصفية", viewer: "مطّلع" };
const PROG_ROLES = ["quran", "activities"];   // يملآن «الخطة والبرامج» فقط
const SESSION_MS = 6 * 3600 * 1000;
const MAX_FAILS = 5, LOCK_MS = 10 * 60 * 1000;
const MAX_LOG = 3000;
const enc = new TextEncoder();

// ---------- أدوات ----------
async function hash_(salt: string, pw: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
const uuid = () => crypto.randomUUID();
const rand = (n: number) => (uuid() + uuid()).replace(/-/g, "").slice(0, n).toUpperCase();
const fail = (m: string) => { throw new Error(m); };
const iso = (v: string | null) => (v ? new Date(v).toISOString() : "");
const pubUser = (r: any) => ({ username: r.username, name: r.name, role: r.role, active: r.active, created: iso(r.created_at), last: iso(r.last_login), mustChange: !!r.must_change });
async function must<T>(p: PromiseLike<{ data: T; error: any }>): Promise<T> {
  const { data, error } = await p;
  if (error) throw new Error(error.message);
  return data;
}

// ---------- المصادقة ----------
async function auth_(token: string, roles?: string[]) {
  if (!token) fail("AUTH_REQUIRED");
  const { data } = await sb.rpc("app_auth", { p_token: token });
  const s = Array.isArray(data) ? data[0] : data;
  const drop = async () => { await sb.from("app_sessions").delete().eq("token", token); fail("AUTH_REQUIRED"); };
  if (!s || new Date(s.expires_at).getTime() < Date.now()) return await drop();
  let name = s.name, role = s.role;
  if (s.visit_id) {
    if (!s.visit_exp || new Date(s.visit_exp).getTime() < Date.now()) return await drop();
  } else {
    if (!s.user_active) return await drop();
    name = s.user_name; role = s.user_role;
  }
  // تجديد منزلق: لا نكتب إلا إذا مضى أكثر من 10 دقائق
  if (new Date(s.expires_at).getTime() - Date.now() < SESSION_MS - 600000)
    await sb.from("app_sessions").update({ name, role, expires_at: new Date(Date.now() + SESSION_MS).toISOString() }).eq("token", token);
  if (roles && !roles.includes(role)) fail("ليست لديك صلاحية لهذا الإجراء");
  return { u: s.username as string, name: name as string, role: role as string, visit: !!s.visit_id };
}

async function failsCheck(key: string, limit: number) {
  const { data } = await sb.from("app_login_fails").select("*").eq("key", key).maybeSingle();
  if (data && data.locked_until && new Date(data.locked_until).getTime() > Date.now() && data.count >= limit)
    fail("تجاوزتَ عدد المحاولات. أعد المحاولة بعد 10 دقائق.");
  return data && data.locked_until && new Date(data.locked_until).getTime() > Date.now() ? data.count : 0;
}
async function failsAdd(key: string, cur: number) {
  await sb.from("app_login_fails").upsert({ key, count: cur + 1, locked_until: new Date(Date.now() + LOCK_MS).toISOString() });
}

async function newSession(row: { username: string; name: string; role: string; visit_id?: string }) {
  await sb.from("app_sessions").delete().lt("expires_at", new Date().toISOString());
  const token = uuid() + uuid().replace(/-/g, "");
  await must(sb.from("app_sessions").insert({ ...row, token, expires_at: new Date(Date.now() + SESSION_MS).toISOString() }));
  return token;
}

const api: Record<string, (...a: any[]) => Promise<any>> = {
  async api_login(username: string, password: string) {
    const ip = (this as any).ip || "?";
    const uname = String(username || "").trim().toLowerCase();
    const key = "U_" + uname.slice(0, 40) + "|" + ip, ipKey = "IP_" + ip;
    const cur = await failsCheck(key, MAX_FAILS);
    const ipCur = await failsCheck(ipKey, 20);
    const { data: u } = await sb.from("app_users").select("*").eq("username", uname).maybeSingle();
    let ok = false, match = false;
    if (u) { match = (await hash_(u.salt, String(password || ""))) === u.hash; ok = match && u.active; }
    else await hash_("x", String(password || ""));
    if (u && match && !u.active) fail("هذا الحساب معطّل. راجع المدير.");
    if (!ok) { await failsAdd(key, cur); await failsAdd(ipKey, ipCur); fail("اسم المستخدم أو كلمة السر غير صحيحة"); }
    await sb.from("app_login_fails").delete().eq("key", key);
    const token = await newSession({ username: u.username, name: u.name, role: u.role });
    await sb.from("app_users").update({ last_login: new Date().toISOString() }).eq("username", u.username);
    return { token, user: pubUser(u) };
  },
  async api_logout(token: string) { await sb.from("app_sessions").delete().eq("token", token); return { ok: true }; },
  async api_session(token: string) {
    const s = await auth_(token);
    const { data: u } = s.visit ? { data: null } : await sb.from("app_users").select("must_change").eq("username", s.u).maybeSingle();
    return { username: s.u, name: s.name, role: s.role, mustChange: !!(u && u.must_change) };
  },

  async api_listUsers(token: string) {
    await auth_(token, ["admin"]);
    const rows = await must(sb.from("app_users").select("*").order("created_at"));
    return rows.map(pubUser);
  },
  async api_saveUser(token: string, u: any) {
    const me = await auth_(token, ["admin"]);
    const username = String(u.username || "").trim().toLowerCase();
    if (!/^[a-z0-9._-]{3,24}$/.test(username)) fail("اسم المستخدم: 3–24 حرفاً لاتينياً أو أرقاماً أو . _ -");
    if (!ROLES[u.role]) fail("دور غير صالح");
    const name = String(u.name || "").trim(); if (name.length < 2) fail("الاسم مطلوب");
    const pw = u.password ? String(u.password) : "";
    if (pw && pw.length < 6) fail("كلمة السر 6 أحرف على الأقل");
    const active = u.active !== false;
    const { data: ex } = await sb.from("app_users").select("*").eq("username", username).maybeSingle();
    if (ex) {
      if (ex.username === me.u && (u.role !== "admin" || !active)) fail("لا يمكنك إنزال دورك أو تعطيل حسابك");
      if (ex.role === "admin" && ex.active && (u.role !== "admin" || !active)) await ensureOtherAdmin(username);
      const patch: any = { name, role: u.role, active };
      if (pw) { patch.salt = uuid(); patch.hash = await hash_(patch.salt, pw); if (ex.username !== me.u) patch.must_change = true; }
      await must(sb.from("app_users").update(patch).eq("username", username));
    } else {
      if (!pw) fail("كلمة السر مطلوبة للمستخدم الجديد");
      const salt = uuid();
      await must(sb.from("app_users").insert({ username, name, role: u.role, salt, hash: await hash_(salt, pw), active, must_change: true }));
    }
    return { ok: true };
  },
  async api_deleteUser(token: string, username: string) {
    const me = await auth_(token, ["admin"]);
    const uname = String(username || "").toLowerCase();
    if (uname === me.u) fail("لا يمكنك حذف حسابك");
    const { data: ex } = await sb.from("app_users").select("role,active").eq("username", uname).maybeSingle();
    if (!ex) return { ok: true };
    if (ex.role === "admin" && ex.active) await ensureOtherAdmin(uname);
    await must(sb.from("app_users").delete().eq("username", uname));
    await sb.from("app_sessions").delete().eq("username", uname);
    return { ok: true };
  },
  async api_changePassword(token: string, oldPw: string, newPw: string) {
    const s = await auth_(token);
    if (String(newPw || "").length < 6) fail("كلمة السر الجديدة 6 أحرف على الأقل");
    const { data: u } = await sb.from("app_users").select("*").eq("username", s.u).maybeSingle();
    if (!u || (await hash_(u.salt, String(oldPw || ""))) !== u.hash) fail("كلمة السر الحالية غير صحيحة");
    const salt = uuid();
    if (String(newPw) === String(oldPw)) fail("اختر كلمة سر مختلفة عن الحالية");
    await must(sb.from("app_users").update({ salt, hash: await hash_(salt, String(newPw)), must_change: false }).eq("username", s.u));
    return { ok: true };
  },

  // ---------- زيارات المشرف ----------
  async api_createVisit(token: string, label: string, days: number) {
    const me = await auth_(token, ["admin"]);
    days = Math.max(1, Math.min(90, Number(days) || 7));
    const id = rand(6), secret = rand(10);
    await sb.from("app_visits").delete().lt("expires_at", new Date(Date.now() - 30 * 864e5).toISOString());
    const exp = Date.now() + days * 864e5;
    await must(sb.from("app_visits").insert({
      id, hash: await hash_("visit" + id, secret), label: String(label || "مشرف").slice(0, 60),
      expires_at: new Date(exp).toISOString(), created_by: me.name,
    }));
    return { id, code: id + "-" + secret, exp };
  },
  async api_listVisits(token: string) {
    await auth_(token, ["admin"]);
    const rows = await must(sb.from("app_visits").select("*").order("created_at", { ascending: false }));
    return rows.map((o: any) => ({
      id: o.id, label: o.label, exp: new Date(o.expires_at).getTime(), by: o.created_by,
      created: new Date(o.created_at).getTime(), uses: o.uses, last: o.last_used ? new Date(o.last_used).getTime() : 0,
    }));
  },
  async api_revokeVisit(token: string, id: string) {
    await auth_(token, ["admin"]);
    await sb.from("app_visits").delete().eq("id", String(id));
    await sb.from("app_sessions").delete().eq("visit_id", String(id));
    return { ok: true };
  },
  async api_visitLogin(code: string) {
    const key = "VISIT|" + ((this as any).ip || "?"), cur = await failsCheck(key, 15);
    const m = String(code || "").trim().toUpperCase().match(/^([A-Z0-9]{6})-([A-Z0-9]{10})$/);
    const { data: o } = m ? await sb.from("app_visits").select("*").eq("id", m[1]).maybeSingle() : { data: null };
    if (!o || new Date(o.expires_at).getTime() < Date.now() || (await hash_("visit" + m![1], m![2])) !== o.hash) {
      await failsAdd(key, cur); fail("رمز الزيارة غير صحيح أو منتهي");
    }
    await sb.from("app_visits").update({ uses: o.uses + 1, last_used: new Date().toISOString() }).eq("id", o.id);
    const name = "زائر — " + o.label, username = "visit:" + o.id;
    const token = await newSession({ username, name, role: "viewer", visit_id: o.id });
    return { token, user: { username, name, role: "viewer" } };
  },

  // ---------- أرشيف السنوات ----------
  async api_archiveSave(token: string, label: string, payload: string) {
    const me = await auth_(token, ["admin"]);
    const s = String(payload || "");
    if (!s || s.charAt(0) !== "{") fail("بيانات غير صالحة");
    const id = uuid().replace(/-/g, "").slice(0, 8);
    await must(sb.from("app_archives").insert({ id, label: String(label || "").slice(0, 80), created_by: me.name, size: s.length, payload: s }));
    return { id, parts: 1, size: s.length };
  },
  async api_archiveList(token: string) {
    await auth_(token, ["admin", "editor", "exams", "quran", "activities", "viewer"]);
    const rows = await must(sb.from("app_archives").select("id,label,created_at,created_by,size").order("created_at", { ascending: false }));
    return rows.map((r: any) => ({ id: r.id, label: r.label, at: new Date(r.created_at).getTime(), by: r.created_by, size: r.size }));
  },
  async api_archiveGet(token: string, id: string) {
    await auth_(token, ["admin", "editor", "exams", "quran", "activities", "viewer"]);
    const { data } = await sb.from("app_archives").select("payload").eq("id", String(id)).maybeSingle();
    if (!data) fail("الأرشيف غير موجود");
    return data!.payload;
  },
  async api_archiveDelete(token: string, id: string) {
    await auth_(token, ["admin"]);
    await must(sb.from("app_archives").delete().eq("id", String(id)));
    return { ok: true };
  },

  // ---------- البيانات ----------
  async api_getVersion(token: string) { await auth_(token); return (await getState()).version; },
  async api_versionInfo(token: string) {
    await auth_(token);
    const s = await getState();
    return { v: s.version, by: s.last_by || "", at: s.last_at ? new Date(s.last_at).getTime() : 0 };
  },
  async api_getData(token: string) {
    const me = await auth_(token);
    const s = await getState();
    let data = s.data;
    if (data && (me.role === "viewer" || PROG_ROLES.includes(me.role))) {
      data = { ...data, teachers: (data.teachers || []).map((t: any) => ({ ...t, phone: "", email: "", regNo: "" })) };
    }
    return JSON.stringify(data ? { empty: false, version: s.version, data } : { empty: true, version: s.version });
  },
  async api_saveData(token: string, payload: string, baseVersion: number, force: boolean) {
    const me = await auth_(token, ["admin", "editor", "exams", "quran", "activities"]);
    const st = await getState();
    if (!force && Number(baseVersion) !== st.version) return { ok: false, conflict: true, version: st.version };
    let d = JSON.parse(payload);
    if (me.role === "exams") {
      if (!st.data) fail("ليست لديك صلاحية: لم تُهيَّأ البيانات بعد");
      const sd = st.data;
      d = { meta: sd.meta, teachers: sd.teachers, levels: sd.levels, attachments: sd.attachments, exams: d.exams, qx: d.qx, plan: sd.plan, prog: sd.prog, env: d.env, extra: sd.extra, log: d.log };
    } else if (PROG_ROLES.includes(me.role)) {
      // مشرف القرآن / مسؤولة الأنشطة: يحفظان محطات الخطة والبرامج فقط، أما التواريخ المرجعية والتقويم الهجري فللمدير
      if (!st.data) fail("ليست لديك صلاحية: لم تُهيَّأ البيانات بعد");
      const sd = st.data, pp = d.prog || {};
      const prog = sd.prog ? { ...pp, inputs: sd.prog.inputs, hij: sd.prog.hij, hijri: sd.prog.hijri } : pp;
      d = { ...sd, prog, log: d.log };
    } else if (me.role !== "admin") {
      d.meta = (st.data && st.data.meta) || {};
      d.prog = st.data ? st.data.prog : d.prog;   // المحرّر لا يعدّل الخطة والبرامج
    }
    // السجل: اسم المستخدم للمدخلات الجديدة، مع الاقتصار على آخر MAX_LOG
    const lastT = ((st.data && st.data.log) || []).reduce((m: number, e: any) => Math.max(m, new Date(e.t).getTime() || 0), 0);
    d.log = (d.log || []).map((e: any) => (new Date(e.t).getTime() > lastT ? { ...e, u: me.name } : e)).slice(0, MAX_LOG);
    const next = st.version + 1, now = new Date().toISOString();
    let q = sb.from("app_state").update({ data: d, version: next, last_by: me.name, last_at: now }).eq("id", 1);
    if (!force) q = q.eq("version", st.version);
    const { data: upd, error } = await q.select("version");
    if (error) throw new Error(error.message);
    if (!upd || !upd.length) return { ok: false, conflict: true, version: (await getState()).version };
    await snapshot({ ...st, data: d, version: next }, me.name, false);
    return { ok: true, version: next };
  },

  // ---------- المرفقات (Supabase Storage) ----------
  async api_uploadFile(token: string, meta: any, b64: string) {
    await auth_(token, ["admin", "editor"]);
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const ext = (String(meta.name || "").match(/\.[A-Za-z0-9]{1,8}$/) || [""])[0];
    const path = uuid() + ext;
    const { error } = await sb.storage.from("attachments").upload(path, bin, { contentType: meta.mime || "application/octet-stream" });
    if (error) throw new Error(error.message);
    return { id: path, url: "sbfile:" + path, size: bin.length };
  },
  async api_fileUrl(token: string, id: string) {
    const me = await auth_(token);
    if (me.visit) fail("ليست لديك صلاحية لهذا الإجراء");
    const path = String(id || "").replace(/^sbfile:/, "");
    if (!/^[0-9a-f-]{36}(\.[A-Za-z0-9]{1,8})?$/.test(path)) fail("ملف غير صالح");
    const { data, error } = await sb.storage.from("attachments").createSignedUrl(path, 60);
    if (error) throw new Error(error.message);
    return { url: data.signedUrl };
  },
  async api_ping() { await getState(); return { ok: true }; },
  async api_backupList(token: string) {
    await auth_(token, ["admin"]);
    const rows = await must(sb.from("app_backups").select("id,created_at,version,by_user").order("created_at", { ascending: false }));
    return rows.map((r: any) => ({ id: r.id, at: new Date(r.created_at).getTime(), version: r.version, by: r.by_user }));
  },
  async api_backupNow(token: string) {
    const me = await auth_(token, ["admin"]);
    const st = await getState();
    await snapshot(st, me.name, true);
    return { ok: true, version: st.version };
  },
  async api_backupRestore(token: string, id: number) {
    const me = await auth_(token, ["admin"]);
    const { data: b } = await sb.from("app_backups").select("data").eq("id", Number(id)).maybeSingle();
    if (!b) fail("النسخة غير موجودة");
    const st = await getState();
    await snapshot(st, me.name, true);   // نسخة من الحالة الحالية قبل الاستعادة
    await must(sb.from("app_state").update({ data: b!.data, version: st.version + 1, last_by: me.name, last_at: new Date().toISOString() }).eq("id", 1));
    return { ok: true, version: st.version + 1 };
  },
  async api_deleteFile(token: string, id: string) {
    await auth_(token, ["admin", "editor"]);
    try { await sb.storage.from("attachments").remove([String(id).replace(/^sbfile:/, "")]); } catch (_) { /* قد يكون محذوفاً */ }
    return { ok: true };
  },
};

/** نسخة احتياطية: كل 12 ساعة على الأكثر (أو فوراً إن طُلب)، وتُحفظ آخر 30 */
async function snapshot(st: any, by: string, force: boolean) {
  try {
    if (!st.data) return;
    if (!force) {
      const { data: last } = await sb.from("app_backups").select("created_at").order("created_at", { ascending: false }).limit(1);
      if (last && last[0] && Date.now() - new Date(last[0].created_at).getTime() < 12 * 3600 * 1000) return;
    }
    await sb.from("app_backups").insert({ version: st.version, by_user: by, data: st.data });
    const { data: old } = await sb.from("app_backups").select("id").order("created_at", { ascending: false }).range(30, 200);
    if (old && old.length) await sb.from("app_backups").delete().in("id", old.map((o: any) => o.id));
  } catch (_) { /* لا نُفشل الحفظ بسبب النسخة */ }
}
async function getState() {
  return await must(sb.from("app_state").select("*").eq("id", 1).single()) as any;
}
async function ensureOtherAdmin(exceptUsername: string) {
  const { data } = await sb.from("app_users").select("username").eq("role", "admin").eq("active", true).neq("username", exceptUsername);
  if (!data || !data.length) fail("يجب أن يبقى مدير واحد مفعّل على الأقل");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const out = (o: unknown) => new Response(JSON.stringify(o), { headers: { ...CORS, "Content-Type": "application/json" } });
  try {
    const r = JSON.parse(await req.text());
    const f = api[r.fn];
    if (!f || !Object.prototype.hasOwnProperty.call(api, r.fn)) fail("إجراء غير معروف");
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("cf-connecting-ip") || "?";
    return out(await f.apply({ ip }, r.args || []));
  } catch (err) {
    return out({ error: String((err as Error).message || err) });
  }
});
