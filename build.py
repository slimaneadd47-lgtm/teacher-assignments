#!/usr/bin/env python3
"""يبني index.html من: src/shell.html + src/prog.css + program-seed.json + src/app.js
الاستعمال: python3 build.py   (ينتج index.html)"""
import json, os
R = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(R, p), encoding='utf8').read()
API = "https://zouardoymdazuyummezp.supabase.co/functions/v1/api"
shell, css, js = rd('src/shell.html'), rd('src/prog.css'), rd('src/app.js')
seed = json.dumps(json.load(open(os.path.join(R, 'program-seed.json'), encoding='utf8')), ensure_ascii=False).replace('</', '<\\/')
js = js.replace("detect(){ if(window.google&&google.script&&google.script.run)this.mode='gas'; else if(lsGet('dir_url'))this.mode='remote'; else this.mode='local'; }",
                "detect(){ if(window.google&&google.script&&google.script.run)this.mode='gas'; else if(API_URL())this.mode='remote'; else this.mode='local'; }")
js = js.replace("fetch(lsGet('dir_url'),", "fetch(API_URL(),")
js = "const API_URL=()=>lsGet('dir_url')||'" + API + "';\n" + js
assert '</script' not in js.lower()
shell = shell.replace('</style>', css + '\n</style>', 1)
html = shell + '\n<script type="application/json" id="progseed">' + seed + '</script>\n<script>\n' + js + '\n</script>\n</body>\n</html>\n'
open(os.path.join(R, 'index.html'), 'w', encoding='utf8').write(html)
print('index.html', len(html))
