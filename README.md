# منصة إسنادات الأساتذة

الواجهة (`index.html`، ملف واحد) + واجهة خلفية على **Supabase** (Edge Function باسم `api` + Postgres + Storage).
نُقلت من Google Apps Script/Sheets مع إبقاء نفس واجهة `api_*` (POST `{fn,args}`).

- مشروع Supabase: `zouardoymdazuyummezp` (eu-west-3)
- نقطة الـAPI: `https://zouardoymdazuyummezp.supabase.co/functions/v1/api`
- المخطط: `supabase/migrations/001_init_schema.sql` — الدالة: `supabase/functions/api/index.ts`
- البيانات التشغيلية تُخزَّن كوثيقة JSON واحدة بإصدار (`app_state`) مثل المنطق الأصلي (كشف التعارض + الدمج في الواجهة).
- الأدوار: مدير / محرر / مسؤول الامتحانات / مطّلع، وجلسات 6 ساعات، وقفل بعد 5 محاولات خاطئة، ورموز زيارة للقراءة فقط.

## النشر
1. ادفع المستودع إلى GitHub، ثم Settings ← Pages ← Source: **GitHub Actions**.
2. افتح الرابط وادخل بـ `admin` وكلمة السر المؤقتة (غيّرها فوراً من «حسابي»).
3. تحديث الدالة: `supabase functions deploy api --no-verify-jwt --project-ref zouardoymdazuyummezp`.

## تحديثات
- تبويب «الخطة والبرامج» أُعيد بناؤه: محطات وقواعد وتواريخ مدخلة كبيانات في `program-seed.json` (لا في الشيفرة)، والتواريخ تُحسب تلقائياً من التواريخ المرجعية السنوية.
- المصدر مقسّم في `src/` ويُبنى `index.html` بالأمر `python3 build.py`.
- تقوية الخادم: قفل المحاولات، جلسات منزلقة، تغيير كلمة السر إجبارياً عند أول دخول، نسخ احتياطية تلقائية، مرفقات خاصة بروابط موقّعة.
- `keepalive.yml` يرسل طلب ping كل 3 أيام لمنع إيقاف مشروع Supabase المجاني.
