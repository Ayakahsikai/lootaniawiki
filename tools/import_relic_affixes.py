"""把「遺物詞綴」試算表（CSV：編號, 回報類別, 詞綴名稱, 驗證狀態）轉成 wiki/data/<版本>/relic-affixes.js。
用法：python3 -I tools/import_relic_affixes.py <下載的 csv> [版本資料夾，預設 s1]
試算表 CSV 下載網址：https://docs.google.com/spreadsheets/d/<ID>/gviz/tq?tqx=out:csv&gid=0
「詞綴名稱」格式為「名稱: 效果」；同一個回報類別的詞綴放在同一組，依第一次出現的順序排列。"""
import csv, json, os, re, sys

src = sys.argv[1]; ver = sys.argv[2] if len(sys.argv) > 2 else 's1'
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'wiki', 'data', ver)
groups = {}
with open(src, encoding='utf-8') as f:
    for r in csv.DictReader(f):
        text = (r.get('詞綴名稱') or '').strip()
        if not text: continue
        name, eff = (re.split(r'\s*[:：]\s*', text, maxsplit=1) + [''])[:2]
        bonus = (r.get('回報類別') or '').strip()
        groups.setdefault(bonus, []).append({'name': name.strip(), 'effect': eff.strip(), 'status': (r.get('驗證狀態') or '').strip()})
out = os.path.join(root, 'relic-affixes.js')
old = {}
if os.path.exists(out):
    t = open(out, encoding='utf-8').read(); old = json.loads(t[t.index('LOOTANIA_RELIC_AFFIXES = ') + 25:].rstrip().rstrip(';'))
data = {'type': 'relic-affixes', 'title': old.get('title', '遺物詞綴'),
        'body': old.get('body', ''),
        'groups': [{'bonus': b, 'affixes': a} for b, a in groups.items()]}
head = '/* 遺物詞綴（詞綴表 › 遺物詞綴）。由 tools/import_relic_affixes.py 從試算表產生；title、body 可手動修改，重新匯入時會保留。 */\n'
open(out, 'w', encoding='utf-8').write(head + 'window.LOOTANIA_RELIC_AFFIXES = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
print(out, sum(len(a) for a in groups.values()), '筆，', len(groups), '組')
