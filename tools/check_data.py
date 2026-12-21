#!/usr/bin/env python3
"""檢查 wiki/data 的資料，並產生 versions.json（給天賦模擬讀取）。
   GitHub Actions 部署前會執行；本機也可以執行：python tools/check_data.py
   有錯誤時結束碼為 1（停止部署）。
   python tools/check_data.py --archive：把 home.js 裡已結束的活動移到 archive.js（網站本身已會自動隱藏，這只是整理檔案）。"""
import json, os, re, sys
from datetime import datetime, timedelta, timezone
ARCHIVE = '--archive' in sys.argv
sys.argv = [a for a in sys.argv if a != '--archive']
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'wiki')
D = os.path.join(ROOT, 'data')
errs, warns = [], []
def rel(p): return os.path.relpath(p, os.path.join(ROOT, '..')).replace('\\', '/')
def load_js(path, var, required=True):
    if not os.path.exists(path):
        (errs if required else warns).append(f'找不到 {rel(path)}'); return None
    t = open(path, encoding='utf-8').read()
    m = re.search(r'window\.' + var + r'\s*=\s*', t)
    if not m: errs.append(f'{rel(path)}: 找不到 window.{var} =（檔案格式不對，請用編輯器重新存檔）'); return None
    body = t[m.end():].rstrip().rstrip(';')
    try: return json.loads(body)
    except Exception: pass
    try: return json.loads(relax(body))   # 手動編輯的檔案（credits.js、home.js）：容許註解與最後一項後面的逗號
    except Exception as e:
        ln = body[:getattr(e, 'pos', 0) or 0].count('\n') + t[:m.end()].count('\n') + 1
        errs.append(f'{rel(path)}: 第 {ln} 行附近格式不對（{e}）。名字要用雙引號 " 包起來，項目之間用逗號分隔'); return None
def relax(s):
    """去掉字串以外的 // 、/* */ 註解，以及 ] 或 } 前面多出來的逗號（瀏覽器可以，JSON 不行）。"""
    out, i, n, q = [], 0, len(s), None
    while i < n:
        c = s[i]
        if q:
            out.append(c)
            if c == '\\' and i + 1 < n: out.append(s[i + 1]); i += 2; continue
            if c == q: q = None
            i += 1; continue
        if c in '"\'': q = c; out.append(c); i += 1; continue
        if s.startswith('//', i): j = s.find('\n', i); i = n if j < 0 else j; continue
        if s.startswith('/*', i): j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c == ',':
            j = i + 1
            while j < n and s[j] in ' \t\r\n': j += 1
            if j < n and s[j] in ']}': i += 1; continue
        out.append(c); i += 1
    return ''.join(out)
def check_list(d, path, key, vdir):
    if d is None: return
    items = d.get(key)
    if not isinstance(items, list): errs.append(f'{rel(path)}: 找不到 {key} 陣列'); return
    ids = [x.get('id') for x in items]
    dup = sorted({str(i) for i in ids if ids.count(i) > 1})
    if dup: errs.append(f'{rel(path)}: 編號重複 {", ".join(dup)}')
    for x in items:
        if not x.get('name'): errs.append(f'{rel(path)}: {x.get("id")} 沒有名稱')
    sh = d.get('iconSheet')
    if sh:
        if not os.path.exists(os.path.join(vdir, sh.get('file', ''))): errs.append(f'{rel(path)}: 找不到圖示表 {rel(os.path.join(vdir, sh.get("file", "")))}')
        bad = [x['id'] for x in items if isinstance(x.get('icon'), int) and not (0 <= x['icon'] < sh.get('count', 0))]
        if bad: errs.append(f'{rel(path)}: 圖示編號超出圖示表範圍 {", ".join(bad)}')
    print(f'  {rel(path)}: {len(items)} 筆')

V = load_js(os.path.join(D, 'versions.js'), 'LOOTANIA_VERSIONS')
if V is not None:
    vs = V.get('versions') if isinstance(V.get('versions'), list) else []
    if not vs: errs.append('versions.js: versions 沒有任何版本')
    names = [v.get('version') for v in vs]; dirs = [v.get('dir') for v in vs]
    # aliases：內容沒變、只是遊戲版本號更新時，不用複製資料夾，把舊版本號寫進新版本的 aliases
    for v in vs:
        if 'aliases' in v and not (isinstance(v['aliases'], list) and all(isinstance(a, str) and a for a in v['aliases'])):
            errs.append(f'versions.js: {v.get("version")} 的 aliases 要是版本名稱的陣列'); v['aliases'] = []
    allnames = names + [a for v in vs for a in v.get('aliases') or []]
    for k, arr in (('version／aliases', allnames), ('dir', dirs)):
        dup = sorted({str(x) for x in arr if arr.count(x) > 1})
        if dup: errs.append(f'versions.js: {k} 重複 {", ".join(dup)}')
    canon = {a: v.get('version') for v in vs for a in [v.get('version')] + (v.get('aliases') or [])}
    if vs and V.get('latest') not in canon: errs.append(f'versions.js: latest「{V.get("latest")}」不在 versions 清單（或 aliases）裡')
    for v in vs:
        name, d = v.get('version'), v.get('dir')
        if not name or not d: errs.append(f'versions.js: 每一筆都要有 version 和 dir（{v}）'); continue
        if not re.fullmatch(r'[\w.-]+', d): errs.append(f'versions.js: dir「{d}」只能用英數字、點、底線、減號'); continue
        vdir = os.path.join(D, d)
        print(f'版本 {name}（data/{d}/）' + (f'，同 {"、".join(v["aliases"])}' if v.get('aliases') else ''))
        if not os.path.isdir(vdir): errs.append(f'找不到資料夾 {rel(vdir)}（versions.js 的 {name}）'); continue
        for js, var, key, jn in (('skills.js', 'LOOTANIA_SKILLS', 'skills', 'skills.json'), ('runes.js', 'LOOTANIA_RUNES', 'runes', 'runes.json')):
            p = os.path.join(vdir, js); data = load_js(p, var); check_list(data, p, key, vdir)
            if data is None: continue
            if data.get('gameVersion') and data['gameVersion'] != name and data['gameVersion'] not in (v.get('aliases') or []):
                warns.append(f'{rel(p)}: 檔內 gameVersion「{data["gameVersion"]}」和 versions.js 的「{name}」不同（請確認放對資料夾）')
            pj = os.path.join(vdir, jn)
            if not os.path.exists(pj): warns.append(f'找不到 {rel(pj)}（網站可正常顯示，但天賦模擬讀不到這份資料）')
            else:
                try:
                    if json.load(open(pj, encoding='utf-8')) != data: errs.append(f'{rel(pj)} 和 {js} 內容不一致，請兩個檔案一起更新')
                except Exception as e: errs.append(f'{rel(pj)}: 無法讀取（{e}）')
# 裝備、通貨（選用）：以 json 為準，js 不存在或內容不同時自動產生
def check_items(vdir, name, outdir, base, var):
    pj = os.path.join(vdir, base + '.json')
    if not os.path.exists(pj): return
    try: d = json.load(open(pj, encoding='utf-8'))
    except Exception as e: errs.append(f'{rel(pj)}: 無法讀取（{e}）'); return
    items = d.get('items')
    if not isinstance(items, list): errs.append(f'{rel(pj)}: 找不到 items 陣列'); return
    ids = [x.get('id') for x in items]
    dup = sorted({str(i) for i in ids if ids.count(i) > 1})
    if dup: errs.append(f'{rel(pj)}: 編號重複 {", ".join(dup)}')
    for x in items:
        if not x.get('name'): errs.append(f'{rel(pj)}: {x.get("id")} 沒有名稱')
    if d.get('gameVersion') and d['gameVersion'] != name and d['gameVersion'] not in next((x.get('aliases') or [] for x in (V or {}).get('versions') or [] if x.get('version') == name), []):
        warns.append(f'{rel(pj)}: 檔內 gameVersion「{d["gameVersion"]}」和 versions.js 的「{name}」不同（請確認放對資料夾）')
    sheet = (d.get('iconSheet') or {}).get('file') or base + '-icons.png'
    if any(isinstance(x.get('iconIndex'), int) for x in items) and not os.path.exists(os.path.join(vdir, sheet)):
        warns.append(f'找不到 {rel(os.path.join(vdir, sheet))}（圖示不會顯示）')
    js = f'/* 內容同 {base}.json（tools/check_data.py 自動產生），請勿手動修改 */\nwindow.{var} = ' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n'
    target = os.path.join(outdir, os.path.basename(vdir)) if outdir else vdir
    pjs = os.path.join(target, base + '.js')
    cur = open(pjs, encoding='utf-8').read() if os.path.exists(pjs) else None
    if cur != js:
        os.makedirs(target, exist_ok=True); open(pjs, 'w', encoding='utf-8').write(js); print(f'  已產生 {pjs}')
    print(f'  {rel(pj)}: {len(items)} 筆')
OUT_DIR = sys.argv[1] if len(sys.argv) > 1 else None
if V is not None:
    for v in V.get('versions') or []:
        if v.get('dir') and os.path.isdir(os.path.join(D, v['dir'])): 
            for base, var in (('equipment', 'LOOTANIA_EQUIPMENT'), ('currency', 'LOOTANIA_CURRENCY')): check_items(os.path.join(D, v['dir']), v.get('version'), OUT_DIR, base, var)
h = load_js(os.path.join(D, 'home.js'), 'LOOTANIA_HOME', required=False)
if h is not None:
    for k in ('start', 'end'):
        if h.get(k) and not re.fullmatch(r'\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?', h[k]): errs.append(f'home.js: {k} 格式應為 YYYY-MM-DD 或 YYYY-MM-DDTHH:MM')
    if h.get('start') and h.get('end'):
        st = h['start'] if 'T' in h['start'] else h['start'] + 'T00:00'
        en = h['end'] if 'T' in h['end'] else h['end'] + 'T23:59'
        if en < st: errs.append('home.js: 結束時間早於開始時間')
# ---------- 活動期間與過去的活動（archive.js） ----------
TW = timezone(timedelta(hours=8))
EV_RE = re.compile(r'^\s*(?:活動|이벤트\s*|Event\s+)?(?:期間|기간|[Pp]eriod)\s*[:：]\s*(.+?)\s*[～~至到]\s*(.+?)\s*$')
FOLD_RE = re.compile(r'^\s*(?:公告|活動|공지|이벤트|Notice|Event|[\U0001F000-\U0001FAFF☀-➿])')
def ev_time(t, end):
    m = re.fullmatch(r'(\d{4})[/-](\d{1,2})[/-](\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?', t.strip())
    if not m: return None
    y, mo, d = map(int, m.groups()[:3])
    hh, mm = (int(m[4]), int(m[5])) if m[4] else ((23, 59) if end else (0, 0))
    try: return datetime(y, mo, d, hh, mm, 59 if end and not m[4] else 0, tzinfo=TW)
    except ValueError: return None
def sections(md):
    out, cur = [], {'title': '', 'lines': []}; out.append(cur)
    for l in (md or '').splitlines():
        if re.match(r'#{1,3}\s+', l): cur = {'title': re.sub(r'^#{1,3}\s+', '', l).strip(), 'lines': [l]}; out.append(cur)
        else: cur['lines'].append(l)
    return [x for x in out if x['title'] or '\n'.join(x['lines']).strip()]
def check_periods(fname, md):
    ended = []
    for x in sections(md):
        if not x['title'] or not FOLD_RE.match(x['title']): continue
        for l in x['lines']:
            m = EV_RE.match(l)
            if not m: continue
            st, en = ev_time(m[1], False), ev_time(m[2], True)
            if not st or not en: errs.append(f'{fname}:「{x["title"]}」期間格式不對（{l.strip()}），應為 期間：2026/10/10 18:00 ～ 2026/10/28 18:00'); break
            if en < st: errs.append(f'{fname}:「{x["title"]}」結束早於開始')
            elif en < datetime.now(TW): ended.append(x)
            break
    return ended
ar_path = os.path.join(D, 'archive.js')
ar = load_js(ar_path, 'LOOTANIA_ARCHIVE', required=False) if os.path.exists(ar_path) else {'body': ''}
BODIES = ('body', 'bodyKo', 'bodyEn')   # 中文、韓文、英文內容各自依期間整理
if ar is not None:
    for k in BODIES:
        if not isinstance(ar.get(k, ''), str): errs.append(f'archive.js: {k} 應為文字')
        else: check_periods(f'archive.js({k})', ar.get(k, ''))
if h is not None:
    ended_all = {k: check_periods(f'home.js({k})', h[k]) for k in BODIES if isinstance(h.get(k), str)}
    ended_all = {k: v for k, v in ended_all.items() if v}
    if ended_all and ARCHIVE and ar is not None and not errs:
        for k, ended in ended_all.items():
            keep = [x for x in sections(h[k]) if x not in ended]
            h[k] = '\n'.join('\n'.join(x['lines']) for x in keep).strip('\n')
            ar[k] = '\n\n'.join(['\n'.join(x['lines']).strip('\n') for x in ended] + ([ar[k].strip('\n')] if ar.get(k) else []))
            print(f'已把 {k} 的 ' + '、'.join(f'「{x["title"]}」' for x in ended) + ' 從 home.js 移到 archive.js')
        t = open(os.path.join(D, 'home.js'), encoding='utf-8').read()
        head = t[:re.search(r'window\.LOOTANIA_HOME\s*=\s*', t).start()]
        open(os.path.join(D, 'home.js'), 'w', encoding='utf-8').write(head + 'window.LOOTANIA_HOME = ' + json.dumps(h, ensure_ascii=False, indent=2) + ';\n')
        open(ar_path, 'w', encoding='utf-8').write('/* 過去的公告與活動（已結束的活動會移到這裡，首頁不顯示；網站「過去的公告與活動」頁面會列出） */\nwindow.LOOTANIA_ARCHIVE = ' + json.dumps(ar, ensure_ascii=False, indent=2) + ';\n')
    elif ended_all:
        warns.append('home.js: 已結束（首頁已自動隱藏）：' + '、'.join(f'「{x["title"]}」' for v in ended_all.values() for x in v) + '。要整理檔案可執行 python tools/check_data.py --archive')
cr = load_js(os.path.join(D, 'credits.js'), 'LOOTANIA_CREDITS', required=False)   # 頁尾感謝名單（選用）
if cr is not None:
    gs = cr.get('groups')
    if gs is not None and not isinstance(gs, list): errs.append('credits.js: groups 應為陣列')
    for g in gs or []:
        if not isinstance(g, dict) or not isinstance(g.get('names', []), list): errs.append(f'credits.js: 分組格式不對（{g}）'); continue
        for n in g.get('names', []):
            if not (isinstance(n, str) or (isinstance(n, dict) and n.get('name'))): errs.append(f'credits.js: 「{g.get("label")}」裡有無法辨識的名字（{n}）')
# ---------- 翻譯（data/i18n/<語言>.js）：數值位置要和原文一致；列出尚未翻譯的資料文字（只警告） ----------
HAN = re.compile('[㐀-鿿]')
def i18n_strings(x, out):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in ('icon', 'file', 'image'): continue
            if isinstance(k, str) and HAN.search(k): out.add(k.strip())
            i18n_strings(v, out)
    elif isinstance(x, list):
        for v in x: i18n_strings(v, out)
    elif isinstance(x, str) and HAN.search(x): out.add(x.strip())
I18N_DIR = os.path.join(D, 'i18n')
for fn in sorted(os.listdir(I18N_DIR)) if os.path.isdir(I18N_DIR) else []:
    if not fn.endswith('.js'): continue
    code = fn[:-3]; t = open(os.path.join(I18N_DIR, fn), encoding='utf-8').read()
    m = re.search(r'LOOTANIA_I18N\.' + re.escape(code) + r'\s*=\s*', t)
    if not m: errs.append(f'i18n/{fn}: 找不到 window.LOOTANIA_I18N.{code} ='); continue
    try: pk = json.loads(relax(t[m.end():].rstrip().rstrip(';')))
    except Exception as e: errs.append(f'i18n/{fn}: 格式不對（{e}）'); continue
    tbl = {**(pk.get('data') or {}), **(pk.get('ui') or {})}
    for zh, tr_ in tbl.items():
        if not isinstance(tr_, str): errs.append(f'i18n/{fn}:「{zh[:30]}」翻譯應為文字'); continue
        a, b = sorted(re.findall(r'\{\w+\}', zh)), sorted(re.findall(r'\{\w+\}', tr_))
        if a != b: errs.append(f'i18n/{fn}:「{zh[:40]}」數值位置 {a} 與翻譯 {b} 不同')
    for pat in pk.get('patterns') or []:
        try: re.compile(pat[0].replace('(?<', '(?P<'))
        except Exception as e: errs.append(f'i18n/{fn}: 組合句 {pat[0]} 無法使用（{e}）')
    if V is not None:
        for v in V.get('versions') or []:
            vd = os.path.join(D, v.get('dir') or '')
            if not v.get('dir') or not os.path.isdir(vd): continue
            S = set()
            for f in sorted(os.listdir(vd)):   # .json 和網站實際讀取的 .js（例如 curse-wheel.js 是手動維護）都檢查
                if f == 'affixes-data.js': continue   # 詞綴表：數值、範例裝備名稱在畫面上逐詞翻譯，不逐條比對
                try:
                    if f.endswith('.json'): i18n_strings(json.load(open(os.path.join(vd, f), encoding='utf-8')), S)
                    elif f.endswith('.js'):
                        jt = open(os.path.join(vd, f), encoding='utf-8').read(); jm = re.search(r'window\.\w+\s*=\s*', jt)
                        if jm: i18n_strings(json.loads(relax(jt[jm.end():].rstrip().rstrip(';'))), S)
                except Exception: pass
            miss = sorted(x for x in S if x not in tbl and not all((not HAN.search(l)) or l.strip() in tbl for l in x.split('\n')))
            if miss: warns.append(f'i18n/{fn}: {v["version"]} 有 {len(miss)} 筆資料還沒翻譯（會顯示中文），例如：' + '、'.join(f'「{x[:20]}」' for x in miss[:5]))
            else: print(f'  i18n/{fn}: {v["version"]} 資料已全部翻譯')
gh = os.environ.get('GITHUB_ACTIONS') == 'true'

for w in warns: print(f'::warning::{w}' if gh else f'警告：{w}')
for e in errs: print(f'::error::{e}' if gh else f'錯誤：{e}')
if errs: sys.exit(1)
# 產生 versions.json（給天賦模擬：找同名版本，找不到用 latest）
out = sys.argv[1] if len(sys.argv) > 1 else None
if out and V is not None:
    os.makedirs(out, exist_ok=True)
    json.dump({'latest': canon.get(V['latest'], V['latest']), 'versions': [{'version': v['version'], 'dir': v['dir'], **({'aliases': v['aliases']} if v.get('aliases') else {}), **({'note': v['note']} if v.get('note') else {})} for v in V['versions']]},
              open(os.path.join(out, 'versions.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f'已產生 {os.path.join(out, "versions.json")}')
print('檢查通過')
