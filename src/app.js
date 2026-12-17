window.addEventListener('error',function(e){var v=document.getElementById('view');if(v){var d=document.createElement('div');d.style.cssText='margin:12px;padding:12px 16px;border-radius:10px;background:#fbe7e5;color:#b3261e;direction:ltr;text-align:left;font:13px/1.5 monospace;white-space:pre-wrap';d.textContent='خطأ: '+(e.message||'')+'\n'+(e.filename||'').slice(-40)+':'+e.lineno+':'+e.colno;v.prepend(d)}});
window.addEventListener('unhandledrejection',function(e){var v=document.getElementById('view');if(v){var d=document.createElement('div');d.style.cssText='margin:12px;padding:12px 16px;border-radius:10px;background:#fbe7e5;color:#b3261e;direction:ltr;text-align:left;font:13px monospace;white-space:pre-wrap';d.textContent='خطأ (promise): '+(e.reason&&e.reason.message||e.reason);v.prepend(d)}});
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Math.random().toString(36).slice(2,7)+Date.now().toString(36).slice(-3);
const norm=s=>String(s??'').toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
const r2=x=>Math.round((+x||0)*100)/100;
const fmtH=h=>{h=Math.round((+h||0)*1000)/1000;if(Math.abs(h-2/3)<.002)return'2/3';if(Math.abs(h-1/3)<.002)return'1/3';return Number.isInteger(h)?String(h):String(Math.round(h*100)/100)};
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const now=()=>new Date().toISOString();
const fdate=t=>{try{return new Date(t).toLocaleString('ar-DZ-u-nu-latn',{dateStyle:'short',timeStyle:'short'})}catch(e){return t}};
const hl=(text,q)=>{text=String(text??'');if(!q)return esc(text);const nt=norm(text);const toks=norm(q).split(' ').filter(Boolean);
let out=esc(text);for(const tk of toks){const i=nt.indexOf(tk);if(i>=0&&nt.length===text.length){const a=text.slice(0,i),b=text.slice(i,i+tk.length),c=text.slice(i+tk.length);return esc(a)+'<mark>'+esc(b)+'</mark>'+esc(c)}}return out};
const KEEP=['meta','teachers','levels','attachments','log','exams','env','extra'];
const EXT={act:{},chg:{}};
const PALETTE=['#2a78d6','#eb6834','#1baf7a','#8e5bd6','#d6a21b','#d6458a','#2fa3b8','#7a9a1f','#b5523a','#5b6bd6','#6b7280','#c2410c','#0f766e','#a21caf'];
function defStatuses(){return [{id:'st1',name:'أستاذ دائم',type:'دائم',admin:false,quota:22},{id:'st2',name:'متعاقد',type:'متعاقد',admin:false,quota:22},{id:'st3',name:'متفرغ',type:'دائم',admin:false,quota:22},{id:'st4',name:'قرآن',type:'آخر',admin:false,quota:22},{id:'st5',name:'مدربة أشغال',type:'مدربة أشغال',admin:false,quota:22},{id:'st6',name:'أستاذ وإداري',type:'دائم',admin:true,quota:11},{id:'st7',name:'إداري',type:'دائم',admin:true,quota:40}]}
function extraDefaults(){return {types:[{id:'xt1',name:'حصص النور',counts:true},{id:'xt2',name:'حصص المساعدة',counts:true},{id:'xt3',name:'ساعات بينية',counts:true}],items:[],colors:{}}}
const SEED_RAW={"teachers":[{"id":"T001","name":"فخار نصيرة بنت عمر"},
{"id":"T002","name":"بازين مريم بنت داود"},
{"id":"T003","name":"الشيهاني نورالدين بن بالحاج"},
{"id":"T004","name":"بكوش جهيدة بنت سليمان"},
{"id":"T005","name":"بوال بشرى بنت مصطفى"},
{"id":"T006","name":"كربوش سارة بنت لخضر"},
{"id":"T007","name":"تحت الأرض آسية بنت عمر"},
{"id":"T008","name":"حبيرش سمية بنت مراد"},
{"id":"T009","name":"باله حفصة بنت بشير"},
{"id":"T010","name":"مصباح نور الدين بن باحمد"},
{"id":"T011","name":"بوال مصطفى بن سليمان"},
{"id":"T012","name":"أوبكة ابراهيم بن محمد"},
{"id":"T013","name":"بورورو عبد الحميد بن محمد"},
{"id":"T014","name":"دادي وعيسى صالح بن باعمور"},
{"id":"T015","name":"بانوح يوسف بن علي"},
{"id":"T016","name":"بوشن كمال بن أحمد"},
{"id":"T017","name":"بافولولو حسين بن سليمان"},
{"id":"T018","name":"أحمادة منونة بنت أحمد"},
{"id":"T019","name":"عوف عائشة بنت سليمان"},
{"id":"T020","name":"الحاج سعيد مريم عمر"},
{"id":"T021","name":"اداود أسماء بنت قاسم"},
{"id":"T022","name":"العلواني فردوس بنت داود"},
{"id":"T023","name":"بازين حبيبة بنت بالحاج"},
{"id":"T024","name":"أوزايد عبد العزيز بن يوسف"},
{"id":"T025","name":"تشرونت فاطمة بنت سليمان"},
{"id":"T026","name":"شقبقب ادريس بن قاسم"},
{"id":"T027","name":"بكوش سمية بنت عبد العزيز"},
{"id":"T028","name":"حواش خديجة بنت إبراهيم"},
{"id":"T029","name":"عمي سعيد عبد الفتاح بن محمد"},
{"id":"T030","name":"بوسنان لخضر بن صالح"},
{"id":"T031","name":"بكوش حفصة بنت ابراهيم"},
{"id":"T032","name":"حبيرش عمر بن موسى"},
{"id":"T033","name":"بن يعقوب محمد بن قاسم"},
{"id":"T034","name":"بوسعدة أحمد بن نور الدين"},
{"id":"T035","name":"حواش زكرياء بن محمد"},
{"id":"T036","name":"عبونة منير بن عمر"},
{"id":"T037","name":"كربوش باية بنت صالح"},
{"id":"T038","name":"لالوت جميلة بنت حمو"},
{"id":"T039","name":"قلته عائشة بنت سعيد"},
{"id":"T040","name":"بودعاس فتيحة بنت أحمد"},
{"id":"T041","name":"نجار منصور بن محفوظ"},
{"id":"T042","name":"عليهم سعاد بنت علي"},
{"id":"T043","name":"دادي بابا إسراء بنت إبراهيم"},
{"id":"T044","name":"عبونة عبد العزيز بن صالح"},
{"id":"T045","name":"بن عمر آمنة بنت حمو"},
{"id":"T046","name":"بابانجار إلياس بن حسان"},
{"id":"T047","name":"كربوش عمر بن حمو"},
{"id":"T048","name":"الشيهاني يسمينة بنت محفوظ"},
{"id":"T049","name":"بابا حني صالح بن سليمان"},
{"id":"T050","name":"بوجمعة الحاج رابح بن عمر"},
{"id":"T051","name":"بابهون حمو بن سعيد"},
{"id":"T052","name":"زعباب حسان بن علي"},
{"id":"T053","name":"أداود زينب بنت محمد"},
{"id":"T054","name":"حاته منة بنت الناصر"},
{"id":"T055","name":"بافولولو صفية بنت سليمان"},
{"id":"T056","name":"العلواني ماستي بنت الحاج"},
{"id":"T057","name":"آل حكيم مريم بنت موسى"},
{"id":"T058","name":"نجار عيسى بن حمو"},
{"id":"T059","name":"بوكرموش بكير بن محمد"},
{"id":"T060","name":"نجار محمد بن عيسى"},
{"id":"T061","name":"كربوش مصطفى بن أحمد"},
{"id":"T062","name":"بانوح كمال بن داود"},
{"id":"T063","name":"أداود فاطمة داود"},
{"id":"T064","name":"أويابة مابية بنت يحيى"},
{"id":"T065","name":"عوف وهيبة بنت داود"},
{"id":"T066","name":"حميتر فتيحة بكير"},
{"id":"T067","name":"حمادي مريم بنت عبد الرحمان"},
{"id":"T068","name":"بكوش يونس بن بالحاج"},
{"id":"T069","name":"رداح أمين بن بالحاج"},
{"id":"T070","name":"رفيس فائزة بنت أحمد"},
{"id":"T071","name":"شقبقب يحي بن قاسم"},
{"id":"T072","name":"الحاج قاسم علي بن علي"},
{"id":"T073","name":"بوسعده عبد الرحمن بن باحمد"},
{"id":"T074","name":"الحاج سعيد يحي بن عيسى"},
{"id":"T075","name":"بوحديبة راضية بنت مسعود"},
{"id":"T076","name":"بنوح سهيلة بنت سعيد"},
{"id":"T077","name":"فخار باية بنت سليمان"},
{"id":"T078","name":"حواش ابراهيم بن موسى"},
{"id":"T079","name":"فخار خالد بن حمو"},
{"id":"T080","name":"بوشلاغم نور الدين بن حمو"},
{"id":"T081","name":"العلواني رستم بن نور الدين"},
{"id":"T083","name":"لمدهكل نصيرة بنت داود"},
{"id":"T084","name":"بكاي سليمان بن أحمد"},
{"id":"T085","name":"شقبقب صالح بن موسى"},
{"id":"T086","name":"بن لولو حفصة بنت إبراهيم"},
{"id":"T087","name":"باله مصطفى بن ابراهيم"},
{"id":"T088","name":"دادي بابا نور الدين بن بكير"},
{"id":"T089","name":"باباعيسى سعيد بن بكير"},
{"id":"T090","name":"بابا حمو اسماعيل بن يوسف"},
{"id":"T091","name":"عبد العزيز بكير بن عيسى"},
{"id":"T092","name":"بن الحاج باية بنت عيسى"},
{"id":"T093","name":"بن الحاج جميلة بنت عيسى"},
{"id":"T094","name":"حاج سعيد دريس بن يحي"},
{"id":"T095","name":"عبد النور عمر بن سعيد"},
{"id":"T096","name":"بوكرموش عمر بن سعيد"},
{"id":"T097","name":"شقبقب عمر بن قاسم"},
{"id":"T098","name":"بازين قاسم بن بكير"},
{"id":"T099","name":"خطارة عبد الرحمان بن بكير"},
{"id":"T100","name":"كاسي وصالح عمر بن أحمد"}],
"levels":[{"id":"L01","name":"السنة الأولى متوسط","sections":[{"id":"L01S1","name":"أ","students":28,"headId":"T001"},
{"id":"L01S2","name":"ب","students":30,"headId":"T002"},
{"id":"L01S3","name":"ج","students":30,"headId":"T003"}],
"subjects":[{"id":"L01M1","ministry":"ت.الإسلامية","name":"القرآن","coef":1.0,"hours":4.0,"teachers":{"L01S1":"T004","L01S2":"T005","L01S3":"T006"}},
{"id":"L01M2","ministry":"ت.الإسلامية","name":"الترتيل","coef":null,"hours":1.0,"teachers":{"L01S1":"T004","L01S2":"T007","L01S3":"T007"}},
{"id":"L01M3","ministry":"التربية المدنية","name":"الأخلاق","coef":1.0,"hours":2.0,"teachers":{"L01S1":"T008","L01S2":"T009","L01S3":"T009"}},
{"id":"L01M4","ministry":"التاريخ والجغرافيا","name":"قصص الأنبياء","coef":2.0,"hours":1.0,"teachers":{"L01S1":"T010","L01S2":"T010","L01S3":"T010"}},
{"id":"L01M5","ministry":"التاريخ والجغرافيا","name":"الجغرافية","coef":null,"hours":1.0,"teachers":{"L01S1":"T011","L01S2":"T011","L01S3":"T011"}},
{"id":"L01M6","ministry":"اللغة العربية","name":"اللغة العربية","coef":2.0,"hours":5.0,"teachers":{"L01S1":"T012","L01S2":"T002","L01S3":"T002"}},
{"id":"L01M7","ministry":"الرياضيات","name":"الرياضيات","coef":2.0,"hours":5.0,"teachers":{"L01S1":"T003","L01S2":"T003","L01S3":"T003"}},
{"id":"L01M8","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":1.0,"hours":2.0,"teachers":{"L01S1":"T013","L01S2":"T013","L01S3":"T013"}},
{"id":"L01M9","ministry":"الفرنسية","name":"الفرنسية","coef":1.0,"hours":4.0,"teachers":{"L01S1":"T001","L01S2":"T001","L01S3":"T001"}},
{"id":"L01M10","ministry":"الإنجليزية","name":"الإنجليزية","coef":1.0,"hours":3.0,"teachers":{"L01S1":"T014","L01S2":"T015","L01S3":"T015"}},
{"id":"L01M11","ministry":"العلوم الفيزيائية","name":"الفيزياء","coef":1.0,"hours":2.0,"teachers":{"L01S1":"T016","L01S2":"T017","L01S3":"T017"}},
{"id":"L01M12","ministry":"ت. التشكيلية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L01S1":"T018","L01S2":"T019","L01S3":"T020"}}],
"cycle":"متوسط"},
{"id":"L02","name":"السنة الثانية متوسط","sections":[{"id":"L02S1","name":"أ","students":25,"headId":"T012"},
{"id":"L02S2","name":"ب","students":26,"headId":"T012"},
{"id":"L02S3","name":"ج","students":26,"headId":"T014"},
{"id":"L02S4","name":"د","students":26,"headId":"T014"}],
"subjects":[{"id":"L02M1","ministry":"ت.الإسلامية","name":"القرآن","coef":1.0,"hours":4.0,"teachers":{"L02S1":"T008","L02S2":"T021","L02S3":"T022","L02S4":"T023"}},
{"id":"L02M2","ministry":"ت.الإسلامية","name":"الترتيل","coef":null,"hours":1.0,"teachers":{"L02S1":"T024","L02S2":"T025","L02S3":"T003","L02S4":"T026"}},
{"id":"L02M3","ministry":"ت.الإسلامية","name":"الفقه","coef":null,"hours":1.0,"teachers":{"L02S1":"T004","L02S2":"T027","L02S3":"T027","L02S4":"T028"}},
{"id":"L02M4","ministry":"التربية المدنية","name":"الأخلاق","coef":1.0,"hours":1.0,"teachers":{"L02S1":"T009","L02S2":"T009","L02S3":"T009","L02S4":"T009"}},
{"id":"L02M5","ministry":"التاريخ والجغرافيا","name":"السيرة النبوية","coef":2.0,"hours":2.0,"teachers":{"L02S1":"T009","L02S2":"T028","L02S3":"T028","L02S4":"T027"}},
{"id":"L02M6","ministry":"التاريخ والجغرافيا","name":"الجغرافية","coef":null,"hours":1.0,"teachers":{"L02S1":"T029","L02S2":"T029","L02S3":"T029","L02S4":"T029"}},
{"id":"L02M7","ministry":"اللغة العربية","name":"اللغة العربية","coef":3.0,"hours":5.0,"teachers":{"L02S1":"T012","L02S2":"T012","L02S3":"T012","L02S4":"T012"}},
{"id":"L02M8","ministry":"الرياضيات","name":"الرياضيات","coef":3.0,"hours":5.0,"teachers":{"L02S1":"T030","L02S2":"T031","L02S3":"T031","L02S4":"T031"}},
{"id":"L02M9","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":2.0,"hours":2.0,"teachers":{"L02S1":"T032","L02S2":"T033","L02S3":"T033","L02S4":"T033"}},
{"id":"L02M10","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":3.0,"teachers":{"L02S1":"T001","L02S2":"T001","L02S3":"T001","L02S4":"T034"}},
{"id":"L02M11","ministry":"الإنجليزية","name":"الإنجليزية","coef":1.0,"hours":3.0,"teachers":{"L02S1":"T014","L02S2":"T014","L02S3":"T014","L02S4":"T014"}},
{"id":"L02M12","ministry":"العلوم الفيزيائية","name":"الفيزياء","coef":2.0,"hours":2.0,"teachers":{"L02S1":"T035","L02S2":"T035","L02S3":"T035","L02S4":"T036"}},
{"id":"L02M13","ministry":"ت. التشكيلية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L02S1":"T037","L02S2":"T038","L02S3":"T039","L02S4":"T040"}}],
"cycle":"متوسط"},
{"id":"L03","name":"السنة الثالثة متوسط","sections":[{"id":"L03S1","name":"أ","students":20,"headId":"T041"},
{"id":"L03S2","name":"ب","students":24,"headId":"T003"},
{"id":"L03S3","name":"ج","students":27,"headId":"T013"},
{"id":"L03S4","name":"د","students":26,"headId":"T042"}],
"subjects":[{"id":"L03M1","ministry":"ت.الإسلامية","name":"القرآن","coef":1.0,"hours":3.0,"teachers":{"L03S1":"T026","L03S2":"T043","L03S3":"T023","L03S4":"T044"}},
{"id":"L03M2","ministry":"ت.الإسلامية","name":"القرآن تفويج","coef":null,"hours":1.0,"teachers":{"L03S1":"T026","L03S2":"T043","L03S3":"T023","L03S4":"T044"}},
{"id":"L03M3","ministry":"ت.الإسلامية","name":"الترتيل","coef":null,"hours":1.0,"teachers":{"L03S1":"T013","L03S2":"T013","L03S3":"T013","L03S4":"T013"}},
{"id":"L03M4","ministry":"ت.الإسلامية","name":"السيرة النبوية","coef":null,"hours":1.0,"teachers":{"L03S1":"T045","L03S2":"T045","L03S3":"T028","L03S4":"T027"}},
{"id":"L03M5","ministry":"التربية المدنية","name":"الفقه","coef":1.0,"hours":1.0,"teachers":{"L03S1":"T004","L03S2":"T004","L03S3":"T004","L03S4":"T004"}},
{"id":"L03M6","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":2.0,"hours":2.0,"teachers":{"L03S1":"T046","L03S2":"T046","L03S3":"T046","L03S4":"T046"}},
{"id":"L03M7","ministry":"اللغة العربية","name":"اللغة العربية","coef":3.0,"hours":5.0,"teachers":{"L03S1":"T047","L03S2":"T026","L03S3":"T048","L03S4":"T048"}},
{"id":"L03M8","ministry":"الرياضيات","name":"الرياضيات","coef":3.0,"hours":5.0,"teachers":{"L03S1":"T041","L03S2":"T049","L03S3":"T041","L03S4":"T042"}},
{"id":"L03M9","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":2.0,"hours":2.0,"teachers":{"L03S1":"T032","L03S2":"T032","L03S3":"T013","L03S4":"T013"}},
{"id":"L03M10","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":3.0,"teachers":{"L03S1":"T050","L03S2":"T050","L03S3":"T051","L03S4":"T051"}},
{"id":"L03M11","ministry":"الإنجليزية","name":"الإنجليزية","coef":1.0,"hours":3.0,"teachers":{"L03S1":"T014","L03S2":"T014","L03S3":"T014","L03S4":"T014"}},
{"id":"L03M12","ministry":"العلوم الفيزيائية","name":"الفيزياء","coef":2.0,"hours":2.0,"teachers":{"L03S1":"T017","L03S2":"T017","L03S3":"T017","L03S4":"T017"}},
{"id":"L03M13","ministry":"المعلوماتية","name":"المعلوماتية تفويج","coef":1.0,"hours":1.0,"teachers":{"L03S1":"T052","L03S2":"T052","L03S3":"T052","L03S4":"T052"}},
{"id":"L03M14","ministry":"ت. التشكيلية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L03S1":"T053","L03S2":"T054","L03S3":"T055","L03S4":"T056"}}],
"cycle":"متوسط"},
{"id":"L04","name":"السنة الرابعة متوسط","sections":[{"id":"L04S1","name":"أ","students":22,"headId":"T047"},
{"id":"L04S2","name":"ب","students":24,"headId":"T011"},
{"id":"L04S3","name":"ج","students":24,"headId":"T017"},
{"id":"L04S4","name":"د","students":26,"headId":"T047"}],
"subjects":[{"id":"L04M1","ministry":"ت.الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L04S1":"T045","L04S2":"T007","L04S3":"T057","L04S4":"T003"}},
{"id":"L04M2","ministry":"ت.الإسلامية","name":"القرآن تفويج","coef":null,"hours":0,"teachers":{"L04S1":null,"L04S2":null,"L04S3":null,"L04S4":null}},
{"id":"L04M3","ministry":"ت.الإسلامية","name":"التربية الاسلامية","coef":null,"hours":1.0,"teachers":{"L04S1":"T058","L04S2":"T059","L04S3":"T059","L04S4":"T059"}},
{"id":"L04M4","ministry":"التربية المدنية","name":"التربية المدنية","coef":1.0,"hours":1.0,"teachers":{"L04S1":"T060","L04S2":"T011","L04S3":"T061","L04S4":"T061"}},
{"id":"L04M5","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":3.0,"hours":3.0,"teachers":{"L04S1":"T060","L04S2":"T011","L04S3":"T061","L04S4":"T061"}},
{"id":"L04M6","ministry":"اللغة العربية","name":"اللغة العربية","coef":5.0,"hours":5.0,"teachers":{"L04S1":"T047","L04S2":"T047","L04S3":"T047","L04S4":"T047"}},
{"id":"L04M7","ministry":"الرياضيات","name":"الرياضيات","coef":4.0,"hours":5.0,"teachers":{"L04S1":"T049","L04S2":"T049","L04S3":"T042","L04S4":"T042"}},
{"id":"L04M8","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":2.0,"hours":3.0,"teachers":{"L04S1":"T013","L04S2":"T013","L04S3":"T013","L04S4":"T013"}},
{"id":"L04M9","ministry":"الفرنسية","name":"الفرنسية","coef":3.0,"hours":3.0,"teachers":{"L04S1":"T062","L04S2":"T062","L04S3":"T062","L04S4":"T062"}},
{"id":"L04M10","ministry":"الإنجليزية","name":"الإنجليزية","coef":2.0,"hours":3.0,"teachers":{"L04S1":"T015","L04S2":"T015","L04S3":"T015","L04S4":"T015"}},
{"id":"L04M11","ministry":"العلوم الفيزيائية","name":"الفيزياء","coef":2.0,"hours":3.0,"teachers":{"L04S1":"T017","L04S2":"T017","L04S3":"T017","L04S4":"T017"}},
{"id":"L04M12","ministry":"العلوم الفيزيائية","name":"معالجة لغة ف دمج","coef":null,"hours":0.667,"teachers":{"L04S1":"NA","L04S2":"T062","L04S3":"T062","L04S4":"T062"}},
{"id":"L04M13","ministry":"العلوم الفيزيائية","name":"معالجة لغة فرنسية","coef":null,"hours":2.0,"teachers":{"L04S1":"T062","L04S2":"NA","L04S3":"NA","L04S4":"NA"}},
{"id":"L04M14","ministry":"ت. التشكيلية","name":"الأشغال اليدوية","coef":1.0,"hours":3.0,"teachers":{"L04S1":"T063","L04S2":"T064","L04S3":"T065","L04S4":"T066"}}],
"cycle":"متوسط"},
{"id":"L05","name":"السنة الأولى ثانوي ج.م. آداب","sections":[{"id":"L05S1","name":"أ","students":26,"headId":"T062"},
{"id":"L05S2","name":"ب","students":31,"headId":"T062"}],
"subjects":[{"id":"L05M1","ministry":"العلوم الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L05S1":"T024","L05S2":"T003"}},
{"id":"L05M2","ministry":"العلوم الإسلامية","name":"أصول الدين","coef":null,"hours":1.0,"teachers":{"L05S1":"T067","L05S2":"T067"}},
{"id":"L05M3","ministry":"العلوم الإسلامية","name":"الفقه","coef":null,"hours":1.0,"teachers":{"L05S1":"T068","L05S2":"T068"}},
{"id":"L05M4","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":3.0,"hours":4.0,"teachers":{"L05S1":"T069","L05S2":"T069"}},
{"id":"L05M5","ministry":"اللغة العربية وآدابها","name":"اللغة العربية","coef":5.0,"hours":5.0,"teachers":{"L05S1":"T070","L05S2":"T070"}},
{"id":"L05M6","ministry":"الرياضيات","name":"الرياضيات","coef":2.0,"hours":3.0,"teachers":{"L05S1":"T071","L05S2":"T071"}},
{"id":"L05M7","ministry":"علوم الطبيعة والحياة","name":"العلوم الطبيعية","coef":2.0,"hours":2.0,"teachers":{"L05S1":"T072","L05S2":"T072"}},
{"id":"L05M8","ministry":"العلوم الفيزيائية","name":"العلوم الفيزيائية","coef":2.0,"hours":2.0,"teachers":{"L05S1":"T073","L05S2":"T073"}},
{"id":"L05M9","ministry":"الفرنسية","name":"الفرنسية","coef":3.0,"hours":4.0,"teachers":{"L05S1":"T062","L05S2":"T062"}},
{"id":"L05M10","ministry":"الإنجليزية","name":"الإنجليزية","coef":3.0,"hours":3.0,"teachers":{"L05S1":"T074","L05S2":"T074"}},
{"id":"L05M11","ministry":"تثمين المشاريع","name":"التربية الصحية","coef":0.0,"hours":1.0,"teachers":{"L05S1":"T075","L05S2":"T075"}},
{"id":"L05M12","ministry":"تثمين المطالعة","name":"التربية النفسية","coef":0.0,"hours":1.0,"teachers":{"L05S1":"T011","L05S2":"T011"}},
{"id":"L05M13","ministry":"ت. الفنية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L05S1":"T076","L05S2":"T077"}}],
"cycle":"ثانوي"},
{"id":"L06","name":"السنة الأولى ثانوي ج. م. علوم.ت","sections":[{"id":"L06S1","name":"أ","students":31,"headId":"T074"}],
"subjects":[{"id":"L06M1","ministry":"العلوم الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L06S1":"T078"}},
{"id":"L06M2","ministry":"العلوم الإسلامية","name":"أصول الدين","coef":null,"hours":1.0,"teachers":{"L06S1":"T067"}},
{"id":"L06M3","ministry":"العلوم الإسلامية","name":"الفقه","coef":null,"hours":1.0,"teachers":{"L06S1":"T068"}},
{"id":"L06M4","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":2.0,"hours":2.0,"teachers":{"L06S1":"T069"}},
{"id":"L06M5","ministry":"اللغة العربية وآدابها","name":"اللغة العربية","coef":3.0,"hours":4.0,"teachers":{"L06S1":"T079"}},
{"id":"L06M6","ministry":"الرياضيات","name":"الرياضيات","coef":5.0,"hours":5.0,"teachers":{"L06S1":"T071"}},
{"id":"L06M7","ministry":"علوم الطبيعة والحياة","name":"العلوم الطبيعية","coef":4.0,"hours":4.0,"teachers":{"L06S1":"T080"}},
{"id":"L06M8","ministry":"العلوم الفيزيائية","name":"العلوم الفيزيائية","coef":4.0,"hours":4.0,"teachers":{"L06S1":"T081"}},
{"id":"L06M9","ministry":"التكنولوجيا","name":"التكنولوجيا","coef":2.0,"hours":0,"teachers":{"L06S1":null}},
{"id":"L06M10","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":2.0,"teachers":{"L06S1":"T062"}},
{"id":"L06M11","ministry":"الإنجليزية","name":"الإنجليزية","coef":2.0,"hours":2.0,"teachers":{"L06S1":"T074"}},
{"id":"L06M12","ministry":"تثمين المشاريع","name":"التربية الصحية","coef":0.0,"hours":1.0,"teachers":{"L06S1":"T075"}},
{"id":"L06M13","ministry":"تثمين المطالعة","name":"التربية النفسية","coef":0.0,"hours":1.0,"teachers":{"L06S1":"T011"}},
{"id":"L06M14","ministry":"ت. الفنية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L06S1":"T083"}}],
"cycle":"ثانوي"},
{"id":"L07","name":"السنة الثانية ثانوي آداب وفلسفة","sections":[{"id":"L07S1","name":"أ","students":26,"headId":"T084"},
{"id":"L07S2","name":"ب","students":26,"headId":"T074"}],
"subjects":[{"id":"L07M1","ministry":"العلوم الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L07S1":"T085","L07S2":"T086"}},
{"id":"L07M2","ministry":"العلوم الإسلامية","name":"الفقه","coef":null,"hours":1.0,"teachers":{"L07S1":"T068","L07S2":"T068"}},
{"id":"L07M3","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":3.0,"hours":3.0,"teachers":{"L07S1":"T087","L07S2":"T087"}},
{"id":"L07M4","ministry":"اللغة العربية","name":"اللغة العربية","coef":5.0,"hours":5.0,"teachers":{"L07S1":"T070","L07S2":"T070"}},
{"id":"L07M5","ministry":"الرياضيات","name":"الرياضيات","coef":2.0,"hours":3.0,"teachers":{"L07S1":"T071","L07S2":"T088"}},
{"id":"L07M6","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":2.0,"hours":2.0,"teachers":{"L07S1":"T089","L07S2":"T089"}},
{"id":"L07M7","ministry":"الإعلام الآلي","name":"منهجية البحث","coef":2.0,"hours":2.0,"teachers":{"L07S1":"T090","L07S2":"T090"}},
{"id":"L07M8","ministry":"الفلسفة","name":"الفلسفة","coef":4.0,"hours":3.0,"teachers":{"L07S1":"T091","L07S2":"T091"}},
{"id":"L07M9","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":3.0,"teachers":{"L07S1":"T084","L07S2":"T084"}},
{"id":"L07M10","ministry":"الإنجليزية","name":"الإنجليزية","coef":2.0,"hours":3.0,"teachers":{"L07S1":"T074","L07S2":"T074"}},
{"id":"L07M11","ministry":"تثمين المشاريع","name":"التربية الصحية","coef":0.0,"hours":1.0,"teachers":{"L07S1":"T075","L07S2":"T075"}},
{"id":"L07M12","ministry":"تثمين المطالعة","name":"التربية النفسية","coef":0.0,"hours":1.0,"teachers":{"L07S1":"T091","L07S2":"T091"}},
{"id":"L07M13","ministry":"ت. الفنية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L07S1":"T092","L07S2":"T093"}}],
"cycle":"ثانوي"},
{"id":"L08","name":"السنة الثانية ثانوي عوم تجريبية","sections":[{"id":"L08S1","name":"أ","students":20,"headId":"T084"}],
"subjects":[{"id":"L08M1","ministry":"العلوم الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L08S1":"T026"}},
{"id":"L08M2","ministry":"العلوم الإسلامية","name":"الفقه","coef":null,"hours":1.0,"teachers":{"L08S1":"T068"}},
{"id":"L08M3","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":2.0,"hours":2.0,"teachers":{"L08S1":"T087"}},
{"id":"L08M4","ministry":"اللغة العربية","name":"اللغة العربية","coef":2.0,"hours":3.0,"teachers":{"L08S1":"T070"}},
{"id":"L08M5","ministry":"الرياضيات","name":"الرياضيات","coef":4.0,"hours":5.0,"teachers":{"L08S1":"T088"}},
{"id":"L08M6","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":5.0,"hours":4.0,"teachers":{"L08S1":"T080"}},
{"id":"L08M7","ministry":"العلوم الفيزيائية","name":"العلوم الفيزيائية","coef":4.0,"hours":4.0,"teachers":{"L08S1":"T081"}},
{"id":"L08M8","ministry":"العلوم الفيزيائية","name":"منهجية البحث","coef":2.0,"hours":1.0,"teachers":{"L08S1":"T090"}},
{"id":"L08M9","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":3.0,"teachers":{"L08S1":"T084"}},
{"id":"L08M10","ministry":"الإنجليزية","name":"الإنجليزية","coef":3.0,"hours":2.0,"teachers":{"L08S1":"T074"}},
{"id":"L08M11","ministry":"تثمين المشاريع","name":"التربية الصحية","coef":0.0,"hours":1.0,"teachers":{"L08S1":"T075"}},
{"id":"L08M12","ministry":"تثمين المطالعة","name":"التربية النفسية","coef":0.0,"hours":1.0,"teachers":{"L08S1":"T091"}},
{"id":"L08M13","ministry":"ت. الفنية","name":"الأشغال اليدوية","coef":1.0,"hours":6.0,"teachers":{"L08S1":"T093"}}],
"cycle":"ثانوي"},
{"id":"L09","name":"السنة الثالثة ثانوي آداب وفلسفة","sections":[{"id":"L09S1","name":"أ","students":26,"headId":"T088"},
{"id":"L09S2","name":"ب","students":27,"headId":"T088"}],
"subjects":[{"id":"L09M1","ministry":"العلوم الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L09S1":"T010","L09S2":"T013"}},
{"id":"L09M2","ministry":"العلوم الإسلامية","name":"العلوم الإسلامية","coef":null,"hours":2.0,"teachers":{"L09S1":"T094","L09S2":"T094"}},
{"id":"L09M3","ministry":"العلوم الإسلامية","name":"الوعي الإسلامي","coef":null,"hours":2.0,"teachers":{"L09S1":"T095","L09S2":"T095"}},
{"id":"L09M4","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":4.0,"hours":4.0,"teachers":{"L09S1":"T087","L09S2":"T096"}},
{"id":"L09M5","ministry":"اللغة العربية","name":"اللغة العربية","coef":7.0,"hours":6.0,"teachers":{"L09S1":"T097","L09S2":"T097"}},
{"id":"L09M6","ministry":"الرياضيات","name":"الرياضيات","coef":0.0,"hours":2.0,"teachers":{"L09S1":"T088","L09S2":"T088"}},
{"id":"L09M7","ministry":"الفلسفة","name":"الفلسفة","coef":6.0,"hours":6.0,"teachers":{"L09S1":"T098","L09S2":"T091"}},
{"id":"L09M8","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":5.0,"teachers":{"L09S1":"T084","L09S2":"T084"}},
{"id":"L09M9","ministry":"الإنجليزية","name":"الإنجليزية","coef":3.0,"hours":4.0,"teachers":{"L09S1":"T074","L09S2":"T074"}},
{"id":"L09M10","ministry":"تثمين المشاريع","name":"التربية الصحية","coef":0.0,"hours":1.0,"teachers":{"L09S1":"T075","L09S2":"T075"}},
{"id":"L09M11","ministry":"تثمين المطالعة","name":"التربية النفسية","coef":0.0,"hours":1.0,"teachers":{"L09S1":"T099","L09S2":"T099"}}],
"cycle":"ثانوي"},
{"id":"L10","name":"السنة الثالثة ثانوي علوم تجريبية","sections":[{"id":"L10S1","name":"أ","students":22,"headId":"T088"}],
"subjects":[{"id":"L10M1","ministry":"العلوم الإسلامية","name":"القرآن","coef":2.0,"hours":3.0,"teachers":{"L10S1":"T028"}},
{"id":"L10M2","ministry":"العلوم الإسلامية","name":"العلوم الإسلامية","coef":null,"hours":2.0,"teachers":{"L10S1":"T094"}},
{"id":"L10M3","ministry":"العلوم الإسلامية","name":"الوعي الإسلامي","coef":null,"hours":2.0,"teachers":{"L10S1":"T095"}},
{"id":"L10M4","ministry":"التاريخ والجغرافيا","name":"التاريخ والجغرافيا","coef":2.0,"hours":2.0,"teachers":{"L10S1":"T096"}},
{"id":"L10M5","ministry":"اللغة العربية","name":"اللغة العربية","coef":2.0,"hours":3.0,"teachers":{"L10S1":"T079"}},
{"id":"L10M6","ministry":"الرياضيات","name":"الرياضيات","coef":5.0,"hours":6.0,"teachers":{"L10S1":"T088"}},
{"id":"L10M7","ministry":"العلوم الطبيعية","name":"العلوم الطبيعية","coef":6.0,"hours":6.0,"teachers":{"L10S1":"T080"}},
{"id":"L10M8","ministry":"العلوم الفيزيائية","name":"العلوم الفيزيائية","coef":4.0,"hours":4.0,"teachers":{"L10S1":"T081"}},
{"id":"L10M9","ministry":"الإنجليزية","name":"الإنجليزية","coef":3.0,"hours":3.0,"teachers":{"L10S1":"T074"}},
{"id":"L10M10","ministry":"الفلسفة","name":"الفلسفة","coef":2.0,"hours":2.0,"teachers":{"L10S1":"T091"}},
{"id":"L10M11","ministry":"الفرنسية","name":"الفرنسية","coef":2.0,"hours":3.0,"teachers":{"L10S1":"T100"}}],
"cycle":"ثانوي"},
{"id":"L11","name":"قسم القرآن الكريم","sections":[{"id":"L11S1","name":"أ","students":25,"headId":"T086"}],
"subjects":[],
"cycle":"قرآن"}]};
const DEFAULT_META={school:'المؤسسة التعليمية',year:'2026/2027',director:'',phone:'',address:'',quota:22,maxStudents:40,expectedHours:36,logo:''};
function makeSeed(){
const d=JSON.parse(JSON.stringify(SEED_RAW));
d.teachers.forEach(t=>{Object.assign(t,{gender:/ بنت /.test(' '+t.name+' ')?'F':(/ بن /.test(' '+t.name+' ')?'M':''),specialty:'',rank:'',status:'',phone:'',email:'',hired:'',regNo:'',quota:'',active:true,notes:''})});
d.levels.forEach((l,i)=>{l.order=i});
d.teachers.forEach(t=>{t.branch='';t.workNote=''});
const db={meta:{...DEFAULT_META,statuses:defStatuses()},teachers:d.teachers,levels:d.levels,attachments:[],log:[],exams:exDefaults(),env:envDefaults(),extra:extraDefaults(),qx:QX_DEF(),plan:PL_DEF()};
try{applyQuranTo(db)}catch(e){console.error(e)}
return db;
}
let DB=null, C=null, UNDO=[];
const UI={route:'dashboard',level:null,tf:{q:'',status:'',gender:'',level:'',load:'',sort:'name'},statTab:'levels',sq:{q:'',type:'',level:'',subject:'',min:'',max:'',head:''}};
let ME={username:'local',name:'وضع محلي',role:'admin'};
const jeq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
function merge3(b,m,t){
if(jeq(m,b))return t; if(jeq(t,b))return m; if(jeq(m,t))return m;
if(Array.isArray(b)||Array.isArray(m)||Array.isArray(t)){
const A=[b,m,t].map(x=>Array.isArray(x)?x:[]);
const hasId=A.every(a=>a.every(x=>isObj(x)&&x.id!==undefined));
if(hasId&&(A[0].length||A[1].length||A[2].length)){
const mp=a=>new Map(a.map(x=>[x.id,x])),B=mp(A[0]),M=mp(A[1]),T=mp(A[2]),ids=[];
[...A[2],...A[1]].forEach(x=>{if(!ids.includes(x.id))ids.push(x.id)});
const out=[];
ids.forEach(id=>{const iB=B.has(id),iM=M.has(id),iT=T.has(id);
if(iB&&!iM){if(iT&&!jeq(T.get(id),B.get(id)))out.push(T.get(id));return}      // حذفتُه أنا
if(iB&&!iT){return}                                                           // حذفه غيري
if(!iB){out.push(iM&&iT?merge3(undefined,M.get(id),T.get(id)):(iM?M.get(id):T.get(id)));return}
out.push(merge3(B.get(id),M.get(id),T.get(id)))});
return out}
return m}
if(isObj(b)||isObj(m)||isObj(t)){
if(!isObj(m)||!isObj(t))return m;
const bb=isObj(b)?b:{},keys=new Set([...Object.keys(bb),...Object.keys(m),...Object.keys(t)]),o={};
keys.forEach(k=>{const v=merge3(bb[k],m[k],t[k]);if(v!==undefined)o[k]=v});return o}
return m}
function mergeLog(a,b){const seen=new Set(),out=[];[...(a||[]),...(b||[])].forEach(e=>{const k=e.t+'|'+e.action+'|'+e.detail;if(!seen.has(k)){seen.add(k);out.push(e)}});return out.sort((x,y)=>String(y.t).localeCompare(String(x.t))).slice(0,600)}
const cleanErr=m=>String(m||'').replace(/^(Error|Exception):\s*/i,'').trim();
const Store={mode:'local',ver:0,timer:null,dirty:false,saving:false,again:false,token:'',base:null,retry:null,warned:false,
detect(){ if(window.google&&google.script&&google.script.run)this.mode='gas'; else if(lsGet('dir_url'))this.mode='remote'; else this.mode='local'; },
gcall(fn,args){return new Promise((res,rej)=>google.script.run.withSuccessHandler(res).withFailureHandler(e=>rej(new Error(cleanErr(e&&e.message||e))))[fn](...args))},
async rcall(fn,args){const r=await fetch(lsGet('dir_url'),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args})});const j=await r.json();if(j&&j.error)throw new Error(cleanErr(j.error));return j},
async api(fn,...rest){
const call=()=>{const args=(fn==='api_login'||fn==='api_visitLogin')?rest:[this.token||'',...rest];return this.mode==='gas'?this.gcall(fn,args):this.rcall(fn,args)};
const fx=r=>fn==='api_getData'&&typeof r==='string'?JSON.parse(r):r;
try{return fx(await call())}catch(e){
if(/AUTH_REQUIRED/.test(e.message)&&fn!=='api_login'&&fn!=='api_visitLogin'){this.token='';await relogin();return fx(await call())}
throw e}},
async load(){
if(this.mode==='local'){const s=lsGet('dir_db');if(s){try{const o=JSON.parse(s);this.ver=o.__ver||0;return o}catch(e){}}return null}
const r=await this.api('api_getData');this.ver=r.version||0;return r.empty?null:r.data},
touch(){ if(ME.role==='viewer')return; this.dirty=true;setSync('busy','جارٍ الحفظ…');clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),700)},
async flush(force){
if(this.mode==='local'){ if(!this.dirty&&!force)return;
try{const o=JSON.parse(JSON.stringify(DB));o.__ver=++this.ver;
if(!lsSet('dir_db',JSON.stringify(o)))throw new Error('التخزين المحلي غير متاح في هذا المتصفح (استعمل «تصدير نسخة احتياطية»)');
this.dirty=false;setSync('ok','محفوظ تلقائياً '+clk())}catch(e){setSync('err','تعذّر الحفظ');toast('تعذّر الحفظ: '+e.message,'bad')}return}
if(this.saving){this.again=true;return}
if(!this.dirty&&!force)return;
this.saving=true;let ok=true;
try{
for(let i=0;i<4;i++){
this.dirty=false;const payload=JSON.stringify(DB);
const r=await this.api('api_saveData',payload,this.ver,!!force||i===3);
if(r.conflict){                                   // تعديل من مستخدم آخر: ندمج تلقائياً دون إزعاج
const srv=await this.api('api_getData'),theirs=normalizeDB(srv.data),mine=JSON.parse(payload);
const base=this.base?JSON.parse(this.base):theirs;
const merged=merge3(base,mine,theirs);merged.log=mergeLog(mine.log,theirs.log);
DB=normalizeDB(merged);this.ver=srv.version;this.base=JSON.stringify(theirs);this.dirty=true;UNDO=[];compute();render();updateBadges();
continue}
this.ver=r.version;this.base=payload;this.warned=false;setSync('ok','محفوظ تلقائياً ✓ '+clk());break}
}catch(e){
ok=false;
if(/صلاحية/.test(e.message)){this.dirty=false;setSync('err','للقراءة فقط');toast(e.message,'bad')}
else{this.dirty=true;setSync('err','تعذّر الحفظ — إعادة المحاولة تلقائياً…');if(!this.warned){this.warned=true;toast('تعذّر الحفظ ('+e.message+') — ستُعاد المحاولة تلقائياً','bad')}
clearTimeout(this.retry);this.retry=setTimeout(()=>this.flush(),8000)}
}finally{this.saving=false;if(ok&&(this.dirty||this.again)){this.again=false;setTimeout(()=>this.flush(),250)}}
},
async poll(){            // تحديث تلقائي حين يعدّل مستخدم آخر
if(this.mode==='local'||this.dirty||this.saving||document.hidden)return;
const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.closest('#view,#drawer,#modal'))return;
try{const v=await this.api('api_getVersion');if(v!==this.ver&&!this.dirty&&!this.saving){
const r=await this.api('api_getData');if(r.empty||this.dirty)return;DB=normalizeDB(r.data);this.ver=r.version;this.base=JSON.stringify(DB);UNDO=[];compute();render();updateBadges();setSync('ok','حُدّثت البيانات '+clk())}}catch(e){}}
};
const clk=()=>new Date().toLocaleTimeString('ar-DZ-u-nu-latn',{hour:'2-digit',minute:'2-digit'});
function setSync(k,t){const d=$('#syncDot');if(!d)return;d.className='dot '+(k==='ok'?'':k);$('#syncTxt').textContent=t}
window.addEventListener('beforeunload',e=>{if(Store.dirty&&Store.mode!=='local'){e.preventDefault();e.returnValue=''}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Store.dirty)Store.flush()});
setInterval(()=>{if(!document.hidden)Store.poll()},90000);
function compute(){
const T=new Map(DB.teachers.map(t=>[t.id,t])), S=new Map(), Lm=new Map(), A=[];
DB.levels.forEach(l=>{Lm.set(l.id,l);l.sections.forEach(s=>S.set(s.id,{l,s}));
l.subjects.forEach(sub=>l.sections.forEach(s=>{const t=sub.teachers[s.id];if(t&&t!=='NA'&&T.has(t))A.push({l,s,sub,t:T.get(t),h:+sub.hours||0})}))});
const st=new Map();DB.teachers.forEach(t=>st.set(t.id,{t,hours:0,rows:[],secs:new Set(),levels:new Set(),subs:new Map(),heads:[],extraItems:[],byType:{},extra:0}));
A.forEach(a=>{const x=st.get(a.t.id);x.hours+=a.h;x.rows.push(a);x.secs.add(a.s.id);x.levels.add(a.l.id);x.subs.set(a.sub.name,(x.subs.get(a.sub.name)||0)+a.h)});
DB.levels.forEach(l=>l.sections.forEach(s=>{if(s.headId&&st.get(s.headId))st.get(s.headId).heads.push({l,s})}));
const tyM=new Map(DB.extra.types.map(t=>[t.id,t]));DB.extra.items.forEach(it=>{const x=st.get(it.teacherId);if(!x)return;const h=+it.hours||0;x.extraItems.push(it);x.byType[it.typeId]=r2((x.byType[it.typeId]||0)+h);const ty=tyM.get(it.typeId);if(!ty||ty.counts!==false)x.extra+=h});
st.forEach(x=>{x.teach=r2(x.hours);x.extra=r2(x.extra);x.hours=r2(x.teach+x.extra);x.status=DB.meta.statuses.find(z=>z.name===x.t.status)||null;x.main=[...x.subs.entries()].sort((a,b)=>b[1]-a[1])[0]?.[0]||'';x.quota=+x.t.quota||(x.status?+x.status.quota:0)||+DB.meta.quota||22;x.pct=x.quota?x.hours/x.quota:0;x.over=x.hours>x.quota;x.gap=r2(x.hours-x.quota)});
const subIdx=new Map();DB.levels.forEach(l=>l.subjects.forEach(sb=>{const k=norm(sb.name);if(!subIdx.has(k))subIdx.set(k,subIdx.size)}));
C={T,S,Lm,A,st,subIdx};
}
const subColor=n=>{const k=norm(n),c=DB.extra&&DB.extra.colors&&DB.extra.colors[k];if(c)return c;const i=C&&C.subIdx.has(k)?C.subIdx.get(k):0;return PALETTE[i%PALETTE.length]};
const sdot=n=>`<i class="sdot" style="background:${subColor(n)}"></i>`;
const tName=id=>C.T.get(id)?.name||'—';
const secLabel=(l,s)=>`${l.name} – ${s.name}`;
function vacancies(){const v=[];DB.levels.forEach(l=>l.subjects.forEach(sub=>{if(!(+sub.hours>0))return;l.sections.forEach(s=>{const t=sub.teachers[s.id];if(!t||(t!=='NA'&&!C.T.has(t)))v.push({l,s,sub})})}));return v}
function levelStats(l){
const students=l.sections.reduce((a,s)=>a+(+s.students||0),0);
const hours=r2(l.subjects.reduce((a,x)=>a+(+x.hours||0),0));
const tset=new Set();let assigned=0;C.A.forEach(a=>{if(a.l===l){tset.add(a.t.id);assigned+=a.h}});
return {students,hours,sections:l.sections.length,subjects:l.subjects.length,teachers:tset.size,assigned:r2(assigned),avg:l.sections.length?r2(students/l.sections.length):0};
}
function snap(){UNDO.push(JSON.stringify(DB,(k,v)=>k==='log'?undefined:v));if(UNDO.length>40)UNDO.shift()}
function logEv(a,d){DB.log.unshift({t:now(),action:a,detail:d||'',u:ME.name});if(DB.log.length>600)DB.log.length=600}
function commit(action,detail,{rerender=true,noSnap=false}={}){ if(action)logEv(action,detail); compute(); Store.touch(); if(rerender)render(); updateBadges() }
function mutate(action,detail,fn,opt){snap();fn();commit(action,detail,opt)}
function undo(){
if(!can('exam')&&!can('prog'))return toast('ليست لديك صلاحية للتعديل','warn');
if(!UNDO.length)return toast('لا شيء للتراجع عنه','warn');
const log=DB.log,prev=JSON.parse(UNDO.pop());DB={...prev,log};logEv('تراجع','تم التراجع عن آخر تعديل');compute();Store.touch();render();updateBadges();toast('تم التراجع')
}
function toast(m,t=''){const e=document.createElement('div');e.className='toast '+t;e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),3200)}
function modal(html){$('#modalBox').innerHTML=html;$('#modal').classList.add('open')}
function closeModal(){$('#modal').classList.remove('open')}
function confirmDlg(msg,okLabel='تأكيد',danger=true){return new Promise(res=>{
modal(`<h3>${esc(msg)}</h3><div class="row"><button class="btn" id="cNo">إلغاء</button><button class="btn ${danger?'bad':'pri'}" id="cOk">${okLabel}</button></div>`);
$('#cNo').onclick=()=>{closeModal();res(false)};$('#cOk').onclick=()=>{closeModal();res(true)}})}
function promptDlg(title,label,val='',ph=''){return new Promise(res=>{
modal(`<h3>${esc(title)}</h3><label style="display:block;font-size:13px;color:var(--text-2)">${esc(label)}<input class="in" id="pIn" style="width:100%;margin-top:4px" value="${esc(val)}" placeholder="${esc(ph)}"></label><div class="row"><button class="btn" id="pNo">إلغاء</button><button class="btn pri" id="pOk">حفظ</button></div>`);
const i=$('#pIn');i.focus();i.select();const ok=()=>{const v=i.value.trim();if(!v){i.classList.add('err');return}closeModal();res(v)};
$('#pNo').onclick=()=>{closeModal();res(null)};$('#pOk').onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok()}})}
function openDrawer(title,html,acts=''){$('#dTitle').innerHTML=title;$('#dBody').innerHTML=html;$('#dActs').innerHTML=acts;$('#drawer').classList.add('open');$('#veil').classList.add('open');$('#drawer').scrollTop=0}
function closeDrawer(){$('#drawer').classList.remove('open');$('#veil').classList.remove('open');DR.cur=null}
const DR={cur:null};
function loadBar(x){const p=Math.min(100,Math.round(x.pct*100));return `<div class="bar" title="${x.hours} من ${x.quota}"><i class="${x.over?'over':''}" style="width:${p}%"></i></div>`}
function loadPill(x){if(!x.rows.length)return '<span class="pill">بلا إسناد</span>';if(x.over)return `<span class="pill warn">▲ فوق النصاب +${r2(x.hours-x.quota)}</span>`;if(x.hours<x.quota*.5)return '<span class="pill info">أقل من نصف النصاب</span>';if(x.hours<x.quota)return `<span class="pill">ناقص ${r2(x.quota-x.hours)}</span>`;return '<span class="pill good">كامل النصاب</span>'}
function tipBind(){const t=$('#tip');document.addEventListener('mousemove',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(el){t.textContent=el.dataset.tip;t.style.display='block';t.style.left=Math.min(e.clientX+12,innerWidth-270)+'px';t.style.top=(e.clientY+14)+'px'}else t.style.display='none'})}
function hbars(items,{max,fmt=fmtH,orange=()=>false}={}){
const m=max||Math.max(1,...items.map(i=>i.value));
return `<div class="hb">${items.map(i=>`<div class="r ${i.act?'k':''}" ${i.act?`data-act="${i.act}" data-id="${esc(i.id)}"`:''} data-tip="${esc(i.tip||i.label+': '+fmt(i.value))}"><span class="lb">${esc(i.label)}</span><span class="tr"><i class="${orange(i)?'o':''}" style="width:${Math.max(1,i.value/m*100)}%"></i></span><span class="vl">${fmt(i.value)}</span></div>`).join('')}</div>`}
function download(name,content,mime){const b=new Blob([content],{type:mime});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function toCSV(rows){return '\uFEFF'+rows.map(r=>r.map(c=>{c=String(c??'');return /[",\n;]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')).join('\r\n')}
function toXLS(rows,title){return `<html dir="rtl" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"><title>${esc(title)}</title></head><body><table border="1">${rows.map((r,i)=>'<tr>'+r.map(c=>i?`<td>${esc(c)}</td>`:`<th style="background:#ddd">${esc(c)}</th>`).join('')+'</tr>').join('')}</table></body></html>`}
function exportRows(rows,name,fmt){const f=name+'_'+new Date().toISOString().slice(0,10);if(fmt==='csv')download(f+'.csv',toCSV(rows),'text/csv;charset=utf-8');else download(f+'.xls',toXLS(rows,name),'application/vnd.ms-excel')}
function printHTML(title,body){const p=$('#print');p.innerHTML=`<div class="ph"><div style="font-weight:800;font-size:15px">${esc(DB.meta.school)}</div><div>السنة الدراسية ${esc(DB.meta.year)}</div></div><h1>${esc(title)}</h1>${body}<div class="sig"><span>تاريخ الطباعة: ${new Date().toLocaleDateString('ar-DZ-u-nu-latn')}</span><span>مدير المؤسسة${DB.meta.director?': '+esc(DB.meta.director):''}</span></div>`;
setTimeout(()=>{try{window.print()}catch(e){toast('الطباعة غير متاحة هنا','warn')}},60)}
function runChecks(){
const out=[];const q=+DB.meta.quota||22;
vacancies().forEach(v=>out.push({sev:'bad',cat:'شاغر',msg:`مادة «${v.sub.name}» بلا أستاذ في ${secLabel(v.l,v.s)} (${fmtH(v.sub.hours)} سا)`,act:'goAssign',id:v.l.id}));
C.st.forEach(x=>{if(x.over)out.push({sev:'warn',cat:'نصاب',msg:`الأستاذ(ة) ${x.t.name} يتجاوز النصاب: ${x.hours} سا من ${x.quota}`,act:'openTeacher',id:x.t.id});
else if(x.rows.length&&x.hours<x.quota*.5)out.push({sev:'info',cat:'نصاب',msg:`الأستاذ(ة) ${x.t.name} دون نصف النصاب: ${x.hours} سا من ${x.quota}`,act:'openTeacher',id:x.t.id});
if(!x.rows.length&&!x.heads.length&&x.t.active!==false)out.push({sev:'info',cat:'بلا إسناد',msg:`الأستاذ(ة) ${x.t.name} مسجّل(ة) بلا أي إسناد`,act:'openTeacher',id:x.t.id})});
const hrs=DB.levels.filter(l=>l.subjects.length).map(l=>levelStats(l).hours);
const exp=+DB.meta.expectedHours||0;
DB.levels.forEach(l=>{const s=levelStats(l);
if(l.subjects.length&&exp&&Math.abs(s.hours-exp)>.01)out.push({sev:'warn',cat:'حجم ساعي',msg:`الحجم الساعي الأسبوعي في «${l.name}» = ${fmtH(s.hours)} وليس ${exp}`,act:'goAssign',id:l.id});
l.sections.forEach(sec=>{
if(!sec.headId||!C.T.has(sec.headId))out.push({sev:'warn',cat:'مسؤول قسم',msg:`لا يوجد أستاذ مسؤول عن ${secLabel(l,sec)}`,act:'goAssign',id:l.id});
else if(l.subjects.length&&!l.subjects.some(sb=>sb.teachers[sec.id]===sec.headId))out.push({sev:'info',cat:'مسؤول قسم',msg:`مسؤول ${secLabel(l,sec)} (${tName(sec.headId)}) لا يدرّس في هذا القسم`,act:'openSection',id:sec.id});
if((+sec.students||0)>(+DB.meta.maxStudents||99))out.push({sev:'warn',cat:'اكتظاظ',msg:`${secLabel(l,sec)} فيه ${sec.students} تلميذ (الحد ${DB.meta.maxStudents})`,act:'openSection',id:sec.id});
if(!(+sec.students>0))out.push({sev:'warn',cat:'تعداد',msg:`لم يُدخل عدد التلاميذ في ${secLabel(l,sec)}`,act:'goAssign',id:l.id})});
if(!l.sections.length)out.push({sev:'warn',cat:'هيكل',msg:`المستوى «${l.name}» بلا أقسام`,act:'goAssign',id:l.id});
});
const seen=new Map();DB.teachers.forEach(t=>{const k=norm(t.name);if(seen.has(k))out.push({sev:'bad',cat:'تكرار',msg:`اسم مكرر في سجل الأساتذة: ${t.name}`,act:'openTeacher',id:t.id});seen.set(k,1)});
const sp=DB.teachers.filter(t=>!t.phone).length;if(sp)out.push({sev:'info',cat:'بيانات ناقصة',msg:`${sp} أستاذ بلا رقم هاتف مسجّل`,act:'goTeachers'});
const ss=DB.teachers.filter(t=>!t.status).length;if(ss)out.push({sev:'info',cat:'بيانات ناقصة',msg:`${ss} أستاذ بلا وضعية وظيفية (مرسّم/متعاقد…)`,act:'goTeachers'});
const order={bad:0,warn:1,info:2};return out.sort((a,b)=>order[a.sev]-order[b.sev]);
}
function insights(){
const I=[];const xs=[...C.st.values()].filter(x=>x.rows.length);const T=xs.length;
const tot=r2(xs.reduce((a,x)=>a+x.hours,0));
if(T){const top=[...xs].sort((a,b)=>b.hours-a.hours)[0];
I.push({t:'',i:'👥',x:`يشتغل ${T} أستاذاً على ${C.A.length} إسناداً، بمعدل حمل ${r2(tot/T)} ساعة أسبوعياً للأستاذ الواحد (مجموع ${tot} ساعة).`});
I.push({t:top.over?'warn':'',i:'🏆',x:`أعلى حمل ساعي: ${top.t.name} بـ ${top.hours} ساعة (النصاب ${top.quota}).`});
const over=xs.filter(x=>x.over);if(over.length)I.push({t:'warn',i:'▲',x:`${over.length} أستاذ يتجاوزون النصاب القانوني، أكثرهم زيادة ${over.sort((a,b)=>(b.hours-b.quota)-(a.hours-a.quota))[0].t.name} (+${r2(over[0].hours-over[0].quota)}).`});
else I.push({t:'good',i:'✔',x:'لا أحد يتجاوز النصاب الأسبوعي حالياً.'});
const low=xs.filter(x=>x.hours<x.quota*.5);if(low.length)I.push({t:'',i:'⬇',x:`${low.length} أستاذ دون نصف النصاب — يمكن تعويض الأحمال الزائدة بإسناد ساعات إضافية لهم.`});
const spread=xs.filter(x=>x.levels.size>=3);if(spread.length)I.push({t:'',i:'🔀',x:`${spread.length} أستاذ يدرّسون في 3 مستويات فأكثر، مما قد يعقّد التوقيت (أبرزهم ${spread.sort((a,b)=>b.levels.size-a.levels.size)[0].t.name}: ${[...spread][0].levels.size} مستويات).`});
const multi=xs.filter(x=>x.subs.size>=3);if(multi.length)I.push({t:'',i:'📚',x:`${multi.length} أستاذ يدرّسون 3 مواد مختلفة فأكثر.`});
}
const subT=new Map();C.A.forEach(a=>{const k=a.sub.name;if(!subT.has(k))subT.set(k,new Set());subT.get(k).add(a.t.id)});
const single=[...subT.entries()].filter(([k,v])=>v.size===1&&C.A.filter(a=>a.sub.name===k).length>=3);
if(single.length)I.push({t:'warn',i:'⚠',x:`${single.length} مادة يدرّسها أستاذ واحد فقط عبر 3 أقسام فأكثر (خطر غياب): ${single.slice(0,4).map(e=>e[0]).join('، ')}${single.length>4?'…':''}.`});
const lv=DB.levels.filter(l=>l.sections.length&&l.sections.some(s=>s.students)).map(l=>({l,s:levelStats(l)}));
if(lv.length){const mx=[...lv].sort((a,b)=>b.s.avg-a.s.avg)[0],mn=[...lv].sort((a,b)=>a.s.avg-b.s.avg)[0];
I.push({t:'',i:'📊',x:`أكبر متوسط تعداد للقسم: ${mx.l.name} (${mx.s.avg})، وأصغره: ${mn.l.name} (${mn.s.avg}).`})}
const students=lv.reduce((a,x)=>a+x.s.students,0);if(students&&tot)I.push({t:'',i:'🎓',x:`إجمالي التلاميذ ${students} موزعون على ${DB.levels.reduce((a,l)=>a+l.sections.length,0)} قسماً — أي ${r2(students/T)} تلميذ لكل أستاذ.`});
const fem=DB.teachers.filter(t=>t.gender==='F').length,mal=DB.teachers.filter(t=>t.gender==='M').length;if(fem+mal)I.push({t:'',i:'⚖',x:`التوزيع حسب الجنس: ${fem} أستاذة و${mal} أستاذ (${Math.round(fem/(fem+mal)*100)}% إناث).`});
const vac=vacancies();I.push(vac.length?{t:'bad',i:'⛔',x:`${vac.length} خانة إسناد شاغرة تحتاج إلى أستاذ.`}:{t:'good',i:'✔',x:'جميع المواد مسندة، لا توجد خانات شاغرة.'});
return I;
}
function vDashboard(){
const xs=[...C.st.values()],act=xs.filter(x=>x.rows.length);
const students=DB.levels.reduce((a,l)=>a+l.sections.reduce((b,s)=>b+(+s.students||0),0),0);
const secs=DB.levels.reduce((a,l)=>a+l.sections.length,0);const tot=r2(act.reduce((a,x)=>a+x.hours,0));
const vac=vacancies().length,over=act.filter(x=>x.over).length;const ch=runChecks();
const lvs=DB.levels.map(l=>({l,s:levelStats(l)}));
const bins=[['أقل من 50%',x=>x.pct<.5],['50% – 80%',x=>x.pct>=.5&&x.pct<.8],['80% – 100%',x=>x.pct>=.8&&x.hours<=x.quota],['فوق النصاب',x=>x.over]].map(([n,f])=>({n,v:act.filter(f).length}));
const bm=Math.max(1,...bins.map(b=>b.v));
const top=[...act].sort((a,b)=>b.hours-a.hours).slice(0,10);
const subH=new Map();C.A.forEach(a=>subH.set(a.sub.ministry||a.sub.name,(subH.get(a.sub.ministry||a.sub.name)||0)+a.h));
const subs=[...subH.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>({label:k,value:r2(v)}));
return `<div class="pagehead"><div><h1>لوحة القيادة</h1><p class="sub" style="margin:0">${esc(DB.meta.school)} — السنة الدراسية ${esc(DB.meta.year)}</p></div>
<div class="acts"><button class="btn" data-act="goto" data-id="reports">🖨 تقارير وطباعة</button><button class="btn pri" data-act="goto" data-id="assign">✎ تعديل الإسنادات</button></div></div>
<div class="grid g4" style="margin-bottom:14px">
<div class="card kpi"><div class="v">${DB.teachers.length}</div><div class="l">أستاذ في السجل</div><div class="n">${act.length} منهم لديهم إسناد</div></div>
<div class="card kpi"><div class="v">${secs}</div><div class="l">قسماً تربوياً</div><div class="n">في ${DB.levels.length} مستويات/أقسام</div></div>
<div class="card kpi"><div class="v">${students}</div><div class="l">تلميذ(ة)</div><div class="n">متوسط ${secs?r2(students/secs):0} للقسم</div></div>
<div class="card kpi"><div class="v">${tot}</div><div class="l">ساعة أسبوعية مسندة</div><div class="n">معدل ${act.length?r2(tot/act.length):0} لكل أستاذ</div></div>
<div class="card kpi" style="cursor:pointer" data-act="goto" data-id="checks"><div class="v" style="color:${vac?'var(--bad)':'var(--good)'}">${vac}</div><div class="l">خانة شاغرة</div><div class="n">${over} أستاذ فوق النصاب</div></div>
</div>
<div class="grid g2" style="margin-bottom:14px">
<div class="card"><h3>الحجم الساعي المسند حسب المستوى <small>ساعة/أسبوع</small></h3>${hbars(lvs.filter(x=>x.s.assigned).map(x=>({label:x.l.name,value:x.s.assigned,act:'goAssign',id:x.l.id})))}</div>
<div class="card"><h3>التلاميذ حسب المستوى <small>تلميذ</small></h3>${hbars(lvs.filter(x=>x.s.students).map(x=>({label:x.l.name,value:x.s.students,act:'goAssign',id:x.l.id})),{fmt:v=>v})}</div>
<div class="card"><h3>توزيع أحمال الأساتذة <small>نسبة من النصاب (${DB.meta.quota} سا)</small></h3>
<div class="vb">${bins.map((b,i)=>`<div class="c" data-tip="${b.n}: ${b.v} أستاذ"><b>${b.v}</b><i class="${i===3?'o':''}" style="height:${b.v/bm*78}%"></i><span>${b.n}</span></div>`).join('')}</div>
<div class="legend"><span><i></i>ضمن النصاب</span><span><i class="o"></i>فوق النصاب</span></div></div>
<div class="card"><h3>الأكثر حملاً <small>مقابل النصاب</small></h3>${hbars(top.map(x=>({label:x.t.name,value:x.hours,id:x.t.id,act:'openTeacher',tip:`${x.t.name}: ${x.hours} من ${x.quota}`})),{orange:i=>{const x=C.st.get(i.id);return x.over}})}</div>
<div class="card"><h3>الساعات حسب المادة <small>أعلى 8</small></h3>${hbars(subs)}</div>
<div class="card"><h3>قراءات سريعة <small><span class="lnk" data-act="goto" data-id="stats">كل القراءات ←</span></small></h3><div class="ins">${insights().slice(0,6).map(i=>`<div class="${i.t}"><span>${i.i}</span><span>${esc(i.x)}</span></div>`).join('')}</div></div>
</div>
<div class="card"><h3>التنبيهات <small><span class="lnk" data-act="goto" data-id="checks">عرض الكل ←</span></small></h3>
<div class="chips"><span class="pill bad">${ch.filter(c=>c.sev==='bad').length} أخطاء</span><span class="pill warn">${ch.filter(c=>c.sev==='warn').length} تنبيهات</span><span class="pill info">${ch.filter(c=>c.sev==='info').length} ملاحظات</span></div></div>`;
}
function vAssign(){
if(!UI.level||!C.Lm.has(UI.level))UI.level=DB.levels[0]?.id;
const l=C.Lm.get(UI.level);
const pills=`<div class="pills">${DB.levels.map(x=>`<button class="${x.id===UI.level?'on':''}" data-act="pickLevel" data-id="${x.id}">${esc(x.name)}</button>`).join('')}<button data-act="addLevel" style="border-style:dashed">＋ مستوى</button></div>`;
if(!l)return `<h1>الإسنادات</h1>${pills}<div class="empty">لا توجد مستويات. أضف مستوى للبدء.</div>`;
const st=levelStats(l);const mins=[...new Set(DB.levels.flatMap(x=>x.subjects.map(s=>s.ministry)).filter(Boolean))];
let h=`<div class="pagehead"><div><h1>الإسنادات — ${esc(l.name)}</h1><p class="sub" style="margin:0">اضغط على أي خانة لاختيار الأستاذ. التعديلات تُحفظ تلقائياً وتُسجَّل في السجل.</p></div>
<div class="acts"><button class="btn" data-act="renameLevel">✎ إعادة تسمية</button><button class="btn" data-act="addSection">＋ قسم</button><button class="btn" data-act="addSubject">＋ مادة</button><button class="btn bad" data-act="delLevel">🗑 حذف المستوى</button></div></div>${pills}
<datalist id="dlMin">${mins.map(m=>`<option value="${esc(m)}">`).join('')}</datalist>`;
if(!l.sections.length&&!l.subjects.length)h+=`<div class="card empty">هذا المستوى فارغ. أضف قسماً ثم مادة.</div>`;
h+=`<div class="mx"><table><thead><tr><th style="width:30px">#</th><th>مادة الوزارة</th><th>المادة</th><th>المعامل</th><th>الحجم الساعي</th>${l.sections.map(s=>`<th><div class="secH"><div class="nm"><span class="lnk" data-act="openSection" data-id="${s.id}">القسم ${esc(s.name)}</span><span><button class="btn sm ghost" data-act="renameSection" data-id="${s.id}" title="تعديل">✎</button><button class="btn sm ghost" data-act="delSection" data-id="${s.id}" title="حذف">✕</button></span></div>
<div class="head" data-act="pickHead" data-id="${s.id}" title="مسؤول القسم">${s.headId&&C.T.has(s.headId)?'👤 '+esc(tName(s.headId)):'＋ مسؤول القسم'}</div>
<div class="st">التلاميذ <input type="number" min="0" max="80" value="${s.students||0}" data-chg="students" data-id="${s.id}"></div></div></th>`).join('')}<th style="width:74px"></th></tr></thead><tbody>`;
let lastMin=null,mSpan={};
l.subjects.forEach((sub,i)=>{
const cells=l.sections.map(s=>{const t=sub.teachers[s.id];
if(t==='NA')return `<td class="c na" data-act="pickCell" data-sub="${sub.id}" data-id="${s.id}">غير معني</td>`;
if(!t||!C.T.has(t))return `<td class="c ${+sub.hours>0?'vac':'na'}" data-act="pickCell" data-sub="${sub.id}" data-id="${s.id}">${+sub.hours>0?'شاغر':'—'}</td>`;
const x=C.st.get(t);return `<td class="c ${x.over?'over':''}" data-act="pickCell" data-sub="${sub.id}" data-id="${s.id}" data-tip="${esc(x.t.name)} — الحمل ${x.hours}/${x.quota}">${esc(x.t.name)}</td>`}).join('');
h+=`<tr><td class="lab" style="text-align:center">${i+1}</td>
<td class="lab"><input list="dlMin" value="${esc(sub.ministry||'')}" data-chg="subMin" data-id="${sub.id}" placeholder="—"></td>
<td class="lab" style="border-inline-start:6px solid ${subColor(sub.name)}"><input value="${esc(sub.name)}" data-chg="subName" data-id="${sub.id}"></td>
<td class="n"><input type="number" step="0.5" min="0" max="10" value="${sub.coef??''}" data-chg="subCoef" data-id="${sub.id}"></td>
<td class="n"><input type="text" inputmode="decimal" value="${fmtH(sub.hours)}" data-chg="subHours" data-id="${sub.id}"></td>${cells}
<td class="rowact"><button data-act="moveSub" data-id="${sub.id}" data-d="-1" title="أعلى">↑</button><button data-act="moveSub" data-id="${sub.id}" data-d="1" title="أسفل">↓</button><button class="d" data-act="delSub" data-id="${sub.id}" title="حذف المادة">✕</button></td></tr>`});
const sec=l.sections.map(s=>{const tr=new Set();l.subjects.forEach(sb=>{const t=sb.teachers[s.id];if(t&&t!=='NA')tr.add(t)});return `<td style="text-align:center">${tr.size} أساتذة</td>`}).join('');
h+=`<tr class="tot"><td></td><td colspan="2">المجموع</td><td style="text-align:center">${r2(l.subjects.reduce((a,x)=>a+(+x.coef||0),0))}</td><td style="text-align:center">${fmtH(st.hours)}</td>${sec}<td></td></tr></tbody></table></div>
<p class="sub" style="margin-top:10px">▲ = الأستاذ يتجاوز نصابه. «غير معني» = المادة لا تُدرَّس في ذلك القسم. المعامل يُدخَل مرة واحدة لمجموعة المواد عند الاقتضاء.</p>`;
return h;
}
const PK={mode:null,sub:null,sec:null,sel:0,items:[]};
function openPicker(el,mode,subId,secId){
PK.mode=mode;PK.sub=subId;PK.sec=secId;const p=$('#picker');p.classList.add('open');
const r=el.getBoundingClientRect();let top=r.bottom+4,left=r.left;if(top+380>innerHeight)top=Math.max(8,r.top-380);if(left+340>innerWidth)left=innerWidth-350;if(left<8)left=8;p.style.top=top+'px';p.style.left=left+'px';
$('#pq').value='';renderPicker();setTimeout(()=>$('#pq').focus(),10)}
function closePicker(){$('#picker').classList.remove('open')}
function renderPicker(){
const q=norm($('#pq').value);const l=C.Lm.get(UI.level);const sub=l?.subjects.find(s=>s.id===PK.sub);
const cur=PK.mode==='cell'?sub?.teachers[PK.sec]:C.S.get(PK.sec)?.s.headId;
const name=sub?norm(sub.name):'';const mine=new Set();if(sub)C.A.forEach(a=>{if(norm(a.sub.name)===name)mine.add(a.t.id)});
let items=[...C.st.values()].filter(x=>x.t.active!==false||x.t.id===cur).filter(x=>!q||q.split(' ').every(tk=>norm(x.t.name+' '+x.t.specialty).includes(tk)));
const A=[],B=[];items.forEach(x=>(mine.has(x.t.id)?A:B).push(x));A.sort((a,b)=>a.t.name.localeCompare(b.t.name,'ar'));B.sort((a,b)=>a.t.name.localeCompare(b.t.name,'ar'));
PK.items=[];const row=x=>{PK.items.push(x.t.id);return `<div class="it" data-pk="${x.t.id}"><span>${esc(x.t.name)}${x.t.id===cur?' ✓':''}</span><small class="${x.hours>=x.quota?'o':''}">${x.hours}/${x.quota} سا</small></div>`};
let h='';if(PK.mode==='cell'){PK.items.push('NA','');h+=`<div class="it" data-pk="">⛔ شاغر (بلا أستاذ)</div><div class="it" data-pk="NA">⊘ غير معني بهذه المادة</div>`}else{PK.items.push('');h+=`<div class="it" data-pk="">✕ إزالة المسؤول</div>`}
PK.items=PK.items.filter((v,i,a)=>true);
if(A.length&&PK.mode==='cell')h+=`<div class="grp">يدرّسون «${esc(sub.name)}»</div>`+A.map(row).join('');
if(B.length)h+=`<div class="grp">${A.length&&PK.mode==='cell'?'بقية الأساتذة':'الأساتذة'}</div>`+B.map(row).join('');
if(!A.length&&!B.length)h+=`<div class="empty">لا نتائج — <span class="lnk" data-act="newTeacherFromPicker">إضافة أستاذ جديد</span></div>`;
$('#plist').innerHTML=h;PK.sel=-1;
}
function pickTeacher(val){
const l=C.Lm.get(UI.level);closePicker();
if(PK.mode==='head'){const s=l.sections.find(x=>x.id===PK.sec);mutate('مسؤول قسم',`${secLabel(l,s)} ← ${val?tName(val):'بدون'}`,()=>{s.headId=val||null});return}
const sub=l.subjects.find(x=>x.id===PK.sub),s=l.sections.find(x=>x.id===PK.sec);
mutate('إسناد',`${l.name} / ${s.name} / ${sub.name} ← ${val==='NA'?'غير معني':val?tName(val):'شاغر'}`,()=>{if(!val)sub.teachers[s.id]=null;else sub.teachers[s.id]=val});
if(val&&val!=='NA'){const x=C.st.get(val);if(x.over)toast(`⚠ ${x.t.name} تجاوز النصاب: ${x.hours} من ${x.quota} سا`,'warn')}
}
const statusNames=()=>DB.meta.statuses.map(s=>s.name),RANKS=['أستاذ التعليم المتوسط','أستاذ رئيسي','أستاذ مكوّن','أستاذ التعليم الثانوي','أستاذ مكوّن (ثانوي)','أستاذ التعليم الابتدائي','أخرى'];
function tSubs(t){const o=new Set((t.specialty||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean));DB.levels.forEach(l=>l.subjects.forEach(sb=>{if(Object.values(sb.teachers||{}).includes(t.id))o.add(sb.name)}));return o}
function subjOpts(){const o=new Set();DB.teachers.forEach(t=>tSubs(t).forEach(x=>o.add(x)));return [...o].sort((a,b)=>a.localeCompare(b,'ar'))}
function teacherRows(){
const f=UI.tf,q=norm(f.q);let xs=[...C.st.values()];
xs=xs.filter(x=>{const t=x.t;
if(q&&!q.split(' ').every(tk=>norm([t.name,t.specialty,t.rank,t.status,t.phone,t.email,x.main].join(' ')).includes(tk)))return false;
if(f.status&&(t.status||'')!==(f.status==='-'?'':f.status))return false;
if(f.gender&&(t.gender||'')!==f.gender)return false;
if(f.level&&!x.levels.has(f.level))return false;
if(f.subj&&!tSubs(t).has(f.subj))return false;
if(f.load==='over'&&!x.over)return false;
if(f.load==='full'&&!(x.hours===x.quota))return false;
if(f.load==='low'&&!(x.hours<x.quota*.5&&x.rows.length))return false;
if(f.load==='none'&&x.rows.length)return false;return true});
const s=f.sort;xs.sort((a,b)=>s==='hours'?b.hours-a.hours:s==='hoursAsc'?a.hours-b.hours:a.t.name.localeCompare(b.t.name,'ar'));return xs;
}
function teacherTable(xs){
if(!xs.length)return '<div class="empty">لا توجد نتائج مطابقة</div>';
return `<div class="tbl"><table><thead><tr><th>#</th><th>الأستاذ(ة)</th><th>المادة الأساسية</th><th>الوضعية</th><th>الحمل الساعي</th><th></th><th>أقسام</th><th>الهاتف</th></tr></thead><tbody>${xs.map((x,i)=>`<tr class="click" data-act="openTeacher" data-id="${x.t.id}"><td class="num">${i+1}</td><td><b>${esc(x.t.name)}</b>${x.heads.length?' <span class="pill info">مسؤول قسم</span>':''}${x.t.active===false?' <span class="pill">غير نشط</span>':''}</td><td>${esc(x.t.specialty||x.main||'—')}</td><td>${esc(x.t.status||'—')}</td><td class="num">${x.hours} / ${x.quota}</td><td style="min-width:120px">${loadBar(x)}</td><td class="num">${x.secs.size}</td><td class="num" dir="ltr" style="text-align:end">${esc(x.t.phone||'—')}</td></tr>`).join('')}</tbody></table></div>`}
function vTeachers(){
const f=UI.tf;const xs=teacherRows();
return `<div class="pagehead"><div><h1>سجل الأساتذة</h1><p class="sub" style="margin:0">${DB.teachers.length} أستاذ — ${xs.length} ظاهر بعد التصفية</p></div>
<div class="acts"><button class="btn" data-act="phQuick">📞 إدراج سريع للهواتف</button><button class="btn" data-act="exportTeachers" data-f="xls">⬇ Excel</button><button class="btn" data-act="exportTeachers" data-f="csv">⬇ CSV</button><button class="btn" data-act="tImport">📥 استيراد أساتذة / إداريين</button><button class="btn pri" data-act="newTeacher">＋ أستاذ جديد</button></div></div>
<div class="toolbar"><input type="search" id="tfq" placeholder="تصفية بالاسم/التخصص/الهاتف…" value="${esc(f.q)}" style="min-width:240px">
<select data-chg="tf" data-k="status"><option value="">كل الوضعيات</option>${statusNames().map(s=>`<option ${f.status===s?'selected':''}>${s}</option>`).join('')}<option value="-" ${f.status==='-'?'selected':''}>غير محددة</option></select>
<select data-chg="tf" data-k="gender"><option value="">الجنس</option><option value="F" ${f.gender==='F'?'selected':''}>إناث</option><option value="M" ${f.gender==='M'?'selected':''}>ذكور</option></select>
<select data-chg="tf" data-k="subj"><option value="">كل المواد</option>${subjOpts().map(m=>`<option ${f.subj===m?'selected':''}>${esc(m)}</option>`).join('')}</select>
<select data-chg="tf" data-k="level"><option value="">كل المستويات</option>${DB.levels.map(l=>`<option value="${l.id}" ${f.level===l.id?'selected':''}>${esc(l.name)}</option>`).join('')}</select>
<select data-chg="tf" data-k="load"><option value="">كل الأحمال</option><option value="over" ${f.load==='over'?'selected':''}>فوق النصاب</option><option value="full" ${f.load==='full'?'selected':''}>كامل النصاب</option><option value="low" ${f.load==='low'?'selected':''}>دون نصف النصاب</option><option value="none" ${f.load==='none'?'selected':''}>بلا إسناد</option></select>
<select data-chg="tf" data-k="sort"><option value="name">الترتيب: الاسم</option><option value="hours" ${f.sort==='hours'?'selected':''}>الأعلى حملاً</option><option value="hoursAsc" ${f.sort==='hoursAsc'?'selected':''}>الأقل حملاً</option></select></div>
<div id="tfTable">${teacherTable(xs)}</div>`;
}
function teacherForm(t){
const o=(arr,v)=>arr.map(s=>`<option ${v===s?'selected':''}>${s}</option>`).join('');
return `<div class="form" id="tform">
<label class="w">الاسم واللقب (كما في الوثائق) *<input class="in" id="tf_name" value="${esc(t.name||'')}" placeholder="مثال: بكوش جهيدة بنت سليمان"></label>
<label>الجنس<select class="in" id="tf_gender"><option value="">—</option><option value="F" ${t.gender==='F'?'selected':''}>أنثى</option><option value="M" ${t.gender==='M'?'selected':''}>ذكر</option></select></label>
<label>الوضعية<select class="in" id="tf_status"><option value="">—</option>${o(statusNames().concat(t.status&&!statusNames().includes(t.status)?[t.status]:[]),t.status)}</select></label>
<div style="grid-column:1/-1"><b style="font-size:13px">المواد التي يدرّسها (يمكن إضافة عدة مواد)</b><div id="tf_spBox" style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0">${spChips(t.specialty)}</div>
<div style="display:flex;gap:6px"><input class="in" id="tf_spNew" list="dlSp" placeholder="اكتب أو اختر مادة ثم Enter" style="flex:1"><button type="button" class="btn sm" data-act="tfSpAdd">＋ إضافة مادة</button></div><input type="hidden" id="tf_specialty" value="${esc(t.specialty||'')}">
<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-start;margin-top:8px;font-weight:600"><input type="checkbox" id="tf_lady" style="width:auto" ${t.lady?'checked':''}> 👩 سيدة (متزوجة) <span class="sub" style="font-weight:400">— لا يُجمع معها أستاذ ذكر في فوج الامتحان</span></label>
<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-start;margin-top:8px;font-weight:600"><input type="checkbox" id="tf_assistQ" style="width:auto" ${t.assistQ?'checked':''}> 🕋 مساعد(ة) في القرآن الكريم <span class="sub" style="font-weight:400">(يُدرج مع أساتذة القرآن والمساعدين)</span></label></div>
<label>الرتبة<input class="in" id="tf_rank" value="${esc(t.rank||'')}" list="dlRk"></label>
<label>الهاتف<input class="in" id="tf_phone" dir="ltr" value="${esc(t.phone||'')}" placeholder="05XXXXXXXX"><span class="hint">10 أرقام تبدأ بـ 05 أو 06 أو 07</span></label>
<label>البريد الإلكتروني<input class="in" id="tf_email" dir="ltr" value="${esc(t.email||'')}"></label>
<label>تاريخ التعيين<input class="in" id="tf_hired" type="date" value="${esc(t.hired||'')}"></label>
<label>الرقم الاستدلالي / التسجيل<input class="in" id="tf_regNo" value="${esc(t.regNo||'')}"></label>
<label>النصاب الأسبوعي الخاص<input class="in" id="tf_quota" type="number" min="0" max="40" value="${esc(t.quota||'')}" placeholder="افتراضي: ${DB.meta.quota}"></label>
<label>الحالة<select class="in" id="tf_active"><option value="1">نشط</option><option value="0" ${t.active===false?'selected':''}>غير نشط (لا يظهر في الاختيار)</option></select></label>
<label>الفرع (يمكن اختيار أكثر من فرع)<div id="tf_branch" style="display:flex;gap:4px 14px;flex-wrap:wrap;padding:6px 0">${(DB.exams?DB.exams.cfg.branches:[]).map(b=>`<label style="font-weight:400"><input type="checkbox" class="tf_br" value="${esc(b)}" ${tBrs(t).includes(b)?'checked':''}> ${esc(b)}</label>`).join('')}</div></label><label>الحجم الساعي / الأيام (نص حر)<input class="in" id="tf_workNote" value="${esc(t.workNote||'')}" placeholder="مثال: يومين، 9 ساعات"></label>
<label class="w">ملاحظات<textarea class="in" id="tf_notes" rows="2">${esc(t.notes||'')}</textarea></label>
<datalist id="dlSp">${[...new Set(DB.levels.flatMap(l=>l.subjects.map(s=>s.name)))].map(s=>`<option value="${esc(s)}">`).join('')}</datalist><datalist id="dlRk">${RANKS.map(s=>`<option value="${s}">`).join('')}</datalist></div>`}
const spList=v=>[...new Set(String(v||'').split(/[،,؛;]+/).map(x=>x.trim()).filter(Boolean))];
const spChips=v=>spList(v).map((x,i)=>`<span class="pill info" style="font-size:13px">${esc(x)} <b data-act="tfSpDel" data-i="${i}" style="cursor:pointer;margin-inline-start:4px">✕</b></span>`).join('')||'<span class="sub">لم تُضَف مادة بعد</span>';
function spRender(){const h=$('#tf_specialty'),b=$('#tf_spBox');if(!h||!b)return;b.innerHTML=spChips(h.value)}
function spAdd(){const h=$('#tf_specialty'),n=$('#tf_spNew');if(!h||!n)return;const L=spList(h.value);spList(n.value).forEach(x=>{if(!L.some(y=>norm(y)===norm(x)))L.push(x)});h.value=L.join('، ');n.value='';spRender()}
function spJoin(){spAdd();return $('#tf_specialty').value.trim()}
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='tf_spNew'&&e.key==='Enter'){e.preventDefault();spAdd()}});
const tBrs=t=>String((t&&t.branch)||'').split(/[،,]+/).map(x=>x.trim()).filter(Boolean);
function readTeacherForm(id){
const g=k=>$('#tf_'+k).value.trim();const errs=[];
const name=g('name').replace(/\s+/g,' ');if(name.length<5)errs.push(['name','الاسم قصير جداً']);
if(DB.teachers.some(t=>t.id!==id&&norm(t.name)===norm(name)))errs.push(['name','هذا الاسم مسجّل مسبقاً']);
const ph=g('phone').replace(/[\s.-]/g,'');if(ph&&!/^(0|\+213)[567]\d{8}$/.test(ph))errs.push(['phone','رقم هاتف غير صالح']);
const em=g('email');if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))errs.push(['email','بريد غير صالح']);
const q=g('quota');if(q&&(+q<1||+q>40))errs.push(['quota','النصاب بين 1 و40']);
$$('#tform .in').forEach(e=>e.classList.remove('err'));$$('#tform .errm').forEach(e=>e.remove());
if(errs.length){errs.forEach(([k,m])=>{const e=$('#tf_'+k);e.classList.add('err');e.insertAdjacentHTML('afterend',`<span class="errm">${m}</span>`)});return null}
return {name,gender:g('gender'),lady:$('#tf_lady').checked,status:g('status'),specialty:spJoin(),assistQ:$('#tf_assistQ').checked,rank:g('rank'),phone:ph,email:em,hired:g('hired'),regNo:g('regNo'),quota:q,active:g('active')!=='0',notes:g('notes'),branch:[...document.querySelectorAll('.tf_br:checked')].map(x=>x.value).join('، '),workNote:g('workNote')};
}
function attachBlock(entity,id){
const list=DB.attachments.filter(a=>a.entity===entity&&a.entityId===id);
return `<div class="card"><h3>📎 المرفقات <small>${list.length}</small></h3>${list.length?list.map(a=>`<div class="att"><span class="pill">${esc(a.cat||'وثيقة')}</span><a href="${esc(a.url||a.data||'#')}" target="_blank" rel="noopener" ${a.data?`download="${esc(a.name)}"`:''} style="flex:1">${esc(a.name)}</a><small style="color:var(--muted)">${a.size?Math.round(a.size/1024)+' كب':''} ${a.date?new Date(a.date).toLocaleDateString('ar-DZ-u-nu-latn'):''}</small><button class="btn sm ghost" data-act="delAtt" data-id="${a.id}">🗑</button></div>`).join(''):'<div class="empty" style="padding:8px">لا توجد مرفقات (قرار تعيين، شهادة طبية، محضر…)</div>'}
<div class="toolbar" style="margin:10px 0 0"><select class="in" id="attCat"><option>قرار تعيين</option><option>شهادة</option><option>محضر</option><option>إشعار إسناد</option><option>وثيقة أخرى</option></select><input type="file" id="attFile" class="in" style="flex:1"><button class="btn" data-act="upload" data-e="${entity}" data-id="${id}">رفع</button></div>
<div class="hint" style="font-size:12px;color:var(--muted)">${Store.mode==='gas'||Store.mode==='remote'?'تُحفظ الملفات في مجلد Google Drive الخاص بالمنصة.':'الوضع المحلي: تُحفظ الملفات داخل المتصفح (حتى 600 كب للملف). اربط المنصة بـ Google لرفع ملفات أكبر.'}</div></div>`}
function teacherDrawer(id,isNew){
const x=C.st.get(id);const t=x?x.t:{name:'',active:true};DR.cur={type:'teacher',id:isNew?null:id};
if(isNew){openDrawer('أستاذ جديد',teacherForm(t)+`<div><button class="btn pri" data-act="saveTeacher" data-id="">حفظ</button></div>`);return}
const g=new Map();x.rows.forEach(a=>{const k=a.l.id+a.sub.id;if(!g.has(k))g.set(k,{l:a.l,sub:a.sub,secs:[],h:a.h});g.get(k).secs.push(a.s)});
const grows=[...g.values()];
const html=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div class="chips">${t.status?`<span class="pill info">${esc(t.status)}</span>`:''}${t.gender?`<span class="pill">${t.gender==='F'?'أستاذة':'أستاذ'}</span>`:''}${x.heads.map(h=>`<span class="pill good">مسؤول ${esc(h.l.name)} – ${esc(h.s.name)}</span>`).join('')}</div>${loadPill(x)}</div>
<div class="grid g4" style="margin-top:12px;grid-template-columns:repeat(4,1fr)"><div><div style="font-size:24px;font-weight:800">${x.hours}</div><small style="color:var(--muted)">ساعة/أسبوع</small></div><div><div style="font-size:24px;font-weight:800">${x.quota}</div><small style="color:var(--muted)">النصاب</small></div><div><div style="font-size:24px;font-weight:800">${x.secs.size}</div><small style="color:var(--muted)">قسماً</small></div><div><div style="font-size:24px;font-weight:800">${x.levels.size}</div><small style="color:var(--muted)">مستويات</small></div></div>
<div class="gauge" style="margin-top:12px"><i class="${x.over?'o':''}" style="width:${Math.min(100,x.pct*100)}%"></i></div></div>
${tallyCard(x)}
<div class="card"><h3>الإسنادات الحالية <small>${grows.length} مادة</small></h3>${grows.length?`<div class="tbl"><table><thead><tr><th>المستوى</th><th>المادة</th><th>الأقسام</th><th>سا/قسم</th><th>المجموع</th></tr></thead><tbody>${grows.map(r=>`<tr><td><span class="lnk" data-act="goAssign" data-id="${r.l.id}">${esc(r.l.name)}</span></td><td>${sdot(r.sub.name)}${esc(r.sub.name)}</td><td>${r.secs.map(s=>`<span class="chip" data-act="openSection" data-id="${s.id}">${esc(s.name)}</span>`).join(' ')}</td><td class="num">${fmtH(r.h)}</td><td class="num"><b>${fmtH(r.h*r.secs.length)}</b></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">لا توجد إسنادات</div>'}</div>
<div class="card"><h3>المعلومات الشخصية والإدارية</h3>${teacherForm(t)}<div class="toolbar" style="margin:14px 0 0"><button class="btn pri" data-act="saveTeacher" data-id="${id}">💾 حفظ التعديلات</button><button class="btn" data-act="printTeacher" data-id="${id}">🖨 بطاقة</button><button class="btn" data-act="printNotice" data-id="${id}">🖨 إشعار إسناد</button><button class="btn bad" data-act="delTeacher" data-id="${id}" style="margin-inline-start:auto">🗑 حذف</button></div></div>
${attachBlock('teacher',id)}`;
openDrawer(esc(t.name),html);
}
function sectionDrawer(sid){
const e=C.S.get(sid);if(!e)return;const {l,s}=e;DR.cur={type:'section',id:sid};
const rows=l.subjects.map(sb=>({sb,t:sb.teachers[s.id]}));const tset=new Set(rows.map(r=>r.t).filter(t=>t&&t!=='NA'&&C.T.has(t)));
const hrs=r2(rows.reduce((a,r)=>a+((r.t&&r.t!=='NA')?(+r.sb.hours||0):0),0));
const html=`<div class="card"><dl class="kv"><dt>المستوى</dt><dd><span class="lnk" data-act="goAssign" data-id="${l.id}">${esc(l.name)}</span></dd><dt>القسم</dt><dd>${esc(s.name)}</dd><dt>عدد التلاميذ</dt><dd>${s.students||0}</dd>
<dt>مسؤول القسم</dt><dd>${s.headId&&C.T.has(s.headId)?`<span class="lnk" data-act="openTeacher" data-id="${s.headId}">${esc(tName(s.headId))}</span>`:'<span class="pill warn">غير محدد</span>'}</dd><dt>عدد الأساتذة</dt><dd>${tset.size}</dd><dt>الحجم الساعي المسند</dt><dd>${hrs} سا/أسبوع</dd></dl></div>
<div class="card"><h3>المواد والأساتذة</h3><div class="tbl"><table><thead><tr><th>المادة</th><th>المعامل</th><th>سا</th><th>الأستاذ(ة)</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${sdot(r.sb.name)}${esc(r.sb.name)}</td><td class="num">${r.sb.coef??'·'}</td><td class="num">${fmtH(r.sb.hours)}</td><td>${r.t==='NA'?'<span class="pill">غير معني</span>':r.t&&C.T.has(r.t)?`<span class="lnk" data-act="openTeacher" data-id="${r.t}">${esc(tName(r.t))}</span>`:(+r.sb.hours>0?'<span class="pill bad">شاغر</span>':'—')}</td></tr>`).join('')||'<tr><td colspan="4" class="empty">لا توجد مواد</td></tr>'}</tbody></table></div></div>
<div class="toolbar"><button class="btn" data-act="printSection" data-id="${sid}">🖨 بطاقة القسم</button><button class="btn" data-act="goAssign" data-id="${l.id}">✎ تعديل الإسناد</button></div>${attachBlock('section',sid)}`;
openDrawer(`${esc(l.name)} — القسم ${esc(s.name)}`,html);
}
function subjectDrawer(name){
const rows=C.A.filter(a=>norm(a.sub.name)===norm(name));DR.cur={type:'subject',id:name};
const by=new Map();rows.forEach(a=>{if(!by.has(a.t.id))by.set(a.t.id,{t:a.t,secs:[],h:0});const o=by.get(a.t.id);o.secs.push(a);o.h+=a.h});
openDrawer('مادة: '+sdot(name)+esc(name),`<div class="card"><dl class="kv"><dt>عدد الأساتذة</dt><dd>${by.size}</dd><dt>مجموع الساعات</dt><dd>${r2(rows.reduce((a,r)=>a+r.h,0))} سا/أسبوع</dd><dt>أقسام تدرَّس فيها</dt><dd>${new Set(rows.map(r=>r.s.id)).size}</dd></dl></div>
<div class="card"><h3>من يدرّسها</h3><div class="tbl"><table><thead><tr><th>الأستاذ(ة)</th><th>الأقسام</th><th>ساعات</th></tr></thead><tbody>${[...by.values()].sort((a,b)=>b.h-a.h).map(o=>`<tr class="click" data-act="openTeacher" data-id="${o.t.id}"><td>${esc(o.t.name)}</td><td>${o.secs.map(a=>`<span class="chip">${esc(a.l.name.replace('السنة ',''))} ${esc(a.s.name)}</span>`).join(' ')}</td><td class="num">${r2(o.h)}</td></tr>`).join('')}</tbody></table></div></div>`)}
function vSections(){
return `<div class="pagehead"><div><h1>الأقسام والمستويات</h1><p class="sub" style="margin:0">اضغط على قسم لعرض جميع معلوماته وأساتذته</p></div><div class="acts"><button class="btn" data-act="exportSections" data-f="xls">⬇ Excel</button><button class="btn pri" data-act="addLevel">＋ مستوى</button></div></div>
<div class="grid g2">${DB.levels.map(l=>{const s=levelStats(l);return `<div class="card"><h3><span class="lnk" data-act="goAssign" data-id="${l.id}">${esc(l.name)}</span><span class="pill">${l.cycle||''}</span></h3>
<div class="chips" style="margin-bottom:10px">${l.sections.map(x=>`<span class="chip" data-act="openSection" data-id="${x.id}"><b>${esc(x.name)}</b> · ${x.students||0} تلميذ${x.headId?'':' ⚠'}</span>`).join('')||'<span class="pill">لا أقسام</span>'}</div>
<dl class="kv"><dt>التلاميذ</dt><dd>${s.students} (متوسط ${s.avg})</dd><dt>المواد</dt><dd>${s.subjects}</dd><dt>الحجم الساعي</dt><dd>${fmtH(s.hours)} سا</dd><dt>الأساتذة</dt><dd>${s.teachers}</dd><dt>المسؤولون</dt><dd>${l.sections.map(x=>x.headId?esc(tName(x.headId)):'—').join(' ، ')||'—'}</dd></dl></div>`}).join('')}</div>`}
function buildIndex(){
const D=[];
C.st.forEach(x=>{const t=x.t;D.push({type:'teacher',id:t.id,title:t.name,sub:`${t.specialty||x.main||'—'} · ${x.hours}/${x.quota} سا`,text:norm([t.name,t.specialty,t.rank,t.status,t.phone,t.email,t.regNo,t.notes,t.gender==='F'?'استاذه':'استاذ',[...x.subs.keys()].join(' '),[...x.levels].map(i=>C.Lm.get(i).name).join(' '),x.rows.map(r=>r.s.name).join(' ')].join(' '))})});
DB.levels.forEach(l=>l.sections.forEach(s=>{const names=new Set(),subs=[];l.subjects.forEach(sb=>{const t=sb.teachers[s.id];if(t&&t!=='NA'&&C.T.has(t))names.add(tName(t));subs.push(sb.name)});
D.push({type:'section',id:s.id,title:`${l.name} – القسم ${s.name}`,sub:`${s.students||0} تلميذ · المسؤول: ${s.headId?tName(s.headId):'—'}`,text:norm(`${l.name} قسم ${s.name} ${s.students} ${s.headId?tName(s.headId):''} ${[...names].join(' ')} ${subs.join(' ')}`)})}));
const sn=new Map();C.A.forEach(a=>{if(!sn.has(a.sub.name))sn.set(a.sub.name,new Set());sn.get(a.sub.name).add(a.t.name)});
DB.levels.forEach(l=>l.subjects.forEach(sb=>{if(!sn.has(sb.name))sn.set(sb.name,new Set())}));
sn.forEach((v,k)=>D.push({type:'subject',id:k,title:k,sub:`${v.size} أستاذ`,text:norm(k+' '+[...v].join(' ')+' مادة')}));
return D;
}
const TY={teacher:['أساتذة','👤'],section:['أقسام','🏫'],subject:['مواد','📘']};
function searchDocs(q,type,limit){
const toks=norm(q).split(' ').filter(Boolean);if(!toks.length)return [];
const r=[];buildIndex().forEach(d=>{if(type&&d.type!==type)return;if(!toks.every(t=>d.text.includes(t)))return;const nt=norm(d.title);let sc=0;toks.forEach(t=>{if(nt.startsWith(t))sc+=6;else if(nt.includes(' '+t))sc+=4;else if(nt.includes(t))sc+=3;else sc+=1});r.push({d,sc})});
r.sort((a,b)=>b.sc-a.sc||a.d.title.localeCompare(b.d.title,'ar'));return limit?r.slice(0,limit).map(x=>x.d):r.map(x=>x.d)}
function openDoc(d){const t=d.type;if(t==='teacher')teacherDrawer(d.id);else if(t==='section')sectionDrawer(d.id);else subjectDrawer(d.id)}
let GS={items:[],sel:-1};
function gsearchRender(){
const q=$('#gq').value;const box=$('#gres');if(!q.trim()){box.classList.remove('open');return}
let h='';GS.items=[];['teacher','section','subject'].forEach(ty=>{const r=searchDocs(q,ty,5);if(!r.length)return;h+=`<div class="grp">${TY[ty][1]} ${TY[ty][0]}</div>`;r.forEach(d=>{GS.items.push(d);h+=`<div class="it" data-gi="${GS.items.length-1}"><span>${hl(d.title,q)}</span><small>${esc(d.sub)}</small></div>`})});
if(!h)h='<div class="empty">لا توجد نتائج</div>';else h+=`<div class="it" data-act="fullSearch" style="justify-content:center;color:var(--accent);font-weight:700">عرض كل النتائج مع التصفية المتقدمة ←</div>`;
box.innerHTML=h;box.classList.add('open');GS.sel=-1}
function vSearch(){
const s=UI.sq;
const subs=[...new Set(DB.levels.flatMap(l=>l.subjects.map(x=>x.name)))].sort((a,b)=>a.localeCompare(b,'ar'));
return `<div class="pagehead"><div><h1>البحث المتقدم</h1><p class="sub" style="margin:0">ابحث بالاسم أو الهاتف أو المادة أو القسم، وضيّق النتائج بالمرشحات</p></div><div class="acts"><button class="btn" data-act="exportSearch" data-f="xls">⬇ تصدير النتائج</button></div></div>
<div class="card" style="margin-bottom:14px"><div class="toolbar" style="margin:0"><input type="search" id="sqq" placeholder="كلمات البحث…" value="${esc(s.q)}" style="flex:1;min-width:220px;font-size:16px">
<select data-chg="sq" data-k="type"><option value="">الكل</option><option value="teacher" ${s.type==='teacher'?'selected':''}>أساتذة</option><option value="section" ${s.type==='section'?'selected':''}>أقسام</option><option value="subject" ${s.type==='subject'?'selected':''}>مواد</option></select>
<select data-chg="sq" data-k="level"><option value="">كل المستويات</option>${DB.levels.map(l=>`<option value="${l.id}" ${s.level===l.id?'selected':''}>${esc(l.name)}</option>`).join('')}</select>
<select data-chg="sq" data-k="subject"><option value="">كل المواد</option>${subs.map(x=>`<option ${s.subject===x?'selected':''}>${esc(x)}</option>`).join('')}</select>
<label style="font-size:13px">الحمل من <input class="in" type="number" min="0" style="width:64px" value="${esc(s.min)}" data-chg="sq" data-k="min"> إلى <input class="in" type="number" min="0" style="width:64px" value="${esc(s.max)}" data-chg="sq" data-k="max"></label>
<label style="font-size:13px"><input type="checkbox" ${s.head?'checked':''} data-chg="sq" data-k="head"> مسؤولو الأقسام فقط</label>
<button class="btn sm" data-act="resetSearch">إعادة ضبط</button></div></div><div id="sRes">${searchResults()}</div>`}
function searchFilter(){
const s=UI.sq;const hasF=s.level||s.subject||s.min!==''||s.max!==''||s.head;let docs;
if(s.q.trim())docs=searchDocs(s.q,s.type,0);else docs=buildIndex().filter(d=>!s.type||d.type===s.type).filter(d=>hasF||s.type||true);
if(!s.q.trim()&&!hasF&&!s.type)docs=docs.filter(d=>d.type==='teacher');
return docs.filter(d=>{
if(d.type==='teacher'){const x=C.st.get(d.id);
if(s.level&&!x.levels.has(s.level))return false;
if(s.subject&&![...x.subs.keys()].some(n=>norm(n)===norm(s.subject)))return false;
if(s.min!==''&&x.hours<+s.min)return false;if(s.max!==''&&x.hours>+s.max)return false;
if(s.head&&!x.heads.length)return false;return true}
if(d.type==='section'){const e=C.S.get(d.id);if(s.level&&e.l.id!==s.level)return false;if(s.subject&&!e.l.subjects.some(sb=>norm(sb.name)===norm(s.subject)))return false;if(s.head&&!e.s.headId)return false;if(s.min!==''||s.max!=='')return false;return true}
if(d.type==='subject'){if(s.level&&!DB.levels.find(l=>l.id===s.level).subjects.some(sb=>norm(sb.name)===norm(d.id)))return false;if(s.subject&&norm(s.subject)!==norm(d.id))return false;if(s.head||s.min!==''||s.max!=='')return false;return true}
return true});
}
function searchResults(){
const docs=searchFilter();const s=UI.sq;
if(!docs.length)return '<div class="card empty">لا توجد نتائج مطابقة</div>';
const tr=docs.filter(d=>d.type==='teacher'),sc=docs.filter(d=>d.type==='section'),sb=docs.filter(d=>d.type==='subject');let h='';
if(tr.length)h+=`<h3 style="margin:14px 0 8px">👤 أساتذة (${tr.length})</h3><div class="tbl"><table><thead><tr><th>الأستاذ(ة)</th><th>المادة</th><th>المستويات</th><th>الحمل</th><th>الوضعية</th><th>الهاتف</th></tr></thead><tbody>${tr.map(d=>{const x=C.st.get(d.id);return `<tr class="click" data-act="openTeacher" data-id="${d.id}"><td><b>${hl(x.t.name,s.q)}</b>${x.heads.length?' <span class="pill info">مسؤول</span>':''}</td><td>${esc(x.t.specialty||x.main||'—')}</td><td>${[...x.levels].map(i=>esc(C.Lm.get(i).name.replace('السنة ','').replace('ثانوي','ث'))).join('، ')||'—'}</td><td class="num">${x.hours}/${x.quota}</td><td>${esc(x.t.status||'—')}</td><td class="num" dir="ltr" style="text-align:end">${esc(x.t.phone||'—')}</td></tr>`}).join('')}</tbody></table></div>`;
if(sc.length)h+=`<h3 style="margin:14px 0 8px">🏫 أقسام (${sc.length})</h3><div class="tbl"><table><thead><tr><th>القسم</th><th>التلاميذ</th><th>المسؤول</th><th>الأساتذة</th></tr></thead><tbody>${sc.map(d=>{const e=C.S.get(d.id);const n=new Set();e.l.subjects.forEach(b=>{const t=b.teachers[e.s.id];if(t&&t!=='NA'&&C.T.has(t))n.add(t)});return `<tr class="click" data-act="openSection" data-id="${d.id}"><td><b>${hl(d.title,s.q)}</b></td><td class="num">${e.s.students||0}</td><td>${e.s.headId?esc(tName(e.s.headId)):'—'}</td><td class="num">${n.size}</td></tr>`}).join('')}</tbody></table></div>`;
if(sb.length)h+=`<h3 style="margin:14px 0 8px">📘 مواد (${sb.length})</h3><div class="tbl"><table><thead><tr><th>المادة</th><th>الأساتذة</th></tr></thead><tbody>${sb.map(d=>`<tr class="click" data-act="openSubject" data-id="${esc(d.id)}"><td><b>${sdot(d.title)}${hl(d.title,s.q)}</b></td><td>${esc(d.sub)}</td></tr>`).join('')}</tbody></table></div>`;
return h}
function vStats(){
const tabs=[['levels','حسب المستوى'],['subjects','حسب المادة'],['matrix','أستاذ × مستوى'],['load','الأحمال'],['read','القراءات التحليلية']];
let b='';const t=UI.statTab;
if(t==='levels'){b=`<div class="tbl"><table><thead><tr><th>المستوى</th><th>الأقسام</th><th>التلاميذ</th><th>متوسط القسم</th><th>المواد</th><th>الحجم الساعي</th><th>الأساتذة</th><th>ساعات مسندة</th></tr></thead><tbody>${DB.levels.map(l=>{const s=levelStats(l);return `<tr class="click" data-act="goAssign" data-id="${l.id}"><td><b>${esc(l.name)}</b></td><td class="num">${s.sections}</td><td class="num">${s.students}</td><td class="num">${s.avg}</td><td class="num">${s.subjects}</td><td class="num">${fmtH(s.hours)}</td><td class="num">${s.teachers}</td><td class="num">${s.assigned}</td></tr>`}).join('')}</tbody></table></div>`}
if(t==='subjects'){const m=new Map();C.A.forEach(a=>{const k=a.sub.name;if(!m.has(k))m.set(k,{n:k,t:new Set(),s:new Set(),h:0});const o=m.get(k);o.t.add(a.t.id);o.s.add(a.s.id);o.h+=a.h});
b=`<div class="tbl"><table><thead><tr><th>المادة</th><th>الأساتذة</th><th>الأقسام</th><th>مجموع الساعات</th><th>ساعات/أستاذ</th></tr></thead><tbody>${[...m.values()].sort((a,b)=>b.h-a.h).map(o=>`<tr class="click" data-act="openSubject" data-id="${esc(o.n)}"><td><b>${esc(o.n)}</b></td><td class="num">${o.t.size}${o.t.size===1?' <span class="pill warn">واحد</span>':''}</td><td class="num">${o.s.size}</td><td class="num">${r2(o.h)}</td><td class="num">${r2(o.h/o.t.size)}</td></tr>`).join('')}</tbody></table></div>`}
if(t==='matrix'){const lv=DB.levels.filter(l=>l.subjects.length);const rows=[...C.st.values()].filter(x=>x.rows.length).sort((a,b)=>b.hours-a.hours);
const cell=(x,l)=>{let h=0;x.rows.forEach(a=>{if(a.l===l)h+=a.h});return r2(h)};const mx=Math.max(1,...rows.flatMap(x=>lv.map(l=>cell(x,l))));
b=`<div class="tbl"><table class="heat"><thead><tr><th style="text-align:start">الأستاذ(ة)</th>${lv.map(l=>`<th title="${esc(l.name)}">${esc(l.name.replace('السنة ','').replace('الأولى','1').replace('الثانية','2').replace('الثالثة','3').replace('الرابعة','4').replace('ثانوي','ث').replace('متوسط','م').replace('ج.م.','جم').replace('ج. م.','جم'))}</th>`).join('')}<th>المجموع</th></tr></thead><tbody>${rows.map(x=>`<tr class="click" data-act="openTeacher" data-id="${x.t.id}"><td style="text-align:start">${esc(x.t.name)}</td>${lv.map(l=>{const v=cell(x,l);return `<td data-tip="${esc(x.t.name)} / ${esc(l.name)}: ${v} سا" style="background:${v?`color-mix(in srgb,var(--series-1) ${Math.round(12+v/mx*70)}%,transparent)`:'transparent'}">${v||''}</td>`}).join('')}<td><b>${x.hours}</b></td></tr>`).join('')}</tbody></table></div>`}
if(t==='load'){const xs=[...C.st.values()].filter(x=>x.rows.length).sort((a,b)=>b.hours-a.hours);b=`<div class="card">${hbars(xs.map(x=>({label:x.t.name,value:x.hours,id:x.t.id,act:'openTeacher',tip:`${x.t.name}: ${x.hours} من ${x.quota}`})),{orange:i=>{const x=C.st.get(i.id);return x.over}})}<div class="legend"><span><i></i>ضمن النصاب</span><span><i class="o"></i>فوق النصاب</span></div></div>`}
if(t==='read')b=`<div class="ins">${insights().map(i=>`<div class="${i.t}"><span>${i.i}</span><span>${esc(i.x)}</span></div>`).join('')}</div>`;
return `<div class="pagehead"><div><h1>الإحصائيات والقراءات</h1><p class="sub" style="margin:0">أرقام محسوبة آلياً من الإسنادات الحالية</p></div><div class="acts"><button class="btn" data-act="exportStat" data-f="xls">⬇ تصدير هذا الجدول</button></div></div>
<div class="tabs">${tabs.map(([k,n])=>`<button class="${k===t?'on':''}" data-act="statTab" data-id="${k}">${n}</button>`).join('')}</div>${b}`}
function vChecks(){
const ch=runChecks();const cats=['الكل',...new Set(ch.map(c=>c.cat))];const f=UI.chk||'الكل';
const list=ch.filter(c=>f==='الكل'||c.cat===f);const nm={bad:'خطأ',warn:'تنبيه',info:'ملاحظة'};
return `<div class="pagehead"><div><h1>فحص جودة الإسنادات</h1><p class="sub" style="margin:0">${ch.length?`${ch.filter(c=>c.sev==='bad').length} أخطاء · ${ch.filter(c=>c.sev==='warn').length} تنبيهات · ${ch.filter(c=>c.sev==='info').length} ملاحظات`:'كل شيء سليم ✔'}</p></div></div>
<div class="pills">${cats.map(c=>`<button class="${c===f?'on':''}" data-act="chkCat" data-id="${esc(c)}">${esc(c)}</button>`).join('')}</div>
${list.length?`<div class="tbl"><table><tbody>${list.map(c=>`<tr class="click" data-act="${c.act}" data-id="${esc(c.id||'')}"><td style="width:80px"><span class="pill ${c.sev}">${nm[c.sev]}</span></td><td style="width:110px;color:var(--muted)">${esc(c.cat)}</td><td>${esc(c.msg)}</td><td style="width:60px;color:var(--accent)">فتح ←</td></tr>`).join('')}</tbody></table></div>`:'<div class="card empty">لا توجد ملاحظات في هذا التصنيف 🎉</div>'}`}
function updateBadges(){const n=runChecks().filter(c=>c.sev==='bad').length;const b=$('#chkBadge');if(b){b.textContent=n;b.style.display=n?'':'none'}}
/* ============================================================
وحدة برنامج الامتحانات + طباعة الأظرفة
============================================================ */
const DAYS=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const pad2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const pdate=s=>{const a=String(s).split('-').map(Number);return new Date(a[0],a[1]-1,a[2])};
const fdt=s=>{if(!s)return '—';const d=pdate(s);return DAYS[d.getDay()]+' '+pad2(d.getDate())+'/'+pad2(d.getMonth()+1)+'/'+d.getFullYear()};
const tmin=t=>{const a=String(t||'0:0').split(':').map(Number);return (a[0]||0)*60+(a[1]||0)};
const hhmm=t=>String(t||'').slice(0,5);
const ovl=(a,b)=>a.date&&a.date===b.date&&tmin(a.start)<tmin(b.end)&&tmin(b.start)<tmin(a.end);
function exDefaults(){return {cfg:{title:'امتحانات الفصل الأول',start:'',end:'',skip:[5,6],skipDates:'',
slots:[{id:'s1',label:'الفترة الأولى',start:'08:00',end:'10:00'},{id:'s2',label:'الفترة الثانية',start:'10:30',end:'12:00'}],
maxPerDay:2,hiCoef:4,midCoef:2,dur:{hi:120,mid:90,lo:60},branches:['القصر','العطروش']},items:[]}}
function envDefaults(){return {cfg:{preset:'F15',w:22,h:11,school:true,subject:true,levels:true,session:true,fontSize:40,offX:0,offY:0,border:false,extra:[],font:'Tajawal',nameWeight:800,nameColor:'#000000',salute:true,salM:'إلى الأستاذ الفاضل:',salF:'إلى الأستاذة الفاضلة:',saluteSize:18,saluteWeight:700,saluteColor:'#000000',line2Size:0,gap:0.25},extras:[],over:{}}}
const ENV_PRESETS={F15:[22,11],DL:[22,11],C6:[16.2,11.4],C5:[22.9,16.2],B5:[25,17.6],C4:[32.4,22.9],'مخصص':[22,11]};
const ecfg=()=>DB.exams.cfg;
UI.ex={tab:'plan',scope:'all',level:''};
UI.env={level:'',branch:'',subject:'',q:'',unsel:new Set(),prev:0};
function inScope(l,sc){
if(sc==='all')return true;
if(sc.indexOf('cycle:')===0)return l.cycle===sc.slice(6);
if(sc.indexOf('branch:')===0)return l.sections.some(s=>s.branch===sc.slice(7));
return true}
function scopeSecs(l,sc){return sc.indexOf('branch:')===0?l.sections.filter(s=>s.branch===sc.slice(7)):l.sections}
function scopeName(sc){if(sc==='all')return 'عام (كل المؤسسة)';if(sc.indexOf('cycle:')===0)return 'طور '+sc.slice(6);return 'فرع '+sc.slice(7)}
function scopeOpts(cur){
const o=[['all','عام (كل المؤسسة)'],['cycle:متوسط','طور المتوسط'],['cycle:ثانوي','طور الثانوي'],...ecfg().branches.map(b=>['branch:'+b,'فرع '+b])];
return o.map(([v,n])=>`<option value="${esc(v)}" ${cur===v?'selected':''}>${esc(n)}</option>`).join('')}
const examSubs=l=>l.subjects.filter(s=>+s.hours>0);
const exTerm=()=>ecfg().term||'t1';
function exNeMap(){const c=ecfg();if(!c.ne)c.ne={};const t=exTerm();if(!c.ne[t]){c.ne[t]={};DB.levels.forEach(l=>l.subjects.forEach(s=>{if(s.noExam)c.ne[t][s.id]=1}))}return c.ne[t]}
const exNo=s=>!!exNeMap()[s.id];
const exNoSet=(s,v)=>{const m=exNeMap();if(v)m[s.id]=1;else delete m[s.id]};
function needMin(sub){const c=ecfg(),k=sub.coef==null?1:+sub.coef;return k>=+c.hiCoef?+c.dur.hi:k>=+c.midCoef?+c.dur.mid:+c.dur.lo}
const itemOf=(lid,sid)=>DB.exams.items.find(i=>i.levelId===lid&&i.subId===sid);
function itemTeachers(l,sub,sc){const s=new Set();scopeSecs(l,sc||'all').forEach(x=>{const t=sub.teachers[x.id];if(t&&t!=='NA'&&C.T.has(t))s.add(t)});return s}
function examDays(){
const c=ecfg();if(!c.start||!c.end)return [];
const skipD=new Set(String(c.skipDates||'').split(/[\s,;،]+/).filter(Boolean));const out=[];
for(let d=pdate(c.start),e=pdate(c.end);d<=e&&out.length<400;d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)){
if(c.skip.includes(d.getDay()))continue;if(skipD.has(ymd(d)))continue;out.push(ymd(d))}
return out}
const slotLen=s=>tmin(s.end)-tmin(s.start);
function slotOf(it){const s=ecfg().slots.find(x=>x.start===it.start&&x.end===it.end);return s?s.id:''}
const lvShort=n=>n.replace('السنة ','').replace('الأولى','1').replace('الثانية','2').replace('الثالثة','3').replace('الرابعة','4').replace('ثانوي','ث').replace('متوسط','م').replace('ج.م.','جم').replace('ج. م.','جم');
function genExams(sc){
const c=ecfg(),D=examDays();
if(!D.length)return {err:'حدّد تاريخ البداية والنهاية (والأيام المتاحة) في تبويب الإعداد'};
if(!c.slots.length)return {err:'أضف فترة زمنية واحدة على الأقل في الإعداد'};
const lv=DB.levels.filter(l=>inScope(l,sc)&&examSubs(l).some(s=>!exNo(s)));
if(!lv.length)return {err:'لا توجد مستويات ضمن هذا النطاق (تحقق من تعيين الأقسام على الفروع)'};
const ids=new Set(lv.map(l=>l.id));
const keep=DB.exams.items.filter(i=>!ids.has(i.levelId)),placed=keep.slice(),unplaced=[];
const per=lv.map(l=>examSubs(l).filter(s=>!exNo(s)).map((s,i)=>({l,s,i})).sort((a,b)=>((b.s.coef==null?1:b.s.coef)-(a.s.coef==null?1:a.s.coef))||a.i-b.i));
const tasks=[];for(let r=0;per.some(a=>r<a.length);r++)per.forEach(a=>{if(a[r])tasks.push(a[r])});
const slots=c.slots.map(s=>({...s,len:slotLen(s)}));
const tcache=new Map();const tset=(l,s)=>{const k=l.id+s.id;if(!tcache.has(k))tcache.set(k,itemTeachers(l,s));return tcache.get(k)};
const bad=(l,s,date,sl)=>{
const a=tset(l,s);
for(const p of placed){
if(p.date!==date)continue;if(!(tmin(sl.start)<tmin(p.end)&&tmin(p.start)<tmin(sl.end)))continue;
if(p.levelId===l.id)return true;
const pl=C.Lm.get(p.levelId),ps=pl&&pl.subjects.find(x=>x.id===p.subId);
if(ps){for(const t of tset(pl,ps))if(a.has(t))return true}}
return false};
const cnt=(l,date)=>placed.filter(p=>p.levelId===l.id&&p.date===date).length;
tasks.forEach(({l,s})=>{
const need=needMin(s);let done=false;
for(const pass of [1,2,3]){
if(done)break;
for(const date of D){
const n=cnt(l,date);if(pass===1?n>0:n>=c.maxPerDay)continue;
for(const sl of slots){
if(pass<3&&sl.len<need)continue;if(bad(l,s,date,sl))continue;
placed.push({id:uid('E'),levelId:l.id,subId:s.id,date,start:sl.start,end:sl.end,note:''});done=true;break}
if(done)break}}
if(!done)unplaced.push(l.name+' — '+s.name)});
return {items:placed,unplaced,count:placed.length-keep.length}}
function exConflicts(){
const c=ecfg(),its=DB.exams.items.filter(i=>C.Lm.has(i.levelId)),out=[],flag=new Map();
const mark=(id,t)=>{if(!flag.has(id))flag.set(id,[]);flag.get(id).push(t)};
const nm=i=>{const l=C.Lm.get(i.levelId),s=l.subjects.find(x=>x.id===i.subId);return {l,s,txt:`${l.name} / ${s?s.name:'؟'}`}};
const D=new Set(examDays());
its.forEach(i=>{
if(!i.date)return;const n=nm(i);if(!n.s){return}
if(tmin(i.end)<=tmin(i.start)){out.push({sev:'bad',msg:`وقت غير صالح (النهاية قبل البداية): ${n.txt}`,id:i.id});mark(i.id,'وقت غير صالح')}
if(c.start&&c.end&&!D.has(i.date)){out.push({sev:'warn',msg:`خارج الأيام المتاحة (${fdt(i.date)}): ${n.txt}`,id:i.id});mark(i.id,'خارج الأيام المتاحة')}});
for(let a=0;a<its.length;a++)for(let b=a+1;b<its.length;b++){
const x=its[a],y=its[b];if(!ovl(x,y))continue;const nx=nm(x),ny=nm(y);if(!nx.s||!ny.s)continue;
if(x.levelId===y.levelId){out.push({sev:'bad',msg:`تداخل لنفس المستوى ${fdt(x.date)}: «${nx.s.name}» و«${ny.s.name}» (${nx.l.name})`,id:x.id});mark(x.id,'تداخل مستوى');mark(y.id,'تداخل مستوى');continue}
const A=itemTeachers(nx.l,nx.s),common=[...itemTeachers(ny.l,ny.s)].filter(t=>A.has(t));
if(common.length){out.push({sev:'bad',msg:`أستاذ في امتحانين متزامنين ${fdt(x.date)} ${hhmm(x.start)}: ${common.map(tName).join('، ')} — ${nx.txt} ↔ ${ny.txt}`,id:x.id});mark(x.id,'تعارض أستاذ');mark(y.id,'تعارض أستاذ')}}
const cnt=new Map();its.forEach(i=>{if(!i.date)return;const k=i.levelId+'|'+i.date;cnt.set(k,(cnt.get(k)||0)+1)});
cnt.forEach((v,k)=>{if(v>c.maxPerDay){const [lid,d]=k.split('|');out.push({sev:'warn',msg:`${C.Lm.get(lid).name}: ${v} امتحانات في ${fdt(d)} (الحد ${c.maxPerDay})`,id:null})}});
DB.levels.forEach(l=>{const miss=examSubs(l).filter(s=>!exNo(s)&&!(itemOf(l.id,s.id)&&itemOf(l.id,s.id).date));if(miss.length)out.push({sev:'info',msg:`${l.name}: ${miss.length} مادة بلا تاريخ (${miss.slice(0,3).map(s=>s.name).join('، ')}${miss.length>3?'…':''})`,id:null})});
return {list:out,flag}}
function vExams(){
const X=UI.ex,c=ecfg(),sc=X.scope;
const tabs=[['plan','البرنامج'],['grid','الشبكة الزمنية'],['board','جدول المراقبة'],['guards','الحراس'],['conf','التعارضات'],['setup','الإعداد (التواريخ والتواقيت والفروع)'],['print','الطباعة والتصدير']];
const cf=X.tab==='conf'||X.tab==='plan'||X.tab==='board'?exConflicts():null;
let b='';
if(X.tab==='plan')b=exPlan(cf);
if(X.tab==='grid')b=exGrid();
if(X.tab==='board')b=exBoard();
if(X.tab==='guards')b=exGuardsView();
if(X.tab==='conf')b=exConfView(cf);
if(X.tab==='setup')b=exSetup();
if(X.tab==='print')b=exPrintView();
const nconf=cf?cf.list.filter(x=>x.sev==='bad').length:0;
return `<div class="pagehead"><div><h1>برنامج الامتحانات</h1><p class="sub" style="margin:0">${esc(c.title)} — يُولَّد انطلاقاً من الإسنادات ويراعي تعارض الأساتذة والمستويات</p></div>
<div class="acts">${X.tab!=='setup'?`<label style="font-size:13px;color:var(--text-2)">العرض: <select class="in" data-chg="exScope">${scopeOpts(sc)}</select></label>`:''}</div></div>
<div class="tabs">${tabs.map(([k,n])=>`<button class="${k===X.tab?'on':''}" data-act="exTab" data-id="${k}">${n}${k==='conf'&&nconf?` <span class="pill bad">${nconf}</span>`:''}</button>`).join('')}</div>${b}`}
function exPlan(cf){
const sc=UI.ex.scope,lv=DB.levels.filter(l=>inScope(l,sc)&&examSubs(l).length);
const total=lv.reduce((a,l)=>a+examSubs(l).filter(s=>!exNo(s)).length,0),dated=lv.reduce((a,l)=>a+examSubs(l).filter(s=>!exNo(s)&&itemOf(l.id,s.id)&&itemOf(l.id,s.id).date).length,0);
if(!lv.length)return `<div class="card empty">لا توجد مستويات في «${esc(scopeName(sc))}». ${sc.indexOf('branch:')===0?'عيّن الأقسام على الفروع من تبويب «الإعداد».':''}</div>`;
const slotOpts=cur=>`<option value="">مخصّص</option>`+c0().slots.map(s=>`<option value="${s.id}" ${cur===s.id?'selected':''}>${esc(s.label)} (${s.start}–${s.end})</option>`).join('');
function c0(){return ecfg()}
let h=`<div class="toolbar"><button class="btn pri" data-act="exGen">⚡ توليد تلقائي (${esc(scopeName(sc))})</button><button class="btn bad" data-act="exClear">مسح البرنامج</button><span class="pill ${dated===total?'good':'warn'}">${dated} / ${total} مادة مجدولة</span></div>
<div class="tbl"><table><thead><tr><th>يُمتحن</th><th>المادة</th><th>المعامل</th><th>الأساتذة</th><th>التاريخ</th><th>الفترة</th><th>من</th><th>إلى</th><th>المدة</th><th></th></tr></thead><tbody>`;
lv.forEach(l=>{
const secs=scopeSecs(l,sc);
h+=`<tr><td colspan="10" style="background:var(--accent-2);font-weight:700">${esc(l.name)} <span style="font-weight:400;color:var(--text-2)">— الأقسام: ${secs.map(s=>esc(s.name)+(s.branch?` (${esc(s.branch)})`:'')).join('، ')||'—'}</span></td></tr>`;
examSubs(l).forEach(sb=>{
const it=itemOf(l.id,sb.id),T=[...itemTeachers(l,sb,sc)].map(tName),fl=it&&cf.flag.get(it.id);
const dur=it&&it.date?tmin(it.end)-tmin(it.start):0;
h+=`<tr style="${exNo(sb)?'opacity:.45':''}"><td style="text-align:center"><input type="checkbox" ${exNo(sb)?'':'checked'} data-chg="exToggle" data-l="${l.id}" data-s="${sb.id}"></td>
<td>${sdot(sb.name)}${esc(sb.name)}</td><td class="num">${sb.coef==null?'·':sb.coef}</td><td style="font-size:12.5px;max-width:260px">${T.slice(0,3).map(esc).join('، ')}${T.length>3?` <span class="pill">+${T.length-3}</span>`:''}</td>
<td><input class="in" type="date" value="${it?it.date||'':''}" data-chg="exDate" data-l="${l.id}" data-s="${sb.id}" ${exNo(sb)?'disabled':''}></td>
<td><select class="in" data-chg="exSlot" data-l="${l.id}" data-s="${sb.id}" ${exNo(sb)?'disabled':''}>${it?slotOpts(slotOf(it)):'<option value="">—</option>'+c0().slots.map(s=>`<option value="${s.id}">${esc(s.label)} (${s.start}–${s.end})</option>`).join('')}</select></td>
<td><input class="in" type="time" value="${it?hhmm(it.start):''}" style="width:122px" data-chg="exStart" data-l="${l.id}" data-s="${sb.id}" ${exNo(sb)?'disabled':''}></td>
<td><input class="in" type="time" value="${it?hhmm(it.end):''}" style="width:122px" data-chg="exEnd" data-l="${l.id}" data-s="${sb.id}" ${exNo(sb)?'disabled':''}></td>
<td class="num">${dur?dur+' د':'—'}${it&&it.date&&dur&&dur<needMin(sb)?` <span class="pill warn" title="المطلوب ${needMin(sb)} د">قصيرة</span>`:''}</td>
<td>${fl?`<span class="pill bad" title="${esc(fl.join('، '))}">⚠ ${esc(fl[0])}</span>`:it&&it.date?'<span class="pill good">✓</span>':''} ${it?`<button class="btn sm ghost" data-act="exDelItem" data-id="${it.id}" title="إزالة الموعد">✕</button>`:''}</td></tr>`})});
return h+'</tbody></table></div><p class="sub" style="margin-top:10px">التوليد التلقائي يوزّع المواد الأعلى معاملاً أولاً، بامتحان واحد يومياً للمستوى متى أمكن، ويتجنّب تزامن أستاذ واحد في امتحانين. يمكنك تعديل أي موعد يدوياً بعد التوليد.</p>'}
function exGrid(){
const sc=UI.ex.scope,lids=new Set(DB.levels.filter(l=>inScope(l,sc)).map(l=>l.id));
const its=DB.exams.items.filter(i=>lids.has(i.levelId)&&i.date&&C.Lm.has(i.levelId)&&C.Lm.get(i.levelId).subjects.some(s=>s.id===i.subId));
if(!its.length)return '<div class="card empty">لا توجد مواعيد بعد. استعمل «توليد تلقائي» من تبويب البرنامج.</div>';
const cf=exConflicts();
const dates=[...new Set(its.map(i=>i.date))].sort(),cols=[...new Set(its.map(i=>i.start+'-'+i.end))].sort();
const lab=k=>{const s=ecfg().slots.find(x=>x.start+'-'+x.end===k);return (s?s.label+'<br>':'')+'<span dir="ltr">'+k.replace('-',' – ')+'</span>'};
return `<div class="tbl"><table><thead><tr><th>التاريخ</th>${cols.map(k=>`<th>${lab(k)}</th>`).join('')}</tr></thead><tbody>${dates.map(d=>`<tr><td style="white-space:nowrap"><b>${fdt(d)}</b></td>${cols.map(k=>{
const cell=its.filter(i=>i.date===d&&i.start+'-'+i.end===k);
return `<td>${cell.map(i=>{const l=C.Lm.get(i.levelId),s=l.subjects.find(x=>x.id===i.subId),f=cf.flag.get(i.id);return `<span class="chip" style="display:inline-block;margin:2px;border-inline-start:5px solid ${subColor(s.name)};${f?'border-color:var(--bad);background:var(--bad-bg)':''}" title="${f?esc(f.join('، ')):''}"><b>${esc(lvShort(l.name))}</b> · ${esc(s.name)}</span>`}).join('')}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
function exConfView(cf){
const sc=UI.ex.scope;const lids=new Set(DB.levels.filter(l=>inScope(l,sc)).map(l=>l.id));
const byId=new Map(DB.exams.items.map(i=>[i.id,i]));
const L=cf.list.filter(x=>!x.id||(byId.get(x.id)&&lids.has(byId.get(x.id).levelId)));
const nm={bad:'خطأ',warn:'تنبيه',info:'ملاحظة'};
if(!L.length)return '<div class="card empty">✔ لا توجد تعارضات في «'+esc(scopeName(sc))+'»</div>';
return `<div class="tbl"><table><tbody>${L.map(x=>`<tr class="${x.id?'click':''}" ${x.id?`data-act="exTab" data-id="plan"`:''}><td style="width:70px"><span class="pill ${x.sev}">${nm[x.sev]}</span></td><td>${esc(x.msg)}</td></tr>`).join('')}</tbody></table></div>`}
function exSetup(){
const c=ecfg();
return `<div class="grid g2"><div class="card"><h3>الدورة والتواريخ</h3><div class="form">
<label class="w">عنوان الدورة<input class="in" value="${esc(c.title)}" data-chg="exCfg" data-k="title"></label>
<label>بداية الامتحانات<input class="in" type="date" value="${esc(c.start)}" data-chg="exCfg" data-k="start"></label>
<label>نهاية الامتحانات<input class="in" type="date" value="${esc(c.end)}" data-chg="exCfg" data-k="end"></label>
<label class="w">أيام العطلة الأسبوعية (لا امتحانات فيها)<span style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px">${DAYS.map((d,i)=>`<label style="flex-direction:row;gap:4px;align-items:center"><input type="checkbox" ${c.skip.includes(i)?'checked':''} data-chg="exSkip" data-d="${i}">${d}</label>`).join('')}</span></label>
<label class="w">أيام مستثناة (عطل رسمية) — تواريخ بصيغة 2026-12-25 يفصل بينها فاصل<textarea class="in" rows="2" data-chg="exCfg" data-k="skipDates" dir="ltr">${esc(c.skipDates)}</textarea></label>
<label>أقصى عدد امتحانات للمستوى يومياً<input class="in" type="number" min="1" max="4" value="${c.maxPerDay}" data-chg="exCfg" data-k="maxPerDay"></label></div></div>
<div class="card"><h3>مدة الامتحان حسب المعامل</h3><div class="form">
<label>معامل ≥ (طويل)<input class="in" type="number" min="1" max="10" value="${c.hiCoef}" data-chg="exCfg" data-k="hiCoef"></label><label>المدة (دقيقة)<input class="in" type="number" min="30" max="240" step="5" value="${c.dur.hi}" data-chg="exDur" data-k="hi"></label>
<label>معامل ≥ (متوسط)<input class="in" type="number" min="1" max="10" value="${c.midCoef}" data-chg="exCfg" data-k="midCoef"></label><label>المدة (دقيقة)<input class="in" type="number" min="30" max="240" step="5" value="${c.dur.mid}" data-chg="exDur" data-k="mid"></label>
<label>معامل أقل (قصير)<input class="in" value="—" disabled></label><label>المدة (دقيقة)<input class="in" type="number" min="30" max="240" step="5" value="${c.dur.lo}" data-chg="exDur" data-k="lo"></label></div>
<p class="sub" style="margin-top:8px">تُستعمل لاختيار الفترة المناسبة عند التوليد التلقائي.</p></div></div>
<div class="card" style="margin-top:14px"><h3>التواقيت (الفترات اليومية) <button class="btn sm" data-act="exAddSlot">＋ فترة</button></h3>
<div class="tbl"><table><thead><tr><th>التسمية</th><th>من</th><th>إلى</th><th>المدة</th><th></th></tr></thead><tbody>${c.slots.map((s,i)=>`<tr><td><input class="in" value="${esc(s.label)}" data-chg="exSlotCfg" data-i="${i}" data-k="label"></td><td><input class="in" type="time" value="${s.start}" data-chg="exSlotCfg" data-i="${i}" data-k="start"></td><td><input class="in" type="time" value="${s.end}" data-chg="exSlotCfg" data-i="${i}" data-k="end"></td><td class="num">${slotLen(s)} د</td><td><button class="btn sm ghost" data-act="exDelSlot" data-id="${i}">✕</button></td></tr>`).join('')}</tbody></table></div></div>
<div class="card" style="margin-top:14px"><h3>الفروع وتوزيع الأقسام</h3>
<div class="toolbar"><label style="font-size:13px">أسماء الفروع (مفصولة بـ «،»): <input class="in" style="min-width:260px" value="${esc(c.branches.join('، '))}" data-chg="exBranches"></label></div>
<div class="tbl"><table><thead><tr><th>المستوى</th><th>تعيين كل المستوى</th><th>الأقسام</th></tr></thead><tbody>${DB.levels.filter(l=>l.sections.length).map(l=>`<tr><td><b>${esc(l.name)}</b></td><td><select class="in" data-chg="lvBranch" data-id="${l.id}"><option value="">—</option>${c.branches.map(b=>`<option>${esc(b)}</option>`).join('')}</select></td><td>${l.sections.map(s=>`<span style="display:inline-flex;gap:4px;align-items:center;margin:2px 8px 2px 0">القسم ${esc(s.name)} <select class="in" style="padding:3px 6px" data-chg="secBranch" data-id="${s.id}"><option value="">—</option>${c.branches.map(b=>`<option ${s.branch===b?'selected':''}>${esc(b)}</option>`).join('')}</select></span>`).join('')}</td></tr>`).join('')}</tbody></table></div></div>`}
function examRows(sc){
const out=[];DB.exams.items.forEach(i=>{const l=C.Lm.get(i.levelId);if(!l||!i.date||!inScope(l,sc))return;const s=l.subjects.find(x=>x.id===i.subId);if(!s||exNo(s))return;
out.push({i,l,s,secs:scopeSecs(l,sc).map(x=>x.name).join('، '),T:[...itemTeachers(l,s,sc)].map(tName)})});
return out.sort((a,b)=>a.i.date.localeCompare(b.i.date)||a.i.start.localeCompare(b.i.start)||DB.levels.indexOf(a.l)-DB.levels.indexOf(b.l))}
function exPrintView(){
const tOpt=[...C.st.values()].filter(x=>x.rows.length).sort((a,b)=>a.t.name.localeCompare(b.t.name,'ar')).map(x=>`<option value="${x.t.id}">${esc(x.t.name)}</option>`).join('');
return `<div class="grid g3"><div class="card"><h3>🖨 البرنامج العام</h3><p class="sub">جدول واحد مرتب بالتاريخ والساعة — النطاق: <b>${esc(scopeName(UI.ex.scope))}</b>.</p><button class="btn pri" data-act="exPrint" data-m="date">طباعة</button></div>
<div class="card"><h3>🖨 برنامج كل مستوى (صفحة لكل مستوى)</h3><p class="sub">للتعليق في الأقسام، النطاق: <b>${esc(scopeName(UI.ex.scope))}</b>.</p><button class="btn pri" data-act="exPrint" data-m="level">طباعة</button></div>
<div class="card"><h3>👤 برنامج الأساتذة</h3><select class="in" id="exT" style="width:100%;margin:6px 0"><option value="">كل الأساتذة (صفحة لكل أستاذ)</option>${tOpt}</select><button class="btn pri" data-act="exPrintT">طباعة</button></div>
<div class="card"><h3>⬇ تصدير</h3><div class="toolbar" style="margin:0"><button class="btn" data-act="exExport" data-f="xls">Excel</button><button class="btn" data-act="exExport" data-f="csv">CSV</button></div></div></div>`}
function exTitle(){return ecfg().title+' — '+scopeName(UI.ex.scope)}
function exTable(rows,withT){return tbl(['التاريخ','الساعة','المستوى','الأقسام','المادة',...(withT?['الأساتذة']:[])],rows.map(r=>[fdt(r.i.date),hhmm(r.i.start)+' – '+hhmm(r.i.end),r.l.name,r.secs,r.s.name,...(withT?[r.T.join('، ')]:[])]))}
function exPrintProgram(m){
const sc=UI.ex.scope,R=examRows(sc);if(!R.length)return toast('لا توجد مواعيد للطباعة في هذا النطاق','warn');
if(m==='date')return printHTML('برنامج '+exTitle(),exTable(R,false));
const by=new Map();R.forEach(r=>{if(!by.has(r.l.id))by.set(r.l.id,[]);by.get(r.l.id).push(r)});
printHTML('برنامج '+exTitle(),[...by.values()].map(rs=>`<h2>${esc(rs[0].l.name)} — الأقسام: ${esc(rs[0].secs)}</h2>`+tbl(['التاريخ','الساعة','المادة','المدة'],rs.map(r=>[fdt(r.i.date),hhmm(r.i.start)+' – '+hhmm(r.i.end),r.s.name,(tmin(r.i.end)-tmin(r.i.start))+' د']))).join('<div class="pb"></div>'))}
function exMerge(rs){const o=[];rs.forEach(r=>{const p=o[o.length-1];if(p&&p.i.date===r.i.date&&p.l.id===r.l.id&&p.secs===r.secs&&p.i.end===r.i.start){p.i={...p.i,end:r.i.end};p.s={...p.s,name:p.s.name+' + '+r.s.name}}else o.push({...r})});return o}
function exPrintTeachers(id){
const sc=UI.ex.scope,R=examRows(sc),ids=id?[id]:[...new Set(R.flatMap(r=>[...itemTeachers(r.l,r.s,sc)]))];
const by=ids.map(t=>({t,rs:R.filter(r=>itemTeachers(r.l,r.s,sc).has(t))})).filter(x=>x.rs.length).sort((a,b)=>tName(a.t).localeCompare(tName(b.t),'ar'));
if(!by.length)return toast('لا توجد مواعيد لهذا الأستاذ ضمن النطاق','warn');
printHTML('برنامج امتحانات الأساتذة — '+exTitle(),by.map(x=>`<h2>${esc(tName(x.t))}</h2>`+tbl(['التاريخ','الساعة','المستوى','الأقسام','المادة'],exMerge(x.rs).map(r=>[fdt(r.i.date),hhmm(r.i.start)+' – '+hhmm(r.i.end),r.l.name,r.secs,r.s.name]))).join('<div class="pb"></div>'))}
const exItem=(e,create)=>{const l=C.Lm.get(e.dataset.l),s=l.subjects.find(x=>x.id===e.dataset.s);let it=itemOf(l.id,s.id);
if(!it&&create){const sl=ecfg().slots[0]||{start:'08:00',end:'10:00'};it={id:uid('E'),levelId:l.id,subId:s.id,date:'',start:sl.start,end:sl.end,note:''};DB.exams.items.push(it)}return {l,s,it}};
Object.assign(EXT.act,{
exTab(e){UI.ex.tab=e.dataset.id;render()},
async exGen(){
const sc=UI.ex.scope;const r=genExams(sc);if(r.err)return toast(r.err,'bad');
const msg=r.count+' موعداً سيُولَّد'+(r.unplaced.length?` — تعذّر وضع ${r.unplaced.length} مادة (${r.unplaced.slice(0,3).join('، ')}${r.unplaced.length>3?'…':''}) فوسّع التواريخ أو الفترات`:'')+'. سيُستبدل البرنامج الحالي للمستويات في هذا النطاق. متابعة؟';
if(await confirmDlg(msg,'توليد',false))mutate('توليد برنامج الامتحانات',scopeName(sc)+': '+r.count+' موعد',()=>{DB.exams.items=r.items})},
async exClear(){const sc=UI.ex.scope;if(await confirmDlg('مسح مواعيد «'+scopeName(sc)+'»؟','مسح'))mutate('مسح برنامج الامتحانات',scopeName(sc),()=>{const ids=new Set(DB.levels.filter(l=>inScope(l,sc)).map(l=>l.id));DB.exams.items=DB.exams.items.filter(i=>!ids.has(i.levelId))})},
exDelItem(e){mutate('إزالة موعد','',()=>{DB.exams.items=DB.exams.items.filter(i=>i.id!==e.dataset.id)})},
exAddSlot(){mutate('إضافة فترة','',()=>{ecfg().slots.push({id:uid('s'),label:'فترة '+(ecfg().slots.length+1),start:'13:00',end:'14:30'})})},
async exDelSlot(e){if(ecfg().slots.length<2)return toast('يجب إبقاء فترة واحدة','warn');mutate('حذف فترة','',()=>{ecfg().slots.splice(+e.dataset.id,1)})},
exPrint(e){exPrintProgram(e.dataset.m)},exPrintT(){exPrintTeachers($('#exT').value)},
exExport(e){const R=examRows(UI.ex.scope);exportRows([['التاريخ','اليوم','من','إلى','المستوى','الأقسام','المادة','المعامل','الأساتذة'],...R.map(r=>[r.i.date,DAYS[pdate(r.i.date).getDay()],hhmm(r.i.start),hhmm(r.i.end),r.l.name,r.secs,r.s.name,r.s.coef==null?'':r.s.coef,r.T.join(' | ')])],'برنامج_الامتحانات',e.dataset.f)}
});
Object.assign(EXT.chg,{
exScope(e){UI.ex.scope=e.value;render()},
exCfg(e){const k=e.dataset.k;let v=e.value;if(['maxPerDay','hiCoef','midCoef'].includes(k)){v=Math.max(1,+v||1)}
if(k==='end'&&ecfg().start&&v&&v<ecfg().start){e.value=ecfg().end;return toast('النهاية قبل البداية','bad')}
mutate('تعديل إعداد الامتحانات',k+': '+v,()=>{ecfg()[k]=v})},
exDur(e){mutate('تعديل المدة','',()=>{ecfg().dur[e.dataset.k]=Math.max(30,+e.value||60)})},
exSkip(e){const d=+e.dataset.d;mutate('تعديل أيام العطلة','',()=>{const s=new Set(ecfg().skip);e.checked?s.add(d):s.delete(d);ecfg().skip=[...s]})},
exSlotCfg(e){const s=ecfg().slots[+e.dataset.i],k=e.dataset.k;if(k!=='label'&&!e.value){e.value=s[k];return}mutate('تعديل فترة','',()=>{s[k]=e.value})},
exBranches(e){const b=e.value.split(/[،,;]+/).map(x=>x.trim()).filter(Boolean);if(!b.length){e.value=ecfg().branches.join('، ');return toast('أدخل فرعاً واحداً على الأقل','bad')}mutate('تعديل الفروع',b.join('، '),()=>{ecfg().branches=b;DB.levels.forEach(l=>l.sections.forEach(s=>{if(s.branch&&!b.includes(s.branch))s.branch=''}))})},
secBranch(e){const {l,s}=C.S.get(e.dataset.id);mutate('تعيين فرع',secLabel(l,s)+' ← '+(e.value||'بدون'),()=>{s.branch=e.value})},
lvBranch(e){const l=C.Lm.get(e.dataset.id);if(!e.value)return;mutate('تعيين فرع',l.name+' ← '+e.value,()=>{l.sections.forEach(s=>s.branch=e.value)})},
exToggle(e){const l=C.Lm.get(e.dataset.l),s=l.subjects.find(x=>x.id===e.dataset.s);mutate('امتحان مادة',l.name+' / '+s.name+(e.checked?' ✓':' ✗'),()=>{exNoSet(s,!e.checked)})},
exDate(e){const {l,s}=exItem(e,false);snap();const {it}=exItem(e,true);it.date=e.value;if(!e.value)DB.exams.items=DB.exams.items.filter(x=>x!==it);commit('موعد امتحان',`${l.name} / ${s.name}: ${e.value||'مسح'}`)},
exSlot(e){const sl=ecfg().slots.find(x=>x.id===e.value);if(!sl)return;const {l,s}=exItem(e,false);snap();const {it}=exItem(e,true);it.start=sl.start;it.end=sl.end;commit('فترة امتحان',`${l.name} / ${s.name}: ${sl.label}`)},
exStart(e){if(!e.value)return;const {l,s}=exItem(e,false);snap();const {it}=exItem(e,true);it.start=e.value;commit('توقيت امتحان',`${l.name} / ${s.name}: من ${e.value}`)},
exEnd(e){if(!e.value)return;const {l,s}=exItem(e,false);snap();const {it}=exItem(e,true);it.end=e.value;commit('توقيت امتحان',`${l.name} / ${s.name}: إلى ${e.value}`)}
});
/* ============================================================
طباعة الأظرفة
============================================================ */
function envRecipients(){
const f=UI.env,c=DB.env.cfg,q=norm(f.q),out=[];
C.st.forEach(x=>{
if(!x.rows.length&&!x.heads.length)return;
if(f.level&&!x.levels.has(f.level))return;
if(f.subject&&!x.rows.some(r=>norm(r.sub.name)===norm(f.subject)))return;
if(f.branch&&!x.rows.some(r=>r.s.branch===f.branch))return;
if(q&&!norm(x.t.name).includes(q))return;
const parts=[];if(c.subject)parts.push(x.t.specialty||x.main);if(c.levels&&x.levels.size)parts.push([...x.levels].map(i=>lvShort(C.Lm.get(i).name)).join(' · '));
out.push({key:'t:'+x.t.id,name:x.t.name,line2:parts.filter(Boolean).join(' — '),src:'الأساتذة',g:genderOf(x.t.gender,x.t.name)})});
out.sort((a,b)=>a.name.localeCompare(b.name,'ar'));
DB.env.extras.forEach(e=>{if(q&&!norm(e.name).includes(q))return;out.push({key:'x:'+e.id,name:e.name,line2:e.line2||'',src:'مضاف/مستورد',extra:true,id:e.id,g:genderOf(e.g,e.name)})});
const ov=DB.env.over||{};out.forEach(r=>{const o=ov[r.key];if(o){if(o.name)r.name=o.name;if(o.line2!==undefined&&o.line2!=='')r.line2=o.line2;if(o.g)r.g=o.g;if(o.sal)r.sal=o.sal;r.edited=true}});
return out}
const MM=37.795;
function fitPx(name,maxPt,wcm,font,wt){
const cv=fitPx.cv||(fitPx.cv=document.createElement('canvas')),g=cv.getContext('2d');g.font=(wt||700)+' 100px '+(font||'Tajawal')+', Tahoma, sans-serif';
const w=g.measureText(name).width||1,target=wcm*MM*.9,mx=maxPt*1.333;return Math.max(10,Math.min(mx,100*target/w))}
function envHTML(r,c,scale){
const wcm=+c.w,hcm=+c.h,sch=DB.meta.school,ses=ecfg().title+(DB.meta.year?' — '+DB.meta.year:'');
const top=c.extra.filter(x=>x.pos==='top'),bot=c.extra.filter(x=>x.pos!=='top');
const ex=a=>a.map(x=>`<div style="font-size:${+x.size||12}pt;line-height:1.5">${esc(x.text)}</div>`).join('');
const font=c.font||'Tajawal',wt=+c.nameWeight||800,fs=fitPx(r.name,+c.fontSize||40,wcm,font,wt);
const sal=c.salute!==false?(r.sal||(r.g==='F'?(c.salF||'إلى الأستاذة الفاضلة:'):(c.salM||'إلى الأستاذ الفاضل:'))):'';
const gap=(+c.gap>=0?+c.gap:0.25);
return `<div class="env" style="position:relative;box-sizing:border-box;width:${wcm}cm;height:${hcm}cm;overflow:hidden;page-break-after:always;break-after:page;direction:rtl;text-align:center;font-family:'${font}',Tahoma,sans-serif;color:#000;background:#fff;${c.border?'border:1px solid #000;':''}${scale&&scale!==1?`transform:scale(${scale});transform-origin:top right;position:absolute;top:0;right:0;`:''}">
<div style="position:absolute;inset:0;transform:translate(${+c.offX||0}mm,${+c.offY||0}mm);display:flex;flex-direction:column;justify-content:center;align-items:center;padding:.5cm">
<div style="position:absolute;top:.5cm;right:.6cm;left:.6cm">${c.school?`<div style="font-size:12pt;font-weight:700">${esc(sch)}</div>`:''}${ex(top)}</div>
${sal?`<div style="font-size:${+c.saluteSize||18}pt;font-weight:${+c.saluteWeight||700};color:${esc(c.saluteColor||'#000')};margin-bottom:${gap}cm;line-height:1.3">${esc(sal)}</div>`:''}
<div style="font-size:${fs}px;font-weight:${wt};color:${esc(c.nameColor||'#000')};line-height:1.25;white-space:nowrap">${esc(r.name)}</div>
${r.line2?`<div style="font-size:${+c.line2Size?+c.line2Size*1.333:Math.max(11,Math.min(fs*.42,22))}px;margin-top:${gap}cm;color:#222">${esc(r.line2)}</div>`:''}
<div style="position:absolute;bottom:.5cm;right:.6cm;left:.6cm">${ex(bot)}${c.session?`<div style="font-size:11pt">${esc(ses)}</div>`:''}</div></div></div>`}
function vEnv(){
const c=DB.env.cfg,f=UI.env,R=envRecipients(),sel=R.filter(r=>!f.unsel.has(r.key));
const subs=[...new Set(DB.levels.flatMap(l=>l.subjects.map(s=>s.name)))].sort((a,b)=>a.localeCompare(b,'ar'));
const pv=sel[Math.min(f.prev,Math.max(sel.length-1,0))]||{name:'اسم الأستاذ(ة)',line2:'المادة — المستوى'};
const k=Math.min(1,420/(+c.w*MM));
return `<div class="pagehead"><div><h1>طباعة الأظرفة</h1><p class="sub" style="margin:0">اسم الأستاذ على عرض الظرف — ${sel.length} ظرفاً محدداً من ${R.length}</p></div>
<div class="acts"><button class="btn pri" data-act="envPrint">🖨 طباعة ${sel.length} ظرف</button></div></div>
<div class="grid g2" style="align-items:start">
<div class="card"><h3>المعاينة <small>${f.prev+1} / ${Math.max(sel.length,1)}</small></h3>
<div style="overflow:auto;border:1px dashed var(--line-2);border-radius:8px;padding:8px;background:#e9e7e0"><div style="width:${+c.w*MM*k}px;height:${+c.h*MM*k}px;position:relative;margin:auto">${envHTML(pv,c,k)}</div></div>
<div class="toolbar" style="margin:10px 0 0"><button class="btn sm" data-act="envPrev" data-d="-1">‹ السابق</button><button class="btn sm" data-act="envPrev" data-d="1">التالي ›</button></div>
<div class="form" style="margin-top:12px">
<label>مقاس الظرف<select class="in" data-chg="envCfg" data-k="preset">${Object.keys(ENV_PRESETS).map(p=>`<option ${c.preset===p?'selected':''}>${p}</option>`).join('')}</select></label>
<label>حجم خط الاسم الأقصى (نقطة)<input class="in" type="number" min="12" max="120" value="${c.fontSize}" data-chg="envCfg" data-k="fontSize"></label>
<label>العرض (سم)<input class="in" type="number" step="0.1" min="5" max="60" value="${c.w}" data-chg="envCfg" data-k="w"></label>
<label>الارتفاع (سم)<input class="in" type="number" step="0.1" min="5" max="60" value="${c.h}" data-chg="envCfg" data-k="h"></label>
<label>إزاحة أفقية (مم)<input class="in" type="number" step="0.5" min="-50" max="50" value="${c.offX}" data-chg="envCfg" data-k="offX"></label>
<label>إزاحة رأسية (مم)<input class="in" type="number" step="0.5" min="-50" max="50" value="${c.offY}" data-chg="envCfg" data-k="offY"></label>
${envStyleForm(c)}
<label class="w"><span>ما يظهر على الظرف</span><span style="display:flex;gap:14px;flex-wrap:wrap;margin-top:4px">${[['school','اسم المؤسسة'],['subject','المادة'],['levels','المستويات'],['salute','عبارة «الأستاذ الفاضل / الأستاذة الفاضلة»'],['session','عنوان الدورة والسنة'],['border','إطار']].map(([x,n])=>`<label style="flex-direction:row;gap:4px;align-items:center"><input type="checkbox" ${c[x]?'checked':''} data-chg="envCfg" data-k="${x}">${n}</label>`).join('')}</span></label></div>
<p class="sub" style="margin:8px 0 0">«F15» مقاس قابل للتعديل: أدخل عرض وارتفاع ظرفك بالسنتيمتر (الافتراضي 22×11). عند الطباعة اختر في نافذة الطابعة نفس المقاس واجعل الهوامش «بلا».</p>
<h3 style="margin:16px 0 8px">إضافات على الظرف <button class="btn sm" data-act="envAddLine">＋ سطر</button></h3>
${c.extra.length?c.extra.map((x,i)=>`<div class="toolbar" style="margin-bottom:6px"><input class="in" style="flex:1" value="${esc(x.text)}" placeholder="نص إضافي (مثال: سرّي، يُسلَّم للإدارة…)" data-chg="envLine" data-i="${i}" data-k="text"><select class="in" data-chg="envLine" data-i="${i}" data-k="pos"><option value="top" ${x.pos==='top'?'selected':''}>أعلى</option><option value="bottom" ${x.pos!=='top'?'selected':''}>أسفل</option></select><input class="in" type="number" min="8" max="40" style="width:64px" value="${x.size||12}" data-chg="envLine" data-i="${i}" data-k="size" title="الحجم (نقطة)"><button class="btn sm ghost" data-act="envDelLine" data-id="${i}">✕</button></div>`).join(''):'<div class="sub">لا توجد أسطر إضافية.</div>'}</div>
<div class="card"><h3>المستلمون</h3>
<div class="toolbar"><input type="search" class="in" id="envQ" placeholder="بحث بالاسم…" value="${esc(f.q)}">
<select class="in" data-chg="envF" data-k="level"><option value="">كل المستويات</option>${DB.levels.map(l=>`<option value="${l.id}" ${f.level===l.id?'selected':''}>${esc(l.name)}</option>`).join('')}</select>
<select class="in" data-chg="envF" data-k="branch"><option value="">كل الفروع</option>${ecfg().branches.map(b=>`<option ${f.branch===b?'selected':''}>${esc(b)}</option>`).join('')}</select>
<select class="in" data-chg="envF" data-k="subject"><option value="">كل المواد</option>${subs.map(s=>`<option ${f.subject===s?'selected':''}>${esc(s)}</option>`).join('')}</select>
<button class="btn sm" data-act="envAll">تحديد الكل</button><button class="btn sm" data-act="envNone">إلغاء الكل</button></div>
<div class="tbl" style="max-height:340px"><table><tbody id="envList">${envRows(R)}</tbody></table></div>
<h3 style="margin:16px 0 8px">إضافة / استيراد أسماء للطباعة</h3>
<div class="toolbar"><input class="in" id="envN" placeholder="الاسم" style="flex:1"><input class="in" id="envL" placeholder="سطر ثانٍ (اختياري)" style="flex:1"><button class="btn" data-act="envAdd">＋ إضافة</button></div>
<textarea class="in" id="envPaste" rows="3" style="width:100%" placeholder="ألصق قائمة أسماء (سطر لكل اسم). يمكن نسخها مباشرة من Excel: العمود الأول الاسم، والثاني سطر إضافي."></textarea>
<div class="toolbar" style="margin-top:8px"><button class="btn" data-act="envImportPaste">استيراد المُلصَق</button><label class="btn">📂 استيراد ملف CSV/TXT<input type="file" id="envFile" accept=".csv,.txt,.tsv,.xlsx,.xls" hidden></label><button class="btn" data-act="tplOpen" data-k="env">⬇ قالب</button><button class="btn bad" data-act="envClearExtras">حذف المضافين (${DB.env.extras.length})</button></div></div></div>`}
function envRows(R){return R.map(r=>`<tr><td style="width:34px"><input type="checkbox" ${UI.env.unsel.has(r.key)?'':'checked'} data-chg="envTick" data-key="${esc(r.key)}"></td><td>${esc(r.name)}${r.line2?`<div style="font-size:12px;color:var(--muted)">${esc(r.line2)}</div>`:''}</td><td><span class="pill ${r.extra?'info':''}">${r.src}</span></td><td style="width:70px"><button class="btn sm ghost" data-act="envEdit" data-key="${esc(r.key)}" title="تعديل نص هذا الظرف">${r.edited?'✎•':'✎'}</button>${r.extra?`<button class="btn sm ghost" data-act="envDel" data-id="${r.id}">✕</button>`:''}</td></tr>`).join('')||'<tr><td class="empty">لا مستلمين</td></tr>'}
function parseNames(txt){
const out=[];String(txt).split(/\r?\n/).forEach((ln,i)=>{ln=ln.trim();if(!ln)return;const d=ln.includes('\t')?'\t':(ln.includes(';')?';':(ln.includes(',')?',':null));
const p=(d?ln.split(d):[ln]).map(x=>x.replace(/^"|"$/g,'').trim());if(i===0&&/^(الاسم|اسم|name)/i.test(p[0]))return;if(p[0])out.push({name:p[0].replace(/\s+/g,' '),line2:p[1]||'',g:genderOf(p[2],p[0])})});
return out}
function addExtras(list,src){
const have=new Set(DB.env.extras.map(e=>norm(e.name+'|'+e.line2)));const add=list.filter(x=>!have.has(norm(x.name+'|'+x.line2)));
if(!add.length)return toast('لا أسماء جديدة (مكررة أو فارغة)','warn');
mutate('إضافة مستلمي أظرفة',src+': '+add.length,()=>{add.forEach(x=>DB.env.extras.push({id:uid('X'),name:x.name,line2:x.line2,g:x.g||''}))});toast('أُضيف '+add.length+' اسماً')}
function printEnvelopes(){
const R=envRecipients().filter(r=>!UI.env.unsel.has(r.key));if(!R.length)return toast('حدّد مستلماً واحداً على الأقل','warn');
const c=DB.env.cfg,st=document.createElement('style');
st.textContent='@page{size:'+c.w+'cm '+c.h+'cm;margin:0} @media print{#print .env:last-child{page-break-after:auto!important;break-after:auto!important}}';
document.head.appendChild(st);$('#print').innerHTML=R.map(r=>envHTML(r,c)).join('');
const done=()=>{st.remove();$('#print').innerHTML=''};window.addEventListener('afterprint',done,{once:true});
logEv('طباعة أظرفة',R.length+' ظرف ('+c.preset+' '+c.w+'×'+c.h+')');Store.touch();
setTimeout(()=>{try{window.print()}catch(e){done();toast('الطباعة غير متاحة هنا','warn')}},80)}
Object.assign(EXT.act,{
envPrint:printEnvelopes,
envPrev(e){UI.env.prev=Math.max(0,UI.env.prev+ +e.dataset.d);render()},
envAll(){UI.env.unsel.clear();render()},envNone(){envRecipients().forEach(r=>UI.env.unsel.add(r.key));render()},
envAdd(){const n=$('#envN').value.trim().replace(/\s+/g,' ');if(n.length<3)return toast('أدخل اسماً صالحاً','bad');addExtras([{name:n,line2:$('#envL').value.trim()}],'يدوي')},
envImportPaste(){const l=parseNames($('#envPaste').value);if(!l.length)return toast('لا توجد أسماء في النص','warn');addExtras(l,'لصق')},
envDel(e){mutate('حذف مستلم','',()=>{DB.env.extras=DB.env.extras.filter(x=>x.id!==e.dataset.id)})},
async envClearExtras(){if(DB.env.extras.length&&await confirmDlg('حذف كل الأسماء المضافة/المستوردة؟','حذف'))mutate('حذف المستلمين المضافين','',()=>{DB.env.extras=[]})},
envAddLine(){mutate('إضافة سطر ظرف','',()=>{DB.env.cfg.extra.push({text:'',pos:'bottom',size:12})})},
envDelLine(e){mutate('حذف سطر ظرف','',()=>{DB.env.cfg.extra.splice(+e.dataset.id,1)})}
});
Object.assign(EXT.chg,{
envCfg(e){const k=e.dataset.k,c=DB.env.cfg;let v=e.type==='checkbox'?e.checked:e.value;
if(k==='preset'){mutate('مقاس الظرف',v,()=>{c.preset=v;const p=ENV_PRESETS[v];c.w=p[0];c.h=p[1]});return}
if(['w','h','fontSize','offX','offY','saluteSize','line2Size','gap','nameWeight','saluteWeight'].includes(k)){v=+v;if(!(v>=-50&&v<=120)||(['w','h'].includes(k)&&v<5)){render();return toast('قيمة غير صالحة','bad')}}
mutate('إعداد الظرف',k,()=>{c[k]=v})},
envF(e){UI.env[e.dataset.k]=e.value;UI.env.prev=0;render()},
envTick(e){const k=e.dataset.key;e.checked?UI.env.unsel.delete(k):UI.env.unsel.add(k);const n=envRecipients().filter(r=>!UI.env.unsel.has(r.key)).length;const h=$('.pagehead .sub'),b=$('[data-act=envPrint]');if(b)b.textContent='🖨 طباعة '+n+' ظرف'},
envLine(e){const x=DB.env.cfg.extra[+e.dataset.i],k=e.dataset.k;mutate('تعديل سطر ظرف','',()=>{x[k]=k==='size'?Math.max(8,+e.value||12):e.value})}
});
document.addEventListener('input',e=>{if(e.target.id==='envQ'){UI.env.q=e.target.value;$('#envList').innerHTML=envRows(envRecipients())}});
document.addEventListener('change',e=>{if(e.target.id==='envFile'){if(!can('exam'))return;const f=e.target.files[0];if(!f)return;if(f.size>2e6)return toast('الملف كبير','bad');const rd=new FileReader();rd.onload=()=>{const l=parseNames(rd.result);l.length?addExtras(l,f.name):toast('لم أجد أسماء في الملف (احفظه UTF-8 بصيغة CSV/TXT)','warn')};rd.readAsText(f,'utf-8')}});
/* ============================================================
المستخدمون والصلاحيات وتسجيل الدخول
============================================================ */
const ROLE_AR={admin:'مدير',editor:'محرّر',exams:'مسؤول الامتحانات',quran:'مشرف القرآن الكريم',activities:'مسؤولة الأنشطة اللاصفية',viewer:'مطّلع'};
const ROLE_DESC={admin:'كل الصلاحيات: البيانات، الإعدادات، المستخدمون، النسخ الاحتياطي',editor:'تعديل الإسنادات والأساتذة والأقسام والامتحانات والأظرفة والمرفقات (بلا الإعدادات والمستخدمين)',exams:'برنامج الامتحانات وطباعة الأظرفة فقط (بقية الصفحات للاطلاع)',quran:'يملأ «الخطة والبرامج» (المحطات والتقارير والمواعيد الاستثنائية) والبقية للاطلاع',activities:'يملأ «الخطة والبرامج» (المحطات والتقارير والمواعيد الاستثنائية) والبقية للاطلاع',viewer:'اطّلاع وبحث وطباعة وتصدير، بلا أي تعديل'};
const SAFE_ACT=new Set(['calAudSet','calPrint','calWallPrint','calWall','calXls','calIcs','calWa','arcView','arcBack','bellOpen','zoom','rotOk','mSheet','mGo','mSearch','apScope','fsScope','fsPrint','fsXls','qxUnusedExp','exGdHrsExp','navEd','navMv','navReset','ttTab','plFK','goto','goAssign','goTeachers','openTeacher','openSection','openSubject','closeDrawer','theme','pickLevel','fullSearch','resetSearch','statTab','chkCat','exportTeachers','exportSections','exportAssign','exportVac','exportSearch','exportStat','printAll','printTeachers','printHeads','printTeacher','printNotice','printSection','exTab','exPrint','exPrintT','exExport','envPrev','envAll','envNone','envPrint','myAccount','logout','doChangePw','xTab','xExport','xPrint','lsTab','lsExport','lsPrint','navMore','navMode','qxPrint','qxPrintT','qxExport','qxPrintB','qxExportB','qxTab','lsCfg','plTab','tfSpAdd','tfSpDel','qxSelAll','qxSelNone','qlExp','qlSelAll','qlSelNone','plAudSet','plChip','plTpl','plSec','plPrint','plExport']);
const ADMIN_ACT=new Set(['visitNew','visitDel','arcSave','arcDel','saveSettings','backup','resetAll','saveConn','userNew','userEdit','userSave','userDel','stAdd','stDel','xtAdd','xtDel','quranImport']);
const SAFE_CHG=new Set(['tf','sq','exScope','envF','envTick','xf','lsf','qxBr','qxRowSel','qxRowAll','qlQ','qlF','qlSel','qxSel','lsSel','plLv','plTSec','plAud']);
function can(l){const r=ME.role;if(l==='view')return true;if(l==='exam')return r==='admin'||r==='editor'||r==='exams';if(l==='edit')return r==='admin'||r==='editor';if(l==='admin')return r==='admin';if(l==='prog')return r==='admin'||r==='quran'||r==='activities';return false}
function actLevel(n){if(SAFE_ACT.has(n))return 'view';if(ADMIN_ACT.has(n)||n==='pgReset'||n==='pgHAdd')return 'admin';if(/^pg/.test(n))return 'prog';if(/^(ex|env|qx|ql)/.test(n))return 'exam';return 'edit'}
function chgLevel(n){if(SAFE_CHG.has(n))return 'view';if(n==='pgIn'||n==='pgHT'||n==='pgHij'||n==='outP'||n==='outR')return 'admin';if(/^pg/.test(n))return 'prog';if(n==='stF'||n==='xtF')return 'admin';if(/^(ex|env|qx|secBranch|lvBranch)/.test(n))return 'exam';return 'edit'}
function permit(l){if(can(l))return true;toast('ليست لديك صلاحية لهذا الإجراء ('+ROLE_AR[ME.role]+')','warn');return false}
function applyPerms(root){
root=root||document;
root.querySelectorAll('[data-act]').forEach(el=>{if(can(actLevel(el.dataset.act)))return;
if(/^(BUTTON|LABEL)$/.test(el.tagName))el.style.display='none';else{el.removeAttribute('data-act');el.style.cursor='default'}});
root.querySelectorAll('[data-chg]').forEach(el=>{if(!can(chgLevel(el.dataset.chg)))el.disabled=true});
if(!can('edit'))root.querySelectorAll('#tform .in,#attFile,#attCat').forEach(el=>el.disabled=true);
if(!can('exam'))root.querySelectorAll('#envN,#envL,#envPaste,#envFile').forEach(el=>el.disabled=true)}
function renderMe(){
const b=$('#meBtn');if(!b)return;
if(Store.mode==='local'){b.style.display='none';return}
b.style.display='';$('#meName').textContent=ME.name+' · '+ROLE_AR[ME.role]}
let loginP=null;
function relogin(){return loginP||(loginP=showLogin().then(u=>{loginP=null;return u},e=>{loginP=null;throw e}))}
function storeToken(t,remember){try{sessionStorage.removeItem('dir_tok');localStorage.removeItem('dir_tok')}catch(e){}try{(remember?localStorage:sessionStorage).setItem('dir_tok',t)}catch(e){}}
function savedToken(){try{return sessionStorage.getItem('dir_tok')||localStorage.getItem('dir_tok')||''}catch(e){return ''}}
function showLogin(msg){return new Promise(res=>{
let el=$('#login');if(!el){el=document.createElement('div');el.id='login';document.body.appendChild(el)}
el.style.cssText='position:fixed;inset:0;z-index:500;background:var(--bg);display:grid;place-items:center;padding:16px;overflow:auto';
el.innerHTML=`<form class="card" id="lform" style="width:min(400px,100%);padding:26px 24px;display:flex;flex-direction:column;gap:12px" autocomplete="on">
<div style="display:flex;gap:12px;align-items:center"><div class="logo" style="width:46px;height:46px;border-radius:12px;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-weight:800;font-size:22px">م</div><div><b style="font-size:17px">منصة إسنادات الأساتذة</b><div style="color:var(--muted);font-size:13px">تسجيل الدخول</div></div></div>
${msg?`<div class="pill warn" style="white-space:normal;border-radius:10px;padding:6px 12px">${esc(msg)}</div>`:''}
<label style="display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--text-2)">اسم المستخدم<input class="in" id="lu" name="username" autocomplete="username" dir="ltr" style="text-align:start" autofocus></label>
<label style="display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--text-2)">كلمة السر<span style="position:relative;display:block"><input class="in" id="lp" name="password" type="password" autocomplete="current-password" dir="ltr" style="width:100%;text-align:start;padding-inline-end:44px"><button type="button" class="btn sm ghost" id="lshow" style="position:absolute;inset-inline-end:2px;top:2px" title="إظهار">👁</button></span></label>
<label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" id="lrem"> تذكّرني على هذا الجهاز</label>
<div id="lerr" style="color:var(--bad);font-size:13px;min-height:18px"></div>
<button class="btn pri" id="lgo" type="submit" style="justify-content:center;padding:10px">دخول</button>
<button class="btn" id="lvisit" type="button" style="justify-content:center">🔑 الدخول برمز زيارة (قراءة فقط)</button><div style="color:var(--muted);font-size:12px">لا حساب لديك؟ اطلبه من مدير المؤسسة.</div></form>`;
$('#lvisit').onclick=async()=>{const c=prompt('أدخل رمز الزيارة (مثل: AB12CD-XXXXXXXXXX)');if(!c)return;const er=$('#lerr');er.textContent='';try{const r=await Store.api('api_visitLogin',c.trim());Store.token=r.token;ME={username:r.user.username,name:r.user.name,role:'viewer'};storeToken(r.token,false);el.remove();res(ME)}catch(e){er.textContent=e.message}};
$('#lshow').onclick=()=>{const p=$('#lp');p.type=p.type==='password'?'text':'password'};
$('#lform').onsubmit=async ev=>{ev.preventDefault();const u=$('#lu').value.trim(),p=$('#lp').value,er=$('#lerr'),b=$('#lgo');
if(!u||!p){er.textContent='أدخل اسم المستخدم وكلمة السر';return}
b.disabled=true;b.textContent='جارٍ التحقق…';er.textContent='';
try{const r=await Store.api('api_login',u,p);Store.token=r.token;ME={username:r.user.username,name:r.user.name,role:r.user.role,mustChange:!!r.user.mustChange};storeToken(r.token,$('#lrem').checked);el.remove();res(ME)}
catch(e){er.textContent=e.message;b.disabled=false;b.textContent='دخول';$('#lp').select()}};
setTimeout(()=>$('#lu').focus(),30)})}
async function authStart(){
Store.token=savedToken();
const s=await Store.api('api_session');
ME={username:s.username,name:s.name,role:s.role,mustChange:!!s.mustChange};
if(!Store.token){}}
function accountModal(){
modal(`<h3>👤 ${esc(ME.name)}</h3><p class="sub" style="margin:0 0 10px">${esc(ME.username)} — ${ROLE_AR[ME.role]}</p>
<div class="form"><label class="w">كلمة السر الحالية<input class="in" type="password" id="pw0" autocomplete="current-password"></label>
<label>كلمة السر الجديدة<input class="in" type="password" id="pw1" autocomplete="new-password"><span class="hint">6 أحرف على الأقل</span></label>
<label>تأكيدها<input class="in" type="password" id="pw2" autocomplete="new-password"></label></div><div id="pwerr" style="color:var(--bad);font-size:13px;margin-top:6px"></div>
<div class="row"><button class="btn" data-act="logout">⎋ تسجيل الخروج</button><button class="btn" id="pwNo">إغلاق</button><button class="btn pri" data-act="doChangePw">تغيير كلمة السر</button></div>`);
$('#pwNo').onclick=closeModal}
Object.assign(EXT.act,{
myAccount:accountModal,
async logout(){try{await Store.flush()}catch(e){}try{await Store.api('api_logout')}catch(e){}try{sessionStorage.removeItem('dir_tok');localStorage.removeItem('dir_tok')}catch(e){}location.reload()},
async doChangePw(){const a=$('#pw0').value,b=$('#pw1').value,c=$('#pw2').value,er=$('#pwerr');
if(b.length<6){er.textContent='كلمة السر الجديدة 6 أحرف على الأقل';return}if(b!==c){er.textContent='التأكيد لا يطابق';return}
try{await Store.api('api_changePassword',a,b);closeModal();ME.mustChange=false;toast('تم تغيير كلمة السر')}catch(e){er.textContent=e.message}},
userNew(){userForm(null)},userEdit(e){userForm(USERS.find(u=>u.username===e.dataset.id))},
async userSave(){const o={username:$('#uu').value.trim(),name:$('#un').value.trim(),role:$('#ur').value,active:$('#ua').value==='1',password:$('#up').value};const er=$('#uerr');
if(o.password&&o.password.length<6){er.textContent='كلمة السر 6 أحرف على الأقل';return}
try{await Store.api('api_saveUser',o);closeModal();toast('تم حفظ المستخدم');loadUsers()}catch(e){er.textContent=e.message}},
async userDel(e){if(!await confirmDlg('حذف المستخدم «'+e.dataset.id+'»؟','حذف'))return;try{await Store.api('api_deleteUser',e.dataset.id);toast('تم الحذف');loadUsers()}catch(err){toast(err.message,'bad')}}
});
let USERS=[];
function vUsers(){
if(Store.mode==='local')return `<div class="pagehead"><div><h1>المستخدمون</h1></div></div><div class="card empty">إدارة المستخدمين تتطلب تشغيل المنصة من Google Apps Script (أو ربطها به من الإعدادات).</div>`;
setTimeout(loadUsers,0);
return `<div class="pagehead"><div><h1>المستخدمون والصلاحيات</h1><p class="sub" style="margin:0">كل مستخدم يدخل بحسابه الخاص وكلمة سر مشفّرة، ويُسجَّل اسمه في سجل التغييرات</p></div><div class="acts"><button class="btn pri" data-act="userNew">＋ مستخدم جديد</button></div></div>
<div id="uList"><div class="card empty">جارٍ التحميل…</div></div>
<div class="card" style="margin-top:14px"><h3>الأدوار</h3><div class="ins">${Object.keys(ROLE_AR).map(k=>`<div><span class="pill info">${ROLE_AR[k]}</span><span>${ROLE_DESC[k]}</span></div>`).join('')}</div></div>`}
async function loadUsers(){
const box=$('#uList');if(!box)return;
try{USERS=await Store.api('api_listUsers');
box.innerHTML=`<div class="tbl"><table><thead><tr><th>اسم المستخدم</th><th>الاسم</th><th>الدور</th><th>الحالة</th><th>آخر دخول</th><th></th></tr></thead><tbody>${USERS.map(u=>`<tr><td dir="ltr" style="text-align:start"><b>${esc(u.username)}</b>${u.username===ME.username?' <span class="pill info">أنت</span>':''}</td><td>${esc(u.name)}</td><td><span class="pill ${u.role==='admin'?'good':''}">${ROLE_AR[u.role]||u.role}</span></td><td>${u.active?'<span class="pill good">مفعّل</span>':'<span class="pill bad">معطّل</span>'}</td><td class="num">${u.last?esc(fdate(u.last)):'—'}</td><td><button class="btn sm" data-act="userEdit" data-id="${esc(u.username)}">✎ تعديل</button> ${u.username===ME.username?'':`<button class="btn sm bad" data-act="userDel" data-id="${esc(u.username)}">🗑</button>`}</td></tr>`).join('')}</tbody></table></div>`;
applyPerms(box)}catch(e){box.innerHTML='<div class="card empty" style="color:var(--bad)">'+esc(e.message)+'</div>'}}
function userForm(u){
const n=!u;u=u||{username:'',name:'',role:'editor',active:true};
modal(`<h3>${n?'مستخدم جديد':'تعديل: '+esc(u.username)}</h3><div class="form">
<label>اسم المستخدم<input class="in" id="uu" dir="ltr" value="${esc(u.username)}" ${n?'':'readonly'} placeholder="مثال: ahmed.k"><span class="hint">3–24 حرفاً لاتينياً/أرقاماً/. _ -</span></label>
<label>الاسم الظاهر<input class="in" id="un" value="${esc(u.name)}"></label>
<label>الدور<select class="in" id="ur">${Object.keys(ROLE_AR).map(k=>`<option value="${k}" ${u.role===k?'selected':''}>${ROLE_AR[k]}</option>`).join('')}</select></label>
<label>الحالة<select class="in" id="ua"><option value="1">مفعّل</option><option value="0" ${u.active?'':'selected'}>معطّل</option></select></label>
<label class="w">${n?'كلمة السر':'كلمة سر جديدة (اتركها فارغة للإبقاء على الحالية)'}<input class="in" id="up" type="text" dir="ltr" autocomplete="off" placeholder="6 أحرف على الأقل"><span class="hint"><span class="lnk" id="genPw">توليد كلمة سر عشوائية</span></span></label></div>
<div id="uerr" style="color:var(--bad);font-size:13px;margin-top:6px"></div>
<div class="row"><button class="btn" id="uNo">إلغاء</button><button class="btn pri" data-act="userSave">حفظ</button></div>`);
$('#uNo').onclick=closeModal;
$('#genPw').onclick=()=>{const c='abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';let p='';const a=new Uint32Array(10);crypto.getRandomValues(a);a.forEach(x=>p+=c[x%c.length]);$('#up').value=p}}
const ST_TYPES=['دائم','متعاقد','مدربة أشغال','مساعدة','منقطع','آخر'];
UI.x={tab:'tally',q:'',type:''};UI.ls={tab:'all',q:''};
const xTypeName=id=>(DB.extra.types.find(t=>t.id===id)||{name:'؟'}).name;
function tallyCard(x){
const ty=DB.extra.types,gap=x.gap;
const verdict=x.over?`<span class="pill warn">▲ فوق النصاب بـ ${gap} سا</span>`:x.hours===x.quota?'<span class="pill good">✓ مكتمل النصاب</span>':`<span class="pill info">ينقصه ${r2(-gap)} سا</span>`;
return `<div class="card"><h3>⏱ حصيلة الساعات الفعلية ${verdict}</h3>
<div class="grid g4" style="grid-template-columns:repeat(4,1fr)"><div><b style="font-size:22px">${x.teach}</b><br><small>تدريس (إسنادات)</small></div><div><b style="font-size:22px">${x.extra}</b><br><small>حصص إضافية</small></div><div><b style="font-size:22px">${x.hours}</b><br><small>الحصيلة الفعلية</small></div><div><b style="font-size:22px">${x.quota}</b><br><small>النصاب (${esc(x.t.status||'افتراضي')})</small></div></div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>النوع</th><th>ساعات/أسبوع</th><th>ملاحظة</th><th></th></tr></thead><tbody>${x.extraItems.map(it=>`<tr><td>${esc(xTypeName(it.typeId))}</td><td class="num">${it.hours}</td><td>${esc(it.note||'')}</td><td>${can('edit')?`<button class="btn sm" data-act="xDel" data-id="${it.id}">✕</button>`:''}</td></tr>`).join('')||'<tr><td colspan="4" style="color:var(--muted)">لا حصص إضافية</td></tr>'}</tbody></table></div>
<div class="toolbar" style="margin:10px 0 0"><select class="in" id="xa_type">${ty.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><input class="in" id="xa_h" type="number" min="0" step="0.5" placeholder="ساعات" style="width:90px"><input class="in" id="xa_note" placeholder="ملاحظة" style="flex:1"><button class="btn pri" data-act="xAdd" data-id="${x.t.id}">＋ إضافة</button></div></div>`}
function statusCard(){
const m=DB.meta;
return `<div class="card" style="margin-top:14px"><h3>🏷 الوضعيات والنصاب الخاص بكل وضعية</h3><p class="sub">سمِّ الوضعيات كما تشاء (قرآن، متفرغ، أستاذ وإداري، إداري…) وحدّد نصاب كل واحدة؛ يُستعمل النصاب في حصيلة الساعات إلا إذا خُصِّص نصاب لأستاذ بعينه. «النوع» يحدد القائمة التي تظهر فيها.</p>
<div class="tbl"><table><thead><tr><th>التسمية</th><th>النوع</th><th>إداري</th><th>النصاب (سا)</th><th></th></tr></thead><tbody>${m.statuses.map(s=>`<tr><td><input class="in" data-chg="stF" data-id="${s.id}" data-k="name" value="${esc(s.name)}"></td><td><select class="in" data-chg="stF" data-id="${s.id}" data-k="type">${ST_TYPES.map(t=>`<option ${t===s.type?'selected':''}>${t}</option>`).join('')}</select></td><td><input type="checkbox" data-chg="stF" data-id="${s.id}" data-k="admin" ${s.admin?'checked':''}></td><td><input class="in" type="number" min="0" max="60" step="0.5" style="width:90px" data-chg="stF" data-id="${s.id}" data-k="quota" value="${s.quota}"></td><td><button class="btn sm" data-act="stDel" data-id="${s.id}">✕</button></td></tr>`).join('')}</tbody></table></div>
<div class="toolbar" style="margin:10px 0 0"><button class="btn" data-act="stAdd">＋ وضعية جديدة</button></div>
<h3 style="margin-top:16px">⏱ أنواع الحصص الإضافية</h3><div class="tbl"><table><thead><tr><th>الاسم</th><th>تُحتسب في الحصيلة</th><th></th></tr></thead><tbody>${DB.extra.types.map(t=>`<tr><td><input class="in" data-chg="xtF" data-id="${t.id}" data-k="name" value="${esc(t.name)}"></td><td><input type="checkbox" data-chg="xtF" data-id="${t.id}" data-k="counts" ${t.counts!==false?'checked':''}></td><td><button class="btn sm" data-act="xtDel" data-id="${t.id}">✕</button></td></tr>`).join('')}</tbody></table></div>
<div class="toolbar" style="margin:10px 0 0"><button class="btn" data-act="xtAdd">＋ نوع حصة</button></div></div>`}
function vExtra(){
const X=UI.x,xs=[...C.st.values()].filter(x=>!X.q||norm(x.t.name).includes(norm(X.q)));
xs.sort((a,b)=>b.hours-a.hours);
const ty=DB.extra.types;
const tot=xs.reduce((a,x)=>a+x.hours,0),totQ=xs.reduce((a,x)=>a+x.quota,0);
const sub=subjectList();
return `<div class="page-h"><h2>⏱ الحصص الإضافية وحصيلة الساعات</h2><p class="sub">الحصيلة الفعلية = ساعات التدريس + الحصص الإضافية، مقارنةً بالنصاب الأسبوعي حسب الوضعية.</p></div>
<div class="grid g4"><div class="card"><b style="font-size:24px">${r2(tot)}</b><br><small>مجموع الحصيلة</small></div><div class="card"><b style="font-size:24px">${r2(totQ)}</b><br><small>مجموع الأنصبة</small></div><div class="card"><b style="font-size:24px">${xs.filter(x=>x.over).length}</b><br><small>فوق النصاب</small></div><div class="card"><b style="font-size:24px">${xs.filter(x=>x.hours<x.quota).length}</b><br><small>دون النصاب</small></div></div>
<div class="toolbar" style="margin:12px 0"><input class="in" id="xq" data-chg="xf" placeholder="بحث عن أستاذ…" value="${esc(X.q)}"><button class="btn" data-act="xExport">⬇ تصدير</button><button class="btn" data-act="xPrint">🖨 طباعة</button></div>
<div class="tbl"><table><thead><tr><th>الأستاذ(ة)</th><th>الوضعية</th><th>تدريس</th>${ty.map(t=>`<th>${esc(t.name)}</th>`).join('')}<th>الحصيلة</th><th>النصاب</th><th>الفرق</th><th></th></tr></thead><tbody>${xs.map(x=>`<tr><td><span class="lnk" data-act="openTeacher" data-id="${x.t.id}">${esc(x.t.name)}</span></td><td>${esc(x.t.status||'—')}</td><td class="num">${x.teach}</td>${ty.map(t=>`<td class="num">${x.byType[t.id]||0}</td>`).join('')}<td class="num"><b>${x.hours}</b></td><td class="num">${x.quota}</td><td class="num ${x.over?'over':''}">${x.gap>0?'+':''}${x.gap}</td><td>${loadPill(x)}</td></tr>`).join('')}</tbody></table></div>
<div class="card" style="margin-top:14px"><h3>🎨 ألوان المواد</h3><p class="sub">لون كل مادة يظهر في الإسنادات والبحث والامتحانات والقوائم.</p><div class="chips">${sub.map(n=>`<label class="pill" style="gap:6px;display:inline-flex;align-items:center">${sdot(n)}${esc(n)}<input type="color" data-chg="subCol" data-k="${esc(norm(n))}" value="${subColor(n)}" style="width:26px;height:22px;border:0;padding:0;background:none"></label>`).join('')}</div><div class="toolbar" style="margin:10px 0 0"><button class="btn" data-act="colReset">↺ إعادة الألوان التلقائية</button></div></div>`}
function subjectList(){const s=new Map();DB.levels.forEach(l=>l.subjects.forEach(sb=>{const k=norm(sb.name);if(k&&!s.has(k))s.set(k,sb.name)}));return [...s.values()]}
function listOf(tab){
const xs=[...C.st.values()];
if(tab==='admin')return xs.filter(x=>x.status&&x.status.admin);
if(tab==='qa'){const Q=ttQSet();return xs.filter(x=>Q.has(x.t.id))}
if(tab==='st:none')return xs.filter(x=>!x.status);
if(String(tab).indexOf('st:')===0){const st=stById(tab.slice(3));return st?xs.filter(x=>x.status&&x.status.id===st.id):[]}
return xs;
}
const LS_FIXED=[['dist', 'توزيع الأقسام (القرآن/الترتيل)'], ['subjects', 'المواد']];
function lsTabs(){const ss=DB.meta.statuses||[],T=[['all','كل الأساتذة'],...ss.map(x=>['st:'+x.id,x.name])];
if([...C.st.values()].some(x=>!x.status))T.push(['st:none','بدون وضعية']);
T.splice(1,0,['qa','أساتذة القرآن والمساعدون']);
if(ss.some(x=>x.admin))T.splice(1,0,['admin','الإداريون (كل الوضعيات الإدارية)']);return [...T,...LS_FIXED]}
const lsBr=tab=>{if(tab==='qa')return true;const x=(DB.meta.statuses||[]).find(z=>'st:'+z.id===tab);return !!x&&(x.type==='مساعدة'||x.type==='منقطع')};
function subjRows(){
return subjectList().map(n=>{const k=norm(n);const th=new Set(),lv=new Set();let h=0,ss=0;
DB.levels.forEach(l=>l.subjects.forEach(sb=>{if(norm(sb.name)!==k)return;lv.add(l.name);l.sections.forEach(s=>{ss++;const t=sb.teachers[s.id];if(t&&t!=='NA'){th.add(tName(t));h+=+sb.hours||0}})}));
return {n,lv:[...lv],th:[...th],h:r2(h),ss}})}
function lsData(){
const L=UI.ls,q=norm(L.q||'');if(!lsTabs().some(t=>t[0]===L.tab))L.tab='all';
if(L.tab==='subjects'){const rows=subjRows().filter(r=>!q||norm(r.n).includes(q));return {head:['المادة','المستويات','الأساتذة','مجموع الساعات'],rows:rows.map(r=>[r.n,r.lv.join('، '),r.th.join('، '),r.h]),raw:rows}}
if(L.tab==='dist'){const rows=distRows().filter(r=>!q||norm(r.lv+' '+r.q+' '+r.t+' '+r.br).includes(q));return {head:['الفرع','المستوى','القسم','التلاميذ','أستاذ(ة) القرآن','أستاذ(ة) الترتيل'],rows:rows.map(r=>[r.br,r.lv,r.sec,r.n,r.q,r.t]),raw:rows}}
if(lsBr(L.tab)){const xs=listOf(L.tab).filter(x=>!q||norm(x.t.name).includes(q)).sort((a,b)=>(a.t.branch||'').localeCompare(b.t.branch||'','ar')||a.t.name.localeCompare(b.t.name,'ar'));return {head:['#','الاسم','الوضعية','الفرع','الحجم الساعي / الأيام','الهاتف'],rows:xs.map((x,i)=>[i+1,x.t.name,x.t.status||'',x.t.branch||'',x.t.workNote||'',x.t.phone||'']),raw:xs,plain:true}}
const xs=listOf(L.tab).filter(x=>!q||norm(x.t.name).includes(q)).sort((a,b)=>a.t.name.localeCompare(b.t.name,'ar'));
return {head:['#','الأستاذ(ة)','الوضعية','المادة','تدريس','إضافي','الحصيلة','النصاب','الهاتف'],rows:xs.map((x,i)=>[i+1,x.t.name,x.t.status||'',x.main,x.teach,x.extra,x.hours,x.quota,x.t.phone||'']),raw:xs}}
function lsPrefs(){try{return {hide:[],names:{},...JSON.parse(localStorage.getItem('dir_ls')||'{}')}}catch(e){return {hide:[],names:{}}}}
function lsName(k){const t=lsTabs().find(x=>x[0]===k);return (lsPrefs().names[k]||'').trim()||(t?t[1]:k)}
function lsVisible(){const p=lsPrefs(),LS_TABS=lsTabs();if(!LS_TABS.some(t=>t[0]===UI.ls.tab))UI.ls.tab=LS_TABS[0][0];const v=LS_TABS.filter(t=>!p.hide.includes(t[0])||t[0]===UI.ls.tab);return (v.length?v:LS_TABS).map(t=>[t[0],lsName(t[0])])}
function vLists(){
const L=UI.ls,D=lsData();
return `<div class="page-h"><h2>📋 القوائم</h2></div>
<div class="toolbar" style="margin:8px 0"><label style="font-weight:700">القائمة: <select class="in" data-chg="lsSel" style="min-width:240px;font-weight:700">${lsVisible().map(([k,n])=>`<option value="${k}" ${k===L.tab?'selected':''}>${esc(n)}${k!=='subjects'&&k!=='dist'?' ('+listOf(k).length+')':''}</option>`).join('')}</select></label><button class="btn sm" data-act="lsCfg" title="تخصيص القائمة المنسدلة">⚙ تخصيص</button></div>
<div class="toolbar" style="margin:12px 0"><input class="in" id="lsq" data-chg="lsf" placeholder="بحث…" value="${esc(L.q)}"><button class="btn" data-act="tImport">📥 استيراد</button><button class="btn" data-act="phQuick">📞 هواتف</button><button class="btn" data-act="lsExport">⬇ تصدير</button><button class="btn" data-act="lsPrint">🖨 طباعة</button></div>
${L.tab==='dist'?`<div class="tbl"><table><thead><tr>${D.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${D.raw.map(r=>`<tr><td>${esc(r.br)}</td><td>${esc(r.lv)}</td><td>${esc(r.sec)}</td><td class="num">${r.n}</td><td>${esc(r.q)}</td><td>${esc(r.t)}</td></tr>`).join('')}</tbody></table></div>`:D.plain?`<div class="tbl"><table><thead><tr>${D.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${D.raw.map((x,i)=>`<tr><td>${i+1}</td><td><span class="lnk" data-act="openTeacher" data-id="${x.t.id}">${esc(x.t.name)}</span></td><td>${esc(x.t.status||'')}</td><td>${esc(x.t.branch||'')}</td><td>${esc(x.t.workNote||'')}</td><td dir="ltr">${esc(x.t.phone||'')}</td></tr>`).join('')||'<tr><td colspan="6" style="color:var(--muted)">القائمة فارغة</td></tr>'}</tbody></table></div>`:L.tab==='subjects'?`<div class="tbl"><table><thead><tr>${D.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${D.raw.map(r=>`<tr><td><b>${sdot(r.n)}${esc(r.n)}</b></td><td>${esc(r.lv.join('، '))}</td><td>${esc(r.th.join('، '))}</td><td class="num">${r.h}</td></tr>`).join('')}</tbody></table></div>`
:`<div class="tbl"><table><thead><tr>${D.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${D.raw.map((x,i)=>`<tr><td>${i+1}</td><td><span class="lnk" data-act="openTeacher" data-id="${x.t.id}">${esc(x.t.name)}</span></td><td>${esc(x.t.status||'')}</td><td>${x.main?sdot(x.main)+esc(x.main):'—'}</td><td class="num">${x.teach}</td><td class="num">${x.extra}</td><td class="num ${x.over?'over':''}"><b>${x.hours}</b></td><td class="num">${x.quota}</td><td dir="ltr">${esc(x.t.phone||'')}</td></tr>`).join('')||'<tr><td colspan="9" style="color:var(--muted)">القائمة فارغة — عيّن وضعية الأساتذة من إعدادات الوضعيات (نوع/إداري).</td></tr>'}</tbody></table></div>`}`}
const stById=id=>DB.meta.statuses.find(s=>s.id===id),xtById=id=>DB.extra.types.find(s=>s.id===id);
Object.assign(EXT.act,{
xAdd(e){const h=+$('#xa_h').value;if(!(h>0))return toast('أدخل عدد الساعات','bad');const tid=e.dataset.id,typ=$('#xa_type').value,note=$('#xa_note').value.trim();
mutate('حصة إضافية',tName(tid)+' · '+xTypeName(typ)+' '+h,()=>DB.extra.items.push({id:uid('x'),teacherId:tid,typeId:typ,hours:h,note}),{rerender:false});teacherDrawer(tid);if(UI.route==='extra')render()},
xDel(e){const it=DB.extra.items.find(i=>i.id===e.dataset.id);if(!it)return;const tid=it.teacherId;mutate('حذف حصة إضافية',tName(tid),()=>{DB.extra.items=DB.extra.items.filter(i=>i.id!==it.id)},{rerender:false});teacherDrawer(tid);if(UI.route==='extra')render()},
stAdd(){mutate('وضعية جديدة','',()=>DB.meta.statuses.push({id:uid('st'),name:'وضعية جديدة',type:'آخر',admin:false,quota:+DB.meta.quota||22}))},
stDel(e){const s=stById(e.dataset.id);if(!s)return;if(C.T.some&&DB.teachers.some(t=>t.status===s.name)&&!confirm('وضعية مستعملة من أساتذة؛ حذفها يُبقي التسمية دون نصاب خاص. متابعة؟'))return;mutate('حذف وضعية',s.name,()=>{DB.meta.statuses=DB.meta.statuses.filter(z=>z.id!==s.id)})},
xtAdd(){mutate('نوع حصة','',()=>DB.extra.types.push({id:uid('xt'),name:'نوع جديد',counts:true}))},
xtDel(e){const n=DB.extra.items.filter(i=>i.typeId===e.dataset.id).length;if(n&&!confirm(n+' حصة مسجلة بهذا النوع ستُحذف. متابعة؟'))return;mutate('حذف نوع حصة','',()=>{DB.extra.types=DB.extra.types.filter(t=>t.id!==e.dataset.id);DB.extra.items=DB.extra.items.filter(i=>i.typeId!==e.dataset.id)})},
colReset(){mutate('ألوان المواد','إعادة',()=>{DB.extra.colors={}})},
xExport(){const ty=DB.extra.types;exportRows([['الأستاذ','الوضعية','تدريس',...ty.map(t=>t.name),'الحصيلة','النصاب','الفرق'],...[...C.st.values()].map(x=>[x.t.name,x.t.status||'',x.teach,...ty.map(t=>x.byType[t.id]||0),x.hours,x.quota,x.gap])],'حصيلة_الساعات','xls')},
xPrint(){const ty=DB.extra.types;printHTML('حصيلة الساعات الفعلية',tbl(['#','الأستاذ(ة)','الوضعية','تدريس',...ty.map(t=>t.name),'الحصيلة','النصاب','الفرق'],[...C.st.values()].map((x,i)=>[i+1,x.t.name,x.t.status||'',x.teach,...ty.map(t=>x.byType[t.id]||0),x.hours,x.quota,x.gap])))},
lsTab(e){UI.ls.tab=e.dataset.id;render()},
lsCfg(){const p=lsPrefs();modal(`<h3>تخصيص قائمة القوائم</h3><p class="sub">أخفِ ما لا تحتاجه أو غيّر الاسم الظاهر (يُحفظ على هذا الجهاز).</p>
<div style="max-height:50vh;overflow:auto">${lsTabs().map(([k,n])=>`<div style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="checkbox" class="lc-v" data-k="${k}" ${p.hide.includes(k)?'':'checked'}><input class="in lc-n" data-k="${k}" style="flex:1" value="${esc(p.names[k]||n)}"></div>`).join('')}</div>
<div class="row"><button class="btn" id="lcRst">استرجاع الافتراضي</button><button class="btn" id="lcNo">إلغاء</button><button class="btn pri" id="lcOk">حفظ</button></div>`);
const save=o=>{try{localStorage.setItem('dir_ls',JSON.stringify(o))}catch(e){}closeModal();render()};
$('#lcNo').onclick=closeModal;$('#lcRst').onclick=()=>save({hide:[],names:{}});
$('#lcOk').onclick=()=>{const o={hide:[],names:{}};document.querySelectorAll('.lc-v').forEach(c=>{if(!c.checked)o.hide.push(c.dataset.k)});
document.querySelectorAll('.lc-n').forEach(i=>{const t=lsTabs().find(x=>x[0]===i.dataset.k);if(t&&i.value.trim()&&i.value.trim()!==t[1])o.names[i.dataset.k]=i.value.trim()});save(o)}},
lsExport(){const D=lsData();exportRows([D.head,...D.rows],'قائمة_'+lsName(UI.ls.tab),'xls')},
lsPrint(){const D=lsData();printHTML(lsName(UI.ls.tab),tbl(D.head,D.rows))}
});
Object.assign(EXT.chg,{
stF(el){const s=stById(el.dataset.id);if(!s)return;const k=el.dataset.k;let v=el.type==='checkbox'?el.checked:el.value;
if(k==='quota')v=+v||0;if(k==='name'){v=v.trim();if(!v)return toast('التسمية مطلوبة','bad');const old=s.name;mutate('وضعية','تعديل '+old,()=>{DB.teachers.forEach(t=>{if(t.status===old)t.status=v});s.name=v});return}
mutate('وضعية',s.name,()=>{s[k]=v})},
xtF(el){const s=xtById(el.dataset.id);if(!s)return;const k=el.dataset.k;mutate('نوع حصة',s.name,()=>{s[k]=el.type==='checkbox'?el.checked:el.value.trim()||s.name})},
subCol(el){mutate('لون مادة',el.dataset.k,()=>{DB.extra.colors[el.dataset.k]=el.value})},
xf(el){UI.x.q=el.value;const p=el.selectionStart;render();const n=$('#xq');if(n){n.focus();n.setSelectionRange(p,p)}},
lsSel(el){UI.ls.tab=el.value;render()},
lsf(el){UI.ls.q=el.value;const p=el.selectionStart;render();const n=$('#lsq');if(n){n.focus();n.setSelectionRange(p,p)}}
});
const QURAN_SEED={"main":[{"n":"مصباح نور الدين بن باحمد","c":"مصباح نور الدين بن باحمد","h":"دائم","s":"أستاذ دائم"},
{"n":"حواش ابراهيم بن موسى","c":"حواش ابراهيم بن موسى","h":"دائم","s":"أستاذ دائم"},
{"n":"عبونة عبد العزيز بن صالح","c":"عبونة عبد العزيز بن صالح","h":"دائم","s":"أستاذ دائم"},
{"n":"شقبقب دريس بن قاسم","c":"شقبقب ادريس بن قاسم","h":"دائم","s":"أستاذ دائم"},
{"n":"بورورو عبد الحميد بن محمد","c":"بورورو عبد الحميد بن محمد","h":"دائم","s":"أستاذ دائم"},
{"n":"الشيهاني نور الدين بن بالحاج","c":"الشيهاني نورالدين بن بالحاج","h":"دائم","s":"أستاذ دائم"},
{"n":"بن عمر آمنة بنت حمو","c":"بن عمر آمنة بنت حمو","h":"دائمة","s":"أستاذ دائم"},
{"n":"حبيرش سمية بنت مراد","c":"حبيرش سمية بنت مراد","h":"دائمة","s":"أستاذ دائم"},
{"n":"حواش خديجة بنت إبراهيم","c":"حواش خديجة بنت إبراهيم","h":"دائمة","s":"أستاذ دائم"},
{"n":"بكوش جهيدة بنت سليمان","c":"بكوش جهيدة بنت سليمان","h":"دائمة","s":"أستاذ دائم"},
{"n":"بازين حبيبة بنت بالحاج","c":"بازين حبيبة بنت بالحاج","h":"دائمة","s":"أستاذ دائم"},
{"n":"العلواني فردوس بنت داود","c":"العلواني فردوس بنت داود","h":"دائمة","s":"أستاذ دائم"},
{"n":"دادي بابا إسراء بنت إبراهيم","c":"دادي بابا إسراء بنت إبراهيم","h":"دائمة","s":"أستاذ دائم"},
{"n":"أوزايد عبد العزيز بن يوسف","c":"أوزايد عبد العزيز بن يوسف","h":"10ساعات","s":"قرآن"},
{"n":"اشقبقب صالح بن موسى","c":"شقبقب صالح بن موسى","h":"يومين","s":"قرآن"},
{"n":"فخار خالد بن حمو","c":"فخار خالد بن حمو","h":"متعاقد","s":"متعاقد"},
{"n":"بن لولو حفصة بنت إبراهيم","c":"بن لولو حفصة بنت إبراهيم","h":"3 أيام","s":"قرآن"},
{"n":"بكوش سمية بنت عبد العزيز","c":"بكوش سمية بنت عبد العزيز","h":"3 أيام","s":"قرآن"},
{"n":"كربوش سارة بنت لخضر","c":"كربوش سارة بنت لخضر","h":"3أ * 04 ساعات","s":"قرآن"},
{"n":"تحت الأرض آسية بنت عمر","c":"تحت الأرض آسية بنت عمر","h":"يومين","s":"قرآن"},
{"n":"أداود أسماء بنت قاسم","c":"اداود أسماء بنت قاسم","h":"يومين","s":"قرآن"},
{"n":"بوال بشرى بنت مصطفى","c":"بوال بشرى بنت مصطفى","h":"يومين","s":"قرآن"},
{"n":"آل حكيم مريم بنت موسى","c":"آل حكيم مريم بنت موسى","h":"يومين","s":"قرآن"}],"ass":[{"n":"عبونة لاله عامة بنت حمو","c":null,"h":"دائمة","b":"العطروش"},
{"n":"بضليس رميصاء بنت حمو","c":null,"h":"يوم واحد","b":"القصر"},
{"n":"شخار صفية بنت أحمد","c":null,"h":"يوم واحد","b":"القصر"},
{"n":"إمناسن ساره بنت بالحاج","c":null,"h":"9 ساعات","b":"القصر"},
{"n":"بابهون زهيرة بنت داود","c":null,"h":"السرد","b":"العطروش"},
{"n":"بانوح بسمة بنت حسين","c":null,"h":"يوم واحد","b":"العطروش"},
{"n":"حواش إحسان بنت الحاج","c":null,"h":"يوم واحد","b":"العطروش"},
{"n":"عيسى ودادي مارية بنت حمو","c":null,"h":"يومين","b":"العطروش"},
{"n":"كربوش كلثوم بنت لخضر","c":null,"h":"يومين مبدئيا","b":"العطروش"},
{"n":"بن لولو كلثوم بنت داود","c":null,"h":"يومين","b":""},
{"n":"تشرونت فاطمة بنت سليمان","c":"تشرونت فاطمة بنت سليمان","h":"يوم واحد مبدئيا","b":"العطروش"},
{"n":"دادي بابا وسيلة بنت صالح","c":null,"h":"03 أيام","b":"العطروش"},
{"n":"حاج محمد أمينة بنت محمد","c":null,"h":"08 ساعات","b":"القصر"},
{"n":"كربوش مروى بنت عبد العزيز","c":null,"h":"03 أيام","b":"العطروش"},
{"n":"شقبقب صالح بن موسى","c":"شقبقب صالح بن موسى","h":"","b":"القصر"},
{"n":"بامون لاله بنت مصطفى","c":null,"h":"","b":"القصر"},
{"n":"آل حكيم مريم بنت موسى","c":"آل حكيم مريم بنت موسى","h":"","b":"العطروش"},
{"n":"ابن عبد الله كلثوم بنت عبد العزيز","c":null,"h":"","b":"العطروش"}],"drop":["عطفاوي رقية بنت يوسف","غول حليمة بنت مسعود","فخار حليمة بنت يوسف","دادي بابا هاجر بنت يوسف","خطارة إسراء ينت يحي","أداود هاجر بنت أحمد","الشيهاني كلثوم بنت صالح","حواش دليلة بنت محمد","أويابة شفاء بنت حسين","موسى المال زينب بنت موسى","حواش وفاء بنت الحاج","حمو عبد الله فافه بنت سليمان","كراوة خولة بنت موسى"],"rest":[{"n":"الشيخ صالح حسن بن صالح","h":2},
{"n":"حموم ابتسام بنت بكير","h":8},
{"n":"خطارة رشيد بن علي","h":2},
{"n":"دادي وعيسى منير بن أحمد","h":6},
{"n":"باجو صالح بن مسعود","h":11},
{"n":"باعماره صليحة بنت مصطفى","h":9},
{"n":"باعماره يوسف بن سليمان","h":18},
{"n":"بباز خضير بن داود","h":2},
{"n":"بباز يونس بن عيسى","h":4},
{"n":"بكاي زينب بنت داود","h":4},
{"n":"فخار خولة بنت محمد","h":3},
{"n":"قلتة سالم بن بركات بن يحي","h":12},
{"n":"لمقرد عمر بن حمو","h":4},
{"n":"ناصر عبد الوهاب بن حمو","h":3},
{"n":"الحاج سعيد أحمد بن محمد","h":0},
{"n":"الحاج عيسى فخار أحمد بن حاجو","h":0},
{"n":"أوزايد أحمد بن حسين","h":0},
{"n":"بافولولو يوسف ابراهيم","h":0},
{"n":"بضليس صالح بن حمو","h":0},
{"n":"بلغنم موسى بن ابراهيم","h":0},
{"n":"بن عشار محمد بن قاسم","h":0},
{"n":"حواش زكرياء بن حمو","h":0},
{"n":"خفياني نور الدين بن مسعود","h":0},
{"n":"دودو محمد بن بكير","h":0},
{"n":"شقبقب محفوظ بن سليمان","h":0},
{"n":"كاره نعيمة بنت ابراهيم","h":0}]};
const exNoGuard=()=>{const c=ecfg();if(!Array.isArray(c.noGuard))c.noGuard=[];return c.noGuard};
function shortName(n){const w=String(n||'').split(/\s+/).filter(x=>x&&!/^(بن|ابن|بنت)$/.test(x));return w.length>1?w[0]+' '+w[1][0]:(w[0]||'')}
const itemsIn=sc=>DB.exams.items.filter(i=>i.date&&C.Lm.has(i.levelId)&&inScope(C.Lm.get(i.levelId),sc)&&(()=>{const s=C.Lm.get(i.levelId).subjects.find(x=>x.id===i.subId);return s&&!exNo(s)})());
function secTeachers(l,sec){const s=new Set();l.subjects.forEach(sb=>{const t=sb.teachers[sec.id];if(t&&t!=='NA'&&C.T.has(t))s.add(t)});return s}
function secSubTeacher(l,sb,sec){const t=sb.teachers[sec.id];return t&&t!=='NA'?t:null}
function guardList(){const o=[];DB.exams.items.forEach(it=>{const l=C.Lm.get(it.levelId);if(!l||!it.guards||!it.date)return;l.sections.forEach(s=>{const sg=it.gsegs&&it.gsegs[s.id];
if(sg&&sg.length){sg.forEach(g=>{if(C.T.has(g.t))o.push({it:{...it,start:g.s,end:g.e,orig:it},l,s,t:g.t,seg:1})});return}
const t=it.guards[s.id];if(t&&C.T.has(t))o.push({it,l,s,t})})});return o}
const gNames=(it,sid,sh)=>{const f=t=>sh?shortName(tName(t)):tName(t),sg=it.gsegs&&it.gsegs[sid];return sg&&sg.length&&!(sg.length===1&&sg[0].s===it.start&&sg[0].e===it.end)?sg.map(g=>f(g.t)+' ('+hhmm(g.s)+'–'+hhmm(g.e)+')').join(' + '):(it.guards&&it.guards[sid]?f(it.guards[sid]):'')}
function guardBusy(t,it,list){return list.some(g=>g.t===t&&g.it!==it&&ovl(g.it,it))}
function genGuards(sc){
const its=itemsIn(sc).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start));
if(!its.length)return {err:'لا توجد مواعيد امتحانات ضمن هذا النطاق — ولّد البرنامج أولاً'};
const ex=new Set(exNoGuard()),inSc=new Set(its);
const kept=guardList().filter(g=>!inSc.has(g.it)),placed=kept.slice(),cnt=new Map();
placed.forEach(g=>cnt.set(g.t,(cnt.get(g.t)||0)+1));
its.forEach(it=>{it.guards={}});
let n=0,miss=0;
its.forEach(it=>{
const l=C.Lm.get(it.levelId),sb=l.subjects.find(x=>x.id===it.subId);
scopeSecs(l,sc).forEach(sec=>{
const own=secSubTeacher(l,sb,sec);
const lvT=new Set();l.sections.forEach(s=>secTeachers(l,s).forEach(t=>lvT.add(t)));
const pools=[secTeachers(l,sec),lvT];let pick=null;
for(const pool of pools){
const c=[...pool].filter(t=>t!==own&&!ex.has(t)&&C.T.get(t).active!==false&&!guardBusy(t,it,placed)).sort((a,b)=>((cnt.get(a)||0)-(cnt.get(b)||0))||(C.st.get(a).hours-C.st.get(b).hours));
if(c.length){pick=c[0];break}}
if(pick){it.guards[sec.id]=pick;placed.push({it,l,s:sec,t:pick});cnt.set(pick,(cnt.get(pick)||0)+1);n++}else miss++})});
return {n,miss}}
const exConflicts0=exConflicts;
exConflicts=function(){
const r=exConflicts0(),G=guardList(),mark=(id,t)=>{if(!r.flag.has(id))r.flag.set(id,[]);r.flag.get(id).push(t)};
for(let a=0;a<G.length;a++)for(let b=a+1;b<G.length;b++){const x=G[a],y=G[b];
if(x.t===y.t&&x.it!==y.it&&ovl(x.it,y.it)){r.list.push({sev:'bad',msg:`حارس في موعدين متزامنين ${fdt(x.it.date)} ${hhmm(x.it.start)}: ${tName(x.t)} — ${x.l.name} ${x.s.name} ↔ ${y.l.name} ${y.s.name}`,id:x.it.id});mark(x.it.id,'تعارض حارس');mark(y.it.id,'تعارض حارس')}}
G.forEach(g=>{const sb=g.l.subjects.find(x=>x.id===g.it.subId);if(sb&&secSubTeacher(g.l,sb,g.s)===g.t)r.list.push({sev:'warn',msg:`الحارس ${tName(g.t)} هو أستاذ المادة نفسها (${g.l.name} ${g.s.name} — ${sb.name})`,id:g.it.id})});
const sc=UI.ex.scope;let miss=0;itemsIn(sc).forEach(it=>{if(!it.guards)return;const l=C.Lm.get(it.levelId);scopeSecs(l,sc).forEach(s=>{if(!it.guards[s.id])miss++})});
if(miss)r.list.push({sev:'info',msg:`${miss} قسماً بلا حارس (الخانات الصفراء في جدول المراقبة)`,id:null});
return r};
function boardModel(sc){
const its=itemsIn(sc),lv=DB.levels.filter(l=>inScope(l,sc)&&its.some(i=>i.levelId===l.id));
const keys=[...new Set(its.map(i=>i.date+'|'+i.start+'|'+i.end))].sort();
const days=[];keys.forEach(k=>{const [d,s,e]=k.split('|');let g=days[days.length-1];if(!g||g.d!==d){g={d,slots:[]};days.push(g)}g.slots.push({s,e,its:its.filter(i=>i.date===d&&i.start===s&&i.end===e)})});
return {lv,days,its}}
function boardHTML(sc,withG,short,mode){
const M=boardModel(sc);if(!M.days.length)return '<div class="card empty">لا توجد مواعيد بعد. ولّد البرنامج أولاً.</div>';
const cf=exConflicts(),ed=can('exam')&&mode!=='print';
const cols=M.lv.map(l=>({l,secs:scopeSecs(l,sc)}));
const nS=cols.reduce((a,c)=>a+c.secs.length,0),pfs=mode==='print'?Math.min(+bdc().fs||9.5,nS>45?6:nS>30?6.5:nS>20?7.5:99):0;
let h=`<table class="bd" style="${bdVars()}${pfs?';--bd-fs:'+pfs+'pt;table-layout:fixed;width:100%':''}">${pfs?'<colgroup><col style="width:6mm"><col style="width:18mm"><col style="width:13mm">'+'<col>'.repeat(nS)+'</colgroup>':''}<thead><tr><th rowspan="3">اليوم</th><th rowspan="3">التوقيت</th><th rowspan="3">المدة</th>${cols.map(c=>`<th class="lv" colspan="${c.secs.length}">${esc(c.l.name)}</th>`).join('')}</tr><tr>`;
cols.forEach(c=>{let i=0;while(i<c.secs.length){let j=i;while(j<c.secs.length&&c.secs[j].branch===c.secs[i].branch)j++;h+=`<th class="${c.secs[i].branch&&c.secs[i].branch!==ecfg().branches[0]?'br':''}" colspan="${j-i}">${esc(c.secs[i].branch||'—')}</th>`;i=j}});
h+='</tr><tr>'+cols.map(c=>c.secs.map(s=>`<th class="br">${esc(s.name)}</th>`).join('')).join('')+'</tr></thead><tbody>';
const nSec=cols.reduce((a,c)=>a+c.secs.length,0);
M.days.forEach(g=>{g.slots.forEach((sl,si)=>{
const len=tmin(sl.e)-tmin(sl.s),dur=len>=60?Math.floor(len/60)+' سا'+(len%60?' و'+len%60+' د':''):len+' د';
const rs=withG?2:1;
const mk=(row)=>{
let r='<tr>';
if(row===0){if(si===0)r+=`<td class="dy" rowspan="${g.slots.length*rs}">${esc(fdt(g.d).replace(/\/\d{4}$/,''))}</td>`;r+=`<td class="tm" rowspan="${rs}">${hhmm(sl.s)} - ${hhmm(sl.e)}</td><td class="du" rowspan="${rs}">${dur}</td>`}
return r};
let r0=mk(0),r1='<tr>';
let i=0;
while(i<cols.length){
const c=cols[i],it=sl.its.find(x=>x.levelId===c.l.id);
if(!it){let j=i;while(j<cols.length&&!sl.its.some(x=>x.levelId===cols[j].l.id))j++;
const span=cols.slice(i,j).reduce((a,k)=>a+k.secs.length,0);r0+=`<td class="rv" colspan="${span}" rowspan="${rs}">${esc(bdc().freeText)}</td>`;i=j;continue}
const sb=c.l.subjects.find(x=>x.id===it.subId),hi=sb.coef!=null&&+sb.coef>=+ecfg().hiCoef,f=cf.flag.get(it.id);
r0+=`<td class="sb ${hi?'':'lo'} ${ed?'cl':''}" colspan="${c.secs.length}" ${ed?`data-act="exCell" data-id="${it.id}"`:''} title="${esc(sb.name)}${f?' — ⚠ '+esc(f.join('، ')):''}" style="${f?'outline:2px solid #d00;outline-offset:-2px;':''}border-top:3px solid ${subColor(sb.name)};${fmtCss(it.fmt)}">${esc(bdIc('icSb',it.label||sb.name))}</td>`;
if(withG)c.secs.forEach(s=>{const t=it.guards&&it.guards[s.id];const own=t&&secSubTeacher(c.l,sb,s)===t;
const gf=(it.gfmt&&it.gfmt[s.id])||{};r1+=`<td class="gd ${t||gf.text?'':'no'} ${ed?'cl':''} ${own?'cf':''}" ${ed?`data-act="exGuard" data-id="${it.id}" data-s="${s.id}"`:''} title="${t?esc(tName(t)):'غير معيَّن'}" style="${fmtCss(gf)}${gStyle(it,s,gf)}">${gf.text?esc(gf.text):t?esc(bdIc('icGd',gNames(it,s.id,short))):''}</td>`});
i++}
h+=r0+'</tr>'+(withG?r1+'</tr>':'')})});
return h+'</tbody></table>'}
function exBoard(){
const sc=UI.ex.scope,B=UI.exb=UI.exb||{g:true,short:true};
const G=guardList().filter(g=>inScope(g.l,sc)),exn=exNoGuard().length;
return `${bdPanel()}<div class="toolbar"><button class="btn pri" data-act="exGenG">👮 توزيع الحراس تلقائياً</button><button class="btn bad" data-act="exClrG">مسح الحراس</button>
<label style="font-size:13px"><input type="checkbox" data-chg="exbG" ${B.g?'checked':''}> إظهار الحراس</label><label style="font-size:13px"><input type="checkbox" data-chg="exbS" ${B.short?'checked':''}> أسماء مختصرة</label>
<button class="btn" data-act="exPrintB">🖨 طباعة الجدول</button><button class="btn" data-act="exExportB">⬇ تصدير</button><span class="pill info">${G.length} حراسة · ${exn} مستثنى</span></div>
<div class="tbl" style="overflow:auto">${boardHTML(sc,B.g,B.short)}</div>
<p class="sub" style="margin-top:8px">الخانة الصفراء = حارس غير معيَّن. اضغط على خانة المادة لتعديل نصها وتوقيتها وتنسيقها، وعلى خانة الحراسة لتغيير الحارس أو نصه أو تنسيقه. تُحترم قاعدة: لا حارس في موعدين متزامنين، ولا حارس هو أستاذ المادة، ويُفضَّل أساتذة القسم أنفسهم مع موازنة عدد الحراسات.</p>`}
function exGuardsView(){
const sc=UI.ex.scope,G=guardList().filter(g=>inScope(g.l,sc)),by=new Map();
G.forEach(g=>{if(!by.has(g.t))by.set(g.t,[]);by.get(g.t).push(g)});
const ex=new Set(exNoGuard());
const rows=[...C.st.values()].filter(x=>x.rows.length||by.has(x.t.id)).sort((a,b)=>((by.get(b.t.id)||[]).length-(by.get(a.t.id)||[]).length)||a.t.name.localeCompare(b.t.name,'ar'));
return `<p class="sub">عدد حراسات كل أستاذ ومدتها. علّم الأساتذة الذين لا يُكلَّفون بالحراسة (إداريون، غائبون، مرخَّص لهم…).</p>
<div class="tbl"><table><thead><tr><th>الأستاذ(ة)</th><th>الوضعية</th><th>عدد الحراسات</th><th>المدة (سا)</th><th>المواعيد</th><th>مستثنى من الحراسة</th></tr></thead><tbody>${rows.map(x=>{const g=by.get(x.t.id)||[];const mins=g.reduce((a,z)=>a+tmin(z.it.end)-tmin(z.it.start),0);
const seen=new Set(),ds=g.filter(z=>{const k=z.it.id;if(seen.has(k))return false;seen.add(k);return true}).map(z=>fdt(z.it.date).slice(0,-5)+' '+hhmm(z.it.start));
return `<tr><td><span class="lnk" data-act="openTeacher" data-id="${x.t.id}">${esc(x.t.name)}</span></td><td>${esc(x.t.status||'—')}</td><td class="num"><b>${g.length}</b></td><td class="num">${r2(mins/60)}</td><td style="font-size:12px">${ds.slice(0,6).map(esc).join('، ')}${ds.length>6?' …':''}</td><td style="text-align:center"><input type="checkbox" data-chg="exNoG" data-id="${x.t.id}" ${ex.has(x.t.id)?'checked':''}></td></tr>`}).join('')}</tbody></table></div>`}
function boardPrint(){
const sc=UI.ex.scope,B=UI.exb||{g:true,short:true};if(!itemsIn(sc).length)return toast('لا توجد مواعيد للطباعة','warn');
const st=document.createElement('style');st.textContent='@page{size:A4 landscape;margin:7mm}';document.head.appendChild(st);
const title=B.g?'جدول مراقبة '+exTitle():'جدول '+exTitle();
$('#print').innerHTML=`<div class="ph"><div style="font-weight:800;font-size:15px">${esc(DB.meta.school)}</div><div>السنة الدراسية ${esc(DB.meta.year)}</div></div><h1 style="text-align:center">${esc(title)}</h1>${boardHTML(sc,B.g,B.short,'print')}<div class="sig"><span>غرداية، يوم: ${new Date().toLocaleDateString('ar-DZ-u-nu-latn')}</span><span>مدير المؤسسة${DB.meta.director?': '+esc(DB.meta.director):''}</span></div>`;
const done=()=>{st.remove();$('#print').innerHTML=''};window.addEventListener('afterprint',done,{once:true});
setTimeout(()=>{try{window.print()}catch(e){done();toast('الطباعة غير متاحة هنا','warn')}},80)}
function guardOptions(it,sec){
const l=C.Lm.get(it.levelId),sb=l.subjects.find(x=>x.id===it.subId),G=guardList(),cur=it.guards&&it.guards[sec.id]||'',own=secSubTeacher(l,sb,sec),mine=secTeachers(l,sec),ex=new Set(exNoGuard());
const rows=[...C.st.values()].filter(x=>x.t.active!==false).map(x=>{const busy=guardBusy(x.t.id,it,G);return {id:x.t.id,n:x.t.name,busy,mine:mine.has(x.t.id),own:x.t.id===own,ex:ex.has(x.t.id),cnt:G.filter(g=>g.t===x.t.id).length}})
.sort((a,b)=>(a.busy-b.busy)||(b.mine-a.mine)||(a.cnt-b.cnt)||a.n.localeCompare(b.n,'ar'));
return rows.map(r=>`<option value="${r.id}" ${r.id===cur?'selected':''}>${esc(r.n)} — ${r.cnt} حراسة${r.mine?' · أستاذ القسم':''}${r.own?' · أستاذ المادة':''}${r.busy?' · ⛔ مشغول':''}${r.ex?' · مستثنى':''}</option>`).join('')}
function applyQuranTo(db){
const q=QURAN_SEED,st=db.meta.statuses;
const need=(name,type,quota)=>{if(!st.some(s=>s.name===name))st.push({id:uid('st'),name,type,admin:false,quota})};
need('أستاذ دائم','دائم',22);need('متعاقد','متعاقد',22);need('قرآن','آخر',22);need('أستاذة مساعدة','مساعدة',0);need('منقطعة','منقطع',0);
const byN=new Map(db.teachers.map(t=>[norm(t.name),t]));let mx=db.teachers.reduce((a,t)=>Math.max(a,parseInt(String(t.id).replace(/\D/g,''))||0),0);
const mkT=(name,o)=>{const t={id:'T'+String(++mx).padStart(3,'0'),name,gender:'F',specialty:'القرآن الكريم',rank:'',status:'',phone:'',email:'',hired:'',regNo:'',quota:'',active:true,notes:'',branch:'',workNote:'',...o};db.teachers.push(t);byN.set(norm(name),t);return t};
let u=0,a=0,d=0;
q.main.forEach(m=>{const t=byN.get(norm(m.c||m.n));if(!t)return;t.workNote=m.h;if(!t.status)t.status=m.s;u++});
q.ass.forEach(m=>{const t=byN.get(norm(m.c||m.n));if(t){if(m.b&&!t.branch)t.branch=m.b;if(m.h&&!t.workNote)t.workNote=m.h;return}mkT(m.n,{status:'أستاذة مساعدة',branch:m.b,workNote:m.h});a++});
q.drop.forEach(n=>{if(byN.get(norm(n)))return;mkT(n,{status:'منقطعة',active:false,workNote:'منقطعة'});d++});
let rr=0;(q.rest||[]).forEach(m=>{if(byN.get(norm(m.n)))return;mkT(m.n,{gender:genderOf('',m.n)||'M',specialty:'',notes:'مضاف من ملف شؤون الأساتذة (قائمة الساعات البينية)'+(m.h?' — الحجم الساعي المسجَّل: '+m.h:'')});rr++});
return {u,a,d,r:rr}}
function distRows(){
const out=[];DB.levels.forEach(l=>l.sections.forEach(s=>{
const nm=k=>{const sb=l.subjects.find(x=>norm(x.name)===norm(k));const t=sb&&sb.teachers[s.id];return t&&t!=='NA'?tName(t):'—'};
out.push({br:s.branch||'—',lv:l.name,sec:s.name,n:+s.students||0,q:nm('القرآن'),t:nm('الترتيل')})}));return out}
Object.assign(EXT.act,{
exGenG(){const sc=UI.ex.scope,r=genGuards(sc);if(r.err)return toast(r.err,'bad');
mutate('توزيع الحراس',scopeName(sc)+': '+r.n+' حراسة'+(r.miss?' · '+r.miss+' بلا حارس':'')+(r.part?' · '+r.part+' جزئية':''),()=>{});toast(r.n+' حراسة وُزّعت'+(r.miss?` — ${r.miss} قسماً بلا حارس (أصفر)`:'')+(r.part?` — ${r.part} حراسة جزئية (لم يُغطَّ الامتحان كله)`:'')+(r.tries?` · أفضل نتيجة من ${r.tries} محاولة — اضغط مجدداً لتوزيع مختلف`:''),r.miss||r.part?'warn':'')},
async exClrG(){const sc=UI.ex.scope;if(!(await confirmDlg('مسح كل الحراس في «'+scopeName(sc)+'»؟','مسح')))return;mutate('مسح الحراس',scopeName(sc),()=>{itemsIn(sc).forEach(i=>{i.guards={}})})},
exPrintB(){boardPrint()},
exExportB(){const sc=UI.ex.scope,R=[['التاريخ','اليوم','من','إلى','المستوى','الفرع','القسم','المادة','الحارس']];
itemsIn(sc).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start)).forEach(it=>{const l=C.Lm.get(it.levelId),sb=l.subjects.find(x=>x.id===it.subId);scopeSecs(l,sc).forEach(s=>R.push([it.date,DAYS[pdate(it.date).getDay()],hhmm(it.start),hhmm(it.end),l.name,s.branch||'',s.name,sb.name,gNames(it,s.id)]))});
exportRows(R,'جدول_المراقبة','xls')},
exGuard(e){const it=DB.exams.items.find(i=>i.id===e.dataset.id);if(!it)return;const l=C.Lm.get(it.levelId),sec=l.sections.find(s=>s.id===e.dataset.s);
modal(`<h3>حارس ${esc(l.name)} — ${esc(sec.name)}</h3><p class="sub">${esc(fdt(it.date))} · ${hhmm(it.start)}–${hhmm(it.end)}</p><select class="in" id="gSel" size="10" style="width:100%"><option value="">— بلا حارس —</option>${guardOptions(it,sec)}</select><div class="row"><button class="btn" id="gNo">إلغاء</button><button class="btn pri" id="gOk">حفظ</button></div>`);
$('#gNo').onclick=closeModal;$('#gOk').onclick=()=>{const v=$('#gSel').value;closeModal();mutate('تعيين حارس',l.name+' '+sec.name+' ← '+(v?tName(v):'—'),()=>{it.guards=it.guards||{};if(it.gsegs)delete it.gsegs[sec.id];if(v)it.guards[sec.id]=v;else delete it.guards[sec.id]})}},
quranImport(){const r=applyQuranTo(DB);mutate('استيراد قوائم القرآن',`${r.u} محدَّث · ${r.a} مساعدة · ${r.d} منقطعة · ${r.r} أستاذ مضاف`,()=>{});toast(`تم: ${r.r} أستاذ مضاف، ${r.a} مساعدة، ${r.d} منقطعة، ${r.u} محدَّث`)}
});
Object.assign(EXT.chg,{
exbG(e){UI.exb=UI.exb||{g:true,short:true};UI.exb.g=e.checked;render()},
exbS(e){UI.exb=UI.exb||{g:true,short:true};UI.exb.short=e.checked;render()},
exNoG(e){mutate('استثناء من الحراسة',tName(e.dataset.id),()=>{const a=exNoGuard(),i=a.indexOf(e.dataset.id);if(e.checked&&i<0)a.push(e.dataset.id);if(!e.checked&&i>=0)a.splice(i,1)})}
});
const BOARD_DEF={font:'',fs:9.5,rh:0,bw:1,bc:'#888888',hdr:'#ffd966',hdrc:'#111111',sb:'#a9d08e',sblo:'#e2efda',gd:'#fff2cc',no:'#ffff00',time:'#b4cde8',day:'#f2f2f2',du:'#fff2cc',free:'#fff2cc',freeText:'الدراسة العادية',al:'center',icSb:'',icGd:'',icSu:''};
const FONTS=['Tajawal','Cairo','Amiri','Noto Naskh Arabic','Tahoma','Arial','Times New Roman','Traditional Arabic','Simplified Arabic'];
const isCol=v=>/^#[0-9a-f]{3,8}$/i.test(v||'');
const bdc=()=>({...BOARD_DEF,...(ecfg().board||{})});
function bdVars(){const b=bdc(),v=[];
if(b.font)v.push("--bd-font:'"+String(b.font).replace(/[^\w\s-]/g,'')+"',Tahoma,sans-serif");
v.push('--bd-al:'+(['center','right','left'].includes(b.al)?b.al:'center'));v.push('--bd-fs:'+(+b.fs||9.5)+'pt');if(+b.rh>0)v.push('--bd-rh:'+(+b.rh)+'mm');v.push('--bd-bw:'+(+b.bw>=0?+b.bw:1)+'px');
[['bc','bc'],['hdr','hdr'],['hdrc','hdrc'],['sb','sb'],['sblo','sblo'],['gd','gd'],['no','no'],['time','time'],['day','day'],['du','du'],['free','free']].forEach(([k,n])=>{if(isCol(b[k]))v.push('--bd-'+n+':'+b[k])});
return v.join(';')}
const bdIc=(k,t)=>{const i=String(bdc()[k]||'').trim();return i?i+' '+t:t};
const AL_X={center:'c',right:'r',left:'l'},bdAl=f=>AL_X[(f&&f.align)||bdc().al]||'c';
const EMO=['👤','👥','📖','🕌','⭐','✅','📝','🎓','⏰','📌','🔄','🏫'];
function fmtCss(f){if(!f)return '';const o=[];if(isCol(f.bg))o.push('background:'+f.bg);if(isCol(f.color))o.push('color:'+f.color);if(+f.size>0)o.push('font-size:'+(+f.size)+'pt');if(f.bold===true)o.push('font-weight:800');if(f.bold===false)o.push('font-weight:400');if(['center','right','left'].includes(f.align))o.push('text-align:'+f.align);return o.join(';')+(o.length?';':'')}
function bdPanel(){
const b=bdc(),col=(k,n)=>`<label>${n}<input type="color" class="in" style="padding:2px;height:34px" value="${b[k]}" data-chg="exBd" data-k="${k}"></label>`;
return `<details class="card" style="margin-bottom:12px" ${UI.exb&&UI.exb.open?'open':''} id="bdDet"><summary style="cursor:pointer;font-weight:700">🎨 تنسيق الجدول (الخط والألوان والحدود)</summary>
<div class="form" style="margin-top:10px">
<label>الخط<select class="in" data-chg="exBd" data-k="font"><option value="">الافتراضي</option>${FONTS.map(f=>`<option ${b.font===f?'selected':''}>${f}</option>`).join('')}</select></label>
<label>حجم الخط (نقطة)<input class="in" type="number" min="5" max="22" step="0.5" value="${b.fs}" data-chg="exBd" data-k="fs"></label>
<label>محاذاة النص<select class="in" data-chg="exBd" data-k="al">${[['center','توسيط'],['right','يمين'],['left','يسار']].map(([k,n])=>`<option value="${k}" ${b.al===k?'selected':''}>${n}</option>`).join('')}</select></label>
<label>رمز المادة / القسم<input class="in" list="dlEmo" style="width:90px" value="${esc(b.icSb)}" data-chg="exBd" data-k="icSb" placeholder="🏫"></label><label>رمز الحارس / الممتحن<input class="in" list="dlEmo" style="width:90px" value="${esc(b.icGd)}" data-chg="exBd" data-k="icGd" placeholder="👤"></label><label>رمز المستخلف (القرآن)<input class="in" list="dlEmo" style="width:90px" value="${esc(b.icSu)}" data-chg="exBd" data-k="icSu" placeholder="🔄"></label><datalist id="dlEmo">${EMO.map(x=>`<option value="${x}">`).join('')}</datalist>
<label>ارتفاع الصف (مم، 0 = تلقائي)<input class="in" type="number" min="0" max="40" value="${b.rh}" data-chg="exBd" data-k="rh"></label>
<label>سُمك الحدود (px)<input class="in" type="number" min="0" max="4" step="0.5" value="${b.bw}" data-chg="exBd" data-k="bw"></label>
${col('bc','لون الحدود')}${col('hdr','خلفية الرأس')}${col('hdrc','خط الرأس')}${col('sb','مادة (معامل مرتفع)')}${col('sblo','مادة (عادية)')}${col('gd','خانة الحارس')}${col('no','حارس غير معيَّن')}${col('time','خانة التوقيت')}${col('du','خانة المدة')}${col('day','خانة اليوم')}${col('free','خانة «الدراسة العادية»')}
<label class="w">نص خانة الفراغ<input class="in" value="${esc(b.freeText)}" data-chg="exBd" data-k="freeText"></label></div>
<div class="toolbar" style="margin:8px 0 0"><button class="btn" data-act="exBdReset">↺ الإعدادات الافتراضية</button><button class="btn" data-act="exFmtClear">مسح تنسيق الخانات الفردية</button></div></details>`}
function fmtInputs(f,ph){f=f||{};
const c=(id,k,d)=>`<input type="color" id="${id}" value="${isCol(f[k])?f[k]:d}" data-on="${isCol(f[k])?1:0}" style="width:60px;height:34px;padding:2px">`;
return `<label style="display:block;margin:8px 0">النص المعروض<input class="in" id="cf_text" style="width:100%" value="${esc(ph.val||'')}" placeholder="${esc(ph.ph||'')}"></label>
<div class="toolbar" style="margin:6px 0"><label>الخلفية ${c('cf_bg','bg','#ffffff')}</label><label>لون الخط ${c('cf_color','color','#000000')}</label><label>الحجم (نقطة)<input class="in" id="cf_size" type="number" min="5" max="30" step="0.5" style="width:80px" value="${f.size||''}" placeholder="تلقائي"></label>
<label>الخط<select class="in" id="cf_bold"><option value="">تلقائي</option><option value="1" ${f.bold===true?'selected':''}>عريض</option><option value="0" ${f.bold===false?'selected':''}>عادي</option></select></label><label>المحاذاة<select class="in" id="cf_align"><option value="">حسب الجدول</option>${[['center','توسيط'],['right','يمين'],['left','يسار']].map(([k,n])=>`<option value="${k}" ${f.align===k?'selected':''}>${n}</option>`).join('')}</select></label></div>
<div class="toolbar" style="margin:4px 0"><span class="sub">رمز:</span>${EMO.map(x=>`<button type="button" class="btn sm cf-emo" data-e="${x}">${x}</button>`).join('')}</div>`}
function readFmt(){const g=id=>$('#'+id),f={};if(g('cf_bg').dataset.on==='1')f.bg=g('cf_bg').value;if(g('cf_color').dataset.on==='1')f.color=g('cf_color').value;const z=+g('cf_size').value;if(z>0)f.size=z;const b=g('cf_bold').value;if(b)f.bold=b==='1';const al=g('cf_align').value;if(al)f.align=al;return f}
function bindColors(){$$('#modalBox .cf-emo').forEach(b=>b.onclick=()=>{const t=$('#cf_text');if(!t)return;const e=b.dataset.e;t.value=t.value.indexOf(e)===0?t.value:e+' '+t.value;t.focus()});$$('#modalBox input[type=color]').forEach(e=>e.oninput=()=>{e.dataset.on=1})}
function stripText(f){const o={...f};delete o.text;return o}
Object.assign(EXT.act,{
exCell(e){const it=DB.exams.items.find(i=>i.id===e.dataset.id);if(!it)return;const l=C.Lm.get(it.levelId),sb=l.subjects.find(x=>x.id===it.subId);
modal(`<h3>${esc(l.name)} — ${esc(sb.name)}</h3>
<div class="toolbar" style="margin:6px 0"><label>التاريخ<input class="in" type="date" id="cf_date" value="${esc(it.date)}"></label><label>من<input class="in" type="time" id="cf_s" value="${hhmm(it.start)}" style="width:122px"></label><label>إلى<input class="in" type="time" id="cf_e" value="${hhmm(it.end)}" style="width:122px"></label></div>
${fmtInputs(it.fmt,{val:it.label||'',ph:sb.name})}
<div class="row"><button class="btn" id="cfNo">إلغاء</button><button class="btn" id="cfRs">إزالة التخصيص</button><button class="btn pri" id="cfOk">حفظ</button></div>`);bindColors();
$('#cfNo').onclick=closeModal;
$('#cfRs').onclick=()=>{closeModal();mutate('تنسيق خانة','إزالة',()=>{delete it.label;delete it.fmt})};
$('#cfOk').onclick=()=>{const d=$('#cf_date').value,s=$('#cf_s').value,en=$('#cf_e').value;if(!d||!s||!en||tmin(en)<=tmin(s))return toast('التاريخ أو التوقيت غير صالح','bad');
const f=readFmt(),tx=$('#cf_text').value.trim();closeModal();
mutate('تعديل خانة',l.name+' / '+sb.name,()=>{it.date=d;it.start=s;it.end=en;if(tx&&tx!==sb.name)it.label=tx;else delete it.label;if(Object.keys(f).length)it.fmt=f;else delete it.fmt})}},
exGuard(e){const it=DB.exams.items.find(i=>i.id===e.dataset.id);if(!it)return;const l=C.Lm.get(it.levelId),sec=l.sections.find(s=>s.id===e.dataset.s),gf=(it.gfmt&&it.gfmt[sec.id])||{};
modal(`<h3>حارس ${esc(l.name)} — ${esc(sec.name)}</h3><p class="sub">${esc(fdt(it.date))} · ${hhmm(it.start)}–${hhmm(it.end)}</p>
<select class="in" id="gSel" size="8" style="width:100%"><option value="">— بلا حارس —</option>${guardOptions(it,sec)}</select>
${fmtInputs(gf,{val:gf.text||'',ph:'اتركه فارغاً ليظهر اسم الحارس'})}
<div class="row"><button class="btn" id="gNo">إلغاء</button><button class="btn pri" id="gOk">حفظ</button></div>`);bindColors();
$('#gNo').onclick=closeModal;
$('#gOk').onclick=()=>{const v=$('#gSel').value,f=readFmt(),tx=$('#cf_text').value.trim();closeModal();
mutate('تعيين حارس',l.name+' '+sec.name+' ← '+(v?tName(v):'—'),()=>{it.guards=it.guards||{};if(it.gsegs)delete it.gsegs[sec.id];if(v)it.guards[sec.id]=v;else delete it.guards[sec.id];
it.gfmt=it.gfmt||{};const o={...f};if(tx)o.text=tx;if(Object.keys(o).length)it.gfmt[sec.id]=o;else delete it.gfmt[sec.id]})}},
exBdReset(){mutate('تنسيق الجدول','افتراضي',()=>{ecfg().board={...BOARD_DEF}})},
async exFmtClear(){if(!(await confirmDlg('مسح التنسيق والنصوص المخصّصة لكل الخانات؟','مسح')))return;mutate('تنسيق الجدول','مسح الخانات',()=>{DB.exams.items.forEach(i=>{delete i.fmt;delete i.label;delete i.gfmt})})},
envEdit(e){const key=e.dataset.key,r=envRecipients().find(x=>x.key===key);if(!r)return;const o=(DB.env.over||{})[key]||{};
modal(`<h3>تعديل ظرف: ${esc(r.name)}</h3><div class="form">
<label class="w">الاسم على الظرف<input class="in" id="eo_name" value="${esc(o.name||r.name)}"></label>
<label class="w">السطر الثاني<input class="in" id="eo_l2" value="${esc(o.line2!==undefined&&o.line2!==''?o.line2:r.line2)}"></label>
<label>الجنس (للصيغة)<select class="in" id="eo_g"><option value="">تلقائي</option><option value="M" ${o.g==='M'?'selected':''}>ذكر — الأستاذ الفاضل</option><option value="F" ${o.g==='F'?'selected':''}>أنثى — الأستاذة الفاضلة</option></select></label>
<label class="w">عبارة مخصّصة لهذا الظرف (اختياري)<input class="in" id="eo_sal" value="${esc(o.sal||'')}" placeholder="مثال: إلى السيد المدير"></label></div>
<div class="row"><button class="btn" id="eoNo">إلغاء</button><button class="btn" id="eoRs">إزالة التعديل</button><button class="btn pri" id="eoOk">حفظ</button></div>`);
$('#eoNo').onclick=closeModal;$('#eoRs').onclick=()=>{closeModal();mutate('تعديل ظرف','إزالة',()=>{delete DB.env.over[key]})};
$('#eoOk').onclick=()=>{const n=$('#eo_name').value.trim().replace(/\s+/g,' ');if(n.length<1)return toast('الاسم مطلوب','bad');const v={name:n,line2:$('#eo_l2').value.trim(),g:$('#eo_g').value,sal:$('#eo_sal').value.trim()};closeModal();mutate('تعديل ظرف',n,()=>{DB.env.over=DB.env.over||{};DB.env.over[key]=v})}},
tImport(){openTImport()}
});
Object.assign(EXT.chg,{
exBd(e){const k=e.dataset.k;let v=e.value;if(['fs','rh','bw'].includes(k)){v=+v;if(!(v>=0&&v<=40)){render();return toast('قيمة غير صالحة','bad')}if(k==='fs'&&v<5){render();return toast('الحجم صغير جداً','bad')}}
mutate('تنسيق الجدول',k,()=>{ecfg().board={...bdc(),[k]:v}},{rerender:true})}
});
document.addEventListener('toggle',e=>{if(e.target.id==='bdDet'){UI.exb=UI.exb||{g:true,short:true};UI.exb.open=e.target.open}},true);
function genderOf(g,name){g=String(g||'').trim();if(/^(F|أنثى|انثى|امرأة|مؤنث|female)/i.test(g))return 'F';if(/^(M|ذكر|مذكر|male)/i.test(g))return 'M';
const n=' '+String(name||'')+' ';if(/ بنت /.test(n))return 'F';if(/ بن /.test(n))return 'M';return ''}
function envStyleForm(c){
return `<label>خط الظرف<select class="in" data-chg="envCfg" data-k="font">${FONTS.map(f=>`<option ${(c.font||'Tajawal')===f?'selected':''}>${f}</option>`).join('')}</select></label>
<label>سُمك خط الاسم<select class="in" data-chg="envCfg" data-k="nameWeight">${[[400,'عادي'],[700,'عريض'],[800,'عريض جداً']].map(([v,n])=>`<option value="${v}" ${(+c.nameWeight||800)===v?'selected':''}>${n}</option>`).join('')}</select></label>
<label>لون الاسم<input class="in" type="color" style="padding:2px;height:34px" value="${c.nameColor||'#000000'}" data-chg="envCfg" data-k="nameColor"></label>
<label>عبارة المذكّر<input class="in" value="${esc(c.salM||'إلى الأستاذ الفاضل:')}" data-chg="envCfg" data-k="salM"></label>
<label>عبارة المؤنّث<input class="in" value="${esc(c.salF||'إلى الأستاذة الفاضلة:')}" data-chg="envCfg" data-k="salF"></label>
<label>حجم العبارة (نقطة)<input class="in" type="number" min="8" max="60" value="${+c.saluteSize||18}" data-chg="envCfg" data-k="saluteSize"></label>
<label>لون العبارة<input class="in" type="color" style="padding:2px;height:34px" value="${c.saluteColor||'#000000'}" data-chg="envCfg" data-k="saluteColor"></label>
<label>حجم السطر الثاني (نقطة، 0 = تلقائي)<input class="in" type="number" min="0" max="40" value="${+c.line2Size||0}" data-chg="envCfg" data-k="line2Size"></label>
<label>المسافة بين الأسطر (سم)<input class="in" type="number" min="0" max="3" step="0.05" value="${+c.gap>=0?+c.gap:0.25}" data-chg="envCfg" data-k="gap"></label>`}
const TI={rows:[],kind:'teacher',name:''};
function parseDelim(txt){
const L=String(txt).replace(/^﻿/,'').split(/\r?\n/).filter(x=>x.trim());if(!L.length)return [];
const d=L[0].includes('\t')?'\t':(L[0].includes(';')?';':(L[0].includes(',')?',':null));
return L.map(ln=>{if(!d)return [ln.trim()];const o=[];let cur='',q=false;for(let i=0;i<ln.length;i++){const ch=ln[i];if(ch==='"'){if(q&&ln[i+1]==='"'){cur+='"';i++}else q=!q}else if(ch===d&&!q){o.push(cur.trim());cur=''}else cur+=ch}o.push(cur.trim());return o})}
const TI_COLS=[['name',/^(الاسم|اسم|الأستاذ|الاستاذ|الإداري|name)/i],['gender',/(الجنس|gender|sex)/i],['status',/(الوضعية|الصفة|الوظيفة|status)/i],['specialty',/(التخصص|المادة)/],['rank',/(الرتبة|الدرجة)/],['phone',/(الهاتف|الجوال|النقال|tel|phone)/i],['email',/(البريد|mail)/i],['quota',/(النصاب)/],['branch',/(الفرع)/],['hired',/(تاريخ التعيين|التعيين)/],['workNote',/(الحجم|الأيام)/],['notes',/(ملاحظ)/]];
function mapRows(rows){
if(!rows.length)return [];
let map=null,start=0;const h=rows[0].map(x=>String(x||'').trim());
const m={};h.forEach((x,i)=>{for(const [k,re] of TI_COLS){if(re.test(x)&&!(k in m)){m[k]=i;break}}});
if('name' in m&&Object.keys(m).length>=1&&h.some(x=>TI_COLS.some(([k,re])=>re.test(x)))){map=m;start=1}
else map={name:0,status:1,specialty:2,phone:3};
return rows.slice(start).map(r=>{const o={};Object.keys(map).forEach(k=>{o[k]=String(r[map[k]]==null?'':r[map[k]]).trim()});o.name=o.name.replace(/\s+/g,' ');return o}).filter(o=>o.name.length>=3)}
function tiPlan(rows,kind,upd){
const byN=new Map(DB.teachers.map(t=>[norm(t.name),t])),seen=new Set(),out=[];
rows.forEach(r=>{const k=norm(r.name);if(seen.has(k)){out.push({r,act:'dup'});return}seen.add(k);const t=byN.get(k);
const bad=[];if(r.phone){const ph=r.phone.replace(/[\s.-]/g,'');if(!/^(0|\+213)[567]\d{8}$/.test(ph))bad.push('هاتف غير صالح')}
out.push({r,act:t?(upd?'upd':'skip'):'new',t,bad})});return out}
function tiStatus(r,kind){return r.status||(kind==='admin'?'إداري':'')}
function openTImport(){
TI.rows=[];modal(`<h3>📥 استيراد أساتذة / إداريين</h3>
<p class="sub">ألصق قائمة من Excel أو اختر ملفاً (CSV / TXT / XLSX). السطر الأول يمكن أن يكون عناوين: الاسم، الجنس، الوضعية، التخصص، الرتبة، الهاتف، البريد، النصاب، الفرع. بدون عناوين تُعتمد الأعمدة: الاسم، الوضعية، التخصص، الهاتف.</p>
<div class="toolbar" style="margin:6px 0"><label>النوع<select class="in" id="tiKind"><option value="teacher">أساتذة</option><option value="admin">إداريون (وضعية «إداري» افتراضياً)</option></select></label>
<label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" id="tiUpd"> تحديث بيانات الموجودين</label>
<label class="btn">📂 ملف<input type="file" id="tiFile" accept=".csv,.txt,.tsv,.xlsx,.xls" hidden></label><button class="btn" id="tiTpl">⬇ نموذج</button></div>
<textarea class="in" id="tiTxt" rows="5" style="width:100%" placeholder="الصق هنا…"></textarea>
<div id="tiPrev" style="max-height:260px;overflow:auto;margin-top:8px"></div>
<div class="row"><button class="btn" id="tiNo">إغلاق</button><button class="btn" id="tiPv">معاينة</button><button class="btn pri" id="tiGo" disabled>استيراد</button></div>`);
$('#tiNo').onclick=closeModal;$('#tiPv').onclick=tiPreview;$('#tiGo').onclick=tiCommit;$('#tiKind').onchange=tiPreview;$('#tiUpd').onchange=tiPreview;
$('#tiTpl').onclick=()=>{const k=$('#tiKind').value==='admin'?'admins':'teachers';closeModal();EXT.act.tplOpen({dataset:{k}})}}
function tiPreview(){
if(!$('#tiTxt'))return;const txt=$('#tiTxt').value.trim();TI.kind=$('#tiKind').value;
if(txt)TI.rows=mapRows(parseDelim(txt));
const plan=tiPlan(TI.rows,TI.kind,$('#tiUpd').checked),n={new:0,upd:0,skip:0,dup:0};plan.forEach(p=>n[p.act]++);
const lbl={new:'جديد',upd:'تحديث',skip:'موجود (يُتجاهل)',dup:'مكرر في الملف'},cl={new:'good',upd:'info',skip:'',dup:'warn'};
$('#tiPrev').innerHTML=plan.length?`<div class="chips" style="margin-bottom:6px"><span class="pill good">${n.new} جديد</span><span class="pill info">${n.upd} تحديث</span><span class="pill">${n.skip} موجود</span><span class="pill warn">${n.dup} مكرر</span></div><div class="tbl"><table><thead><tr><th>الاسم</th><th>الجنس</th><th>الوضعية</th><th>التخصص</th><th>الحالة</th></tr></thead><tbody>${plan.slice(0,200).map(p=>`<tr><td>${esc(p.r.name)}</td><td>${{F:'أنثى',M:'ذكر'}[genderOf(p.r.gender,p.r.name)]||'—'}</td><td>${esc(tiStatus(p.r,TI.kind)||'—')}</td><td>${esc(p.r.specialty||'')}</td><td><span class="pill ${cl[p.act]}">${lbl[p.act]}</span>${(p.bad||[]).map(b=>` <span class="pill warn">${b}</span>`).join('')}</td></tr>`).join('')}</tbody></table></div>${plan.length>200?'<p class="sub">يُعرض أول 200 سطر فقط.</p>':''}`:'<p class="sub">لا توجد أسطر صالحة.</p>';
$('#tiGo').disabled=!(n.new||n.upd);$('#tiGo').textContent='استيراد ('+(n.new+n.upd)+')'}
function tiCommit(){
const kind=TI.kind,upd=$('#tiUpd').checked,plan=tiPlan(TI.rows,kind,upd).filter(p=>p.act==='new'||p.act==='upd');if(!plan.length)return;
closeModal();
mutate('استيراد '+(kind==='admin'?'إداريين':'أساتذة'),plan.filter(p=>p.act==='new').length+' جديد · '+plan.filter(p=>p.act==='upd').length+' محدَّث',()=>{
const st=DB.meta.statuses;let mx=DB.teachers.reduce((a,t)=>Math.max(a,parseInt(String(t.id).replace(/\D/g,''))||0),0);
plan.forEach(({r,act,t})=>{
const s=tiStatus(r,kind);if(s&&!st.some(z=>z.name===s))st.push({id:uid('st'),name:s,type:kind==='admin'?'دائم':'آخر',admin:kind==='admin',quota:kind==='admin'?40:(+DB.meta.quota||22)});
const ph=(r.phone||'').replace(/[\s.-]/g,''),g=genderOf(r.gender,r.name);
const val={gender:g,status:s,specialty:r.specialty,rank:r.rank,phone:/^(0|\+213)[567]\d{8}$/.test(ph)?ph:'',email:/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email||'')?r.email:'',quota:(+r.quota>=1&&+r.quota<=40)?String(+r.quota):'',branch:r.branch,hired:r.hired,workNote:r.workNote,notes:r.notes};
if(act==='new'){DB.teachers.push({id:'T'+String(++mx).padStart(3,'0'),name:r.name,gender:g,specialty:'',rank:'',status:'',phone:'',email:'',hired:'',regNo:'',quota:'',active:true,notes:'',branch:'',workNote:'',...Object.fromEntries(Object.entries(val).filter(([k,v])=>v))})}
else Object.keys(val).forEach(k=>{if(val[k])t[k]=val[k]})})});
toast('تم الاستيراد: '+plan.length+' سجل')}
let XLSXp=null;function loadXLSX(){if(window.XLSX)return Promise.resolve();return XLSXp||(XLSXp=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=ok;s.onerror=()=>{XLSXp=null;no(new Error('تعذّر تحميل قارئ Excel'))};document.head.appendChild(s)}))}
document.addEventListener('change',async e=>{if(e.target.id!=='tiFile')return;const f=e.target.files[0];if(!f)return;if(f.size>5e6)return toast('الملف كبير','bad');
if(/\.xlsx?$/i.test(f.name)){try{const a=(await xlsxRead(await f.arrayBuffer()))[0].rows;$('#tiTxt').value=a.map(r=>r.join('\t')).join('\n');tiPreview()}catch(err){toast((err&&err.message)||'تعذّرت قراءة الملف — احفظه بصيغة CSV','bad')}return}
const rd=new FileReader();rd.onload=()=>{$('#tiTxt').value=rd.result;tiPreview()};rd.readAsText(f,'utf-8')});
const THEMES={blue:{n:'أزرق مؤسسي',h:'1F4E8C',l:'EAF1FB',t:'FFFFFF'},green:{n:'أخضر',h:'2E7D57',l:'E9F5EE',t:'FFFFFF'},gold:{n:'ذهبي',h:'8A6A1D',l:'FBF5E4',t:'FFFFFF'},slate:{n:'رمادي داكن',h:'3B4350',l:'F1F2F4',t:'FFFFFF'},mono:{n:'أبيض وأسود (اقتصادي)',h:'D9D9D9',l:'F7F7F7',t:'000000'}};
const DOCDEF={size:'auto',fmt:'xlsx',logo:true,head:true,theme:'blue',orient:'auto',zebra:true,foot:true,sign:true,ask:true,lines:3};
function docPrefs(){let p={};try{p=JSON.parse(localStorage.getItem('dir_doc')||'{}')}catch(e){}return {...DOCDEF,...p}}
function docSave(p){try{localStorage.setItem('dir_doc',JSON.stringify(p))}catch(e){}}
const viewerBlocked=()=>false;
const xe=s=>String(s==null?'':s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const colL=n=>{let s='';while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
const hx=v=>String(v||'000000').replace('#','').toUpperCase();
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zipStore(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
files.forEach(f=>{const nm=enc.encode(f.name),d=typeof f.data==='string'?enc.encode(f.data):f.data,crc=crc32(d),sz=d.length;
const lh=new DataView(new ArrayBuffer(30));lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(12,0x21,true);lh.setUint32(14,crc,true);lh.setUint32(18,sz,true);lh.setUint32(22,sz,true);lh.setUint16(26,nm.length,true);
parts.push(new Uint8Array(lh.buffer),nm,d);
const ch=new DataView(new ArrayBuffer(46));ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint16(14,0x21,true);ch.setUint32(16,crc,true);ch.setUint32(20,sz,true);ch.setUint32(24,sz,true);ch.setUint16(28,nm.length,true);ch.setUint32(42,off,true);
cd.push(new Uint8Array(ch.buffer),nm);off+=30+nm.length+sz});
const cs=cd.reduce((a,x)=>a+x.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
return new Blob([...parts,...cd,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function XWB(){
const fonts=[],fills=[],borders=[],nfs=[],xfs=[],M={f:new Map(),fl:new Map(),b:new Map(),n:new Map(),x:new Map()};
const add=(arr,m,xml)=>{if(m.has(xml))return m.get(xml);arr.push(xml);m.set(xml,arr.length-1);return arr.length-1};
const wb={sheets:[],logo:null};
add(fonts,M.f,'<font><sz val="11"/><color rgb="FF000000"/><name val="Arial"/><family val="2"/></font>');
add(fills,M.fl,'<fill><patternFill patternType="none"/></fill>');add(fills,M.fl,'<fill><patternFill patternType="gray125"/></fill>');
add(borders,M.b,'<border><left/><right/><top/><bottom/><diagonal/></border>');
add(xfs,M.x,'<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>');
wb.st=function(s){s=s||{};
const fid=add(fonts,M.f,`<font>${s.b?'<b/>':''}${s.i?'<i/>':''}<sz val="${s.sz||11}"/><color rgb="FF${hx(s.c||'000000')}"/><name val="${xe(s.font||'Arial')}"/><family val="2"/></font>`);
const fl=s.bg?add(fills,M.fl,`<fill><patternFill patternType="solid"><fgColor rgb="FF${hx(s.bg)}"/><bgColor indexed="64"/></patternFill></fill>`):0;
const bd=s.bd?add(borders,M.b,`<border>${['left','right','top','bottom'].map(k=>`<${k} style="thin"><color rgb="FF${hx(s.bd)}"/></${k}>`).join('')}<diagonal/></border>`):0;
let nid=0;if(s.nf==='@')nid=49;else if(s.nf){if(!M.n.has(s.nf)){nfs.push(s.nf);M.n.set(s.nf,163+nfs.length)}nid=M.n.get(s.nf)}
const al={r:'right',c:'center',l:'left'}[s.al||'r'],va={t:'top',c:'center',b:'bottom'}[s.va||'c'];
return add(xfs,M.x,`<xf numFmtId="${nid}" fontId="${fid}" fillId="${fl}" borderId="${bd}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${al}" vertical="${va}"${s.wrap?' wrapText="1"':''}${s.rot?` textRotation="${s.rot}"`:''} readingOrder="2"/></xf>`)};
wb.stylesXML=()=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${nfs.length?`<numFmts count="${nfs.length}">${nfs.map((f,i)=>`<numFmt numFmtId="${164+i}" formatCode="${xe(f)}"/>`).join('')}</numFmts>`:''}<fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="${borders.length}">${borders.join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
wb.addSheet=function(name,o){o=o||{};const sh={name:String(name).replace(/[\[\]:*?\/\\]/g,' ').slice(0,31),rows:new Map(),hts:new Map(),merges:[],widths:[],freeze:0,orient:'portrait',titles:null,logo:null,dv:[],af:null,tab:o.tab||null,wb};
sh.set=(r,c,v,s)=>{if(!sh.rows.has(r))sh.rows.set(r,new Map());sh.rows.get(r).set(c,{v,s:wb.st(s)})};
sh.box=(r1,c1,r2,c2,v,s)=>{for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)sh.set(r,c,r===r1&&c===c1?v:null,s);if(r2>r1||c2>c1)sh.merges.push(colL(c1)+r1+':'+colL(c2)+r2)};
sh.h=(r,h)=>sh.hts.set(r,h);
sh.xml=(hasDrawing)=>{let maxR=1,maxC=1;sh.rows.forEach((cs,r)=>{maxR=Math.max(maxR,r);cs.forEach((_,c)=>{maxC=Math.max(maxC,c)})});
const rows=[...sh.rows.keys()].concat([...sh.hts.keys()]).filter((v,i,a)=>a.indexOf(v)===i).sort((a,b)=>a-b);
const sd=rows.map(r=>{const cs=sh.rows.get(r)||new Map(),ht=sh.hts.get(r);return `<row r="${r}"${ht?` ht="${ht}" customHeight="1"`:''}>${[...cs.keys()].sort((a,b)=>a-b).map(c=>{const x=cs.get(c),ref=colL(c)+r;if(x.v==null||x.v==='')return `<c r="${ref}" s="${x.s}"/>`;if(typeof x.v==='number'&&isFinite(x.v))return `<c r="${ref}" s="${x.s}"><v>${x.v}</v></c>`;return `<c r="${ref}" s="${x.s}" t="inlineStr"><is><t xml:space="preserve">${xe(x.v)}</t></is></c>`}).join('')}</row>`}).join('');
const fz=sh.freeze?`<pane ySplit="${sh.freeze}" topLeftCell="A${sh.freeze+1}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A${sh.freeze+1}" sqref="A${sh.freeze+1}"/>`:'';
return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr>${sh.tab?`<tabColor rgb="FF${hx(sh.tab)}"/>`:''}<pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${colL(maxC)}${maxR}"/><sheetViews><sheetView rightToLeft="1" showGridLines="0" workbookViewId="0"${wb.sheets[0]===sh?' tabSelected="1"':''}>${fz}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>${sh.widths.length?`<cols>${sh.widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols>`:''}<sheetData>${sd}</sheetData>${sh.af?`<autoFilter ref="${sh.af}"/>`:''}${sh.merges.length?`<mergeCells count="${sh.merges.length}">${sh.merges.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>`:''}${sh.dv.length?`<dataValidations count="${sh.dv.length}">${sh.dv.map(d=>`<dataValidation type="list" allowBlank="1" showErrorMessage="1" errorTitle="قيمة غير مقبولة" error="اختر من القائمة" sqref="${d.ref}"><formula1>${xe(d.f)}</formula1></dataValidation>`).join('')}</dataValidations>`:''}<printOptions horizontalCentered="1"/><pageMargins left="0.4" right="0.4" top="0.5" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${sh.orient}" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;Lمنصة الإسنادات&amp;Rصفحة &amp;P / &amp;N</oddFooter></headerFooter>${hasDrawing?'<drawing r:id="rId1"/>':''}</worksheet>`};
wb.sheets.push(sh);return sh};
wb.build=function(){
const files=[],ct=['<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>','<Default Extension="xml" ContentType="application/xml"/>'];
let lg=null;if(wb.logo){lg=wb.logo;ct.push(`<Default Extension="${lg.ext}" ContentType="image/${lg.ext==='jpg'?'jpeg':lg.ext}"/>`)}
const ov=[];let di=0;
wb.sheets.forEach((sh,i)=>{const hasD=!!(sh.logo&&lg);
files.push({name:`xl/worksheets/sheet${i+1}.xml`,data:sh.xml(hasD)});
ov.push(`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`);
if(hasD){di++;const L=sh.logo,emu=px=>Math.round(px*9525);if(L.center){const wd=sh.widths||[],pxw=c=>Math.round((wd[c]||9)*7+5);let tot=0;for(let c=0;c<wd.length;c++)tot+=pxw(c);const left=Math.max(0,(tot-L.w)/2);let cum=0,c=0;while(c<wd.length-1&&cum+pxw(c)<=left){cum+=pxw(c);c++}L.col=c;L.off=left-cum}
files.push({name:`xl/worksheets/_rels/sheet${i+1}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${di}.xml"/></Relationships>`});
files.push({name:`xl/drawings/drawing${di}.xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><xdr:oneCellAnchor><xdr:from><xdr:col>${L.col||0}</xdr:col><xdr:colOff>${emu(L.off||4)}</xdr:colOff><xdr:row>${L.row||0}</xdr:row><xdr:rowOff>${emu(3)}</xdr:rowOff></xdr:from><xdr:ext cx="${emu(L.w)}" cy="${emu(L.h)}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="2" name="Logo"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${emu(L.w)}" cy="${emu(L.h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>`});
files.push({name:`xl/drawings/_rels/drawing${di}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/logo.${lg.ext}"/></Relationships>`});
ov.push(`<Override PartName="/xl/drawings/drawing${di}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`)}});
if(di)files.push({name:`xl/media/logo.${lg.ext}`,data:lg.bytes});
const dn=wb.sheets.map((sh,i)=>sh.titles?`<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${xe(sh.name)}'!$${sh.titles}:$${sh.titles}</definedName>`:'').join('');
files.unshift({name:'[Content_Types].xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">${ct.join('')}<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${ov.join('')}</Types>`},
{name:'_rels/.rels',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
{name:'xl/workbook.xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${wb.sheets.map((s,i)=>`<sheet name="${xe(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets>${dn?`<definedNames>${dn}</definedNames>`:''}</workbook>`},
{name:'xl/_rels/workbook.xml.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${wb.sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${wb.sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
{name:'xl/styles.xml',data:wb.stylesXML()});
return zipStore(files)};
return wb}
const logoAR=()=>{const m=DB.meta||{};return m.logoW&&m.logoH?m.logoW/m.logoH:1};
const logoWide=()=>!!(DB.meta&&DB.meta.logo)&&logoAR()>1.5;
function logoInfo(){const u=DB.meta.logo;if(!u||!/^data:image\/(png|jpe?g);base64,/.test(u))return null;const m=u.match(/^data:image\/(png|jpe?g);base64,(.*)$/);try{const b=atob(m[2]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return {ext:m[1]==='png'?'png':'jpeg',bytes:a}}catch(e){return null}}
const dateAr=()=>new Date().toLocaleDateString('ar-DZ-u-nu-latn');
function useLogo(wb,o){if(!o.logo||!o.head)return false;const L=logoInfo();if(!L)return false;wb.logo=L;return true}
function xBanner(wb,sh,N,title,sub,o,th){
if(!o.head)return 1;
const lg=useLogo(wb,o),W=lg&&logoWide(),c0=lg&&!W?2:1,dark=o.theme==='mono'?'000000':th.h;
if(N<(lg&&!W?3:1))N=lg&&!W?3:1;
sh.box(1,c0,1,N,W?'':(DB.meta.school||''),{b:1,sz:16,c:dark,al:'c'});sh.h(1,W?66:28);
sh.box(2,c0,2,N,title,{b:1,sz:14,c:'000000',al:'c'});sh.h(2,24);
sh.box(3,c0,3,N,sub,{sz:10,c:'595959',al:'c'});sh.h(3,18);
if(lg){if(W)sh.logo={col:0,row:0,w:Math.round(62*logoAR()),h:62,center:1};else{sh.box(1,1,3,1,null,{});sh.logo={col:0,row:0,w:62,h:62}}}
sh.box(4,1,4,N,null,{bg:dark});sh.h(4,4);
sh.h(5,8);sh.box(5,1,5,N,null,{});return 6}
function xFooter(sh,r,N,o,notes){
const th=THEMES[o.theme]||THEMES.blue;r++;
const lines=Math.max(0,+o.lines||0),txt=(notes||'').trim();
if(lines>0||txt){sh.box(r,1,r,N,'ملاحظات',{b:1,c:o.theme==='mono'?'000000':th.h,al:'r'});r++;
const nr=Math.max(lines,txt?Math.max(2,Math.ceil(txt.length/(N*9))+txt.split('\n').length-1):0);
sh.box(r,1,r+nr-1,N,txt,{bd:'7F7F7F',wrap:1,va:'t',bg:'FFFEF5'});for(let i=0;i<nr;i++)sh.h(r+i,20);r+=nr+1}
if(o.sign||o.foot){const half=Math.max(1,Math.floor(N/2));
if(o.foot)sh.box(r,1,r,half,'تاريخ الإصدار: '+dateAr(),{sz:10,c:'595959',al:'r'});
if(o.sign)sh.box(r,half+1,r,Math.max(N,half+1),'مدير المؤسسة'+(DB.meta.director?': '+DB.meta.director:''),{b:1,al:'l'});r++}
return r}
function tableSheet(wb,{name,title,sub,head,rows,o,notes}){
const th=THEMES[o.theme]||THEMES.blue,N=head.length,sh=wb.addSheet(name||title,{tab:th.h});
const wd=head.map((h,c)=>{let m=String(h).length+4;rows.forEach(r=>{const l=String(r[c]==null?'':r[c]).length;if(l>m)m=l});return Math.min(46,Math.max(8,m*1.15))});
if(o.head&&o.logo&&logoInfo())wd[0]=Math.max(wd[0],11);sh.widths=wd;
sh.orient=o.orient==='landscape'||(o.orient==='auto'&&N>=7)?'landscape':'portrait';
const hr=xBanner(wb,sh,N,title,sub,o,th)-(o.head?0:0),H=o.head?6:1;
const hs={b:1,c:th.t,bg:th.h,bd:o.theme==='mono'?'000000':'FFFFFF',al:'c',wrap:1};
head.forEach((h,c)=>sh.set(H,c+1,h,hs));sh.h(H,26);
rows.forEach((r,i)=>{const bg=o.zebra&&i%2?th.l:null;r.forEach((v,c)=>{const num=typeof v==='number';sh.set(H+1+i,c+1,v==null?'':v,{bd:'BFBFBF',al:num?'c':'r',wrap:1,bg})})});
sh.freeze=H;sh.titles=String(H);if(rows.length)sh.af=`A${H}:${colL(N)}${H+rows.length}`;
xFooter(sh,H+rows.length+1,N,o,notes);return sh}
function docDialog(kind,title,init,go,ext){
ext=ext||{};const p={...docPrefs(),...init},hasLogo=!!DB.meta.logo;
const sel=(id,l,opts,v)=>`<label>${l}<select class="in" id="${id}">${opts.map(([k,n])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${n}</option>`).join('')}</select></label>`;
modal(`<h3>${kind==='print'?'🖨 خيارات الطباعة':kind==='tpl'?'⬇ قالب الاستيراد':'⬇ خيارات التصدير'} — ${esc(title)}</h3><div class="form">
${kind!=='print'?sel('dd_fmt','الصيغة',[['xlsx','Excel منسّق (.xlsx)'],['csv','CSV بسيط']],p.fmt):''}
${sel('dd_logo','الشعار',[[1,hasLogo?'مع الشعار':'مع الشعار (لم يُرفع شعار بعد)'],[0,'بدون شعار']],p.logo?1:0)}
${sel('dd_head','الترويسة',[[1,'كاملة: المؤسسة + العنوان + السنة'],[0,'بدون ترويسة']],p.head?1:0)}
${sel('dd_theme','القالب اللوني',Object.keys(THEMES).map(k=>[k,THEMES[k].n]),p.theme)}
${sel('dd_orient','اتجاه الورقة',[['auto','تلقائي'],['portrait','عمودي'],['landscape','أفقي']],p.orient)}
${kind==='print'?sel('dd_size','حجم الورقة',[['auto','تلقائي (A3 للجداول العريضة)'],['A4','A4'],['A3','A3']],p.size||'auto'):''}
${sel('dd_zebra','تظليل الصفوف بالتناوب',[[1,'نعم'],[0,'لا']],p.zebra?1:0)}
${sel('dd_foot','تاريخ الإصدار',[[1,'يظهر'],[0,'يخفى']],p.foot?1:0)}
${sel('dd_sign','خانة توقيع المدير',[[1,'تظهر'],[0,'تخفى']],p.sign?1:0)}
<label>أسطر فضاء الملاحظات (0 = بلا فضاء)<input class="in" id="dd_lines" type="number" min="0" max="14" value="${+ext.lines>=0&&ext.lines!=null?ext.lines:p.lines}"></label>
${ext.html||''}
<label class="w">ملاحظات تُدرج أسفل الوثيقة (اختياري)<textarea class="in" id="dd_notes" rows="3" placeholder="مثال: يُمنع إدخال الهواتف إلى قاعات الامتحان…">${esc(ext.notes||'')}</textarea></label>
<label class="w" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" id="dd_ask" ${p.ask?'checked':''}> اسألني عن هذه الخيارات في كل مرة (تُعدَّل لاحقاً من الإعدادات)</label></div>
<div class="row"><button class="btn" id="ddNo">إلغاء</button><button class="btn pri" id="ddOk">${kind==='print'?'🖨 طباعة':'⬇ تنزيل'}</button></div>`);
$('#ddNo').onclick=closeModal;
$('#ddOk').onclick=()=>{const g=id=>$('#'+id),o={fmt:g('dd_fmt')?g('dd_fmt').value:'xlsx',logo:g('dd_logo').value==='1',head:g('dd_head').value==='1',theme:g('dd_theme').value,orient:g('dd_orient').value,zebra:g('dd_zebra').value==='1',foot:g('dd_foot').value==='1',sign:g('dd_sign').value==='1',lines:Math.max(0,Math.min(14,+g('dd_lines').value||0)),ask:g('dd_ask').checked};if(g('dd_size'))o.size=g('dd_size').value;
const notes=g('dd_notes').value;const save={...docPrefs(),...o};if(kind==='print')save.fmt=docPrefs().fmt;docSave(save);
const x=ext.read?ext.read():{};closeModal();if(ext.onNotes)ext.onNotes(notes,o);go({...o,...x},notes)}}
function docAsk(kind,title,init,go,ext){if(viewerBlocked())return;const p=docPrefs();if(!p.ask&&!(ext&&ext.force)){go({...p,...init},(ext&&ext.notes)||'');return}docDialog(kind,title,init,go,ext)}
function exportRows(rows,name,fmt,xo){xo=xo||{};
const title=xo.title||String(name).replace(/_/g,' '),f=name+'_'+new Date().toISOString().slice(0,10),f0=fmt==='csv'?'csv':'xlsx';
docAsk('export',title,{fmt:f0},(o,notes)=>{
if(o.fmt==='csv'){download(f+'.csv',toCSV(rows),'text/csv;charset=utf-8');return}
const wb=new XWB(),sub=(xo.sub?xo.sub+' · ':'')+(DB.meta.year?'السنة الدراسية '+DB.meta.year+' · ':'')+(rows.length-1)+' سجلاً';
tableSheet(wb,{name:title,title,sub,head:rows[0],rows:rows.slice(1),o,notes:notes||xo.notes});
download(f+'.xlsx',wb.build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},{notes:xo.notes})}
function docHead(title,o){const lg=o.logo&&DB.meta.logo;if(lg&&logoWide())return `<div class="dh wide"><img src="${DB.meta.logo}" alt=""><div class="dt"><div class="dti">${esc(title)}</div><div class="dyr">${DB.meta.year?'السنة الدراسية '+esc(DB.meta.year):''}</div></div></div>`;
return `<div class="dh">${lg?`<img src="${DB.meta.logo}" alt="">`:'<span style="width:64px"></span>'}<div class="dt"><div class="ds">${esc(DB.meta.school||'')}</div><div class="dti">${esc(title)}</div><div class="dyr">${DB.meta.year?'السنة الدراسية '+esc(DB.meta.year):''}</div></div><span style="width:64px"></span></div>`}
function docFoot(o,notes){const n=(notes||'').trim(),L=+o.lines||0;let h='';
if(n||L>0)h+=`<div class="dn"><b>ملاحظات</b>${n?`<div style="white-space:pre-wrap;margin:4px 0">${esc(n)}</div>`:''}${Array.from({length:L},()=>'<div class="dl"></div>').join('')}</div>`;
if(o.foot||o.sign)h+=`<div class="sig"><span>${o.foot?'تاريخ الإصدار: '+dateAr():''}</span><span>${o.sign?'مدير المؤسسة'+(DB.meta.director?': '+esc(DB.meta.director):''):''}</span></div>`;return h}
function docPrint(title,body,o,xo){xo=xo||{};
const th=THEMES[o.theme]||THEMES.blue,orient=o.orient==='auto'?(xo.orient||'portrait'):o.orient;
const st=document.createElement('style');st.textContent=`@page{size:${(o.size&&o.size!=='auto')?o.size:(xo.size||'A4')} ${orient};margin:${xo.margin||'10mm'}}`;document.head.appendChild(st);
$('#print').innerHTML=`<div class="doc ${o.zebra?'zb':''} ${o.theme==='mono'?'mono':''}" style="--dc:#${th.h};--dcl:#${th.l};--dct:#${th.t}">${o.head?docHead(title,o):`<h1>${esc(title)}</h1>`}${body}${docFoot(o,xo.notes)}</div>`;
const done=()=>{st.remove();$('#print').innerHTML=''};window.addEventListener('afterprint',done,{once:true});
setTimeout(()=>{try{window.print()}catch(e){done();toast('الطباعة غير متاحة هنا','warn')}},80)}
function printHTML(title,body,xo){xo=xo||{};docAsk('print',title,{},(o,notes)=>docPrint(title,body,o,{...xo,notes:notes||xo.notes}),{notes:xo.notes})}
const exTitleFull=()=>{const c=ecfg();return (c.title||'برنامج الاختبارات')};
const scopeSecs2=sc=>boardModel(sc).lv.reduce((a,l)=>a+scopeSecs(l,sc).length,0);
function boardTitle(){const B=UI.exb||{g:true};return (B.g?'جدول مراقبة ':'جدول ')+exTitleFull()}
function boardSheet(wb,o,notes){
const sc=UI.ex.scope,B=UI.exb||{g:true,short:true},M=boardModel(sc),b=bdc(),th=THEMES[o.theme]||THEMES.blue,withG=B.g;
const cols=M.lv.map(l=>({l,secs:scopeSecs(l,sc)})),nSec=cols.reduce((a,c)=>a+c.secs.length,0),N=3+nSec,rs=withG?2:1;
const sh=wb.addSheet(withG?'جدول المراقبة':'جدول الاختبارات',{tab:th.h});sh.orient=o.orient==='portrait'?'portrait':'landscape';
sh.widths=[6,14,11].concat(Array(nSec).fill(withG?12:9));if(o.head&&o.logo&&logoInfo())sh.widths[0]=11;
const title=boardTitle(),sub=scopeName(sc)+(DB.meta.year?' · السنة الدراسية '+DB.meta.year:'');
xBanner(wb,sh,N,title,sub,o,th);
const fnt=['Tahoma','Arial','Times New Roman','Traditional Arabic','Simplified Arabic'].includes(b.font)?b.font:'Arial',fsz=Math.max(7,Math.min(14,+b.fs||9.5)),bd=hx(b.bc);
const hs={b:1,c:hx(b.hdrc),bg:hx(b.hdr),bd,al:'c',wrap:1,font:fnt,sz:fsz+1};
let r=o.head?6:1;
sh.box(r,1,r+2,1,'اليوم',hs);sh.box(r,2,r+2,2,'التوقيت',hs);sh.box(r,3,r+2,3,'المدة',hs);
let c=4;cols.forEach(cc=>{sh.box(r,c,r,c+cc.secs.length-1,cc.l.name,{...hs,c:'C00000',bg:'FFFFFF'});c+=cc.secs.length});
c=4;cols.forEach(cc=>{let i=0;while(i<cc.secs.length){let j=i;while(j<cc.secs.length&&cc.secs[j].branch===cc.secs[i].branch)j++;sh.box(r+1,c+i,r+1,c+j-1,cc.secs[i].branch||'—',{...hs,c:'C00000'});i=j}c+=cc.secs.length});
c=4;cols.forEach(cc=>{cc.secs.forEach((s,i)=>sh.set(r+2,c+i,s.name,{...hs,c:'C00000'}));c+=cc.secs.length});
const H=r+2;sh.freeze=H;sh.titles=r+':'+(r+2);r=H+1;
M.days.forEach(g=>{const r0=r;
g.slots.forEach((sl,si)=>{
const len=tmin(sl.e)-tmin(sl.s),dur=len>=60?Math.floor(len/60)+' سا'+(len%60?' و'+len%60+' د':''):len+' د';
sh.box(r,2,r+rs-1,2,hhmm(sl.s)+' - '+hhmm(sl.e),{bg:hx(b.time),bd,al:'c',wrap:1,font:fnt,sz:fsz});
sh.box(r,3,r+rs-1,3,dur,{bg:hx(b.du),bd,al:'c',wrap:1,font:fnt,sz:fsz});
let col=4,i=0;
while(i<cols.length){const cc=cols[i],it=sl.its.find(x=>x.levelId===cc.l.id);
if(!it){let j=i,span=0;while(j<cols.length&&!sl.its.some(x=>x.levelId===cols[j].l.id)){span+=cols[j].secs.length;j++}
sh.box(r,col,r+rs-1,col+span-1,b.freeText,{bg:hx(b.free),bd,al:'c',b:1,font:fnt,sz:fsz});col+=span;i=j;continue}
const sb=cc.l.subjects.find(x=>x.id===it.subId),hi=sb.coef!=null&&+sb.coef>=+ecfg().hiCoef,f=it.fmt||{};
sh.box(r,col,r,col+cc.secs.length-1,bdIc('icSb',it.label||sb.name),{bg:hx(f.bg||(hi?b.sb:b.sblo)),c:hx(f.color||'#111111'),b:f.bold===false?0:1,bd,al:bdAl(f),wrap:1,font:fnt,sz:+f.size||fsz});
if(withG)cc.secs.forEach((s,k)=>{const t=it.guards&&it.guards[s.id],gf=(it.gfmt&&it.gfmt[s.id])||{},txt=gf.text||(t?bdIc('icGd',gNames(it,s.id,B.short)):'');
sh.set(r+1,col+k,txt,{bg:hx(gf.bg||(gPart(it,s.id)?'#ffd966':((t||gf.text)?b.gd:b.no))),c:hx(gf.color||gBrCol(s)||'#111111'),b:gf.bold?1:0,bd,al:bdAl(gf),wrap:1,font:fnt,sz:+gf.size||fsz})});
col+=cc.secs.length;i++}
sh.h(r,24);if(withG)sh.h(r+1,30);r+=rs});
sh.box(r0,1,r-1,1,fdt(g.d).replace(/\/\d{4}$/,''),{bg:hx(b.day),bd,al:'c',b:1,rot:90,wrap:1,font:fnt,sz:fsz})});
xFooter(sh,r,N,o,notes);return sh}
function exBoardExtra(){const c=ecfg();return {lines:c.noteLines!=null?c.noteLines:undefined,notes:c.notes||'',onNotes:(t,o)=>{if((c.notes||'')!==t||(c.noteLines!==o.lines)){mutate('ملاحظات البرنامج','',()=>{ecfg().notes=t;ecfg().noteLines=o.lines},{rerender:false})}}}}
EXT.act.exPrintB=function(){
const sc=UI.ex.scope,B=UI.exb||{g:true,short:true};if(!itemsIn(sc).length)return toast('لا توجد مواعيد للطباعة','warn');
docAsk('print',boardTitle(),{orient:'landscape',...(ecfg().noteLines!=null?{lines:ecfg().noteLines}:{})},(o,notes)=>docPrint(boardTitle()+' — '+scopeName(sc),boardHTML(sc,B.g,B.short,'print'),o,{orient:'landscape',margin:'7mm',notes,size:scopeSecs2(sc)>26?'A3':'A4'}),exBoardExtra());};
EXT.act.exExportB=function(){
const sc=UI.ex.scope,B=UI.exb||{g:true,short:true};if(!itemsIn(sc).length)return toast('لا توجد مواعيد للتصدير','warn');
docAsk('export',boardTitle(),{fmt:'xlsx',orient:'landscape',...(ecfg().noteLines!=null?{lines:ecfg().noteLines}:{})},(o,notes)=>{
const f=(B.g?'جدول_المراقبة_':'جدول_الاختبارات_')+new Date().toISOString().slice(0,10);
if(o.fmt==='csv'){const R=[['التاريخ','اليوم','من','إلى','المستوى','الفرع','القسم','المادة','الحارس']];
itemsIn(sc).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start)).forEach(it=>{const l=C.Lm.get(it.levelId),sb=l.subjects.find(x=>x.id===it.subId);scopeSecs(l,sc).forEach(s=>R.push([it.date,DAYS[pdate(it.date).getDay()],hhmm(it.start),hhmm(it.end),l.name,s.branch||'',s.name,it.label||sb.name,it.guards&&it.guards[s.id]?tName(it.guards[s.id]):'']))});
download(f+'.csv',toCSV(R),'text/csv;charset=utf-8');return}
const wb=new XWB();boardSheet(wb,o,notes);download(f+'.xlsx',wb.build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},exBoardExtra())};
const exBoard0=exBoard;
exBoard=function(){const c=ecfg(),n=c.notes||'',L=c.noteLines!=null?c.noteLines:docPrefs().lines;
return exBoard0()+`<div class="card" style="margin-top:12px"><h3>📝 ملاحظات البرنامج <small style="font-weight:400;color:var(--muted)">(تُطبع وتُصدَّر أسفل الجدول)</small></h3>
<textarea class="in" id="exNotes" rows="3" style="width:100%" data-chg="exNotes" placeholder="مثال: الحضور قبل 15 دقيقة من انطلاق الاختبار — يُمنع إدخال الهواتف…">${esc(n)}</textarea>
<div class="toolbar" style="margin:8px 0 0"><label style="font-size:13px">أسطر فضاء الملاحظات الفارغة عند الطباعة <input class="in" type="number" min="0" max="14" style="width:80px" value="${L}" data-chg="exLines"></label></div></div>`};
Object.assign(EXT.chg,{
exNotes(e){mutate('ملاحظات البرنامج','',()=>{ecfg().notes=e.value},{rerender:false})},
exLines(e){const v=Math.max(0,Math.min(14,+e.value||0));mutate('ملاحظات البرنامج','أسطر',()=>{ecfg().noteLines=v},{rerender:false})},
docP(e){const k=e.dataset.k,p=docPrefs();let v=e.type==='checkbox'?e.checked:e.value;if(['logo','head','zebra','foot','sign'].includes(k))v=(v===true||v==='1');if(k==='lines')v=Math.max(0,Math.min(14,+v||0));p[k]=v;docSave(p);toast('حُفظ')},
viewerExp(e){mutate('صلاحية التصدير',e.checked?'مسموح للمشاهد':'ممنوع على المشاهد',()=>{DB.meta.viewerExport=e.checked})}
});
function docCard(){const p=docPrefs(),o=(id,l,opts,v)=>`<label>${l}<select class="in" data-chg="docP" data-k="${id}">${opts.map(([k,n])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${n}</option>`).join('')}</select></label>`;
return `<div class="card" style="margin-top:14px"><h3>🖨 تنسيق الملفات المصدَّرة والمطبوعة</h3><p class="sub">القيم الافتراضية لكل تصدير وطباعة (Excel، CSV، التقارير، برنامج الامتحانات). تُحفظ في هذا المتصفح لكل مستخدم.</p>
<div class="form">${o('fmt','صيغة التصدير',[['xlsx','Excel منسّق'],['csv','CSV']],p.fmt)}${o('logo','الشعار',[[1,'مع الشعار'],[0,'بدون شعار']],p.logo?1:0)}${o('head','الترويسة',[[1,'كاملة'],[0,'بدون']],p.head?1:0)}${o('theme','القالب اللوني',Object.keys(THEMES).map(k=>[k,THEMES[k].n]),p.theme)}${o('orient','اتجاه الورقة',[['auto','تلقائي'],['portrait','عمودي'],['landscape','أفقي']],p.orient)}${o('zebra','تظليل الصفوف',[[1,'نعم'],[0,'لا']],p.zebra?1:0)}${o('foot','تاريخ الإصدار',[[1,'يظهر'],[0,'يخفى']],p.foot?1:0)}${o('sign','خانة التوقيع',[[1,'تظهر'],[0,'تخفى']],p.sign?1:0)}${o('ask','نافذة الخيارات',[[1,'اسألني في كل مرة'],[0,'استعمل القيم دون سؤال']],p.ask?1:0)}
<label>أسطر فضاء الملاحظات<input class="in" type="number" min="0" max="14" value="${p.lines}" data-chg="docP" data-k="lines"></label></div>
${can('admin')?`<label style="display:flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" data-chg="viewerExp" ${DB.meta.viewerExport!==false?'checked':''}> السماح لحسابات «مشاهد» بالتصدير والطباعة</label>`:''}
<div class="toolbar" style="margin:10px 0 0"><button class="btn" data-act="tplOpen" data-k="teachers">⬇ قالب استيراد الأساتذة</button><button class="btn" data-act="tplOpen" data-k="admins">⬇ قالب استيراد الإداريين</button><button class="btn" data-act="tplOpen" data-k="env">⬇ قالب أسماء الأظرفة</button></div></div>`}
function tplSpec(kind){const br=ecfg().branches||[],st=statusNames();
if(kind==='env')return {name:'قالب أسماء الأظرفة',file:'قالب_أسماء_الأظرفة',cols:[{h:'الاسم *',w:34},{h:'السطر الثاني',w:36},{h:'الجنس',w:12,list:['ذكر','أنثى']}],
sample:[['(مثال) بن عمر أحمد بن علي','الرياضيات — الأولى متوسط','ذكر'],['(مثال) حواش خديجة بنت إبراهيم','القرآن الكريم','أنثى']],
help:['الاسم هو العمود الوحيد الإلزامي.','«السطر الثاني» يظهر تحت الاسم على الظرف (مادة، مستوى، منصب…).','«الجنس» يحدد صيغة «إلى الأستاذ الفاضل» أو «إلى الأستاذة الفاضلة»؛ إن تُرك فارغاً يُستنتج من الاسم («بنت» مؤنث).']};
const adm=kind==='admins';
return {name:adm?'قالب استيراد الإداريين':'قالب استيراد الأساتذة',file:adm?'قالب_استيراد_الإداريين':'قالب_استيراد_الأساتذة',
cols:[{h:'الاسم واللقب *',w:34},{h:'الجنس',w:10,list:['ذكر','أنثى']},{h:'الوضعية',w:20,list:st},{h:'التخصص',w:20},{h:'الرتبة',w:16},{h:'الهاتف',w:16,text:1},{h:'البريد',w:26},{h:'النصاب',w:10},{h:'الفرع',w:12,list:br},{h:'الحجم الساعي / الأيام',w:20},{h:'ملاحظات',w:26}],
sample:adm?[['(مثال) بن سالم يوسف بن محمد','ذكر','إداري','مراقب عام','','0550123456','','','القصر','',''],['(مثال) حمو أمينة بنت أحمد','أنثى','أستاذ وإداري','الإعلام الآلي','','0660123456','','','العطروش','','']]
:[['(مثال) بن عمر أحمد بن علي','ذكر',st[0]||'أستاذ دائم','الرياضيات','أستاذ','0550123456','','22','القصر','',''],['(مثال) حواش خديجة بنت إبراهيم','أنثى',st[1]||'متعاقد','القرآن الكريم','','0660123456','','','العطروش','يومين','']],
help:['الاسم واللقب هو العمود الوحيد الإلزامي.',adm?'إن تُركت «الوضعية» فارغة تُعيَّن «إداري» تلقائياً.':'«الوضعية» يُفضَّل اختيارها من القائمة؛ وضعية جديدة تُنشأ تلقائياً عند الاستيراد.','«الجنس»: ذكر أو أنثى؛ إن تُرك فارغاً يُستنتج من الاسم («بنت» مؤنث، «بن» مذكر).','«الهاتف»: بصيغة 05/06/07 + 8 أرقام؛ الصيغ غير الصالحة تُهمَل.','«النصاب»: رقم بين 1 و40 ساعة، ويُترك فارغاً لاعتماد نصاب الوضعية.','الأسماء الموجودة مسبقاً تُتجاهل (أو تُحدَّث إن فعّلت خيار التحديث في نافذة الاستيراد).','احذف أسطر «(مثال)» قبل الرفع، ولا تغيّر عناوين الأعمدة ولا تدمج الخلايا.']}}
function tplBuild(kind,o){
const S=tplSpec(kind),th=THEMES[o.theme]||THEMES.blue,wb=new XWB(),N=S.cols.length,sh=wb.addSheet('القالب',{tab:th.h});sh.widths=S.cols.map(c=>c.w);if(o.head&&o.logo&&logoInfo())sh.widths[0]=Math.max(sh.widths[0],14);
sh.orient='landscape';xBanner(wb,sh,N,S.name,'عبّئ الأسطر ابتداءً من أول سطر فارغ ثم ارفع الملف من «استيراد» · '+(DB.meta.year?'السنة الدراسية '+DB.meta.year:''),o,th);
const H=o.head?6:1,hs={b:1,c:th.t,bg:th.h,bd:o.theme==='mono'?'000000':'FFFFFF',al:'c',wrap:1};
S.cols.forEach((c,i)=>sh.set(H,i+1,c.h,{...hs,bg:/\*/.test(c.h)&&o.theme!=='mono'?'C0392B':th.h}));sh.h(H,28);
const ns=o.sample?S.sample.length:0,tot=ns+40;
for(let i=0;i<tot;i++){const smp=i<ns;S.cols.forEach((c,k)=>sh.set(H+1+i,k+1,smp?S.sample[i][k]:'',{bd:'BFBFBF',al:'r',wrap:1,i:smp,c:smp?'7F7F7F':'000000',nf:c.text?'@':null,bg:(o.zebra&&i%2)?th.l:null}))}
S.cols.forEach((c,k)=>{if(c.list&&c.list.length){const f='"'+c.list.join(',')+'"';if(f.length<250)sh.dv.push({ref:colL(k+1)+(H+1)+':'+colL(k+1)+(H+tot),f})}});
sh.freeze=H;sh.titles=String(H);
if(o.help){const h=wb.addSheet('تعليمات',{tab:'C0392B'});h.widths=[6,100];h.orient='portrait';
h.box(1,1,1,2,S.name+' — تعليمات',{b:1,sz:15,c:o.theme==='mono'?'000000':th.h,al:'c'});h.h(1,30);
S.help.forEach((t,i)=>{h.set(3+i,1,i+1,{b:1,c:th.t,bg:th.h,al:'c'});h.set(3+i,2,t,{wrap:1,bd:'D9D9D9',al:'r'});h.h(3+i,32)});
h.box(4+S.help.length,1,4+S.help.length,2,'منصة الإسنادات — '+(DB.meta.school||''),{sz:9,c:'7F7F7F',al:'c'})}
return wb.build()}
EXT.act.tplOpen=function(e){
const k=e.dataset.k,S=tplSpec(k),ext={html:`<label>أسطر مثال<select class="in" id="dd_smp"><option value="1">مع أسطر مثال (تُحذف قبل الرفع)</option><option value="0">قالب فارغ</option></select></label><label>ورقة التعليمات<select class="in" id="dd_help"><option value="1">مع ورقة تعليمات</option><option value="0">بدونها</option></select></label>`,
read:()=>({sample:$('#dd_smp').value==='1',help:$('#dd_help').value==='1'}),lines:0,force:true};
docAsk('tpl',S.name,{fmt:'xlsx',orient:'landscape'},(o)=>{
if(o.fmt==='csv'){download(S.file+'.csv',toCSV([S.cols.map(c=>c.h)].concat(o.sample?S.sample:[])),'text/csv;charset=utf-8');return}
download(S.file+'.xlsx',tplBuild(k,o),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},ext)};
mapRows=function(rows){
if(!rows.length)return [];
let hi=-1,map=null;
for(let i=0;i<Math.min(rows.length,12);i++){const m={};rows[i].forEach((x,j)=>{x=String(x||'').trim();for(const [k,re] of TI_COLS){if(re.test(x)&&!(k in m)){m[k]=j;break}}});
if('name' in m&&Object.keys(m).length>=2){hi=i;map=m;break}}
if(hi<0){const m1={};rows[0].forEach((x,j)=>{x=String(x||'').trim();for(const [k,re] of TI_COLS){if(re.test(x)&&!(k in m1)){m1[k]=j;break}}});if('name' in m1){hi=0;map=m1}else{hi=-1;map={name:0,status:1,specialty:2,phone:3}}}
return rows.slice(hi+1).map(r=>{const o={};Object.keys(map).forEach(k=>{o[k]=String(r[map[k]]==null?'':r[map[k]]).trim()});o.name=o.name.replace(/\s+/g,' ');return o}).filter(o=>o.name.length>=3&&!/^\(مثال\)/.test(o.name))};
parseNames=function(txt){const out=[],L=parseDelim(txt);let st=0;
for(let i=0;i<Math.min(L.length,12);i++){if(/^(الاسم|اسم|name)/i.test(String(L[i][0]||'').trim())&&L[i].length>1){st=i+1;break}if(/^(الاسم|اسم|name)/i.test(String(L[i][0]||'').trim())){st=i+1;break}}
L.slice(st).forEach(p=>{const n=String(p[0]||'').trim().replace(/\s+/g,' ');if(n.length<2||/^\(مثال\)/.test(n))return;out.push({name:n,line2:String(p[1]||'').trim(),g:genderOf(p[2],n)})});return out};
document.addEventListener('change',async e=>{if(e.target.id!=='envFile')return;const f=e.target.files[0];if(!f||!/\.xlsx?$/i.test(f.name))return;e.stopImmediatePropagation();
if(!can('exam'))return;if(f.size>5e6)return toast('الملف كبير','bad');
try{const a=(await xlsxRead(await f.arrayBuffer()))[0].rows,l=parseNames(a.map(r=>r.join('\t')).join('\n'));l.length?addExtras(l,f.name):toast('لم أجد أسماء في الملف','warn')}catch(err){toast((err&&err.message)||'تعذّرت القراءة — احفظه CSV','bad')}},true);
const QX_DEF=()=>({cfg:{title:'برنامج امتحان القرآن الكريم',size:2,keyword:'القرآن'},items:[]});
const qcfg=()=>DB.qx.cfg;
const qxIsQ=sb=>norm(sb.name).indexOf(norm(qcfg().keyword||'القرآن'))>=0;
function qxAssist(){const s=new Set([...C.st.values()].filter(x=>x.t.active!==false&&(x.t.assistQ||(x.status&&x.status.type==='مساعدة'))).map(x=>x.t.id));const A=((DB.qx.cfg||{}).week||{}).ass||{};Object.keys(A).forEach(t=>{if(C.T.has(t)&&C.T.get(t).active!==false&&Object.keys(A[t]).length)s.add(t)});return [...s]}
function qxOwn(l,sec){const o=[];l.subjects.filter(qxIsQ).forEach(sb=>{const t=sb.teachers[sec.id];
if(t&&t!=='NA'&&C.T.has(t)&&C.T.get(t).active!==false&&o.indexOf(t)<0)o.push(t)});return o}
function qxSecOf(it){const l=C.Lm.get(it.levelId);const s=l&&l.sections.find(x=>x.id===it.secId);return l&&s?{l,s}:null}
const qxUse=it=>{const u=[];if(it.subst)u.push(it.subst);(it.groups||[]).forEach(g=>{(g.ex||[]).forEach(x=>u.push(x));(g.help||[]).forEach(x=>u.push(x))});return u};
const qxOver=(a,b)=>a.date&&a.date===b.date&&tmin(a.start)<tmin(b.end)&&tmin(b.start)<tmin(a.end);
function qxLoad(){const m=new Map();DB.qx.items.forEach(it=>{
qxUse(it).forEach(t=>{const o=m.get(t)||{g:0,s:0,min:0};if(t===it.subst)o.s++;else o.g++;
o.min+=tmin(it.end)-tmin(it.start);m.set(t,o)})});return m}
function qxConf(){const out=new Map(),I=DB.qx.items;const add=(id,m)=>{if(!out.has(id))out.set(id,[]);out.get(id).push(m)};
I.forEach(a=>{const seen=new Map();(a.subst?[a.subst]:[]).forEach(t=>seen.set(t,'مستخلف'));
(a.groups||[]).forEach((g,i)=>(g.ex||[]).forEach(t=>{if(seen.has(t))add(a.id,tName(t)+' مكرَّر في الجلسة نفسها');seen.set(t,'فوج')}));
if(!qxSecOf(a))add(a.id,'القسم غير موجود');
if(!a.date)add(a.id,'بلا تاريخ');if(!a.subst)add(a.id,'بلا أستاذ مستخلف');
if(!(a.groups||[]).length||(a.groups||[]).some(g=>!(g.ex||[]).length))add(a.id,'لجنة ناقصة');
const rr=qxSecOf(a),D=qxDist();if(rr){qxUse(a).forEach(t=>{if(D.brRule!==false&&!qxBrOK(t,rr))add(a.id,'⚠ '+tName(t)+' من فرع آخر دون تفريغ في '+rr.s.branch)});
(a.groups||[]).forEach((g,gi)=>{const ms=[...(g.ex||[]),...(g.help||[])];if(D.femRule!==false&&ms.some(qxLady)&&ms.some(qxMale))add(a.id,'⚠ فوج '+(gi+1)+': أستاذ ذكر مع سيدة')});
if(qlOn())(a.groups||[]).forEach(g=>{const e=g.ex||[];if(e.length===1&&qlRole(e[0])!=='solo')add(a.id,'⚠ '+tName(e[0])+' لا يمتحن وحده (يحتاج زميلاً بمستواه أو أعلى)')})}
I.forEach(b=>{if(a.id<b.id&&qxOver(a,b)){const ub=new Set(qxUse(b));[...new Set(qxUse(a))].filter(t=>ub.has(t)).forEach(t=>{
const m=tName(t)+' في جلستين متزامنتين';add(a.id,m);add(b.id,m)})}})});return out}
function qxDist(){const c=qcfg();if(!c.dist)c.dist={};const d=c.dist,D={groupsMode:'auto',maxGroups:12,soloAlone:true,mergeAdj:true,helpers:true,helpN:1,subFallback:false,brRule:true,femRule:true,secGroups:{}};
Object.keys(D).forEach(k=>{if(d[k]===undefined)d[k]=D[k]});if(!d.v2){d.v2=1;if(d.maxGroups===4)d.maxGroups=12}return d}
function qxBrOK(t,r){const T=C.T.get(t);if(!T||!r.s.branch)return true;const B=tBrs(T);if(!B.length||B.indexOf(r.s.branch)>=0)return true;
return Object.values((wk().ass||{})[t]||{}).some(v=>v===r.s.branch)}
const qxOK=(t,r)=>{const D=qxDist(),T=C.T.get(t);if(!T)return false;if(D.brRule!==false&&!qxBrOK(t,r))return false;return true};
const qxLady=t=>!!(C.T.get(t)||{}).lady,qxMale=t=>(C.T.get(t)||{}).gender==='M';
const qxGOK=(g,t)=>qxDist().femRule===false||(qxLady(t)?!g.some(qxMale):qxMale(t)?!g.some(qxLady):true);
function qxMergeAdj(only){const by=new Map();DB.qx.items.forEach(i=>{if(only&&!only.has(i.id))return;const k=i.secId+'|'+i.date;if(!by.has(k))by.set(k,[]);by.get(k).push(i)});
const del=new Set();by.forEach(L=>{L.sort((a,b)=>a.start.localeCompare(b.start));let cur=L[0];for(let j=1;j<L.length;j++){const n=L[j];if(cur.end===n.start){cur.end=n.end;if(n.note&&n.note!==cur.note)cur.note=[cur.note,n.note].filter(Boolean).join(' / ');del.add(n.id)}else cur=n}});
if(del.size)DB.qx.items=DB.qx.items.filter(i=>!del.has(i.id));return del.size}
var QX_LAST=null;let GEN_ON=false;const GEN_RK=new Map();const rk=t=>{if(!GEN_ON)return 0;if(!GEN_RK.has(t))GEN_RK.set(t,Math.random());return GEN_RK.get(t)};
function qxGen(only){
if(qxDist().mergeAdj!==false)qxMergeAdj(only);
const D=qxDist(),items=DB.qx.items.filter(i=>!only||only.has(i.id)),size=Math.max(1,+qcfg().size||2),slots=new Map();
[...items].sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)).forEach(i=>{const last=[...slots.values()].pop(),mx=last&&Math.max(...last.map(x=>tmin(x.end)));if(last&&last[0].date===i.date&&tmin(i.start)<mx)last.push(i);else slots.set(slots.size+'|'+i.date,[i])});
const load=new Map();DB.qx.items.filter(i=>only&&!only.has(i.id)).forEach(i=>qxUse(i).forEach(t=>load.set(t,(load.get(t)||0)+1)));
items.forEach(i=>{i.subst='';i.groups=[];delete i.cf});const A=qxAssist(),Aset=new Set(A),on=qlOn();let short=0;
const qs=new Set();DB.levels.forEach(l=>l.sections.forEach(sc=>qxOwn(l,sc).forEach(t=>qs.add(t))));
[...slots.values()].forEach(S=>{
const others=DB.qx.items.filter(i=>S.indexOf(i)<0&&S.some(x=>qxOver(i,x))),busy=new Set(others.flatMap(qxUse));
const pool=[...new Set([...A,...(qcfg().useQ!==false?[...qs]:[])])].filter(t=>!busy.has(t)),used=new Map();
const ld=t=>load.get(t)||0,isU=(t,it)=>(used.get(t)||[]).some(([a,b])=>a<tmin(it.end)&&tmin(it.start)<b),take=(t,it)=>{if(!used.has(t))used.set(t,[]);used.get(t).push([tmin(it.start),tmin(it.end)]);load.set(t,ld(t)+1)};
const R=S.map(it=>({it,r:qxSecOf(it)})).filter(x=>x.r);if(GEN_ON)R.sort((a,b)=>rk('s'+a.it.id)-rk('s'+b.it.id));
const fits=(t,it,r,own)=>qxOK(t,r)&&(own.has(t)||!Aset.has(t)||qxAvail(t,it));
R.forEach(({it,r})=>{const own=new Set(qxOwn(r.l,r.s));
const c=pool.filter(t=>Aset.has(t)&&!isU(t,it)&&!own.has(t)&&fits(t,it,r,own)&&(!on||qlRole(t)!=='solo'||D.subFallback));
c.sort((a,b)=>(on?qlRank(b)-qlRank(a):0)||(ld(a)-ld(b))||(rk(a)-rk(b))||tName(a).localeCompare(tName(b),'ar'));
if(c[0]){it.subst=c[0];take(c[0],it)}});
const mk=(it,r)=>{const own=new Set(qxOwn(r.l,r.s)),cmp=(a,b)=>(on?((qlRole(a)!=='solo')-(qlRole(b)!=='solo')):0)||((!own.has(a))-(!own.has(b)))||(on?qlRank(a)-qlRank(b):0)||((!Aset.has(a))-(!Aset.has(b)))||(ld(a)-ld(b))||(rk(a)-rk(b))||tName(a).localeCompare(tName(b),'ar');
const c=pool.filter(t=>!isU(t,it)&&fits(t,it,r,own)&&(!on||qlRole(t)!=='sub')).sort(cmp);
for(let i=0;i<c.length;i++){const c1=c[i],role=on?qlRole(c1):'pair';let g=[c1];
if(on&&role==='solo'&&D.soloAlone!==false){}
else{const need=on?((role==='pair'||(role==='solo'&&D.soloAlone===false))?1:0):Math.max(size-1,1);
const rest=c.filter((x,j)=>j!==i&&qxGOK([c1],x)&&(role!=='pair'||qlRank(x)===qlRank(c1)||qlRole(x)==='solo')).sort((x,y)=>(qlRank(x)===qlRank(c1)?0:1)-(qlRank(y)===qlRank(c1)?0:1));
const pick=[];rest.forEach(x=>{if(pick.length<need&&qxGOK(g.concat(pick),x))pick.push(x)});if(pick.length<need)continue;g=g.concat(pick)}
g.forEach(t=>take(t,it));return {ex:g}}
return null};
const act=R.slice();let prog=true;
while(prog&&act.length){prog=false;act.slice().forEach(x=>{const g=mk(x.it,x.r);if(g){x.it.groups.push(g);prog=true}else act.splice(act.indexOf(x),1)})}
if(on&&D.helpers!==false){let pg=true;while(pg){pg=false;R.forEach(({it,r})=>{const own=new Set(qxOwn(r.l,r.s));it.groups.forEach(g=>{
const h=pool.filter(t=>!isU(t,it)&&qlRole(t)==='sub'&&fits(t,it,r,own)&&qxGOK([...g.ex,...(g.help||[])],t)).sort((a,b)=>(qlRank(a)-qlRank(b))||(ld(a)-ld(b))||(rk(a)-rk(b))||tName(a).localeCompare(tName(b),'ar'))[0];
if(h){(g.help=g.help||[]).push(h);take(h,it);pg=true}})})}}
R.forEach(({it})=>{if(!it.groups.length)short++})});
return short}
function qxRanges(it){const r=qxSecOf(it),n=Math.max(1,(it.groups||[]).length),st=r?+r.s.students||0:0;
const per=st?Math.ceil(st/n):0;return (it.groups||[]).map((g,i)=>{
if(!st||n===1)return st?st+' طالب':'';const a=i*per+1,b=Math.min(st,(i+1)*per);return a>b?'':'الطلبة '+a+'–'+b})}
function qxGroupsHTML(it,plain){const R=qxRanges(it);
return (it.groups||[]).map((g,i)=>{const nm=(g.ex||[]).map(tName).join(' + ')||'—',hp=(g.help||[]).map(tName).join('، ');
return plain?`فوج ${i+1}: ${nm}${hp?' + '+hp:''}${R[i]?' ('+R[i]+')':''}`:
`<div class="qg"><b>فوج ${i+1}</b> ${esc(nm)}${hp?` <span class="pill info">🤝 ${esc(hp)}</span>`:''}${R[i]?` <span class="sub">(${esc(R[i])})</span>`:''}</div>`}).join(plain?'\n':'')}
function qxSorted(){return DB.qx.items.slice().sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)||
(C.Lm.get(a.levelId)?.name||'').localeCompare(C.Lm.get(b.levelId)?.name||'','ar')||String(a.secId).localeCompare(String(b.secId)))}
function vQxList(){
const I=qxSorted(),nsel=Object.keys(UI.qx.sel||{}).filter(k=>UI.qx.sel[k]&&DB.qx.items.some(i=>i.id===k)).length,cf=qxConf(),ed=can('exam'),A=qxAssist(),L=qxLoad(),nb=[...cf.values()].reduce((a,x)=>a+x.length,0);
let last='',rows=I.map(it=>{const r=qxSecOf(it);if(!r)return '';const k=it.date+it.start;const first=k!==last;last=k;const f=cf.get(it.id);
const sl=UI.qx.sel||{};return `<tr class="${f?'qbad':''}">${ed?`<td class="noprint"><input type="checkbox" data-chg="qxRowSel" data-id="${it.id}" ${sl[it.id]?'checked':''}></td>`:''}<td>${esc(fdt(it.date))}</td><td>${hhmm(it.start)} – ${hhmm(it.end)}</td>
<td>${esc(r.l.name)}</td><td><b>${esc(r.s.name)}</b>${r.s.branch?`<div class="sub">${esc(r.s.branch)}</div>`:''}</td><td class="num">${r.s.students||'—'}</td>
<td>${it.subst?esc(tName(it.subst)):'<span class="pill bad">—</span>'}</td><td>${qxGroupsHTML(it)||'<span class="pill bad">لا لجنة</span>'}
${f?`<div class="pill bad" style="margin-top:4px;white-space:normal">⚠ ${esc([...new Set(f)].join('، '))}</div>`:''}</td>
<td class="noprint" style="white-space:nowrap">${ed?`<button class="btn sm" data-act="qxEdit" data-id="${it.id}" title="تعديل">✎</button> <button class="btn sm bad" data-act="qxDel" data-id="${it.id}" title="حذف">✕</button>`:''}</td></tr>`}).join('');
const tr=[...L.entries()].sort((a,b)=>(b[1].g+b[1].s)-(a[1].g+a[1].s)).map(([t,o])=>[tName(t),A.indexOf(t)>=0?'مساعدة':(C.st.get(t)?.t.status||'—'),o.g,o.s,r2(o.min/60)]);
return `<style>.qg{padding:2px 0}.qbad{background:rgba(220,60,60,.07)}</style>
<div class="toolbar"><button class="btn" data-act="qxGen">⚙ توزيع اللجان تلقائياً</button><button class="btn bad" data-act="qxClr">مسح التوزيع</button>${ed?`<button class="btn" data-act="qxSelAll">☑ تحديد الكل</button>${nsel?`<button class="btn bad" data-act="qxDelSel">🗑 حذف المحدد (${nsel})</button><button class="btn" data-act="qxClrSel">↺ مسح توزيع المحدد</button><button class="btn" data-act="qxSelNone">إلغاء التحديد</button>`:''}`:''}
<button class="btn" data-act="qxPrint">🖨 طباعة البرنامج</button><button class="btn" data-act="qxPrintT">🖨 برنامج كل أستاذة</button><button class="btn" data-act="qxExport">⬇ تصدير Excel</button>
<span class="pill info">${I.length} قسم · ${A.length} مساعدة</span>${nb?`<span class="pill bad">${nb} ملاحظة</span>`:''}</div>
<div class="card" style="display:flex;gap:14px;flex-wrap:wrap;align-items:center"><label>عدد أساتذة الفوج الواحد <input class="in" type="number" min="1" max="6" style="width:70px" data-chg="qxSize" value="${qcfg().size}"></label>
<label>العنوان <input class="in" style="min-width:260px" data-chg="qxTitle" value="${esc(qcfg().title)}"></label>
<label>كلمة مادة القرآن <input class="in" style="width:110px" data-chg="qxKey" value="${esc(qcfg().keyword)}"></label></div>
<div class="tbl">${I.length?`<table><thead><tr>${ed?`<th class="noprint"><input type="checkbox" title="تحديد الكل" data-chg="qxRowAll" ${I.length&&I.every(i=>(UI.qx.sel||{})[i.id])?'checked':''}></th>`:''}<th>التاريخ</th><th>الحصة</th><th>المستوى</th><th>القسم</th><th>الطلبة</th><th>الأستاذ المستخلف</th><th>لجان الامتحان (الأفواج)</th><th class="noprint"></th></tr></thead><tbody>${rows}</tbody></table>`:'<div class="card empty">لا جلسات بعد. اضغط «＋ جلسة امتحان»، اختر التاريخ والحصة والأقسام، ثم يوزَّع الأساتذة تلقائياً.</div>'}</div>
${tr.length?`<div class="card"><h3>حصيلة الأساتذة المشاركات</h3>${tbl(['الأستاذة','الصفة','عدد اللجان','استخلاف','المدة (سا)'],tr)}</div>`:''}
<p class="sub">القاعدة: لا أستاذة في جلستين متزامنتين. إن كان قسم واحد فقط في الحصة تُقسَّم كل المساعدات إلى أفواج (كل فوج أستاذان) يمتحنون القسم معاً، ويُقسَّم الطلبة بين الأفواج.</p>`}
function qxOpts(it,cur,kind){const r=qxSecOf(it),own=new Set(r?qxOwn(r.l,r.s):[]),A=new Set(qxAssist()),L=qxLoad(),
busy=new Set(DB.qx.items.filter(o=>o!==it&&qxOver(o,it)).flatMap(qxUse));
return [...C.T.values()].filter(t=>t.active!==false||t.id===cur).sort((a,b)=>((!own.has(a.id))-(!own.has(b.id)))||((!A.has(a.id))-(!A.has(b.id)))||a.name.localeCompare(b.name,'ar'))
.map(t=>`<option value="${t.id}" ${t.id===cur?'selected':''}>${esc(t.name)}${own.has(t.id)?' · أستاذة القسم':A.has(t.id)?' · مساعدة':''}${busy.has(t.id)?' · ⛔ مشغولة':''}${A.has(t.id)&&!qxAvail(t.id,it)?' · ⚠ خارج تفريغها':''}${qlTag(t.id,kind)}${r&&!qxOK(t.id,r)?' · ⚠ فرع آخر':''}${L.get(t.id)?' · '+(L.get(t.id).g+L.get(t.id).s):''}</option>`).join('')}
function qxEditDlg(it){
const r=qxSecOf(it);if(!r)return;const w={date:it.date,start:it.start,end:it.end,subst:it.subst||'',groups:JSON.parse(JSON.stringify(it.groups||[])),note:it.note||''};
const size=Math.max(1,+qcfg().size||2);
const draw=()=>{modal(`<h3>${esc(r.l.name)} — ${esc(r.s.name)}</h3>
<div class="row"><input class="in" type="date" id="qd" value="${esc(w.date)}"><input class="in" type="time" id="qs" value="${esc(w.start)}"><input class="in" type="time" id="qe" value="${esc(w.end)}"></div>
<label>الأستاذ المستخلف (من المساعدات)</label><select class="in" id="qsub"><option value="">— بلا —</option>${qxOpts(w,w.subst,'s')}</select>
${w.groups.map((g,i)=>{const n=Math.max(size,g.ex.length);return `<div class="card" style="padding:8px;margin:6px 0"><b>فوج ${i+1}</b> <button class="btn sm bad" data-q="rg" data-i="${i}">حذف الفوج</button>
${Array.from({length:n},(_,j)=>`<select class="in qx-ex" data-g="${i}" style="width:100%;margin-top:4px"><option value="">— ممتحِن —</option>${qxOpts(w,g.ex[j]||'','e')}</select>`).join('')}
<button class="btn sm" data-q="ae" data-i="${i}">＋ ممتحِن</button>
${(g.help||[]).map((h,j)=>`<select class="in qx-hp" data-g="${i}" style="width:100%;margin-top:4px"><option value="">— مساعد —</option>${qxOpts(w,h,'h')}</select>`).join('')}<button class="btn sm" data-q="ah" data-i="${i}">＋ مساعد للممتحنين</button></div>`}).join('')}
<button class="btn" data-q="ag">＋ فوج</button>
<input class="in" id="qn" placeholder="ملاحظة" value="${esc(w.note)}" style="width:100%;margin-top:6px">
<div class="row"><button class="btn" id="qNo">إلغاء</button><button class="btn pri" id="qOk">حفظ</button></div>`);
$('#qNo').onclick=closeModal;$('#qOk').onclick=()=>{sync();const g=w.groups.filter(x=>x.ex.length);closeModal();
mutate('تعديل جلسة قرآن',r.l.name+' '+r.s.name,()=>{it.date=w.date;it.start=w.start;it.end=w.end;it.subst=w.subst;it.groups=g;it.note=w.note})};
$('#modalBox').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{sync();const i=+b.dataset.i,k=b.dataset.q;
if(k==='ag')w.groups.push({ex:[]});if(k==='rg')w.groups.splice(i,1);if(k==='ae')w.groups[i].ex.push('');if(k==='ah'){w.groups[i].help=w.groups[i].help||[];w.groups[i].help.push('')}draw()})};
const sync=()=>{w.date=$('#qd').value;w.start=$('#qs').value;w.end=$('#qe').value;w.subst=$('#qsub').value;w.note=$('#qn').value;
const m=w.groups.map(()=>[]),h=w.groups.map(()=>[]);$('#modalBox').querySelectorAll('.qx-ex').forEach(s=>{if(s.value)m[+s.dataset.g].push(s.value)});$('#modalBox').querySelectorAll('.qx-hp').forEach(s=>{if(s.value)h[+s.dataset.g].push(s.value)});w.groups.forEach((g,i)=>{g.ex=m[i];if(h[i].length)g.help=h[i];else delete g.help})};
draw()}
function qxAddDlg(){
const last=DB.qx.items[DB.qx.items.length-1],sl=ecfg().slots[0]||{start:'08:00',end:'09:00'};
const lv=DB.levels.filter(l=>l.sections.length).map(l=>`<div class="card" style="padding:8px;margin:6px 0"><b>${esc(l.name)}</b> <button class="btn sm" data-q="all" data-l="${l.id}">الكل</button>
<div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:4px">${l.sections.map(s=>`<label><input type="checkbox" class="qx-s" data-l="${l.id}" data-s="${s.id}"> ${esc(s.name)}${s.branch?' <span class="sub">('+esc(s.branch)+')</span>':''}${l.subjects.some(qxIsQ)&&qxOwn(l,s).length?' ⭐':''}</label>`).join('')}</div></div>`).join('');
modal(`<h3>جلسة امتحان القرآن</h3><p class="sub">⭐ = قسم له أستاذة قرآن مسنَدة. اختر الأقسام التي تمتحن في الحصة نفسها.</p>
<div class="row"><input class="in" type="date" id="qd" value="${last?esc(last.date):''}"><input class="in" type="time" id="qs" value="${esc(last?last.start:sl.start)}"><input class="in" type="time" id="qe" value="${esc(last?last.end:sl.end)}"></div>
<div style="max-height:46vh;overflow:auto">${lv}</div>
<label><input type="checkbox" id="qauto" checked> توزيع الأساتذة والأفواج تلقائياً</label>
<div class="row"><button class="btn" id="qNo">إلغاء</button><button class="btn pri" id="qOk">إضافة</button></div>`);
$('#modalBox').querySelectorAll('[data-q=all]').forEach(b=>b.onclick=()=>{const cs=[...$('#modalBox').querySelectorAll('.qx-s')].filter(c=>c.dataset.l===b.dataset.l);
const on=cs.some(c=>!c.checked);cs.forEach(c=>c.checked=on)});
$('#qNo').onclick=closeModal;$('#qOk').onclick=()=>{const d=$('#qd').value,s=$('#qs').value,e=$('#qe').value,auto=$('#qauto').checked;
const pick=[...$('#modalBox').querySelectorAll('.qx-s')].filter(c=>c.checked).map(c=>({l:c.dataset.l,s:c.dataset.s}));
if(!d||!s||!e||tmin(e)<=tmin(s))return toast('أدخل التاريخ وتوقيتاً صحيحاً','warn');if(!pick.length)return toast('اختر قسماً واحداً على الأقل','warn');
closeModal();mutate('إضافة جلسة قرآن',pick.length+' قسم — '+d,()=>{const ids=new Set();
pick.forEach(p=>{if(DB.qx.items.some(i=>i.secId===p.s&&i.date===d&&i.start===s))return;const it={id:uid('Q'),levelId:p.l,secId:p.s,date:d,start:s,end:e,subst:'',groups:[],note:''};DB.qx.items.push(it);ids.add(it.id)});
if(auto&&ids.size)qxGen(ids)})}}
function qxRowsFlat(){const R=[['التاريخ','اليوم','من','إلى','المستوى','الفرع','القسم','عدد الطلبة','الأستاذ المستخلف','الفوج','الطلبة','الممتحن 1','الممتحن 2','الممتحن 3']];
qxSorted().forEach(it=>{const r=qxSecOf(it);if(!r)return;const rg=qxRanges(it),base=[it.date,it.date?DAYS[pdate(it.date).getDay()]:'',hhmm(it.start),hhmm(it.end),r.l.name,r.s.branch||'',r.s.name,r.s.students||'',it.subst?tName(it.subst):''];
if(!(it.groups||[]).length)R.push([...base,'','','','','']);
(it.groups||[]).forEach((g,i)=>R.push([...base,'فوج '+(i+1),rg[i]||'',...[0,1,2].map(j=>g.ex[j]?tName(g.ex[j]):'')]))});return R}
function qxTable(I){return `<table><thead><tr><th>التاريخ</th><th>الحصة</th><th>المستوى</th><th>القسم</th><th>الطلبة</th><th>الأستاذ المستخلف</th><th>لجان الامتحان</th></tr></thead><tbody>${I.map(it=>{const r=qxSecOf(it);if(!r)return '';
return `<tr><td>${esc(fdt(it.date))}</td><td>${hhmm(it.start)} – ${hhmm(it.end)}</td><td>${esc(r.l.name)}</td><td>${esc(r.s.name)}${r.s.branch?' ('+esc(r.s.branch)+')':''}</td><td>${r.s.students||''}</td><td>${it.subst?esc(tName(it.subst)):''}</td><td style="white-space:pre-line">${esc(qxGroupsHTML(it,true))}</td></tr>`}).join('')}</tbody></table>`}
Object.assign(EXT.act,{
qxAdd(){qxAddDlg()},
qxEdit(e){const it=DB.qx.items.find(i=>i.id===e.dataset.id);if(it)qxEditDlg(it)},
async qxDel(e){const it=DB.qx.items.find(i=>i.id===e.dataset.id);if(!it)return;if(await confirmDlg('حذف هذه الجلسة؟','حذف'))mutate('حذف جلسة قرآن','',()=>{DB.qx.items=DB.qx.items.filter(i=>i!==it)})},
qxGen(){if(!DB.qx.items.length)return toast('أضف جلسات أولاً','warn');if(!qxAssist().length)return toast('لا مساعدات مسجَّلات: عيّن وضعية «مساعدة» لبعض الأساتذة','warn');
let s=0;mutate('توزيع لجان القرآن','',()=>{s=qxGen()});toast((s?`تم التوزيع — ${s} لجنة ناقصة لقلة المساعدات`:'تم توزيع اللجان')+(QX_LAST?` · أفضل نتيجة من ${QX_LAST.n} محاولة — اضغط مجدداً لتوزيع مختلف`:''),s?'warn':'ok')},
async qxClr(){if(await confirmDlg('مسح الأستاذ المستخلف واللجان من كل الجلسات؟','مسح'))mutate('مسح توزيع القرآن','',()=>{DB.qx.items.forEach(i=>{i.subst='';i.groups=[]})})},
qxPrint(){const I=qxSorted();if(!I.length)return toast('لا جلسات للطباعة','warn');printHTML(qcfg().title,qxTable(I))},
qxPrintT(){const I=qxSorted(),by=new Map();I.forEach(it=>{const ex=new Set(qxUse(it));ex.forEach(t=>{if(!by.has(t))by.set(t,[]);by.get(t).push(it)})});
if(!by.size)return toast('لا توزيع للطباعة','warn');
printHTML('برنامج الأساتذة — '+qcfg().title,[...by.entries()].sort((a,b)=>tName(a[0]).localeCompare(tName(b[0]),'ar')).map(([t,its])=>`<h2>${esc(tName(t))}</h2><table><thead><tr><th>التاريخ</th><th>الحصة</th><th>القسم</th><th>المهمة</th></tr></thead><tbody>${its.map(it=>{const r=qxSecOf(it);const gi=(it.groups||[]).findIndex(g=>g.ex.indexOf(t)>=0);
return `<tr><td>${esc(fdt(it.date))}</td><td>${hhmm(it.start)} – ${hhmm(it.end)}</td><td>${esc(r?r.l.name+' — '+r.s.name:'')}</td><td>${it.subst===t?'استخلاف القسم':'ممتحِنة — فوج '+(gi+1)}</td></tr>`}).join('')}</tbody></table>`).join('<div class="pb"></div>'))},
qxExport(){if(!DB.qx.items.length)return toast('لا جلسات للتصدير','warn');exportRows(qxRowsFlat(),'امتحان_القرآن','xls')}});
Object.assign(EXT.chg,{
qxSize(e){const v=Math.min(6,Math.max(1,parseInt(e.value)||2));mutate('حجم فوج القرآن',String(v),()=>{DB.qx.cfg.size=v})},
qxTitle(e){mutate('عنوان امتحان القرآن','',()=>{DB.qx.cfg.title=e.value.trim()||QX_DEF().cfg.title})},
qxKey(e){mutate('كلمة مادة القرآن','',()=>{DB.qx.cfg.keyword=e.value.trim()||'القرآن'})}});
UI.qx={tab:'week',br:''};
function qxBranches(){const b=ecfg().branches||[];return b}
function qxModel(br){
const I=qxSorted().filter(it=>{const r=qxSecOf(it);return r&&(!br||r.s.branch===br)});
const slotKeys=[...new Set(I.map(i=>i.start+'|'+i.end))].sort();
const days=[...new Set(I.map(i=>i.date))].sort();
const D=days.map(d=>{const cols=slotKeys.map(k=>{
const rows=[];I.filter(i=>i.date===d&&i.start+'|'+i.end===k).forEach(it=>{const r=qxSecOf(it),ng=(it.groups||[]).length;
if(it.subst){const t=C.T.get(it.subst);rows.push({t:it.subst,lab:(t&&t.gender==='M')?'أستاذ القسم':'أستاذة القسم',rs:1,k:'s',id:it.id,ck:'s',lk:'sl'})}
(it.groups||[]).forEach((g,gi)=>{const ex=(g.ex&&g.ex.length)?g.ex:[''];
const hp=g.help||[],rs=ex.length+hp.length;
ex.forEach((t,j)=>rows.push({t,lab:j===0?r.l.name+' '+r.s.name+(ng>1?' ف'+(gi+1):''):null,rs,k:'g',id:it.id,ck:'g'+gi+'.'+j,lk:'l'+gi}));
hp.forEach((t,j)=>rows.push({t,lab:null,rs:0,k:'h',id:it.id,ck:'h'+gi+'.'+j,lk:'l'+gi,help:1}))})});
return rows});
return {d,cols,n:Math.max(1,...cols.map(c=>c.length))}});
return {slotKeys,D,I}}
function qxSub(br){const M=qxModel(br);if(!M.D.length)return '';
return 'من '+fdt(M.D[0].d)+' إلى '+fdt(M.D[M.D.length-1].d)+(DB.meta.year?' · السنة الدراسية '+DB.meta.year:'')}
function qxTitleFull(br){return qcfg().title+(br?' — فرع '+br:'')}
function qxBoardHTML(br,mode){
const M=qxModel(br);if(!M.D.length)return '<div class="card empty">لا توجد جلسات في هذا الفرع بعد.</div>';
const ed=can('exam')&&mode!=='print',cl=ed?' cl':'',IM=new Map(DB.qx.items.map(i=>[i.id,i]));
let h=`<table class="bd" style="${bdVars()}"><thead><tr><th>اليوم</th>${M.slotKeys.map(k=>{const [s,e]=k.split('|');return `<th>الأستاذ(ة)</th><th class="tm">${hhmm(s)} - ${hhmm(e)}</th>`}).join('')}</tr></thead><tbody>`;
M.D.forEach(g=>{for(let r=0;r<g.n;r++){h+='<tr>';
if(r===0)h+=`<td class="dy" rowspan="${g.n}">${esc(fdt(g.d).replace(/\/\d{4}$/,''))}</td>`;
g.cols.forEach(rows=>{const c=rows[r];if(!c){h+='<td></td><td></td>';return}
const it=IM.get(c.id),fa=((it&&it.cf)||{})[c.ck]||{},fl=((it&&it.cf)||{})[c.lk]||{};
const act=k=>ed?`data-act="qxCell" data-id="${c.id}" data-ck="${k}" data-kind="${k===c.ck?'n':'l'}"`:'';
h+=`<td class="gd ${c.t||fa.text?'':'no'}${cl}" ${act(c.ck)} style="${fmtCss(fa)}">${fa.text?esc(fa.text):c.t?esc(bdIc(c.k==='s'?'icSu':'icGd',tName(c.t))):''}</td>`;
if(c.lab!==null)h+=`<td class="sb ${c.k==='s'?'lo':''}${cl}" rowspan="${c.rs}" ${act(c.lk)} style="${fmtCss(fl)}">${esc(fl.text||bdIc('icSb',c.lab))}</td>`});
h+='</tr>'}});
return h+'</tbody></table>'}
function qxBrList(){const used=new Set(qxSorted().map(i=>{const r=qxSecOf(i);return r?(r.s.branch||''):''}));
if(UI.qx.br)return [UI.qx.br];const a=qxBranches().filter(b=>used.has(b));if(used.has(''))a.push('');return a.length?a:['']}
function qxBoardSheet(wb,o,notes,br){
const M=qxModel(br),b=bdc(),IM=new Map(DB.qx.items.map(i=>[i.id,i])),th=THEMES[o.theme]||THEMES.blue,N=1+2*Math.max(1,M.slotKeys.length);
const sh=wb.addSheet(br||'القرآن',{tab:th.h});sh.orient='landscape';
sh.widths=[9].concat(...M.slotKeys.map(()=>[26,22]));if(o.head&&o.logo&&logoInfo())sh.widths[0]=11;
xBanner(wb,sh,N,qxTitleFull(br),qxSub(br),o,th);
const fnt=['Tahoma','Arial','Times New Roman','Traditional Arabic','Simplified Arabic'].includes(b.font)?b.font:'Arial',fsz=Math.max(7,Math.min(14,+b.fs||9.5)),bd=hx(b.bc);
const hs={b:1,c:hx(b.hdrc),bg:hx(b.hdr),bd,al:'c',wrap:1,font:fnt,sz:fsz+1};
let r=o.head?6:1;sh.set(r,1,'اليوم',hs);
M.slotKeys.forEach((k,i)=>{const [s,e]=k.split('|');sh.set(r,2+2*i,'الأستاذ(ة)',hs);sh.set(r,3+2*i,hhmm(s)+' - '+hhmm(e),{...hs,bg:hx(b.time)})});
sh.h(r,24);sh.freeze=r;sh.titles=r+':'+r;r++;
M.D.forEach(g=>{const r0=r;
for(let i=0;i<g.n;i++){
g.cols.forEach((rows,si)=>{const c=rows[i],c1=2+2*si;
if(!c){sh.set(r,c1,'',{bd,font:fnt,sz:fsz});sh.set(r,c1+1,'',{bd,font:fnt,sz:fsz});return}
const it=IM.get(c.id),fa=((it&&it.cf)||{})[c.ck]||{},fl=((it&&it.cf)||{})[c.lk]||{};
sh.set(r,c1,fa.text||(c.t?bdIc(c.k==='s'?'icSu':'icGd',tName(c.t)):''),{bg:hx(fa.bg||(c.t||fa.text?b.gd:b.no)),c:hx(fa.color||'#111111'),b:fa.bold?1:0,bd,al:bdAl(fa),wrap:1,font:fnt,sz:+fa.size||fsz});
if(c.lab!==null)sh.box(r,c1+1,r+c.rs-1,c1+1,fl.text||bdIc('icSb',c.lab),{bg:hx(fl.bg||(c.k==='s'?b.sblo:b.sb)),c:hx(fl.color||'#111111'),b:fl.bold===false?0:1,bd,al:bdAl(fl),wrap:1,font:fnt,sz:+fl.size||fsz})});
sh.h(r,22);r++}
sh.box(r0,1,r-1,1,fdt(g.d).replace(/\/\d{4}$/,''),{bg:hx(b.day),bd,al:'c',b:1,rot:90,wrap:1,font:fnt,sz:fsz})});
xFooter(sh,r,N,o,notes);return sh}
function qxBoardExtra(){const c=qcfg();return {lines:c.noteLines!=null?c.noteLines:undefined,notes:c.notes||'',onNotes:(t,o)=>{
if((c.notes||'')!==t||(c.noteLines!==o.lines))mutate('ملاحظات برنامج القرآن','',()=>{qcfg().notes=t;qcfg().noteLines=o.lines},{rerender:false})}}}
function vQx(){
const X=UI.qx;if(X.tab==='week'||!X.tab)X.tab='board';const tabs=[['ladder','السلم وإعدادات التوزيع'],['board','الجدول'],['list','الجلسات والتعديل']],brs=qxBranches();
const body=X.tab==='week'?qxWeekView():X.tab==='ladder'?qlView():X.tab==='list'?vQxList():`${bdPanel()}<div class="toolbar"><button class="btn pri" data-act="qxAdd">＋ جلسة امتحان</button><button class="btn" data-act="qxGen">⚙ توزيع تلقائي</button>
<button class="btn" data-act="qxPrintB">🖨 طباعة الجدول</button><button class="btn" data-act="qxExportB">⬇ تصدير Excel</button><button class="btn" data-act="qxPrintT">🖨 برنامج كل أستاذة</button><button class="btn" data-act="qxFmtClear">↺ مسح تنسيق الخانات</button></div>
${qxBrList().map(b=>`${qxBrList().length>1?`<h3 style="margin:14px 0 6px">${esc(b||'بلا فرع')}</h3>`:''}<div class="tbl" style="overflow:auto">${qxBoardHTML(b)}</div>`).join('')}
<p class="sub" style="margin-top:8px">صف «أستاذة القسم» = الأستاذة المستخلفة، ثم أزواج الممتحنات بخانة القسم المدموجة (ف1، ف2… عند تعدد الأفواج). اضغط أي خانة لتغيير الأستاذ(ة) أو نصّها أو لونها أو محاذاتها أو إضافة رمز. التنسيق مشترك مع جدول اختبار الدروس.</p>`;
return `<div class="pagehead"><div><h1>امتحان القرآن الكريم</h1><p class="sub" style="margin:0">يُجرى في الحصص الرسمية للقسم: أستاذ مستخلف من المساعدات، ولجان ممتحِنة من أستاذ القرآن للقسم والمساعدات.</p></div>
<div class="acts"><label style="font-size:13px;color:var(--text-2)">الفرع: <select class="in" data-chg="qxBr"><option value="">كل الفروع</option>${brs.map(b=>`<option ${X.br===b?'selected':''}>${esc(b)}</option>`).join('')}</select></label></div></div>
<div class="tabs">${tabs.map(([k,n])=>`<button class="${k===X.tab?'on':''}" data-act="qxTab" data-id="${k}">${n}</button>`).join('')}</div>${body}`}
Object.assign(EXT.act,{
qxSelAll(){const S=UI.qx.sel=UI.qx.sel||{};DB.qx.items.forEach(i=>{S[i.id]=true});render()},
qxSelNone(){UI.qx.sel={};render()},
async qxDelSel(){const ids=new Set(Object.keys(UI.qx.sel||{}).filter(k=>UI.qx.sel[k]));if(!ids.size)return;if(!(await confirmDlg('حذف '+ids.size+' جلسة محدّدة نهائياً؟','حذف')))return;UI.qx.sel={};mutate('حذف جلسات القرآن',ids.size+' جلسة',()=>{DB.qx.items=DB.qx.items.filter(i=>!ids.has(i.id))})},
async qxClrSel(){const ids=new Set(Object.keys(UI.qx.sel||{}).filter(k=>UI.qx.sel[k]));if(!ids.size)return;mutate('مسح توزيع جلسات محدّدة',ids.size+' جلسة',()=>{DB.qx.items.forEach(i=>{if(ids.has(i.id)){i.subst='';i.groups=[];delete i.cf}})})},
qxCell(e){const it=DB.qx.items.find(i=>i.id===e.dataset.id);if(!it)return;const r=qxSecOf(it);if(!r)return;const ck=e.dataset.ck,isN=e.dataset.kind==='n',f={...((it.cf||{})[ck]||{})};
const m=ck.match(/^g(\d+)\.(\d+)$/),mh=ck.match(/^h(\d+)\.(\d+)$/);let cur='';if(isN)cur=ck==='s'?(it.subst||''):m?((it.groups[+m[1]]||{ex:[]}).ex[+m[2]]||''):mh?((it.groups[+mh[1]]||{help:[]}).help||[])[+mh[2]]||'':'';
modal(`<h3>${esc(r.l.name)} — ${esc(r.s.name)}</h3><p class="sub">${esc(fdt(it.date))} · ${hhmm(it.start)}–${hhmm(it.end)}</p>
${isN?`<label>الأستاذ(ة)<select class="in" id="qcT" style="width:100%"><option value="">— بلا —</option>${qxOpts(it,cur,ck==='s'?'s':'e')}</select></label>`:''}
${fmtInputs(f,{val:f.text||'',ph:isN?'اتركه فارغاً ليظهر اسم الأستاذ(ة)':'اتركه فارغاً ليظهر اسم القسم'})}
<div class="row"><button class="btn" id="qcNo">إلغاء</button><button class="btn" id="qcAll">تعديل الجلسة كاملة</button><button class="btn pri" id="qcOk">حفظ</button></div>`);bindColors();
$('#qcNo').onclick=closeModal;$('#qcAll').onclick=()=>{closeModal();qxEditDlg(it)};
$('#qcOk').onclick=()=>{const v=isN?$('#qcT').value:null,ff=readFmt(),tx=$('#cf_text').value.trim(),o={...ff};if(tx)o.text=tx;closeModal();
mutate('تعديل خانة امتحان القرآن',r.l.name+' '+r.s.name,()=>{
if(isN){if(ck==='s')it.subst=v;else if(m){const g=it.groups[+m[1]];if(g){g.ex=g.ex||[];g.ex[+m[2]]=v}}else if(mh){const g=it.groups[+mh[1]];if(g){g.help=g.help||[];g.help[+mh[2]]=v;g.help=g.help.filter(Boolean)}}}
it.cf=it.cf||{};if(Object.keys(o).length)it.cf[ck]=o;else delete it.cf[ck];if(!Object.keys(it.cf).length)delete it.cf})}},
async qxFmtClear(){if(!(await confirmDlg('مسح تنسيق ونصوص كل خانات جدول القرآن؟','مسح')))return;mutate('تنسيق جدول القرآن','مسح الخانات',()=>{DB.qx.items.forEach(i=>{delete i.cf})})},
qxTab(e){UI.qx.tab=e.dataset.id;render()},
qxPrintB(){const L=qxBrList();if(!qxSorted().length)return toast('لا جلسات للطباعة','warn');const t=qcfg().title;
docAsk('print',t,{orient:'landscape',...(qcfg().noteLines!=null?{lines:qcfg().noteLines}:{})},(o,notes)=>
docPrint(t,L.map(b=>(L.length>1?`<h2>${esc(b||'بلا فرع')}</h2>`:'')+qxBoardHTML(b,'print')).join('<div class="pb"></div>'),o,{orient:'landscape',margin:'7mm',notes,size:'A4'}),qxBoardExtra())},
qxExportB(){const L=qxBrList();if(!qxSorted().length)return toast('لا جلسات للتصدير','warn');
docAsk('export',qcfg().title,{fmt:'xlsx',orient:'landscape',...(qcfg().noteLines!=null?{lines:qcfg().noteLines}:{})},(o,notes)=>{
const f='امتحان_القرآن_'+new Date().toISOString().slice(0,10);
if(o.fmt==='csv'){download(f+'.csv',toCSV(qxRowsFlat()),'text/csv;charset=utf-8');return}
const wb=new XWB();L.forEach(b=>qxBoardSheet(wb,o,notes,b));download(f+'.xlsx',wb.build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},qxBoardExtra())}});
Object.assign(EXT.chg,{qxBr(e){UI.qx.br=e.value;render()},
qxRowSel(e){const S=UI.qx.sel=UI.qx.sel||{};S[e.dataset.id]=e.checked;render()},
qxRowAll(e){const S=UI.qx.sel=UI.qx.sel||{};DB.qx.items.forEach(i=>{S[i.id]=e.checked});render()}});
const QX_DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
const QX_SLOTS=[['08:00','08:50'],['08:50','09:40'],['09:55','10:45'],['10:45','11:35'],['11:50','12:40'],['12:40','13:30']];
const qslots=()=>{const c=qcfg();if(!Array.isArray(c.slots)||!c.slots.length)c.slots=QX_SLOTS.map(([s,e])=>({s,e}));return c.slots};
const wk=()=>{const c=qcfg();c.week=c.week||{};c.week.secs=c.week.secs||{};c.week.ass=c.week.ass||{};return c.week};
const dayIdx=ds=>(pdate(ds).getDay()+1)%7;
const isoD=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const wkHas=(k,id,d,s)=>!!(wk()[k][id]&&wk()[k][id][d+'|'+s]);
const wkAny=k=>Object.values(wk()[k]).some(o=>Object.keys(o).length);
function qxAvail(t,it){if(!wkAny('ass'))return true;if(!it.date)return true;const d=dayIdx(it.date);let hit=false;
for(const sl of qslots()){if(tmin(sl.s)<tmin(it.end)&&tmin(it.start)<tmin(sl.e)){hit=true;const v=(wk().ass[t]||{})[d+'|'+sl.s];if(!v)return false;if(typeof v==='string'){const r=qxSecOf(it);if(r&&r.s.branch&&r.s.branch!==v)return false}}}return true}
function wkSummary(k,id){const o=wk()[k][id]||{},sl=qslots();return QX_DAYS.map((n,d)=>{const ix=sl.map((s,i)=>o[d+'|'+s.s]?i+1:0).filter(Boolean);return ix.length?n+': '+ix.join('،'):''}).filter(Boolean).join(' · ')}
function wkGrid(k,id){const sl=qslots(),o=wk()[k][id]||{};
return `<table class="wkt"><thead><tr><th></th>${sl.map((s,i)=>`<th>${i+1}<div class="sub">${hhmm(s.s)}<br>${hhmm(s.e)}</div></th>`).join('')}</tr></thead><tbody>${QX_DAYS.map((n,d)=>
`<tr><th ${can('exam')?`data-act="qxTogDay" data-k="${k}" data-id="${esc(id)}" data-d="${d}" style="cursor:pointer"`:''}>${n}</th>${sl.map(s=>`<td><button class="wkb ${o[d+'|'+s.s]?'on':''}" ${can('exam')?`data-act="qxTog" data-k="${k}" data-id="${esc(id)}" data-c="${d}|${s.s}"`:''}>${o[d+'|'+s.s]?(typeof o[d+'|'+s.s]==='string'?esc(String(o[d+'|'+s.s]).replace(/^ال/,'')[0]):'✓'):''}</button></td>`).join('')}</tr>`).join('')}</tbody></table>`}
function qxWeekView(){
const X=UI.qx;X.sel=X.sel||{};X.wk=X.wk||'secs';const k=X.wk,A=qxAssist(),sl=qslots();
const opts=k==='secs'?DB.levels.flatMap(l=>l.sections.map(s=>[s.id,l.name+' '+s.name+(s.branch?' ('+s.branch+')':'')])):A.map(t=>[t,tName(t)]);
const sel=opts.some(o=>o[0]===X.sel[k])?X.sel[k]:(opts[0]&&opts[0][0]);
const cnt=id=>Object.keys(wk()[k][id]||{}).length;
const nSecs=DB.levels.reduce((a,l)=>a+l.sections.filter(s=>Object.keys(wk().secs[s.id]||{}).length).length,0),nAss=A.filter(t=>Object.keys(wk().ass[t]||{}).length).length;
return `<style>.wkt{border-collapse:collapse;width:100%;max-width:640px}.wkt th,.wkt td{border:1px solid var(--line);padding:3px;text-align:center;font-size:12px}.wkb{width:100%;min-width:34px;height:30px;border:0;border-radius:6px;background:var(--surface-2);cursor:pointer;font-weight:800}.wkb.on{background:#a9d08e;color:#111}.seg button{padding:6px 14px;border:1px solid var(--line);background:var(--surface);cursor:pointer}.seg button.on{background:var(--brand,#1F4E8C);color:#fff}</style>
<div class="card" style="background:var(--surface-2)"><b>كيف يعمل؟</b>
<ol style="margin:6px 18px;line-height:1.9"><li>حدّد <b>حصص القرآن لكل قسم</b> و<b>أوقات تفريغ كل مساعدة</b> — بالنقر في الجدول أدناه، أو أسرع: بقالب Excel.</li><li>اضغط <b>«توليد جلسات أسبوع»</b>: تُنشأ الجلسات ويُوزَّع الأساتذة تلقائياً (أستاذة القسم ممتحِنة، والمساعدات المتاحة مستخلفات وممتحِنات).</li><li>افتح تبويب <b>«الجدول»</b> للمراجعة والطباعة.</li></ol>
<div class="toolbar"><button class="btn pri" data-act="ttImp">📥 استيراد من ملفي Summary (الأقسام والأساتذة)</button><button class="btn" data-act="qxImpWeek">📄 قالب Excel</button><button class="btn" data-act="qxPeriod">📅 فترة الاختبار: ${esc(qxPerTxt())}</button><button class="btn pri" data-act="qxWeekGen">⚡ توليد جلسات الاختبار</button></div></div>
<div class="seg" style="margin:10px 0"><button class="${k==='secs'?'on':''}" data-act="qxWk" data-id="secs">🏫 حصص القرآن للأقسام (${nSecs})</button><button class="${k==='ass'?'on':''}" data-act="qxWk" data-id="ass">🧑‍🏫 تفريغ المساعدات (${nAss})</button></div>
<div class="card">${opts.length?`<select class="in" data-chg="qxSel" data-k="${k}" style="width:100%;max-width:640px;margin-bottom:8px">${opts.map(o=>`<option value="${esc(o[0])}" ${o[0]===sel?'selected':''}>${esc(o[1])}${cnt(o[0])?' — '+cnt(o[0])+' حصة':''}</option>`).join('')}</select>${wkGrid(k,sel)}
<p class="sub">${k==='secs'?'فعّل الحصص التي يدرس فيها هذا القسم القرآن.':'فعّل الحصص التي تكون فيها هذه المساعدة متاحة.'} (اضغط اسم اليوم لتفعيل اليوم كله). ${!wkAny('ass')&&k==='ass'?'إن لم تُدخل تفريغاً، تُعتبر كل المساعدات متاحات دائماً.':''}</p>`:'<p class="sub">لا توجد عناصر.</p>'}</div>
<details class="card"><summary style="cursor:pointer"><b>⚙ إعدادات متقدمة</b> <span class="sub">(توقيتات الحصص، مسح)</span></summary>
<p class="sub">توقيتات الحصص — سطر لكل حصة بالشكل 08:00-08:50</p>
<textarea class="in" rows="${sl.length+1}" style="width:100%;max-width:260px;direction:ltr;display:block" data-chg="qxSlots">${sl.map(s=>s.s+'-'+s.e).join('\n')}</textarea>
<label style="display:block;margin:8px 0"><input type="checkbox" data-chg="qxUseQ" ${qcfg().useQ!==false?'checked':''}> إذا نقصت المساعدات، استعمل أساتذة القرآن الآخرين كممتحنين احتياطيين</label>
<button class="btn bad" data-act="qxWeekClr">مسح كل البرنامج الأسبوعي</button></details>`}
const qxPer=()=>{const c=qcfg();if(!c.period)c.period={from:'',to:'',auto:true};return c.period};
const qxPerTxt=()=>{const P=qxPer();return P.from&&P.to?'من '+fdt(P.from)+' إلى '+fdt(P.to):'لم تُحدَّد'};
function qxPerDays(P){const o=[];if(!P.from||!P.to||P.to<P.from)return o;const d=pdate(P.from),e=pdate(P.to);for(;d<=e&&o.length<400;d.setDate(d.getDate()+1))o.push(isoD(d));return o}
function qxPeriodDlg(gen){
const P=qxPer();
modal(`<h3>📅 فترة الاختبار</h3><p class="sub">حدّد أول يوم وآخر يوم للاختبار. عند «توليد الجلسات» تُنشأ كل جلسات القرآن لكل أيام هذه الفترة حسب البرنامج الأسبوعي للأقسام.</p>
<div class="row"><label>من<input class="in" type="date" id="qpF" value="${esc(P.from||'')}"></label><label>إلى<input class="in" type="date" id="qpT" value="${esc(P.to||'')}"></label></div>
<div id="qpI" class="sub" style="margin:6px 0"></div>
<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-start"><input type="checkbox" style="width:auto" id="qpA" ${P.auto!==false?'checked':''}> توزيع الأساتذة تلقائياً بعد التوليد</label>
<div class="row"><button class="btn" id="qpNo">إلغاء</button><button class="btn" id="qpSv">حفظ الفترة</button><button class="btn pri" id="qpOk">⚡ حفظ وتوليد الجلسات</button></div>`);
const info=()=>{const f=$('#qpF').value,t=$('#qpT').value,d=qxPerDays({from:f,to:t});$('#qpI').innerHTML=!f||!t?'':t<f?'<span style="color:#d32f2f">تاريخ النهاية قبل البداية</span>':`${d.length} يوماً · ${Math.ceil(d.length/7)} أسبوع تقريباً`};
$('#qpF').oninput=$('#qpT').oninput=info;info();$('#qpNo').onclick=closeModal;
const save=go=>{const f=$('#qpF').value,t=$('#qpT').value;if(!f||!t)return toast('حدّد تاريخ البداية والنهاية','warn');if(t<f)return toast('تاريخ النهاية قبل البداية','warn');if(qxPerDays({from:f,to:t}).length>150)return toast('الفترة طويلة جداً (الحد 150 يوماً)','warn');
const auto=$('#qpA').checked;closeModal();mutate('فترة اختبار القرآن',f+' → '+t,()=>{const P=qxPer();P.from=f;P.to=t;P.auto=auto});if(go)qxGenPeriod()};
$('#qpSv').onclick=()=>save(false);$('#qpOk').onclick=()=>save(true)}
function qxGenPeriod(){const P=qxPer(),days=qxPerDays(P),br=UI.qx.br||'';let n=0,dup=0;
mutate('توليد جلسات اختبار القرآن',qxPerTxt(),()=>{const ids=new Set();
days.forEach(ds=>{const d=dayIdx(ds);DB.levels.forEach(l=>l.sections.forEach(s=>{if(br&&s.branch!==br)return;const o=wk().secs[s.id]||{};
Object.keys(o).forEach(key=>{const [dd,st]=key.split('|');if(+dd!==d)return;const sl=qslots().find(x=>x.s===st);if(!sl)return;
if(DB.qx.items.some(i=>i.secId===s.id&&i.date===ds&&i.start===sl.s)){dup++;return}
const it={id:uid('Q'),levelId:l.id,secId:s.id,date:ds,start:sl.s,end:sl.e,subst:'',groups:[],note:''};DB.qx.items.push(it);ids.add(it.id);n++})}))});
if(P.auto!==false&&ids.size)qxGen(ids)});
toast(n?`أُنشئت ${n} جلسة لـ ${days.length} يوماً${dup?' ('+dup+' موجودة سابقاً)':''}`:(dup?'كل الجلسات موجودة سابقاً':'لا حصص قرآن مفعّلة للأقسام في هذه الفترة'),n?'ok':'warn');
if(n&&(UI.qx.tab==='week'||UI.route==='tt')){UI.qx.tab='list';if(UI.route==='tt')location.hash='#/qx';else render()}}
let PDFJSp=null;
function loadPDFJS(){if(window.pdfjsLib)return Promise.resolve();return PDFJSp||(PDFJSp=new Promise((ok,no)=>{const s=document.createElement('script'),B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
s.src=B+'pdf.min.js';s.onload=()=>{try{pdfjsLib.GlobalWorkerOptions.workerSrc=B+'pdf.worker.min.js'}catch(e){}ok()};s.onerror=()=>{PDFJSp=null;no(new Error('تعذّر تحميل قارئ PDF (قد يكون الاتصال أو الحماية تمنعه). الحل: افتح الـPDF وانسخ الجدول والصقه في الخانة أدناه، أو استعمل قالب Excel.'))};document.head.appendChild(s)}))}
function qxClus(a,tol){a=a.slice().sort((x,y)=>x-y);const o=[];a.forEach(v=>{const c=o[o.length-1];if(c&&v-c.m<=tol){c.s+=v;c.n++;c.m=c.s/c.n}else o.push({s:v,n:1,m:v})});return o.map(c=>c.m)}
async function pdfLines(pg){const ol=await pg.getOperatorList(),O=pdfjsLib.OPS,H=[],V=[],st=[];let m=[1,0,0,1,0,0];
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
const T=(x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
const seg=(p0,q0)=>{const p=T(p0[0],p0[1]),q=T(q0[0],q0[1]);
if(Math.abs(p[1]-q[1])<1&&Math.abs(p[0]-q[0])>8)H.push(p[1]);else if(Math.abs(p[0]-q[0])<1&&Math.abs(p[1]-q[1])>8)V.push(p[0])};
const path=pts=>{for(let i=0;i<pts.length;i++){seg(pts[i],pts[(i+1)%pts.length])}};
ol.fnArray.forEach((f,i)=>{const a=ol.argsArray[i];
if(f===O.save)st.push(m.slice());else if(f===O.restore){if(st.length)m=st.pop()}else if(f===O.transform)m=mul(m,a);
else if(f===O.constructPath){let cur=[],start=null,last=null;const flush=()=>{if(cur.length>1)for(let k=0;k<cur.length-1;k++)seg(cur[k],cur[k+1]);cur=[]};
if(Array.isArray(a[0])){const ops=a[0],c=a[1];let j=0;ops.forEach(op=>{
if(op===O.moveTo){flush();cur=[[c[j],c[j+1]]];j+=2}else if(op===O.lineTo){cur.push([c[j],c[j+1]]);j+=2}
else if(op===O.rectangle){flush();const x=c[j],y=c[j+1],w=c[j+2],h=c[j+3];j+=4;path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]])}
else if(op===O.curveTo){j+=6}else if(op===O.curveTo2||op===O.curveTo3){j+=4}else if(op===O.closePath){if(cur.length)cur.push(cur[0])}});flush()}
else{const d=a[1]&&a[1][0];if(d){let j=0;while(j<d.length){const op=d[j++];
if(op===0){flush();cur=[[d[j],d[j+1]]];j+=2}else if(op===1){cur.push([d[j],d[j+1]]);j+=2}else if(op===2){j+=6}else if(op===3){j+=4}else if(op===4){if(cur.length)cur.push(cur[0])}else break}flush()}}}});
return {h:H,v:V}}
const AR_RTL=/[؀-ۿ]/;
function qxGrid(items,lines){
const fs=items.length?items.reduce((a,i)=>a+i.h,0)/items.length:10;
let ys=qxClus(lines.h,2.5).sort((a,b)=>b-a),xs=qxClus(lines.v,2.5);
const ord=(a,b)=>Math.abs(a.y-b.y)>Math.min(a.h,b.h)*0.5?b.y-a.y:(AR_RTL.test(a.s+b.s)?b.x-a.x:a.x-b.x);
const join=its=>{const L=[];its.slice().sort((a,b)=>b.y-a.y).forEach(i=>{const l=L.find(z=>Math.abs(z.y-i.y)<=Math.min(z.h,i.h)*0.5);if(l){l.i.push(i)}else L.push({y:i.y,h:i.h,i:[i]})});
return L.sort((a,b)=>b.y-a.y).map(l=>l.i.sort((a,b)=>AR_RTL.test(a.s+b.s)?b.x-a.x:a.x-b.x).map(z=>z.s.trim()).join(' ')).join('\n')};
if(xs.length>=3&&ys.length>=3){
const R=ys.length-1,Cn=xs.length-1,g=Array.from({length:R},()=>Array.from({length:Cn},()=>[]));
items.forEach(i=>{const cx=i.x+i.w/2,cy=i.y+i.h*0.3;let r=-1,c=-1;for(let k=0;k<R;k++)if(cy<=ys[k]&&cy>ys[k+1]){r=k;break}
for(let k=0;k<Cn;k++)if(cx>=xs[k]&&cx<xs[k+1]){c=k;break}if(r>=0&&c>=0)g[r][c].push(i)});
let out=g.map(r=>r.map(join));
out=out.filter(r=>r.some(Boolean));const keep=out[0]?out[0].map((_,c)=>out.some(r=>r[c])):[];return out.map(r=>r.filter((_,c)=>keep[c]))}
const rows=[];items.slice().sort((a,b)=>b.y-a.y).forEach(i=>{const r=rows.find(z=>Math.abs(z.y-i.y)<=fs*0.6);if(r)r.i.push(i);else rows.push({y:i.y,i:[i]})});
const g=rows.map(r=>{const its=r.i.sort((a,b)=>b.x-a.x),cells=[];its.forEach(i=>{const c=cells[cells.length-1];if(c&&(c.x1-(i.x+i.w))<fs*1.2){c.t+=' '+i.s.trim();c.x1=i.x}else cells.push({t:i.s.trim(),x0:i.x+i.w,x1:i.x})});return cells});
const cols=qxClus(g.flatMap(r=>r.map(c=>(c.x0+c.x1)/2)),fs*2).sort((a,b)=>b-a);
return g.map(r=>{const o=Array(cols.length).fill('');r.forEach(c=>{const m=(c.x0+c.x1)/2;let b=0;cols.forEach((v,k)=>{if(Math.abs(v-m)<Math.abs(cols[b]-m))b=k});o[b]=(o[b]?o[b]+'\n':'')+c.t});return o})}
async function qxPdfPages(buf){await loadPDFJS();const doc=await pdfjsLib.getDocument({data:buf}).promise,out=[];
for(let n=1;n<=doc.numPages&&n<=80;n++){const pg=await doc.getPage(n),tc=await pg.getTextContent();
const items=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>({s:i.str,x:i.transform[4],y:i.transform[5],w:i.width,h:Math.abs(i.transform[3])||i.height||10}));
let lines={h:[],v:[]};try{lines=await pdfLines(pg)}catch(e){}
out.push({grid:qxGrid(items,lines),text:items.map(i=>i.s).join(' ')})}return out}
async function qxFilePages(f){
if(/\.pdf$/i.test(f.name))return qxPdfPages(new Uint8Array(await f.arrayBuffer()));
if(/\.xlsx$/i.test(f.name)){const sh=await xlsxRead(await f.arrayBuffer());return sh.map(z=>({grid:z.rows.filter(r=>r.some(x=>String(x).trim())),text:z.name+' '+z.rows.map(r=>r.join(' ')).join(' ')}))}
if(/\.xls$/i.test(f.name))throw new Error('صيغة xls القديمة غير مدعومة: احفظ الملف بصيغة xlsx');
const t=await f.text(),a=t.split(/\r?\n/).filter(x=>x.trim()).map(r=>r.split(/\t|;|,/));return [{grid:a,text:t}]}
const ak=s=>norm(s).replace(/[^ء-ي]/g,'').split('').sort().join('');
const DAYN=['السبت','الاحد','الاثنين','الثلاثاء','الاربعاء','الخميس','الجمعة'].map(ak);
const dayOf=t=>{const n=norm(t).replace(/^يوم\s+/,'');if(n.length>16)return -1;return DAYN.indexOf(ak(n))};
const timeR=t=>{const m=String(t).match(/(\d{1,2})\s*[:hH.]\s*(\d{2})/g);if(!m||m.length<2)return null;const p=m.slice(0,2).map(x=>{const q=x.match(/(\d{1,2})\s*[:hH.]\s*(\d{2})/);return pad2(q[1])+':'+q[2]}).sort();return {s:p[0],e:p[1]}};
function qxAnalyze(grid){
let g=grid.map(r=>r.slice());const dc=(gg)=>{const c={},rr={};gg.forEach((r,i)=>r.forEach((t,j)=>{if(dayOf(t)>=0){c[j]=(c[j]||0)+1;rr[i]=(rr[i]||0)+1}}));
const bc=Object.entries(c).sort((a,b)=>b[1]-a[1])[0],br=Object.entries(rr).sort((a,b)=>b[1]-a[1])[0];return {bc,br}};
let {bc,br}=dc(g);if(!bc)return null;
if(br&&br[1]>bc[1]){const w=Math.max(...g.map(r=>r.length));g=Array.from({length:w},(_,j)=>g.map(r=>r[j]||''));({bc,br}=dc(g))}
const dcol=+bc[0],W=Math.max(...g.map(r=>r.length));
const first=g.findIndex(r=>dayOf(r[dcol])>=0);
const slotAt={};g.slice(0,first).forEach(r=>r.forEach((t,j)=>{const tr=timeR(t);if(tr&&!slotAt[j])slotAt[j]=tr}));
const labeled=Object.keys(slotAt).map(Number).sort((a,b)=>a-b);if(!labeled.length)return {err:'لم أجد توقيت الحصص في رأس الجدول (مثل 08:00 - 08:50). عدّل الخلايا ثم أعد المعاينة.'};
const fwd=dcol<labeled[0]&&labeled[0]-dcol>=1,after=labeled.length&&(dcol<labeled[0]&&labeled[0]===dcol+1);
const colSlot=j=>{if(slotAt[j])return slotAt[j];if(after){const p=labeled.filter(x=>x<j).pop();return p!=null?slotAt[p]:null}const n=labeled.find(x=>x>j);return n!=null?slotAt[n]:null};
const cells={};let day=-1;
g.slice(first).forEach(r=>{const d=dayOf(r[dcol]);if(d>=0)day=d;if(day<0)return;
r.forEach((t,j)=>{if(j===dcol||!String(t).trim())return;if(HDRK.has(ak(t)))return;const s=colSlot(j);if(!s)return;
const k=day+'|'+s.s;(cells[k]=cells[k]||{s,t:[]}).t.push(String(t).trim())})});
return {cells,slots:Object.values(slotAt)}}
const HDRK=new Set(['الاستاذه','الاستاذ','الاساتذه'].map(ak));
const STOP=new Set(['بنت','بن','ابن','ابو','ام','ال','استاذه','استاذ','الاستاذه','الاستاذ'].map(norm));
const toks=s=>norm(s).replace(/[^ء-يa-z0-9\s]/g,' ').split(' ').filter(x=>x&&!STOP.has(x));
const tk2=s=>toks(s).map(x=>/\d/.test(x)?x:ak(x));
function matchTeachers(text,pool){const tt=new Set(tk2(text)),out=[];
pool.forEach(id=>{const tk=tk2(tName(id));if(!tk.length)return;if(tk.length>=2?tk.slice(0,2).every(x=>tt.has(x)):tt.has(tk[0]))out.push(id)});return out}
const LET={ا:'1',ب:'2',ج:'3',د:'4',ه:'5',و:'6',ز:'7'};
function secScore(text,l,s){const tt=new Set(tk2(text)),a=tk2(l.name+' '+s.name).filter(x=>x!==ak('سنه'));if(!a.length)return 0;
const sn=norm(s.name).trim(),alias=sn.length===1&&LET[sn]?LET[sn]:null;
return a.filter(x=>tt.has(x)||(alias&&x===sn&&tt.has(alias))||[...tt].some(y=>y.length>3&&x.length>3&&(y.indexOf(x)>=0||x.indexOf(y)>=0))).length/a.length}
function matchSections(text){let best=[],bs=0.99;DB.levels.forEach(l=>l.sections.forEach(s=>{const sc=secScore(text,l,s);if(sc>=bs){if(sc>bs)best=[];bs=sc;best.push(s.id)}}));return best}
function qxImportPlan(pages,pi,mode,kind,kw){
const res={marks:[],unmatched:[],ents:new Map(),slots:[]};const A=qxAssist(),all=[...C.T.keys()];
const take=(arr,page)=>{const an=qxAnalyze(arr);if(!an)return {err:'لم أجد أسماء الأيام (السبت، الأحد…) في الجدول. عدّل الخلايا ثم أعد المعاينة.'};if(an.err)return an;return an};
const page=pages[pi],an=take(page.grid);if(an.err)return {err:an.err};
res.slots=an.slots;
const has=t=>!kw||norm(t).indexOf(norm(kw))>=0;
if(mode==='entity'){
let ents=[];if(kind==='ass')ents=matchTeachers(page.text,A);else ents=matchSections(page.text.slice(0,400));
if(!ents.length)return {err:'لم أتعرّف على اسم '+(kind==='ass'?'المساعدة':'القسم')+' في هذه الصفحة.'};
const e=ents[0];Object.entries(an.cells).forEach(([k,v])=>{if(has(v.t.join(' ')))res.marks.push({e,k,s:v.s})});
}else{
Object.entries(an.cells).forEach(([k,v])=>v.t.forEach(txt=>txt.split('\n').forEach(line=>{if(!line.trim()||!has(line))return;
const ids=kind==='ass'?matchTeachers(line,A):matchSections(line);
if(!ids.length){if(res.unmatched.length<40)res.unmatched.push(line.trim());return}ids.forEach(e=>res.marks.push({e,k,s:v.s}))})))}
res.marks.forEach(m=>res.ents.set(m.e,(res.ents.get(m.e)||0)+1));return res}
function qxImpGen(){
const S={pages:[],pi:0,plan:null};
const draw=()=>{const P=S.pages[S.pi];
modal(`<h3>استيراد برنامج أسبوعي</h3>
<input type="file" id="wiF" accept=".pdf,.xlsx,.csv,.txt"> <span class="sub" id="wiSt"></span>
<details style="margin:6px 0"><summary class="sub" style="cursor:pointer">أو الصق الجدول هنا (انسخه من PDF أو Excel)</summary><textarea class="in" id="wiT" rows="4" style="width:100%" placeholder="الصق الجدول…"></textarea><button class="btn sm" id="wiTb">قراءة النص</button></details>
${P?`<div class="toolbar" style="margin:8px 0">${S.pages.length>1?`<label>الصفحة <select class="in" id="wiP">${S.pages.map((_,i)=>`<option value="${i}" ${i===S.pi?'selected':''}>${i+1}</option>`).join('')}</select></label>`:''}
<label>النوع <select class="in" id="wiK"><option value="ass" ${S.kind!=='secs'?'selected':''}>تفريغ المساعدات</option><option value="secs" ${S.kind==='secs'?'selected':''}>حصص القرآن للأقسام</option></select></label>
<label>القراءة <select class="in" id="wiM"><option value="names" ${S.mode!=='entity'?'selected':''}>الخلية تحوي أسماء (جدول مؤسسة)</option><option value="entity" ${S.mode==='entity'?'selected':''}>صفحة لكل أستاذة/قسم (الاسم في الصفحة)</option></select></label>
<label>كلمة تصفية <input class="in" id="wiW" style="width:110px" value="${esc(S.kw||'')}" placeholder="مثل: قرآن"></label></div>
<p class="sub">الجدول المستخرج قابل للتعديل: صحّح أي خلية (أسماء الأيام، التوقيت، الأسماء) ثم اضغط «معاينة».</p>
<div style="max-height:34vh;overflow:auto;border:1px solid var(--line)"><table id="wiG" style="font-size:12px;border-collapse:collapse">${P.grid.map(r=>`<tr>${r.map(c=>`<td contenteditable style="border:1px solid var(--line);padding:2px 5px;min-width:60px;white-space:pre-wrap">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>
<div id="wiR" style="margin-top:8px"></div>`:''}
<div class="row"><button class="btn" id="wiNo">إغلاق</button>${P?'<button class="btn" id="wiPv">معاينة</button><button class="btn pri" id="wiOk" disabled>تطبيق</button>':''}</div>`);
$('#wiNo').onclick=closeModal;
$('#wiF').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#wiSt').textContent='جارٍ القراءة…';
try{S.pages=await qxFilePages(f);S.pi=0;if(!S.pages.length||!S.pages.some(p=>p.grid.length))throw new Error('لم أجد جدولاً في الملف (قد يكون صورة ممسوحة). جرّب ملف Excel.');draw()}catch(err){$('#wiSt').textContent='';toast(err.message||'تعذّرت القراءة','bad')}};
$('#wiTb').onclick=()=>{const t=$('#wiT').value;const g=t.split(/\r?\n/).filter(x=>x.trim()).map(r=>r.split(/\t| {2,}/).map(x=>x.trim()));if(!g.length)return toast('الصق جدولاً أولاً','warn');S.pages=[{grid:g,text:t}];S.pi=0;draw()};
if(P){const rd=()=>{S.kind=$('#wiK').value;S.mode=$('#wiM').value;S.kw=$('#wiW').value;S.pages[S.pi].grid=[...$('#wiG').rows].map(r=>[...r.cells].map(c=>c.innerText.trim()))};
if($('#wiP'))$('#wiP').onchange=()=>{rd();S.pi=+$('#wiP').value;draw()};
$('#wiPv').onclick=()=>{rd();const pl=qxImportPlan(S.pages,S.pi,S.mode,S.kind==='secs'?'secs':'ass',S.kw);S.plan=pl;
if(pl.err){$('#wiR').innerHTML='<div class="pill bad" style="white-space:normal">'+esc(pl.err)+'</div>';$('#wiOk').disabled=true;return}
const nm=id=>S.kind==='secs'?(()=>{for(const l of DB.levels){const s=l.sections.find(x=>x.id===id);if(s)return l.name+' '+s.name}return id})():tName(id);
$('#wiR').innerHTML=`<b>${pl.marks.length} خانة · ${pl.ents.size} ${S.kind==='secs'?'قسم':'أستاذة'}</b> · الحصص: ${pl.slots.map(s=>s.s+'-'+s.e).join(' | ')}<div class="sub" style="max-height:14vh;overflow:auto">${[...pl.ents].map(([e,n])=>esc(nm(e))+' ('+n+')').join(' · ')}</div>${pl.unmatched.length?`<div class="pill warn" style="white-space:normal">لم يُطابَق: ${pl.unmatched.slice(0,12).map(esc).join(' ؛ ')}${pl.unmatched.length>12?' …':''}</div>`:''}`;
$('#wiOk').disabled=!pl.marks.length};
$('#wiOk').onclick=()=>{const pl=S.plan;if(!pl||!pl.marks.length)return;const kind=S.kind==='secs'?'secs':'ass';closeModal();
mutate('استيراد برنامج أسبوعي',kind+' — '+pl.marks.length+' خانة',()=>{
pl.slots.forEach(s=>{if(!qslots().some(x=>Math.abs(tmin(x.s)-tmin(s.s))<15))qcfg().slots.push({s:s.s,e:s.e})});qcfg().slots.sort((a,b)=>a.s.localeCompare(b.s));
const slotKey=m=>{const x=qslots().find(z=>Math.abs(tmin(z.s)-tmin(m.s.s))<15);return m.k.split('|')[0]+'|'+(x?x.s:m.s.s)};
const ents=new Set(pl.marks.map(m=>m.e));ents.forEach(e=>{wk()[kind][e]={}});
pl.marks.forEach(m=>{wk()[kind][m.e][slotKey(m)]=1})});toast('تم الاستيراد — راجع الجدول الأسبوعي وعدّله عند الحاجة')}}};
draw()}
Object.assign(EXT.act,{
qxImpWeek(){qxImpDlg()},qxWeekGen(){const P=qxPer();if(!P.from||!P.to)qxPeriodDlg(true);else qxGenPeriod()},qxPeriod(){qxPeriodDlg()},qxWk(e){UI.qx.wk=e.dataset.id;render()},
qxTog(e){const k=e.dataset.k,id=e.dataset.id,c=e.dataset.c;mutate('تعديل البرنامج الأسبوعي','',()=>{const o=(wk()[k][id]=wk()[k][id]||{});if(o[c])delete o[c];else o[c]=1})},
qxTogDay(e){const k=e.dataset.k,id=e.dataset.id,d=e.dataset.d;mutate('تعديل البرنامج الأسبوعي','',()=>{const o=(wk()[k][id]=wk()[k][id]||{}),keys=qslots().map(s=>d+'|'+s.s),all=keys.every(x=>o[x]);keys.forEach(x=>{if(all)delete o[x];else o[x]=1})})},
async qxWeekClr(){if(await confirmDlg('مسح كل البرنامج الأسبوعي (الأقسام والمساعدات)؟','مسح'))mutate('مسح البرنامج الأسبوعي','',()=>{qcfg().week={secs:{},ass:{}}})}});
Object.assign(EXT.chg,{
qxUseQ(e){mutate('خيارات امتحان القرآن','',()=>{qcfg().useQ=!!e.checked})},
qxSel(e){UI.qx.sel=UI.qx.sel||{};UI.qx.sel[e.dataset.k]=e.value;render()},
qxSlots(e){const L=e.value.split(/\n/).map(x=>x.match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/)).filter(Boolean).map(m=>({s:pad2(m[1])+':'+m[2],e:pad2(m[3])+':'+m[4]})).filter(x=>tmin(x.e)>tmin(x.s));
if(!L.length){render();return toast('صيغة غير صالحة','bad')}mutate('حصص القرآن','',()=>{qcfg().slots=L})}});
async function xlsxRead(buf){
const u=new Uint8Array(buf),dv=new DataView(buf);let e=u.length-22;
while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('الملف ليس Excel (xlsx) صالحاً');
const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const F={};
for(let i=0;i<n&&dv.getUint32(p,true)===0x02014b50;i++){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
F[new TextDecoder().decode(u.subarray(p+46,p+46+nl))]={m,cs,lo};p+=46+nl+el+cl}
const get=async nm=>{const f=F[nm];if(!f)return null;const nl=dv.getUint16(f.lo+26,true),el=dv.getUint16(f.lo+28,true),s=f.lo+30+nl+el,d=u.subarray(s,s+f.cs);
if(f.m===0)return new TextDecoder().decode(d);
if(typeof DecompressionStream==='undefined')throw new Error('المتصفح قديم: حدّثه أو احفظ الملف CSV');
const ds=new DecompressionStream('deflate-raw'),w=ds.writable.getWriter();w.write(d);w.close();return new TextDecoder().decode(await new Response(ds.readable).arrayBuffer())};
const X=s=>s?new DOMParser().parseFromString(s,'application/xml'):null;
const wb=X(await get('xl/workbook.xml')),rel=X(await get('xl/_rels/workbook.xml.rels')),ss=X(await get('xl/sharedStrings.xml'));
if(!wb)throw new Error('ملف Excel غير مدعوم');
const SS=ss?[...ss.getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join('')):[];
const tg={};if(rel)[...rel.getElementsByTagName('Relationship')].forEach(r=>{tg[r.getAttribute('Id')]=r.getAttribute('Target')});
const col=s=>{let c=0;for(const ch of s.replace(/\d/g,''))c=c*26+ch.charCodeAt(0)-64;return c-1};
const out=[];
for(const sh of [...wb.getElementsByTagName('sheet')]){
const id=sh.getAttribute('r:id')||sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
let t=(tg[id]||'').replace(/^\//,'');t=t.startsWith('xl/')?t:'xl/'+t;const x=X(await get(t));if(!x)continue;
const rows=[];[...x.getElementsByTagName('row')].forEach(r=>{const ri=+r.getAttribute('r')-1;const a=rows[ri]=rows[ri]||[];
[...r.getElementsByTagName('c')].forEach(c=>{const ci=col(c.getAttribute('r')||'A'),ty=c.getAttribute('t'),v=c.getElementsByTagName('v')[0];let val='';
if(ty==='s')val=SS[+(v&&v.textContent)]||'';else if(ty==='inlineStr')val=[...c.getElementsByTagName('t')].map(z=>z.textContent).join('');else if(v)val=v.textContent;
a[ci]=String(val)})});
const w=Math.max(0,...rows.map(r=>r?r.length:0));
out.push({name:sh.getAttribute('name'),rows:Array.from({length:rows.length},(_,i)=>Array.from({length:w},(_,j)=>(rows[i]&&rows[i][j])||''))})}
return out}
const TPL_SEC='حصص الأقسام',TPL_ASS='تفريغ المساعدات',TPL_TIM='التوقيتات';
function qxTplBuild(){
const wb=new XWB(),th=THEMES.blue,sl=qslots(),W=wk(),bd='9AA5B1';
const H={b:1,c:'FFFFFF',bg:th.h,bd,al:'c',wrap:1,sz:11},H2={b:1,bg:th.l,bd,al:'c',wrap:1,sz:10},NM={bd,wrap:1,sz:11},CELL={bd,al:'c',b:1,sz:12,c:'1B5E20'};
const info=wb.addSheet('تعليمات',{tab:th.h});info.widths=[110];
['قالب البرنامج الأسبوعي — امتحان القرآن الكريم','',
'١) في ورقة «'+TPL_SEC+'»: ضع علامة x في خانة (اليوم + الحصة) التي تكون فيها حصة القرآن الرسمية للقسم.',
'٢) في ورقة «'+TPL_ASS+'»: ضع x في الحصص التي تكون فيها المساعدة متاحة (تفريغها).',
'٣) ورقة «'+TPL_TIM+'»: عدّل توقيتات الحصص إن لزم (الرقم 1…6 يطابق ترتيب الحصة).',
'٤) لا تغيّر أسماء الأوراق ولا الصفوف الثلاثة الأولى ولا أسماء الأقسام/الأساتذة. يمكن إضافة اسم جديد في آخر الجدول.',
'٥) احفظ الملف ثم ارفعه من المنصة: امتحان القرآن ← البرنامج الأسبوعي ← «رفع القالب».']
.forEach((t,i)=>{info.set(i+1,1,t,i?{wrap:1,sz:12}:{b:1,sz:15,c:th.h});info.h(i+1,i?26:30)});
const grid=(name,rows,lab2)=>{const sh=wb.addSheet(name,{tab:th.h}),C0=3;sh.widths=[34,14].concat(Array(QX_DAYS.length*sl.length).fill(6.5));
sh.set(1,1,name==TPL_SEC?'القسم':'الأستاذة',H);sh.set(2,1,'',H);sh.set(3,1,'',H);sh.set(1,2,lab2,H);sh.set(2,2,'',H);sh.set(3,2,'',H);
QX_DAYS.forEach((d,di)=>{const c=C0+di*sl.length;sh.box(1,c,1,c+sl.length-1,d,H);
sl.forEach((s,si)=>{sh.set(2,c+si,si+1,H2);sh.set(3,c+si,hhmm(s.s),{...H2,sz:8})})});
sh.h(1,24);sh.h(3,18);sh.freeze=3;
rows.forEach((r,i)=>{const R=4+i;sh.set(R,1,r.label,NM);sh.set(R,2,r.sub||'',NM);
QX_DAYS.forEach((d,di)=>sl.forEach((s,si)=>sh.set(R,C0+di*sl.length+si,r.o[di+'|'+s.s]?'x':'',CELL)));sh.h(R,20)});return sh};
const secs=[];DB.levels.forEach(l=>l.sections.forEach(s=>secs.push({label:l.name+' '+s.name,sub:s.branch||'',o:W.secs[s.id]||{}})));
grid(TPL_SEC,secs,'الفرع');
grid(TPL_ASS,qxAssist().map(t=>({label:tName(t),sub:'مساعدة',o:W.ass[t]||{}})),'الصفة');
const tm=wb.addSheet(TPL_TIM,{tab:th.h});tm.widths=[10,14,14];['رقم الحصة','من','إلى'].forEach((t,i)=>tm.set(1,i+1,t,H));
sl.forEach((s,i)=>{tm.set(i+2,1,i+1,CELL);tm.set(i+2,2,s.s,NM);tm.set(i+2,3,s.e,NM)});
return wb}
function qxTplDownload(){const wb=qxTplBuild();download('قالب_البرنامج_الأسبوعي_القرآن.xlsx',wb.build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')}
function qxTplParse(sheets){
const by=n=>sheets.find(s=>norm(s.name)===norm(n));const res={slots:null,marks:[],ents:{secs:new Map(),ass:new Map()},unmatched:[],found:false};
const tm=by(TPL_TIM);if(tm){const L=tm.rows.slice(1).map(r=>({s:(String(r[1]).match(/(\d{1,2}):(\d{2})/)||[]),e:(String(r[2]).match(/(\d{1,2}):(\d{2})/)||[])})).filter(x=>x.s[1]&&x.e[1]).map(x=>({s:pad2(x.s[1])+':'+x.s[2],e:pad2(x.e[1])+':'+x.e[2]}));if(L.length)res.slots=L}
const slots=res.slots||qslots();
[[TPL_SEC,'secs'],[TPL_ASS,'ass']].forEach(([nm,kind])=>{const sh=by(nm);if(!sh)return;res.found=true;const R=sh.rows;if(R.length<4)return;
const dayAt=[];let cur=-1;R[0].forEach((t,j)=>{if(j<2)return;const d=dayOf(t);if(d>=0)cur=d;dayAt[j]=cur});
const slAt=[];R[1].forEach((t,j)=>{const k=parseInt(t);if(k>0&&slots[k-1])slAt[j]=slots[k-1].s});
const sec=new Map();DB.levels.forEach(l=>l.sections.forEach(s=>sec.set(norm(l.name+' '+s.name)+'|'+norm(s.branch||''),s.id)));
R.slice(3).forEach(r=>{const label=String(r[0]).trim();if(!label)return;let id=null;
if(kind==='secs'){id=sec.get(norm(label)+'|'+norm(r[1]))||(matchSections(label).length===1?matchSections(label)[0]:null)}
else{const ex=[...C.T.keys()].filter(t=>norm(tName(t))===norm(label));if(ex.length>=1)id=ex[0];else{const m=matchTeachers(label,[...C.T.keys()]);id=m.length===1?m[0]:null}}
let any=false;const cells=[];r.forEach((t,j)=>{if(j<2||!String(t).trim()||/^(0|-|لا|no)$/i.test(String(t).trim()))return;if(dayAt[j]>=0&&slAt[j]){cells.push(dayAt[j]+'|'+slAt[j])}});
if(!id){if(cells.length||label)res.unmatched.push(label);return}
res.ents[kind].set(id,cells);cells.forEach(k=>res.marks.push({kind,id,k}))})});
return res}
function qxTplApply(pl){
if(pl.slots)qcfg().slots=pl.slots;
['secs','ass'].forEach(k=>pl.ents[k].forEach((cells,id)=>{const o={};cells.forEach(c=>{o[c]=1});wk()[k][id]=o}))}
function qxImpDlg(){
modal(`<h3>استيراد / تصدير البرنامج الأسبوعي</h3>
<p class="sub">الطريقة الأضمن: نزّل القالب، املأه في Excel بعلامة x، ثم ارفعه. القالب يحوي كل أقسامك ومساعداتك وبياناتك الحالية.</p>
<div class="toolbar" style="margin:10px 0"><button class="btn pri" id="tpD">⬇ تنزيل القالب (مع البيانات الحالية)</button>
<label class="btn" style="cursor:pointer">⬆ رفع القالب بعد ملئه<input type="file" id="tpF" accept=".xlsx" style="display:none"></label></div>
<div id="tpR"></div>
<details style="margin-top:10px"><summary class="sub" style="cursor:pointer">لديّ برنامج بشكل آخر (PDF أو Excel أو نص منسوخ)</summary>
<div style="margin-top:8px"><button class="btn" id="tpG">استيراد من جدول مختلف…</button></div></details>
<div class="row"><button class="btn" id="tpNo">إغلاق</button><button class="btn pri" id="tpOk" disabled>تطبيق</button></div>`);
let plan=null;$('#tpNo').onclick=closeModal;$('#tpD').onclick=qxTplDownload;$('#tpG').onclick=()=>{closeModal();qxImpGen()};
$('#tpF').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#tpR').innerHTML='<span class="sub">جارٍ القراءة…</span>';
try{const sh=await xlsxRead(await f.arrayBuffer());plan=qxTplParse(sh);
if(!plan.found){$('#tpR').innerHTML='<div class="pill bad" style="white-space:normal">هذا الملف ليس القالب (لم أجد ورقتي «'+TPL_SEC+'» و«'+TPL_ASS+'»). استعمل «استيراد من جدول مختلف».</div>';return}
const ns=plan.ents.secs.size,na=plan.ents.ass.size;
$('#tpR').innerHTML=`<b>${ns} قسم · ${na} مساعدة · ${plan.marks.length} خانة</b>${plan.unmatched.length?`<div class="pill warn" style="white-space:normal;margin-top:6px">أسماء لم تُطابَق: ${plan.unmatched.slice(0,10).map(esc).join(' ؛ ')}</div>`:''}`;
$('#tpOk').disabled=!(ns+na)}catch(err){$('#tpR').innerHTML='<div class="pill bad" style="white-space:normal">'+esc(err.message||'تعذّرت القراءة')+'</div>'}};
$('#tpOk').onclick=()=>{if(!plan)return;closeModal();mutate('استيراد قالب البرنامج الأسبوعي',plan.marks.length+' خانة',()=>qxTplApply(plan));toast('تم استيراد البرنامج الأسبوعي')}}
function phFix(v){let s=String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'');
if(s.startsWith('+213'))s='0'+s.slice(4);else if(s.startsWith('00213'))s='0'+s.slice(5);else if(s.startsWith('213')&&s.length===12)s='0'+s.slice(3);
if(/^[567]\d{8}$/.test(s))s='0'+s;return s}
function phOk(s){return !s||/^0[567]\d{8}$/.test(s)||/^0\d{8,9}$/.test(s)}
function phDlg(){
const S={f:'none',q:''};
const list=()=>[...C.T.values()].filter(t=>t.active!==false).filter(t=>S.f==='all'||!t.phone).filter(t=>!S.q||norm(t.name).includes(norm(S.q))).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
const rows=()=>list().map(t=>`<tr><td style="padding:2px 6px">${esc(t.name)}</td><td><input class="in ph" data-id="${t.id}" inputmode="tel" dir="ltr" style="width:150px" value="${esc(t.phone||'')}" placeholder="05 ..."></td></tr>`).join('');
const cur={};
const keep=()=>document.querySelectorAll('.ph').forEach(i=>{const v=phFix(i.value);if(v!==(C.T.get(i.dataset.id).phone||''))cur[i.dataset.id]=v;else delete cur[i.dataset.id]});
const draw=()=>{modal(`<h3>📞 إدراج سريع لأرقام الهاتف</h3>
<p class="sub">اكتب الرقم ثم اضغط Enter للانتقال إلى التالي. يُصحَّح الرقم تلقائياً (مثل 550123456 ← 0550123456).</p>
<div class="toolbar"><select class="in" id="phF"><option value="none" ${S.f==='none'?'selected':''}>من بلا هاتف فقط</option><option value="all" ${S.f==='all'?'selected':''}>كل الأساتذة</option></select>
<input class="in" id="phQ" placeholder="بحث…" value="${esc(S.q)}"></div>
<details><summary class="sub" style="cursor:pointer">لصق قائمة (اسم ثم رقم في كل سطر)</summary><textarea class="in" id="phT" rows="4" style="width:100%" placeholder="فلانة بنت فلان\t0550123456"></textarea><button class="btn sm" id="phTb">تطبيق اللصق</button></details>
<div style="max-height:46vh;overflow:auto;margin:8px 0"><table id="phTbl" style="width:100%">${rows()||'<tr><td class="sub">لا أحد بلا هاتف 🎉</td></tr>'}</table></div>
<div id="phW" class="sub"></div>
<div class="row"><button class="btn" id="phNo">إلغاء</button><button class="btn pri" id="phOk">حفظ</button></div>`);
$('#phNo').onclick=closeModal;
$('#phF').onchange=()=>{keep();S.f=$('#phF').value;draw()};
$('#phQ').oninput=()=>{keep();S.q=$('#phQ').value;const p=$('#phQ');$('#phTbl').innerHTML=rows()||'';document.querySelectorAll('.ph').forEach(i=>{if(cur[i.dataset.id]!=null)i.value=cur[i.dataset.id]})};
$('#phTbl').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const a=[...document.querySelectorAll('.ph')],i=a.indexOf(e.target);if(a[i+1])a[i+1].focus();else $('#phOk').focus()}});
$('#phTbl').addEventListener('focusout',e=>{if(e.target.classList.contains('ph')){const v=phFix(e.target.value);e.target.value=v;e.target.style.outline=phOk(v)?'':'2px solid #d33'}});
document.querySelectorAll('.ph').forEach(i=>{if(cur[i.dataset.id]!=null)i.value=cur[i.dataset.id]});
const f=document.querySelector('.ph');if(f)f.focus();
$('#phTb').onclick=()=>{keep();let n=0,miss=[];$('#phT').value.split(/\r?\n/).forEach(l=>{if(!l.trim())return;const m=l.match(/^(.*?)[\s,;:\t]*([+\d٠-٩][\d٠-٩\s\-+.]{7,})\s*$/);if(!m){miss.push(l.trim());return}
const nm=m[1].trim(),ph=phFix(m[2]);const ex=[...C.T.keys()].filter(t=>norm(tName(t))===norm(nm)),ids=ex.length?ex:matchTeachers(nm,[...C.T.keys()]);
if(ids.length===1){cur[ids[0]]=ph;n++}else miss.push(nm||l.trim())});
S.f='all';draw();$('#phW').innerHTML=`طُبّق ${n} رقم${miss.length?` — لم يُطابَق: ${miss.slice(0,6).map(esc).join(' ؛ ')}`:''}`;
document.querySelectorAll('.ph').forEach(i=>{if(cur[i.dataset.id]!=null)i.value=cur[i.dataset.id]})};
$('#phOk').onclick=()=>{keep();const ch=Object.entries(cur);if(!ch.length){closeModal();return}
const bad=ch.filter(([,v])=>!phOk(v));if(bad.length&&!confirm(bad.length+' رقم يبدو غير صحيح. حفظ على أي حال؟'))return;
closeModal();mutate('إدراج أرقام الهاتف',ch.length+' رقم',()=>{ch.forEach(([id,v])=>{const t=DB.teachers.find(x=>x.id===id);if(t)t.phone=v})});toast('حُفظ '+ch.length+' رقم')}};
draw()}
EXT.act.phQuick=function(){phDlg()};
const PL_TYPES={hol:['عطلة','#f4b183'],exam:['اختبارات','#9dc3e6'],eval:['تقويم / مجالس','#c9a0dc'],act:['نشاط','#a9d08e'],oth:['آخر','#d9d9d9']};
const PL_DEF=()=>({trims:[{id:'t1',name:'الثلاثي الأول',from:'',to:''},{id:'t2',name:'الثلاثي الثاني',from:'',to:''},{id:'t3',name:'الثلاثي الثالث',from:'',to:''}],
events:[],cells:{},fs:{sep:plFDef('sep'),win:plFDef('win'),spr:plFDef('spr')},slots:null,tt:{classes:{},map:{},imported:''}});
const PL=()=>DB.plan;
const PL_FK={sep:'بداية العام الدراسي',win:'العطلة الشتوية',spr:'العطلة الربيعية'};
const plFDef=k=>({title:k==='sep'?'برنامج الأسبوع الأول للدراسة':'برنامج الأسبوع الأول بعد '+PL_FK[k],start:'',levels:[],grid:{}});
function plFmig(P){if(!P.fs)P.fs={};
if(P.first){if(!P.fs.win)P.fs.win={...plFDef('win'),...P.first,title:(P.first.title&&P.first.title!=='برنامج الأسبوع الأول بعد العطلة')?P.first.title:plFDef('win').title};delete P.first}
Object.keys(PL_FK).forEach(k=>{const f=P.fs[k]=P.fs[k]||plFDef(k);f.grid=f.grid||{};f.levels=f.levels||[]});
return P}
function plF(){const P=plFmig(PL());return P.fs[(UI.pl&&UI.pl.fk)||'win']||P.fs.win}
function plSpans(l,s,g,sl,di){const out=[];for(let i=0;i<sl.length;){const k=di+'|'+sl[i].s,c=g[k]||{};let n=1;
if(c.sub||c.txt)while(i+n<sl.length){const c2=g[di+'|'+sl[i+n].s]||{};if((c.sub&&c2.sub===c.sub)||(c.txt&&c2.txt===c.txt))n++;else break}
out.push({i,n,k,c});i+=n}return out}
const PL_AUD={adm:['الإداريون','#f8cbad'],tea:['الأساتذة','#c5e0b4'],stu:['الطالبات (عامة)','#bdd7ee'],bac:['طالبات BAC','#ffd966'],bem:['طالبات BEM','#d5a6e6']};
const plAud=e=>Array.isArray(e.aud)&&e.aud.length?e.aud:['adm','tea','stu'];
const plEvFor=a=>PL().events.filter(e=>{if(!a)return true;const x=plAud(e);return x.includes(a)||((a==='bac'||a==='bem')&&x.includes('stu'))});
const plCert=k=>{const c=(PL().cert||{})[k];if(Array.isArray(c))return DB.levels.filter(l=>c.includes(l.id));
return DB.levels.filter(l=>{const n=norm(l.name);return k==='bac'?(n.includes('الثالثه')&&n.includes('ثانوي')):(n.includes('الرابعه')&&n.includes('متوسط'))})};
const plAudPills=e=>plAud(e).map(a=>`<span class="pill" style="background:${PL_AUD[a][1]};color:#111;margin:1px">${PL_AUD[a][0]}</span>`).join('');
const plAudName=a=>a?PL_AUD[a][0]:'كل الفئات';
const plLevelsFor=a=>a==='bac'?plCert('bac'):a==='bem'?plCert('bem'):DB.levels;
const plSlots=()=>{const p=PL();if(!Array.isArray(p.slots)||!p.slots.length)p.slots=QX_SLOTS.map(([s,e])=>({s,e}));return p.slots};
UI.pl=UI.pl||{tab:'year',lv:'',sec:'',aud:''};
const plWeeks=(a,b)=>a&&b&&b>=a?Math.round((pdate(b)-pdate(a))/6048e5*10)/10:'';
function plYearRange(){const y=parseInt(String(DB.meta.year).match(/\d{4}/)||[new Date().getFullYear()]),a=new Date(y,8,1),b=new Date(y+1,6,15);return [a,b]}
function plTimeline(EV){
const [a,b]=plYearRange(),T=b-a,pos=d=>Math.max(0,Math.min(100,(pdate(d)-a)/T*100));const M=[];
for(let d=new Date(a);d<b;d.setMonth(d.getMonth()+1))M.push(new Date(d));
const items=[...PL().trims.filter(t=>t.from&&t.to).map(t=>({name:t.name,from:t.from,to:t.to,c:'#bdd7ee',tr:1})),...EV.filter(e=>e.from).map(e=>({name:e.name,from:e.from,to:e.to||e.from,c:(PL_TYPES[e.type]||PL_TYPES.oth)[1]}))].sort((x,y)=>x.from.localeCompare(y.from));
if(!items.length)return '<p class="sub">أدخل تواريخ الثلاثيات والعطل لتظهر الخريطة الزمنية.</p>';
return `<div style="position:relative;border:1px solid var(--line);border-radius:8px;padding:6px 0;background:var(--surface)"><div style="display:flex;border-bottom:1px solid var(--line)">${M.map(m=>`<div style="flex:1;text-align:center;font-size:11px;color:var(--text-2)">${['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][m.getMonth()]}</div>`).join('')}</div>
${items.map(i=>{const l=pos(i.from),r=pos(i.to),w=Math.max(r-l,1.2);return `<div style="position:relative;height:22px;margin:3px 0"><div title="${esc(i.name)} ${esc(fdt(i.from))}${i.to!==i.from?' → '+esc(fdt(i.to)):''}" style="position:absolute;right:${l}%;width:${w}%;top:0;bottom:0;background:${i.c};border-radius:5px;font-size:11px;line-height:22px;padding:0 5px;white-space:nowrap;overflow:visible;color:#111;${i.tr?'font-weight:800':''}">${esc(i.name)}</div></div>`}).join('')}</div>`}
function plAudCells(a){const p=PL();return `<div class="tbl"><table><thead><tr><th>الفئة</th>${p.trims.map(t=>`<th>${esc(t.name)}</th>`).join('')}</tr></thead><tbody>${Object.keys(PL_AUD).filter(k=>!a||k===a).map(k=>`<tr><td><span class="pill" style="background:${PL_AUD[k][1]};color:#111">${PL_AUD[k][0]}</span></td>${p.trims.map(t=>`<td><textarea class="in" rows="3" style="width:100%;min-width:170px" data-chg="plCell" data-k="A:${k}|${t.id}">${esc(p.cells['A:'+k+'|'+t.id]||'')}</textarea></td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function plYearView(){
const p=PL(),ed=can('edit'),A=UI.pl.aud||'',ev=plEvFor(A).sort((x,y)=>(x.from||'').localeCompare(y.from||'')),LV=plLevelsFor(A);
return `<div class="card"><div class="toolbar"><label><b>عرض خطة:</b> <select class="in" data-chg="plAud"><option value="">كل الفئات</option>${Object.entries(PL_AUD).map(([k,v])=>`<option value="${k}" ${A===k?'selected':''}>${v[0]}</option>`).join('')}</select></label>
<span class="sub">${A==='bac'||A==='bem'?'تشمل أحداث الطالبات العامة وأحداث هذه الفئة. ':''}الطباعة والتصدير يتبعان الفئة المختارة.</span></div></div>
<div class="card"><h3>الثلاثيات</h3><div class="tbl"><table><thead><tr><th>الفصل</th><th>من</th><th>إلى</th><th>الأسابيع</th></tr></thead><tbody>${p.trims.map(t=>`<tr><td><input class="in" style="width:150px" data-chg="plTrim" data-id="${t.id}" data-f="name" value="${esc(t.name)}"></td>
<td><input class="in" type="date" data-chg="plTrim" data-id="${t.id}" data-f="from" value="${esc(t.from)}"></td><td><input class="in" type="date" data-chg="plTrim" data-id="${t.id}" data-f="to" value="${esc(t.to)}"></td><td class="num">${plWeeks(t.from,t.to)}</td></tr>`).join('')}</tbody></table></div></div>
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h3>العطل والاختبارات والأحداث${A?' — '+plAudName(A):''}</h3>${ed?'<button class="btn pri" data-act="plEvAdd">＋ إضافة</button>':''}</div>
${ev.length?`<div class="tbl"><table><thead><tr><th>النوع</th><th>العنوان</th><th>الفئات</th><th>من</th><th>إلى</th><th>ملاحظة</th><th></th></tr></thead><tbody>${ev.map(e=>`<tr><td><span class="pill" style="background:${(PL_TYPES[e.type]||PL_TYPES.oth)[1]};color:#111">${(PL_TYPES[e.type]||PL_TYPES.oth)[0]}</span></td><td>${esc(e.name)}</td><td>${plAudPills(e)}</td><td>${esc(fdt(e.from))}</td><td>${esc(e.to?fdt(e.to):'')}</td><td>${esc(e.note||'')}</td>
<td class="noprint">${ed?`<button class="btn sm" data-act="plEvEdit" data-id="${e.id}">✎</button> <button class="btn sm bad" data-act="plEvDel" data-id="${e.id}">✕</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="sub">لا أحداث لهذه الفئة بعد — أضف العطل (الخريف، الشتاء، الربيع…) والاختبارات واللقاءات.</p>'}</div>
<div class="card"><h3>الخريطة الزمنية للسنة</h3>${plTimeline(ev)}</div>
<div class="card"><h3>خطة الفئات (محاور وأهداف كل ثلاثي)</h3>${plAudCells(A)}</div>
${A==='adm'||A==='tea'?'':`<div class="card"><h3>الخطة حسب المستوى${A==='bac'||A==='bem'?' — '+plAudName(A):''}</h3>${LV.length?`<div class="tbl"><table><thead><tr><th>المستوى</th>${p.trims.map(t=>`<th>${esc(t.name)}</th>`).join('')}</tr></thead><tbody>${LV.map(l=>`<tr><td><b>${esc(l.name)}</b></td>${p.trims.map(t=>`<td><textarea class="in" rows="3" style="width:100%;min-width:170px" data-chg="plCell" data-k="${l.id}|${t.id}">${esc(p.cells[l.id+'|'+t.id]||'')}</textarea></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="sub">لم تُحدَّد مستويات هذه الشهادة — اضبطها من «مستويات الشهادة» أسفل.</p>'}</div>`}
<details class="card"><summary style="cursor:pointer"><b>⚙ مستويات سنوات الشهادة (BAC / BEM)</b></summary><div class="sub" style="margin:6px 0">حُدِّدت تلقائياً (الثالثة ثانوي = BAC، الرابعة متوسط = BEM). عدّلها عند الحاجة.</div>
${['bac','bem'].map(k=>`<div style="margin:6px 0"><b>${PL_AUD[k][0]}:</b> ${DB.levels.map(l=>`<label style="margin-inline-end:12px"><input type="checkbox" data-chg="plCert" data-k="${k}" data-id="${l.id}" ${plCert(k).includes(l)?'checked':''}> ${esc(l.name)}</label>`).join('')}</div>`).join('')}</details>`}
function plFirstLevels(){return DB.levels.filter(l=>plF().levels.includes(l.id))}
function plCellTeacher(l,sec,c){if(!c||!c.sub)return '';const sb=l.subjects.find(x=>x.id===c.sub),t=sb&&sb.teachers[sec.id];return t&&t!=='NA'&&C.T.has(t)?t:''}
function plConf(){const m=new Map(),F=plF();plFirstLevels().forEach(l=>l.sections.forEach(s=>Object.entries(F.grid[s.id]||{}).forEach(([k,c])=>{const t=plCellTeacher(l,s,c);if(!t)return;const q=t+'|'+k;if(!m.has(q))m.set(q,[]);m.get(q).push(s.id)})));
const bad=new Set();m.forEach(a=>{if(a.length>1)a.forEach(x=>bad.add(x))});return {m,isBad:(sid,t,k)=>(m.get(t+'|'+k)||[]).length>1}}
function plGridHTML(l,s,mode){
const sl=plSlots(),g=plF().grid[s.id]||{},cf=plConf(),ed=can('edit')&&mode!=='print';
return `<table class="wkt" style="max-width:none"><thead><tr><th></th>${sl.map((x,i)=>`<th>${i+1}<div class="sub">${hhmm(x.s)}–${hhmm(x.e)}</div></th>`).join('')}</tr></thead><tbody>${QX_DAYS.map((d,di)=>`<tr><th>${d}</th>${(ed?sl.map((x,i)=>({i,n:1,k:di+'|'+x.s,c:g[di+'|'+x.s]||{}})):plSpans(l,s,g,sl,di)).map(({n,k,c})=>{const x={s:k.split('|')[1]},t=plCellTeacher(l,s,c),bad=t&&cf.isBad(s.id,t,k);
if(!ed)return `<td colspan="${n}" style="${bad?'background:#fde0dc':''}">${c.sub?esc((l.subjects.find(z=>z.id===c.sub)||{}).name||''):esc(c.txt||'')}${t?`<div class="sub">${esc(tName(t))}</div>`:''}</td>`;
return `<td style="${bad?'background:#fde0dc':c.sub||c.txt?'background:#eaf5e4':''};min-width:92px"><select class="in" style="width:100%;font-size:12px" data-chg="plCellSet" data-s="${s.id}" data-k="${k}"><option value=""></option>${l.subjects.map(sb=>`<option value="${sb.id}" ${c.sub===sb.id?'selected':''}>${esc(sb.name)}</option>`).join('')}<option value="~" ${c.txt?'selected':''}>${c.txt?esc(c.txt):'أخرى…'}</option></select>${t?`<div class="sub" style="font-size:11px">${esc(tName(t))}${bad?' ⚠':''}</div>`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table>`}
function plHoursBox(l,s){const g=plF().grid[s.id]||{},n={};Object.values(g).forEach(c=>{if(c.sub)n[c.sub]=(n[c.sub]||0)+1});
return `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${l.subjects.map(sb=>{const h=+sb.hours||0,a=n[sb.id]||0;if(!h&&!a)return '';const ok=a===h;
return `<span class="pill" style="${ok?'background:#e1f3da':a>h?'background:#fde0dc':'background:#fff3cd'};color:#111">${esc(sb.name)} ${a}/${h}</span>`}).join('')}</div>`}
function plFirstView(){
const F=plF(),ed=can('edit'),Ls=plFirstLevels(),sl=plSlots();
const lv=Ls.find(l=>l.id===UI.pl.lv)||Ls[0],sec=lv&&(lv.sections.find(s=>s.id===UI.pl.sec)||lv.sections[0]);
return `<div class="card"><div class="seg" style="display:flex;gap:6px;margin-bottom:8px">${Object.entries(PL_FK).map(([k,n])=>`<button class="btn ${(UI.pl.fk||'win')===k?'pri':''}" data-act="plFK" data-id="${k}">${k==='win'?'❄':k==='sep'?'🎒':'🌸'} ${n}</button>`).join('')}</div><div class="toolbar"><label>العنوان <input class="in" style="min-width:280px" data-chg="plFTitle" value="${esc(F.title)}"></label><label>يبدأ يوم <input class="in" type="date" data-chg="plFStart" value="${esc(F.start)}"></label></div>
<p class="sub" style="margin:8px 0 4px">المستويات التي لها برنامج في هذا الأسبوع:</p><div style="display:flex;gap:6px 16px;flex-wrap:wrap">${DB.levels.map(l=>`<label><input type="checkbox" data-chg="plFLv" data-id="${l.id}" ${F.levels.includes(l.id)?'checked':''}> ${esc(l.name)}</label>`).join('')}</div></div>
${!Ls.length?'<p class="sub">اختر مستوى واحداً على الأقل لتبدأ.</p>':`${apEdit(Ls,ed)}`}
<details class="card"><summary style="cursor:pointer"><b>⚙ توقيتات الحصص</b></summary><textarea class="in" rows="${sl.length+1}" style="width:100%;max-width:260px;direction:ltr;display:block" data-chg="plSlots">${sl.map(s=>s.s+'-'+s.e).join('\n')}</textarea></details>`}
function plRowsFlat(){const sl=plSlots(),g=plF().grid,R=[[plF().title+(plF().start?' — ابتداءً من '+fdt(plF().start):'')],[]];
plFirstLevels().forEach(l=>l.sections.forEach(s=>{R.push([l.name+' '+s.name+(s.branch?' ('+s.branch+')':'')]);R.push(['اليوم',...sl.map((x,i)=>(i+1)+' ('+hhmm(x.s)+'-'+hhmm(x.e)+')')]);
QX_DAYS.forEach((d,di)=>R.push([d,...plSpans(l,s,g[s.id]||{},sl,di).flatMap(({n,c})=>{const t=plCellTeacher(l,s,c),tx=c.sub?((l.subjects.find(z=>z.id===c.sub)||{}).name||'')+(t?' — '+tName(t):''):(c.txt||'');return [tx+(n>1?' (×'+n+' متتاليتان)':''),...Array(n-1).fill('«')]})]));R.push([])}));return R}
function plPrintHTML(){const F=plF();return plFirstLevels().map(l=>l.sections.map(s=>`<h3>${esc(l.name)} — ${esc(s.name)}${s.branch?' ('+esc(s.branch)+')':''}</h3>${plGridHTML(l,s,'print')}`).join('<div class="pb"></div>')).join('<div class="pb"></div>')}
function plTeacherPrint(){const sl=plSlots(),by=new Map();
plFirstLevels().forEach(l=>l.sections.forEach(s=>Object.entries(plF().grid[s.id]||{}).forEach(([k,c])=>{const t=plCellTeacher(l,s,c);if(!t)return;if(!by.has(t))by.set(t,[]);by.get(t).push({k,txt:(l.subjects.find(z=>z.id===c.sub)||{}).name+' — '+l.name+' '+s.name})})));
if(!by.size)return '';return [...by.entries()].sort((a,b)=>tName(a[0]).localeCompare(tName(b[0]),'ar')).map(([t,L])=>`<h3>${esc(tName(t))}</h3><table><thead><tr><th>اليوم</th>${sl.map((x,i)=>`<th>${i+1}</th>`).join('')}</tr></thead><tbody>${QX_DAYS.map((d,di)=>`<tr><th>${d}</th>${(()=>{const cells=sl.map(x=>L.filter(z=>z.k===di+'|'+x.s).map(z=>z.txt).join(' / ')),o=[];for(let i=0;i<cells.length;){let n=1;while(cells[i]&&cells[i+n]===cells[i])n++;o.push(`<td colspan="${n}">${esc(cells[i])}</td>`);i+=n}return o.join('')})()}</tr>`).join('')}</tbody></table>`).join('')}
function vPlanOld(){
const T=[['year','الخطة السنوية والفصلية'],['first','برنامج الأسبوع الأول']];
return `<div class="pagehead"><div><h1>الخطة والبرامج</h1><p class="sub" style="margin:0">الخطة السنوية والفصلية، وبرنامج الدراسة للأسبوع الأول بعد العطل.</p></div>
${UI.pl.tab==='year'||!UI.pl.tab?'':'<div class="acts"><button class="btn" data-act="plPrint">🖨 طباعة</button><button class="btn" data-act="plExport">⬇ تصدير Excel</button></div>'}</div>
<div class="tabs">${T.map(([k,n])=>`<button class="${k===UI.pl.tab?'on':''}" data-act="plTab" data-id="${k}">${n}</button>`).join('')}</div>${UI.pl.tab==='first'?plFirstView():UI.pl.tab==='tt'?plTTView():plYearView2()}`}
function plEvDlg(e){
const o=e||{type:'hol',name:'',from:'',to:'',note:'',aud:UI.pl.aud?[UI.pl.aud]:['adm','tea','stu']},oa=plAud(o);
modal(`<h3>${e?'تعديل':'إضافة'} حدث</h3><label>النوع<select class="in" id="peT">${Object.entries(PL_TYPES).map(([k,v])=>`<option value="${k}" ${o.type===k?'selected':''}>${v[0]}</option>`).join('')}</select></label>
<label>العنوان<input class="in" id="peN" value="${esc(o.name)}" placeholder="مثل: عطلة الخريف"></label><div class="row"><label>من<input class="in" type="date" id="peF" value="${esc(o.from)}"></label><label>إلى<input class="in" type="date" id="peE" value="${esc(o.to||'')}"></label></div>
<label>ملاحظة<input class="in" id="peO" value="${esc(o.note||'')}"></label><div><b style="font-size:13px">الفئات المعنية</b><div style="display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:4px">${Object.entries(PL_AUD).map(([k,v])=>`<label><input type="checkbox" class="peA" value="${k}" ${oa.includes(k)?'checked':''}> ${v[0]}</label>`).join('')}</div></div><div class="row"><button class="btn" id="peNo">إلغاء</button><button class="btn pri" id="peOk">حفظ</button></div>`);
$('#peNo').onclick=closeModal;$('#peOk').onclick=()=>{const v={type:$('#peT').value,name:$('#peN').value.trim(),from:$('#peF').value,to:$('#peE').value,note:$('#peO').value.trim(),aud:[...document.querySelectorAll('.peA:checked')].map(x=>x.value)};
if(!v.aud.length)return toast('اختر فئة واحدة على الأقل','warn');
if(!v.name||!v.from)return toast('أدخل العنوان وتاريخ البداية','warn');if(v.to&&v.to<v.from)return toast('تاريخ النهاية قبل البداية','warn');closeModal();
mutate('حدث في الخطة السنوية',v.name,()=>{if(e)Object.assign(e,v);else PL().events.push({id:uid('E'),...v})})}}
Object.assign(EXT.act,{
plTab(e){UI.pl.tab=e.dataset.id;render()},plSec(e){UI.pl.sec=e.dataset.id;render()},
plEvAdd(){plEvDlg()},plEvEdit(e){const x=PL().events.find(i=>i.id===e.dataset.id);if(x)plEvDlg(x)},
async plEvDel(e){const x=PL().events.find(i=>i.id===e.dataset.id);if(x&&await confirmDlg('حذف «'+x.name+'»؟','حذف'))mutate('حذف حدث','',()=>{PL().events=PL().events.filter(i=>i!==x)})},
plCopy(){const lv=plFirstLevels().find(l=>l.id===UI.pl.lv)||plFirstLevels()[0];const s=lv&&(lv.sections.find(x=>x.id===UI.pl.sec)||lv.sections[0]);if(!s)return;
mutate('نسخ برنامج القسم',lv.name,()=>{lv.sections.forEach(o=>{if(o!==s)plF().grid[o.id]=JSON.parse(JSON.stringify(plF().grid[s.id]||{}))})});toast('نُسخ إلى بقية الأقسام')},
async plClr(){const lv=plFirstLevels().find(l=>l.id===UI.pl.lv)||plFirstLevels()[0];const s=lv&&(lv.sections.find(x=>x.id===UI.pl.sec)||lv.sections[0]);if(s&&await confirmDlg('مسح برنامج هذا القسم؟','مسح'))mutate('مسح برنامج القسم',s.name,()=>{delete plF().grid[s.id]})},
plPrint(){if(UI.pl.tab==='first'){const b=plPrintHTML();if(!b)return toast('اختر مستويات وأدرج حصصاً','warn');printHTML(plF().title,b+(plTeacherPrint()?'<div class="pb"></div><h2>برنامج الأساتذة</h2>'+plTeacherPrint():''))}
else{const p=PL(),A=UI.pl.aud||'',ev=plEvFor(A).sort((x,y)=>(x.from||'').localeCompare(y.from||'')),LV=plLevelsFor(A),ac=Object.keys(PL_AUD).filter(k=>!A||k===A);
printHTML('الخطة السنوية والفصلية — '+DB.meta.year+(A?' — '+plAudName(A):''),`<h3>الثلاثيات</h3>${tbl(['الفصل','من','إلى','الأسابيع'],p.trims.map(t=>[t.name,fdt(t.from),fdt(t.to),plWeeks(t.from,t.to)]))}<h3>العطل والأحداث</h3>${tbl(['النوع','العنوان','الفئات','من','إلى','ملاحظة'],ev.map(e=>[(PL_TYPES[e.type]||PL_TYPES.oth)[0],e.name,plAud(e).map(x=>PL_AUD[x][0]).join('، '),fdt(e.from),e.to?fdt(e.to):'',e.note||'']))}<h3>خطة الفئات</h3>${tbl(['الفئة',...p.trims.map(t=>t.name)],ac.map(k=>[PL_AUD[k][0],...p.trims.map(t=>p.cells['A:'+k+'|'+t.id]||'')]))}${A==='adm'||A==='tea'?'':`<h3>الخطة حسب المستوى</h3>${tbl(['المستوى',...p.trims.map(t=>t.name)],LV.map(l=>[l.name,...p.trims.map(t=>p.cells[l.id+'|'+t.id]||'')]))}`}`)}},
plExport(){if(UI.pl.tab==='first'){if(!plFirstLevels().length)return toast('اختر مستويات أولاً','warn');exportRows(plRowsFlat(),'برنامج_الأسبوع_الأول_'+(UI.pl.fk==='spr'?'الربيع':UI.pl.fk==='sep'?'بداية_العام':'الشتاء'),'xls')}
else{const p=PL(),A=UI.pl.aud||'',ev=plEvFor(A),LV=plLevelsFor(A),ac=Object.keys(PL_AUD).filter(k=>!A||k===A);
const R=[['الخطة السنوية والفصلية '+DB.meta.year+(A?' — '+plAudName(A):'')],[],['الثلاثيات'],['الفصل','من','إلى','الأسابيع'],...p.trims.map(t=>[t.name,t.from,t.to,plWeeks(t.from,t.to)]),[],['العطل والأحداث'],['النوع','العنوان','الفئات','من','إلى','ملاحظة'],...ev.map(e=>[(PL_TYPES[e.type]||PL_TYPES.oth)[0],e.name,plAud(e).map(x=>PL_AUD[x][0]).join('، '),e.from,e.to||'',e.note||'']),[],['خطة الفئات'],['الفئة',...p.trims.map(t=>t.name)],...ac.map(k=>[PL_AUD[k][0],...p.trims.map(t=>p.cells['A:'+k+'|'+t.id]||'')])];
if(A!=='adm'&&A!=='tea')R.push([],['الخطة حسب المستوى'],['المستوى',...p.trims.map(t=>t.name)],...LV.map(l=>[l.name,...p.trims.map(t=>p.cells[l.id+'|'+t.id]||'')]));
exportRows(R,'الخطة_السنوية_والفصلية'+(A?'_'+PL_AUD[A][0].replace(/\s/g,'_'):''),'xls')}}});
Object.assign(EXT.chg,{
plAud(e){UI.pl.aud=e.value;render()},
plCert(e){mutate('مستويات الشهادة','',()=>{const p=PL();p.cert=p.cert||{};const k=e.dataset.k;if(!Array.isArray(p.cert[k]))p.cert[k]=plCert(k).map(l=>l.id);const a=p.cert[k],i=a.indexOf(e.dataset.id);if(e.checked&&i<0)a.push(e.dataset.id);if(!e.checked&&i>=0)a.splice(i,1)})},
plTrim(e){const t=PL().trims.find(x=>x.id===e.dataset.id),f=e.dataset.f;if(t)mutate('تعديل ثلاثي',t.name,()=>{t[f]=e.value})},
plCell(e){mutate('خطة مستوى','',()=>{PL().cells[e.dataset.k]=e.value},{rerender:false})},
plFTitle(e){mutate('عنوان البرنامج','',()=>{plF().title=e.value.trim()||plFDef(UI.pl.fk||'win').title},{rerender:false})},
plFStart(e){mutate('تاريخ البرنامج','',()=>{plF().start=e.value})},
plFLv(e){mutate('مستويات البرنامج','',()=>{const a=plF().levels,i=a.indexOf(e.dataset.id);if(e.checked&&i<0)a.push(e.dataset.id);if(!e.checked&&i>=0)a.splice(i,1)})},
plLv(e){UI.pl.lv=e.value;UI.pl.sec='';render()},
plCellSet(e){const s=e.dataset.s,k=e.dataset.k;let v=e.value,txt='';if(v==='~'){txt=(prompt('اكتب النشاط (مثل: استقبال، تقويم تشخيصي)')||'').trim();if(!txt){render();return}v=''}
mutate('حصة في برنامج الأسبوع الأول','',()=>{const g=(plF().grid[s]=plF().grid[s]||{});if(!v&&!txt)delete g[k];else g[k]=txt?{txt}:{sub:v}})},
plSlots(e){const L=e.value.split(/\n/).map(x=>x.match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/)).filter(Boolean).map(m=>({s:pad2(m[1])+':'+m[2],e:pad2(m[3])+':'+m[4]}));
if(!L.length){render();return toast('صيغة غير صالحة','bad')}mutate('حصص البرنامج','',()=>{PL().slots=L})}});
Object.assign(EXT.act,{plFK(e){UI.pl.fk=e.dataset.id;UI.pl.lv='';UI.pl.sec='';render()}});
function ttQP(s){s=s.replace(/=\r?\n/g,'');const b=[];for(let i=0;i<s.length;i++){const c=s[i];if(c==='='&&/^[0-9A-Fa-f]{2}$/.test(s.substr(i+1,2))){b.push(parseInt(s.substr(i+1,2),16));i+=2}else if(s.charCodeAt(i)<128)b.push(s.charCodeAt(i));else{const cp=s.codePointAt(i);if(cp>65535)i++;new TextEncoder().encode(String.fromCodePoint(cp)).forEach(x=>b.push(x))}}return new TextDecoder('utf-8').decode(new Uint8Array(b))}
async function ttReadHtml(f){let t=await f.text();
if(/^\s*(MIME-Version|Content-Type|From:)/i.test(t)){
const cut=t.search(/\r?\n\r?\n/),head=t.slice(0,cut);let hdr=head,body=t.slice(cut).replace(/^\s+/,'');
const bm=head.match(/boundary="?([^"\s;]+)"?/i);
if(bm){const parts=t.split('--'+bm[1]);const hp=parts.find(p=>/Content-Type:\s*text\/html/i.test(p));if(hp){const c2=hp.search(/\r?\n\r?\n/);hdr=hp.slice(0,c2);body=hp.slice(c2).replace(/^\s+/,'')}}
t=/quoted-printable/i.test(hdr)?ttQP(body):/base64/i.test(hdr)?new TextDecoder().decode(Uint8Array.from(atob(body.replace(/\s/g,'')),c=>c.charCodeAt(0))):body}
return t}
function ttTable(html){const d=new DOMParser().parseFromString(html,'text/html'),tb=d.querySelector('table');if(!tb)return null;
const R=[...tb.rows].map(r=>[...r.cells].map(c=>{const cl=c.cloneNode(true);cl.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));
return {span:c.colSpan||1,lines:cl.textContent.split('\n').map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean)}}));return R}
const ttT=c=>c?c.lines.join(' '):'';
function ttParse(R){
if(!R||R.length<3)return null;const h0=R[0].slice(1),h1=R[1];const first=ttT(h1[0]);
const kind=/الشعبة|القسم/.test(first)?'cls':/المعلم|الاستاذ|الأستاذ/.test(first)?'tea':null;if(!kind)return null;
const col=[];let c=1;h0.forEach(x=>{const di=dayOf(ttT(x));for(let i=0;i<x.span;i++){col[c+i]={d:di}}c+=x.span});
h1.forEach((x,i)=>{if(i>0){const m=ttT(x).match(/(\d+)/);col[i]={...(col[i]||{}),p:m?+m[1]:null}}});
const rows=R.slice(2).filter(r=>r.length>1&&ttT(r[0])).map(r=>({label:ttT(r[0]),cells:r.slice(1).map((x,i)=>({d:col[i+1]&&col[i+1].d,p:col[i+1]&&col[i+1].p,l:x.lines})).filter(x=>x.d>=0&&x.p&&x.l.length)}));
return {kind,rows}}
const ttBr=()=>{const m={};(ecfg().branches||[]).forEach(b=>{const n=norm(b).replace(/^ال/,'');if(n)m[n[0]]=b});return m};
function ttStripBr(s){s=String(s||'').trim();const m=ttBr(),x=s.match(/^(.+?)[\s\-–\/_.،,]*[(\[]?\s*([^\s\-–\/_.،,()\[\]])\s*[)\]]?$/);
if(x&&m[norm(x[2])]&&/[\s\-–\/_.(\[]/.test(s.slice(x[1].length,s.length-x[2].length))&&norm(x[1]))return {s:x[1].trim(),br:m[norm(x[2])]};return {s:s,br:null}}
function ttClass(label){const codes=ttBr(),w=norm(String(label).replace(/[()\[\]\-–\/_.،,]+/g,' ')).split(' ').filter(Boolean);let br=null;
if(w.length>1&&codes[w[w.length-1]]){br=codes[w[w.length-1]];w.pop()}
const near=(x,y)=>{if(x===y)return true;if(x.length<3||y.length<3||Math.max(x.length,y.length)<4||Math.abs(x.length-y.length)>1)return false;const [a,b]=x.length>=y.length?[x,y]:[y,x];if(a.length===b.length)return false;for(let i=0;i<a.length;i++)if(a.slice(0,i)+a.slice(i+1)===b)return true;return false};
const ks=a=>new Set(tk2(String(a).split(' ').map(x=>x.replace(/^ال(?=.{3,})/,'')).join(' ')).filter(x=>x!==ak('سنه')&&x!==ak('السنه'))),eq=(a,b)=>a.size===b.size&&[...a].every(x=>[...b].some(y=>near(x,y)));
const sn=w[w.length-1],lv=ks(w.slice(0,-1).join(' ')),al=LET[sn];
for(const l of DB.levels){if(eq(ks(l.name),lv)){const s=l.sections.find(s=>{const n=norm(s.name).trim();return (n===sn||(al&&LET[n]===al))&&(!br||!s.branch||s.branch===br)});if(s)return {l,s}}}
const whole=ks(w.join(' '));for(const l of DB.levels){if(eq(ks(l.name),whole)&&l.sections.length===1)return {l,s:l.sections[0]}}
return null}
function ttFM(F,rest){let ri=0,rem=null;
for(const f of F){let ok=false;
while(true){const tk=rem!==null?rem:rest[ri];if(tk===undefined)return false;
if(tk===f){ok=true;rem=null;ri++;break}
if(f.length===1&&rem===null&&tk.startsWith(f)){ok=true;ri++;break}
if(tk.length>f.length&&tk.startsWith(f)){ok=true;rem=tk.slice(f.length);break}
if(rem!==null)return false;ri++}
if(!ok)return false}
return true}
function ttTeacher(short){const w=norm(short).split(' ').filter(Boolean);if(w.length<2)return [];const P=w[w.length-1],F=w.slice(0,-1),out=[];
C.T.forEach(t=>{const tk=norm(t.name).split(' ').filter(Boolean);if(tk.length<2)return;
const tryFam=fi=>{const fam=tk[fi];if(!fam.startsWith(P)&&!fam.replace(/^ال/,'').startsWith(P))return 0;const rest=tk.filter((_,i)=>i!==fi);return ttFM(F,rest)?(fam===P?3:2):0};
const s=Math.max(tryFam(0),tryFam(tk.length-1));if(s)out.push({id:t.id,s})});
const b=Math.max(0,...out.map(x=>x.s));return out.filter(x=>x.s===b).map(x=>x.id)}
function ttSubj(l,t){const nn=norm(t).replace(/^ال/,'');return l.subjects.find(x=>{const y=norm(x.name).replace(/^ال/,'');return y&&nn&&(y===nn||y.includes(nn)||nn.includes(y))})}
function ttPlan(S){
const sl=qslots(),key=(d,p)=>sl[p-1]?d+'|'+sl[p-1].s:null,P={secs:{},ass:{},classes:{},unCls:new Set(),unT:new Map(),subj:new Map(),nSess:0,nAss:0,short:new Set(),skip:0,br:new Map()};
const addBr=(t,b)=>{b=String(b||'').trim();if(!t||!b)return;if(!P.br.has(t))P.br.set(t,new Set());P.br.get(t).add(b)};
const cm=new Map();const cls=l=>{if(!cm.has(l))cm.set(l,ttClass(l));return cm.get(l)};
const pairs=new Map(),addp=(sn,lab,sub)=>{const m=cls(lab);if(!m)return;const sb=ttSubj(m.l,sub);if(!sb)return;if(!pairs.has(sn))pairs.set(sn,[]);pairs.get(sn).push([m.s.id,sb])};
if(S.cls)S.cls.rows.forEach(r=>r.cells.forEach(c=>{if(c.l.length>1)c.l[0].split(/[,،]/).forEach(n=>addp(n.trim(),r.label,ttStripBr(c.l[1]).s))}));
if(S.tea)S.tea.rows.forEach(r=>r.cells.forEach(c=>{if(c.l[1])addp(r.label,c.l[1],ttStripBr(c.l[0]).s)}));
const tid=sn=>{if(S.map[sn])return S.map[sn];const c=ttTeacher(sn);if(c.length===1)return c[0];
if(c.length>1){const sc=c.map(id=>[id,(pairs.get(sn)||[]).filter(([sid,sb])=>sb.teachers[sid]===id).length]).sort((a,b)=>b[1]-a[1]);if(sc[0][1]>0&&sc[0][1]>sc[1][1])return sc[0][0]}
P.unT.set(sn,c);return null};
const src=S.cls||S.tea;
if(S.cls){S.cls.rows.forEach(r=>{const m=cls(r.label);if(!m){P.unCls.add(r.label);return}
r.cells.forEach(c=>{const k=key(c.d,c.p);if(!k){P.skip++;return}const t=c.l[0]||'',sub=ttStripBr(c.l[1]||c.l[0]||'').s;
const names=c.l.length>1?t.split(/[,،]/).map(x=>x.trim()).filter(Boolean):[];
const ids=names.map(n=>{P.short.add(n);return tid(n)}).filter(Boolean);
(P.classes[m.s.id]=P.classes[m.s.id]||{})[k]={s:sub,t:ids};ids.forEach(t=>addBr(t,m.s.branch));
P.subj.set(sub,(P.subj.get(sub)||0)+1);if(S.sel.has(sub)){(P.secs[m.s.id]=P.secs[m.s.id]||{})[k]=1;P.nSess++}})})}
if(S.tea){S.tea.rows.forEach(r=>{P.short.add(r.label);const id=tid(r.label);
r.cells.forEach(c=>{const k=key(c.d,c.p);if(!k)return;const a=ttStripBr(c.l[0]);
if(/^مساعد/.test(norm(a.s))){if(id){(P.ass[id]=P.ass[id]||{})[k]=a.br||1;if(typeof (a.br||1)==='string')addBr(id,a.br);P.nAss++}return}
if(!S.cls&&c.l[1]){const m=cls(c.l[1]);if(!m){P.unCls.add(c.l[1]);return}P.subj.set(a.s,(P.subj.get(a.s)||0)+1);
(P.classes[m.s.id]=P.classes[m.s.id]||{})[k]={s:a.s,t:id?[id]:[]};if(id)addBr(id,m.s.branch);if(S.sel.has(a.s)){(P.secs[m.s.id]=P.secs[m.s.id]||{})[k]=1;P.nSess++}}})})}
return P}
async function ttLoad(files){const S={cls:null,tea:null};
for(const f of files){let R;if(/\.xlsx$/i.test(f.name)){const sh=await xlsxRead(await f.arrayBuffer());R=sh[0].rows.map(r=>r.map(x=>({span:1,lines:String(x).split('\n').map(y=>y.trim()).filter(Boolean)})))}
else R=ttTable(await ttReadHtml(f));const p=ttParse(R);if(!p)throw new Error('الملف «'+f.name+'» ليس Classes_Summary ولا Teachers_Summary');S[p.kind]=p}
return S}
function ttQSet(){const q=new Set(qxAssist());DB.levels.forEach(l=>l.sections.forEach(sec=>qxOwn(l,sec).forEach(t=>q.add(t))));
C.T.forEach((t,id)=>{if(t.active!==false&&(t.assistQ||/قران|ترتيل|تجويد|حفظ/.test(norm((t.specialty||'')+' '+(t.status||'')))))q.add(id)});return q}
function ttQOpts(c,cur){const Q=ttQSet(),srt=(a,b)=>tName(a).localeCompare(tName(b),'ar'),first=c.filter(x=>C.T.has(x)),all=[...C.T.keys()].filter(id=>C.T.get(id).active!==false);
const qs=[...Q].filter(x=>!first.includes(x)&&all.includes(x)).sort(srt),os=all.filter(x=>!Q.has(x)&&!first.includes(x)).sort(srt);
const o=id=>`<option value="${id}" ${cur===id?'selected':''}>${esc(tName(id))}${tBrs(C.T.get(id)).length?' ('+tBrs(C.T.get(id)).join('، ')+')':''}</option>`,g=(l,a)=>a.length?`<optgroup label="${l} (${a.length})">${a.map(o).join('')}</optgroup>`:'';
return g('الأقرب إلى الاختصار',first)+g('أساتذة القرآن والترتيل والمساعدات',qs)+g('أساتذة المواد الأخرى',os)}
function ttImpDlg(){
const S={cls:null,tea:null,map:{...((PL().tt||{}).map||{})},sel:new Set()};let P=null;
const nm=id=>tName(id);
const draw=()=>{P=(S.cls||S.tea)?ttPlan(S):null;
modal(`<h3>📥 استيراد البرنامج الأسبوعي من ملفي Summary</h3>
<p class="sub">اختر الملفين معاً (Classes_Summary و Teachers_Summary) من برنامج التوقيت. يُستبدل البرنامج الأسبوعي كاملاً بما فيهما.</p>
<input type="file" id="ttF" multiple accept=".xls,.xlsx,.htm,.html"> <span class="sub" id="ttSt">${S.cls?'✓ ملف الأقسام ':''}${S.tea?'✓ ملف الأساتذة':''}</span>
${P?`<div style="margin-top:8px"><b>${P.nSess} حصة قرآن · ${Object.keys(P.secs).length} قسم · ${P.nAss} خانة مساعدة · ${Object.keys(P.ass).length} مساعدة</b>
<div class="sub">${[...P.br.values()].filter(x=>x.size>1).length?'👥 يدرّسون في الفرعين معاً: '+[...P.br].filter(([t,x])=>x.size>1).map(([t])=>esc(tName(t))).slice(0,6).join(' ؛ ')+' — يُضاف الفرعان إلى بطاقاتهم تلقائياً<br>':''}أقسام البرنامج الرسمي المتعرَّف عليها: ${Object.keys(P.classes).length}${P.unCls.size?` — <span style="color:#b3261e">لم تُطابَق ${P.unCls.size}: ${[...P.unCls].slice(0,5).map(esc).join(' ؛ ')}</span>`:''}</div>
<details open><summary class="sub" style="cursor:pointer">أي المواد تُعدّ «حصة قرآن» لإجراء الامتحان؟</summary><div style="display:flex;flex-wrap:wrap;gap:4px 14px;margin:6px 0">${[...P.subj.entries()].sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<label><input type="checkbox" class="tt-s" data-s="${esc(s)}" ${S.sel.has(s)?'checked':''}> ${esc(s)} (${n})</label>`).join('')}</div></details>
${P.unT.size?`<details open><summary class="sub" style="cursor:pointer;color:#b3261e">أساتذة لم يُحدَّدوا تلقائياً (${P.unT.size}) — اختر الأستاذ المقابل</summary><div style="max-height:22vh;overflow:auto">${[...P.unT].map(([sn,c])=>`<div style="display:flex;gap:8px;align-items:center;margin:3px 0"><b style="min-width:120px">${esc(sn)}</b><select class="in tt-m" data-s="${esc(sn)}" style="flex:1"><option value="">— تجاهل —</option>${ttQOpts(c,S.map[sn])}</select></div>`).join('')}</div></details>`:'<div class="sub">كل الأساتذة طُوبقوا ✓</div>'}</div>`:''}
<div class="row"><button class="btn" id="ttNo">إغلاق</button><button class="btn pri" id="ttOk" ${P&&(P.nSess||P.nAss)?'':'disabled'}>تطبيق</button></div>`);
$('#ttNo').onclick=closeModal;
$('#ttF').onchange=async e=>{const fs=[...e.target.files];if(!fs.length)return;$('#ttSt').textContent='جارٍ القراءة…';
try{const r=await ttLoad(fs);if(r.cls)S.cls=r.cls;if(r.tea)S.tea=r.tea;
const subs=new Set();[S.cls,S.tea].filter(Boolean).forEach(x=>x.rows.forEach(r=>r.cells.forEach(c=>{const s=x.kind==='cls'?ttStripBr(c.l[1]||'').s:ttStripBr(c.l[0]).s;if(s)subs.add(s)})));
S.sel=new Set([...subs].filter(s=>norm(s).includes(norm(qcfg().keyword||'القرآن'))&&!/^قسم/.test(norm(s))));draw()}catch(err){$('#ttSt').textContent='';toast(err.message||'تعذّرت القراءة','bad')}};
document.querySelectorAll('.tt-s').forEach(c=>c.onchange=()=>{c.checked?S.sel.add(c.dataset.s):S.sel.delete(c.dataset.s);const y=document.querySelector('#modalBox').scrollTop;draw()});
document.querySelectorAll('.tt-m').forEach(s=>s.onchange=()=>{if(s.value)S.map[s.dataset.s]=s.value;else delete S.map[s.dataset.s];draw()});
$('#ttOk').onclick=()=>{if(!P)return;closeModal();
mutate('استيراد البرنامج الأسبوعي من Summary',P.nSess+' حصة قرآن · '+P.nAss+' مساعدة',()=>{
wk().secs=P.secs;wk().ass=P.ass;P.br.forEach((set,t)=>{const T=C.T.get(t);if(!T)return;const o=DB.teachers.find(x=>x.id===t);if(!o)return;const u=[...new Set([...tBrs(o),...set])],B=(DB.exams&&DB.exams.cfg.branches)||[];u.sort((a,b)=>B.indexOf(a)-B.indexOf(b));o.branch=u.join('، ')});PL().tt={classes:P.classes,map:S.map,imported:new Date().toISOString().slice(0,10)}});
toast('تم استيراد البرنامج الأسبوعي ('+P.nSess+' حصة قرآن، '+Object.keys(P.ass).length+' مساعدة)')}};
draw()}
function plTTView(){const T=PL().tt;
if(!T||!T.imported)return `<div class="card"><p>لم يُستورد البرنامج الأسبوعي الرسمي بعد.</p><button class="btn pri" data-act="ttImp">📥 استيراد من ملفي Summary</button></div>`;
const secs=DB.levels.flatMap(l=>l.sections.filter(s=>T.classes[s.id]).map(s=>({l,s}))),cur=secs.find(x=>x.s.id===UI.pl.tsec)||secs[0],sl=qslots();
return `<div class="card"><div class="toolbar"><button class="btn pri" data-act="ttImp">📥 تحديث من ملفين جديدين</button><span class="sub">آخر استيراد: ${esc(fdt(T.imported))} · ${secs.length} قسم</span></div>
${cur?`<select class="in" data-chg="plTSec" style="min-width:300px">${secs.map(x=>`<option value="${x.s.id}" ${x===cur?'selected':''}>${esc(x.l.name+' '+x.s.name+(x.s.branch?' ('+x.s.branch+')':''))}</option>`).join('')}</select>
<div style="overflow:auto;margin-top:8px"><table class="wkt" style="max-width:none"><thead><tr><th></th>${sl.map((x,i)=>`<th>${i+1}<div class="sub">${hhmm(x.s)}–${hhmm(x.e)}</div></th>`).join('')}</tr></thead><tbody>${QX_DAYS.map((d,di)=>`<tr><th>${d}</th>${sl.map(x=>{const c=T.classes[cur.s.id][di+'|'+x.s];return `<td${UI.pl.ttEd&&can('edit')?` class="ttc" data-act="ttCell" data-d="${di}" data-s="${x.s}" title="اضغط للتعديل"`:''}>${c?`${esc(c.s)}<div class="sub">${c.t.map(t=>esc(tName(t))).join(' / ')}</div>`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`:''}</div>`}
function plFromTT(){const T=PL().tt;if(!T||!T.imported)return toast('استورد البرنامج الأسبوعي الرسمي أولاً','warn');
const Ls=plFirstLevels();if(!Ls.length)return toast('اختر المستويات أولاً','warn');let n=0;
mutate('ملء برنامج الأسبوع الأول من الرسمي','',()=>{Ls.forEach(l=>l.sections.forEach(s=>{const src=T.classes[s.id];if(!src)return;const g={};
Object.entries(src).forEach(([k,c])=>{const sb=ttSubj(l,c.s);g[k]=sb?{sub:sb.id}:{txt:c.s};n++});plF().grid[s.id]=g}))});
toast('مُلئت '+n+' خانة — عدّلها كما تشاء')}
Object.assign(EXT.act,{ttImp(){ttImpDlg()},plFromTT(){plFromTT()}});
Object.assign(EXT.chg,{plTSec(e){UI.pl.tsec=e.value;render()}});
const PL_CHIPS=[['عطلة الخريف','hol',['adm','tea','stu']],['عطلة الشتاء','hol',['adm','tea','stu']],['عطلة الربيع','hol',['adm','tea','stu']],['اختبارات الفصل الأول','exam',['tea','stu']],['اختبارات الفصل الثاني','exam',['tea','stu']],['اختبارات الفصل الثالث','exam',['tea','stu']],['مجالس الأقسام','eval',['adm','tea']],['اجتماع أولياء','act',['adm','tea','stu']],['امتحان BEM','exam',['bem']],['امتحان BAC','exam',['bac']]];
const PL_TKEYS=Object.keys(PL_TYPES),PL_AKEYS=Object.keys(PL_AUD);
function plD(v){let s=String(v==null?'':v).trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));if(!s)return '';let y,m,d,x;
if(x=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/)){y=+x[1];m=+x[2];d=+x[3]}
else if(x=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/)){d=+x[1];m=+x[2];y=+x[3]}
else if(/^\d{5}(\.\d+)?$/.test(s)){const t=new Date(Date.UTC(1899,11,30)+Math.floor(+s)*864e5);y=t.getUTCFullYear();m=t.getUTCMonth()+1;d=t.getUTCDate()}
else return null;
const t=new Date(y,m-1,d);if(t.getFullYear()!==y||t.getMonth()!==m-1||t.getDate()!==d)return null;return y+'-'+pad2(m)+'-'+pad2(d)}
const plTrimOf=d=>{const t=PL().trims.find(t=>t.from&&t.to&&d>=t.from&&d<=t.to);return t?t.name:''};
const plDays=(a,b)=>a&&b&&b>=a?Math.round((pdate(b)-pdate(a))/864e5)+1:(a?1:'');
const plSorted=a=>plEvFor(a).sort((x,y)=>(x.from||'').localeCompare(y.from||''));
function plGroups(a){const p=PL(),o=[{name:PL_AUD[a][0],key:'A:'+a+'|'}];plLevelsFor(a).forEach(l=>{if(a!=='adm'&&a!=='tea')o.push({name:l.name,key:l.id+'|'})});return o}
function plYearView2(){
const p=PL(),ed=can('edit'),A=UI.pl.aud||'',ev=plSorted(A),LV=plLevelsFor(A),Q=UI.pl.q||{type:'hol',aud:A?[A]:['adm','tea','stu']};
const seg=[['','الكل'],...PL_AKEYS.map(k=>[k,PL_AUD[k][0]])];
return `<div class="card"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
<div><h3 style="margin:0">الخطة السنوية والفصلية ${DB.meta.year?'— '+esc(DB.meta.year):''}</h3><p class="sub" style="margin:4px 0 0">٣ خطوات: ① حدّد تواريخ الثلاثيات ② أضف العطل والاختبارات والأحداث لكل فئة ③ اكتب محاور كل ثلاثي.</p></div>
<div class="acts">${ed?'<button class="btn" data-act="plImp">⬆ استيراد من Excel</button>':''}<button class="btn" data-act="plTpl">📄 قالب الاستيراد</button><button class="btn" data-act="plExport">⬇ تصدير…</button><button class="btn" data-act="plPrint">🖨 طباعة…</button></div></div>
<div class="seg" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px"><span class="sub" style="align-self:center">عرض خطة:</span>${seg.map(([k,n])=>`<button class="btn sm ${A===k?'pri':''}" data-act="plAudSet" data-id="${k}">${esc(n)}</button>`).join('')}</div>
${A==='bac'||A==='bem'?'<p class="sub" style="margin:6px 0 0">تشمل أحداث الطالبات العامة وأحداث هذه الفئة.</p>':''}</div>
<div class="card"><h3>① الثلاثيات</h3><div class="tbl"><table><thead><tr><th>الفصل</th><th>من</th><th>إلى</th><th>الأسابيع</th></tr></thead><tbody>${p.trims.map(t=>`<tr><td><input class="in" style="width:150px" data-chg="plTrim" data-id="${t.id}" data-f="name" value="${esc(t.name)}"></td>
<td><input class="in" type="date" data-chg="plTrim" data-id="${t.id}" data-f="from" value="${esc(t.from)}"></td><td><input class="in" type="date" data-chg="plTrim" data-id="${t.id}" data-f="to" value="${esc(t.to)}"></td><td class="num">${plWeeks(t.from,t.to)}</td></tr>`).join('')}</tbody></table></div></div>
<div class="card"><h3>② العطل والاختبارات والأحداث${A?' — '+esc(PL_AUD[A][0]):''}</h3>
${ed?`<div style="background:var(--accent-2);border-radius:10px;padding:10px;margin-bottom:10px"><div class="sub" style="margin-bottom:6px">إضافة سريعة — اضغط عنواناً جاهزاً أو اكتب عنوانك:</div>
<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${PL_CHIPS.map(([n,ty,au],i)=>`<button type="button" class="btn sm" data-act="plChip" data-i="${i}">${esc(n)}</button>`).join('')}</div>
<div class="toolbar" style="margin:0;align-items:end"><label>النوع<select class="in" id="pqT">${PL_TKEYS.map(k=>`<option value="${k}" ${Q.type===k?'selected':''}>${PL_TYPES[k][0]}</option>`).join('')}</select></label>
<label style="flex:1;min-width:200px">العنوان<input class="in" id="pqN" style="width:100%" placeholder="مثل: عطلة الخريف"></label><label>من<input class="in" type="date" id="pqF"></label><label>إلى (اختياري)<input class="in" type="date" id="pqE"></label>
<button class="btn pri" data-act="plQuick">＋ أضف</button></div>
<div style="display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:8px"><b class="sub">الفئات:</b>${PL_AKEYS.map(k=>`<label><input type="checkbox" class="pqA" value="${k}" ${Q.aud.includes(k)?'checked':''}> ${PL_AUD[k][0]}</label>`).join('')}</div></div>`:''}
${ev.length?`<div class="tbl"><table><thead><tr><th>النوع</th><th>العنوان</th><th>الفئات</th><th>من</th><th>إلى</th><th>الأيام</th><th>الفصل</th><th>ملاحظة</th><th></th></tr></thead><tbody>${ev.map(e=>`<tr><td><span class="pill" style="background:${(PL_TYPES[e.type]||PL_TYPES.oth)[1]};color:#111">${(PL_TYPES[e.type]||PL_TYPES.oth)[0]}</span></td><td>${esc(e.name)}</td><td>${plAudPills(e)}</td><td>${esc(fdt(e.from))}</td><td>${esc(e.to?fdt(e.to):'')}</td><td class="num">${plDays(e.from,e.to)}</td><td>${esc(plTrimOf(e.from))}</td><td>${esc(e.note||'')}</td>
<td class="noprint" style="white-space:nowrap">${ed?`<button class="btn sm" data-act="plEvEdit" data-id="${e.id}">✎</button> <button class="btn sm bad" data-act="plEvDel" data-id="${e.id}">✕</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="sub">لا أحداث لهذه الفئة بعد.</p>'}</div>
<div class="card"><h3>③ محاور الخطة لكل ثلاثي${A?' — '+esc(PL_AUD[A][0]):''}</h3>${plAudCells(A)}
${A==='adm'||A==='tea'?'':`<h4 style="margin:14px 0 6px">حسب المستوى${A==='bac'||A==='bem'?' — '+esc(PL_AUD[A][0]):''}</h4>${LV.length?`<div class="tbl"><table><thead><tr><th>المستوى</th>${p.trims.map(t=>`<th>${esc(t.name)}</th>`).join('')}</tr></thead><tbody>${LV.map(l=>`<tr><td><b>${esc(l.name)}</b></td>${p.trims.map(t=>`<td><textarea class="in" rows="3" style="width:100%;min-width:170px" data-chg="plCell" data-k="${l.id}|${t.id}">${esc(p.cells[l.id+'|'+t.id]||'')}</textarea></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="sub">لم تُحدَّد مستويات هذه الشهادة — اضبطها من «مستويات الشهادة» أسفل.</p>'}`}</div>
<div class="card"><h3>الخريطة الزمنية للسنة</h3>${plTimeline(ev)}</div>
<details class="card"><summary style="cursor:pointer"><b>⚙ مستويات سنوات الشهادة (BAC / BEM)</b></summary><div class="sub" style="margin:6px 0">حُدِّدت تلقائياً (الثالثة ثانوي = BAC، الرابعة متوسط = BEM). عدّلها عند الحاجة.</div>
${['bac','bem'].map(k=>`<div style="margin:6px 0"><b>${PL_AUD[k][0]}:</b> ${DB.levels.map(l=>`<label style="margin-inline-end:12px"><input type="checkbox" data-chg="plCert" data-k="${k}" data-id="${l.id}" ${plCert(k).includes(l)?'checked':''}> ${esc(l.name)}</label>`).join('')}</div>`).join('')}</details>`}
function plAudSheet(wb,o,notes,a){
const p=PL(),th=THEMES[o.theme]||THEMES.blue,bd='9AA5B1',N=6,dark=o.theme==='mono'?'000000':th.h;
const sh=wb.addSheet(PL_AUD[a][0],{tab:PL_AUD[a][1]});sh.orient='portrait';sh.widths=[18,36,17,17,10,34];
let r=xBanner(wb,sh,N,'الخطة السنوية والفصلية — '+PL_AUD[a][0],'السنة الدراسية '+(DB.meta.year||''),o,th);
const H={b:1,c:'FFFFFF',bg:dark,bd,al:'c',wrap:1,sz:11},C={bd,al:'c',wrap:1,sz:11},L={bd,wrap:1,sz:11},sec=t=>{sh.box(r,1,r,N,t,{b:1,sz:13,c:dark,al:'r'});sh.h(r,24);r++};
sec('الثلاثيات');sh.box(r,1,r,2,'الفصل',H);sh.set(r,3,'من',H);sh.set(r,4,'إلى',H);sh.box(r,5,r,6,'الأسابيع',H);sh.h(r,22);r++;
p.trims.forEach(t=>{sh.box(r,1,r,2,t.name,{...C,b:1,bg:th.l});sh.set(r,3,t.from?fdt(t.from):'',C);sh.set(r,4,t.to?fdt(t.to):'',C);sh.box(r,5,r,6,plWeeks(t.from,t.to),C);sh.h(r,20);r++});
r++;sec('العطل والاختبارات والأحداث');['النوع','العنوان','من','إلى','الأيام','ملاحظة'].forEach((t,i)=>sh.set(r,i+1,t,H));sh.h(r,22);r++;
const ev=plSorted(a);if(!ev.length){sh.box(r,1,r,N,'لا أحداث مسجّلة لهذه الفئة',{...C,c:'7F7F7F'});r++}
ev.forEach(e=>{const ty=PL_TYPES[e.type]||PL_TYPES.oth;sh.set(r,1,ty[0],{...C,b:1,bg:hx(ty[1])});sh.set(r,2,e.name,L);sh.set(r,3,fdt(e.from),C);sh.set(r,4,e.to?fdt(e.to):'',C);sh.set(r,5,plDays(e.from,e.to),C);sh.set(r,6,e.note||'',L);sh.h(r,20);r++});
const G=plGroups(a).map(g=>({...g,T:p.trims.map(t=>[t.name,p.cells[g.key.replace(/\|$/,'')+'|'+t.id]||''])})).filter(g=>g.T.some(x=>x[1]));
if(G.length){r++;sec('محاور الخطة لكل ثلاثي');G.forEach(g=>{sh.box(r,1,r,N,g.name,{b:1,bg:th.l,bd,al:'r'});sh.h(r,20);r++;
g.T.forEach(([tn,tx])=>{sh.box(r,1,r,2,tn,{...C,b:1});sh.box(r,3,r,N,tx,{...L,va:'t'});sh.h(r,Math.max(22,Math.ceil(String(tx).length/70+String(tx).split('\n').length-1)*16+8));r++})})}
xFooter(sh,r+1,N,o,notes);return sh}
function plAudHTML(a){const p=PL(),ev=plSorted(a),G=plGroups(a).map(g=>({...g,T:p.trims.map(t=>[t.name,p.cells[g.key.replace(/\|$/,'')+'|'+t.id]||''])})).filter(g=>g.T.some(x=>x[1]));
return `<h2 style="text-align:center">${esc(PL_AUD[a][0])}</h2><h3>الثلاثيات</h3>${tbl(['الفصل','من','إلى','الأسابيع'],p.trims.map(t=>[t.name,t.from?fdt(t.from):'',t.to?fdt(t.to):'',plWeeks(t.from,t.to)]))}<h3>العطل والاختبارات والأحداث</h3>${ev.length?tbl(['النوع','العنوان','من','إلى','الأيام','ملاحظة'],ev.map(e=>[(PL_TYPES[e.type]||PL_TYPES.oth)[0],e.name,fdt(e.from),e.to?fdt(e.to):'',plDays(e.from,e.to),e.note||''])):'<p>لا أحداث مسجّلة لهذه الفئة.</p>'}${G.length?'<h3>محاور الخطة لكل ثلاثي</h3>'+G.map(g=>`<h4>${esc(g.name)}</h4>${tbl(['الفصل','المحاور'],g.T)}`).join(''):''}`}
function plExpDlg(mode){
const A=UI.pl.aud||'',pre=A?[A]:PL_AKEYS,pick=l=>PL_AKEYS.forEach(k=>{const c=document.querySelector('.pxA[value='+k+']');if(c)c.checked=l.includes(k)});
modal(`<h3>${mode==='print'?'🖨 طباعة':'⬇ تصدير'} الخطة السنوية والفصلية</h3><p class="sub">اختر الفئات؛ تُنشأ ورقة (أو صفحة) مستقلة لكل فئة.</p>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0"><button class="btn sm" data-p="all">الكل</button><button class="btn sm" data-p="stu">الطالبات (عامة + BAC + BEM)</button><button class="btn sm" data-p="ad">الإدارة والأساتذة</button></div>
<div style="display:flex;flex-direction:column;gap:6px;margin:8px 0">${PL_AKEYS.map(k=>`<label><input type="checkbox" class="pxA" value="${k}" ${pre.includes(k)?'checked':''}> <span class="pill" style="background:${PL_AUD[k][1]};color:#111">${PL_AUD[k][0]}</span> <span class="sub">${plEvFor(k).length} حدث</span></label>`).join('')}</div>
<div class="row"><button class="btn" id="pxNo">إلغاء</button><button class="btn pri" id="pxOk">متابعة</button></div>`);
document.querySelectorAll('#modalBox [data-p]').forEach(b=>b.onclick=()=>pick({all:PL_AKEYS,stu:['stu','bac','bem'],ad:['adm','tea']}[b.dataset.p]));
$('#pxNo').onclick=closeModal;
$('#pxOk').onclick=()=>{const L=[...document.querySelectorAll('.pxA:checked')].map(c=>c.value);if(!L.length)return toast('اختر فئة واحدة على الأقل','warn');closeModal();
const nm=L.length===1?PL_AUD[L[0]][0]:L.length===PL_AKEYS.length?'كل الفئات':'فئات مختارة',title='الخطة السنوية والفصلية — '+nm;
if(mode==='print'){printHTML(title+' — '+(DB.meta.year||''),L.map(plAudHTML).join('<div class="pb"></div>'));return}
docAsk('export',title,{fmt:'xlsx',orient:'portrait',...(PL().noteLines!=null?{lines:PL().noteLines}:{})},(o,notes)=>{const f='الخطة_السنوية_'+nm.replace(/\s+/g,'_')+'_'+new Date().toISOString().slice(0,10);
if(o.fmt==='csv'){const R=[['الفئات','النوع','العنوان','من','إلى','الفصل','ملاحظة'],...L.flatMap(a=>plSorted(a).map(e=>[PL_AUD[a][0],(PL_TYPES[e.type]||PL_TYPES.oth)[0],e.name,e.from,e.to||'',plTrimOf(e.from),e.note||'']))];download(f+'.csv',toCSV(R),'text/csv;charset=utf-8');return}
const wb=new XWB();L.forEach(a=>plAudSheet(wb,o,notes,a));download(f+'.xlsx',wb.build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},{notes:PL().notes||'',onNotes:(t,o)=>{if((PL().notes||'')!==t||PL().noteLines!==o.lines)mutate('ملاحظات الخطة','',()=>{PL().notes=t;PL().noteLines=o.lines},{rerender:false})}})}}
const PT_TR='الثلاثيات',PT_EV='الأحداث',PT_AU='خطة الفئات',PT_LV='خطة المستويات',PT_AC=['إداريون','أساتذة','طالبات','BAC','BEM'];
function plTplBuild(){
const wb=new XWB(),th=THEMES.blue,p=PL(),bd='9AA5B1',H={b:1,c:'FFFFFF',bg:th.h,bd,al:'c',wrap:1,sz:11},C={bd,al:'c',wrap:1,sz:11},L={bd,wrap:1,sz:11,va:'t'},X={bd,al:'c',b:1,sz:12,c:'1B5E20'};
const info=wb.addSheet('تعليمات',{tab:th.h});info.widths=[110];
['قالب الخطة السنوية والفصلية','',
'١) «'+PT_TR+'»: اسم الفصل وتاريخ بدايته ونهايته. التاريخ بصيغة يوم/شهر/سنة (مثال 05/12/2026) أو 2026-12-05.',
'٢) «'+PT_EV+'»: سطر لكل حدث. النوع من القائمة المنسدلة. ضع x تحت كل فئة معنية بالحدث (إن تركتها كلها فارغة اعتُبر الحدث للإداريين والأساتذة والطالبات). «إلى» اختيارية.',
'٣) «'+PT_AU+'» و«'+PT_LV+'»: محاور كل ثلاثي (نص حر) لكل فئة ولكل مستوى.',
'٤) لا تغيّر أسماء الأوراق ولا الصف الأول. أضف ما شئت من الأسطر في آخر الجداول.',
'٥) من المنصة: الخطة والبرامج ← «⬆ استيراد من Excel» ← اختر الملف ← راجع المعاينة ← تطبيق.',
'','الأنواع المقبولة: '+PL_TKEYS.map(k=>PL_TYPES[k][0]).join(' · ')]
.forEach((t,i)=>{info.set(i+1,1,t,i?{wrap:1,sz:12}:{b:1,sz:15,c:th.h});info.h(i+1,i?26:30)});
const tr=wb.addSheet(PT_TR,{tab:th.h});tr.widths=[26,18,18];['الفصل','من','إلى'].forEach((t,i)=>tr.set(1,i+1,t,H));tr.h(1,24);
p.trims.forEach((t,i)=>{tr.set(i+2,1,t.name,C);tr.set(i+2,2,t.from||'',C);tr.set(i+2,3,t.to||'',C);tr.h(i+2,20)});
const ev=wb.addSheet(PT_EV,{tab:'C55A11'});ev.widths=[14,36,16,16,10,10,10,8,8,30];['النوع','العنوان','من','إلى',...PT_AC,'ملاحظة'].forEach((t,i)=>ev.set(1,i+1,t,H));ev.h(1,24);ev.freeze=1;
const rows=p.events.slice().sort((a,b)=>(a.from||'').localeCompare(b.from||''));const EX=rows.length?rows:[{type:'hol',name:'عطلة الخريف (مثال — احذفه)',from:'2026-11-01',to:'2026-11-07',aud:['adm','tea','stu'],note:''}];
EX.forEach((e,i)=>{const r=i+2,a=plAud(e);ev.set(r,1,(PL_TYPES[e.type]||PL_TYPES.oth)[0],C);ev.set(r,2,e.name,L);ev.set(r,3,e.from||'',C);ev.set(r,4,e.to||'',C);PL_AKEYS.forEach((k,j)=>ev.set(r,5+j,a.includes(k)?'x':'',X));ev.set(r,10,e.note||'',L);ev.h(r,20)});
const last=Math.max(60,EX.length+30);for(let r=EX.length+2;r<=last;r++){for(let c=1;c<=10;c++)ev.set(r,c,'',c>=5&&c<=9?X:c===2||c===10?L:C)}
ev.dv.push({ref:'A2:A'+last,f:'"'+PL_TKEYS.map(k=>PL_TYPES[k][0]).join(',')+'"'});ev.dv.push({ref:'E2:I'+last,f:'"x"'});
const mk=(name,rowsArr,key)=>{const s=wb.addSheet(name,{tab:th.h});s.widths=[30,...p.trims.map(()=>44)];s.set(1,1,key,H);p.trims.forEach((t,i)=>s.set(1,2+i,t.name,H));s.h(1,24);s.freeze=1;
rowsArr.forEach((r,i)=>{s.set(i+2,1,r.n,{...C,b:1,bg:th.l});p.trims.forEach((t,j)=>s.set(i+2,2+j,p.cells[r.k+'|'+t.id]||'',L));s.h(i+2,64)})};
mk(PT_AU,PL_AKEYS.map(k=>({n:PL_AUD[k][0],k:'A:'+k})),'الفئة');mk(PT_LV,DB.levels.map(l=>({n:l.name,k:l.id})),'المستوى');
return wb}
function plTplParse(sheets){
const by=n=>sheets.find(s=>norm(s.name)===norm(n)),R={trims:[],events:[],cells:{},err:[],warn:[],found:false},E=(s,i,m)=>R.err.push('«'+s+'» السطر '+(i+1)+': '+m),W=(s,i,m)=>R.warn.push('«'+s+'» السطر '+(i+1)+': '+m);
const tr=by(PT_TR);if(tr){R.found=true;tr.rows.slice(1).forEach((r,i)=>{const n=String(r[0]).trim();if(!n)return;const f=plD(r[1]),t=plD(r[2]);
if(f===null||t===null)return E(PT_TR,i+1,'تاريخ غير صالح');if(f&&t&&t<f)return E(PT_TR,i+1,'النهاية قبل البداية');R.trims.push({name:n,from:f||'',to:t||''})})}
const ev=by(PT_EV);if(ev){R.found=true;const tmap={};PL_TKEYS.forEach(k=>{tmap[norm(PL_TYPES[k][0])]=k;tmap[k]=k});
ev.rows.slice(1).forEach((r,i)=>{const ri=i+1,n=String(r[1]).trim();if(!n&&!String(r[0]).trim()&&!String(r[2]).trim())return;
if(!n)return E(PT_EV,ri,'العنوان فارغ');const f=plD(r[2]),t=plD(r[3]);if(!f)return E(PT_EV,ri,f===null?'تاريخ البداية غير صالح':'تاريخ البداية فارغ');if(t===null)return E(PT_EV,ri,'تاريخ النهاية غير صالح');if(t&&t<f)return E(PT_EV,ri,'النهاية قبل البداية');
const tn=norm(String(r[0]).trim());let ty=tmap[tn]||(/^(عطل|اجاز)/.test(tn)?'hol':/^(اختبار|امتحان|فرض)/.test(tn)?'exam':/^(تقويم|تقييم|مجلس|مجالس)/.test(tn)?'eval':/^(نشاط|لقاء|اجتماع|رحل|حفل)/.test(tn)?'act':'');if(!ty){ty='oth';if(tn)W(PT_EV,ri,'نوع غير معروف «'+String(r[0]).trim()+'» — اعتُبر «آخر»')}
const aud=PL_AKEYS.filter((k,j)=>/^(x|×|✓|✔|1|نعم)$/i.test(String(r[4+j]).trim()));if(!aud.length){aud.push('adm','tea','stu');W(PT_EV,ri,'لا فئة مُعلَّمة — اعتُبر لكل الفئات')}
R.events.push({type:ty,name:n,from:f,to:t||'',aud,note:String(r[9]||'').trim()})})}
[[PT_AU,k=>{const i=PL_AUD&&PL_AKEYS.find(x=>norm(PL_AUD[x][0])===norm(k));return i?'A:'+i:null}],[PT_LV,k=>{const l=DB.levels.find(l=>norm(l.name)===norm(k));return l?l.id:null}]].forEach(([nm,res])=>{const s=by(nm);if(!s)return;R.found=true;
const hd=s.rows[0]||[],tcol=[];hd.forEach((h,j)=>{if(j>0&&String(h).trim())tcol[j]=String(h).trim()});
s.rows.slice(1).forEach((r,i)=>{const lab=String(r[0]).trim();if(!lab)return;const k=res(lab);if(!k){if(r.some((x,j)=>j>0&&String(x).trim()))W(nm,i+1,'«'+lab+'» غير معروف — تُجوهل');return}
tcol.forEach((tn,j)=>{const tx=String(r[j]||'').trim();if(!tx)return;R.cells.__rows=R.cells.__rows||[];R.cells.__rows.push({k,tn,j,tx})})})});
return R}
function plTplApply(R,mode){const p=PL();
if(R.trims.length){R.trims.forEach((t,i)=>{if(p.trims[i])Object.assign(p.trims[i],t);else p.trims.push({id:'t'+(i+1),...t})})}
if(mode==='replace')p.events=[];
const have=new Set(p.events.map(e=>norm(e.name)+'|'+e.from));let add=0,dup=0;
R.events.forEach(e=>{if(mode==='merge'&&have.has(norm(e.name)+'|'+e.from)){dup++;return}p.events.push({id:uid('E'),...e});have.add(norm(e.name)+'|'+e.from);add++});
let nc=0;(R.cells.__rows||[]).forEach(c=>{const tr=p.trims.find(t=>norm(t.name)===norm(c.tn))||p.trims[c.j-1];if(!tr)return;p.cells[c.k+'|'+tr.id]=c.tx;nc++});
return {add,dup,nc}}
function plImpDlg(){
modal(`<h3>⬆ استيراد الخطة السنوية والفصلية من Excel</h3>
<p class="sub">الطريقة الأضمن: نزّل القالب، املأه، ثم ارفعه هنا. القالب يحوي بياناتك الحالية، فيمكنك أيضاً تعديلها في Excel وإعادة رفعها.</p>
<div class="toolbar" style="margin:10px 0"><button class="btn" id="piD">📄 تنزيل القالب</button><label class="btn pri" style="cursor:pointer">⬆ اختيار الملف<input type="file" id="piF" accept=".xlsx" style="display:none"></label></div>
<div id="piR"></div>
<div id="piM" style="display:none;margin:8px 0"><b class="sub">طريقة التطبيق:</b>
<label style="display:block"><input type="radio" name="piMode" value="merge" checked> إضافة إلى الموجود (دون تكرار الأحداث المتشابهة)</label>
<label style="display:block"><input type="radio" name="piMode" value="replace"> استبدال كل الأحداث الحالية بما في الملف</label></div>
<div class="row"><button class="btn" id="piNo">إغلاق</button><button class="btn pri" id="piOk" disabled>تطبيق</button></div>`);
let R=null;$('#piNo').onclick=closeModal;$('#piD').onclick=()=>download('قالب_الخطة_السنوية.xlsx',plTplBuild().build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
$('#piF').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#piR').innerHTML='<span class="sub">جارٍ القراءة…</span>';
try{R=plTplParse(await xlsxRead(await f.arrayBuffer()));
if(!R.found){$('#piR').innerHTML='<div class="pill bad" style="white-space:normal">هذا الملف ليس قالب الخطة (لم أجد أوراق «'+PT_TR+'» / «'+PT_EV+'»). نزّل القالب واستعمله.</div>';R=null;return}
const nc=(R.cells.__rows||[]).length;
$('#piR').innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><span class="pill good">${R.trims.length} ثلاثي</span><span class="pill good">${R.events.length} حدث</span><span class="pill good">${nc} نص خطة</span>${R.err.length?`<span class="pill bad">${R.err.length} خطأ</span>`:''}${R.warn.length?`<span class="pill warn">${R.warn.length} تنبيه</span>`:''}</div>
${R.err.length?`<div style="background:#fde0dc;border-radius:8px;padding:8px;margin:6px 0;max-height:18vh;overflow:auto"><b>أخطاء (الأسطر التالية لن تُستورد):</b>${R.err.slice(0,12).map(x=>'<div>• '+esc(x)+'</div>').join('')}${R.err.length>12?'<div>… و'+(R.err.length-12)+' أخرى</div>':''}</div>`:''}
${R.warn.length?`<div style="background:#fff3cd;border-radius:8px;padding:8px;margin:6px 0;max-height:14vh;overflow:auto"><b>تنبيهات:</b>${R.warn.slice(0,8).map(x=>'<div>• '+esc(x)+'</div>').join('')}</div>`:''}
${R.events.length?`<div class="tbl" style="max-height:22vh;overflow:auto"><table><thead><tr><th>النوع</th><th>العنوان</th><th>من</th><th>إلى</th><th>الفئات</th></tr></thead><tbody>${R.events.slice(0,30).map(e=>`<tr><td>${PL_TYPES[e.type][0]}</td><td>${esc(e.name)}</td><td>${esc(fdt(e.from))}</td><td>${esc(e.to?fdt(e.to):'')}</td><td>${plAudPills(e)}</td></tr>`).join('')}</tbody></table></div>`:''}`;
$('#piM').style.display=R.events.length?'block':'none';$('#piOk').disabled=!(R.trims.length||R.events.length||nc)}catch(err){R=null;$('#piR').innerHTML='<div class="pill bad" style="white-space:normal">'+esc(err.message||'تعذّرت القراءة')+'</div>'}};
$('#piOk').onclick=()=>{if(!R)return;const mode=(document.querySelector('input[name=piMode]:checked')||{}).value||'merge';closeModal();let res;
mutate('استيراد الخطة السنوية',R.events.length+' حدث',()=>{res=plTplApply(R,mode)});toast('تم الاستيراد: '+res.add+' حدث'+(res.dup?' ('+res.dup+' مكرّر تُجوهل)':'')+' · '+res.nc+' نص خطة')}}
const _plPrint0=EXT.act.plPrint,_plExport0=EXT.act.plExport;
Object.assign(EXT.act,{
tfSpAdd(){spAdd()},tfSpDel(e){const h=$('#tf_specialty'),L=spList(h.value);L.splice(+e.dataset.i,1);h.value=L.join('، ');spRender()},
plAudSet(e){UI.pl.aud=e.dataset.id;render()},
plImp(){plImpDlg()},plTpl(){download('قالب_الخطة_السنوية.xlsx',plTplBuild().build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')},
plChip(e){const c=PL_CHIPS[+e.dataset.i];if(!c)return;$('#pqN').value=c[0];$('#pqT').value=c[1];document.querySelectorAll('.pqA').forEach(x=>x.checked=c[2].includes(x.value));$('#pqF').focus()},
plQuick(){const v={type:$('#pqT').value,name:$('#pqN').value.trim(),from:$('#pqF').value,to:$('#pqE').value,note:'',aud:[...document.querySelectorAll('.pqA:checked')].map(x=>x.value)};
if(!v.name||!v.from)return toast('أدخل العنوان وتاريخ البداية','warn');if(v.to&&v.to<v.from)return toast('تاريخ النهاية قبل البداية','warn');if(!v.aud.length)return toast('اختر فئة واحدة على الأقل','warn');
UI.pl.q={type:v.type,aud:v.aud};mutate('حدث في الخطة السنوية',v.name,()=>{PL().events.push({id:uid('E'),...v})});toast('أُضيف «'+v.name+'»')},
plPrint(e){UI.pl.tab==='year'||!UI.pl.tab?plExpDlg('print'):_plPrint0(e)},
plExport(e){UI.pl.tab==='year'||!UI.pl.tab?plExpDlg('xlsx'):_plExport0(e)}});
const QL_ROLES={solo:['ممتحن: يمتحن وحده أو مع غيره','#c5e0b4'],pair:['ممتحن مع زميل بمستواه أو أعلى فقط','#ffe699'],sub:['مستخلف ومساعد (لا يمتحن)','#f8cbad']};
const QL_LEG={ex:'solo',any:'pair'};
function qlad(){const c=qcfg();if(!c.ladder||!Array.isArray(c.ladder.levels)||!c.ladder.levels.length)c.ladder={auto:true,map:{},levels:[{id:'k1',name:'كفاءة عالية',role:'solo'},{id:'k2',name:'كفاءة متوسطة',role:'pair'},{id:'k3',name:'كفاءة أقل',role:'sub'}]};
if(!c.ladder.map)c.ladder.map={};return c.ladder}
const qlOn=()=>qlad().auto!==false;
const qlLevel=t=>{const L=qlad();return L.levels.find(l=>l.id===L.map[t])};
const qlRank=t=>{const L=qlad(),i=L.levels.findIndex(l=>l.id===L.map[t]);return i<0?(L.levels.length-1)/2:i};
const qlRole=t=>{const l=qlLevel(t);return l?(QL_LEG[l.role]||l.role):'pair'};
const qlCanEx=t=>!qlOn()||qlRole(t)!=='sub';
const qlCanSub=t=>!qlOn()||qlRole(t)!=='solo'||!!qxDist().subFallback;
function qlTag(t,kind){const l=qlLevel(t);if(!l)return '';const ro=QL_LEG[l.role]||l.role,bad=kind==='s'&&ro==='solo'&&!qxDist().subFallback?' ⚠ ممتحن لا مستخلف':kind==='e'&&ro==='sub'?' ⚠ مستخلف لا ممتحن':kind==='e'&&ro==='pair'?' · مع زميل':'';return ' · 🎖 '+l.name+bad}
function qlCands(){const s=new Set(ttQSet());Object.keys(qlad().map).forEach(t=>{if(C.T.has(t))s.add(t)});return [...s].filter(t=>C.T.has(t)&&C.T.get(t).active!==false)}
function qlView(){
const L=qlad(),ed=can('exam'),U=UI.ql=UI.ql||{q:'',f:'',sel:{}},cnt=id=>Object.values(L.map).filter(x=>x===id).length;
let C0=qlCands();const q=norm(U.q||'');
C0=C0.filter(t=>(!q||q.split(' ').every(k=>norm(tName(t)).includes(k)))&&(!U.f||(U.f==='none'?!qlLevel(t):L.map[t]===U.f)));
C0.sort((a,b)=>(qlRank(a)-qlRank(b))||tName(a).localeCompare(tName(b),'ar'));
const un=qlCands().filter(t=>!qlLevel(t)).length;
return qlDistCard(ed)+`<div class="card"><h3 style="margin-top:0">🎖 سلم الكفاءة</h3>
<p class="sub">رتّب المستويات من الأعلى إلى الأدنى، وحدّد دور كل مستوى. عند «التوزيع التلقائي» يُختار <b>الممتحنون من أعلى المستويات</b> و<b>المستخلفون من أدناها</b>. ومن لم يُحدَّد مستواه يُعامَل «ممتحناً أو مستخلفاً» في الوسط.</p>
<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-start;margin:6px 0"><input type="checkbox" style="width:auto" data-chg="qlAuto" ${L.auto!==false?'checked':''} ${ed?'':'disabled'}> <b>اعتماد السلم في التوزيع التلقائي</b> <span class="sub">(عند الإلغاء يُوزَّع الجميع دون اعتبار للمستوى، والتعديل اليدوي متاح دائماً)</span></label>
<div class="tbl"><table><thead><tr><th>الترتيب</th><th>اسم المستوى</th><th>الدور</th><th>عدد الأساتذة</th><th></th></tr></thead><tbody>${L.levels.map((l,i)=>`<tr><td class="num">${i+1}</td>
<td><input class="in" style="min-width:200px" value="${esc(l.name)}" data-chg="qlName" data-id="${l.id}" ${ed?'':'disabled'}></td>
<td><select class="in" data-chg="qlRole" data-id="${l.id}" ${ed?'':'disabled'}>${Object.entries(QL_ROLES).map(([k,v])=>`<option value="${k}" ${(QL_LEG[l.role]||l.role)===k?'selected':''}>${v[0]}</option>`).join('')}</select></td>
<td class="num">${cnt(l.id)}</td><td class="noprint" style="white-space:nowrap">${ed?`<button class="btn sm" data-act="qlUp" data-id="${l.id}" title="أعلى" ${i?'':'disabled'}>↑</button> <button class="btn sm" data-act="qlDown" data-id="${l.id}" title="أدنى" ${i<L.levels.length-1?'':'disabled'}>↓</button> <button class="btn sm bad" data-act="qlDel" data-id="${l.id}" title="حذف">✕</button>`:''}</td></tr>`).join('')}</tbody></table></div>
${ed?'<div style="margin-top:8px"><button class="btn" data-act="qlAdd">＋ إضافة مستوى</button></div>':''}</div>
<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><h3 style="margin:0">أساتذة القرآن والمساعدة (${qlCands().length})${un?` <span class="pill warn">${un} بلا مستوى</span>`:''}</h3>
<div class="toolbar" style="margin:0"><input class="in" placeholder="بحث بالاسم…" value="${esc(U.q)}" data-chg="qlQ"><select class="in" data-chg="qlF"><option value="">كل المستويات</option><option value="none" ${U.f==='none'?'selected':''}>بلا مستوى</option>${L.levels.map(l=>`<option value="${l.id}" ${U.f===l.id?'selected':''}>${esc(l.name)}</option>`).join('')}</select><button class="btn" data-act="qlExp">⬇ تصدير</button></div></div>
${ed?`<div class="toolbar" style="background:var(--accent-2);border-radius:10px;padding:8px;margin:8px 0"><span class="sub">للمحدَّدين (${Object.keys(U.sel).filter(k=>U.sel[k]).length}):</span><select class="in" id="qlBulk">${L.levels.map(l=>`<option value="${l.id}">${esc(l.name)}</option>`).join('')}<option value="">— إزالة المستوى —</option></select><button class="btn pri" data-act="qlBulk">تعيين</button><button class="btn" data-act="qlSelAll">تحديد المعروضين</button><button class="btn" data-act="qlSelNone">إلغاء التحديد</button>
<span style="flex:1"></span><select class="in" id="qlNew"><option value="">＋ إضافة أستاذ آخر إلى السلم…</option>${[...C.T.values()].filter(t=>t.active!==false&&!qlCands().includes(t.id)).sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><button class="btn" data-act="qlAddT">إضافة</button></div>`:''}
<div class="tbl"><table><thead><tr>${ed?'<th></th>':''}<th>الأستاذ(ة)</th><th>الفرع</th><th>الصفة</th><th>المستوى</th><th>الدور</th></tr></thead><tbody>${C0.map(t=>{const x=C.T.get(t),l=qlLevel(t),st=C.st.get(t);
return `<tr>${ed?`<td><input type="checkbox" data-chg="qlSel" data-id="${t}" ${U.sel[t]?'checked':''}></td>`:''}<td><b>${esc(tName(t))}</b></td><td>${esc(tBrs(x).join('، ')||'—')}</td><td>${esc(qxAssist().includes(t)?'مساعدة':(st&&st.t.status)||'—')}</td>
<td><select class="in" data-chg="qlSet" data-id="${t}" ${ed?'':'disabled'}><option value="">— غير محدد —</option>${L.levels.map(v=>`<option value="${v.id}" ${L.map[t]===v.id?'selected':''}>${esc(v.name)}</option>`).join('')}</select></td>
<td>${l?`<span class="pill" style="background:${QL_ROLES[QL_LEG[l.role]||l.role][1]};color:#111">${QL_ROLES[QL_LEG[l.role]||l.role][0]}</span>`:'<span class="sub">ممتحن مع زميل</span>'}</td></tr>`}).join('')||'<tr><td colspan="6" class="sub">لا نتائج.</td></tr>'}</tbody></table></div>
<p class="sub">بعد تعديل السلم اضغط «⚙ توزيع تلقائي» في تبويب «الجدول» لإعادة التوزيع. وفي التعديل اليدوي تظهر بجانب كل اسم رتبته مع تنبيه ⚠ إن اخترتَ مستخلفاً ممتحناً أو العكس.</p></div>`}
const qlMut=(a,fn)=>mutate(a,'',()=>{fn(qlad())});
Object.assign(EXT.act,{
qlAdd(){qlMut('سلم الكفاءة',L=>L.levels.push({id:uid('k'),name:'مستوى '+(L.levels.length+1),role:'any'}))},
qlDel(e){const L=qlad();if(L.levels.length<2)return toast('يجب بقاء مستوى واحد على الأقل','warn');qlMut('سلم الكفاءة',L=>{L.levels=L.levels.filter(l=>l.id!==e.dataset.id);Object.keys(L.map).forEach(t=>{if(L.map[t]===e.dataset.id)delete L.map[t]})})},
qlUp(e){qlMut('سلم الكفاءة',L=>{const i=L.levels.findIndex(l=>l.id===e.dataset.id);if(i>0)[L.levels[i-1],L.levels[i]]=[L.levels[i],L.levels[i-1]]})},
qlDown(e){qlMut('سلم الكفاءة',L=>{const i=L.levels.findIndex(l=>l.id===e.dataset.id);if(i>=0&&i<L.levels.length-1)[L.levels[i+1],L.levels[i]]=[L.levels[i],L.levels[i+1]]})},
qlBulk(){const U=UI.ql,v=$('#qlBulk').value,ids=Object.keys(U.sel).filter(k=>U.sel[k]);if(!ids.length)return toast('حدّد أساتذة أولاً','warn');qlMut('تعيين مستوى الكفاءة',L=>{ids.forEach(t=>{if(v)L.map[t]=v;else delete L.map[t]})});U.sel={};render()},
qlSelAll(){const U=UI.ql,q=norm(U.q||'');qlCands().filter(t=>(!q||q.split(' ').every(k=>norm(tName(t)).includes(k)))&&(!U.f||(U.f==='none'?!qlLevel(t):qlad().map[t]===U.f))).forEach(t=>{U.sel[t]=true});render()},
qlSelNone(){UI.ql.sel={};render()},
qlAddT(){const t=$('#qlNew').value;if(!t)return toast('اختر أستاذاً','warn');qlMut('سلم الكفاءة',L=>{L.map[t]=L.levels[Math.floor((L.levels.length-1)/2)].id})},
qlExp(){const L=qlad();exportRows([['الأستاذ(ة)','الفرع','الصفة','المستوى','الدور'],...qlCands().sort((a,b)=>qlRank(a)-qlRank(b)).map(t=>{const l=qlLevel(t),st=C.st.get(t);return [tName(t),tBrs(C.T.get(t)).join('، '),qxAssist().includes(t)?'مساعدة':(st&&st.t.status)||'',l?l.name:'غير محدد',l?QL_ROLES[l.role][0]:'ممتحن أو مستخلف']})],'سلم_كفاءة_أساتذة_القرآن','xlsx',{title:'سلم كفاءة أساتذة القرآن والمساعدة'})}});
Object.assign(EXT.chg,{
qlAuto(e){qlMut('سلم الكفاءة',L=>{L.auto=e.checked})},
qlName(e){const v=e.value.trim();if(!v)return;qlMut('سلم الكفاءة',L=>{L.levels.find(l=>l.id===e.dataset.id).name=v})},
qlRole(e){qlMut('سلم الكفاءة',L=>{L.levels.find(l=>l.id===e.dataset.id).role=e.value})},
qlSet(e){qlMut('سلم الكفاءة',L=>{if(e.value)L.map[e.dataset.id]=e.value;else delete L.map[e.dataset.id]})},
qlSel(e){UI.ql.sel[e.dataset.id]=e.checked;render()},
qlQ(e){UI.ql.q=e.value;render();const i=document.querySelector('[data-chg=qlQ]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},
qlF(e){UI.ql.f=e.value;render()}});
function qlDistCard(ed){const D=qxDist(),dis=ed?'':'disabled',ck=(k,l,h)=>`<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-start;margin:4px 0"><input type="checkbox" style="width:auto" data-chg="qdSet" data-k="${k}" ${D[k]!==false&&D[k]?'checked':''} ${dis}> <span>${l}${h?` <span class="sub">${h}</span>`:''}</span></label>`;
const secs=[];DB.levels.forEach(l=>l.sections.forEach(sc=>{if(DB.qx.items.some(i=>i.secId===sc.id)||qxOwn(l,sc).length)secs.push({l,s:sc})}));
return `<div class="card"><h3 style="margin-top:0">⚙ إعدادات التوزيع التلقائي</h3>
<div class="grid2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">
<div><p class="sub" style="margin:0 0 8px">لا تحديد لعدد الأفواج ولا الممتحنين: تُملأ الأقسام بالأفواج الأولى ثم الثانية ثم الثالثة… بحسب ما يتوفر من أساتذة، وتُركَّب كل لجنة بحسب السلم.</p></div>
<div>${ck('mergeAdj','دمج الحصتين المتجاورتين (نفس اليوم والقسم) في جلسة واحدة','(عند التوزيع)')}${ck('soloAlone','يمتحن ذو الكفاءة العالية وحده','(وإلا يُقرن بزميل)')}${ck('helpers','يساعد الأقل كفاءة الممتحنين عند الفائض (بعد الاستخلاف والأفواج)')}
${ck('subFallback','السماح لذوي الكفاءة العالية بالاستخلاف عند النقص')}${ck('brRule','لا يُؤخذ أستاذ إلى فرع آخر إلا إن كان له تفريغ فيه')}${ck('femRule','لا يُجمع أستاذ ذكر مع أستاذة (سيدة) في فوج واحد')}</div></div>
<p class="sub" style="margin:8px 0">الترتيب عند التوزيع: <b>الاستخلاف أولاً</b> (من الأقل كفاءة)، ثم تشكيل الأفواج: ذو «يمتحن وحده» يشكّل فوجاً بمفرده، وذو «مع زميل» يُقرن بمن يماثله أو أعلى، وإن بقي فائض من ذوي «مستخلف ومساعد» أُضيفوا مساعدين للأفواج.</p>
</div>`}
const qdMut=fn=>mutate('إعدادات التوزيع','',()=>fn(qxDist()));
Object.assign(EXT.chg,{
qdSet(e){const k=e.dataset.k;qdMut(D=>{D[k]=e.type==='checkbox'?e.checked:(e.type==='number'?Math.max(0,+e.value||0):e.value)})},
qdSize(e){mutate('إعدادات التوزيع','',()=>{qcfg().size=Math.max(1,+e.value||2)})},
qdSec(e){qdMut(D=>{if(e.value)D.secGroups[e.dataset.id]=+e.value;else delete D.secGroups[e.dataset.id]})}});
function gcfg(){const c=ecfg();if(!c.gd)c.gd={};const d=c.gd,D={useTT:true,contractFirst:true,quranFirst:true,branchRule:true,brDay:{}};Object.keys(D).forEach(k=>{if(d[k]===undefined)d[k]=D[k]});return d}
const gContract=t=>{const T=C.T.get(t);if(!T)return false;const s=(DB.meta.statuses||[]).find(x=>x.name===T.status);return !!((s&&s.type==='متعاقد')||/متعاقد/.test(T.status||''))};
const gQuranT=t=>{const T=C.T.get(t)||{};return /(قرآن|قران|ترتيل|تجويد)/.test((T.status||'')+' '+(T.specialty||''))||ttQSet().has(t)};
const gAssistOnly=t=>qxAssist().includes(t)&&!gQuranT(t);
function gBusyTT(){const m=new Map(),T=PL().tt;if(!T||!T.classes)return m;
DB.levels.forEach(l=>l.sections.forEach(s=>{const cl=T.classes[s.id];if(!cl)return;Object.entries(cl).forEach(([k,c])=>{const sb=ttSubj(l,c.s),t=sb&&sb.teachers[s.id];if(!t||t==='NA')return;if(!m.has(t))m.set(t,new Set());m.get(t).add(k)})}));return m}
function gCover(t,it,busy){const d=dayIdx(it.date),S=tmin(it.start),E=tmin(it.end),ov=qslots().filter(sl=>tmin(sl.s)<E&&S<tmin(sl.e));if(!ov.length)return {iv:[[S,E]],basis:'?'};
const A=(wk().ass||{})[t],hasA=A&&Object.keys(A).length,B=gcfg().useTT&&busy.has(t)?busy.get(t):null;
if(!hasA&&!B)return {iv:[[S,E]],basis:'?'};
const iv=[];let tt=false;ov.forEach(sl=>{const k=d+'|'+sl.s,a=B&&B.has(k),b=hasA&&A[k];if(a||b){if(a)tt=true;iv.push([Math.max(S,tmin(sl.s)),Math.min(E,tmin(sl.e))])}});
iv.sort((x,y)=>x[0]-y[0]);const m=[];iv.forEach(x=>{const l=m[m.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else m.push(x.slice())});return {iv:m,basis:tt?'tt':'ass'}}
const gSub=(iv,cut)=>{let o=iv;cut.forEach(([a,b])=>{const n=[];o.forEach(([x,y])=>{if(b<=x||a>=y)n.push([x,y]);else{if(a>x)n.push([x,a]);if(b<y)n.push([b,y])}});o=n});return o};
const m2h=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function gBrOK(t,sec,it,placed){const D=gcfg();if(!D.branchRule)return true;const T=C.T.get(t),sb=sec.branch;if(!sb||!T)return true;
if(placed.some(g=>g.t===t&&g.it.date===it.date&&g.s.branch&&g.s.branch!==sb))return false;
const B=tBrs(T),dv=(D.brDay[t]||{})[it.date];if(dv)return dv===sb;
if(B.length===1)return B[0]===sb;if(B.length>1)return B.includes(sb);
const A=(wk().ass||{})[t],d=dayIdx(it.date);if(A)for(const sl of qslots()){const v=A[d+'|'+sl.s];if(typeof v==='string'&&v!==sb)return false}return true}
function genGuards(sc){
const its=itemsIn(sc).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start));
if(!its.length)return {err:'لا توجد مواعيد امتحانات ضمن هذا النطاق — ولّد البرنامج أولاً'};
const ex=new Set(exNoGuard()),ids=new Set(its.map(i=>i.id)),D=gcfg(),busy=gBusyTT();
const kept=guardList().filter(g=>!ids.has(g.it.id)),placed=kept.slice(),cnt=new Map();
placed.forEach(g=>cnt.set(g.t,(cnt.get(g.t)||0)+1));its.forEach(it=>{it.guards={};delete it.gsegs});
let n=0,miss=0,part=0;const all=[...C.T.values()].filter(t=>t.active!==false&&!ex.has(t.id)).map(t=>t.id);
its.forEach(it=>{const l=C.Lm.get(it.levelId),sb=l.subjects.find(x=>x.id===it.subId),lvT=new Set();l.sections.forEach(s=>secTeachers(l,s).forEach(t=>lvT.add(t)));const S=tmin(it.start),E=tmin(it.end);
scopeSecs(l,sc).slice().sort((a,b)=>rk(a.id)-rk(b.id)).forEach(sec=>{const own=secSubTeacher(l,sb,sec),st=secTeachers(l,sec);
const cut=t=>placed.filter(g=>g.t===t&&g.it.date===it.date).map(g=>[tmin(g.it.start),tmin(g.it.end)]);
const C0=all.filter(t=>t!==own&&gBrOK(t,sec,it,placed)).map(t=>{const c=gCover(t,it,busy);return {t,basis:c.basis,iv:gSub(c.iv,cut(t))}}).filter(x=>x.iv.length);
const bw=x=>x.basis==='tt'?0:x.basis==='ass'?1:2;
const pr=(x,y)=>(D.contractFirst?(gContract(x.t)?0:1)-(gContract(y.t)?0:1):0)||(bw(x)-bw(y))||(D.quranFirst?(gAssistOnly(x.t)?1:0)-(gAssistOnly(y.t)?1:0):0)||((st.has(y.t)?1:lvT.has(y.t)?.5:0)-(st.has(x.t)?1:lvT.has(x.t)?.5:0))||((cnt.get(x.t)||0)-(cnt.get(y.t)||0))||(rk(x.t)-rk(y.t))||(C.st.get(x.t).hours-C.st.get(y.t).hours);
const reach=(x,cur)=>{const v=x.iv.find(([a,b])=>a<=cur&&cur<b);return v?v[1]:0};
let segs=[];const full=C0.filter(x=>reach(x,S)>=E).sort(pr)[0];
if(full)segs=[{t:full.t,s:S,e:E}];
else{let cur=S;const used=new Set();while(cur<E){const o=C0.filter(x=>!used.has(x.t)&&reach(x,cur)>cur).sort((x,y)=>(reach(y,cur)-reach(x,cur))||pr(x,y));if(!o.length)break;const e=Math.min(E,reach(o[0],cur));used.add(o[0].t);segs.push({t:o[0].t,s:cur,e});cur=e}}
if(!segs.length){miss++;return}
const covered=segs.reduce((a,g)=>a+g.e-g.s,0)>=E-S&&segs[segs.length-1].e>=E;if(!covered)part++;
it.guards[sec.id]=segs[0].t;if(segs.length>1||!covered){it.gsegs=it.gsegs||{};it.gsegs[sec.id]=segs.map(g=>({t:g.t,s:m2h(g.s),e:m2h(g.e)}))}
segs.forEach(g=>{placed.push({it:{...it,start:m2h(g.s),end:m2h(g.e)},l,s:sec,t:g.t});cnt.set(g.t,(cnt.get(g.t)||0)+1)});n++})});
return {n,miss,part}}
const exGuardsView0=exGuardsView;
exGuardsView=function(){const D=gcfg(),ed=can('exam'),dis=ed?'':'disabled',dates=[...new Set(itemsIn(UI.ex.scope).map(i=>i.date))].sort(),
two=[...C.T.values()].filter(t=>t.active!==false&&tBrs(t).length>1).sort((a,b)=>a.name.localeCompare(b.name,'ar')),
ck=(k,l)=>`<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-start;margin:4px 0"><input type="checkbox" style="width:auto" data-chg="exGdSet" data-k="${k}" ${D[k]?'checked':''} ${dis}> ${l}</label>`;
return `<div class="card"><h3 style="margin-top:0">⚙ قواعد تعيين الحراس</h3>${ck('useTT','يُعيَّن الأستاذ حارساً في وقت له فيه حصة في البرنامج الأسبوعي الرسمي المستورد (أي وقت حضوره)')}${ck('contractFirst','الأولوية للأستاذ المتعاقد على المتفرغ')}${ck('quranFirst','أساتذة القرآن قبل المساعدين (يُلجأ للمساعدين عند عدم التوفر)')}${ck('branchRule','منع تنقل الحارس بين الفرعين في اليوم الواحد')}
<p class="sub">وللأستاذ الذي له تفريغ مستورد من ملف الملخّص (المساعدون مثلاً) لا يُعيَّن إلا ضمنه. ولا يُعيَّن أستاذ المادة حارساً لقسمه.</p>
<h4 style="margin:10px 0 4px">🚫 المعفَوْن من الحراسة (${exNoGuard().length})</h4><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${exNoGuard().filter(t=>C.T.has(t)).map(t=>`<span class="pill">${esc(tName(t))} ${ed?`<a class="lnk" data-act="exGdUnEx" data-id="${t}" title="إلغاء الإعفاء">✕</a>`:''}</span>`).join('')||'<span class="sub">لا أحد</span>'}
${ed?`<select class="in" data-chg="exGdEx"><option value="">＋ إعفاء أستاذ…</option>${[...C.T.values()].filter(t=>t.active!==false&&!exNoGuard().includes(t.id)).sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>`:''}</div></div>
${two.length&&dates.length?`<div class="card"><h3 style="margin-top:0">🏫 الأساتذة في الفرعين — الفرع في كل يوم امتحان</h3><p class="sub">حدّد الفرع الذي يكون فيه كل أستاذ يوم الامتحان؛ لا يُكلَّف بحراسة في فرع آخر ذلك اليوم.</p>
<div class="tbl" style="overflow:auto"><table><thead><tr><th>الأستاذ(ة)</th><th>كل الأيام</th>${dates.map(d=>`<th>${esc(fdt(d).replace(/\/\d{4}$/,''))}</th>`).join('')}</tr></thead><tbody>${two.map(t=>{const B=tBrs(t),o=D.brDay[t.id]||{};
return `<tr><td><b>${esc(t.name)}</b></td><td><select class="in" data-chg="exGdAll" data-t="${t.id}" ${dis}><option value="">—</option>${B.map(b=>`<option>${esc(b)}</option>`).join('')}<option value="~">مسح</option></select></td>${dates.map(d=>`<td><select class="in" style="min-width:76px" data-chg="exGdBr" data-t="${t.id}" data-d="${d}" ${dis}><option value="">؟</option>${B.map(b=>`<option ${o[d]===b?'selected':''}>${esc(b)}</option>`).join('')}</select></td>`).join('')}</tr>`}).join('')}</tbody></table></div></div>`:''}`+exGuardsView0()};
Object.assign(EXT.chg,{
exGdSet(e){mutate('قواعد الحراسة','',()=>{gcfg()[e.dataset.k]=e.checked})},
exGdBr(e){mutate('فرع الحارس','',()=>{const b=gcfg().brDay;b[e.dataset.t]=b[e.dataset.t]||{};if(e.value)b[e.dataset.t][e.dataset.d]=e.value;else delete b[e.dataset.t][e.dataset.d]})},
exGdAll(e){if(!e.value)return;const dates=[...new Set(itemsIn(UI.ex.scope).map(i=>i.date))];mutate('فرع الحارس لكل الأيام','',()=>{const b=gcfg().brDay;if(e.value==='~'){delete b[e.dataset.t];return}b[e.dataset.t]=b[e.dataset.t]||{};dates.forEach(d=>{b[e.dataset.t][d]=e.value})})}});
Object.assign(EXT.chg,{exGdEx(e){if(!e.value)return;mutate('إعفاء من الحراسة',tName(e.value),()=>{const a=exNoGuard();if(!a.includes(e.value))a.push(e.value)})}});
Object.assign(EXT.act,{exGdUnEx(e){mutate('إلغاء إعفاء من الحراسة','',()=>{const a=exNoGuard(),i=a.indexOf(e.dataset.id);if(i>=0)a.splice(i,1)})}});
const exConflicts1=exConflicts;
exConflicts=function(){const r=exConflicts1();itemsIn(UI.ex.scope).forEach(it=>{Object.entries(it.gsegs||{}).forEach(([sid,sg])=>{const e=sg.length?sg[sg.length-1].e:'',b=sg.length?sg[0].s:'';if(sg.length&&(b>it.start||e<it.end||sg.some((g,i)=>i&&g.s!==sg[i-1].e))){const sc=DB.levels.flatMap(l=>l.sections).find(x=>x.id===sid);r.list.push({sev:'warn',msg:`حراسة جزئية: ${sc?sc.name:''} ${fdt(it.date)} ${hhmm(it.start)}–${hhmm(it.end)} لا تغطي الامتحان كله`,id:it.id})}})});return r};
function gPart(it,sid){const sg=it.gsegs&&it.gsegs[sid];return !!(sg&&sg.length&&!(sg.length===1&&sg[0].s===it.start&&sg[0].e===it.end))}
function gBrCol(s){return s&&s.branch==='العطروش'?'#c00000':s&&s.branch==='القصر'?'#000000':''}
function gStyle(it,s,gf){return (gf.bg?'':gPart(it,s.id)?';background:#ffd966':'')+(gf.color?'':gBrCol(s)?';color:'+gBrCol(s):'')}
function gHours(){const busy=gBusyTT(),M=new Map(),inSc=new Set(itemsIn(UI.ex.scope).map(i=>i.id));
guardList().filter(g=>inSc.has(g.it.id)).forEach(g=>{const S=tmin(g.it.start),E=tmin(g.it.end);if(E<=S)return;const c=gCover(g.t,g.it,busy);let inn=0;if(c.basis!=='?')c.iv.forEach(([a,b])=>{inn+=Math.max(0,Math.min(b,E)-Math.max(a,S))});
const o=M.get(g.t)||{t:g.t,n:0,tot:0,inn:0,br:new Set()};o.n++;o.tot+=E-S;o.inn+=inn;if(g.s.branch)o.br.add(g.s.branch);M.set(g.t,o)});
return [...M.values()].map(o=>({...o,add:o.tot-o.inn})).sort((a,b)=>b.add-a.add||b.tot-a.tot)}
const h2=m=>{const x=Math.round(m/6)/10;return String(x).replace(/\.0$/,'')};
const exGuardsView2=exGuardsView;
exGuardsView=function(){const h=exGuardsView2(),L=gHours();
const card=`<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><h3 style="margin:0">⏱ الساعات المضافة للحراس (خارج التفريغ)</h3><button class="btn sm" data-act="exGdHrsExp">⬇ تصدير</button></div>
<p class="sub">ساعات الحراسة التي وقعت خارج أوقات التفريغ المعلومة للأستاذ (تفريغ المساعدين المستورد أو حصصه في البرنامج الرسمي)، وتُحتسب إضافية له. الأستاذ غير المعلوم تفريغه تُحسب ساعاته كلها مضافة.</p>
${L.length?`<div class="tbl"><table><thead><tr><th>الأستاذ(ة)</th><th>الفرع</th><th>الحراسات</th><th>مجموع الساعات</th><th>داخل التفريغ</th><th>مضافة</th></tr></thead><tbody>${L.map(o=>`<tr><td><b>${esc(tName(o.t))}</b></td><td style="color:${[...o.br].every(b=>b==='العطروش')&&o.br.size?'#c00000':'inherit'}">${esc([...o.br].join('، ')||'—')}</td><td>${o.n}</td><td>${h2(o.tot)}</td><td>${h2(o.inn)}</td><td>${o.add?`<span class="pill warn">${h2(o.add)}</span>`:'0'}</td></tr>`).join('')}<tr><td colspan="3"><b>المجموع</b></td><td><b>${h2(L.reduce((a,o)=>a+o.tot,0))}</b></td><td><b>${h2(L.reduce((a,o)=>a+o.inn,0))}</b></td><td><b>${h2(L.reduce((a,o)=>a+o.add,0))}</b></td></tr></tbody></table></div>`:'<p class="sub">لا حراسات موزَّعة بعد.</p>'}
<p class="sub">🟨 خلفية صفراء في الجدول = حارس يدخل بعد بداية الامتحان أو يخرج قبل نهايته · ⚫ حراس القصر بالأسود · 🔴 حراس العطروش بالأحمر.</p></div>`;
return h+card};
Object.assign(EXT.act,{exGdHrsExp(){const L=gHours();exportRows([['الأستاذ(ة)','الفرع','عدد الحراسات','مجموع الساعات','داخل التفريغ','ساعات مضافة'],...L.map(o=>[tName(o.t),[...o.br].join('، '),o.n,+h2(o.tot),+h2(o.inn),+h2(o.add)])],'ساعات_الحراسة_المضافة','xls')}});
const gExS=()=>{const d=gcfg();if(!Array.isArray(d.exStatus))d.exStatus=[];if(!Array.isArray(d.exSubj))d.exSubj=[];return d};
const gExempt=t=>{const T=C.T.get(t);if(!T)return false;const d=gExS();return d.exStatus.includes(T.status||'')||(d.exSubj.length&&[...tSubs(T)].some(x=>d.exSubj.includes(x)))};
const genGuards1=genGuards;
genGuards=function(sc){const ex=exNoGuard(),add=[];C.T.forEach((T,id)=>{if(gExempt(id)&&!ex.includes(id)){ex.push(id);add.push(id)}});
try{return genGuards1(sc)}finally{add.forEach(id=>{const i=ex.indexOf(id);if(i>=0)ex.splice(i,1)})}};
const exGuardsView1=exGuardsView;
exGuardsView=function(){const h=exGuardsView1(),d=gExS(),ed=can('exam'),n=[...C.T.keys()].filter(gExempt).length;
const box=`<div class="card"><h3 style="margin-top:0">🚫 إعفاء صنف كامل من الحراسة</h3><p class="sub">مثلاً: مدربات الأشغال. يُعفى كل من وضعيته أو مادته من الأصناف المختارة (${n} أستاذ حالياً).</p>
<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${d.exStatus.map(x=>`<span class="pill">وضعية: ${esc(x)} ${ed?`<a class="lnk" data-act="exGdUnCat" data-k="exStatus" data-v="${esc(x)}">✕</a>`:''}</span>`).join('')}${d.exSubj.map(x=>`<span class="pill">مادة: ${esc(x)} ${ed?`<a class="lnk" data-act="exGdUnCat" data-k="exSubj" data-v="${esc(x)}">✕</a>`:''}</span>`).join('')}${d.exStatus.length+d.exSubj.length?'':'<span class="sub">لا صنف معفى</span>'}
${ed?`<select class="in" data-chg="exGdCat" data-k="exStatus"><option value="">＋ إعفاء وضعية…</option>${statusNames().filter(s=>!d.exStatus.includes(s)).map(s=>`<option>${esc(s)}</option>`).join('')}</select><select class="in" data-chg="exGdCat" data-k="exSubj"><option value="">＋ إعفاء مادة/تخصص…</option>${subjOpts().filter(s=>!d.exSubj.includes(s)).map(s=>`<option>${esc(s)}</option>`).join('')}</select>`:''}</div></div>`;
const i=h.indexOf('<h4');return h.indexOf('🚫 المعفَوْن')>=0?h.replace(/(<div class="card"><h3 style="margin-top:0">⚙ قواعد)/,box+'$1'):box+h};
Object.assign(EXT.chg,{exGdCat(e){if(!e.value)return;mutate('إعفاء صنف من الحراسة',e.value,()=>{const a=gExS()[e.dataset.k];if(!a.includes(e.value))a.push(e.value)})}});
Object.assign(EXT.act,{exGdUnCat(e){mutate('إلغاء إعفاء صنف','',()=>{const a=gExS()[e.dataset.k],i=a.indexOf(e.dataset.v);if(i>=0)a.splice(i,1)})}});
const vSections0=vSections;
vSections=function(){const h=vSections0(),B=(DB.exams.cfg.branches&&DB.exams.cfg.branches.length)?DB.exams.cfg.branches:['القصر','العطروش'],ed=can('edit');
const card=`<div class="card"><h3 style="margin-top:0">🏫 فرع كل قسم</h3><p class="sub">يُعتمد في كل المنصة: الامتحانات، الحراس، البرنامج الأسبوعي، التوزيع.</p>
<div class="tbl"><table><thead><tr><th>المستوى</th><th>كل الأقسام</th><th>الأقسام</th></tr></thead><tbody>${DB.levels.filter(l=>l.sections.length).map(l=>`<tr><td><b>${esc(l.name)}</b></td><td><select class="in" data-chg="lvBr2" data-id="${l.id}" ${ed?'':'disabled'}><option value="">—</option>${B.map(b=>`<option>${esc(b)}</option>`).join('')}</select></td><td>${l.sections.map(s=>`<span style="display:inline-flex;gap:4px;align-items:center;margin:2px 10px 2px 0">${esc(s.name)} <select class="in" style="min-width:90px" data-chg="secBr2" data-id="${s.id}" ${ed?'':'disabled'}><option value="">بدون</option>${B.map(b=>`<option ${s.branch===b?'selected':''}>${esc(b)}</option>`).join('')}</select></span>`).join('')}</td></tr>`).join('')}</tbody></table></div></div>`;
const i=h.indexOf('<div class="grid g2">');return i>=0?h.slice(0,i)+card+h.slice(i):h+card};
Object.assign(EXT.chg,{
secBr2(e){const {l,s}=C.S.get(e.dataset.id);mutate('تعيين فرع القسم',secLabel(l,s)+' ← '+(e.value||'بدون'),()=>{s.branch=e.value})},
lvBr2(e){if(!e.value)return;const l=C.Lm.get(e.dataset.id);mutate('تعيين فرع المستوى',l.name+' ← '+e.value,()=>{l.sections.forEach(s=>{s.branch=e.value})})}});
function vTT(){const T=PL().tt||{},W=wk(),nS=Object.values(W.secs||{}).reduce((a,o)=>a+Object.keys(o).length,0),nA=Object.keys(W.ass||{}).filter(t=>Object.keys(W.ass[t]).length).length;
UI.tt=UI.tt||{tab:'official'};const tb=UI.tt.tab;
return `<div class="pagehead"><div><h1>البرنامج الأسبوعي</h1><p class="sub" style="margin:0">البرنامج الرسمي للأقسام، وحصص القرآن وتفريغ المساعدين، واستيرادهما من ملفي Summary. تُبنى عليهما برامج الامتحانات.</p></div>
</div>
<div class="card"><div class="chips"><span class="pill">آخر استيراد: ${T.imported?esc(fdt(T.imported)):'لم يُستورد'}</span><span class="pill">${Object.keys(T.classes||{}).length} قسماً في البرنامج الرسمي</span><span class="pill">${nS} حصة قرآن أسبوعية</span><span class="pill">${nA} أستاذاً بتفريغ مستورد</span></div></div>
<div class="tabs"><button class="${tb==='official'?'on':''}" data-act="ttTab" data-id="official">البرنامج الرسمي للأقسام</button><button class="${tb==='quran'?'on':''}" data-act="ttTab" data-id="quran">حصص القرآن وتفريغ المساعدين</button></div>
${tb==='quran'?qxWeekView():plTTView()}`}
Object.assign(EXT.act,{ttTab(e){UI.tt=UI.tt||{};UI.tt.tab=e.dataset.id;render()}});
const TM_CUR=k=>(k==='qx'?qcfg():ecfg()).term||'t1';
function termBar(k){const P=PL(),cur=TM_CUR(k),ed=can('exam'),store=((P.xt||{})[k])||{},has=id=>id===cur?(k==='qx'?DB.qx.items:DB.exams.items).length:((store[id]||{}).items||[]).length;
return `<div class="card" style="padding:8px 12px"><div class="toolbar" style="margin:0"><b>📚 الفصل:</b>${P.trims.map(t=>`<button class="btn sm ${t.id===cur?'pri':''}" data-act="termSw" data-k="${k}" data-id="${t.id}" ${ed?'':'disabled'}>${esc(t.name)} <span class="pill">${has(t.id)}</span></button>`).join('')}
${ed?`<button class="btn sm" data-act="termCopy" data-k="${k}" title="ينسخ جلسات هذا الفصل إلى فصل آخر فارغاً من التوزيع">⧉ نسخ إلى فصل…</button>`:''}<span class="sub">لكل فصل برنامجه وتوزيعه، ويُحفظ كله للعام القادم.</span></div></div>`}
function termSw(k,to){const P=PL();P.xt=P.xt||{};P.xt[k]=P.xt[k]||{};const D=k==='qx'?DB.qx:DB.exams,cfg=k==='qx'?qcfg():ecfg(),cur=cfg.term||'t1';if(cur===to)return;
P.xt[k][cur]={items:JSON.parse(JSON.stringify(D.items)),period:k==='qx'?cfg.period:undefined};const nx=P.xt[k][to];D.items=nx?nx.items:[];if(k==='qx'&&nx&&nx.period)cfg.period=nx.period;delete P.xt[k][to];cfg.term=to}
Object.assign(EXT.act,{
termSw(e){const n=(PL().trims.find(t=>t.id===e.dataset.id)||{}).name;mutate('تبديل الفصل',n||'',()=>termSw(e.dataset.k,e.dataset.id))},
async termCopy(e){const k=e.dataset.k,P=PL(),cur=TM_CUR(k),opts=P.trims.filter(t=>t.id!==cur);
modal(`<h3>نسخ جلسات الفصل الحالي</h3><p class="sub">تُنسخ المواعيد دون التوزيع (الحراس/الممتحنون) إلى الفصل المختار، ويُستبدل ما فيه.</p><select class="in" id="tcT" style="width:100%">${opts.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><div class="row"><button class="btn" id="tcNo">إلغاء</button><button class="btn pri" id="tcOk">نسخ</button></div>`);
$('#tcNo').onclick=closeModal;$('#tcOk').onclick=()=>{const to=$('#tcT').value;closeModal();mutate('نسخ برنامج فصل',cur+' ← '+to,()=>{const D=k==='qx'?DB.qx:DB.exams;const cp=D.items.map(i=>{const o=JSON.parse(JSON.stringify(i));o.id=uid(k==='qx'?'q':'E');if(k==='qx'){o.subst='';o.groups=[];delete o.cf}else{o.guards={};delete o.gsegs;delete o.gfmt}return o});P.xt=P.xt||{};P.xt[k]=P.xt[k]||{};P.xt[k][to]={items:cp}});toast('نُسخت الجلسات — بدّل الفصل لمراجعتها')}}});
const vExams0=vExams,vQx0=vQx;
const termIns=(h,k)=>{const i=h.indexOf('<div class="tabs"');return i>=0?h.slice(0,i)+termBar(k)+h.slice(i):termBar(k)+h};
vExams=function(){return termIns(vExams0(),'exams')};
vQx=function(){const h=termIns(vQx0(),'qx'),i=h.indexOf('<div class="tabs"'),bar='';return i>=0?h.slice(0,i)+bar+h.slice(i):bar+h};
Object.assign(EXT.act,{
navEd(){UI.navEd=!UI.navEd;renderNav()},
navMv(e){const o=navSorted().map(x=>x[0]),i=o.indexOf(e.dataset.id),j=i+(+e.dataset.d);if(i<0||j<0||j>=o.length)return;[o[i],o[j]]=[o[j],o[i]];navOrdSet(o);renderNav()},
navReset(){navOrdSet(null);renderNav()}});
const runChecks0=runChecks;
runChecks=function(){const out=runChecks0(),B=(DB.exams.cfg.branches||[]);
if(B.length>1)DB.levels.forEach(l=>l.sections.forEach(s=>{if(!s.branch)out.push({sev:'warn',cat:'الفروع',msg:`القسم «${secLabel(l,s)}» بلا فرع (يؤثر على الحراس وتوزيع القرآن)`,act:'goto',id:'sections'})}));
const nm=new Map();DB.teachers.forEach(t=>{const k=norm(t.name);if(!k)return;if(!nm.has(k))nm.set(k,[]);nm.get(k).push(t)});
nm.forEach(a=>{if(a.length>1)out.push({sev:'warn',cat:'تكرار',msg:`اسم مكرر في سجل الأساتذة: ${a[0].name} (${a.length} مرات)`,act:'openTeacher',id:a[0].id})});
DB.teachers.forEach(t=>{if(t.lady&&t.gender==='M')out.push({sev:'warn',cat:'بيانات',msg:`الأستاذ ${t.name} مُعلَّم «سيدة» وجنسه ذكر — تحقق`,act:'openTeacher',id:t.id})});
if(qlOn())qxAssist().forEach(t=>{if(!qlLevel(t))out.push({sev:'info',cat:'القرآن',msg:`${tName(t)} بلا مستوى في سلم الكفاءة`,act:'goto',id:'qx'})});
const inc=DB.qx.items.filter(i=>!i.subst||!(i.groups||[]).length||(i.groups||[]).some(g=>!(g.ex||[]).length)).length;if(inc)out.push({sev:'warn',cat:'القرآن',msg:`${inc} جلسة قرآن ناقصة التوزيع (مستخلف أو لجنة)`,act:'goto',id:'qx'});
const nd=DB.exams.items.filter(i=>!i.date).length;if(nd&&DB.exams.items.length)out.push({sev:'info',cat:'الامتحانات',msg:`${nd} مادة بلا تاريخ امتحان في الفصل الحالي`,act:'goto',id:'exams'});
return out};
function qxUnused(){const used=new Set(DB.qx.items.flatMap(qxUse));
return qxAssist().filter(t=>!used.has(t)).map(t=>{let n=0;DB.qx.items.forEach(it=>{const r=qxSecOf(it);if(r&&qxOK(t,r)&&qxAvail(t,it))n++});
return {t,n,why:!DB.qx.items.length?'لا جلسات بعد':n===0?'تفريغه أو فرعه لا يوافق أي جلسة':'متاح في '+n+' جلسة ولم تحتجه القواعد',lv:(qlLevel(t)||{}).name||'—',br:(C.T.get(t)?tBrs(C.T.get(t)).join('، '):'')||'—'}})}
function qxUnusedCard(){const L=qxUnused();
return `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><h3 style="margin:0">📋 المساعدون غير المدرجين في الاختبار (${L.length})</h3>${L.length?'<button class="btn sm" data-act="qxUnusedExp">⬇ تصدير</button>':''}</div>
${L.length?`<div class="tbl"><table><thead><tr><th>الأستاذ(ة)</th><th>الفرع</th><th>المستوى</th><th>السبب</th></tr></thead><tbody>${L.map(o=>`<tr><td><b>${esc(tName(o.t))}</b></td><td>${esc(o.br)}</td><td>${esc(o.lv)}</td><td>${esc(o.why)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="sub">كل المساعدين مدرجون في جلسة واحدة على الأقل.</p>'}</div>`}
const vQx1=vQx;vQx=function(){const h=vQx1(),t=UI.qx&&UI.qx.tab;return (t==='board'||t==='list')?h+qxUnusedCard():h};
Object.assign(EXT.act,{qxUnusedExp(){exportRows([['الأستاذ(ة)','الفرع','المستوى','السبب'],...qxUnused().map(o=>[tName(o.t),o.br,o.lv,o.why])],'المساعدون_غير_المدرجين','xls')}});
const FS_MON=['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const FS_TXT=['#c00000','#2e75b6','#00a651','#7030a0','#ed7d31','#bf9000','#00a3a3','#c2185b','#548235','#1f3864'];
const FS_DAY=['#e2efda','#fff2cc','#e2efda','#fce4d6','#ddebf7','#ededed'],FS_SEC=['#e2efda','#fff2cc','#fce4d6','#ddebf7','#ededed','#e4dfec'];
const fsAdd=(s,n)=>{const d=pdate(s);d.setDate(d.getDate()+n);return d};
const fsDate=d=>d.getDate()+' '+FS_MON[d.getMonth()]+' '+d.getFullYear();
const fsPhase=l=>/متوسط/.test(l.name)?'mid':/(ثانوي|ث\.|\bث\b)/.test(l.name)?'sec':'oth';
function fsScopes(){const Ls=plFirstLevels(),o=[['all','كل الأقسام المحددة']],sp=UI.pl.fk==='sep',N=l=>sp&&apIsCert(l);if(Ls.some(l=>fsPhase(l)==='mid'&&!N(l)))o.push(['ph:mid','الطور المتوسط'+(sp?' (بدون الرابعة)':'')]);if(Ls.some(l=>fsPhase(l)==='sec'&&!N(l)))o.push(['ph:sec','الطور الثانوي'+(sp?' (بدون الثالثة)':'')]);if(Ls.some(N))o.push(['cert','أقسام الشهادة']);Ls.forEach(l=>o.push(['lv:'+l.id,l.name]));return o}
function fsSecs(sc){let Ls=plFirstLevels();if(sc==='cert')Ls=Ls.filter(l=>UI.pl.fk==='sep'&&apIsCert(l));else if(sc.startsWith('ph:'))Ls=Ls.filter(l=>fsPhase(l)===sc.slice(3)&&!(UI.pl.fk==='sep'&&apIsCert(l)));else if(sc.startsWith('lv:'))Ls=Ls.filter(l=>l.id===sc.slice(3));return Ls.flatMap((l,li)=>apUnit(l)?[{l,s:l.sections[0],i:li,u:1,lbl:l.name,br:[...new Set(l.sections.map(z=>z.branch).filter(Boolean))].join('، ')}]:l.sections.map((s,i)=>({l,s,i,lbl:l.name+' '+s.name,br:s.branch||''})))}
const fsTeach=n=>{n=String(n||'').trim();return /^أ[\.\s]/.test(n)?n:'أ. '+n};
function fsModel(sc){const F=plF(),st=fsSt(F),sl=plSlots(),g=F.grid,S=fsSecs(sc),sc0={};let ci=0;const colOf=nm=>{if(!(nm in sc0))sc0[nm]=FS_TXT[ci++%FS_TXT.length];return sc0[nm]};
const cell=(x,di,j)=>{const c=(g[x.s.id]||{})[di+'|'+sl[j].s]||{};if(c.sub){const sb=x.l.subjects.find(z=>z.id===c.sub)||{},t=x.u?'':plCellTeacher(x.l,x.s,c);return {key:'S:'+x.l.id+c.sub+'|'+t,txt:(sb.name||'')+(t?' - '+fsTeach(tName(t)):''),col:((st.subCol||{})[sb.name])||colOf(sb.name||''),bg:(st.subBg||{})[sb.name]||'',b:st.bold,ev:false,sub:sb.name}}
if(c.txt)return {key:'T:'+c.txt,txt:c.txt,col:st.evCol,bg:st.evBg,ev:true};return {key:'',txt:'',col:'#000'}};
const days=fsDays().map(di=>{const rows=S.map(x=>sl.map((_,j)=>cell(x,di,j))),cov=S.map(()=>sl.map(()=>false)),out=S.map(()=>[]);
for(let r=0;r<S.length;r++)for(let j=0;j<sl.length;j++){if(cov[r][j])continue;const c=rows[r][j];let cs=1,rs=1;
if(c.key){while(j+cs<sl.length&&!cov[r][j+cs]&&rows[r][j+cs].key===c.key)cs++;
if(c.ev)while(r+rs<S.length&&Array.from({length:cs},(_,k)=>rows[r+rs][j+k].key===c.key&&!cov[r+rs][j+k]).every(Boolean))rs++}
for(let a=0;a<rs;a++)for(let b=0;b<cs;b++)cov[r+a][j+b]=true;out[r].push({j,cs,rs,c})}
return {di,out}});
const hrs=[];[...new Set(S.map(x=>x.l.id))].forEach(id=>{const l=S.find(x=>x.l.id===id).l,cnt=new Map();S.filter(x=>x.l.id===id).forEach(x=>{const m=new Map();fsDays().forEach(di=>sl.forEach((s0,j)=>{const c=(g[x.s.id]||{})[di+'|'+s0.s];if(c&&c.sub){const sb=l.subjects.find(z=>z.id===c.sub);if(sb)m.set(sb.name,(m.get(sb.name)||0)+1)}}));m.forEach((v,k)=>cnt.set(k,Math.max(cnt.get(k)||0,v)))});
if(cnt.size)hrs.push({l,rows:[...cnt.entries()]})});
const sh=sl.reduce((a,s0)=>a+(tmin(s0.e)-tmin(s0.s)),0)/Math.max(1,sl.length)/60;
return {F,sl,S,days,hrs,sh}}
function fsHead(M){const F=M.F,O=F.sheet||{},d0=F.start?fsAdd(F.start,0):null,d1=F.start?fsAdd(F.start,Math.max(...fsDays())):null,lv=[...new Set(M.S.map(x=>x.l.name))],br=[...new Set(M.S.flatMap(x=>x.u?x.l.sections:[x.s]).map(z=>z.branch).filter(Boolean))];
const per=d0?` ــ من ${fsDate(d0)} إلى ${fsDate(d1)}م`:'';
return {l1:O.l1||(DB.meta.school||'')+(DB.meta.year?'     ـــــــ  السنة الدراسية: '+DB.meta.year:''),
l2:O.l2||(F.title||'برنامج الأسبوع الأول')+per,l3:O.l3!==undefined&&O.l3!==''?O.l3:(lv.length?'لـ'+lv.join(' - '):''),l4:O.l4!==undefined&&O.l4!==''?O.l4:(br.length?'الدراسة في '+(br.length>1?'الفرعين: ':'مؤسسة ')+br.join(' و'):''),logo:O.logo!==false&&!!DB.meta.logo}}
const fsSide=F=>F.sheet&&F.sheet.side!==undefined?!!F.sheet.side:(UI.pl.fk==='sep');
const FS_ST0={fs:12,rh:0,bw:1,bc:'#444444',fam:'',headBg:'#ddebf7',evCol:'#c00000',evBg:'',bold:0};
const fsSt=F=>({...FS_ST0,...((F||plF()).sheet||{}).st});
const fsDayBg=(F,di)=>((fsSt(F).dayBg||{})[di])||FS_DAY[di%FS_DAY.length];
const fsSecBg=(F,x)=>((fsSt(F).secBg||{})[x.l.id])||FS_SEC[x.i%FS_SEC.length];
function fsStyleCss(F){const t=fsSt(F);return `.fsx{font-size:${t.fs}px;${t.fam?'font-family:'+t.fam+';':''}}.fsx th,.fsx td{border:${t.bw}px solid ${t.bc};${t.rh?'height:'+t.rh+'px;':''}}.fsx th{background:${t.headBg}}`}
const FS_FOOT='مع خالص دعواتنا لك بالتوفيق والسداد والنجاح ....';
function fsHTML(sc,forPrint){const M=fsModel(sc);if(!M.S.length)return '';const H=fsHead(M),n=M.sl.length,F=M.F,e=esc;
const tb=`<table class="fsx"><thead><tr><th colspan="2" class="c0"></th>${M.sl.map(s=>`<th>${hhmm(s.s)} - ${hhmm(s.e)}</th>`).join('')}</tr></thead><tbody>${M.days.map(d=>d.out.map((cs,r)=>{const x=M.S[r];
return `<tr>${r===0?`<td rowspan="${M.S.length}" class="fsd" style="background:${fsDayBg(F,d.di)}"><b>${QX_DAYS[d.di]}</b><br>${F.start?fsDate(fsAdd(F.start,d.di)):''}${fsAtt(d.di)?`<br><small style="font-weight:400">${e(fsAtt(d.di))}</small>`:''}</td>`:''}<td class="fss" style="background:${fsSecBg(F,x)}">${e(x.lbl)}${x.br?`<br><small>${e(x.br)}</small>`:''}</td>${cs.map(({cs:c,rs,c:k})=>`<td${c>1?` colspan="${c}"`:''}${rs>1?` rowspan="${rs}"`:''} style="color:${k.col};${k.bg?'background:'+k.bg+';':''}${k.ev||k.b?'font-weight:700':''}">${e(k.txt)}</td>`).join('')}</tr>`}).join('')).join('')}</tbody></table>`;
const hr=(fsSide(F)&&M.hrs.length)?`<div class="fsh"><div class="fsht">المواد الأساسية لكل شعبة والحجم الساعي الخاص بالأسبوع الأول</div>${M.hrs.map(h=>{const tot=h.rows.reduce((a,r)=>a+r[1],0);return `<table class="fsx"><thead><tr><th colspan="2">${e(h.l.name)}</th></tr></thead><tbody>${h.rows.map(([k,v])=>`<tr><td style="text-align:right">${e(k)}</td><td>${v}</td></tr>`).join('')}<tr><td><b>مجموع الفرص / أسبوع</b></td><td><b>${tot}</b></td></tr><tr><td><b>مجموع الحصص (ساعات)</b></td><td><b>${Math.round(tot*M.sh*10)/10}</b></td></tr></tbody></table>`}).join('')}</div>`:'';
return `<div class="fsw"><div class="fsT" style="position:relative">${H.logo?(logoWide()?`<img src="${DB.meta.logo}" alt="" style="display:block;margin:0 auto 6px;max-width:100%;max-height:90px">`:`<img src="${DB.meta.logo}" alt="" style="position:absolute;right:0;top:0;height:64px">`):''}<div>${e(H.l1)}</div><div style="font-size:1.25em;font-weight:700;color:#c00000">${e(H.l2)}</div><div style="color:#c00000">${e(H.l3)}</div><div style="color:#c00000;font-weight:700">${e(H.l4)}</div></div><div class="fsr">${tb}${hr}</div><div class="fsF">${e(F.footer||FS_FOOT)}</div></div>`}
const FS_CSS=`.fsw{direction:rtl;font-family:inherit}.fsT{text-align:center;line-height:1.7;margin-bottom:6px}.fsr{display:flex;gap:14px;align-items:flex-start}.fsx{border-collapse:collapse;font-size:12px}.fsx th,.fsx td{border:1px solid #444;padding:4px 6px;text-align:center;vertical-align:middle}.fsx th{background:#ddebf7;font-weight:700}.fsx th.c0{background:#fff;border:0}.fsd{font-size:11px;min-width:76px}.fss{font-weight:600;min-width:92px}.fsh{min-width:210px}.fsht{font-weight:700;text-align:center;margin-bottom:4px;font-size:12px}.fsh table{width:100%;margin-bottom:8px}.fsF{margin-top:10px;text-align:center}`;
function fsXlsx(sc){const M=fsModel(sc),H=fsHead(M),wb=new XWB(),n=M.sl.length,sh=wb.addSheet('الأسبوع الأول',{});
const st=fsSt(M.F),X=c=>String(c||'').replace('#','').toUpperCase(),hasH=fsSide(M.F)&&M.hrs.length,C0=3,W=2+n,HC=W+2,thin='444444';let r=1;const last=hasH?HC+1:W;
const lgo=H.logo&&useLogo(wb,{logo:1,head:1})&&!logoWide(),c1=lgo?2:1;if(lgo){sh.box(1,1,4,1,null,{});sh.logo={col:0,row:0,w:62,h:62}}
sh.box(1,c1,1,last,H.l1,{b:1,sz:14,al:'c'});sh.h(1,26);sh.box(2,c1,2,last,H.l2,{b:1,sz:16,c:'C00000',al:'c'});sh.h(2,28);if(H.l3){sh.box(3,c1,3,last,H.l3,{b:1,sz:13,c:'C00000',al:'c'});sh.h(3,24)}if(H.l4){sh.box(4,c1,4,last,H.l4,{b:1,sz:13,c:'C00000',al:'c'});sh.h(4,24)}
r=6;sh.box(r,1,r,2,'',{});M.sl.forEach((s,j)=>sh.set(r,C0+j,hhmm(s.s)+' - '+hhmm(s.e),{b:1,sz:st.fs+1,bg:X(st.headBg),bd:X(st.bc),al:'c'}));sh.h(r,26);r++;
M.days.forEach(d=>{const r0=r;d.out.forEach((cs,ri)=>{const x=M.S[ri];sh.set(r,2,x.lbl+(x.br?' ('+x.br+')':''),{b:1,sz:st.fs,bg:X(fsSecBg(M.F,x)),bd:X(st.bc),al:'c'});
cs.forEach(({j,cs:c,rs,c:k})=>{sh.box(r,C0+j,r+rs-1,C0+j+c-1,k.txt,{sz:st.fs+1,b:k.ev||k.b?1:0,c:X(k.col).padEnd(6,'0'),bg:k.bg?X(k.bg):undefined,bd:X(st.bc),al:'c'})});sh.h(r,st.rh?Math.round(st.rh*.75):34);r++});
sh.box(r0,1,r-1,1,QX_DAYS[d.di]+(M.F.start?'\n'+fsDate(fsAdd(M.F.start,d.di)):'')+(fsAtt(d.di)?'\n'+fsAtt(d.di):''),{b:1,sz:st.fs,bg:X(fsDayBg(M.F,d.di)),bd:X(st.bc),al:'c'})});
if(hasH){let hr=6;sh.box(hr,HC,hr,HC+1,'المواد الأساسية لكل شعبة والحجم الساعي الخاص بالأسبوع الأول',{b:1,sz:12,bg:'DDEBF7',bd:thin,al:'c'});hr++;
M.hrs.forEach(h=>{const tot=h.rows.reduce((a,x)=>a+x[1],0);sh.box(hr,HC,hr,HC+1,h.l.name,{b:1,sz:12,bg:'FFF2CC',bd:thin,al:'c'});hr++;h.rows.forEach(([k,v])=>{sh.set(hr,HC,k,{sz:12,bd:thin,al:'r'});sh.set(hr,HC+1,v,{sz:12,bd:thin,al:'c'});hr++});
sh.set(hr,HC,'مجموع الفرص / أسبوع',{b:1,sz:12,bd:thin});sh.set(hr,HC+1,tot,{b:1,sz:12,bd:thin,al:'c'});hr++;sh.set(hr,HC,'مجموع الحصص (ساعات)',{b:1,sz:12,bd:thin});sh.set(hr,HC+1,Math.round(tot*M.sh*10)/10,{b:1,sz:12,bd:thin,al:'c'});hr+=2})}
sh.box(r+1,1,r+1,last,M.F.footer||FS_FOOT,{b:1,sz:13,al:'c'});sh.h(r+1,28);
sh.widths=[16,24,...Array(n).fill(34),3,30,10];sh.orient='landscape';return wb}
function fsScopeName(sc){const o=fsScopes().find(x=>x[0]===sc);return o?o[1]:'كل الأقسام'}
function fsStyleUI(sc){const t=fsSt(),M=fsModel(sc),F=plF(),subs=[...new Set(M.S.flatMap(x=>x.l.subjects.map(z=>z.name)).filter(n=>M.days.some(d=>0)||1))].filter(n=>M.S.some(x=>Object.values(F.grid[x.s.id]||{}).some(c=>c.sub&&(x.l.subjects.find(z=>z.id===c.sub)||{}).name===n)));
const col=(k,v,n)=>`<input type="color" style="width:46px;height:30px;padding:0" value="${v||'#ffffff'}" data-chg="fsStyle" data-k="${k}"${n!==undefined?` data-n="${esc(String(n))}"`:''}>`,num=(k,v,mn,mx)=>`<input class="in" type="number" min="${mn}" max="${mx}" style="width:80px" value="${v}" data-chg="fsStyle" data-k="${k}">`;
const lvs=[...new Map(M.S.map(x=>[x.l.id,x.l])).values()];
return `<details class="card" style="margin:0 0 8px"><summary style="cursor:pointer"><b>🎨 تنسيق الجدول (الخط والألوان)</b></summary>
<div class="toolbar" style="align-items:flex-end;margin-top:8px"><label>حجم الخط ${num('fs',t.fs,8,24)}</label><label>ارتفاع الصف (px، 0=تلقائي) ${num('rh',t.rh,0,120)}</label><label>سمك الحدود ${num('bw',t.bw,0,4)}</label><label>لون الحدود ${col('bc',t.bc)}</label><label>لون رأس الحصص ${col('headBg',t.headBg)}</label>
<label>الخط <select class="in" data-chg="fsStyle" data-k="fam"><option value="">الافتراضي</option>${[['Tajawal','Tajawal'],['Cairo','Cairo'],['Amiri','Amiri (نسخ)'],['Noto Naskh Arabic','Naskh'],['Tahoma','Tahoma']].map(([v,n])=>`<option value="${v}" ${t.fam===v?'selected':''}>${n}</option>`).join('')}</select></label>
<label style="flex-direction:row;display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" data-chg="fsStyle" data-k="bold" ${t.bold?'checked':''}> خط عريض للمواد</label></div>
<p class="sub" style="margin:10px 0 4px">ألوان أيام الأسبوع</p><div class="toolbar">${fsDays().map(di=>`<label>${QX_DAYS[di]} ${col('dayBg',fsDayBg(F,di),di)}</label>`).join('')}</div>
<p class="sub" style="margin:10px 0 4px">لون خانة المستوى/القسم</p><div class="toolbar">${lvs.map(l=>`<label>${esc(l.name)} ${col('secBg',fsSecBg(F,M.S.find(x=>x.l===l)),l.id)}</label>`).join('')}</div>
<p class="sub" style="margin:10px 0 4px">ألوان المواد (النص | الخلفية)</p><div class="toolbar">${subs.map(n=>{const c0=((M.days.flatMap(d=>d.out.flat()).find(z=>z.c.sub===n)||{}).c||{}).col||'#000000';return `<label>${esc(n)} ${col('subCol',c0,n)} ${col('subBg',(t.subBg||{})[n]||'#ffffff',n)}</label>`}).join('')||'<span class="sub">لا مواد مُدرجة بعد</span>'}</div>
<p class="sub" style="margin:10px 0 4px">الأنشطة العامة (نص | خلفية)</p><div class="toolbar"><label>النص ${col('evCol',t.evCol)}</label><label>الخلفية ${col('evBg',t.evBg)}</label><button class="btn sm" data-act="fsStReset">↺ إعادة التنسيق الافتراضي</button></div></details>`}
const plFirstView1=plFirstView;
plFirstView=function(){const sc=UI.pl.fs||'all',scs=fsScopes(),has=plFirstLevels().length>0,F=plF();
const card=has?`<div class="card"><h3 style="margin-top:0">📑 الجدول الموحَّد (بتنسيق مؤسسة النور)</h3>
<div class="toolbar" style="margin:0 0 8px">${scs.map(([k,n])=>`<button class="btn sm ${k===sc?'pri':''}" data-act="fsScope" data-id="${k}">${esc(n)}</button>`).join('')}</div>
${can('edit')?`<details class="card" style="margin:0 0 8px"><summary style="cursor:pointer"><b>✎ تعديل ترويسة الجدول</b></summary><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:8px;margin-top:8px">
<label>السطر الأول (المؤسسة والسنة)<input class="in" value="${esc((F.sheet||{}).l1||'')}" placeholder="${esc(fsHead(fsModel(sc)).l1)}" data-chg="fsOpt" data-k="l1"></label>
<label>عنوان البرنامج والتاريخ<input class="in" value="${esc((F.sheet||{}).l2||'')}" placeholder="${esc(fsHead(fsModel(sc)).l2)}" data-chg="fsOpt" data-k="l2"></label>
<label>سطر المستويات<input class="in" value="${esc((F.sheet||{}).l3||'')}" placeholder="${esc(fsHead(fsModel(sc)).l3)}" data-chg="fsOpt" data-k="l3"></label>
<label>سطر فرع الدراسة<input class="in" value="${esc((F.sheet||{}).l4||'')}" placeholder="${esc(fsHead(fsModel(sc)).l4)}" data-chg="fsOpt" data-k="l4"></label></div>
<div class="toolbar"><label style="flex-direction:row;display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" data-chg="fsOpt" data-k="logo" ${(F.sheet||{}).logo===false?'':'checked'}> إظهار الشعار${DB.meta.logo?'':' (لم يُرفع شعار في الإعدادات)'}</label>
<label style="flex-direction:row;display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" data-chg="fsOpt" data-k="side" ${fsSide(F)?'checked':''}> إظهار الجدول الجانبي (الحجم الساعي)</label></div><p class="sub">اترك الحقل فارغاً ليُملأ تلقائياً (النص الرمادي).</p></details>`:''}
${can('edit')?fsStyleUI(sc):''}
<div class="toolbar" style="margin:0 0 8px"><label>عبارة الختام <input class="in" style="min-width:320px" value="${esc(F.footer||FS_FOOT)}" data-chg="fsFoot"></label><button class="btn" data-act="fsPrint">🖨 طباعة</button><button class="btn" data-act="fsXls">⬇ Excel</button></div>
<style>${FS_CSS+fsStyleCss()}</style><div style="overflow:auto;border:1px solid var(--bd,#ddd);border-radius:8px;padding:10px;background:#fff;color:#000">${fsHTML(sc)||'<p class="sub">لا حصص مُدرجة في هذا النطاق بعد.</p>'}</div></div>`:'';
return plFirstView1()+'<!--FS-->'+card};
Object.assign(EXT.act,{fsStReset(){mutate('إعادة تنسيق الجدول','',()=>{const F=plF();if(F.sheet)delete F.sheet.st})},fsScope(e){UI.pl.fs=e.dataset.id;render()},
fsPrint(){if(viewerBlocked())return;const sc=UI.pl.fs||'all',b=fsHTML(sc);if(!b)return toast('لا حصص مُدرجة في هذا النطاق','warn');
const st=document.createElement('style');st.textContent=FS_CSS+fsStyleCss()+'@page{size:A4 landscape;margin:8mm}';document.head.appendChild(st);
$('#print').innerHTML='<div class="doc">'+b+'</div>';const done=()=>{st.remove();$('#print').innerHTML=''};window.addEventListener('afterprint',done,{once:true});setTimeout(()=>{try{window.print()}catch(e){done();toast('الطباعة غير متاحة هنا','warn')}},80)},
fsXls(){if(viewerBlocked())return;const sc=UI.pl.fs||'all';if(!fsSecs(sc).length)return toast('لا أقسام في هذا النطاق','warn');download('برنامج_الأسبوع_الأول_'+fsScopeName(sc).replace(/\s+/g,'_')+'.xlsx',fsXlsx(sc).build(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')}});
Object.assign(EXT.chg,{fsStyle(e){const k=e.dataset.k,n=e.dataset.n,v=e.type==='checkbox'?(e.checked?1:0):e.type==='number'?+e.value:e.value;
mutate('تنسيق الجدول الموحّد','',()=>{const F=plF();F.sheet=F.sheet||{};const st=F.sheet.st=F.sheet.st||{};if(n!==undefined){st[k]=st[k]||{};st[k][n]=v}else st[k]=v})},fsOpt(e){const k=e.dataset.k;mutate('ترويسة الجدول الموحّد','',()=>{const F=plF();F.sheet=F.sheet||{};F.sheet[k]=e.type==='checkbox'?e.checked:e.value.trim()})},fsFoot(e){mutate('عبارة ختام البرنامج','',()=>{plF().footer=e.value})}});
const GEN_TRIES=14;
const gVar=a=>{if(!a.length)return 0;const m=a.reduce((x,y)=>x+y,0)/a.length;return a.reduce((x,y)=>x+(y-m)*(y-m),0)/a.length};
function qxScore(items){let p=0,tot=0;const load=new Map(),by=new Map();
items.forEach(i=>{if(!i.subst)p+=300;if(!i.groups.length)p+=1000;tot+=i.groups.length;qxUse(i).forEach(t=>load.set(t,(load.get(t)||0)+1));const k=i.date+'|'+i.start;if(!by.has(k))by.set(k,[]);by.get(k).push(i.groups.length)});
by.forEach(a=>{p+=40*(Math.max(...a)-Math.min(...a))});return p+8*gVar([...load.values()])-3*tot}
const qxGen0=qxGen;
qxGen=function(only){let best=null;GEN_ON=true;
try{for(let k=0;k<GEN_TRIES;k++){GEN_RK.clear();const sh=qxGen0(only),items=DB.qx.items.filter(i=>!only||only.has(i.id)),sc=qxScore(items);
if(!best||sc<best.sc)best={sc,sh,snap:items.map(i=>({i,subst:i.subst,groups:JSON.parse(JSON.stringify(i.groups))}))}}}
finally{GEN_ON=false;GEN_RK.clear()}
best.snap.forEach(x=>{x.i.subst=x.subst;x.i.groups=x.groups});QX_LAST={sc:best.sc,n:GEN_TRIES};return best.sh};
const genGuards3=genGuards;
genGuards=function(sc){let best=null;GEN_ON=true;
try{for(let k=0;k<GEN_TRIES;k++){GEN_RK.clear();const r=genGuards3(sc);if(r.err)return r;const its=itemsIn(sc),mins=new Map();
its.forEach(it=>Object.entries(it.guards||{}).forEach(([sid,t])=>{const sg=it.gsegs&&it.gsegs[sid];(sg&&sg.length?sg:[{t,s:it.start,e:it.end}]).forEach(g=>mins.set(g.t,(mins.get(g.t)||0)+tmin(g.e)-tmin(g.s)))}));
const p=1000*r.miss+400*(r.part||0)+gVar([...mins.values()].map(m=>m/60))*6;
if(!best||p<best.p)best={p,r,snap:its.map(i=>({i,g:{...i.guards},sg:i.gsegs?JSON.parse(JSON.stringify(i.gsegs)):undefined}))}}}
finally{GEN_ON=false;GEN_RK.clear()}
best.snap.forEach(x=>{x.i.guards=x.g;if(x.sg)x.i.gsegs=x.sg;else delete x.i.gsegs});return {...best.r,tries:GEN_TRIES}};
const apSub=(l,name)=>l.subjects.find(z=>z.name===name);
const apPh=l=>fsPhase(l)==='mid'?'الطور المتوسط':fsPhase(l)==='sec'?'الطور الثانوي':'';
function apSel(){const Ls=plFirstLevels(),v=UI.pl.sel||(UI.pl.lv&&Ls.some(l=>l.id===UI.pl.lv)?UI.pl.lv:(Ls[0]||{}).id);return v}
const apIsCert=l=>plCert('bac').some(z=>z.id===l.id)||plCert('bem').some(z=>z.id===l.id);
const apUnit=l=>UI.pl.fk==='sep'&&!apIsCert(l)&&l.sections.length>0;
function fsDays(){const F=plF();return UI.pl.fk==='sep'||!Array.isArray(F.days)||!F.days.length?[0,1,2,3,4,5]:F.days.slice().sort((a,b)=>a-b)}
const apExp=T=>T.flatMap(x=>x.u?x.l.sections.map(s=>({l:x.l,s})):[x]);
const apNC=l=>UI.pl.fk==='sep'&&apIsCert(l);
function apT(){const Ls=plFirstLevels(),v=apSel();let L;if(v==='all')L=Ls;else if(v==='cert')L=Ls.filter(apNC);else if(v==='ph:mid'||v==='ph:sec')L=Ls.filter(l=>'ph:'+fsPhase(l)===v&&!apNC(l));else L=Ls.filter(l=>l.id===v);if(!L.length)L=Ls.slice(0,1);return L.flatMap(l=>apUnit(l)?[{l,s:l.sections[0],u:1}]:l.sections.map(s=>({l,s})))}
const apDayBg=['#e7f3df','#fdf0c9','#fbe0d2','#dcebf7','#e6e0f3','#ececec'];
function apCell(l,s,k,cf,u){const c=(plF().grid[s.id]||{})[k]||{},t=u?'':plCellTeacher(l,s,c),bad=t&&cf.isBad(s.id,t,k);
return `<td style="${bad?'background:#fde0dc':c.sub||c.txt?'background:#eaf5e4':''};min-width:92px"><select class="in" style="width:100%;font-size:12px" data-chg="plCellSet" ${u?'data-u="1" ':''}data-s="${s.id}" data-k="${k}"><option value=""></option>${l.subjects.map(sb=>`<option value="${sb.id}" ${c.sub===sb.id?'selected':''}>${esc(sb.name)}</option>`).join('')}<option value="~" ${c.txt?'selected':''}>${c.txt?esc(c.txt):'أخرى…'}</option></select>${t?`<div class="sub" style="font-size:11px">${esc(tName(t))}${bad?' ⚠':''}</div>`:''}</td>`}
function apEdit(Ls,ed){const sl=plSlots(),T=apT(),v=apSel(),cf=plConf(),ph=[...new Set(Ls.filter(l=>!apNC(l)).map(fsPhase))],hasC=Ls.some(apNC),sep=UI.pl.fk==='sep';
const opts=Ls.map(l=>`<option value="${l.id}" ${v===l.id?'selected':''}>${esc(l.name)}</option>`).join('')+(ph.includes('mid')?`<option value="ph:mid" ${v==='ph:mid'?'selected':''}>كل أقسام الطور المتوسط${sep?' (بدون الرابعة)':''}</option>`:'')+(ph.includes('sec')?`<option value="ph:sec" ${v==='ph:sec'?'selected':''}>كل أقسام الطور الثانوي${sep?' (بدون الثالثة)':''}</option>`:'')+(hasC?`<option value="cert" ${v==='cert'?'selected':''}>أقسام الشهادة (الرابعة متوسط والثالثة ثانوي)</option>`:'')+`<option value="all" ${v==='all'?'selected':''}>كل المستويات المحددة</option>`;
const rows=fsDays().map(di=>T.map(({l,s,u},ri)=>`<tr>${ri?'':`<th rowspan="${T.length}" style="background:${apDayBg[di%6]};color:#111">${QX_DAYS[di]}</th>`}<th style="white-space:nowrap;background:${apDayBg[di%6]};color:#111;font-size:12px">${esc(u?l.name:l.name+' '+s.name)}${(u?l.sections.every(z=>z.branch===s.branch):1)&&s.branch?'<div class="sub">'+esc(s.branch)+'</div>':''}</th>${sl.map(x=>apCell(l,s,di+'|'+x.s,cf,u)).join('')}</tr>`).join('')).join('');
const dayBar=UI.pl.fk==='sep'||!can('edit')?'':`<div class="toolbar" style="margin:0 0 8px"><b>أيام الدراسة:</b>${QX_DAYS.map((d,i)=>`<label style="display:inline-flex;gap:4px;align-items:center"><input type="checkbox" style="width:auto" data-chg="plDay" data-id="${i}" ${fsDays().includes(i)?'checked':''}> ${d}</label>`).join('')}</div>`;
return `<div class="card">${dayBar}<div class="toolbar"><label>النطاق <select class="in" data-chg="plLv">${opts}</select></label><span class="pill">${T.length} قسم</span></div>
<div style="overflow:auto;margin-top:8px"><table class="wkt" style="max-width:none"><thead><tr><th></th><th></th>${sl.map((x,i)=>`<th>${i+1}<div class="sub">${hhmm(x.s)}–${hhmm(x.e)}</div></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
<p class="sub">اختر المادة في كل خانة؛ يظهر الأستاذ المسنَد للقسم تلقائياً، و⚠ يعني أن الأستاذ في قسمين معاً في الخانة نفسها.</p>
<details><summary style="cursor:pointer">عدد الحصص المُدرجة لكل قسم</summary>${T.map(({l,s,u})=>`<div style="margin-top:6px"><b>${esc(u?l.name:l.name+' '+s.name)}</b>${plHoursBox(l,s)}</div>`).join('')}</details>
${ed?`<div class="toolbar" style="margin-top:8px"><button class="btn" data-act="plCopy">⧉ نسخ أول قسم من كل مستوى إلى بقية أقسامه</button><button class="btn bad" data-act="plClr">🗑 مسح جداول النطاق</button><button class="btn" data-act="plFromTT">↧ ملء النطاق من البرنامج الرسمي</button></div>`:''}</div>`}
const apGrid=(g,fromL,toL)=>{const o={};Object.entries(g||{}).forEach(([k,c])=>{if(c.txt)o[k]={txt:c.txt};else if(c.sub){const sb=fromL.subjects.find(z=>z.id===c.sub),t=sb&&apSub(toL,sb.name);if(t)o[k]={sub:t.id}}});return o};
Object.assign(EXT.act,{
plCopy(){let n=0;const by=new Map();apT().forEach(x=>{if(!by.has(x.l))by.set(x.l,[]);by.get(x.l).push(x.s)});
mutate('نسخ جدول أول قسم لكل مستوى','',()=>{by.forEach((S,l)=>{S.slice(1).forEach(z=>{plF().grid[z.id]=apGrid(plF().grid[S[0].id],l,l);n++})})});toast(n?'نُسخ إلى '+n+' قسم':'لا أقسام أخرى','warn')},
plFromTT(){const tt=PL().tt;if(!tt||!tt.imported)return toast('استورد البرنامج الأسبوعي الرسمي أولاً','warn');const T=apExp(apT());let n=0;
mutate('ملء النطاق من الرسمي',T.length+' قسم',()=>{T.forEach(({l,s})=>{const src=tt.classes[s.id];if(!src)return;const g={};Object.entries(src).forEach(([k,c])=>{const sb=ttSubj(l,c.s);g[k]=sb?{sub:sb.id}:{txt:c.s};n++});plF().grid[s.id]=g})});toast('مُلئت '+n+' خانة')},
async plClr(){const T=apExp(apT());if(await confirmDlg('مسح جداول '+T.length+' قسم؟','مسح'))mutate('مسح جداول نطاق',T.length+' قسم',()=>{T.forEach(x=>{delete plF().grid[x.s.id]})})}});
Object.assign(EXT.chg,{plCellSet(e){const sid=e.dataset.s,k=e.dataset.k;let v=e.value,txt='';if(v==='~'){txt=(prompt('اكتب النشاط (مثل: استقبال، تقويم تشخيصي)')||'').trim();if(!txt){render();return}v=''}
const l=plFirstLevels().find(x=>x.sections.some(z=>z.id===sid)),ids=e.dataset.u&&l?l.sections.map(z=>z.id):[sid];
mutate('حصة في برنامج الأسبوع الأول',ids.length>1?ids.length+' قسم':'',()=>{ids.forEach(id=>{const g=(plF().grid[id]=plF().grid[id]||{});if(!v&&!txt)delete g[k];else g[k]=txt?{txt}:{sub:v}})})},plDay(e){const i=+e.dataset.id;mutate('أيام الدراسة','',()=>{const F=plF(),cur=new Set(fsDays());e.checked?cur.add(i):cur.delete(i);if(!cur.size)cur.add(i);F.days=[...cur].sort((a,b)=>a-b)})},plLv(e){UI.pl.sel=e.value;if(!e.value.startsWith('ph:')&&e.value!=='all')UI.pl.lv=e.value;render()}});
function atCfg(){const F=plF();if(!F.att){const all=DB.levels.filter(l=>l.sections.length),A=all.filter(l=>/(الأولى|الثانية|الثالثة)\s*(متوسط)/.test(l.name)).map(l=>l.id);
F.att={title:'أسبوع القرآن الكريم',txt:'استظهار سورة الملك',A:{lv:A,days:[0,2,4]},B:{days:[1,3,5]}}}return F.att}
const atLv=()=>DB.levels.filter(l=>l.sections.length);
const atB=a=>atLv().filter(l=>!a.A.lv.includes(l.id));
const atNames=ls=>ls.map(l=>l.name.replace(/^السنة\s*/,'')).join('، ');
function fsAtt(di){const F=plF();if(UI.pl.fk!=='sep'||!F.att||!F.attOn)return '';const a=F.att,sel=new Set(plFirstLevels().map(l=>l.id)),out=[];
if(a.A.days.includes(di)){const L=atLv().filter(l=>a.A.lv.includes(l.id)&&sel.has(l.id));if(L.length)out.push(atNames(L))}
if(a.B.days.includes(di)){const L=atB(a).filter(l=>sel.has(l.id));if(L.length)out.push(atNames(L))}return out.join(' | ')}
function atCard(){if(UI.pl.fk!=='sep'||!can('edit'))return '';const a=atCfg(),Bl=atB(a),dayBox=(g,days)=>QX_DAYS.map((d,i)=>`<label style="display:inline-flex;gap:4px;align-items:center;margin:2px 8px 2px 0"><input type="checkbox" style="width:auto" data-chg="atDay" data-g="${g}" data-d="${i}" ${days.includes(i)?'checked':''}> ${d}</label>`).join('');
return `<div class="card"><h3 style="margin-top:0">📖 أسبوع القرآن الكريم — بداية العام الدراسي</h3><p class="sub">برنامج القرآن وحده لكل المستويات: استظهار سورة الملك، والحضور يوماً بيوم بين مجموعتين.</p>
<div class="toolbar"><label>العنوان<input class="in" style="min-width:220px" value="${esc(a.title)}" data-chg="atF" data-k="title"></label><label>الحصة (النشاط)<input class="in" style="min-width:240px" value="${esc(a.txt)}" data-chg="atF" data-k="txt"></label></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:8px">
<div class="card" style="margin:0"><b>المجموعة الأولى</b><div class="sub">المستويات:</div>${atLv().map(l=>`<label style="display:inline-flex;gap:4px;align-items:center;margin:2px 8px 2px 0"><input type="checkbox" style="width:auto" data-chg="atLv" data-id="${l.id}" ${a.A.lv.includes(l.id)?'checked':''}> ${esc(l.name)}</label>`).join('')}<div class="sub" style="margin-top:6px">أيام حضورها:</div>${dayBox('A',a.A.days)}</div>
<div class="card" style="margin:0"><b>المجموعة الثانية (بقية المستويات)</b><div class="sub">المستويات: ${esc(atNames(Bl))||'—'}</div><div class="sub" style="margin-top:6px">أيام حضورها:</div>${dayBox('B',a.B.days)}</div></div>
<div class="toolbar" style="margin-top:8px"><button class="btn pri" data-act="atGen">⚡ توليد برنامج أسبوع القرآن</button><span class="sub">يستبدل جداول المستويات المشمولة ويحدّدها كلها لهذا البرنامج.</span></div></div>`}
const plFirstView3=plFirstView;
plFirstView=function(){return plFirstView3().replace('<!--FS-->',atCard())};
Object.assign(EXT.act,{atGen(){const a=atCfg(),A=atLv().filter(l=>a.A.lv.includes(l.id)),B=atB(a),sl=plSlots();if(!A.length&&!B.length)return toast('لا مستويات','warn');
mutate('توليد برنامج أسبوع القرآن',a.title,()=>{const F=plF();F.levels=[...A,...B].map(l=>l.id);F.title=a.title;F.attOn=true;F.sheet=F.sheet||{};F.sheet.side=false;
[[A,a.A.days],[B,a.B.days]].forEach(([L,days])=>L.forEach(l=>l.sections.forEach(s=>{const g={};days.forEach(d=>sl.forEach(x=>{g[d+'|'+x.s]={txt:a.txt}}));F.grid[s.id]=g})))});
toast('وُلّد برنامج '+a.title)}});
Object.assign(EXT.chg,{
atF(e){mutate('إعداد أسبوع القرآن','',()=>{atCfg()[e.dataset.k]=e.value.trim()},{rerender:false})},
atLv(e){mutate('إعداد أسبوع القرآن','',()=>{const a=atCfg(),i=a.A.lv.indexOf(e.dataset.id);if(e.checked&&i<0)a.A.lv.push(e.dataset.id);if(!e.checked&&i>=0)a.A.lv.splice(i,1)})},
atDay(e){mutate('أيام أسبوع القرآن','',()=>{const a=atCfg(),L=a[e.dataset.g].days,d=+e.dataset.d,i=L.indexOf(d);if(e.checked&&i<0)L.push(d);if(!e.checked&&i>=0)L.splice(i,1)})}});
const M_MAIN=['dashboard','assign','teachers','plan'];
function mList(){return navSorted().filter(([k])=>!((k==='settings'&&!can('admin'))||(k==='users'&&(!can('admin')||Store.mode==='local'))))}
function mBuild(){let bar=document.getElementById('mbar');if(!bar){bar=document.createElement('nav');bar.id='mbar';document.body.appendChild(bar);const sh=document.createElement('div');sh.id='msheet';document.body.appendChild(sh)}
const L=mList(),main=M_MAIN.map(k=>L.find(x=>x[0]===k)).filter(Boolean),cur=L.find(x=>x[0]===UI.route),inMain=main.some(x=>x[0]===UI.route);
bar.innerHTML=main.map(([k,n,i])=>`<a href="javascript:void 0" data-act="mGo" data-id="${k}" class="${UI.route===k?'on':''}"><span>${i}</span><small>${esc(n.length>10?n.split(' ')[0]:n)}</small></a>`).join('')+`<a href="javascript:void 0" data-act="mSheet" class="${!inMain||UI.mSheet?'on':''}"><span>${!inMain&&cur?cur[2]:'☰'}</span><small>${!inMain&&cur?esc(cur[1].split(' ')[0]):'المزيد'}</small></a>`;
const sh=document.getElementById('msheet');sh.className=UI.mSheet?'open':'';
sh.innerHTML=UI.mSheet?`<div class="mhd"><b>كل الصفحات</b><button class="btn sm" data-act="mSheet">✕ إغلاق</button></div><div class="mgrid">${L.map(([k,n,i])=>`<a href="javascript:void 0" data-act="mGo" data-id="${k}" class="${UI.route===k?'on':''}"><span>${i}</span><small>${esc(n)}</small></a>`).join('')}</div><div class="mft"><button class="btn" data-act="theme">🌓 الوضع الليلي/النهاري</button><button class="btn" data-act="navEd">⇅ ترتيب التبويبات</button></div><p class="sub" style="text-align:center">الإصدار: ${BUILD}</p>`:'';
const t=document.getElementById('mTitle');if(t)t.textContent=cur?cur[2]+' '+cur[1]:''}
function mHead(){const top=document.querySelector('.top');if(!top||document.getElementById('mTitle'))return;
const t=document.createElement('b');t.id='mTitle';top.insertBefore(t,top.firstChild);
const b=document.createElement('button');b.className='btn ghost';b.id='mSearch';b.dataset.act='mSearch';b.textContent='🔍';top.insertBefore(b,top.children[1])}
function mIcon(){return;try{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');x.fillStyle='#1d5fb4';x.fillRect(0,0,180,180);
if(DB.meta.logo){const im=new Image();im.onload=()=>{x.fillStyle='#fff';x.fillRect(0,0,180,180);x.drawImage(im,20,20,140,140);set()};im.onerror=txt;im.src=DB.meta.logo}else txt();
function txt(){x.fillStyle='#fff';x.font='bold 100px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText((DB.meta.school||'م').trim().charAt(0),90,96);set()}
function set(){const u=c.toDataURL('image/png');let l=document.querySelector('link[rel=apple-touch-icon]');if(!l){l=document.createElement('link');l.rel='apple-touch-icon';document.head.appendChild(l)}l.href=u;
let ic=document.querySelector('link[rel=icon]');if(!ic){ic=document.createElement('link');ic.rel='icon';document.head.appendChild(ic)}ic.href=u;
try{const m={name:DB.meta.school||'منصة الإسنادات',short_name:'الإسنادات',display:'standalone',dir:'rtl',lang:'ar',background_color:'#f4f3ef',theme_color:'#1d5fb4',start_url:location.href.split('#')[0],icons:[{src:u,sizes:'180x180',type:'image/png'}]};
let mf=document.querySelector('link[rel=manifest]');if(!mf){mf=document.createElement('link');mf.rel='manifest';document.head.appendChild(mf)}mf.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}))}catch(e){}}}catch(e){}}
let mIc=false;
const render27=render;
render=function(){render27();try{mHead();mBuild();if(!mIc){mIc=true;mIcon()}}catch(e){}};
Object.assign(EXT.act,{mSheet(){UI.mSheet=!UI.mSheet;mBuild()},mGo(e){UI.mSheet=false;const k=e.dataset.id;if(location.hash==='#/'+k){render()}else location.hash='#/'+k;window.scrollTo(0,0)},
mSearch(){const t=document.querySelector('.top');t.classList.toggle('sr');if(t.classList.contains('sr')){const q=document.getElementById('gq');q&&q.focus()}}});
const NAV_GRP={dashboard:'الرئيسية',assign:'البيانات والإسنادات',teachers:'البيانات والإسنادات',lists:'البيانات والإسنادات',extra:'البيانات والإسنادات',sections:'البيانات والإسنادات',exams:'البرامج',qx:'البرامج',plan:'البرامج',tt:'البرامج',env:'البرامج',search:'المتابعة والتقارير',stats:'المتابعة والتقارير',checks:'المتابعة والتقارير',reports:'المتابعة والتقارير',log:'النظام',users:'النظام',settings:'النظام'};
const renderNav28=renderNav;
renderNav=function(){renderNav28();try{if(UI.navEd)return;const nv=document.getElementById('nav');let last='';[...nv.querySelectorAll('a[href^="#/"]')].forEach(a=>{const k=a.getAttribute('href').slice(2),g=NAV_GRP[k]||'';if(g&&g!==last&&k!=='dashboard'){const h=document.createElement('div');h.className='ngh';h.textContent=g;a.parentNode.insertBefore(h,a)}if(g)last=g});nv.querySelectorAll('hr').forEach(h=>h.remove())}catch(e){}};
function dbPath(){const n=(DB.teachers||[]).length,s=(DB.levels||[]).reduce((a,l)=>a+l.sections.length,0);let asgN=0;try{asgN=(C&&C.A?C.A.length:0)}catch(e){}
const P=(typeof PL==='function'?PL():{})||{},ttOk=!!(P.tt&&P.tt.imported),exN=((DB.exams||{}).items||[]).length,qN=((DB.qx||{}).items||[]).length;
const steps=[['البيانات','teachers',n>0&&s>0,n+' أستاذ · '+s+' قسم'],['الإسنادات','assign',asgN>0,asgN?asgN+' إسناد':'لم تُدخل بعد'],['البرنامج الأسبوعي','tt',ttOk,ttOk?'مستورد':'لم يُستورد'],['الامتحانات والقرآن','exams',exN>0||qN>0,(exN+qN)?(exN+' امتحان · '+qN+' حصة قرآن'):'لم تُعدّ بعد'],['فحص الجودة','checks',false,'راجع التعارضات'],['التقارير','reports',false,'اطبع وصدّر']];
return `<div class="card" style="margin-bottom:14px"><b>مسار العمل</b><div class="wfl">${steps.map(([n,k,ok,d],i)=>`<a href="javascript:void 0" data-act="goto" data-id="${k}" class="${ok?'ok':''}"><i>${ok?'✓':i+1}</i><b>${n}</b><small>${esc(d)}</small></a>`).join('')}</div></div>`}
const vDashboard28=vDashboard;
vDashboard=function(){const h=vDashboard28();return h.includes('<div class="grid g4"')?h.replace('<div class="grid g4"',dbPath()+'<div class="grid g4"'):h};
function rotHint(){try{const v=document.getElementById('view');if(!v||document.getElementById('rothint'))return;if(!(matchMedia('(max-width:600px) and (orientation:portrait)').matches)||!['tt','exams','qx','plan'].includes(UI.route)||sessionStorage.getItem('rot_ok'))return;
v.insertAdjacentHTML('afterbegin','<div id="rothint" class="card" style="display:flex;gap:10px;align-items:center;margin-bottom:10px">📱↻ <span style="flex:1">للجداول العريضة، دوّر الهاتف أفقياً لعرض أفضل.</span><button class="btn sm" data-act="rotOk">حسناً</button></div>')}catch(e){}}
const render28=render;render=function(){render28();rotHint()};
Object.assign(EXT.act,{rotOk(){try{sessionStorage.setItem('rot_ok','1')}catch(e){}const h=document.getElementById('rothint');h&&h.remove()}});
const lsG=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},lsP=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function dbAlerts(){let L=[];try{L=runChecks()}catch(e){}const bad=L.filter(x=>x.sev==='bad'),warn=L.filter(x=>x.sev==='warn'),top=[...bad,...warn].slice(0,6);
return `<div class="card" style="margin-bottom:14px"><div class="toolbar" style="margin:0 0 6px"><b>🔔 تنبيهات تحتاج انتباهك</b><span class="pill" style="background:#fde0dc">${bad.length} حرجة</span><span class="pill" style="background:#fff2cc">${warn.length} تنبيه</span><a href="#/checks" class="btn sm" style="margin-inline-start:auto">كل نتائج الفحص</a></div>
${top.length?top.map(x=>`<div class="att"><span>${x.sev==='bad'?'🔴':'🟠'}</span><span style="flex:1">${esc(x.msg)}</span>${x.act?`<button class="btn sm" data-act="${x.act}" data-id="${esc(x.id||'')}">فتح</button>`:''}</div>`).join(''):'<div class="sub">✅ لا توجد مشاكل حرجة — كل شيء على ما يرام.</div>'}</div>`}
function dbSoon(){let ev=[];try{ev=pgEvents()}catch(e){}const t=new Date();t.setHours(0,0,0,0);
const rows=ev.map(e=>{const a=pdate(e.from),b=e.to?pdate(e.to):a;return {e,a,b,d:Math.round((a-t)/864e5),run:a<=t&&b>=t}}).filter(x=>x.run||x.d>=0).sort((x,y)=>x.a-y.a).slice(0,5);
if(!rows.length)return '';const ty=e=>PL_TYPES[e.type]||PL_TYPES.oth;
return `<div class="card" style="margin-bottom:14px"><b>📆 المواعيد القادمة</b>${rows.map(({e,a,b,d,run})=>`<div class="att"><span class="sdot" style="background:${ty(e)[1]}"></span><span style="flex:1"><b>${esc(e.name)}</b> <small class="sub">${esc(ty(e)[0])} · ${esc(e.from)}${e.to?' ← '+esc(e.to):''}</small></span><span class="pill" style="${run?'background:#d6f0dc':''}">${run?'جارية الآن':d===0?'اليوم':d===1?'غداً':'بعد '+d+' يوماً'}</span></div>`).join('')}</div>`}
function dbRecent(){let r=[];try{r=JSON.parse(lsG('dir_recent','[]'))}catch(e){}const L=navSorted();r=r.filter(k=>k!=='dashboard'&&L.some(x=>x[0]===k)).slice(0,5);if(!r.length)return '';
return `<div class="toolbar" style="margin:0 0 12px"><span class="sub">آخر ما فتحتَه:</span>${r.map(k=>{const x=L.find(z=>z[0]===k);return `<button class="btn sm" data-act="mGo" data-id="${k}">${x[2]} ${esc(x[1])}</button>`}).join('')}</div>`}
function dbBackupNote(){const t=+lsG('dir_lastbk','0'),d=t?Math.floor((Date.now()-t)/864e5):null;if(d!==null&&d<7)return '';
return `<div class="card" style="margin-bottom:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">💾 <span style="flex:1">${d===null?'لم تحفظ نسخة احتياطية على جهازك بعد.':'آخر نسخة احتياطية قبل '+d+' يوماً.'} يُنصح بنسخة أسبوعية.</span><button class="btn sm pri" data-act="backup">نزّل نسخة الآن</button></div>`}
const vDashboard29=vDashboard;
vDashboard=function(){const h=vDashboard29();const i=h.indexOf('<div class="card" style="margin-bottom:14px"><b>مسار العمل</b>');
const add=dbRecent()+dbBackupNote()+dbAlerts()+dbSoon();return i<0?h:h.slice(0,i)+add+h.slice(i)};
function fsApply(){const z=+lsG('dir_zoom','100')/100;const v=document.getElementById('view');if(v)v.style.zoom=z===1?'':z}
const render29=render;render=function(){render29();try{let r=[];try{r=JSON.parse(lsG('dir_recent','[]'))}catch(e){}if(UI.route&&r[0]!==UI.route){r=[UI.route,...r.filter(k=>k!==UI.route)].slice(0,8);lsP('dir_recent',JSON.stringify(r))}fsApply();
if(!document.getElementById('zoomBox')){const nv=document.getElementById('nav');if(nv)nv.insertAdjacentHTML('afterend','<div id="zoomBox" style="display:flex;gap:6px;align-items:center;padding:8px 14px;font-size:12px;color:var(--muted)">حجم الخط <button class="btn sm" data-act="zoom" data-d="-10">A−</button><button class="btn sm" data-act="zoom" data-d="10">A+</button><button class="btn sm" data-act="zoom" data-d="0">↺</button></div>')}}catch(e){}};
const gsearchRender29=gsearchRender;
gsearchRender=function(){gsearchRender29();try{const q=($('#gq').value||'').trim();if(!q)return;const L=navSorted().filter(([k,n])=>n.includes(q));if(!L.length)return;const box=$('#gres');
box.insertAdjacentHTML('afterbegin',`<div class="grp">📄 الصفحات</div>`+L.slice(0,4).map(([k,n,i])=>`<div class="it" data-act="mGo" data-id="${k}"><span>${i} ${esc(n)}</span><small>فتح الصفحة</small></div>`).join(''));box.classList.add('open')}catch(e){}};
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName))return;
if(e.altKey&&/^[1-9]$/.test(e.key)){const x=navSorted()[+e.key-1];if(x){e.preventDefault();location.hash='#/'+x[0]}return}
if(e.key==='?'){modal(`<h3>⌨ اختصارات لوحة المفاتيح</h3><div class="att"><b>Ctrl + K</b><span>البحث السريع (أساتذة، أقسام، مواد، صفحات)</span></div><div class="att"><b>Ctrl + Z</b><span>تراجع عن آخر تعديل</span></div><div class="att"><b>Alt + 1…9</b><span>فتح الصفحة رقم n من القائمة</span></div><div class="att"><b>Esc</b><span>إغلاق النوافذ</span></div><div class="att"><b>?</b><span>هذه القائمة</span></div><div class="toolbar"><button class="btn" onclick="closeModal()">إغلاق</button></div>`)}});
Object.assign(EXT.act,{zoom(e){const d=+e.dataset.d;let z=d?Math.max(80,Math.min(150,+lsG('dir_zoom','100')+d)):100;lsP('dir_zoom',z);fsApply();toast('حجم الخط '+z+'%')},
backup(){lsP('dir_lastbk',Date.now());download(`نسخة_احتياطية_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(DB),'application/json');render()}});
const fdT=t=>t?new Date(t).toLocaleString('ar-DZ-u-nu-latn',{dateStyle:'short',timeStyle:'short'}):'—';
const vUsers30=vUsers;
vUsers=function(){const h=vUsers30();if(Store.mode==='local')return h;setTimeout(loadVisits,30);
return h+`<div class="card" style="margin-top:14px"><h3>🔑 رموز زيارة المشرف</h3><p class="sub">رمز مؤقت يدخل به المشرف أو المفتّش إلى المنصة للاطلاع فقط، بلا حساب ولا كلمة سر. لا يستطيع التعديل أبداً، وتسحبه متى شئت.</p>
<div class="toolbar"><input class="in" id="vLbl" placeholder="اسم الزائر (مثل: مفتش المادة)" style="min-width:220px"><label>المدة (أيام) <input class="in" id="vDays" type="number" min="1" max="90" value="7" style="width:70px"></label><button class="btn pri" data-act="visitNew">+ إنشاء رمز</button></div><div id="vList"><div class="empty">جارٍ التحميل…</div></div></div>`};
async function loadVisits(){const el=document.getElementById('vList');if(!el)return;try{const L=await Store.api('api_listVisits');
el.innerHTML=L.length?`<div class="tbl"><table><thead><tr><th>الزائر</th><th>ينتهي</th><th>مرات الدخول</th><th>آخر دخول</th><th>أنشأه</th><th></th></tr></thead><tbody>${L.map(v=>`<tr><td>${esc(v.label)}</td><td>${fdT(v.exp)}${v.exp<Date.now()?' <span class="pill" style="background:#fde0dc">منتهٍ</span>':''}</td><td>${v.uses||0}</td><td>${v.last?fdT(v.last):'—'}</td><td>${esc(v.by||'')}</td><td><button class="btn sm bad" data-act="visitDel" data-id="${v.id}">سحب</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">لا رموز بعد.</div>'}catch(e){el.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}}
const ARC={on:false,live:null,label:''};
const arcLocal=()=>{try{return JSON.parse(lsGet('dir_arch')||'[]')}catch(e){return[]}};
async function arcList(){if(Store.mode==='local')return arcLocal().map(({data,...r})=>({...r,size:data.length}));return Store.api('api_archiveList')}
const vSettings30=vSettings;
vSettings=function(){const h=vSettings30();setTimeout(loadArc,30);setTimeout(loadBk,40);
return h+bkCard()+outCard()+`<div class="card" style="margin-top:14px"><h3>📚 أرشيف السنوات الدراسية</h3><p class="sub">احفظ صورة كاملة للسنة الحالية (الأساتذة والأقسام والإسنادات والامتحانات والخطة) ثم افتح أي سنة سابقة للاطلاع فقط. السجل لا يُؤرشف.</p>
<div class="toolbar"><input class="in" id="arcLbl" value="${esc(DB.meta.year||'')}" placeholder="عنوان الأرشيف" style="min-width:200px"><button class="btn pri" data-act="arcSave">📥 أرشفة السنة الحالية</button></div><div id="arcList"><div class="empty">جارٍ التحميل…</div></div></div>`};
async function loadArc(){const el=document.getElementById('arcList');if(!el)return;try{const L=await arcList();
el.innerHTML=L.length?`<div class="tbl"><table><thead><tr><th>العنوان</th><th>تاريخ الأرشفة</th><th>بواسطة</th><th>الحجم</th><th></th></tr></thead><tbody>${L.map(a=>`<tr><td><b>${esc(a.label)}</b></td><td>${fdT(a.at)}</td><td>${esc(a.by||'')}</td><td>${Math.round(a.size/1024)} ك.ب</td><td><button class="btn sm" data-act="arcView" data-id="${a.id}">👁 عرض</button>${can('admin')?` <button class="btn sm bad" data-act="arcDel" data-id="${a.id}">حذف</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">لا أرشيف بعد.</div>'}catch(e){el.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}}
const can30=can;can=function(l){return ARC.on?l==='view':can30(l)};
const touch30=Store.touch.bind(Store);Store.touch=function(){if(ARC.on)return;return touch30()};
const poll30=Store.poll.bind(Store);
const seenT=()=>+lsGet('dir_seen','0'),others=()=>(DB.log||[]).filter(x=>x.u&&x.u!==ME.name);
const unseen=()=>others().filter(x=>new Date(x.t).getTime()>seenT()).length;
function bellHTML(){let n=unseen();try{n+=ntfItems().length}catch(e){}return `🔔${n?`<span class="badge" style="margin-inline-start:4px">${n>99?'99+':n}</span>`:''}`}
Store.poll=async function(){if(ARC.on||this.mode==='local'||this.dirty||this.saving||document.hidden)return;
const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.closest('#view,#drawer,#modal'))return;
try{let v,by='',info=null;try{info=await this.api('api_versionInfo');v=info.v;by=info.by||''}catch(e){v=await this.api('api_getVersion')}
if(v!==this.ver&&!this.dirty&&!this.saving){const r=await this.api('api_getData');if(r.empty||this.dirty)return;DB=normalizeDB(r.data);this.ver=r.version;this.base=JSON.stringify(DB);UNDO=[];compute();render();updateBadges();setSync('ok','حُدّثت البيانات '+clk());
if(by&&by!==ME.name)toast('✏ عدّل «'+by+'» البيانات — حُدّثت صفحتك تلقائياً','warn')}}catch(e){}};
setInterval(()=>{if(!document.hidden&&Store.mode!=='local')Store.poll()},40000);
const render30=render;
render=function(){render30();try{const top=document.querySelector('.top');
if(top&&!document.getElementById('bell')){const b=document.createElement('button');b.id='bell';b.className='btn ghost';b.dataset.act='bellOpen';b.title='آخر التعديلات';top.insertBefore(b,top.firstChild.nextSibling||null)}
const bl=document.getElementById('bell');if(bl)bl.innerHTML=bellHTML();
const v=document.getElementById('view');if(ARC.on&&v&&!document.getElementById('arcBar'))v.insertAdjacentHTML('afterbegin',`<div id="arcBar" class="card" style="margin-bottom:12px;border-color:var(--accent);display:flex;gap:10px;align-items:center;flex-wrap:wrap">📚 <b style="flex:1">تعرض الآن أرشيف «${esc(ARC.label)}» — للاطلاع فقط ولا يُحفظ فيه شيء.</b><button class="btn pri" data-act="arcBack">↩ العودة إلى السنة الحالية</button></div>`)}catch(e){}};
Object.assign(EXT.act,{
async visitNew(){const l=($('#vLbl').value||'').trim()||'مشرف',d=+$('#vDays').value||7;try{const r=await Store.api('api_createVisit',l,d);
modal(`<h3>🔑 رمز الزيارة</h3><p class="sub">انسخه الآن وأرسله للزائر. لن يظهر مرة أخرى. صالح حتى ${fdT(r.exp)}.</p><div class="card" style="text-align:center;font-size:22px;letter-spacing:2px;direction:ltr;font-weight:800;user-select:all">${esc(r.code)}</div><div class="toolbar" style="margin-top:10px"><button class="btn pri" onclick="navigator.clipboard&&navigator.clipboard.writeText('${esc(r.code)}');toast('نُسخ الرمز')">نسخ</button><button class="btn" onclick="closeModal()">إغلاق</button></div><p class="sub">يدخله من شاشة الدخول: «🔑 الدخول برمز زيارة».</p>`);loadVisits()}catch(e){toast(e.message,'bad')}},
async visitDel(e){if(!await confirmDlg('سحب هذا الرمز؟ سيُطرد الزائر فوراً.','سحب'))return;try{await Store.api('api_revokeVisit',e.dataset.id);toast('سُحب الرمز');loadVisits()}catch(x){toast(x.message,'bad')}},
async arcSave(){const l=($('#arcLbl').value||'').trim()||DB.meta.year||'أرشيف';const o=JSON.parse(JSON.stringify(DB));o.log=[];const s=JSON.stringify(o);
try{if(Store.mode==='local'){const A=arcLocal();A.unshift({id:Date.now().toString(36),label:l,at:Date.now(),by:ME.name,data:s});if(!lsSet('dir_arch',JSON.stringify(A)))throw new Error('المساحة المحلية ممتلئة. نزّل نسخة احتياطية بدلاً منها.')}
else await Store.api('api_archiveSave',l,s);
logEv('أرشفة','حُفظ أرشيف «'+l+'»');Store.touch();toast('✓ أُرشفت السنة «'+l+'»');loadArc()}catch(x){toast('تعذّرت الأرشفة: '+x.message,'bad')}},
async arcView(e){try{let s,tr=e.closest&&e.closest('tr'),lab=tr?tr.cells[0].textContent:'';
if(Store.mode==='local'){const a=arcLocal().find(x=>x.id===e.dataset.id);s=a&&a.data;lab=a&&a.label}else s=await Store.api('api_archiveGet',e.dataset.id);
if(!s)throw new Error('الأرشيف غير موجود');const d=normalizeDB(JSON.parse(s));if(!ARC.on)ARC.live=DB;ARC.on=true;ARC.label=lab;DB=d;UNDO=[];compute();location.hash='#/dashboard';render();updateBadges()}catch(x){toast(x.message,'bad')}},
async arcDel(e){if(!await confirmDlg('حذف هذا الأرشيف نهائياً؟','حذف'))return;try{if(Store.mode==='local')lsSet('dir_arch',JSON.stringify(arcLocal().filter(x=>x.id!==e.dataset.id)));else await Store.api('api_archiveDelete',e.dataset.id);toast('حُذف');loadArc()}catch(x){toast(x.message,'bad')}},
arcBack(){if(!ARC.on)return;DB=ARC.live;ARC.on=false;ARC.live=null;UNDO=[];compute();render();updateBadges();toast('عدتَ إلى السنة الحالية')},
bellOpen(){const L=others().slice(0,25);lsP('dir_seen',Date.now());
modal(`<h3>🔔 الإشعارات</h3>${ntfHTML()}<h3 style="margin-top:16px">آخر تعديلات الآخرين</h3>${L.length?L.map(x=>`<div class="att"><span style="flex:1"><b>${esc(x.u)}</b> — ${esc(x.action)}${x.detail?' <small class="sub">'+esc(String(x.detail).slice(0,90))+'</small>':''}</span><small class="sub">${fdT(new Date(x.t).getTime())}</small></div>`).join(''):'<div class="empty">لا تعديلات من مستخدمين آخرين بعد.</div>'}<div class="toolbar" style="margin-top:10px"><button class="btn" onclick="closeModal()">إغلاق</button></div>`);const b=document.getElementById('bell');if(b)b.innerHTML=bellHTML()}});
const CAL_MONTHS=['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const calAdd=(s,n)=>{const d=pdate(s);d.setDate(d.getDate()+n);return ymd(d)};
const fdA=s=>{if(!s)return '—';const d=pdate(s);return DAYS[d.getDay()]+' '+pad2(d.getDate())+' '+CAL_MONTHS[d.getMonth()]+' '+d.getFullYear()};
const calRng=e=>e.to&&e.to!==e.from?'من '+fdA(e.from)+' إلى '+fdA(e.to):fdA(e.from);
const CAL_ANC=[
{k:'start',n:'بداية الدروس (أول يوم دراسي)',t:'act',aud:['adm','tea','stu'],one:1},
{k:'aut',n:'عطلة الخريف',t:'hol',aud:['adm','tea','stu'],off:1},
{k:'e1',n:'اختبارات الدروس — الفصل الأول',t:'exam',aud:['tea','stu']},
{k:'win',n:'العطلة الشتوية',t:'hol',aud:['adm','tea','stu'],off:1},
{k:'e2',n:'اختبارات الدروس — الفصل الثاني',t:'exam',aud:['tea','stu']},
{k:'spr',n:'العطلة الربيعية',t:'hol',aud:['adm','tea','stu'],off:1},
{k:'bem',n:'امتحان شهادة التعليم المتوسط',t:'exam',aud:['bem']},
{k:'bac',n:'امتحان البكالوريا',t:'exam',aud:['bac']},
{k:'e3',n:'اختبارات نهاية السنة — الفصل الثالث',t:'exam',aud:['tea','stu']},
{k:'end',n:'حفل اختتام الموسم الدراسي (نهاية الموسم)',t:'act',aud:['adm','tea','stu'],one:1}];
const R=(g,k,n,t,aud,an,s,a,e,b,note)=>({g,k,n,t,aud,an,s,a,e:e||'',b:b||0,note:note||''});
const CAL_RULES=[
...[['p1','دخول الإداريين','act',['adm'],-28,0,'كل موظف في مؤسسته'],['p2','دخول الأساتذة المتفرغين واللقاء الافتتاحي','act',['adm','tea'],-26,0,''],['p3','تكوينات متخصصة','act',['tea'],-25,-23,'جلسات تنسيقية لأساتذة المواد'],['p4','تكريم طالبات الشهادة','act',['stu'],-23,0,''],['p5','التكوينات العامة وتحضيرات المواد','act',['tea'],-21,-16,''],['p6','راحة للأساتذة','oth',['tea'],-15,-10,'الأساتذة المتفرغون'],['p7','دخول طالبات البكالوريا','act',['bac'],-14,-9,''],['p8','اللقاء الافتتاحي للطالبات','act',['stu'],-10,-9,''],['p9','أسبوع القرآن الكريم','act',['stu'],-7,-2,'استظهار سورة الملك — حضور يوماً بيوم']].map(([k,n,t,a,x,y,no])=>R('قبل بداية الدروس',k,n,t,a,'start','f',x,y!==x?'f':'',y,no)),
...[['1','الأول','e1','win'],['2','الثاني','e2','spr']].flatMap(([i,nm,an,hol])=>[R('الفصل '+nm,'t'+i+'a','الفروض المحروسة — الفصل '+nm,'exam',['tea','stu'],an,'f',-29,'f',-15,'مدتها 15 يوماً وتنتهي قبل الاختبارات بـ15 يوماً على الأقل'),R('الفصل '+nm,'t'+i+'b','اختبار القرآن الكريم — الفصل '+nm,'exam',['stu'],an,'f',-11,'f',-1,'في حصص القرآن، ودروس الأشغال تسير عادياً'),{...R('الفصل '+nm,'t'+i+'c','آجال تسليم نصوص الاختبارات','eval',['tea'],an,'f',0,'','','الاثنين السابق لأسبوع الاختبارات. تحضّر الإدارة النصوص وتطبعها قبل انطلاق الاختبارات.'),dow:1},R('الفصل '+nm,'t'+i+'d','تصحيح الاختبارات مع الطالبات','act',['tea','stu'],an,'t',1,'t',5,'خلال الحصص المعتادة'),{...R('الفصل '+nm,'t'+i+'e','آجال تسليم النقاط والملاحظات للإدارة','eval',['tea'],hol,'f',0,'','','الاثنين الأخير قبل العطلة. الأستاذ يتحمل مسؤولية أي تأخير أو خطأ في التنزيل'),dow:1},{...R('الفصل '+nm,'t'+i+'h','معالجة النتائج وتحضير مجالس الأقسام','eval',['adm','tea'],hol,'f',0,'','','من الاثنين إلى الأربعاء قبل العطلة: استخراج المعدلات والإحصاءات وتحليل النتائج'),dow:1,dow2:3},{...R('الفصل '+nm,'t'+i+'i','تسليم كشوف النقاط للأولياء','act',['adm','stu'],hol,'f',0,'','','الثلاثاء والأربعاء من الأسبوع الأول للعطلة — بالقصر — عن طريق ولي الأمر'),dow:2,dow2:3,nxt:1},{...R('الفصل '+nm,'t'+i+'j','إعلام الأساتذة والأولياء بيوم راحة الطالبات','eval',['adm'],'r:t'+i+'g','f',-7,'','','قبل يوم التصحيح بأسبوع (قاعدة مرتبطة بنتيجة قاعدة يوم التصحيح)'),on:true},{...R('الفصل '+nm,'t'+i+'g','راحة الطالبات واستكمال تصحيح الأوراق — الفصل '+nm,'oth',['stu','tea'],an,'f',0,'','','اليوم الخامس من بداية الاختبارات دون احتساب الجمعة (يوم البداية = اليوم الأول). الطالبات في راحة، والأساتذة ملزمون بالحضور في أوقات عملهم المعتادة بالفرعين لاستكمال التصحيح وتحضير النقاط والملاحظات. إن تزامن مع أيام الاختبارات الوزارية فالأولوية للمواعيد الوزارية.'),wd:5,off:1},{...R('الفصل '+nm,'t'+i+'f','مجالس الأقسام — الفصل '+nm,'eval',['adm','tea','stu'],hol,'f',0,'','','الخميس الأخير قبل العطلة — العطروش — 08:00 إلى 13:30. الطالبات في راحة، والأساتذة المعنيون يحضرون المجالس بعد الاطلاع على النتائج وتحليلها، وتُستثمر في التقييم واتخاذ القرارات التربوية والبيداغوجية.'),dow:4,off:1}]),
R('الفصل الثالث (بقية المستويات)','u1','الفروض','exam',['tea','stu'],'e3','f',-32,'f',-25,'نرجو عدم تجاوز هذا التاريخ'),
R('الفصل الثالث (بقية المستويات)','u2','الاختبار التطبيقي للترتيل والقرآن الكريم','exam',['stu'],'e3','f',-11,'f',-1),
R('الفصل الثالث (بقية المستويات)','u3','آجال تسليم نصوص الاختبارات','eval',['tea'],'e3','f',-6),
R('الفصل الثالث (بقية المستويات)','u4','نهاية الدروس والأشغال','eval',['stu'],'e3','f',-1,'','','آخر حصة للدروس والمراجعة والأشغال'),
R('الفصل الثالث (بقية المستويات)','u5','تصحيح الاختبارات مع الطالبات','act',['tea','stu'],'e3','t',0,'t',4),
R('الفصل الثالث (بقية المستويات)','u6','آجال تسليم النقاط والملاحظات للإدارة','eval',['tea'],'e3','t',4),
R('الفصل الثالث (بقية المستويات)','u7','مجالس الأقسام وإعلان قوائم الاستدراك','eval',['adm','tea'],'e3','t',8),
R('الفصل الثالث (بقية المستويات)','u8','الاختبارات الاستدراكية','exam',['stu'],'e3','t',13),
...[['b1','فروض الرابعة متوسط','exam',['bem'],-44,-37,'نرجو عدم تجاوز هذا التاريخ'],['b2','اختبار القرآن الكريم — الرابعة متوسط','exam',['bem'],-30,-25,'الاختبار في حصص القرآن'],['b3','لقاء أولياء 3ث و4م','act',['adm','tea','bem','bac'],-29,0,'بعد صلاة المغرب'],['b4','آخر حصة دراسية — الرابعة متوسط','eval',['bem'],-23,0,''],['b5','الاختبار الأخير (التجريبي) للرابعة متوسط','exam',['bem'],-22,-19,''],['b6','راحة — تصحيح الأساتذة للأوراق','oth',['bem','tea'],-18,-17,''],['b7','تصحيح الاختبار ومواصلة المراجعة وحل الحوليات','act',['bem'],-16,-11,'خلال الحصص المعتادة'],['b8','آجال تسليم النقاط والملاحظات (4م)','eval',['tea','bem'],-11,0,''],['b9','مجالس الأقسام (4م)','eval',['adm','tea','bem'],-8,0,'ضبط قائمة الطالبات المعنيات بالاستدراك'],['b10','التربص التحضيري لشهادة التعليم المتوسط','act',['bem'],-9,-2,'الأستاذ + عمل فردي + عمل الأفواج'],['b11','راحة للطالبات','oth',['bem'],-1,0,'في المنزل'],['b12','عطلة لجميع الطالبات إلى يوم الجوائز','hol',['stu'],3,12,'جمع المشاركات قبل العطلة']].map(([k,n,t,a,x,y,no])=>R('الرابعة متوسط (BEM)',k,n,t,a,'bem','f',x,y!==x?'f':'',y,no)),
...[['c1','فروض البكالوريا','exam',['bac'],-52,-45,''],['c2','آجال اختبار المواد الإضافية','exam',['bac'],-37,-32,'القرآن، ت. النفسية، ت. الصحية'],['c3','آخر حصة دراسية — الثالثة ثانوي','eval',['bac'],-29,0,''],['c4','البكالوريا التجريبي','exam',['bac'],-28,-25,''],['c5','راحة — تصحيح الأساتذة للتجريبي','oth',['bac','tea'],-24,-23,''],['c6','تصحيح التجريبي ومواصلة المراجعة','act',['bac'],-22,-17,''],['c7','آجال تسليم النقاط والملاحظات (3ث)','eval',['tea','bac'],-17,0,''],['c8','التربص التحضيري للبكالوريا','act',['bac'],-15,-4,'مرفقة الأساتذة والعمل الفردي وعمل الأفواج'],['c9','رحلة ترفيهية للطالبات','act',['bac'],-3,0,''],['c10','استقبال طالبات البكالوريا','act',['bac'],-1,0,'مساءً قبل الامتحان']].map(([k,n,t,a,x,y,no])=>R('الثالثة ثانوي (BAC)',k,n,t,a,'bac','f',x,y!==x?'f':'',y,no)),
R('نهاية الموسم','z1','معرض الأشغال اليدوية','act',['adm','tea','stu'],'end','f',-8,'f',-6,'صباحاً ومساءً للأمهات'),
R('نهاية الموسم','z2','مجالس القبول والتوجيه','eval',['adm','tea'],'end','f',12,'','','خاصة بالرابعة متوسط والأولى ثانوي')];
const calDef=()=>({on:true,autoTrims:true,autoFs:true,a:{},aa:{},ro:{},cr:[],oc:{},del:{}});
const calC=()=>{const P=PL();if(!P.cal)P.cal=calDef();const C=P.cal;['a','aa','ro','oc','del'].forEach(k=>{if(!C[k])C[k]={}});if(!C.cr)C.cr=[];return C};
const calRule=r=>({...r,...((calC().ro||{})[r.k]||{})});
const calAllRules=()=>[...CAL_RULES.map(calRule),...calC().cr.map(r=>({g:'قواعد خاصة بك',...r}))];
const calNthNoFri=(s,n)=>{let d=pdate(s),c=0;for(let i=0;i<400;i++){if(d.getDay()!==5&&++c>=n)return ymd(d);d.setDate(d.getDate()+1)}return ymd(d)};
const calLastDow=(s,dow)=>{let d=pdate(s);for(let i=0;i<14;i++){d.setDate(d.getDate()-1);if(d.getDay()===dow)return ymd(d)}return ''};
const calNextDow=(s,dow)=>{let d=pdate(s);for(let i=0;i<14;i++){if(d.getDay()===dow)return ymd(d);d.setDate(d.getDate()+1)}return ''};
const CAL_DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
/* مرجع القاعدة: تاريخ وزاري (a) أو نتيجة قاعدة أخرى (r:المفتاح) — سلاسل بعمق أقصى 6 */
function calAnchorOf(r,depth){if(String(r.an).indexOf('r:')!==0)return calC().a[r.an];
if(depth>6)return null;const x=calAllRules().find(q=>q.k===r.an.slice(2));if(!x||x.on===false||x.on===0)return null;
const d=calRuleDates(x,depth+1);return d?{f:d.from,t:d.to||d.from}:null}
function calRuleDates(r,depth){depth=depth||0;const b=calAnchorOf(r,depth);if(!b||!(b[r.s]||b.f))return null;const base=b[r.s]||b.f;
if(r.wd)return {from:calNthNoFri(base,+r.wd||1),to:''};
if(r.dow!==undefined&&r.dow!==null){const nx=!!r.nxt,f=(nx?calNextDow:calLastDow)(base,+r.dow);if(!f)return null;let t='';
if(r.dow2!==undefined&&r.dow2!==null){t=nx?calNextDow(f,+r.dow2):calLastDow(base,+r.dow2);if(t&&t<=f)t=''}
return {from:f,to:t}}
const f=calAdd(base,+r.a||0);let t='';if(r.e){t=calAdd(b[r.e]||b.f,+r.b||0);if(t<f)t=f}return {from:f,to:t===f?'':t}}
function calYear(){const m=String(DB.meta.year||'').match(/(20\d\d)/);if(m)return +m[1];const d=new Date();return d.getMonth()>=7?d.getFullYear():d.getFullYear()-1}
function calOccDefault(){const Y=calYear(),out=[],F=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'});
const map={'1-1':['hj','رأس السنة الهجرية',1],'1-10':['ash','عاشوراء',1],'3-12':['mld','المولد النبوي الشريف',1],'9-1':['rmd','بداية شهر رمضان',1,0],'10-1':['fit','عيد الفطر المبارك',2],'12-10':['adh','عيد الأضحى المبارك',2]};
const C0=calC().a,d0=C0.start&&C0.start.f?pdate(C0.start.f):new Date(Y,8,1),d1=C0.end&&C0.end.f?pdate(C0.end.f):new Date(Y+1,5,30);d0.setHours(12);d1.setHours(12);d1.setDate(d1.getDate()+3);
for(let d=new Date(d0);d<=d1;d.setDate(d.getDate()+1)){const p=Object.fromEntries(F.formatToParts(d).map(x=>[x.type,x.value])),h=map[p.month+'-'+p.day];if(h)out.push({k:h[0],n:h[1],d:ymd(d),days:h[2],off:h.length>3?h[3]:1,est:1,t:h[3]===0?'oth':'hol'})}
[['jan1','رأس السنة الميلادية',Y+1,0,1],['yen','رأس السنة الأمازيغية (يناير)',Y+1,0,12],['may1','عيد العمال',Y+1,4,1],['jul5','عيد الاستقلال',Y+1,6,5],['nov1','عيد الثورة (أول نوفمبر)',Y,10,1]].forEach(([k,n,y,m,dd])=>out.push({k,n,d:ymd(new Date(y,m,dd)),days:1,off:1,est:0,t:'hol'}));
return out.filter(o=>o.d>=ymd(d0)&&o.d<=ymd(d1)).sort((a,b)=>a.d.localeCompare(b.d))}
function calOcc(){const C=calC();return calOccDefault().map(o=>{const v=C.oc[o.k]||{};return {...o,d:v.d||o.d,def:o.d,days:v.days||o.days,on:v.on!==0&&v.on!==false,off:v.off===undefined?o.off:v.off}})}
const calSig=e=>JSON.stringify([e.name,e.from,e.to||'',e.type,(e.aud||[]).join(','),e.note||'']);
function calOff(e){return e.off!==undefined?!!e.off:(e.type==='hol'&&plAud(e).includes('stu'))}
function calGen(){const C=calC(),P=PL();P.events.forEach(e=>{if(e.ck&&e.auto&&calSig(e)!==e.sig){e.auto=false}});
const hold=P.events.filter(e=>!(e.ck&&e.auto)),taken=new Set(P.events.filter(e=>e.ck&&!e.auto).map(e=>e.ck)),out=[];
const add=o=>{if(!o.from||taken.has(o.ck)||C.del[o.ck])return;if(o.to&&o.to<=o.from)o.to='';o.id='cal_'+o.ck;o.auto=true;o.sig=calSig(o);out.push(o)};
CAL_ANC.forEach(a=>{const v=C.a[a.k]||{};add({ck:'a_'+a.k,type:a.t,name:a.n,from:v.f||'',to:a.one?'':(v.t||''),note:'الرزنامة الوزارية',aud:C.aa[a.k]||a.aud,off:a.off?1:0})});
if(C.a.start&&C.a.start.f&&C.a.end&&C.a.end.f){}
calAllRules().forEach(r=>{if(r.on===false||r.on===0)return;const d=calRuleDates(r);if(d)add({ck:'r_'+r.k,type:r.t,name:r.n,from:d.from,to:d.to,note:r.note||'',aud:r.aud,off:r.off!==undefined?(r.off?1:0):(r.t==='hol'&&(r.aud||[]).includes('stu')?1:0)})});
calOcc().forEach(o=>{if(!o.on)return;add({ck:'o_'+o.k,type:o.t,name:o.n,from:o.d,to:o.days>1?calAdd(o.d,o.days-1):'',note:o.est?'تقديري — يُعدَّل حسب إعلان وزارة الشؤون الدينية':'عطلة رسمية',aud:['adm','tea','stu'],off:o.off?1:0})});
P.events=[...hold,...out];
const A=C.a,g=(k,f)=>(A[k]||{})[f]||'';
if(C.autoTrims&&g('start','f')&&g('end','f')){const T=P.trims;if(T[0]){T[0].from=g('start','f');T[0].to=g('win','f')?calAdd(g('win','f'),-1):T[0].to}
if(T[1]&&g('win','t')){T[1].from=calAdd(g('win','t'),1);T[1].to=g('spr','f')?calAdd(g('spr','f'),-1):T[1].to}
if(T[2]&&g('spr','t')){T[2].from=calAdd(g('spr','t'),1);T[2].to=g('end','f')}}
if(C.autoFs){const sat=(s,dir)=>{let d=pdate(s);while(d.getDay()!==6)d.setDate(d.getDate()+dir);return ymd(d)};
[['sep',g('start','f')?sat(calAdd(g('start','f'),-1),-1):''],['win',g('win','f')?sat(g('win','f'),1):''],['spr',g('spr','f')?sat(g('spr','f'),1):'']].forEach(([k,v])=>{const F=P.fs&&P.fs[k];if(F&&v&&(!F.start||F.start===F.autoStart)){F.start=v;F.autoStart=v}})}}
const calMut=(lab,fn)=>mutate(lab,'',()=>{fn();if(calC().on)calGen()});
function calStudy(from,to){if(!from||!to||to<from)return 0;const off=new Set();PL().events.filter(calOff).forEach(e=>{let d=e.from;const z=e.to||e.from;for(let i=0;d<=z&&i<400;i++,d=calAdd(d,1))off.add(d)});
let n=0;for(let d=from,i=0;d<=to&&i<400;d=calAdd(d,1),i++){if(pdate(d).getDay()!==5&&!off.has(d))n++}return n}
function calWarn(){const C=calC(),A=C.a,w=[],ev=PL().events,miss=CAL_ANC.filter(a=>['start','end','win','spr','e1','e2','e3'].includes(a.k)&&!(A[a.k]&&A[a.k].f)).map(a=>a.n);
if(miss.length)w.push('لم تُحدَّد بعد: '+miss.join('، '));
if(A.start&&A.start.f&&A.end&&A.end.f&&A.end.f<=A.start.f)w.push('نهاية الموسم قبل بدايته.');
const ex=ev.filter(e=>e.type==='exam'&&e.from&&plAud(e).includes('stu')&&(e.ck||'').match(/^a_e\d$/)),off=ev.filter(e=>calOff(e)&&e.from&&!(e.ck||'').match(/^a_(aut|win|spr)$/));
ex.forEach(x=>off.forEach(o=>{const xt=x.to||x.from,ot=o.to||o.from;if(x.from<=ot&&o.from<=xt)w.push('«'+o.name+'» ('+fdA(o.from)+') تقع داخل «'+x.name+'».')}));
['aut','win','spr'].forEach(k=>{const h=A[k];if(h&&h.f&&h.t&&h.t<h.f)w.push('تاريخ نهاية «'+CAL_ANC.find(a=>a.k===k).n+'» قبل بدايتها.')});
return w}
UI.cal=UI.cal||{aud:''};
const calAudBoxes=(cur,attr)=>Object.entries(PL_AUD).map(([k,v])=>`<label title="${esc(v[0])}" style="display:inline-flex;align-items:center;gap:2px;padding:1px 5px;border-radius:6px;background:${v[1]}33;font-size:11px;margin:1px"><input type="checkbox" style="width:auto;margin:0" data-chg="calAud" ${attr} data-v="${k}" ${cur.includes(k)?'checked':''}>${esc(v[0].replace('الطالبات (عامة)','طالبات').replace('طالبات ','').replace('الإداريون','إدارة').replace('الأساتذة','أساتذة'))}</label>`).join('');
function calView(){const C=calC(),ed=can('edit'),dis=ed?'':'disabled';
const trs=PL().trims,anc=CAL_ANC.filter(a=>a.k!=='start'&&a.k!=='end').map(a=>{const v=C.a[a.k]||{};return `<tr><td><b>${esc(a.n)}</b></td><td><input class="in" type="date" ${dis} data-chg="calA" data-k="${a.k}" data-f="f" value="${esc(v.f||'')}"></td><td>${a.one?'<span class="sub">يوم واحد</span>':`<input class="in" type="date" ${dis} data-chg="calA" data-k="${a.k}" data-f="t" value="${esc(v.t||'')}">`}</td><td>${calAudBoxes(C.aa[a.k]||a.aud,`data-t="a" data-k="${a.k}"`)}</td></tr>`}).join('');
const oc=calOcc(),ocH=oc.map(o=>`<tr class="${o.on?'':'dim'}"><td><label><input type="checkbox" style="width:auto" ${dis} data-chg="calOc" data-k="${o.k}" data-f="on" ${o.on?'checked':''}> <b>${esc(o.n)}</b></label>${o.est?' <span class="pill" title="حسب التقويم الهجري (أم القرى) ± يوم">تقديري</span>':''}</td><td><input class="in" type="date" ${dis} data-chg="calOc" data-k="${o.k}" data-f="d" value="${esc(o.d)}">${o.d!==o.def?` <span class="sub">(المحسوب ${fdA(o.def)})</span>`:''}</td><td>${o.days} يوم</td><td><label><input type="checkbox" style="width:auto" ${dis} data-chg="calOc" data-k="${o.k}" data-f="off" ${o.off?'checked':''}> تتعطل الدراسة</label></td></tr>`).join('');
const rules=calAllRules(),groups=[...new Set(rules.map(r=>r.g))];
const ruleH=groups.map(g=>`<h4 style="margin:12px 0 4px">${esc(g)}</h4><div class="tbl"><table><thead><tr><th></th><th>القاعدة</th><th>المرجع</th><th>من (±يوم)</th><th>إلى (±يوم)</th><th>الفئات</th><th>التاريخ الناتج</th></tr></thead><tbody>${rules.filter(r=>r.g===g).map(r=>{const d=calRuleDates(r),an=CAL_ANC.find(a=>a.k===r.an),cu=(C.cr||[]).some(x=>x.k===r.k);return `<tr class="${r.on===false?'dim':''}"><td><input type="checkbox" style="width:auto" ${dis} data-chg="calRo" data-k="${r.k}" data-f="on" ${r.on===false?'':'checked'}></td><td>${esc(r.n)}${cu?` <button class="btn sm bad" data-act="calDelRule" data-id="${r.k}">✕</button>`:''}</td><td class="sub">${esc(String(r.an).indexOf('r:')===0?'↳ '+((rules.find(q=>q.k===r.an.slice(2))||{}).n||''):(an?an.n.replace(/\s*\(.*\)/,''):''))} ${r.s==='t'?'(نهاية)':'(بداية)'}</td><td>${r.wd?`<span class="sub">اليوم ${+r.wd} دون الجمعة</span>`:(r.dow!==undefined&&r.dow!==null)?`<span class="sub">${r.nxt?'أول ':'آخر '}${CAL_DN[+r.dow]}${r.dow2!==undefined&&r.dow2!==null?' → '+CAL_DN[+r.dow2]:''} ${r.nxt?'من المرجع':'قبل المرجع'}</span>`:`<input class="in" type="number" style="width:64px" ${dis} data-chg="calRo" data-k="${r.k}" data-f="a" value="${+r.a||0}">`}</td><td>${r.e?`<input class="in" type="number" style="width:64px" ${dis} data-chg="calRo" data-k="${r.k}" data-f="b" value="${+r.b||0}">`:'<span class="sub">—</span>'}</td><td>${calAudBoxes(r.aud||[],`data-t="r" data-k="${r.k}"`)}</td><td>${d?esc(calRng({from:d.from,to:d.to})):'<span class="sub">حدّد المرجع</span>'}</td></tr>`}).join('')}</tbody></table></div>`).join('');
const W=calWarn(),sd=trs.map(t=>({t,n:calStudy(t.from,t.to)})),tot=sd.reduce((s,x)=>s+x.n,0);
const A0=UI.cal.aud||'';
return `<div class="card"><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center"><div><h3 style="margin:0">① الموسم الدراسي ${DB.meta.year?'— '+esc(DB.meta.year):''}</h3><p class="sub" style="margin:4px 0 0">حدّد بداية الموسم ونهايته وأدخل تواريخ الوزارة مرة واحدة، فتتولّد الخطة السنوية (العطل والاختبارات والمهام لكل فئة) والثلاثيات وبرامج الأسبوع الأول تلقائياً، وتتغير كلما غيّرتَ تاريخاً.</p></div>
${ed?`<div class="acts"><button class="btn" data-act="calPaste">📋 لصق الرزنامة الوزارية</button><button class="btn pri" data-act="calApply">↻ تطبيق على الخطة الآن</button></div>`:''}</div>
<div class="toolbar" style="margin-top:10px"><label><input type="checkbox" style="width:auto" ${dis} data-chg="calOpt" data-f="on" ${C.on?'checked':''}> تحديث الخطة تلقائياً عند أي تغيير</label><label><input type="checkbox" style="width:auto" ${dis} data-chg="calOpt" data-f="autoTrims" ${C.autoTrims?'checked':''}> اشتقاق الثلاثيات من العطل</label><label><input type="checkbox" style="width:auto" ${dis} data-chg="calOpt" data-f="autoFs" ${C.autoFs?'checked':''}> ضبط تاريخ برامج الأسبوع الأول</label></div>
<div class="toolbar" style="margin-top:6px"><label>بداية الموسم (أول يوم دراسي)<input class="in" type="date" ${dis} data-chg="calA" data-k="start" data-f="f" value="${esc((C.a.start||{}).f||'')}"></label><label>نهاية الموسم (حفل الاختتام)<input class="in" type="date" ${dis} data-chg="calA" data-k="end" data-f="f" value="${esc((C.a.end||{}).f||'')}"></label><span class="pill">${(C.a.start||{}).f&&(C.a.end||{}).f?plWeeks(C.a.start.f,C.a.end.f):'حدّد التاريخين'}</span></div>
${W.length?`<div style="margin-top:10px;background:#fff4d6;color:#5a4300;border-radius:10px;padding:8px 12px"><b>⚠ تنبيهات:</b><ul style="margin:4px 0 0;padding-inline-start:18px">${W.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'<div class="sub" style="margin-top:10px">✅ لا تنبيهات على الرزنامة الحالية.</div>'}</div>
<div class="card"><h3>① بداية الموسم ونهايته وتواريخ الوزارة والفئات المعنية</h3><div class="tbl"><table><thead><tr><th>البند</th><th>من / اليوم</th><th>إلى</th><th>الفئات المعنية</th></tr></thead><tbody>${anc}</tbody></table></div>
<div class="sub" style="margin-top:6px">الفئات: إدارة، أساتذة، طالبات (عامة)، BAC (الثالثة ثانوي)، BEM (الرابعة متوسط) — تحدَّد مستويات BAC وBEM من «الخطة السنوية».</div></div>
<div class="card"><div class="toolbar" style="margin:0 0 6px"><h3 style="margin:0">② المناسبات الدينية والوطنية</h3>${ed?'<button class="btn sm" data-act="calOcReset">↺ إعادة الحساب</button>':''}</div><p class="sub">تُحسب تواريخ الأعياد الدينية تقديرياً بالتقويم الهجري وتُعدَّل بإعلان الوزارة. المناسبة التي «تتعطل» فيها الدراسة تُخصم من أيام الدراسة.</p><div class="tbl"><table><thead><tr><th>المناسبة</th><th>التاريخ</th><th>المدة</th><th>الدراسة</th></tr></thead><tbody>${ocH}</tbody></table></div></div>
<div class="card"><h3>③ أيام الدراسة الفعلية</h3><div class="toolbar">${sd.map(x=>`<span class="pill">${esc(x.t.name)}: <b>${x.n}</b> يوماً ${x.t.from&&x.t.to?'· '+plWeeks(x.t.from,x.t.to):''}</span>`).join('')}<span class="pill" style="background:#d6f0dc">المجموع: <b>${tot}</b> يوماً</span></div><p class="sub">السبت إلى الخميس، دون الجمعة والعطل والمناسبات المُعطِّلة.</p></div>
<details class="card"><summary style="cursor:pointer"><b>④ قواعد الرزنامة (التواريخ المحسوبة من مراسي الوزارة)</b> <span class="sub">— مأخوذة من رزنامات المؤسسة السابقة؛ عدّل الأيام أو الفئات أو عطّل ما لا يلزم</span></summary>${ruleH}
${ed?`<div class="toolbar" style="margin-top:12px;align-items:end"><b>قاعدة خاصة:</b><label>العنوان<input class="in" id="crN" placeholder="مثل: يوم مفتوح"></label><label>المرجع<select class="in" id="crA">${CAL_ANC.map(a=>`<option value="${a.k}">${esc(a.n.replace(/\s*\(.*\)/,''))}</option>`).join('')}</select></label><label>من (±يوم)<input class="in" type="number" id="crX" style="width:70px" value="0"></label><label>النوع<select class="in" id="crT">${Object.entries(PL_TYPES).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label><button class="btn" data-act="calAddRule">＋ أضف</button><button class="btn sm" data-act="calRuleReset">↺ استعادة القواعد الافتراضية</button>${Object.keys(C.del||{}).length?'<button class="btn sm" data-act="calRestore">↺ استرجاع العناصر المحذوفة</button>':''}</div>`:''}</details>
<div class="card"><h3>⑤ المخرجات المقترحة</h3><div class="seg" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><span class="sub" style="align-self:center">الفئة:</span>${[['','كل الفئات'],...Object.entries(PL_AUD).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button class="btn sm ${A0===k?'pri':''}" data-act="calAudSet" data-id="${k}">${esc(n)}</button>`).join('')}</div>
<div class="grid g3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${[['calPrint','🖨','الرزنامة الشاملة (طباعة)','جدول البرنامج / التاريخ / الملاحظات مرتباً بالتواريخ، لكل فئة'],['calWall','🗓','الرزنامة الجدارية','شهور السنة ملوّنة (عطل، اختبارات، مجالس، أنشطة) للتعليق'],['calXls','📊','تصدير Excel','ورقة لكل فئة بتنسيق رزنامات المؤسسة'],['calIcs','📱','تقويم الهاتف (.ics)','يُضاف إلى Google Calendar وتقويم iPhone'],['calWa','💬','نص جاهز للواتساب','رسالة منسّقة للأساتذة أو الأولياء أو الطالبات'],['calWallPrint','🖼','طباعة الجدارية','12 شهراً بصفحات أفقية']].map(([a,i,n,d])=>`<button class="card" style="text-align:start;cursor:pointer;border:1px solid var(--line)" data-act="${a}"><div style="font-size:24px">${i}</div><b>${n}</b><div class="sub">${d}</div></button>`).join('')}</div></div>
${calWallHTML(A0)}`}
function calEvList(a){return PL().events.filter(e=>e.from&&(!a||plAud(e).includes(a)||((a==='bac'||a==='bem')&&plAud(e).includes('stu')))).sort((x,y)=>x.from.localeCompare(y.from))}
function calWallHTML(a,print){const C=calC(),ev=calEvList(a),y0=C.a.start&&C.a.start.f?pdate(C.a.start.f):new Date(calYear(),8,1),m0=new Date(y0.getFullYear(),y0.getMonth()<7?y0.getMonth():y0.getMonth(),1);
const pr={hol:4,exam:3,eval:2,act:1,oth:0},by={};ev.forEach(e=>{let d=e.from,z=e.to||e.from;for(let i=0;d<=z&&i<400;i++,d=calAdd(d,1))(by[d]=by[d]||[]).push(e)});
const mons=[];for(let i=0;i<12;i++){const m=new Date(m0.getFullYear(),m0.getMonth()+i,1);mons.push(m)}
const mh=m=>{const first=(m.getDay()+1)%7,days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();let cells='';for(let i=0;i<first;i++)cells+='<td></td>';
for(let d=1;d<=days;d++){const s=ymd(new Date(m.getFullYear(),m.getMonth(),d)),L=by[s]||[],top=L.slice().sort((x,y)=>(pr[y.type]||0)-(pr[x.type]||0))[0],fri=pdate(s).getDay()===5,bg=top?(PL_TYPES[top.type]||PL_TYPES.oth)[1]:(fri?'#e6e6e6':'');
cells+=`<td style="${bg?'background:'+bg+';':''}${top?'font-weight:700;':''}" title="${esc(L.map(e=>e.name).join(' — '))}">${d}${L.length>1?'<sup>•</sup>':''}</td>`;if((first+d)%7===0&&d<days)cells+='</tr><tr>'}
return `<div class="cm"><b>${CAL_MONTHS[m.getMonth()]} ${m.getFullYear()}</b><table><thead><tr>${['س','ح','ن','ث','ر','خ','ج'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody><tr>${cells}</tr></tbody></table></div>`};
const css=`<style>.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}.cm{border:1px solid #bbb;border-radius:8px;padding:6px;background:#fff;color:#111}.cm b{display:block;text-align:center;margin-bottom:4px}.cm table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px}.cm th,.cm td{text-align:center;padding:3px 0;border:1px solid #ddd;color:#111}.cm th{background:#f2f2f2}.clg{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0;font-size:12px;color:inherit}.clg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-inline-end:4px;vertical-align:middle}${print?'.cgrid{grid-template-columns:repeat(4,1fr)}':''}</style>`;
const lg=`<div class="clg">${Object.entries(PL_TYPES).map(([k,v])=>`<span><i style="background:${v[1]}"></i>${v[0]}</span>`).join('')}<span><i style="background:#e6e6e6"></i>الجمعة</span></div>`;
return print?css+lg+`<div class="cgrid">${mons.map(mh).join('')}</div>`:`<div class="card" id="calWallCard"><h3>🗓 الرزنامة الجدارية${a?' — '+esc(PL_AUD[a][0]):''}</h3>${css}${lg}<div class="cgrid">${mons.map(mh).join('')}</div></div>`}
const calTitle=a=>'الرزنامة الشاملة — الموسم الدراسي '+(DB.meta.year||'')+(a?' — '+PL_AUD[a][0]:'');
function calRows(a){return calEvList(a).map(e=>[e.name,calRng(e),(e.note||'').replace('الرزنامة الوزارية','')])}
function calText(a){const L=calEvList(a);return '📅 *'+calTitle(a)+'*\n'+(DB.meta.school?DB.meta.school+'\n':'')+'\n'+L.map(e=>'▪ '+e.name+': '+calRng(e)+(e.note&&e.note!=='الرزنامة الوزارية'?' ('+e.note+')':'')).join('\n')}
function calIcs(a){const L=calEvList(a),z=s=>s.replace(/-/g,''),esc2=s=>String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//School Plan//AR','CALSCALE:GREGORIAN','X-WR-CALNAME:'+esc2(calTitle(a)),...L.flatMap(e=>['BEGIN:VEVENT','UID:'+(e.id||Math.random().toString(36).slice(2))+'@schoolplan','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+z(e.from),'DTEND;VALUE=DATE:'+z(calAdd(e.to||e.from,1)),'SUMMARY:'+esc2(e.name),'DESCRIPTION:'+esc2((PL_TYPES[e.type]||PL_TYPES.oth)[0]+(e.note?' — '+e.note:'')),'END:VEVENT']),'END:VCALENDAR'].join('\r\n')}
const CAL_KEYS=[['aut',/خريف/],['win',/شتو|شتاء/],['spr',/ربيع/],['bem',/تعليم المتوسط|شهادة التعليم|BEM|bem/],['bac',/بكالوريا|BAC|bac/],['e1',/(اختبار|امتحان|فروض).*(الأول|الاول|(الفصل|ف)\s*1)/],['e2',/(اختبار|امتحان|فروض).*(الثاني|(الفصل|ف)\s*2)/],['e3',/(اختبار|امتحان|فروض).*(الثالث|(الفصل|ف)\s*3)/],['start',/بداية.*(دراسة|دروس|الموسم)|دخول.*مدرسي|الدخول/],['end',/نهاية.*(الموسم|السنة)|اختتام|ختام/]];
function calParse(txt){const out=[];txt.split(/\n/).forEach(l=>{const ds=[...l.matchAll(/(\d{4}[-\/.]\d{1,2}[-\/.]\d{1,2}|\d{1,2}[-\/.]\d{1,2}[-\/.]\d{4})/g)].map(m=>plD(m[1])).filter(Boolean);if(!ds.length)return;const lw=l.replace(/\d{4}[-\/.]\d{1,2}[-\/.]\d{1,2}|\d{1,2}[-\/.]\d{1,2}[-\/.]\d{4}/g,' '),k=(CAL_KEYS.find(([k,re])=>re.test(lw))||[])[0];if(k)out.push({k,f:ds[0],t:ds[1]||''})});return out}
Object.assign(EXT.chg,{
calA(e){const k=e.dataset.k,f=e.dataset.f;calMut('رزنامة وزارية',()=>{const C=calC();C.a[k]=C.a[k]||{};C.a[k][f]=e.value;if(f==='f'&&!CAL_ANC.find(a=>a.k===k).one&&C.a[k].t&&C.a[k].t<e.value)C.a[k].t=e.value})},
calOpt(e){calMut('خيارات الرزنامة',()=>{calC()[e.dataset.f]=e.checked})},
calAud(e){const t=e.dataset.t,k=e.dataset.k,v=e.dataset.v;calMut('فئات الرزنامة',()=>{const C=calC();let cur;if(t==='a')cur=(C.aa[k]||CAL_ANC.find(a=>a.k===k).aud).slice();else cur=((calAllRules().find(r=>r.k===k)||{}).aud||[]).slice();const i=cur.indexOf(v);if(e.checked&&i<0)cur.push(v);if(!e.checked&&i>=0)cur.splice(i,1);if(!cur.length)cur=['stu'];if(t==='a')C.aa[k]=cur;else{const cu=C.cr.find(r=>r.k===k);if(cu)cu.aud=cur;else C.ro[k]={...(C.ro[k]||{}),aud:cur}}})},
calRo(e){const k=e.dataset.k,f=e.dataset.f;calMut('قاعدة الرزنامة',()=>{const C=calC(),v=f==='on'?e.checked:+e.value||0,cu=C.cr.find(r=>r.k===k);if(cu)cu[f]=v;else C.ro[k]={...(C.ro[k]||{}),[f]:v}})},
calOc(e){const k=e.dataset.k,f=e.dataset.f;calMut('مناسبة',()=>{const C=calC();C.oc[k]=C.oc[k]||{};C.oc[k][f]=f==='d'?e.value:e.checked?1:0;if(f==='d'&&!e.value)delete C.oc[k].d})}});
Object.assign(EXT.act,{
calApply(){mutate('تطبيق الرزنامة الوزارية','',()=>calGen());toast('✓ حُدّثت الخطة السنوية والثلاثيات')},
calAudSet(e){UI.cal.aud=e.dataset.id;render()},
calPrint(){const a=UI.cal.aud||'';const G=a?[a]:Object.keys(PL_AUD);printHTML(calTitle(a),G.map(k=>`<h3 style="margin:14px 0 4px">${esc(PL_AUD[k][0])}</h3>${tbl(['البرنامج','التاريخ','ملاحظات'],calRows(k))}`).join(''))},
calWallPrint(){printHTML('الرزنامة الجدارية — '+(DB.meta.year||'')+(UI.cal.aud?' — '+PL_AUD[UI.cal.aud][0]:''),calWallHTML(UI.cal.aud||'',1))},
calWall(){const c=document.getElementById('calWallCard');if(c)c.scrollIntoView({behavior:'smooth'})},
calXls(){const a=UI.cal.aud||'',G=a?[a]:Object.keys(PL_AUD),R=[[calTitle(a)],[]];G.forEach(k=>{R.push([PL_AUD[k][0]],['البرنامج','التاريخ','ملاحظات'],...calRows(k),[])});exportRows(R,'الرزنامة_الشاملة'+(a?'_'+PL_AUD[a][0].replace(/\s/g,'_'):''),'xls')},
calIcs(){const a=UI.cal.aud||'';download('الرزنامة'+(a?'_'+PL_AUD[a][0].replace(/\s/g,'_'):'')+'.ics',calIcs(a),'text/calendar;charset=utf-8')},
calWa(){const a=UI.cal.aud||'',t=calText(a);modal(`<h3>💬 نص للواتساب</h3><textarea class="in" id="waT" style="width:100%;min-height:260px;direction:rtl">${esc(t)}</textarea><div class="toolbar" style="margin-top:8px"><button class="btn pri" onclick="(function(){const t=document.getElementById('waT');t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast('نُسخ النص'),()=>document.execCommand('copy'))}catch(e){document.execCommand('copy');toast('نُسخ النص')}})()">نسخ</button><button class="btn" onclick="closeModal()">إغلاق</button></div>`)},
calPaste(){modal(`<h3>📋 لصق الرزنامة الوزارية</h3><p class="sub">انسخ من ملف الوزارة سطوراً مثل: «العطلة الشتوية من 2026-12-17 إلى 2027-01-02». يُتعرَّف على البند من كلماته (خريف، شتاء، ربيع، اختبارات الفصل الأول/الثاني/الثالث، شهادة التعليم المتوسط، بكالوريا، بداية الدروس، نهاية الموسم) وتُقرأ التواريخ بصيغتي 2026-12-17 أو 17/12/2026.</p><textarea class="in" id="cpT" style="width:100%;min-height:200px;direction:rtl"></textarea><div id="cpR" class="sub" style="margin-top:6px"></div><div class="toolbar" style="margin-top:8px"><button class="btn pri" id="cpGo">استيراد</button><button class="btn" onclick="closeModal()">إلغاء</button></div>`);
$('#cpGo').onclick=()=>{const L=calParse($('#cpT').value);if(!L.length){$('#cpR').textContent='لم يُتعرَّف على أي بند. تأكد من وجود الكلمة المفتاحية والتاريخ في السطر نفسه.';return}
closeModal();calMut('لصق الرزنامة الوزارية',()=>{const C=calC();L.forEach(x=>{C.a[x.k]={f:x.f,t:CAL_ANC.find(a=>a.k===x.k).one?'':x.t}});calGen()});toast('✓ استُورد '+L.length+' بنداً: '+L.map(x=>CAL_ANC.find(a=>a.k===x.k).n.split(' ')[0]).join('، '))}},
calOcReset(){calMut('إعادة حساب المناسبات',()=>{calC().oc={}})},
calRuleReset(){calMut('استعادة القواعد',()=>{const C=calC();C.ro={};C.cr=[]})},
calRestore(){calMut('استرجاع عناصر الرزنامة',()=>{calC().del={}})},
calAddRule(){const n=($('#crN').value||'').trim();if(!n)return toast('اكتب عنواناً','warn');const an=$('#crA').value,x=+$('#crX').value||0,t=$('#crT').value;calMut('قاعدة خاصة',()=>{calC().cr.push({k:'u'+Date.now().toString(36),n,t,aud:['tea','stu'],an,s:'f',a:x,e:'',b:0,note:''})})},
calDelRule(e){calMut('حذف قاعدة',()=>{const C=calC();C.cr=C.cr.filter(r=>r.k!==e.dataset.id)})},
plEvDel:(()=>{const o=EXT.act.plEvDel;return async function(e){const x=PL().events.find(i=>i.id===e.dataset.id);if(x&&x.ck&&x.auto){if(await confirmDlg('حذف «'+x.name+'» من الرزنامة المولّدة؟ لن يُعاد توليده إلا باسترجاع العناصر المحذوفة.','حذف'))mutate('حذف حدث','',()=>{calC().del[x.ck]=1;PL().events=PL().events.filter(i=>i!==x)})}else return o(e)}})()});
const CIR='①②③④⑤⑥⑦⑧⑨⑩'.split('');
function planSplit(h,marks){const idx=marks.map(m=>h.indexOf(m));const out=[];idx.forEach((a,i)=>{const b=i+1<idx.length?idx[i+1]:h.length;out.push(a<0?'':h.slice(a,b))});return out}
const plYearView0=plYearView2;
plYearView2=function(){
const O=plYearView0(),K=calView();
const [oHead,oTrims,oEvents,oAxes,oTime,oCert]=planSplit(O,['<div class="card"><div style="display:flex','<div class="card"><h3>① الثلاثيات','<div class="card"><h3>② العطل','<div class="card"><h3>③ محاور','<div class="card"><h3>الخريطة الزمنية','<details class="card"><summary style="cursor:pointer"><b>⚙ مستويات سنوات الشهادة']);
const [kSeason,kAnc,kOcc,kStudy,kRules,kOuts,kWall]=planSplit(K,['<div class="card"><div style="display:flex','<div class="card"><h3>① بداية','<div class="card"><div class="toolbar" style="margin:0 0 6px"><h3 style="margin:0">② المناسبات','<div class="card"><h3>③ أيام','<details class="card"><summary style="cursor:pointer"><b>④ قواعد','<div class="card"><h3>⑤ المخرجات','<div class="card" id="calWallCard">']);
const cert=oCert.replace('<details class="card"><summary style="cursor:pointer"><b>⚙ مستويات سنوات الشهادة (BAC / BEM)</b></summary>','<div class="card"><h3>الفئات ومستويات الشهادة</h3><div class="toolbar" style="margin:4px 0">'+Object.entries(PL_AUD).map(([k,v])=>`<span class="pill" style="background:${v[1]};color:#111">${esc(v[0])}</span>`).join('')+'</div>').replace('</details>','</div>');
let n=0;const num=h=>{if(!h)return '';n++;return h.replace(/(<h3[^>]*>|<b>)[①②③④⑤⑥⑦⑧⑨⑩]\s*/,'$1').replace(/(<h3[^>]*>|<summary[^>]*><b>)/,'$1'+CIR[n-1]+' ')};
const kAnc2=kAnc.replace('<h3>① بداية الموسم ونهايته وتواريخ الوزارة والفئات المعنية</h3>','<h3>تواريخ الوزارة: العطل والاختبارات والامتحانات والفئات المعنية</h3>');
const trims=oTrims.replace('① الثلاثيات','الثلاثيات (تُشتق من العطل تلقائياً)'),events=oEvents.replace('② العطل والاختبارات والأحداث','العطل والاختبارات والأحداث (المولَّدة وما تضيفه بنفسك)'),axes=oAxes.replace('③ محاور','محاور');
const hd=oHead.replace('٣ خطوات: ① حدّد تواريخ الثلاثيات ② أضف العطل والاختبارات والأحداث لكل فئة ③ اكتب محاور كل ثلاثي.','الترتيب: الموسم والفئات ← تواريخ الوزارة والمناسبات ← الثلاثيات وأيام الدراسة ← الأحداث ← المحاور ← المخرجات.');
return hd+num(kSeason)+num(cert.replace('<h3>الفئات','<h3>الفئات'))+num(kAnc2.replace('<h3>تواريخ','<h3>تواريخ'))+num(kOcc.replace('② المناسبات','المناسبات'))+num(trims)+kStudy.replace(/<h3>③ /,'<h3>')+num(events)+num(axes)+oTime+num(kRules.replace('④ قواعد','قواعد'))+num(kOuts.replace('⑤ المخرجات','المخرجات'))+kWall};
const vPlan31=vPlan;
vPlan=function(){if(UI.pl.tab==='cal')UI.pl.tab='year';return vPlan31()};
function vReports(){
const tOpt=[...C.st.values()].sort((a,b)=>a.t.name.localeCompare(b.t.name,'ar')).map(x=>`<option value="${x.t.id}">${esc(x.t.name)}</option>`).join('');
const sOpt=DB.levels.flatMap(l=>l.sections.map(s=>`<option value="${s.id}">${esc(l.name)} – ${esc(s.name)}</option>`)).join('');
return `<div class="pagehead"><div><h1>التقارير والتصدير</h1><p class="sub" style="margin:0">وثائق جاهزة للطباعة (A4) وملفات Excel/CSV</p></div></div>
<div class="grid g3">
<div class="card"><h3>🖨 الجدول العام للإسنادات</h3><p class="sub">مصفوفة المواد × الأقسام لكل مستوى، على غرار ملف Excel الأصلي.</p><button class="btn pri" data-act="printAll">طباعة</button></div>
<div class="card"><h3>🖨 قائمة الأساتذة وأنصبتهم</h3><p class="sub">الاسم، المادة، الحمل الساعي، النصاب، المستويات.</p><button class="btn pri" data-act="printTeachers">طباعة</button></div>
<div class="card"><h3>🖨 مسؤولو الأقسام</h3><p class="sub">قائمة الأقسام وأساتذتها المسؤولين وعدد التلاميذ.</p><button class="btn pri" data-act="printHeads">طباعة</button></div>
<div class="card"><h3>👤 بطاقة / إشعار إسناد أستاذ</h3><select class="in" id="rpT" style="width:100%;margin:8px 0">${tOpt}</select><div class="toolbar" style="margin:0"><button class="btn" data-act="printTeacher" data-id="">بطاقة الأستاذ</button><button class="btn pri" data-act="printNotice" data-id="">إشعار الإسناد</button></div></div>
<div class="card"><h3>🏫 بطاقة قسم</h3><select class="in" id="rpS" style="width:100%;margin:8px 0">${sOpt}</select><button class="btn" data-act="printSection" data-id="">طباعة بطاقة القسم</button></div>
<div class="card"><h3>⬇ ملفات للتحميل</h3><div class="toolbar" style="margin:0"><button class="btn" data-act="exportAssign" data-f="xls">كل الإسنادات (Excel)</button><button class="btn" data-act="exportAssign" data-f="csv">CSV</button><button class="btn" data-act="exportTeachers" data-f="xls">الأساتذة</button><button class="btn" data-act="exportSections" data-f="xls">الأقسام</button><button class="btn" data-act="exportVac" data-f="xls">الشواغر</button></div></div>
</div>`}
const tbl=(head,rows)=>`<table><thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
function printAll(){
const b=DB.levels.filter(l=>l.subjects.length).map(l=>`<h2>${esc(l.name)} — ${l.sections.reduce((a,s)=>a+(+s.students||0),0)} تلميذ</h2>`+tbl(['#','المادة','المعامل','سا',...l.sections.map(s=>`القسم ${s.name} (${s.students||0})`)],[['','','','مسؤول القسم',...l.sections.map(s=>s.headId?tName(s.headId):'—')],...l.subjects.map((sb,i)=>[i+1,sb.name,sb.coef??'',fmtH(sb.hours),...l.sections.map(s=>{const t=sb.teachers[s.id];return t==='NA'?'—':t&&C.T.has(t)?tName(t):'شاغر'})])])).join('<div class="pb"></div>');
printHTML('الجدول العام لإسناد الأساتذة',b)}
function printTeachers(){const xs=[...C.st.values()].sort((a,b)=>a.t.name.localeCompare(b.t.name,'ar'));
printHTML('قائمة الأساتذة وأنصبتهم',tbl(['#','الأستاذ(ة)','المادة','الحمل','النصاب','الفرق','المستويات','الهاتف'],xs.map((x,i)=>[i+1,x.t.name,x.t.specialty||x.main,x.hours,x.quota,r2(x.hours-x.quota),[...x.levels].map(i=>C.Lm.get(i).name).join('، '),x.t.phone||''])))}
function printHeads(){const rows=[];DB.levels.forEach(l=>l.sections.forEach(s=>rows.push([l.name,s.name,s.students||0,s.headId?tName(s.headId):'—',s.headId?(C.T.get(s.headId).phone||''):''])));printHTML('مسؤولو الأقسام',tbl(['المستوى','القسم','التلاميذ','الأستاذ المسؤول','الهاتف'],rows))}
function teacherGroups(x){const g=new Map();x.rows.forEach(a=>{const k=a.l.id+a.sub.id;if(!g.has(k))g.set(k,{l:a.l,sub:a.sub,secs:[],h:a.h});g.get(k).secs.push(a.s.name)});return [...g.values()]}
function printTeacherCard(id){const x=C.st.get(id);if(!x)return;const t=x.t;
printHTML('بطاقة أستاذ',`<table style="margin-bottom:10px"><tr><th>عدد ساعات التدريس الفعلية</th><th>عدد الساعات البينية</th><th>العدد الإجمالي</th><th>النصاب</th></tr><tr><td>${x.teach}</td><td>${x.extra}</td><td><b>${x.hours}</b></td><td>${x.quota}</td></tr></table>`+`<table><tr><th>الاسم واللقب</th><td>${esc(t.name)}</td><th>الوضعية</th><td>${esc(t.status||'—')}</td></tr><tr><th>التخصص</th><td>${esc(t.specialty||x.main||'—')}</td><th>الرتبة</th><td>${esc(t.rank||'—')}</td></tr><tr><th>الهاتف</th><td>${esc(t.phone||'—')}</td><th>البريد</th><td>${esc(t.email||'—')}</td></tr><tr><th>تاريخ التعيين</th><td>${esc(t.hired||'—')}</td><th>الحمل / النصاب</th><td>${x.hours} / ${x.quota}</td></tr></table><h2>الإسنادات</h2>`+tbl(['المستوى','المادة','الأقسام','سا/قسم','المجموع'],teacherGroups(x).map(r=>[r.l.name,r.sub.name,r.secs.join('، '),fmtH(r.h),fmtH(r.h*r.secs.length)]))+(x.heads.length?`<h2>مسؤولية الأقسام</h2><p>${x.heads.map(h=>esc(h.l.name+' – '+h.s.name)).join('، ')}</p>`:''))}
function printNotice(id){const x=C.st.get(id);if(!x)return;const t=x.t;
printHTML('إشعار بإسناد المواد',`<table style="margin-bottom:10px"><tr><th>عدد ساعات التدريس الفعلية</th><th>عدد الساعات البينية</th><th>العدد الإجمالي</th><th>النصاب</th></tr><tr><td>${x.teach}</td><td>${x.extra}</td><td><b>${x.hours}</b></td><td>${x.quota}</td></tr></table>`+`<p style="font-size:14px;line-height:2">يُبلَّغ السيد(ة) الأستاذ(ة): <b>${esc(t.name)}</b> ${t.specialty?'('+esc(t.specialty)+')':''} بأنه أُسندت إليه(ا) المواد والأقسام الآتية برسم السنة الدراسية ${esc(DB.meta.year)}:</p>`+tbl(['المستوى','المادة','الأقسام','سا/قسم','المجموع'],teacherGroups(x).map(r=>[r.l.name,r.sub.name,r.secs.join('، '),fmtH(r.h),fmtH(r.h*r.secs.length)]))+`<p style="font-size:14px">الحجم الساعي الأسبوعي: <b>${x.hours}</b> ساعة (النصاب: ${x.quota}).${x.heads.length?'<br>مسؤول(ة) عن القسم: '+x.heads.map(h=>esc(h.l.name+' – '+h.s.name)).join('، '):''}</p><div class="sig" style="margin-top:50px"><span>إمضاء المعني(ة): ........................</span><span>مدير المؤسسة</span></div>`)}
function printSectionCard(sid){const e=C.S.get(sid);if(!e)return;const {l,s}=e;
printHTML(`بطاقة قسم: ${l.name} – ${s.name}`,`<p>عدد التلاميذ: <b>${s.students||0}</b> — الأستاذ المسؤول: <b>${s.headId?esc(tName(s.headId)):'—'}</b></p>`+tbl(['#','المادة','المعامل','سا','الأستاذ(ة)'],l.subjects.map((sb,i)=>{const t=sb.teachers[s.id];return [i+1,sb.name,sb.coef??'',fmtH(sb.hours),t==='NA'?'—':t&&C.T.has(t)?tName(t):'شاغر']})))}
function assignRows(){const r=[['المستوى','القسم','المادة','المعامل','الحجم الساعي','الأستاذ(ة)','مسؤول القسم']];DB.levels.forEach(l=>l.subjects.forEach(sb=>l.sections.forEach(s=>{const t=sb.teachers[s.id];r.push([l.name,s.name,sb.name,sb.coef??'',fmtH(sb.hours),t==='NA'?'غير معني':t&&C.T.has(t)?tName(t):'شاغر',s.headId?tName(s.headId):''])})));return r}
function teacherRowsX(xs){return [['الاسم','الجنس','التخصص','المادة الأساسية','الرتبة','الوضعية','الهاتف','البريد','تاريخ التعيين','الحمل','النصاب','عدد الأقسام','المستويات'],...xs.map(x=>[x.t.name,x.t.gender==='F'?'أنثى':x.t.gender==='M'?'ذكر':'',x.t.specialty,x.main,x.t.rank,x.t.status,x.t.phone,x.t.email,x.t.hired,x.hours,x.quota,x.secs.size,[...x.levels].map(i=>C.Lm.get(i).name).join(' | ')])]}
function vSettings(){
const m=DB.meta;const modeTxt={gas:'متصل بـ Google Sheets عبر Apps Script ✔',remote:'متصل برابط Apps Script خارجي',local:'وضع محلي (المتصفح فقط)'}[Store.mode];
return `<div class="pagehead"><div><h1>الإعدادات</h1><p class="sub" style="margin:0">${modeTxt}</p></div></div>
<div class="grid g2"><div class="card"><h3>معلومات المؤسسة</h3><div class="form">
<label class="w">اسم المؤسسة<input class="in" id="s_school" value="${esc(m.school)}"></label><label>السنة الدراسية<input class="in" id="s_year" value="${esc(m.year)}"></label><label>مدير المؤسسة<input class="in" id="s_director" value="${esc(m.director)}"></label>
<label>هاتف المؤسسة<input class="in" id="s_phone" dir="ltr" value="${esc(m.phone)}"></label><label>الشعار<input class="in" type="file" accept="image/*" id="s_logo"></label></div></div>
<div class="card"><h3>العتبات والقواعد</h3><div class="form"><label>النصاب الأسبوعي الافتراضي (سا)<input class="in" type="number" id="s_quota" min="1" max="40" value="${m.quota}"></label><label>الحد الأقصى للتلاميذ في القسم<input class="in" type="number" id="s_max" min="10" max="80" value="${m.maxStudents}"></label><label>الحجم الساعي الأسبوعي المرجعي للمستوى<input class="in" type="number" id="s_exp" min="0" max="60" value="${m.expectedHours}"><span class="hint">للتنبيه عند اختلاف مجموع ساعات مستوى عنه (0 = تعطيل)</span></label></div>
<p class="sub" style="margin-top:10px">⚠ النصاب الافتراضي قيمة تقريبية؛ عدّلها حسب القوانين المعمول بها، ويمكن تخصيص نصاب لكل أستاذ في بطاقته.</p></div></div>
<div class="toolbar" style="margin-top:14px"><button class="btn pri" data-act="saveSettings">💾 حفظ الإعدادات</button><button class="btn" data-act="quranImport" title="يضيف المساعدات والمنقطعات ويضبط الحجم الساعي من ملف الإكسل 26-2027">⬇ إضافة بقية الأساتذة وقوائم القرآن (من ملف شؤون الأساتذة)</button></div>
${statusCard()}
${docCard()}
<div class="grid g2" style="margin-top:14px"><div class="card"><h3>النسخ الاحتياطي</h3><p class="sub">نزّل نسخة كاملة (JSON) أو استرجع نسخة سابقة.</p><div class="toolbar" style="margin:0"><button class="btn" data-act="backup">⬇ تصدير نسخة احتياطية</button><label class="btn">⬆ استرجاع<input type="file" accept=".json" id="restoreF" hidden></label><button class="btn bad" data-act="resetAll">↺ إعادة البيانات الأصلية</button></div></div>
<div class="card"><h3>الربط مع Google</h3>${Store.mode==='gas'?'<p>المنصة تعمل داخل Apps Script وتحفظ مباشرة في Google Sheets. لا حاجة لأي إعداد.</p>':`<p class="sub">إن شغّلت هذا الملف خارج Apps Script، ألصق رابط تطبيق الويب (…/exec) ليُحفظ كل شيء في Google Sheets، وسيُطلب منك الدخول بحسابك.</p><div class="form"><label class="w">رابط التطبيق<input class="in" id="c_url" dir="ltr" value="${esc(lsGet('dir_url')||'')}" placeholder="https://script.google.com/macros/s/…/exec"></label></div><div class="toolbar" style="margin:10px 0 0"><button class="btn pri" data-act="saveConn">حفظ الربط وإعادة التحميل</button></div>`}</div></div>`}
function vLog(){
return `<div class="pagehead"><div><h1>سجل التغييرات</h1><p class="sub" style="margin:0">آخر ${DB.log.length} عملية</p></div></div>
${DB.log.length?`<div class="tbl"><table><thead><tr><th>الوقت</th><th>المستخدم</th><th>العملية</th><th>التفاصيل</th></tr></thead><tbody>${DB.log.slice(0,300).map(e=>`<tr><td class="num">${esc(fdate(e.t))}</td><td>${esc(e.u||'—')}</td><td><span class="pill info">${esc(e.action)}</span></td><td>${esc(e.detail)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="card empty">لا توجد عمليات مسجلة بعد</div>'}`}
const NAV=[['dashboard','لوحة القيادة','📊'],['assign','الإسنادات','✎'],['teachers','الأساتذة','👥'],['lists','القوائم','📋'],['extra','الحصص والحصيلة','⏱'],['sections','الأقسام','🏫'],['exams','برنامج الامتحانات','📅'],['qx','امتحان القرآن','📖'],['plan','الخطة والبرامج','🗓'],['tt','البرنامج الأسبوعي','🗓'],['env','طباعة الأظرفة','✉'],['search','البحث المتقدم','🔍'],['stats','الإحصائيات والقراءات','📈'],['checks','فحص الجودة','✅'],['reports','التقارير والطباعة','🖨'],['log','سجل التغييرات','🕘'],['users','المستخدمون','🔐'],['settings','الإعدادات','⚙']];
/* ===== الخطة والبرنامج: لوحة المحطات =====
   المحطات والقواعد والمدخلات بيانات (program-seed.json ثم DB.prog)، والكود هنا محرّك عام فقط. */
const PG_SEED=(()=>{try{return JSON.parse(document.getElementById('progseed').textContent)}catch(e){return {v:1,subtitle:'',inputDefs:[],inputs:{},cats:[],stations:[]}}})();
const PG_ST=[['','دون تقرير'],['done','نُفّذت'],['partial','نُفّذت جزئيًا'],['postponed','أُجّلت'],['cancelled','أُلغيت'],['notdone','لم تُنفَّذ'],['running','جارية']];
const PG_Q=['ممتاز','جيد جدًا','جيد','مقبول','يحتاج إلى تحسين'];
const PG_KINDS=[['abs','تاريخ محدد: {"k":"abs","from":"2026-10-01","to":""}'],['fix','تاريخ ثابت كل سنة: {"k":"fix","m":9,"d":8,"len":1}'],['nth','يوم أسبوع في شهر: {"k":"nth","n":1,"dow":4,"m":9}  (n=-1 للأخير، dow: 0 الأحد … 6 السبت)'],['next','أول يوم أسبوع بعد محطة: {"k":"next","ref":"g2","dow":1}'],['rel','نسبة إلى محطة: {"k":"rel","ref":"g3","a":1,"b":3}'],['self','مرساة من المدخلات: {"k":"self","an":"e1"}'],['anc','نسبة إلى مرساة: {"k":"anc","an":"e1","s":"f","a":-3,"e":"t","b":0,"wd":5,"dow":4,"dow2":6,"nxt":1,"inc":1}  (inc: تشمل يوم المرجع نفسه عند الرجوع للخلف؛ an: start,aut,e1,win,e2,spr,bem,bac,e3,end أو st:رقم_محطة)'],['hij','تاريخ هجري حسب جدول الوزارة: {"k":"hij","m":9,"d":1,"len":1}'],['none','بلا تاريخ تلقائي: {"k":"none"}']];
const PG=()=>{if(!DB.prog||!DB.prog.stations){DB.prog={v:1,subtitle:PG_SEED.subtitle||'',hijri:0,inputs:{...PG_SEED.inputs},cats:[...(PG_SEED.cats||[])],stations:JSON.parse(JSON.stringify(PG_SEED.stations||[]))}}
const P=DB.prog;P.inputs=P.inputs||{};P.cats=P.cats||[];if(P.hijri===undefined)P.hijri=0;
if(!P.hij)P.hij=JSON.parse(JSON.stringify(PG_SEED.hij||[]));
(PG_SEED.stations||[]).forEach(x=>{if(String(x.id).startsWith('ev_')&&!P.stations.some(y=>y.id===x.id)){P.stations.push(JSON.parse(JSON.stringify(x)));if(!P.cats.includes(x.cat))P.cats.push(x.cat)}});return P};
UI.pg=UI.pg||{cat:'',q:'',prep:false};
const pgToday=()=>{const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const pgLastInc=(s,dow)=>{let d=pdate(s);for(let i=0;i<14;i++){if(d.getDay()===dow)return ymd(d);d.setDate(d.getDate()-1)}return ''};
const pgMonthOf=(I,m)=>(+I.yr||new Date().getFullYear())+(m>=9?0:1);
function pgAnch(I){const m=(a,n)=>a?calAdd(a,n):'';return {start:{f:I.start},aut:{f:I.autF,t:I.autT},e1:{f:I.e1F,t:I.e1T},win:{f:I.winF,t:m(I.janR,-1)},e2:{f:I.e2F,t:I.e2T},spr:{f:I.sprF,t:m(I.aprR,-1)},bem:{f:I.certF,t:I.bemT},bac:{f:I.certF,t:I.bacT},e3:{f:I.restF,t:I.restT},end:{f:I.official}}}
function pgCalc(st,ctx,depth){
const c=st.calc||{k:'none'},I=ctx.I,refD=id=>{if(depth>8)return null;const x=ctx.by[id];return x?pgDates(x,ctx,depth+1,true):null};
switch(c.k){
case 'abs':return c.from?{from:c.from,to:c.to&&c.to>c.from?c.to:''}:null;
case 'fix':{const f=ymd(new Date(pgMonthOf(I,+c.m),(+c.m)-1,+c.d));return {from:f,to:+c.len>1?calAdd(f,+c.len-1):''}}
case 'nth':{const y=pgMonthOf(I,+c.m);let d;if(+c.n>0){d=new Date(y,(+c.m)-1,1);while(d.getDay()!==+c.dow)d.setDate(d.getDate()+1);d.setDate(d.getDate()+7*(+c.n-1))}else{d=new Date(y,+c.m,0);while(d.getDay()!==+c.dow)d.setDate(d.getDate()-1)}return {from:ymd(d),to:''}}
case 'hij':{const y0=+I.yr||new Date().getFullYear(),lo=y0+'-08-01',hi=(y0+1)+'-07-31';for(const x of pgHT()){if(+x.m!==+c.m)continue;const f=calAdd(x.s,(+c.d||1)-1);if(f>=lo&&f<=hi)return {from:f,to:+c.len>1?calAdd(f,+c.len-1):''}}return null}
case 'next':{const r=refD(c.ref);if(!r)return null;const f=calNextDow(calAdd(r.to||r.from,1),+c.dow);return f?{from:f,to:''}:null}
case 'rel':{const r=refD(c.ref);if(!r)return null;const f=calAdd(r.from,+c.a||0),t=c.b!==undefined&&c.b!==''?calAdd(r.from,+c.b):'';return {from:f,to:t&&t>f?t:''}}
case 'self':{const b=ctx.A[c.an]||{};return b.f?{from:b.f,to:b.t&&b.t>b.f?b.t:''}:null}
case 'anc':{let b;if(String(c.an).startsWith('st:')){const r=refD(String(c.an).slice(3));b=r?{f:r.from,t:r.to||r.from}:null}else b=ctx.A[c.an];
if(!b||!(b[c.s]||b.f))return null;const base=b[c.s]||b.f;
if(c.wd)return {from:calNthNoFri(base,+c.wd||1),to:''};
if(c.dow!==undefined&&c.dow!==null){const nx=!!c.nxt,lf=c.inc?pgLastInc:calLastDow,f=(nx?calNextDow:lf)(base,+c.dow);if(!f)return null;let t='';
if(c.dow2!==undefined&&c.dow2!==null){t=nx?calNextDow(f,+c.dow2):lf(base,+c.dow2);if(t&&t<=f)t=''}return {from:f,to:t}}
const f=calAdd(base,+c.a||0);let t='';if(c.e){t=calAdd(b[c.e]||b.f,+c.b||0);if(t<f)t=f}return {from:f,to:t===f?'':t}}}
return null}
/* الموعد المعتمد = الموعد الاستثنائي إن وُجد وصحّ، وإلا الناتج عن القاعدة. noExc: للمراجع بين المحطات */
function pgDates(st,ctx,depth,rawOnly){const key=st.id+(rawOnly?'|r':'');if(ctx.memo[key]!==undefined)return ctx.memo[key];ctx.memo[key]=null;
let r=null;const ex=String(st.exc||'').trim();
if(ex){const p=ex.split(/\s*(?:→|إلى|\.\.|–)\s*/).map(plD);if(p[0]){r={from:p[0],to:p[1]&&p[1]>p[0]?p[1]:'',exc:true};
if(!r.to){const base=pgCalc(st,ctx,depth||0);if(base&&base.to&&base.from){const n=Math.round((pdate(base.to)-pdate(base.from))/864e5);if(n>0)r.to=calAdd(r.from,n)}}}else r={bad:true}}
if(!r||r.bad){const c=pgCalc(st,ctx,depth||0);r=c?{...c,bad:r&&r.bad}:(r&&r.bad?{from:'',to:'',bad:true}:null)}
if(r&&!r.from)r=r.bad?{from:'',to:'',bad:true}:null;
if(r&&r.from&&!r.exc&&st.calc&&st.calc.adj){const off=pgOff(ctx);let f=r.from,n=0;while(n<14&&(pdate(f).getDay()===5||off[f])){f=calAdd(f,1);n++}if(f!==r.from){const sp=r.to?Math.round((pdate(r.to)-pdate(r.from))/864e5):0;r={...r,from:f,to:sp?calAdd(f,sp):'',adj:true}}}
ctx.memo[key]=r;return r}
function pgCtx(){const P=PG(),by={};P.stations.forEach(s=>by[s.id]=s);return {I:P.inputs,A:pgAnch(P.inputs),by,memo:{}}}
function pgRows(){const P=PG(),ctx=pgCtx(),T=pgToday();
return P.stations.map(st=>{const d=pgDates(st,ctx,0),from=d&&d.from||'',to=d&&d.to||'',rem=+(st.remind??3)||0,
days=from?Math.round((pdate(from)-pdate(T))/864e5):null,end=to||from,
past=!!from&&end<T,run=!!from&&from<=T&&end>=T;
const rep=!!st.status;
return {st,from,to,exc:!!(d&&d.exc),bad:!!(d&&d.bad),adj:!!(d&&d.adj),ev:!!st.ev,cf:pgConf(st,from,to,ctx),days,past,run,rep,rem,
prep:!st.ev&&!!from&&rem>0&&days>=0&&days<=rem&&!st.prepDone&&!rep,overdue:!st.ev&&past&&!rep,temp:!from&&!st.ev}})}
const pgEvents=()=>pgRows().filter(r=>r.from).map(r=>({name:r.st.name,from:r.from,to:r.to,type:r.st.type||'oth'}));
const pgSt=s=>(PG_ST.find(x=>x[0]===(s||''))||PG_ST[0])[1];
const pgRng=r=>r.from?(r.to?r.from+' ← '+r.to:r.from):'—';
function pgStats(R){const n=R.length,c=k=>R.filter(r=>r.st.status===k).length,ev=R.filter(r=>r.st.quality),top=ev.filter(r=>r.st.quality==='ممتاز'||r.st.quality==='جيد جدًا').length;
return {n,temp:R.filter(r=>r.temp).length,done:c('done'),partial:c('partial'),pct:n?Math.round(c('done')/n*100):0,overdue:R.filter(r=>r.overdue).length,evald:ev.length,prep:R.filter(r=>r.prep).length,top:ev.length?Math.round(top/ev.length*100)+'%':'—',
byS:PG_ST.map(([k,nm])=>[nm,R.filter(r=>(r.st.status||'')===k).length]),byQ:PG_Q.map(q=>[q,R.filter(r=>r.st.quality===q).length])}}
const pgBar=(lab,v,max,on)=>`<div class="pg-bar"><span class="l">${esc(lab)}</span><span class="t"><i style="width:${max?Math.round(v/max*100):0}%;${on?'':'background:var(--pg2)'}"></i></span><b>${v}</b></div>`;
function pgFiltered(R){const F=UI.pg,q=String(F.q||'').trim();
let L=R.filter(r=>(!F.cat||r.st.cat===F.cat)&&(!F.prep||r.prep)&&(!q||(r.st.name+' '+r.st.ruleText+' '+(r.st.note||'')+' '+(r.st.place||'')).includes(q)));
return L.sort((a,b)=>a.from&&b.from?(a.from.localeCompare(b.from)||a.st.name.localeCompare(b.st.name,'ar')):a.from?-1:b.from?1:0)}
const PG_HM=['محرم','صفر','ربيع الأول','ربيع الثاني','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
const pgHT=()=>(PG().hij||[]).slice().sort((a,b)=>String(a.s).localeCompare(String(b.s)));
function pgHijOf(iso){const T=pgHT();let i=-1;T.forEach((x,k)=>{if(x.s&&x.s<=iso)i=k});if(i<0)return null;const e=T[i],nx=T[i+1],day=Math.round((pdate(iso)-pdate(e.s))/864e5)+1;
if(day<1||day>30||(nx&&iso>=nx.s))return null;return {y:e.y,m:e.m,d:day,src:e.src}}
function pgHijri(){const P=PG(),now=new Date(),iso=pgToday(),o=pgHijOf(iso);let h='',src='';
if(o){h=o.d+' '+PG_HM[o.m-1]+' '+o.y+' هـ';src=o.src==='min'?'مطابق لإعلان وزارة الشؤون الدينية والأوقاف':'تقديري — يُحدَّث عند إعلان وزارة الشؤون الدينية'}
else{const d=new Date();d.setDate(d.getDate()+(+P.hijri||0));try{h=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'}).format(d).replace(/\s*هـ?$/,'')+' هـ'}catch(e){}src='تقويم أم القرى (تقديري) — أضف أشهرًا إلى جدول الوزارة لتعتمدها'}
let g='';try{g=new Intl.DateTimeFormat('ar-DZ-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now).replace(/^(\S+?)،? /,'$1، ')}catch(e){}
return {g,h,src}}
function pgOff(ctx){if(ctx.off)return ctx.off;const o={};ctx.off=o;
const add=(f,t,why)=>{if(!f)return;let d=f;const e=t&&t>=f?t:f;for(let i=0;i<70&&d<=e;i++){if(!o[d])o[d]=why;d=calAdd(d,1)}};
Object.values(ctx.by).filter(s=>s.hol).forEach(s=>{const r=pgDates(s,ctx,1,true);if(r&&r.from)add(r.from,r.to,s.name)});
[['aut','عطلة الخريف'],['win','العطلة الشتوية'],['spr','عطلة الربيع']].forEach(([k,n])=>{const a=ctx.A[k];if(a&&a.f)add(a.f,a.t,n)});
return o}
function pgConf(st,from,to,ctx){if(!from||st.ev||st.hol||(st.calc&&st.calc.k==='self')||st.cat==='الرزنامة الوزارية')return '';
const off=pgOff(ctx);const e=to||from;
if(off[from])return 'يصادف: '+off[from];if(to&&off[e])return 'ينتهي في: '+off[e];
if(!to&&pdate(from).getDay()===5)return 'يصادف يوم الجمعة';return ''}
function pgView(){const P=PG(),ed=can('prog'),adm=can('admin'),R=pgRows(),R2=R.filter(r=>!r.ev),S=pgStats(R2),H=pgHijri(),F=UI.pg,L=pgFiltered(R),T=pgToday(),dis=ed?'':'disabled',disA=adm?'':'disabled';
const TB=F.tab||'dash',run=R2.filter(r=>r.run),nxt=R2.filter(r=>r.from>T).sort((a,b)=>a.from.localeCompare(b.from))[0],prep=R2.filter(r=>r.prep),cfl=R.filter(r=>r.cf);
const occ=R.filter(r=>r.st.cat==='الأعياد والمناسبات'&&r.from>=T).sort((a,b)=>a.from.localeCompare(b.from)).slice(0,4);
const kp=[['مجموع المحطات',S.n],['محطات مؤقّتة',S.temp],['نُفّذت بالكامل',S.done],['نُفّذت جزئيًا',S.partial],['نسبة الإنجاز الكامل',S.pct+'%'],['مضى موعدها دون تقرير',S.overdue],['محطات مقيّمة',S.evald],['تحتاج تحضيرًا الآن',S.prep],['ممتاز وجيد جدًا من المقيَّمة',S.top]];
const hb=(l,v,max,o)=>`<div class="r"><span class="lb">${esc(l)}</span><span class="tr"><i class="${o?'o':''}" style="width:${max?Math.round(v/max*100):0}%"></i></span><span class="vl">${v}</span></div>`;
const inp=(PG_SEED.inputDefs||[]).map(d=>`<label>${esc(d.n)}<input class="in" ${disA} type="${d.t==='num'?'number':'date'}" data-chg="pgIn" data-k="${d.k}" value="${esc(P.inputs[d.k]||'')}"></label>`).join('');
const cats=[...new Set([...(P.cats||[]),...P.stations.map(s=>s.cat)])].filter(Boolean);
const HT=(P.hij||[]).map((x,i)=>({x,i})).sort((a,b)=>String(a.x.s).localeCompare(String(b.x.s)));
const hrow=({x,i},k,a)=>{const nx=a[k+1],len=nx?Math.round((pdate(nx.x.s)-pdate(x.s))/864e5):'—';return `<tr><td><b>${PG_HM[x.m-1]||x.m}</b> ${x.y} هـ</td><td><input class="in" type="date" ${disA} data-chg="pgHT" data-f="s" data-i="${i}" value="${esc(x.s)}"></td><td class="num">${len}</td><td><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" ${disA} data-chg="pgHT" data-f="src" data-i="${i}" ${x.src==='min'?'checked':''}> أعلنته الوزارة</label></td></tr>`};
const row=r=>{const s=r.st;return `<tr class="${r.prep?'prep':r.overdue?'over':''}">
<td style="min-width:210px"><b>${esc(s.name)}</b>${ed?` <button class="btn ghost sm" data-act="pgEdit" data-id="${s.id}" title="تعديل المحطة">✎</button>`:''}
<div class="sub2 ${s.status?'stx':''}">${esc(pgSt(s.status))}${s.quality?' · '+esc(s.quality):''}</div>
${s.ev?'':`<div class="toolbar" style="margin:6px 0 0"><button class="btn sm" data-act="pgReport" data-id="${s.id}">تقرير المحطة</button><button class="btn sm" data-act="pgPrep" data-id="${s.id}">التحضير / التذكير</button></div><div class="sub2">التذكير قبل ${r.rem} يومًا${s.prepDone?' · ✓ جاهزة':''}</div>`}</td>
<td style="min-width:150px">${esc(s.ruleText||'')}</td>
<td><input class="in am" ${dis} data-chg="pgF" data-f="ruleMod" data-id="${s.id}" value="${esc(s.ruleMod||'')}" placeholder="اختياري"></td>
<td><input class="in am" ${dis} data-chg="pgF" data-f="exc" data-id="${s.id}" value="${esc(s.exc||'')}" placeholder="مثال: 10/09/2026" ${r.bad?'style="border-color:var(--bad)"':''}></td>
<td class="dt ${r.exc?'ex':''}">${r.from?esc(r.from)+(r.to?'<br>– '+esc(r.to):''):'<span class="sub2">غير مؤرَّخة</span>'}${r.adj?'<div class="sub2">أُزيح عن يوم عطلة</div>':''}${r.bad?'<div class="cf">تاريخ استثنائي غير صالح</div>':''}${r.cf?`<div class="cf">⚠ ${esc(r.cf)}</div>`:''}</td>
<td>${esc(s.time||'')}</td><td>${esc(s.place||'')}</td><td style="min-width:180px">${esc(s.note||'')}</td>
<td><input class="in am" ${dis} data-chg="pgF" data-f="reason" data-id="${s.id}" value="${esc(s.reason||'')}" placeholder="اختياري"></td></tr>`};
return `<div class="pagehead"><div><h1>الخطة والبرامج</h1><p class="sub" style="margin:0">${esc(P.subtitle||'')}</p></div>
<div class="acts"><button class="btn" data-act="pgYear">📊 الحصيلة السنوية</button><button class="btn" data-act="pgCsvReports">⬇ تقارير المحطات</button><button class="btn" data-act="pgPrint">🖨 طباعة / PDF</button><button class="btn" data-act="pgXlsx">⬇ Excel</button><button class="btn" data-act="pgCsv">⬇ CSV</button></div></div>
<div class="card" style="margin-bottom:14px"><div style="display:flex;gap:10px 22px;flex-wrap:wrap;align-items:center;justify-content:space-between">
<div><div style="font-size:18px;font-weight:800">${esc(H.g)} <span style="color:var(--accent)">· ${esc(H.h)}</span></div><div class="sub" style="margin:2px 0 0">${esc(H.src)}</div></div>
<div class="chips">${occ.map(r=>`<span class="pill ${r.st.hol?'warn':'info'}">${esc(r.st.name)} · ${esc(r.from)}</span>`).join('')}${ed?'':'<span class="pill">للاطلاع فقط</span>'}</div></div></div>
<div class="pgtiles">${[['dash','📊','لوحة المتابعة','الإنجاز والتقييم',S.overdue?S.overdue:''],['st','📋','المحطات','المواعيد والتقارير ('+R.length+')',prep.length?prep.length:''],['an','🧭','القراءة التحليلية','تحليل الخطة والبرامج',''],['in','🗓','التواريخ المرجعية','العطل والاختبارات',''],...(ed?[['add','➕','إضافة محطة','محطة مستجدة','']]:[])].map(([k,ic,n,sb,bg])=>`<button class="pgtile ${TB===k?'on':''}" data-act="pgTab" data-id="${k}">${bg?`<span class="bdg">${bg}</span>`:''}<span class="ic">${ic3(k)}</span><b>${n}</b><small>${sb}</small></button>`).join('')}</div>
${TB==='dash'?`<div class="grid g4" style="margin-bottom:14px">${kp.map(([l,v])=>`<div class="card kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
<div class="grid g2" style="margin-bottom:14px"><div class="card"><h3>حالة تنفيذ المحطات</h3><div class="hb">${S.byS.slice(1).concat([S.byS[0]]).map(([l,v],i,a)=>hb(l,v,S.n,i===a.length-1)).join('')}</div></div>
<div class="card"><h3>توزيع تقييمات جودة التنفيذ</h3><div class="hb">${S.byQ.map(([l,v])=>hb(l,v,S.evald||1)).join('')}</div></div></div>
<p class="sub" style="margin:-4px 0 14px">نسبة الإنجاز = المحطات المنفذة ÷ مجموع محطات الموسم (دون الأعياد والمناسبات). مرور الموعد لا يعني أن المحطة نُفّذت.</p>
`:TB==='an'?pgAnalysis(R):TB==='in'?`<div class="card"><h3>🗓 التواريخ المرجعية للرزنامة الوزارية <small>— العطل والاختبارات؛ تُحسب منها كل المحطات تلقائيًا ${adm?'':'(يعدّلها المدير)'}</small></h3><div class="form" style="margin-top:12px">${inp}</div></div>
`:TB==='add'&&ed?`<div class="card"><h3>➕ إضافة محطة مستجدة</h3><div class="form" style="margin-top:12px">
<label>اسم المحطة<input class="in" id="pgN" placeholder="مثال: لقاء تربوي مع الأولياء"></label>
<label>الفترة أو التصنيف<select class="in" id="pgC">${[...cats.filter(c=>c!=='محطات مستجدة'),'محطات مستجدة'].map(c=>`<option ${c==='محطات مستجدة'?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
<label>القاعدة الزمنية<input class="in" id="pgR" placeholder="مثال: منتصف الشهر"></label>
<label>تاريخ البداية<input class="in" id="pgF1" type="date"></label>
<label>تاريخ النهاية (إن امتدت)<input class="in" id="pgF2" type="date"></label>
<label>التوقيت<input class="in" id="pgTm" placeholder="08:00–12:00"></label>
<label>المكان<input class="in" id="pgPl" placeholder="فرع القصر"></label>
<label class="w">الملاحظات والتفاصيل التنظيمية<textarea class="in" id="pgNt" rows="3"></textarea></label></div>
<div class="toolbar" style="margin:10px 0 0"><button class="btn pri" data-act="pgAdd">إضافة المحطة</button><button class="btn" data-act="pgClear">إفراغ الحقول</button></div></div>`:`<div class="card"><div class="toolbar"><select class="in" data-chg="pgFilter" data-f="cat"><option value="">كل الفئات</option>${cats.map(c=>`<option ${F.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
<input class="in" type="search" data-chg="pgFilter" data-f="q" placeholder="البحث عن محطة" value="${esc(F.q||'')}">
<label style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto" data-chg="pgFilter" data-f="prep" ${F.prep?'checked':''}> تحتاج تحضيرًا</label>
${adm?'<button class="btn bad sm" data-act="pgReset">استعادة القيم الأولية</button>':''}</div>
<p class="sub" style="margin:0 0 8px">اترك خانات التعديل فارغة لتطبيق القاعدة الأصلية آليًا. عند وجود ظرف استثنائي اكتب الموعد البديل وسببه؛ وتتحرك المحطات المرتبطة به تلقائيًا. تُرتَّب المحطات حسب الموعد المعتمد.</p>
<div class="ins" style="margin-bottom:10px"><div class="${run.length?'good':''}">الجارية: ${run.length?run.map(r=>esc(r.st.name)).join('، '):'لا شيء'} | القادمة: ${nxt?esc(nxt.st.name)+' ('+esc(nxt.from)+')':'—'}</div>
${prep.length?`<div class="warn">محطات تحتاج تحضيرًا الآن (${prep.length}): ${prep.map(r=>esc(r.st.name)).join('، ')}</div>`:''}
${cfl.length?`<div class="bad">تعارض مع الرزنامة (${cfl.length}): ${cfl.slice(0,6).map(r=>esc(r.st.name)+' ← '+esc(r.cf)).join('، ')}${cfl.length>6?' …':''}</div>`:''}</div>
<p style="margin:0 0 6px"><b>${L.length}</b> محطة معروضة</p>
<div class="tbl" style="max-height:70vh"><table class="pgt"><thead><tr><th>المحطة</th><th>القاعدة الزمنية</th><th>القاعدة المعدّلة</th><th>الموعد الاستثنائي</th><th>الموعد المعتمد</th><th>التوقيت</th><th>المكان</th><th>الملاحظات التنظيمية</th><th>سبب التعديل</th></tr></thead><tbody>${L.map(row).join('')||'<tr><td colspan="9" class="empty">لا محطات مطابقة.</td></tr>'}</tbody></table></div></div>`}`}
const pgFind=id=>PG().stations.find(s=>s.id===id);
const pgCsvEsc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
function pgCsvOf(rows,head,fn){return '\ufeff'+[head,...rows.map(fn)].map(r=>r.map(pgCsvEsc).join(',')).join('\r\n')}
Object.assign(EXT.act,{
closeModal(){closeModal()},
pgYear(){const R=pgRows().filter(r=>!r.ev),P=PG(),cats=[...new Set(R.map(r=>r.st.cat))];
modal(`<h3>الحصيلة السنوية — ${esc(P.inputs.yr||'')}–${(+P.inputs.yr||0)+1}</h3><div class="tbl" style="max-height:60vh;overflow:auto"><table><thead><tr><th>الفئة</th><th>المحطات</th>${PG_ST.map(x=>`<th>${x[1]}</th>`).join('')}<th>مقيّمة</th></tr></thead><tbody>${cats.map(c=>{const L=R.filter(r=>r.st.cat===c);return `<tr><td>${esc(c)}</td><td>${L.length}</td>${PG_ST.map(([k])=>`<td>${L.filter(r=>(r.st.status||'')===k).length}</td>`).join('')}<td>${L.filter(r=>r.st.quality).length}</td></tr>`}).join('')}</tbody></table></div><div class="toolbar" style="margin-top:12px"><button class="btn" data-act="closeModal">إغلاق</button></div>`)},
pgReport(e){const s=pgFind(e.dataset.id);if(!s)return;const ed=can('prog');
modal(`<h3>تقرير المحطة</h3><p class="sub">${esc(s.name)}</p><div class="form">
<label>الحالة<select class="in" id="pgrS" ${ed?'':'disabled'}>${PG_ST.map(([k,n])=>`<option value="${k}" ${(s.status||'')===k?'selected':''}>${n}</option>`).join('')}</select></label>
<label>تقييم الجودة<select class="in" id="pgrQ" ${ed?'':'disabled'}><option value="">— بلا تقييم —</option>${PG_Q.map(q=>`<option ${s.quality===q?'selected':''}>${q}</option>`).join('')}</select></label>
<label>تاريخ التنفيذ<input class="in" type="date" id="pgrD" value="${esc(s.execDate||'')}" ${ed?'':'disabled'}></label>
<label class="w">التقرير (ما تم، الحضور، الصعوبات، التوصيات)<textarea class="in" id="pgrT" rows="5" ${ed?'':'disabled'}>${esc(s.report||'')}</textarea></label></div>
<div class="toolbar" style="margin-top:12px">${ed?`<button class="btn pri" data-act="pgReportSave" data-id="${s.id}">حفظ</button><button class="btn" data-act="pgReportClear" data-id="${s.id}">مسح التقرير</button>`:''}<button class="btn" data-act="closeModal">إغلاق</button></div>`)},
pgReportSave(e){const s=pgFind(e.dataset.id);if(!s)return;const v={status:$('#pgrS').value,quality:$('#pgrQ').value,execDate:$('#pgrD').value,report:$('#pgrT').value.trim()};
if(v.quality&&!v.status)return toast('اختر حالة التنفيذ قبل التقييم','warn');closeModal();mutate('تقرير محطة',s.name,()=>Object.assign(s,v))},
pgReportClear(e){const s=pgFind(e.dataset.id);if(!s)return;closeModal();mutate('مسح تقرير محطة',s.name,()=>{s.status='';s.quality='';s.execDate='';s.report=''})},
pgPrep(e){const s=pgFind(e.dataset.id);if(!s)return;const ed=can('prog');
modal(`<h3>التحضير والتذكير</h3><p class="sub">${esc(s.name)}</p><div class="form">
<label>التذكير قبل الموعد بـ (يوم)<input class="in" type="number" min="0" max="120" id="pgpR" value="${+(s.remind??3)}" ${ed?'':'disabled'}></label>
<label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="pgpD" style="width:auto" ${s.prepDone?'checked':''} ${ed?'':'disabled'}> اكتمل التحضير (يوقف التنبيه)</label>
<label class="w">ملاحظات التحضير (مستلزمات، مسؤوليات، اتصالات)<textarea class="in" id="pgpN" rows="4" ${ed?'':'disabled'}>${esc(s.prepNote||'')}</textarea></label></div>
<div class="toolbar" style="margin-top:12px">${ed?`<button class="btn pri" data-act="pgPrepSave" data-id="${s.id}">حفظ</button>`:''}<button class="btn" data-act="closeModal">إغلاق</button></div>`)},
pgPrepSave(e){const s=pgFind(e.dataset.id);if(!s)return;const v={remind:Math.max(0,Math.min(120,+$('#pgpR').value||0)),prepDone:$('#pgpD').checked,prepNote:$('#pgpN').value.trim()};closeModal();mutate('تحضير محطة',s.name,()=>Object.assign(s,v))},
pgAdd(){const n=($('#pgN').value||'').trim();if(!n)return toast('اكتب اسم المحطة','warn');const f=$('#pgF1').value,t=$('#pgF2').value;
if(t&&f&&t<f)return toast('تاريخ النهاية قبل البداية','warn');
const st={id:uid('x'),cat:$('#pgC').value||'محطات مستجدة',name:n,ruleText:($('#pgR').value||'').trim()||'تاريخ ثابت',calc:f?{k:'abs',from:f,to:t||''}:{k:'none'},time:($('#pgTm').value||'').trim(),place:($('#pgPl').value||'').trim(),note:($('#pgNt').value||'').trim(),remind:3};
mutate('إضافة محطة',n,()=>{PG().stations.push(st)});toast('أُضيفت «'+n+'»')},
pgTab(e){UI.pg.tab=e.dataset.id;render()},
pgHAdd(){const T=pgHT(),l=T[T.length-1];if(!l)return;let m=l.m+1,y=l.y;if(m>12){m=1;y++}mutate('إضافة شهر هجري',PG_HM[m-1]+' '+y,()=>{PG().hij.push({y,m,s:calAdd(l.s,30),src:'est'})})},
pgClear(){['pgN','pgR','pgF1','pgF2','pgTm','pgPl','pgNt'].forEach(i=>{const x=$('#'+i);if(x)x.value=''})},
pgEdit(e){const s=pgFind(e.dataset.id);if(!s)return;const P=PG();
modal(`<h3>تعديل المحطة</h3><div class="form">
<label class="w">الاسم<input class="in" id="pgeN" value="${esc(s.name)}"></label>
<label>التصنيف<input class="in" id="pgeC" list="pgcl" value="${esc(s.cat)}"><datalist id="pgcl">${P.cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label>
<label>القاعدة الزمنية (نص للعرض)<input class="in" id="pgeR" value="${esc(s.ruleText||'')}"></label>
<label>التوقيت<input class="in" id="pgeT" value="${esc(s.time||'')}"></label><label>المكان<input class="in" id="pgeP" value="${esc(s.place||'')}"></label>
<label>التذكير قبل (يوم)<input class="in" type="number" id="pgeM" value="${+(s.remind??3)}"></label>
<label class="w">الملاحظات التنظيمية<textarea class="in" id="pgeNt" rows="2">${esc(s.note||'')}</textarea></label>
<textarea id="pgeJ" hidden>${esc(JSON.stringify(s.calc||{k:'none'}))}</textarea></div>
<div class="toolbar" style="margin-top:12px"><button class="btn pri" data-act="pgEditSave" data-id="${s.id}">حفظ</button><button class="btn bad" data-act="pgDel" data-id="${s.id}">حذف المحطة</button><button class="btn" data-act="closeModal">إلغاء</button></div>`)},
pgEditSave(e){const s=pgFind(e.dataset.id);if(!s)return;let calc;try{calc=JSON.parse($('#pgeJ').value||'{"k":"none"}')}catch(x){return toast('القاعدة الحسابية ليست JSON صالحًا','bad')}
if(!calc||!['abs','fix','nth','next','rel','self','anc','hij','none'].includes(calc.k))return toast('نوع القاعدة غير معروف','bad');
const name=($('#pgeN').value||'').trim();if(!name)return toast('الاسم مطلوب','warn');
const v={name,cat:($('#pgeC').value||'').trim()||'محطات مستجدة',ruleText:$('#pgeR').value.trim(),time:$('#pgeT').value.trim(),place:$('#pgeP').value.trim(),remind:Math.max(0,+$('#pgeM').value||0),note:$('#pgeNt').value.trim(),calc};
closeModal();mutate('تعديل محطة',name,()=>{Object.assign(s,v);const P=PG();if(!P.cats.includes(v.cat))P.cats.push(v.cat)})},
async pgDel(e){const s=pgFind(e.dataset.id);if(!s)return;if(!await confirmDlg('حذف المحطة «'+s.name+'» نهائيًا؟ ستُحذف تقاريرها أيضًا.','حذف'))return;closeModal();mutate('حذف محطة',s.name,()=>{const P=PG();P.stations=P.stations.filter(x=>x!==s)})},
async pgReset(){if(!await confirmDlg('استعادة المدخلات السنوية إلى قيمها الأولية ومسح كل القواعد المعدّلة والمواعيد الاستثنائية؟ (التقارير والمحطات المضافة تبقى).','استعادة'))return;
mutate('استعادة القيم الأولية','',()=>{const P=PG();P.inputs={...PG_SEED.inputs};P.stations.forEach(s=>{s.ruleMod='';s.exc='';s.reason=''})})},
pgPrint(){const L=pgFiltered(pgRows());printHTML('الخطة والبرنامج — المحطات',`<table class="gt"><thead><tr><th>المحطة</th><th>القاعدة الزمنية</th><th>الموعد المعتمد</th><th>التوقيت</th><th>المكان</th><th>الملاحظات</th><th>الحالة</th></tr></thead><tbody>${L.map(r=>`<tr><td>${esc(r.st.name)}</td><td>${esc(r.st.ruleMod||r.st.ruleText||'')}</td><td>${esc(pgRng(r))}</td><td>${esc(r.st.time||'')}</td><td>${esc(r.st.place||'')}</td><td>${esc(r.st.note||'')}</td><td>${esc(pgSt(r.st.status))}</td></tr>`).join('')}</tbody></table>`)},
pgCsv(){const L=pgFiltered(pgRows());download('الخطة-والبرنامج.csv',pgCsvOf(L,['المحطة','الفئة','القاعدة الزمنية','القاعدة المعدّلة','الموعد الاستثنائي','الموعد المعتمد (من)','الموعد المعتمد (إلى)','التوقيت','المكان','الملاحظات','سبب التعديل','الحالة','التقييم'],r=>[r.st.name,r.st.cat,r.st.ruleText,r.st.ruleMod,r.st.exc,r.from,r.to,r.st.time,r.st.place,r.st.note,r.st.reason,pgSt(r.st.status),r.st.quality||'']),'text/csv;charset=utf-8')},
pgCsvReports(){const L=pgRows().filter(r=>r.st.status||r.st.report||r.st.quality);if(!L.length)return toast('لا تقارير مسجّلة بعد','warn');download('تقارير-المحطات.csv',pgCsvOf(L,['المحطة','الفئة','الموعد المعتمد','الحالة','التقييم','تاريخ التنفيذ','التقرير'],r=>[r.st.name,r.st.cat,pgRng(r),pgSt(r.st.status),r.st.quality||'',r.st.execDate||'',r.st.report||'']),'text/csv;charset=utf-8')}
});
Object.assign(EXT.chg,{
pgIn(e){const k=e.dataset.k;mutate('مدخل سنوي',k,()=>{PG().inputs[k]=e.value})},
pgF(e){const s=pgFind(e.dataset.id);if(!s)return;const f=e.dataset.f;mutate('تعديل محطة',s.name,()=>{s[f]=e.value.trim()})},
pgHT(e){const x=PG().hij[+e.dataset.i];if(!x)return;const f=e.dataset.f;mutate('جدول الأشهر الهجرية',PG_HM[x.m-1]+' '+x.y,()=>{if(f==='src')x.src=e.checked?'min':'est';else x.s=e.value})},
pgHij(e){mutate('ضبط الهجري','',()=>{PG().hijri=+e.value||0})},
pgFilter(e){const f=e.dataset.f;UI.pg[f]=f==='prep'?e.checked:e.value;render()}});
['pgPrint','pgCsv','pgYear','pgCsvReports','pgReport','pgPrep','pgTab'].forEach(k=>SAFE_ACT.add(k));SAFE_CHG.add('pgFilter');SAFE_ACT.add('closeModal');ADMIN_ACT.add('bkNow');ADMIN_ACT.add('bkRestore');

/* ===== إشعارات التذكير (محطات تحتاج تحضيرًا، مواعيد اليوم وغدًا) ===== */
const NTF_KEY='dir_ntf',NTF_DONE='dir_ntf_done';
const ntfSupported=()=>typeof Notification!=='undefined';
const ntfOn=()=>ntfSupported()&&Notification.permission==='granted'&&lsGet(NTF_KEY)==='1';
function ntfItems(){let R=[];try{R=pgRows()}catch(e){return []}const o=[];
R.forEach(r=>{if(!r.from)return;const s=r.st,tag=s.id+'|'+r.from;
if(r.prep)o.push({k:'p|'+tag,t:'تحضير: '+s.name,b:'بعد '+r.days+' يوم ('+r.from+')'+(s.place?' — '+s.place:''),w:0});
if(!s.ev&&r.days===0)o.push({k:'d0|'+tag,t:'اليوم: '+s.name,b:(s.time||'')+(s.place?' — '+s.place:''),w:1});
else if(!s.ev&&r.days===1)o.push({k:'d1|'+tag,t:'غدًا: '+s.name,b:(s.time||'')+(s.place?' — '+s.place:''),w:2});
if(s.ev&&r.days>=0&&r.days<=1)o.push({k:'e|'+tag,t:(r.days?'غدًا: ':'اليوم: ')+s.name,b:s.hol?'عطلة رسمية':'مناسبة',w:3})});
return o.sort((a,b)=>a.w-b.w)}
function ntfCheck(){if(!ntfOn()||ARC.on)return;let D={};try{D=JSON.parse(lsGet(NTF_DONE)||'{}')}catch(e){}const day=pgToday(),n=ntfItems();
if(D.day!==day)D={day,ids:[]};let sent=0;
n.forEach(x=>{if(D.ids.includes(x.k)||sent>=5)return;D.ids.push(x.k);sent++;try{new Notification(x.t,{body:x.b,tag:x.k,lang:'ar',dir:'rtl'})}catch(e){}});
lsSet(NTF_DONE,JSON.stringify(D))}
function ntfHTML(){const n=ntfItems(),sup=ntfSupported(),perm=sup?Notification.permission:'denied',on=ntfOn();
return `<div class="ins" style="margin-bottom:8px">${n.length?n.map(x=>`<div class="${x.w===0?'warn':''}"><span><b>${esc(x.t)}</b> <small class="sub">${esc(x.b)}</small></span></div>`).join(''):'<div class="good">لا تذكيرات لليوم أو الغد.</div>'}</div>
<div class="toolbar" style="margin:0">${!sup?'<span class="sub">متصفحك لا يدعم إشعارات النظام.</span>':on?'<span class="pill good">إشعارات المتصفح مفعّلة</span><button class="btn sm" data-act="ntfOff">إيقاف</button><button class="btn sm" data-act="ntfTest">تجربة</button>':perm==='denied'?'<span class="sub">الإشعارات محجوبة من إعدادات المتصفح لهذا الموقع؛ اسمح بها من رمز القفل بجانب العنوان ثم أعد المحاولة.</span>':'<button class="btn pri" data-act="ntfOn">🔔 تفعيل إشعارات المتصفح</button>'}</div>
<p class="sub" style="margin:8px 0 0">تصل الإشعارات والتطبيق مفتوح (أو مثبّت على الشاشة الرئيسية)؛ وتُرسل مرة واحدة لكل تذكير في اليوم.</p>`}
Object.assign(EXT.act,{
async ntfOn(){if(!ntfSupported())return toast('المتصفح لا يدعم الإشعارات','warn');let p=Notification.permission;if(p==='default'){try{p=await Notification.requestPermission()}catch(e){p='denied'}}
if(p==='granted'){lsSet(NTF_KEY,'1');lsSet(NTF_DONE,'{}');toast('✓ فُعّلت الإشعارات');try{new Notification('منصة الإسنادات',{body:'ستصلك تذكيرات المحطات والمواعيد هنا.',lang:'ar',dir:'rtl'})}catch(e){}ntfCheck()}else toast('لم تُمنح صلاحية الإشعارات','warn');EXT.act.bellOpen()},
ntfOff(){lsSet(NTF_KEY,'0');toast('أُوقفت الإشعارات');EXT.act.bellOpen()},
ntfTest(){try{new Notification('تجربة الإشعارات',{body:'تعمل الإشعارات على هذا الجهاز.',lang:'ar',dir:'rtl'})}catch(e){toast('تعذّر الإرسال','bad')}}});
['ntfOn','ntfOff','ntfTest'].forEach(k=>SAFE_ACT.add(k));
setTimeout(ntfCheck,4000);setInterval(ntfCheck,30*60*1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ntfCheck()});

/* ===== قراءة تحليلية للخطة والبرامج ===== */
function pgAnalysis(R){const P=PG(),I=P.inputs,ctx=pgCtx(),off=pgOff(ctx),A=ctx.A,T=pgToday(),R2=R.filter(r=>!r.ev),dated=R2.filter(r=>r.from);
const sd=(f,t)=>{if(!f||!t||t<f)return 0;let n=0;for(let d=f,i=0;d<=t&&i<400;d=calAdd(d,1),i++)if(pdate(d).getDay()!==5&&!off[d])n++;return n};
const end=I.official||I.restT||'',t1=sd(I.start,I.winF?calAdd(I.winF,-1):''),t2=sd(I.janR,I.sprF?calAdd(I.sprF,-1):''),t3=sd(I.aprR,end),tot=t1+t2+t3;
const exd=['e1','e2','e3'].map(k=>A[k]&&A[k].f?sd(A[k].f,A[k].t||A[k].f):0),exAll=exd.reduce((a,b)=>a+b,0);
const wk=I.start&&end?Math.max(1,Math.round((pdate(end)-pdate(I.start))/6048e5)):0;
const mon={};dated.forEach(r=>{const k=r.from.slice(0,7);mon[k]=(mon[k]||0)+1});const mk=Object.keys(mon).sort(),mmax=Math.max(1,...Object.values(mon));
const wks={};dated.forEach(r=>{const d=pdate(r.from);d.setDate(d.getDate()-d.getDay());const k=ymd(d);(wks[k]=wks[k]||[]).push(r.st.name)});
const wl=Object.entries(wks).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0])).slice(0,5);
const cats=[...new Set(R2.map(r=>r.st.cat))].map(c=>{const L=R2.filter(r=>r.st.cat===c),d=L.filter(r=>r.st.status==='done').length,pa=L.filter(r=>r.st.status==='partial').length,ov=L.filter(r=>r.overdue).length;return {c,n:L.length,d,pa,ov,p:L.length?Math.round(d/L.length*100):0}});
const inEx=dated.filter(r=>!['exam','eval'].includes(r.st.type)&&r.st.cat!=='الرزنامة الوزارية'&&['e1','e2','e3'].some(k=>A[k]&&A[k].f&&r.from>=A[k].f&&r.from<=(A[k].t||A[k].f)));
const cfl=R.filter(r=>r.cf),ov=R2.filter(r=>r.overdue),prep=R2.filter(r=>r.prep),tmp=R2.filter(r=>!r.from);
const hol=[['aut','عطلة الخريف'],['win','العطلة الشتوية'],['spr','عطلة الربيع']].map(([k,n])=>A[k]&&A[k].f&&A[k].f>=T?{n,f:A[k].f,d:Math.round((pdate(A[k].f)-pdate(T))/864e5)}:null).filter(Boolean).sort((a,b)=>a.d-b.d)[0];
const nxt=dated.filter(r=>r.from>=T).sort((a,b)=>a.from.localeCompare(b.from))[0];
const done=R2.filter(r=>r.st.status==='done').length,pct=R2.length?Math.round(done/R2.length*100):0;
const empty=mk.length?[]:[];const insights=[];
if(cfl.length)insights.push(['bad',`${cfl.length} محطة تصادف الجمعة أو عطلة أو عيداً: ${cfl.slice(0,4).map(r=>r.st.name+' ('+r.cf.replace('يصادف: ','')+')').join('، ')}${cfl.length>4?' …':''}. غيّر موعدها بالخانة الاستثنائية أو فعّل الإزاحة التلقائية.`]);
if(inEx.length)insights.push(['warn',`${inEx.length} محطة غير امتحانية تقع داخل فترات الاختبارات الوزارية (مثل: ${inEx.slice(0,3).map(r=>r.st.name).join('، ')}) — يُستحسن نقلها حتى لا تزاحم الاختبارات.`]);
if(wl[0]&&wl[0][1].length>=5)insights.push(['warn',`أكثر الأسابيع ازدحاماً هو أسبوع ${fdA(wl[0][0])} بـ${wl[0][1].length} محطات؛ فكّر في توزيع بعضها.`]);
if(ov.length)insights.push(['bad',`${ov.length} محطة مضى موعدها دون تقرير إنجاز؛ وُثّق إنجازها أو أجّلها لتصحّ نسبة الإنجاز.`]);
if(prep.length)insights.push(['warn',`${prep.length} محطة تحتاج تحضيراً الآن: ${prep.slice(0,3).map(r=>r.st.name).join('، ')}.`]);
if(tmp.length)insights.push(['info',`${tmp.length} محطة بلا تاريخ تلقائي؛ أدخل لها موعداً أو ربطها بقاعدة.`]);
if(tot&&exAll/tot>.2)insights.push(['info',`الاختبارات تستهلك نحو ${Math.round(exAll/tot*100)}٪ من الأيام الدراسية؛ تبقى للدروس الفعلية ${tot-exAll} يوماً.`]);
if(!insights.length)insights.push(['good','لا ملاحظات حرجة: المواعيد منسجمة مع الرزنامة الوزارية.']);
const nar=`يمتد الموسم ${esc(I.start||'—')} إلى ${esc(end||'—')} (نحو ${wk} أسبوعاً) بحوالي <b>${tot}</b> يوماً دراسياً بعد استبعاد الجمعات والعطل والأعياد: الفصل الأول ${t1} يوماً، والثاني ${t2}، والثالث ${t3}. تضم الخطة <b>${R2.length}</b> محطة، أُنجز منها ${done} (${pct}٪)${hol?`. أقرب عطلة: ${esc(hol.n)} بعد ${hol.d} يوماً`:''}${nxt?`، وأقرب محطة قادمة «${esc(nxt.st.name)}» في ${esc(nxt.from)}`:''}.`;
const kp=[['أيام دراسية تقريبية',tot],['الفصل الأول (يوم)',t1],['الفصل الثاني (يوم)',t2],['الفصل الثالث (يوم)',t3],['أيام الاختبارات',exAll],['محطات/شهر (متوسط)',mk.length?(dated.length/mk.length).toFixed(1):'—']];
return `<div class="card" style="margin-bottom:14px"><h3>📖 القراءة العامة</h3><p style="margin:0;line-height:1.9">${nar}</p></div>
<div class="grid g4" style="margin-bottom:14px">${kp.map(([l,v])=>`<div class="card kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
<div class="card" style="margin-bottom:14px"><h3>🔎 ملاحظات وتوصيات</h3><div class="ins">${insights.map(([c,t])=>`<div class="${c}">${t}</div>`).join('')}</div></div>
<div class="grid g2" style="margin-bottom:14px"><div class="card"><h3>توزيع المحطات على الأشهر</h3><div class="hb">${mk.map(k=>`<div class="r"><span class="lb">${CAL_MONTHS[+k.slice(5)-1]} ${k.slice(0,4)}</span><span class="tr"><i style="width:${Math.round(mon[k]/mmax*100)}%"></i></span><span class="vl">${mon[k]}</span></div>`).join('')||'<div class="empty">لا مواعيد</div>'}</div></div>
<div class="card"><h3>أكثر الأسابيع ازدحاماً</h3><div class="tbl"><table><thead><tr><th>الأسبوع (يبدأ)</th><th>محطات</th><th>أبرزها</th></tr></thead><tbody>${wl.map(([k,L])=>`<tr><td class="num">${esc(k)}</td><td class="num">${L.length}</td><td>${esc(L.slice(0,3).join('، '))}${L.length>3?' …':''}</td></tr>`).join('')||'<tr><td colspan="3" class="empty">—</td></tr>'}</tbody></table></div></div></div>
<div class="card"><h3>الإنجاز حسب الفترة</h3><div class="tbl"><table><thead><tr><th>الفترة</th><th>المحطات</th><th>نُفّذت</th><th>جزئياً</th><th>متأخرة بلا تقرير</th><th>الإنجاز</th></tr></thead><tbody>${cats.map(c=>`<tr><td>${esc(c.c)}</td><td class="num">${c.n}</td><td class="num">${c.d}</td><td class="num">${c.pa}</td><td class="num">${c.ov}</td><td style="min-width:120px"><div class="bar"><i style="width:${c.p}%"></i></div> <small class="sub">${c.p}٪</small></td></tr>`).join('')}</tbody></table></div></div>`}
function vPlan(){return pgView()}

const VIEWS={home:vHome,tt:vTT,lists:vLists,extra:vExtra,users:vUsers,exams:vExams,qx:vQx,plan:vPlan,env:vEnv,dashboard:vDashboard,assign:vAssign,teachers:vTeachers,sections:vSections,search:vSearch,stats:vStats,checks:vChecks,reports:vReports,log:vLog,settings:vSettings};

/* ===== النسخ الاحتياطية على الخادم: حفظ واسترجاع ===== */
function bkCard(){if(!can('admin'))return '';
return `<div class="card" style="margin-top:14px"><h3>🛟 النسخ الاحتياطية والاسترجاع</h3><p class="sub">تُحفظ نسخة تلقائياً مع التعديلات كل 12 ساعة على الأكثر (آخر 30 نسخة). احفظ نسخة يدوية قبل أي تعديل كبير، وعند الاسترجاع تُحفظ نسخة من الوضع الحالي أولاً فلا يضيع شيء.</p>
${Store.mode==='local'?'<div class="empty">النسخ على الخادم غير متاحة في الوضع المحلي؛ استعمل «تصدير نسخة احتياطية» أعلاه.</div>':`<div class="toolbar"><button class="btn pri" data-act="bkNow">💾 حفظ نسخة الآن</button></div><div id="bkList"><div class="empty">جارٍ التحميل…</div></div>`}</div>`}
async function loadBk(){const el=document.getElementById('bkList');if(!el)return;try{const L=await Store.api('api_backupList');
el.innerHTML=L.length?`<div class="tbl" style="max-height:320px"><table><thead><tr><th>التاريخ</th><th>رقم الإصدار</th><th>بواسطة</th><th></th></tr></thead><tbody>${L.map(b=>`<tr><td>${esc(fdT(b.at))}</td><td class="num">${b.version}</td><td>${esc(b.by||'')}</td><td><button class="btn sm" data-act="bkRestore" data-id="${b.id}">↩ استرجاع</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">لا نسخ بعد؛ اضغط «حفظ نسخة الآن».</div>'}catch(e){el.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}}
Object.assign(EXT.act,{
async bkNow(){try{await Store.flush();await Store.api('api_backupNow');toast('✓ حُفظت نسخة احتياطية');loadBk()}catch(e){toast('تعذّر الحفظ: '+e.message,'bad')}},
async bkRestore(e){if(!await confirmDlg('استرجاع هذه النسخة؟ ستُستبدل بياناتك الحالية بها (وتُحفظ نسخة من الحالية قبل ذلك).','استرجاع'))return;
try{await Store.flush();await Store.api('api_backupRestore',+e.dataset.id);toast('✓ تم الاسترجاع — جارٍ إعادة التحميل');setTimeout(()=>location.reload(),900)}catch(x){toast('تعذّر الاسترجاع: '+x.message,'bad')}}});
/* ===== أيقونة التطبيق من شعار المؤسسة ===== */
function icSide(im){try{const c=document.createElement('canvas'),W=120,H=Math.max(1,Math.round(120*im.height/im.width));c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H).data;let L=0,R=0;const a=Math.round(W*.3);
for(let y=0;y<H;y++)for(let i=0;i<W;i++){const o=(y*W+i)*4,al=d[o+3],ink=al>40&&(255*3-(d[o]+d[o+1]+d[o+2]))>90?1:0;const sat=Math.max(d[o],d[o+1],d[o+2])-Math.min(d[o],d[o+1],d[o+2]);const v=ink&&sat>40?2:ink?.5:0;if(i<a)L+=v;else if(i>=W-a)R+=v}return R>=L?1:-1}catch(e){return 1}}
function applyIcon(){try{const L=DB.meta.logo||'',nm=(DB.meta.school||'م').trim(),key=L||('L:'+nm);if(applyIcon.last===key)return;applyIcon.last=key;
const mk=(src,n)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
if(src){x.fillStyle='#fff';x.fillRect(0,0,n,n);const sq=src.width/src.height,pad=Math.round(n*.06);if(sq>1.5){const cw=Math.round(src.height*.87),sd=icSide(src),sx=sd>0?src.width-cw:0,k=(n-2*pad)/src.height,dw=cw*k;x.drawImage(src,sx,0,cw,src.height,(n-dw)/2,pad,dw,n-2*pad)}else{const sz=Math.min(src.width,src.height);x.drawImage(src,(src.width-sz)/2,(src.height-sz)/2,sz,sz,0,0,n,n)}}
else{x.fillStyle='#1f62b5';x.fillRect(0,0,n,n);x.fillStyle='#fff';x.font='bold '+Math.round(n*.58)+'px Tajawal,Tahoma,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(nm.charAt(0),n/2,n/2+n*.04)}
return c.toDataURL('image/png')};
const set=(rel,href,extra)=>{let l=document.head.querySelector('link[rel="'+rel+'"]'+(extra?'[sizes="'+extra+'"]':''));if(!l){l=document.createElement('link');l.rel=rel;if(extra)l.sizes=extra;document.head.appendChild(l)}l.href=href;if(rel==='icon')l.type='image/png'};
const go=src=>{const a=mk(src,64),b=mk(src,192),c=mk(src,512);set('icon',a);set('apple-touch-icon',b);
try{const base=location.href.split('#')[0],mf={name:DB.meta.school||'منصة الإسنادات',short_name:(DB.meta.school||'الإسنادات').slice(0,14),start_url:base,scope:base,display:'standalone',dir:'rtl',lang:'ar',background_color:'#0b1424',theme_color:'#1d5fb4',icons:[{src:b,sizes:'192x192',type:'image/png'},{src:c,sizes:'512x512',type:'image/png'}]};
set('manifest',URL.createObjectURL(new Blob([JSON.stringify(mf)],{type:'application/manifest+json'})))}catch(e){}};
if(L){const im=new Image();im.onload=()=>go(im);im.onerror=()=>go(null);im.src=L}else go(null)}catch(e){}}

/* ===== الصفحة الرئيسية: بطاقات مجمّعة بدل الشريط الجانبي ===== */
const HOME_SUB={dashboard:'ملخص الوضع والتنبيهات',assign:'إسناد المواد للأقسام',teachers:'ملفات الأساتذة وأنصبتهم',lists:'قوائم جاهزة للطباعة',extra:'الحصص الإضافية والحصيلة',sections:'الأقسام ومسؤولوها',exams:'جداول الامتحانات والمراقبة',qx:'برنامج امتحان القرآن',plan:'محطات الموسم والرزنامة',tt:'الجدول الأسبوعي',env:'أظرفة الامتحانات',search:'بحث متعدد المعايير',stats:'قراءات وإحصائيات',checks:'فحص الجودة والتعارضات',reports:'وثائق جاهزة وتصدير',log:'سجل التعديلات',users:'الحسابات والأدوار',settings:'المؤسسة والنسخ الاحتياطي'};
const IC3G={"dashboard": "<rect x=\"19\" y=\"32\" width=\"7\" height=\"12\" rx=\"2\"/><rect x=\"29\" y=\"23\" width=\"7\" height=\"21\" rx=\"2\"/><rect x=\"39\" y=\"16\" width=\"7\" height=\"28\" rx=\"2\"/>", "dash": "<rect x=\"19\" y=\"32\" width=\"7\" height=\"12\" rx=\"2\"/><rect x=\"29\" y=\"23\" width=\"7\" height=\"21\" rx=\"2\"/><rect x=\"39\" y=\"16\" width=\"7\" height=\"28\" rx=\"2\"/>", "assign": "<path d=\"M22 17h20a3 3 0 013 3v24a3 3 0 01-3 3H22a3 3 0 01-3-3V20a3 3 0 013-3z\"/><path class=\"k\" d=\"M24 30l5 5 10-11\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "teachers": "<circle cx=\"32\" cy=\"23\" r=\"8\"/><path d=\"M17 46c0-9 7-14 15-14s15 5 15 14z\"/>", "lists": "<rect x=\"18\" y=\"19\" width=\"5\" height=\"5\" rx=\"1.5\"/><rect x=\"27\" y=\"20\" width=\"19\" height=\"3.5\" rx=\"1.7\"/><rect x=\"18\" y=\"30\" width=\"5\" height=\"5\" rx=\"1.5\"/><rect x=\"27\" y=\"31\" width=\"19\" height=\"3.5\" rx=\"1.7\"/><rect x=\"18\" y=\"41\" width=\"5\" height=\"5\" rx=\"1.5\"/><rect x=\"27\" y=\"42\" width=\"19\" height=\"3.5\" rx=\"1.7\"/>", "extra": "<circle cx=\"32\" cy=\"32\" r=\"14\"/><path class=\"k\" d=\"M32 24v9l6 4\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "sections": "<rect x=\"18\" y=\"18\" width=\"12\" height=\"12\" rx=\"3\"/><rect x=\"34\" y=\"18\" width=\"12\" height=\"12\" rx=\"3\"/><rect x=\"18\" y=\"34\" width=\"12\" height=\"12\" rx=\"3\"/><rect x=\"34\" y=\"34\" width=\"12\" height=\"12\" rx=\"3\"/>", "exams": "<path d=\"M22 15h14l9 9v21a3 3 0 01-3 3H22a3 3 0 01-3-3V18a3 3 0 013-3z\"/><path class=\"k\" d=\"M25 30h15M25 37h15\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>", "qx": "<path d=\"M32 22c-4-3-9-4-14-3v24c5-1 10 0 14 3 4-3 9-4 14-3V19c-5-1-10 0-14 3z\"/><path class=\"k\" d=\"M32 23v22\" stroke-width=\"2.5\"/>", "plan": "<rect x=\"17\" y=\"20\" width=\"30\" height=\"27\" rx=\"5\"/><rect class=\"k\" x=\"17\" y=\"20\" width=\"30\" height=\"8\" rx=\"4\" opacity=\".55\"/><rect x=\"23\" y=\"14\" width=\"4\" height=\"10\" rx=\"2\"/><rect x=\"37\" y=\"14\" width=\"4\" height=\"10\" rx=\"2\"/><rect class=\"k\" x=\"23\" y=\"33\" width=\"6\" height=\"5\" rx=\"1.5\"/><rect class=\"k\" x=\"33\" y=\"33\" width=\"6\" height=\"5\" rx=\"1.5\"/>", "tt": "<rect x=\"17\" y=\"18\" width=\"30\" height=\"28\" rx=\"4\"/><path class=\"k\" d=\"M17 27h30M27 27v19M37 27v19\" fill=\"none\" stroke-width=\"2.6\"/>", "env": "<rect x=\"16\" y=\"21\" width=\"32\" height=\"23\" rx=\"4\"/><path class=\"k\" d=\"M17 24l15 11 15-11\" fill=\"none\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "search": "<circle cx=\"29\" cy=\"29\" r=\"10\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\"/><path d=\"M37 37l9 9\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\"/>", "stats": "<path d=\"M32 18a14 14 0 1014 14H32z\"/><path d=\"M35 15a14 14 0 0114 14H35z\" opacity=\".75\"/>", "checks": "<circle cx=\"32\" cy=\"32\" r=\"15\"/><path class=\"k\" d=\"M25 32l5 5 10-11\" fill=\"none\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "reports": "<path d=\"M23 15h14l8 8v22a3 3 0 01-3 3H23a3 3 0 01-3-3V18a3 3 0 013-3z\"/><path class=\"k\" d=\"M26 36h14M26 42h9\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path class=\"k\" d=\"M26 29h6\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>", "log": "<circle cx=\"32\" cy=\"32\" r=\"15\"/><path class=\"k\" d=\"M32 23v10l-6 5\" fill=\"none\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "users": "<circle cx=\"25\" cy=\"25\" r=\"6\"/><circle cx=\"40\" cy=\"27\" r=\"5\"/><path d=\"M14 46c0-8 5-12 11-12s11 4 11 12zM34 46c0-5 2-8 6-9 5 0 9 3 9 9z\"/>", "settings": "<circle cx=\"32\" cy=\"32\" r=\"8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\"/><path d=\"M32 14v6M32 44v6M14 32h6M44 32h6M19 19l4 4M41 41l4 4M45 19l-4 4M23 41l-4 4\" stroke=\"#fff\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>", "st": "<rect x=\"19\" y=\"16\" width=\"26\" height=\"32\" rx=\"4\"/><path class=\"k\" d=\"M25 25h14M25 32h14M25 39h9\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>", "an": "<path d=\"M32 15l6 11 12 2-9 9 2 12-11-6-11 6 2-12-9-9 12-2z\" transform=\"translate(0 1) scale(.95) translate(1.6 1.6)\"/>", "in": "<rect x=\"17\" y=\"20\" width=\"30\" height=\"27\" rx=\"5\"/><rect x=\"23\" y=\"14\" width=\"4\" height=\"10\" rx=\"2\"/><rect x=\"37\" y=\"14\" width=\"4\" height=\"10\" rx=\"2\"/><path class=\"k\" d=\"M23 33h18M23 40h10\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>", "add": "<path d=\"M32 18v28M18 32h28\" stroke=\"#fff\" stroke-width=\"7\" stroke-linecap=\"round\"/>", "_": "<circle cx=\"32\" cy=\"32\" r=\"12\"/>"};
let IC3N=0;function ic3(k){const n=++IC3N;return `<svg class="i3" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="ig${n}" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" style="stop-color:hsl(var(--h,210) 100% 68%)"/><stop offset=".55" style="stop-color:hsl(var(--h,210) 95% 55%)"/><stop offset="1" style="stop-color:hsl(calc(var(--h,210) + 28) 90% 46%)"/></linearGradient><linearGradient id="gl${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" style="stop-color:hsl(var(--h,210) 100% 88%)"/></linearGradient><linearGradient id="ih${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect class="i3d" x="7" y="11" width="50" height="50" rx="16"/><rect x="7" y="6" width="50" height="50" rx="16" fill="url(#ig${n})"/><path d="M12 24c0-9 6-14 15-14h10c9 0 15 5 15 14-9 5-31 5-40 0z" fill="url(#ih${n})" opacity=".6"/><rect x="8" y="7" width="48" height="48" rx="15" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/><g class="i3f" transform="translate(0 -3)"><g class="i3s" style="fill:url(#gl${n})">${IC3G[k]||IC3G._}</g></g><path class="i3sp a" d="M54 8l1.8 4.2L60 14l-4.2 1.8L54 20l-1.8-4.2L48 14l4.2-1.8z"/><path class="i3sp b" d="M9 38l1.3 3 3 1.3-3 1.3L9 46.6l-1.3-3L4.7 42.3l3-1.3z"/></svg>`}
function vHome(){const L=mList(),groups=[];
L.forEach(([k,n,i])=>{const g=NAV_GRP[k]||'أخرى';let G=groups.find(x=>x.g===g);if(!G)groups.push(G={g,items:[]});G.items.push([k,n,i])});
return `<div class="home">${DB.meta.logo&&logoWide()?`<div class="hbanner"><img src="${DB.meta.logo}" alt="${esc(DB.meta.school||'')}"></div>`:''}${groups.map(G=>`<section class="hsec"><h3>${esc(G.g)}</h3><div class="hgrid">${G.items.map(([k,n,i])=>`<a class="htile" href="#/${k}"><span class="ic">${ic3(k)}</span><b>${esc(n)}</b><small>${esc(HOME_SUB[k]||'')}</small>${k==='checks'?'<span class="bdg" id="chkBadge" style="display:none"></span>':''}</a>`).join('')}</div></section>`).join('')}</div>`}
const render40=render;
render=function(){render40();try{const top=document.querySelector('.top');if(!top)return;
let b=document.getElementById('topBrand');if(!b){b=document.createElement('a');b.id='topBrand';b.href='#/home';b.className='tbrand';top.insertBefore(b,top.firstChild)}
b.className='tbrand'+(logoWide()?' wide':'');b.innerHTML=logoWide()?`<img class="twl" src="${DB.meta.logo}" alt="${esc(DB.meta.school||'')}"><small>${esc(DB.meta.year||'')}</small>`:`<span class="tlogo">${DB.meta.logo?`<img src="${DB.meta.logo}" alt="">`:esc((DB.meta.school||'م').trim().charAt(0))}</span><span><b>${esc(DB.meta.school||'المنصة')}</b><small>${esc(DB.meta.year||'')}</small></span>`;
let h=document.getElementById('topHome');if(!h){h=document.createElement('a');h.id='topHome';h.href='#/home';h.className='btn';h.textContent='🏠 الرئيسية';top.insertBefore(h,b.nextSibling)}
h.style.display=UI.route==='home'?'none':'';applyIcon()}catch(e){}};
const BUILD='2026-12-14 · ي';
const NAV_CORE=['dashboard','assign','teachers','lists','exams','qx','plan','tt','search'];
function navSimple(){try{return localStorage.getItem('dir_full')!=='1'}catch(e){return true}}
const navOrd=()=>{try{const o=JSON.parse(localStorage.getItem('dir_navord')||'[]');return Array.isArray(o)?o:[]}catch(e){return []}};
const navOrdSet=o=>{try{o?localStorage.setItem('dir_navord',JSON.stringify(o)):localStorage.removeItem('dir_navord')}catch(e){}};
const navSorted=()=>{const o=navOrd(),ix=k=>{const i=o.indexOf(k);return i<0?1e3+NAV.findIndex(x=>x[0]===k):i};return NAV.slice().sort((a,b)=>ix(a[0])-ix(b[0]))};
function renderNav(){const ned=!!UI.navEd,simple=ned?false:navSimple(),more=!!UI.more;const list=navSorted().filter(([k])=>!((k==='settings'&&!can('admin'))||(k==='users'&&(!can('admin')||Store.mode==='local'))));
const show=([k])=>!simple||NAV_CORE.includes(k)||more||k===UI.route;
const a=([k,n,i])=>ned?`<a href="javascript:void 0" draggable="true" data-nk="${k}" style="cursor:grab"><span class="ic">⠿</span>${n}<span style="margin-inline-start:auto;white-space:nowrap"><button class="btn sm" data-act="navMv" data-id="${k}" data-d="-1">↑</button><button class="btn sm" data-act="navMv" data-id="${k}" data-d="1">↓</button></span></a>`:`${k==='log'?'<hr>':''}<a href="#/${k}" class="${UI.route===k?'on':''}"><span class="ic">${i}</span>${n}${k==='checks'?'<span class="badge" id="chkBadge" style="display:none"></span>':''}</a>`;
let h=list.filter(show).map(a).join('');
if(simple)h+=`<a href="javascript:void 0" data-act="navMore"><span class="ic">${more?'▴':'▾'}</span>${more?'إخفاء':'المزيد'}</a>`;
h+=`<a href="javascript:void 0" data-act="navMode" style="font-size:12px;opacity:.7"><span class="ic">${simple?'☰':'◧'}</span>${simple?'عرض كل الصفحات':'العرض المبسّط'}</a>`;
h+=`<a href="javascript:void 0" data-act="navEd" style="font-size:12px;opacity:.85"><span class="ic">${ned?'✔':'⇅'}</span>${ned?'إنهاء الترتيب':'ترتيب التبويبات'}</a>`;
if(ned)h+=`<a href="javascript:void 0" data-act="navReset" style="font-size:12px;opacity:.7"><span class="ic">↺</span>الترتيب الافتراضي</a>`;
h+=`<div style="font-size:11px;opacity:.55;padding:10px 14px">الإصدار: ${BUILD}</div>`;
$('#nav').innerHTML=h;
if(ned)$('#nav').querySelectorAll('[data-nk]').forEach(el=>{el.ondragstart=e=>{e.dataTransfer.setData('text/plain',el.dataset.nk)};el.ondragover=e=>e.preventDefault();
el.ondrop=e=>{e.preventDefault();const f=e.dataTransfer.getData('text/plain'),t=el.dataset.nk;if(!f||f===t)return;const o=navSorted().map(x=>x[0]);o.splice(o.indexOf(f),1);o.splice(o.indexOf(t),0,f);navOrdSet(o);renderNav()}})}
function render(){
const r=(location.hash.replace('#/','')||'home').split('?')[0];UI.route=VIEWS[r]?r:'home';if((UI.route==='settings'&&!can('admin'))||(UI.route==='users'&&!can('admin'))){location.hash='#/dashboard';return}
renderNav();$('#view').innerHTML=VIEWS[UI.route]();applyPerms($('#view'));renderMe();updateBadges();
$('#brandName').textContent=DB.meta.school;$('#brandYear').textContent='السنة الدراسية '+DB.meta.year;
const lg=$('#logo');lg.innerHTML=DB.meta.logo?`<img src="${DB.meta.logo}" alt="">`:esc((DB.meta.school||'م').trim().charAt(0));document.title=DB.meta.school+' — منصة الإسنادات';
if(DR.cur&&$('#drawer').classList.contains('open')){const c=DR.cur;const sc=$('#drawer').scrollTop;if(c.type==='teacher'&&c.id&&C.st.has(c.id))teacherDrawer(c.id);else if(c.type==='section'&&C.S.has(c.id))sectionDrawer(c.id);else if(c.type==='subject')subjectDrawer(c.id);$('#drawer').scrollTop=sc}
}
window.addEventListener('hashchange',()=>{closePicker();closeDrawer();render()});
const nextLetter=n=>['أ','ب','ج','د','هـ','و','ز','ح'][n]||String(n+1);
function parseH(s){s=String(s).trim().replace(',','.').replace('٫','.');if(s.includes('/')){const[a,b]=s.split('/').map(Number);return b?a/b:NaN}return s===''?NaN:Number(s)}
const curLevel=()=>C.Lm.get(UI.level);
const ACT={
goto(e){location.hash='#/'+e.dataset.id},
goAssign(e){UI.level=e.dataset.id;closeDrawer();if(location.hash!=='#/assign')location.hash='#/assign';else render()},
goTeachers(){location.hash='#/teachers'},
openTeacher(e){teacherDrawer(e.dataset.id)},openSection(e){sectionDrawer(e.dataset.id)},openSubject(e){subjectDrawer(e.dataset.id)},
closeDrawer,undo,theme(){const d=document.documentElement;const dark=(d.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark';d.dataset.theme=dark?'light':'dark';lsSet('dir_theme',d.dataset.theme)},
pickLevel(e){UI.level=e.dataset.id;render()},
async addLevel(){const n=await promptDlg('مستوى جديد','اسم المستوى أو القسم');if(!n)return;const id=uid('L');mutate('إضافة مستوى',n,()=>{DB.levels.push({id,name:n,cycle:/ثانوي/.test(n)?'ثانوي':/متوسط/.test(n)?'متوسط':'أخرى',order:DB.levels.length,sections:[],subjects:[]});UI.level=id});location.hash='#/assign'},
async renameLevel(){const l=curLevel();const n=await promptDlg('إعادة تسمية المستوى','الاسم الجديد',l.name);if(n)mutate('تعديل مستوى',`${l.name} ← ${n}`,()=>{l.name=n})},
async delLevel(){const l=curLevel();if(await confirmDlg(`حذف «${l.name}» بكل أقسامه ومواده وإسناداته؟`,'حذف'))mutate('حذف مستوى',l.name,()=>{DB.levels=DB.levels.filter(x=>x!==l);DB.attachments=DB.attachments.filter(a=>!l.sections.some(s=>s.id===a.entityId));UI.level=null})},
async addSection(){const l=curLevel();const n=await promptDlg('قسم جديد','اسم القسم (أ، ب، ج…)',nextLetter(l.sections.length));if(!n)return;if(l.sections.some(s=>norm(s.name)===norm(n)))return toast('اسم القسم موجود','bad');
mutate('إضافة قسم',`${l.name} / ${n}`,()=>{const s={id:uid('S'),name:n,students:0,headId:null};l.sections.push(s);l.subjects.forEach(sb=>sb.teachers[s.id]=null)})},
async renameSection(e){const {l,s}=C.S.get(e.dataset.id);const n=await promptDlg('اسم القسم','الاسم الجديد',s.name);if(n)mutate('تعديل قسم',`${l.name}: ${s.name} ← ${n}`,()=>{s.name=n})},
async delSection(e){const {l,s}=C.S.get(e.dataset.id);if(await confirmDlg(`حذف القسم ${s.name} من ${l.name}؟`,'حذف'))mutate('حذف قسم',secLabel(l,s),()=>{l.sections=l.sections.filter(x=>x!==s);l.subjects.forEach(sb=>delete sb.teachers[s.id]);DB.attachments=DB.attachments.filter(a=>a.entityId!==s.id)})},
addSubject(){const l=curLevel();mutate('إضافة مادة',l.name,()=>{const sb={id:uid('M'),ministry:'',name:'مادة جديدة',coef:1,hours:1,teachers:{}};l.sections.forEach(s=>sb.teachers[s.id]=null);l.subjects.push(sb)});setTimeout(()=>{const i=$$('[data-chg=subName]').pop();i&&(i.focus(),i.select())},50)},
async delSub(e){const l=curLevel();const sb=l.subjects.find(x=>x.id===e.dataset.id);if(await confirmDlg(`حذف المادة «${sb.name}» وإسناداتها؟`,'حذف'))mutate('حذف مادة',`${l.name} / ${sb.name}`,()=>{l.subjects=l.subjects.filter(x=>x!==sb)})},
moveSub(e){const l=curLevel();const i=l.subjects.findIndex(x=>x.id===e.dataset.id),j=i+ +e.dataset.d;if(j<0||j>=l.subjects.length)return;mutate(null,'',()=>{[l.subjects[i],l.subjects[j]]=[l.subjects[j],l.subjects[i]]},{})},
pickCell(e){openPicker(e,'cell',e.dataset.sub,e.dataset.id)},
pickHead(e){openPicker(e,'head',null,e.dataset.id)},
newTeacher(){teacherDrawer(null,true)},
newTeacherFromPicker(){closePicker();teacherDrawer(null,true)},
saveTeacher(e){const id=e.dataset.id||null;const v=readTeacherForm(id);if(!v)return toast('صحّح الحقول المحدّدة','bad');
if(!id){const nid='T'+Date.now().toString(36);mutate('إضافة أستاذ',v.name,()=>{DB.teachers.push({id:nid,...v})});teacherDrawer(nid);toast('تمت إضافة الأستاذ')}
else{const t=C.T.get(id);mutate('تعديل أستاذ',v.name,()=>Object.assign(t,v));toast('تم الحفظ')}},
async delTeacher(e){const x=C.st.get(e.dataset.id);if(await confirmDlg(`حذف ${x.t.name}؟ ${x.rows.length?`سيصبح ${x.rows.length} إسناد(ات) شاغراً.`:''}`,'حذف')){closeDrawer();mutate('حذف أستاذ',x.t.name,()=>{DB.teachers=DB.teachers.filter(t=>t!==x.t);DB.levels.forEach(l=>{l.sections.forEach(s=>{if(s.headId===x.t.id)s.headId=null});l.subjects.forEach(sb=>{for(const k in sb.teachers)if(sb.teachers[k]===x.t.id)sb.teachers[k]=null})});DB.attachments=DB.attachments.filter(a=>a.entityId!==x.t.id)})}},
async upload(e){const f=$('#attFile').files[0];if(!f)return toast('اختر ملفاً أولاً','warn');const cat=$('#attCat').value;const lim=Store.mode==='local'?600*1024:8*1024*1024;if(f.size>lim)return toast(`الملف كبير (الحد ${Math.round(lim/1024)} كب)`,'bad');
setSync('busy','جارٍ رفع الملف…');const rd=new FileReader();rd.onload=async()=>{try{const a={id:uid('A'),entity:e.dataset.e,entityId:e.dataset.id,name:f.name,cat,size:f.size,date:now()};
if(Store.mode==='local')a.data=rd.result;else{const b64=rd.result.split(',')[1];const meta={name:f.name,mime:f.type||'application/octet-stream',entity:a.entity,entityId:a.entityId};const r=Store.mode==='gas'?await Store.gcall('api_uploadFile',meta,b64):await Store.rcall('upload',{meta,b64});a.url=r.url;a.fileId=r.id}
mutate('رفع مرفق',`${f.name} (${cat})`,()=>DB.attachments.push(a));toast('تم رفع الملف')}catch(err){setSync('err','فشل الرفع');toast('فشل الرفع: '+err.message,'bad')}};rd.readAsDataURL(f)},
async delAtt(e){const a=DB.attachments.find(x=>x.id===e.dataset.id);if(!await confirmDlg(`حذف المرفق «${a.name}»؟`,'حذف'))return;try{if(a.fileId){Store.mode==='gas'?await Store.gcall('api_deleteFile',a.fileId):await Store.rcall('deleteFile',{id:a.fileId})}}catch(err){toast('تعذّر حذف الملف من Drive: '+err.message,'warn')}mutate('حذف مرفق',a.name,()=>{DB.attachments=DB.attachments.filter(x=>x!==a)})},
fullSearch(){UI.sq.q=$('#gq').value;$('#gres').classList.remove('open');location.hash='#/search';render()},
resetSearch(){UI.sq={q:'',type:'',level:'',subject:'',min:'',max:'',head:''};render()},
statTab(e){UI.statTab=e.dataset.id;render()},chkCat(e){UI.chk=e.dataset.id;render()},
exportTeachers(e){exportRows(teacherRowsX([...C.st.values()]),'الأساتذة',e.dataset.f)},
exportSections(e){const r=[['المستوى','القسم','التلاميذ','المسؤول','عدد الأساتذة','الحجم الساعي']];DB.levels.forEach(l=>l.sections.forEach(s=>{const n=new Set();l.subjects.forEach(b=>{const t=b.teachers[s.id];if(t&&t!=='NA'&&C.T.has(t))n.add(t)});r.push([l.name,s.name,s.students||0,s.headId?tName(s.headId):'',n.size,fmtH(levelStats(l).hours)])}));exportRows(r,'الأقسام',e.dataset.f)},
exportAssign(e){exportRows(assignRows(),'الإسنادات',e.dataset.f)},
exportVac(e){exportRows([['المستوى','القسم','المادة','الحجم الساعي'],...vacancies().map(v=>[v.l.name,v.s.name,v.sub.name,fmtH(v.sub.hours)])],'الشواغر',e.dataset.f)},
exportSearch(e){const d=searchFilter();exportRows([['النوع','العنوان','تفاصيل'],...d.map(x=>[TY[x.type][0],x.title,x.sub])],'نتائج_البحث',e.dataset.f)},
exportStat(e){const m={levels:()=>[['المستوى','الأقسام','التلاميذ','المتوسط','المواد','الحجم الساعي','الأساتذة','ساعات مسندة'],...DB.levels.map(l=>{const s=levelStats(l);return [l.name,s.sections,s.students,s.avg,s.subjects,s.hours,s.teachers,s.assigned]})],
subjects:()=>{const o=new Map();C.A.forEach(a=>{const k=a.sub.name;if(!o.has(k))o.set(k,{t:new Set(),h:0});o.get(k).t.add(a.t.id);o.get(k).h+=a.h});return [['المادة','الأساتذة','الساعات'],...[...o].map(([k,v])=>[k,v.t.size,r2(v.h)])]},
matrix:()=>{const lv=DB.levels.filter(l=>l.subjects.length);return [['الأستاذ',...lv.map(l=>l.name),'المجموع'],...[...C.st.values()].filter(x=>x.rows.length).map(x=>[x.t.name,...lv.map(l=>r2(x.rows.filter(a=>a.l===l).reduce((s,a)=>s+a.h,0))),x.hours])]},
load:()=>teacherRowsX([...C.st.values()].filter(x=>x.rows.length)),read:()=>[['القراءة'],...insights().map(i=>[i.x])]};exportRows(m[UI.statTab](),'إحصائيات_'+UI.statTab,e.dataset.f)},
printAll,printTeachers,printHeads,
printTeacher(e){printTeacherCard(e.dataset.id||$('#rpT')?.value)},printNotice(e){printNotice(e.dataset.id||$('#rpT')?.value)},printSection(e){printSectionCard(e.dataset.id||$('#rpS')?.value)},
saveSettings(){const g=k=>$('#s_'+k).value.trim();const q=+g('quota'),mx=+g('max'),ex=+g('exp');if(!g('school'))return toast('اسم المؤسسة مطلوب','bad');if(!(q>=1&&q<=40))return toast('النصاب بين 1 و40','bad');
mutate('تعديل الإعدادات','',()=>Object.assign(DB.meta,{school:g('school'),year:g('year'),director:g('director'),phone:g('phone'),quota:q,maxStudents:mx||40,expectedHours:ex}));toast('تم حفظ الإعدادات')},
backup(){download(`نسخة_احتياطية_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(DB),'application/json')},
async resetAll(){if(await confirmDlg('استرجاع البيانات الأصلية من ملف Excel؟ ستُفقد كل التعديلات الحالية.','استرجاع')){snap();DB=makeSeed();logEv('إعادة تهيئة','استرجاع البيانات الأصلية');compute();Store.touch();render()}},
saveConn(){const u=$('#c_url').value.trim();if(u&&!/^https:\/\/script\.google\.com\/.+\/exec$/.test(u))return toast('الرابط غير صالح (يجب أن ينتهي بـ /exec)','bad');lsSet('dir_url',u);location.reload()}
};
const CHG={
students(e){const {l,s}=C.S.get(e.dataset.id);const v=Math.round(+e.value);if(!(v>=0&&v<=80)){e.value=s.students;return toast('عدد غير صالح (0–80)','bad')}if(v>(+DB.meta.maxStudents||99))toast(`تنبيه: يتجاوز الحد ${DB.meta.maxStudents}`,'warn');mutate('عدد التلاميذ',`${secLabel(l,s)}: ${s.students||0} ← ${v}`,()=>{s.students=v})},
subMin(e){const sb=curLevel().subjects.find(x=>x.id===e.dataset.id);mutate('تعديل مادة',`مادة الوزارة: ${e.value}`,()=>{sb.ministry=e.value.trim()},{rerender:false})},
subName(e){const sb=curLevel().subjects.find(x=>x.id===e.dataset.id);const v=e.value.trim();if(!v){e.value=sb.name;return toast('اسم المادة مطلوب','bad')}mutate('تعديل مادة',`${sb.name} ← ${v}`,()=>{sb.name=v},{rerender:false})},
subCoef(e){const sb=curLevel().subjects.find(x=>x.id===e.dataset.id);const v=e.value===''?null:+e.value;if(v!==null&&!(v>=0&&v<=10)){e.value=sb.coef??'';return toast('المعامل بين 0 و10','bad')}mutate('تعديل معامل',`${sb.name}: ${v}`,()=>{sb.coef=v})},
subHours(e){const sb=curLevel().subjects.find(x=>x.id===e.dataset.id);const v=parseH(e.value);if(!(v>=0&&v<=12)){e.value=fmtH(sb.hours);return toast('الحجم الساعي بين 0 و12 (يمكن كتابة 2/3)','bad')}mutate('تعديل حجم ساعي',`${sb.name}: ${fmtH(sb.hours)} ← ${fmtH(v)}`,()=>{sb.hours=Math.round(v*1000)/1000})},
tf(e){UI.tf[e.dataset.k]=e.value;render()},
sq(e){UI.sq[e.dataset.k]=e.type==='checkbox'?e.checked:e.value;render()}
};
EXT.act.navMore=function(){UI.more=!UI.more;renderNav()};EXT.act.navMode=function(){try{localStorage.setItem('dir_full',navSimple()?'1':'0')}catch(e){}UI.more=false;renderNav()};Object.assign(ACT,EXT.act);Object.assign(CHG,EXT.chg);
document.addEventListener('click',e=>{
const g=e.target.closest('[data-gi]');if(g){const d=GS.items[+g.dataset.gi];$('#gres').classList.remove('open');openDoc(d);return}
const pk=e.target.closest('[data-pk]');if(pk){pickTeacher(pk.dataset.pk);return}
if(!e.target.closest('#picker')&&!e.target.closest('[data-act=pickCell],[data-act=pickHead]'))closePicker();
if(!e.target.closest('.gsearch'))$('#gres').classList.remove('open');
if(e.target.id==='veil'){closeDrawer();return}
const a=e.target.closest('[data-act]');if(a&&ACT[a.dataset.act]){e.preventDefault();if(!permit(actLevel(a.dataset.act)))return;ACT[a.dataset.act](a)}
});
document.addEventListener('change',e=>{const c=e.target.closest('[data-chg]');if(c&&CHG[c.dataset.chg]){if(!can(chgLevel(c.dataset.chg))){toast('ليست لديك صلاحية للتعديل','warn');render();return}CHG[c.dataset.chg](c)}
if((e.target.id==='restoreF'||e.target.id==='s_logo')&&!can('admin'))return;
if(e.target.id==='restoreF'){const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const o=JSON.parse(rd.result);if(!o.teachers||!o.levels)throw 0;if(await confirmDlg('استرجاع هذه النسخة؟ ستُستبدل البيانات الحالية.','استرجاع')){snap();DB=normalizeDB(o);logEv('استرجاع','من ملف '+f.name);compute();Store.touch();render()}}catch(x){toast('ملف غير صالح','bad')}};rd.readAsText(f)}
if(e.target.id==='s_logo'){const f=e.target.files[0];if(!f)return;const im=new Image();const rd=new FileReader();rd.onload=()=>{im.onload=()=>{const W0=im.naturalWidth||im.width,H0=im.naturalHeight||im.height,k=Math.min(1,900/W0,420/H0),w=Math.max(1,Math.round(W0*k)),h=Math.max(1,Math.round(H0*k));const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);mutate('تعديل الشعار','',()=>{DB.meta.logo=c.toDataURL('image/png');DB.meta.logoW=w;DB.meta.logoH=h});toast('✓ أُدرج الشعار كاملًا بنسبته الأصلية')};im.src=rd.result};rd.readAsDataURL(f)}});
document.addEventListener('input',e=>{
if(e.target.id==='tfq'){UI.tf.q=e.target.value;$('#tfTable').innerHTML=teacherTable(teacherRows())}
if(e.target.id==='sqq'){UI.sq.q=e.target.value;$('#sRes').innerHTML=searchResults()}
if(e.target.id==='gq')gsearchRender();
if(e.target.id==='pq')renderPicker()});
document.addEventListener('keydown',e=>{
const k=e.key;
if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='k'){e.preventDefault();$('#gq').focus();$('#gq').select();return}
if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();undo();return}
if(k==='Escape'){closePicker();$('#gres').classList.remove('open');closeModal();if($('#drawer').classList.contains('open'))closeDrawer();return}
if($('#picker').classList.contains('open')&&document.activeElement.id==='pq'){const its=$$('#plist .it');if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();PK.sel=Math.max(0,Math.min(its.length-1,PK.sel+(k==='ArrowDown'?1:-1)));its.forEach((x,i)=>x.classList.toggle('sel',i===PK.sel));its[PK.sel]?.scrollIntoView({block:'nearest'})}
if(k==='Enter'){e.preventDefault();const t=its[PK.sel>=0?PK.sel:(its.length>2?2:0)];if(t)pickTeacher(t.dataset.pk)}}
if(document.activeElement.id==='gq'&&$('#gres').classList.contains('open')){const its=$$('#gres [data-gi]');if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();GS.sel=Math.max(0,Math.min(its.length-1,GS.sel+(k==='ArrowDown'?1:-1)));its.forEach((x,i)=>x.classList.toggle('sel',i===GS.sel))}
if(k==='Enter'){e.preventDefault();const t=its[GS.sel>=0?GS.sel:0];if(t){$('#gres').classList.remove('open');openDoc(GS.items[+t.dataset.gi])}}}
});
function normalizeDB(o){o.meta={...DEFAULT_META,...(o.meta||{})};['teachers','levels','attachments','log'].forEach(k=>{if(!Array.isArray(o[k]))o[k]=[]});delete o.__ver;
{if(!Array.isArray(o.meta.statuses))o.meta.statuses=defStatuses();const xd=extraDefaults();o.extra=o.extra||xd;if(!Array.isArray(o.extra.types)||!o.extra.types.length)o.extra.types=xd.types;o.extra.items=o.extra.items||[];o.extra.colors=o.extra.colors||{};
const dx=exDefaults();o.plan=plFmig(o.plan||PL_DEF());{const d=PL_DEF(),p=o.plan;p.trims=p.trims&&p.trims.length?p.trims:d.trims;p.tt=p.tt||{classes:{},map:{},imported:''};p.events=p.events||[];p.cells=p.cells||{};}o.qx=o.qx||QX_DEF();o.qx.cfg={...QX_DEF().cfg,...(o.qx.cfg||{})};o.qx.cfg.week=o.qx.cfg.week||{};o.qx.cfg.week.secs=o.qx.cfg.week.secs||{};o.qx.cfg.week.ass=o.qx.cfg.week.ass||{};o.qx.items=(o.qx.items||[]).map(i=>({groups:[],subst:'',note:'',...i}));o.exams=o.exams||dx;o.exams.cfg={...dx.cfg,...(o.exams.cfg||{})};o.exams.cfg.dur={...dx.cfg.dur,...(o.exams.cfg.dur||{})};o.exams.items=o.exams.items||[];const de=envDefaults();o.env=o.env||de;o.env.cfg={...de.cfg,...(o.env.cfg||{})};o.env.extras=o.env.extras||[];o.env.over=o.env.over||{};o.exams.cfg.board={...BOARD_DEF,...(o.exams.cfg.board||{})};}
o.levels.forEach(l=>{l.sections=l.sections||[];l.sections.forEach(s=>{if(s.branch===undefined)s.branch=''});l.subjects=l.subjects||[];l.subjects.forEach(sb=>{sb.teachers=sb.teachers||{};l.sections.forEach(s=>{if(!(s.id in sb.teachers))sb.teachers[s.id]=null})})});return o}
/* مرفقات Supabase: الرابط المخزَّن sbfile:… يُستبدل برابط مؤقت (60 ثانية) عند النقر */
document.addEventListener('click',async ev=>{const a=ev.target.closest&&ev.target.closest('a[href^="sbfile:"]');if(!a)return;ev.preventDefault();
const w=window.open('','_blank');try{const r=await Store.api('api_fileUrl',a.getAttribute('href'));if(w)w.location.href=r.url;else location.href=r.url}catch(e){if(w)w.close();toast(e.message,'bad')}},true);
async function boot(){window.__booted=true;try{
const th=lsGet('dir_theme');document.documentElement.dataset.theme=th||'light';
tipBind();Store.detect();
if(Store.mode!=='local'){try{await authStart()}catch(err){$('#view').innerHTML='<div class="card" style="margin:12px"><b style="color:var(--bad)">تعذّر الاتصال بالخادم</b><p>'+esc(err.message)+'</p><button class="btn pri" onclick="location.reload()">إعادة المحاولة</button></div>';renderNav();return}}
renderNav();renderMe();
try{const d=await Store.load();
if(d){DB=normalizeDB(d)}else{DB=makeSeed();logEv('تهيئة','استيراد البيانات الأولية من ملف Excel');Store.dirty=true}
}catch(err){
if(Store.mode==='local'){DB=makeSeed()}
else{$('#view').innerHTML='<div class="card" style="margin:12px"><b style="color:var(--bad)">تعذّر تحميل البيانات</b><p>'+esc(err.message)+'</p><button class="btn pri" onclick="location.reload()">إعادة المحاولة</button></div>';return}}
Store.base=Store.dirty?null:JSON.stringify(DB);
compute();if(!location.hash)location.hash='#/home';render();
setSync('ok',{gas:'متصل بـ Google Sheets',remote:'متصل بـ Google Sheets',local:'وضع محلي'}[Store.mode]);
if(Store.dirty&&(can('edit')||can('exam')||can('prog')))Store.flush(true);
}catch(err){const v=document.getElementById('view');v.innerHTML='<div class="card" style="margin:12px;color:var(--bad)"><b>تعذّر تشغيل المنصة</b><pre dir="ltr" style="white-space:pre-wrap">'+String(err&&err.stack||err).replace(/</g,'&lt;')+'</pre></div>'}}
boot();
/* ===== تصدير/طباعة/تعديل البرنامج الأسبوعي + Excel للخطة + زر الرئيسية ===== */
(function(){
const ttSecs=()=>{const T=PL().tt;if(!T||!T.imported)return[];return DB.levels.flatMap(l=>l.sections.filter(s=>T.classes[s.id]).map(s=>({l,s})))};
const ttName=x=>x.l.name+' '+x.s.name+(x.s.branch?' ('+x.s.branch+')':'');
const ttCur=()=>{const L=ttSecs();return L.find(x=>x.s.id===UI.pl.tsec)||L[0]};
const ttCellTxt=(T,sid,di,st)=>{const c=T.classes[sid][di+'|'+st];return c?c.s+(c.t&&c.t.length?' — '+c.t.map(t=>tName(t)).join(' / '):''):''};
function ttRows(list){const T=PL().tt,sl=qslots(),rows=[['القسم','اليوم','الحصة','التوقيت','المادة','الأساتذة']];
list.forEach(x=>QX_DAYS.forEach((d,di)=>sl.forEach((q,i)=>{const c=T.classes[x.s.id][di+'|'+q.s];if(c)rows.push([ttName(x),d,i+1,hhmm(q.s)+'–'+hhmm(q.e),c.s,(c.t||[]).map(t=>tName(t)).join(' / ')])})));return rows}
function ttTable(x){const T=PL().tt,sl=qslots();
return `<h3 style="margin:12px 0 4px">${esc(ttName(x))}</h3><table class="gt"><thead><tr><th></th>${sl.map((q,i)=>`<th>${i+1}<br><small>${hhmm(q.s)}–${hhmm(q.e)}</small></th>`).join('')}</tr></thead><tbody>${QX_DAYS.map((d,di)=>`<tr><th>${d}</th>${sl.map(q=>`<td>${esc(ttCellTxt(T,x.s.id,di,q.s))}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
const pick=all=>all?ttSecs():[ttCur()].filter(Boolean);
Object.assign(ACT,{
ttXlsx(e){const L=pick(e.dataset.all==='1');if(!L.length)return toast('لا برنامج مستورد','warn');exportRows(ttRows(L),'البرنامج_الأسبوعي'+(L.length===1?'_'+ttName(L[0]).replace(/\s+/g,'_'):''),'xlsx',{title:'البرنامج الأسبوعي'+(L.length===1?' — '+ttName(L[0]):'')})},
ttPrint(e){const L=pick(e.dataset.all==='1');if(!L.length)return toast('لا برنامج مستورد','warn');printHTML('البرنامج الأسبوعي'+(L.length===1?' — '+ttName(L[0]):''),L.map(ttTable).join(''),{orient:'landscape'});toast('في نافذة الطباعة اختر «حفظ بصيغة PDF» لتصدير ملف PDF')},
ttEdit(){UI.pl.ttEd=!UI.pl.ttEd;render()},
async ttCell(e){const x=ttCur(),T=PL().tt;if(!x)return;const k=e.dataset.d+'|'+e.dataset.s,c=T.classes[x.s.id][k];
const v=await promptDlg('تعديل الحصة — '+QX_DAYS[+e.dataset.d],'المادة (اتركها فارغة لحذف الحصة)',c?c.s:'');if(v==null)return;
mutate('تعديل البرنامج الأسبوعي',ttName(x)+' · '+QX_DAYS[+e.dataset.d],()=>{const t=PL().tt;if(!v.trim())delete t.classes[x.s.id][k];else t.classes[x.s.id][k]={s:v.trim(),t:c?c.t||[]:[]}})},
pgXlsx(){const L=pgFiltered(pgRows());exportRows([['المحطة','الفئة','القاعدة الزمنية','القاعدة المعدّلة','الموعد الاستثنائي','من','إلى','التوقيت','المكان','الملاحظات','سبب التعديل','الحالة','التقييم'],...L.map(r=>[r.st.name,r.st.cat,r.st.ruleText,r.st.ruleMod,r.st.exc,r.from,r.to,r.st.time,r.st.place,r.st.note,r.st.reason,pgSt(r.st.status),r.st.quality||''])],'الخطة_السنوية_والبرنامج','xlsx',{title:'الخطة السنوية والبرنامج'})}
});
['ttXlsx','ttPrint','pgXlsx'].forEach(k=>SAFE_ACT.add(k));SAFE_ACT.add('ttEdit');
const p0=plTTView;
plTTView=function(){let h=p0();const T=PL().tt;if(!T||!T.imported)return h;
const ed=can('edit');
const bar=`<div class="card"><div class="toolbar"><b>التصدير والطباعة:</b><button class="btn" data-act="ttXlsx">⬇ Excel (القسم)</button><button class="btn" data-act="ttXlsx" data-all="1">⬇ Excel (كل الأقسام)</button><button class="btn" data-act="ttPrint">🖨 طباعة / PDF (القسم)</button><button class="btn" data-act="ttPrint" data-all="1">🖨 طباعة / PDF (الكل)</button>${ed?`<button class="btn ${UI.pl.ttEd?'pri':''}" data-act="ttEdit">${UI.pl.ttEd?'✔ إنهاء التعديل':'✎ تعديل الحصص'}</button>`:''}</div>${UI.pl.ttEd&&ed?'<p class="sub" style="margin:6px 0 0">اضغط أي خانة في الجدول لتعديل مادتها.</p>':''}</div>`;
return bar+h};
const r0=render;
render=function(){r0();try{const v=document.getElementById('view');if(!v||UI.route==='home')return;if(v.querySelector('.backbar'))return;
v.insertAdjacentHTML('afterbegin','<div class="backbar"><a class="btn" href="#/home">🏠 العودة إلى الصفحة الرئيسية</a></div>')}catch(e){}};
})();

/* ===== صلاحيات المخرجات (تصدير/طباعة) ===== */
const OUT_ROLES=['editor','exams','quran','activities','viewer'],OUT_KINDS=[['xlsx','Excel'],['csv','CSV'],['print','طباعة / PDF']];
const OUT_ROUTES=[['tt','البرنامج الأسبوعي'],['plan','الخطة السنوية والبرامج'],['assign','الإسنادات'],['teachers','الأساتذة'],['lists','القوائم'],['extra','الحصص والحصيلة'],['sections','الأقسام'],['exams','برامج الامتحانات'],['qx','امتحان القرآن'],['env','الأظرفة'],['stats','الإحصائيات'],['reports','التقارير']];
function outAllowed(kind){try{if(!ME||ME.role==='admin')return true;const m=DB.meta||{};
if(m.viewerExport===false&&ME.role==='viewer'&&!(m.outPerm&&m.outPerm.viewer))return false;
const r=(m.outPerm||{})[ME.role];if(r&&r[kind]===false)return false;
const rt=(m.outRoutes||{})[UI.route];if(rt&&rt[ME.role]===false)return false;return true}catch(e){return true}}
function outDeny(){toast('التصدير أو الطباعة غير مسموح لحسابك في هذه الصفحة — راجع المدير','bad')}
(function(){const d0=download;download=function(n,c,m){const x=/\.(xlsx|xls)$/i.test(n)?'xlsx':/\.csv$/i.test(n)?'csv':'';if(x&&!outAllowed(x))return outDeny();return d0.apply(this,arguments)};
const p0=window.print.bind(window);window.print=function(){if(!outAllowed('print'))return outDeny();return p0()}})();
function outCard(){if(!can('admin'))return '';const m=DB.meta,P=m.outPerm||{},R=m.outRoutes||{};
const ck=(r,k)=>!(P[r]&&P[r][k]===false);
return `<div class="card" style="margin-top:14px"><h3>📤 صلاحيات المخرجات (التصدير والطباعة)</h3><p class="sub">حدّد ما يحقّ لكل دور إخراجه. المدير يملك كل الصلاحيات دائماً. (يُطبَّق داخل المنصة؛ لا يمنع من يملك حق الاطّلاع على البيانات من نسخها يدوياً.)</p>
<div class="tbl"><table><thead><tr><th>الدور</th>${OUT_KINDS.map(([k,n])=>`<th>${n}</th>`).join('')}</tr></thead><tbody>${OUT_ROLES.map(r=>`<tr><td><b>${ROLE_AR[r]}</b></td>${OUT_KINDS.map(([k])=>`<td><input type="checkbox" data-chg="outP" data-r="${r}" data-k="${k}" ${ck(r,k)?'checked':''}></td>`).join('')}</tr>`).join('')}</tbody></table></div>
<h4 style="margin:14px 0 6px">المخرجات المتاحة حسب الصفحة</h4><p class="sub" style="margin:0 0 6px">أزل العلامة لمنع دور معيّن من أي تصدير أو طباعة في تلك الصفحة.</p>
<div class="tbl"><table><thead><tr><th>الصفحة</th>${OUT_ROLES.map(r=>`<th>${ROLE_AR[r]}</th>`).join('')}</tr></thead><tbody>${OUT_ROUTES.map(([k,n])=>`<tr><td>${n}</td>${OUT_ROLES.map(r=>`<td><input type="checkbox" data-chg="outR" data-p="${k}" data-r="${r}" ${!(R[k]&&R[k][r]===false)?'checked':''}></td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`}
Object.assign(CHG,{outP(e){mutate('صلاحيات المخرجات',e.dataset.r+' · '+e.dataset.k,()=>{const m=DB.meta;m.outPerm=m.outPerm||{};m.outPerm[e.dataset.r]=m.outPerm[e.dataset.r]||{};m.outPerm[e.dataset.r][e.dataset.k]=!!e.checked})},
outR(e){mutate('صلاحيات المخرجات',e.dataset.p+' · '+e.dataset.r,()=>{const m=DB.meta;m.outRoutes=m.outRoutes||{};m.outRoutes[e.dataset.p]=m.outRoutes[e.dataset.p]||{};m.outRoutes[e.dataset.p][e.dataset.r]=!!e.checked})}});



/* ===== زر «حفظ ومتابعة» عند الإدراج: يحفظ ثم يفتح/يفرّغ النموذج لإدخال التالي ===== */
let MUTS=0;(function(){const c0=commit;commit=function(){MUTS++;return c0.apply(this,arguments)}})();
const CONT={
pgAdd:()=>{try{ACT.pgClear&&ACT.pgClear({dataset:{}})}catch(e){}const n=$('#pgN');if(n)n.focus()},
plQuick:()=>{['pqN','pqF','pqE'].forEach(i=>{const x=$('#'+i);if(x)x.value=''});const n=$('#pqN');if(n)n.focus()},
xAdd:()=>{['xa_h','xa_note'].forEach(i=>{const x=$('#'+i);if(x)x.value=''});const n=$('#xa_h');if(n)n.focus()},
saveTeacher:()=>ACT.newTeacher({dataset:{}}),
userSave:()=>ACT.userNew({dataset:{}})};
Object.assign(ACT,{async saveCont(e){const a=e.dataset.cont,m0=MUTS;try{await ACT[a](e)}catch(x){return}
await new Promise(r=>setTimeout(r,120));if(MUTS===m0)return;toast('✓ حُفظ — تابع الإدخال');const f=CONT[a];if(f)setTimeout(f,60)}});
SAFE_ACT.add('saveCont');
function contInject(){try{
for(const a of Object.keys(CONT)){document.querySelectorAll('[data-act="'+a+'"]:not(.contb)').forEach(b=>{
if(b.nextElementSibling&&b.nextElementSibling.classList.contains('contb'))return;
if(a==='saveTeacher'&&b.dataset.id)return;
if(a==='userSave'){const u=$('#uu');if(!u||u.disabled||u.readOnly)return}
const c=document.createElement('button');c.type='button';c.className='btn contb';c.dataset.act='saveCont';c.dataset.cont=a;if(b.dataset.id!=null)c.dataset.id=b.dataset.id;c.textContent='💾 حفظ ومتابعة';b.after(c)})}
const ok=document.getElementById('peOk');if(ok&&!document.getElementById('peOkC')&&/إضافة/.test((document.querySelector('#modalBox h3')||{}).textContent||'')){
const c=document.createElement('button');c.className='btn contb';c.id='peOkC';c.textContent='💾 حفظ ومتابعة';ok.after(c);
c.onclick=()=>{const m0=MUTS,t=$('#peT').value,au=[...document.querySelectorAll('.peA:checked')].map(x=>x.value);ok.click();setTimeout(()=>{if(MUTS>m0){plEvDlg();try{$('#peT').value=t;document.querySelectorAll('.peA').forEach(x=>x.checked=au.includes(x.value))}catch(e){}toast('✓ حُفظ — أضف الحدث التالي')}},150)}}
}catch(e){}}
let contT=0;new MutationObserver(()=>{clearTimeout(contT);contT=setTimeout(contInject,40)}).observe(document.body,{childList:true,subtree:true});

/* الشعار الافتراضي (شعار المؤسسة) + ختم الإصدار */
const DEFAULT_LOGO="data:image/png;base64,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";
const BUILD_TAG='إصدار 18-12 · ج';
(function(){const r1=render;render=function(){try{if(DB&&DB.meta&&!DB.meta.logoW&&typeof DEFAULT_LOGO==='string'){DB.meta.logo=DEFAULT_LOGO;DB.meta.logoW=900;DB.meta.logoH=314}}catch(e){}
r1();try{const sy=document.querySelector('.sync');if(sy&&!document.getElementById('buildTag')){const t=document.createElement('span');t.id='buildTag';t.style.cssText='font-size:10.5px;opacity:.6;margin-inline-start:8px';t.textContent=BUILD_TAG;sy.appendChild(t)}}catch(e){}}})();
