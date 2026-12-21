"""把詞綴表原始資料（affix-guide-data.json）轉成 wiki 用的 data/<版本>/affixes-data.js。

用法：python3 tools/import_affixes.py <affix-guide-data.json> [版本資料夾，預設 s1]
- 不保留範例裝備名稱；「（依同類屬性推算）」的階級記成旗標 1
- affixes.js（頁面標題、說明）是手寫的，不會被覆蓋
"""
import json, sys, pathlib

GUESS = '（依同類屬性推算）'
src = pathlib.Path(sys.argv[1]); ver = sys.argv[2] if len(sys.argv) > 2 else 's1'
d = json.loads(src.read_text(encoding='utf-8'))
parts = {}
for fam, names in d['groups']:
    for p in names:
        x = d['data'][p]
        parts[p] = {k: [[a['name'], [[t['t'], t['text']] + ([1] if t['items'] == [GUESS] else [])
                                    for t in sorted(a['tiers'], key=lambda r: r['t'])]] for a in x[k]] for k in ('pre', 'suf')}
out = {'date': d.get('date', ''), 'groups': d['groups'], 'parts': parts}
dst = pathlib.Path(__file__).resolve().parent.parent / 'wiki' / 'data' / ver / 'affixes-data.js'
dst.write_text('/* 詞綴表資料（tools/import_affixes.py 產生，請勿手動編輯）。\n'
               ' * parts[部位].pre／suf = [[詞綴名稱, [[階級, 數值, (1＝依同類屬性推算)]…]]…] */\n'
               'window.LOOTANIA_AFFIX_DATA = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(dst, sum(len(v['pre']) + len(v['suf']) for v in parts.values()), 'affixes')
