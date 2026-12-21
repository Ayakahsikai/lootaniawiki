"""把詞綴表原始資料（affix-guide-data.json）轉成 wiki 用的 data/<版本>/affixes-data.js。

用法：python3 tools/import_affixes.py <affix-guide-data.json> [版本資料夾，預設 s1]
- 範例裝備名稱集中成 items 清單，各階只存索引（檔案約小一半）
- 「（依同類屬性推算）」的階級改成旗標 1
- affixes.js（頁面標題、說明）是手寫的，不會被覆蓋
"""
import json, sys, pathlib

GUESS = '（依同類屬性推算）'
src = pathlib.Path(sys.argv[1]); ver = sys.argv[2] if len(sys.argv) > 2 else 's1'
d = json.loads(src.read_text(encoding='utf-8'))
items = sorted({i for p in d['data'].values() for k in ('pre', 'suf') for a in p[k] for t in a['tiers'] for i in t['items'] if i != GUESS})
ix = {n: i for i, n in enumerate(items)}
parts = {}
for fam, names in d['groups']:
    for p in names:
        x = d['data'][p]
        parts[p] = {k: [[a['name'], [[t['t'], t['text'], [ix[i] for i in t['items'] if i != GUESS]] + ([1] if t['items'] == [GUESS] else [])
                                    for t in sorted(a['tiers'], key=lambda r: r['t'])]] for a in x[k]] for k in ('pre', 'suf')}
out = {'date': d.get('date', ''), 'groups': d['groups'], 'items': items, 'parts': parts}
dst = pathlib.Path(__file__).resolve().parent.parent / 'wiki' / 'data' / ver / 'affixes-data.js'
dst.write_text('/* 詞綴表資料（tools/import_affixes.py 產生，請勿手動編輯）。\n'
               ' * parts[部位].pre／suf = [[詞綴名稱, [[階級, 數值, [範例裝備索引…], (1＝依同類屬性推算)]…]]…]；items = 範例裝備名稱 */\n'
               'window.LOOTANIA_AFFIX_DATA = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(dst, len(items), 'items', sum(len(v['pre']) + len(v['suf']) for v in parts.values()), 'affixes')
