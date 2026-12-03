"""產生 S1 記憶天賦盤面的形狀（節點座標與連線），輸出 wiki/data/s1/memory-talent.js。
盤面依遊戲截圖：中心起點 → 8 個內圈節點（八角形）→ 8 條順時針螺旋臂（每臂 11 個節點，最外端為大節點），
兩道同心圓（半徑約 187、342）與螺旋臂交會；外圈每段中間有一個大節點。
節點效果直接編輯輸出的 memory-talent.js（name、mods、cost）；重新執行本程式只更新形狀，會保留同一個編號節點已填的內容。
用法：python tools/gen_memory_talent.py
"""
import json, math, os
OUT = os.path.join(os.path.dirname(__file__), '..', 'wiki', 'data', 's1', 'memory-talent.js')
ARMS, HUB_R, STEP, ARM_N = 8, 72, 38.3, 11          # 臂數、內圈半徑、臂上節點間距、每臂節點數（不含內圈）
TWIST = 65.3 / (HUB_R + STEP * ARM_N - HUB_R)        # 每單位半徑旋轉的角度（度）
THETA0 = 99.6                                         # 第 1 條臂的起始角度（截圖中下方偏左那條）
RINGS = {3: (187, 3), 7: (342, 7)}                    # 臂上第幾個節點與圓環交會：(半徑, 兩臂之間圓上的節點數)

nodes, edges = [], []
def add(x, y, kind, **kw):
    nodes.append({"id": f"m{len(nodes)}", "x": round(x, 1), "y": round(y, 1), "kind": kind, **kw}); return len(nodes) - 1
def pol(r, deg): a = math.radians(deg); return r * math.cos(a), r * math.sin(a)
def link(a, b, ring=None):
    e = {"from": nodes[a]["id"], "to": nodes[b]["id"]}
    if ring: e["arc"] = ring
    edges.append(e)

start = add(0, 0, "start", name="記憶起點")
hubs, cross = [], {k: [] for k in RINGS}
for i in range(ARMS):
    t0 = THETA0 + 360 / ARMS * i
    h = add(*pol(HUB_R, t0), "minor"); hubs.append(h); link(start, h)
    prev = h
    for k in range(1, ARM_N + 1):
        r = HUB_R + STEP * k; ang = t0 + TWIST * (r - HUB_R)
        kind = "notable" if k == ARM_N else "medium" if k in RINGS else "minor"
        kw = {"ring": RINGS[k][0], "ang": round(ang % 360, 3)} if k in RINGS else {}
        n = add(*pol(r, ang), kind, **kw); link(prev, n); prev = n
        if k in RINGS: cross[k].append(n)
for i in range(ARMS): link(hubs[i], hubs[(i + 1) % ARMS])
# 圓環：相鄰兩條臂的交會點之間，沿圓弧平均放節點
for k, (R, cnt) in RINGS.items():
    cs = cross[k]
    for i in range(ARMS):
        a, b = cs[i], cs[(i + 1) % ARMS]
        a0, a1 = nodes[a]["ang"], nodes[b]["ang"]
        if a1 <= a0: a1 += 360
        prev = a
        for j in range(1, cnt + 1):
            ang = a0 + (a1 - a0) * j / (cnt + 1)
            kind = "notable" if cnt == 7 and j == 4 else "minor"
            n = add(*pol(R, ang), kind, ring=R, ang=round(ang % 360, 3)); link(prev, n, R); prev = n
        link(prev, b, R)
for n in nodes: n.pop("ang", None)
# 保留既有檔案裡已填的內容（依節點編號）
KEEP = ("name", "mods", "cost")
if os.path.exists(OUT):
    t = open(OUT, encoding="utf-8").read()
    old = {n["id"]: n for n in json.loads(t[t.index("=") + 1:].rstrip().rstrip(";"))["nodes"]}
    for n in nodes:
        for k in KEEP:
            if k in old.get(n["id"], {}): n[k] = old[n["id"]][k]

data = {
    "type": "talent",
    "version": "LOOTANIA S1",
    "title": "記憶天賦",
    "body": "完成主線後出航「記憶航線」，首次通關新地區可獲得記憶天賦點。點選節點投點，必須與已投的節點相連；再點一次已投的節點可取消（與起點斷開的節點會一併取消）。",
    "pointName": "記憶點",
    "maxPoints": 48,
    "startId": nodes[start]["id"],
    "nodes": nodes,
    "edges": edges,
}
txt = "/* S1 記憶天賦盤面（tools/gen_memory_talent.py 產生形狀；節點效果可直接編輯 name 與 mods） */\nwindow.LOOTANIA_MEMORY_TALENT = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
open(OUT, "w", encoding="utf-8").write(txt)
print(len(nodes), "nodes", len(edges), "edges")
