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
const ROLES: Record<string, string> = { admin: "مدير", editor: "محرر", exams: "مسؤول الامتحانات", viewer: "مطّلع" };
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
const pubUser = (r: any) => ({ username: r.username, name: r.name, role: r.role, active: r.active, created: iso(r.created_at), last: iso(r.last_login) });
async function must<T>(p: PromiseLike<{ data: T; error: any }>): Promise<T> {
  const { data, error } = await p;
  if (error) throw new Error(error.message);
  return data;
}

// ---------- المصادقة ----------
async function auth_(token: string, roles?: string[]) {
  if (!token) fail("AUTH_REQUIRED");
  const { data: s } = await sb.from("app_sessions").select("*").eq("token", token).maybeSingle();
  if (!s || new Date(s.expires_at).getTime() < Date.now()) {
    if (s) await sb.from("app_sessions").delete().eq("token", token);
    fail("AUTH_REQUIRED");
  }
  let name = s.name, role = s.role;
  if (s.visit_id) {
    const { data: v } = await sb.from("app_visits").select("expires_at").eq("id", s.visit_id).maybeSingle();
    if (!v || new Date(v.expires_at).getTime() < Date.now()) {
      await sb.from("app_sessions").delete().eq("token", token);
      fail("AUTH_REQUIRED");
    }
  } else {
    const { data: u } = await sb.from("app_users").select("name,role,active").eq("username", s.username).maybeSingle();
    if (!u || !u.active) { await sb.from("app_sessions").delete().eq("token", token); fail("AUTH_REQUIRED"); }
    name = u.name; role = u.role;
  }
  await sb.from("app_sessions").update({ name, role, expires_at: new Date(Date.now() + SESSION_MS).toISOString() }).eq("token", token);
  if (roles && !roles.includes(role)) fail("ليست لديك صلاحية لهذا الإجراء");
  return { u: s.username as string, name: name as string, role: role as string };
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
    const uname = String(username || "").trim().toLowerCase();
    const key = "U_" + uname;
    const cur = await failsCheck(key, MAX_FAILS);
    const { data: u } = await sb.from("app_users").select("*").eq("username", uname).maybeSingle();
    let ok = false, match = false;
    if (u) { match = (await hash_(u.salt, String(password || ""))) === u.hash; ok = match && u.active; }
    else await hash_("x", String(password || ""));
    if (u && match && !u.active) fail("هذا الحساب معطّل. راجع المدير.");
    if (!ok) { await failsAdd(key, cur); fail("اسم المستخدم أو كلمة السر غير صحيحة"); }
    await sb.from("app_login_fails").delete().eq("key", key);
    const token = await newSession({ username: u.username, name: u.name, role: u.role });
    await sb.from("app_users").update({ last_login: new Date().toISOString() }).eq("username", u.username);
    return { token, user: pubUser(u) };
  },
  async api_logout(token: string) { await sb.from("app_sessions").delete().eq("token", token); return { ok: true }; },
  async api_session(token: string) { const s = await auth_(token); return { username: s.u, name: s.name, role: s.role }; },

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
      if (pw) { patch.salt = uuid(); patch.hash = await hash_(patch.salt, pw); }
      await must(sb.from("app_users").update(patch).eq("username", username));
    } else {
      if (!pw) fail("كلمة السر مطلوبة للمستخدم الجديد");
      const salt = uuid();
      await must(sb.from("app_users").insert({ username, name, role: u.role, salt, hash: await hash_(salt, pw), active }));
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
    await must(sb.from("app_users").update({ salt, hash: await hash_(salt, String(newPw)) }).eq("username", s.u));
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
    const key = "VISIT", cur = await failsCheck(key, 15);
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
    await auth_(token, ["admin", "editor", "exams", "viewer"]);
    const rows = await must(sb.from("app_archives").select("id,label,created_at,created_by,size").order("created_at", { ascending: false }));
    return rows.map((r: any) => ({ id: r.id, label: r.label, at: new Date(r.created_at).getTime(), by: r.created_by, size: r.size }));
  },
  async api_archiveGet(token: string, id: string) {
    await auth_(token, ["admin", "editor", "exams", "viewer"]);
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
    await auth_(token);
    const s = await getState();
    return JSON.stringify(s.data ? { empty: false, version: s.version, data: s.data } : { empty: true, version: s.version });
  },
  async api_saveData(token: string, payload: string, baseVersion: number, force: boolean) {
    const me = await auth_(token, ["admin", "editor", "exams"]);
    const st = await getState();
    if (!force && Number(baseVersion) !== st.version) return { ok: false, conflict: true, version: st.version };
    let d = JSON.parse(payload);
    if (me.role === "exams") {
      if (!st.data) fail("ليست لديك صلاحية: لم تُهيَّأ البيانات بعد");
      const sd = st.data;
      d = { meta: sd.meta, teachers: sd.teachers, levels: sd.levels, attachments: sd.attachments, exams: d.exams, qx: d.qx, plan: sd.plan, env: d.env, extra: sd.extra, log: d.log };
    } else if (me.role !== "admin") {
      d.meta = (st.data && st.data.meta) || {};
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
    const url = sb.storage.from("attachments").getPublicUrl(path).data.publicUrl;
    return { id: path, url, size: bin.length };
  },
  async api_deleteFile(token: string, id: string) {
    await auth_(token, ["admin", "editor"]);
    try { await sb.storage.from("attachments").remove([String(id)]); } catch (_) { /* قد يكون محذوفاً */ }
    return { ok: true };
  },
};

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
    return out(await f(...(r.args || [])));
  } catch (err) {
    return out({ error: String((err as Error).message || err) });
  }
});
