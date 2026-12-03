/* S1 記憶天賦盤面（tools/gen_memory_talent.py 產生形狀；節點效果可直接編輯 name 與 mods） */
window.LOOTANIA_MEMORY_TALENT = {
 "type": "talent",
 "version": "LOOTANIA S1",
 "title": "記憶天賦",
 "body": "完成主線後出航「記憶航線」，首次通關新地區可獲得記憶天賦點。點選節點投點，必須與已投的節點相連；再點一次已投的節點可取消（與起點斷開的節點會一併取消）。節點效果陸續補充中。",
 "pointName": "記憶點",
 "startId": "m0",
 "nodes": [
  {
   "id": "m0",
   "x": 0,
   "y": 0,
   "kind": "start",
   "name": "記憶起點"
  },
  {
   "id": "m1",
   "x": -12.0,
   "y": 71.0,
   "kind": "minor",
   "name": "記憶回響",
   "mods": [
    "記憶遺物掉落率 +5%"
   ],
   "cost": 1
  },
  {
   "id": "m2",
   "x": -29.5,
   "y": 106.3,
   "kind": "minor",
   "name": "記憶回響",
   "mods": [
    "記憶遺物掉落率 +5%"
   ],
   "cost": 1
  },
  {
   "id": "m3",
   "x": -54.4,
   "y": 138.3,
   "kind": "minor",
   "name": "記憶回響",
   "mods": [
    "記憶遺物掉落率 +5%"
   ],
   "cost": 1
  },
  {
   "id": "m4",
   "x": -86.0,
   "y": 165.9,
   "kind": "medium",
   "ring": 187,
   "name": "深層記憶",
   "mods": [
    "記憶遺物掉落率 +10%"
   ],
   "cost": 2
  },
  {
   "id": "m5",
   "x": -123.8,
   "y": 188.1,
   "kind": "minor",
   "name": "記憶回響",
   "mods": [
    "記憶遺物掉落率 +5%"
   ],
   "cost": 1
  },
  {
   "id": "m6",
   "x": -166.8,
   "y": 204.0,
   "kind": "minor",
   "name": "記憶回響",
   "mods": [
    "記憶遺物掉落率 +5%"
   ],
   "cost": 1
  },
  {
   "id": "m7",
   "x": -214.2,
   "y": 212.6,
   "kind": "minor",
   "name": "記憶回響",
   "mods": [
    "記憶遺物掉落率 +5%"
   ],
   "cost": 1
  },
  {
   "id": "m8",
   "x": -264.9,
   "y": 213.3,
   "kind": "medium",
   "ring": 342,
   "name": "記憶迴廊",
   "mods": [
    "記憶遺物掉落率 +8%",
    "記憶遺物的掉落等級下限提高為「掉落怪物等級-8」（不低於T1）"
   ],
   "cost": 2
  },
  {
   "id": "m9",
   "x": -317.7,
   "y": 205.6,
   "kind": "minor"
  },
  {
   "id": "m10",
   "x": -371.4,
   "y": 189.0,
   "kind": "minor"
  },
  {
   "id": "m11",
   "x": -424.7,
   "y": 163.3,
   "kind": "minor"
  },
  {
   "id": "m12",
   "x": -476.3,
   "y": 128.5,
   "kind": "notable"
  },
  {
   "id": "m13",
   "x": -58.7,
   "y": 41.7,
   "kind": "minor"
  },
  {
   "id": "m14",
   "x": -96.0,
   "y": 54.3,
   "kind": "minor"
  },
  {
   "id": "m15",
   "x": -136.2,
   "y": 59.3,
   "kind": "minor"
  },
  {
   "id": "m16",
   "x": -178.2,
   "y": 56.5,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m17",
   "x": -220.6,
   "y": 45.5,
   "kind": "minor"
  },
  {
   "id": "m18",
   "x": -262.2,
   "y": 26.3,
   "kind": "minor"
  },
  {
   "id": "m19",
   "x": -301.8,
   "y": -1.1,
   "kind": "minor"
  },
  {
   "id": "m20",
   "x": -338.1,
   "y": -36.5,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m21",
   "x": -370.0,
   "y": -79.3,
   "kind": "minor"
  },
  {
   "id": "m22",
   "x": -396.2,
   "y": -129.0,
   "kind": "minor"
  },
  {
   "id": "m23",
   "x": -415.8,
   "y": -184.8,
   "kind": "minor"
  },
  {
   "id": "m24",
   "x": -427.6,
   "y": -245.9,
   "kind": "notable"
  },
  {
   "id": "m25",
   "x": -71.0,
   "y": -12.0,
   "kind": "minor"
  },
  {
   "id": "m26",
   "x": -106.3,
   "y": -29.5,
   "kind": "minor"
  },
  {
   "id": "m27",
   "x": -138.3,
   "y": -54.4,
   "kind": "minor"
  },
  {
   "id": "m28",
   "x": -165.9,
   "y": -86.0,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m29",
   "x": -188.1,
   "y": -123.8,
   "kind": "minor"
  },
  {
   "id": "m30",
   "x": -204.0,
   "y": -166.8,
   "kind": "minor"
  },
  {
   "id": "m31",
   "x": -212.6,
   "y": -214.2,
   "kind": "minor"
  },
  {
   "id": "m32",
   "x": -213.3,
   "y": -264.9,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m33",
   "x": -205.6,
   "y": -317.7,
   "kind": "minor"
  },
  {
   "id": "m34",
   "x": -189.0,
   "y": -371.4,
   "kind": "minor"
  },
  {
   "id": "m35",
   "x": -163.3,
   "y": -424.7,
   "kind": "minor"
  },
  {
   "id": "m36",
   "x": -128.5,
   "y": -476.3,
   "kind": "notable"
  },
  {
   "id": "m37",
   "x": -41.7,
   "y": -58.7,
   "kind": "minor"
  },
  {
   "id": "m38",
   "x": -54.3,
   "y": -96.0,
   "kind": "minor"
  },
  {
   "id": "m39",
   "x": -59.3,
   "y": -136.2,
   "kind": "minor"
  },
  {
   "id": "m40",
   "x": -56.5,
   "y": -178.2,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m41",
   "x": -45.5,
   "y": -220.6,
   "kind": "minor"
  },
  {
   "id": "m42",
   "x": -26.3,
   "y": -262.2,
   "kind": "minor"
  },
  {
   "id": "m43",
   "x": 1.1,
   "y": -301.8,
   "kind": "minor"
  },
  {
   "id": "m44",
   "x": 36.5,
   "y": -338.1,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m45",
   "x": 79.3,
   "y": -370.0,
   "kind": "minor"
  },
  {
   "id": "m46",
   "x": 129.0,
   "y": -396.2,
   "kind": "minor"
  },
  {
   "id": "m47",
   "x": 184.8,
   "y": -415.8,
   "kind": "minor"
  },
  {
   "id": "m48",
   "x": 245.9,
   "y": -427.6,
   "kind": "notable"
  },
  {
   "id": "m49",
   "x": 12.0,
   "y": -71.0,
   "kind": "minor"
  },
  {
   "id": "m50",
   "x": 29.5,
   "y": -106.3,
   "kind": "minor"
  },
  {
   "id": "m51",
   "x": 54.4,
   "y": -138.3,
   "kind": "minor"
  },
  {
   "id": "m52",
   "x": 86.0,
   "y": -165.9,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m53",
   "x": 123.8,
   "y": -188.1,
   "kind": "minor"
  },
  {
   "id": "m54",
   "x": 166.8,
   "y": -204.0,
   "kind": "minor"
  },
  {
   "id": "m55",
   "x": 214.2,
   "y": -212.6,
   "kind": "minor"
  },
  {
   "id": "m56",
   "x": 264.9,
   "y": -213.3,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m57",
   "x": 317.7,
   "y": -205.6,
   "kind": "minor"
  },
  {
   "id": "m58",
   "x": 371.4,
   "y": -189.0,
   "kind": "minor"
  },
  {
   "id": "m59",
   "x": 424.7,
   "y": -163.3,
   "kind": "minor"
  },
  {
   "id": "m60",
   "x": 476.3,
   "y": -128.5,
   "kind": "notable"
  },
  {
   "id": "m61",
   "x": 58.7,
   "y": -41.7,
   "kind": "minor"
  },
  {
   "id": "m62",
   "x": 96.0,
   "y": -54.3,
   "kind": "minor"
  },
  {
   "id": "m63",
   "x": 136.2,
   "y": -59.3,
   "kind": "minor"
  },
  {
   "id": "m64",
   "x": 178.2,
   "y": -56.5,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m65",
   "x": 220.6,
   "y": -45.5,
   "kind": "minor"
  },
  {
   "id": "m66",
   "x": 262.2,
   "y": -26.3,
   "kind": "minor"
  },
  {
   "id": "m67",
   "x": 301.8,
   "y": 1.1,
   "kind": "minor"
  },
  {
   "id": "m68",
   "x": 338.1,
   "y": 36.5,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m69",
   "x": 370.0,
   "y": 79.3,
   "kind": "minor"
  },
  {
   "id": "m70",
   "x": 396.2,
   "y": 129.0,
   "kind": "minor"
  },
  {
   "id": "m71",
   "x": 415.8,
   "y": 184.8,
   "kind": "minor"
  },
  {
   "id": "m72",
   "x": 427.6,
   "y": 245.9,
   "kind": "notable"
  },
  {
   "id": "m73",
   "x": 71.0,
   "y": 12.0,
   "kind": "minor"
  },
  {
   "id": "m74",
   "x": 106.3,
   "y": 29.5,
   "kind": "minor"
  },
  {
   "id": "m75",
   "x": 138.3,
   "y": 54.4,
   "kind": "minor"
  },
  {
   "id": "m76",
   "x": 165.9,
   "y": 86.0,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m77",
   "x": 188.1,
   "y": 123.8,
   "kind": "minor"
  },
  {
   "id": "m78",
   "x": 204.0,
   "y": 166.8,
   "kind": "minor"
  },
  {
   "id": "m79",
   "x": 212.6,
   "y": 214.2,
   "kind": "minor"
  },
  {
   "id": "m80",
   "x": 213.3,
   "y": 264.9,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m81",
   "x": 205.6,
   "y": 317.7,
   "kind": "minor"
  },
  {
   "id": "m82",
   "x": 189.0,
   "y": 371.4,
   "kind": "minor"
  },
  {
   "id": "m83",
   "x": 163.3,
   "y": 424.7,
   "kind": "minor"
  },
  {
   "id": "m84",
   "x": 128.5,
   "y": 476.3,
   "kind": "notable"
  },
  {
   "id": "m85",
   "x": 41.7,
   "y": 58.7,
   "kind": "minor"
  },
  {
   "id": "m86",
   "x": 54.3,
   "y": 96.0,
   "kind": "minor"
  },
  {
   "id": "m87",
   "x": 59.3,
   "y": 136.2,
   "kind": "minor"
  },
  {
   "id": "m88",
   "x": 56.5,
   "y": 178.2,
   "kind": "medium",
   "ring": 187
  },
  {
   "id": "m89",
   "x": 45.5,
   "y": 220.6,
   "kind": "minor"
  },
  {
   "id": "m90",
   "x": 26.3,
   "y": 262.2,
   "kind": "minor"
  },
  {
   "id": "m91",
   "x": -1.1,
   "y": 301.8,
   "kind": "minor"
  },
  {
   "id": "m92",
   "x": -36.5,
   "y": 338.1,
   "kind": "medium",
   "ring": 342
  },
  {
   "id": "m93",
   "x": -79.3,
   "y": 370.0,
   "kind": "minor"
  },
  {
   "id": "m94",
   "x": -129.0,
   "y": 396.2,
   "kind": "minor"
  },
  {
   "id": "m95",
   "x": -184.8,
   "y": 415.8,
   "kind": "minor"
  },
  {
   "id": "m96",
   "x": -245.9,
   "y": 427.6,
   "kind": "notable"
  },
  {
   "id": "m97",
   "x": -116.8,
   "y": 146.0,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m98",
   "x": -143.1,
   "y": 120.4,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m99",
   "x": -163.8,
   "y": 90.2,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m100",
   "x": -185.9,
   "y": 20.7,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m101",
   "x": -186.3,
   "y": -16.0,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m102",
   "x": -179.6,
   "y": -52.0,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m103",
   "x": -146.0,
   "y": -116.8,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m104",
   "x": -120.4,
   "y": -143.1,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m105",
   "x": -90.2,
   "y": -163.8,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m106",
   "x": -20.7,
   "y": -185.9,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m107",
   "x": 16.0,
   "y": -186.3,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m108",
   "x": 52.0,
   "y": -179.6,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m109",
   "x": 116.8,
   "y": -146.0,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m110",
   "x": 143.1,
   "y": -120.4,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m111",
   "x": 163.8,
   "y": -90.2,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m112",
   "x": 185.9,
   "y": -20.7,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m113",
   "x": 186.3,
   "y": 16.0,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m114",
   "x": 179.6,
   "y": 52.0,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m115",
   "x": 146.0,
   "y": 116.8,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m116",
   "x": 120.4,
   "y": 143.1,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m117",
   "x": 90.2,
   "y": 163.8,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m118",
   "x": 20.7,
   "y": 185.9,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m119",
   "x": -16.0,
   "y": 186.3,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m120",
   "x": -52.0,
   "y": 179.6,
   "kind": "minor",
   "ring": 187
  },
  {
   "id": "m121",
   "x": -286.1,
   "y": 187.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m122",
   "x": -303.1,
   "y": 158.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m123",
   "x": -317.2,
   "y": 127.9,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m124",
   "x": -328.2,
   "y": 96.2,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m125",
   "x": -336.0,
   "y": 63.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m126",
   "x": -340.6,
   "y": 30.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m127",
   "x": -342.0,
   "y": -3.2,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m128",
   "x": -334.8,
   "y": -69.8,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m129",
   "x": -326.3,
   "y": -102.3,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m130",
   "x": -314.7,
   "y": -133.8,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m131",
   "x": -300.1,
   "y": -164.0,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m132",
   "x": -282.6,
   "y": -192.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m133",
   "x": -262.4,
   "y": -219.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m134",
   "x": -239.6,
   "y": -244.1,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m135",
   "x": -187.4,
   "y": -286.1,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m136",
   "x": -158.4,
   "y": -303.1,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m137",
   "x": -127.9,
   "y": -317.2,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m138",
   "x": -96.2,
   "y": -328.2,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m139",
   "x": -63.6,
   "y": -336.0,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m140",
   "x": -30.4,
   "y": -340.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m141",
   "x": 3.2,
   "y": -342.0,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m142",
   "x": 69.8,
   "y": -334.8,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m143",
   "x": 102.3,
   "y": -326.3,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m144",
   "x": 133.8,
   "y": -314.7,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m145",
   "x": 164.0,
   "y": -300.1,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m146",
   "x": 192.6,
   "y": -282.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m147",
   "x": 219.4,
   "y": -262.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m148",
   "x": 244.1,
   "y": -239.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m149",
   "x": 286.1,
   "y": -187.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m150",
   "x": 303.1,
   "y": -158.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m151",
   "x": 317.2,
   "y": -127.9,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m152",
   "x": 328.2,
   "y": -96.2,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m153",
   "x": 336.0,
   "y": -63.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m154",
   "x": 340.6,
   "y": -30.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m155",
   "x": 342.0,
   "y": 3.2,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m156",
   "x": 334.8,
   "y": 69.8,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m157",
   "x": 326.3,
   "y": 102.3,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m158",
   "x": 314.7,
   "y": 133.8,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m159",
   "x": 300.1,
   "y": 164.0,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m160",
   "x": 282.6,
   "y": 192.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m161",
   "x": 262.4,
   "y": 219.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m162",
   "x": 239.6,
   "y": 244.1,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m163",
   "x": 187.4,
   "y": 286.1,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m164",
   "x": 158.4,
   "y": 303.1,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m165",
   "x": 127.9,
   "y": 317.2,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m166",
   "x": 96.2,
   "y": 328.2,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m167",
   "x": 63.6,
   "y": 336.0,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m168",
   "x": 30.4,
   "y": 340.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m169",
   "x": -3.2,
   "y": 342.0,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m170",
   "x": -69.8,
   "y": 334.8,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m171",
   "x": -102.3,
   "y": 326.3,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m172",
   "x": -133.8,
   "y": 314.7,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m173",
   "x": -164.0,
   "y": 300.1,
   "kind": "notable",
   "ring": 342
  },
  {
   "id": "m174",
   "x": -192.6,
   "y": 282.6,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m175",
   "x": -219.4,
   "y": 262.4,
   "kind": "minor",
   "ring": 342
  },
  {
   "id": "m176",
   "x": -244.1,
   "y": 239.6,
   "kind": "minor",
   "ring": 342
  }
 ],
 "edges": [
  {
   "from": "m0",
   "to": "m1"
  },
  {
   "from": "m1",
   "to": "m2"
  },
  {
   "from": "m2",
   "to": "m3"
  },
  {
   "from": "m3",
   "to": "m4"
  },
  {
   "from": "m4",
   "to": "m5"
  },
  {
   "from": "m5",
   "to": "m6"
  },
  {
   "from": "m6",
   "to": "m7"
  },
  {
   "from": "m7",
   "to": "m8"
  },
  {
   "from": "m8",
   "to": "m9"
  },
  {
   "from": "m9",
   "to": "m10"
  },
  {
   "from": "m10",
   "to": "m11"
  },
  {
   "from": "m11",
   "to": "m12"
  },
  {
   "from": "m0",
   "to": "m13"
  },
  {
   "from": "m13",
   "to": "m14"
  },
  {
   "from": "m14",
   "to": "m15"
  },
  {
   "from": "m15",
   "to": "m16"
  },
  {
   "from": "m16",
   "to": "m17"
  },
  {
   "from": "m17",
   "to": "m18"
  },
  {
   "from": "m18",
   "to": "m19"
  },
  {
   "from": "m19",
   "to": "m20"
  },
  {
   "from": "m20",
   "to": "m21"
  },
  {
   "from": "m21",
   "to": "m22"
  },
  {
   "from": "m22",
   "to": "m23"
  },
  {
   "from": "m23",
   "to": "m24"
  },
  {
   "from": "m0",
   "to": "m25"
  },
  {
   "from": "m25",
   "to": "m26"
  },
  {
   "from": "m26",
   "to": "m27"
  },
  {
   "from": "m27",
   "to": "m28"
  },
  {
   "from": "m28",
   "to": "m29"
  },
  {
   "from": "m29",
   "to": "m30"
  },
  {
   "from": "m30",
   "to": "m31"
  },
  {
   "from": "m31",
   "to": "m32"
  },
  {
   "from": "m32",
   "to": "m33"
  },
  {
   "from": "m33",
   "to": "m34"
  },
  {
   "from": "m34",
   "to": "m35"
  },
  {
   "from": "m35",
   "to": "m36"
  },
  {
   "from": "m0",
   "to": "m37"
  },
  {
   "from": "m37",
   "to": "m38"
  },
  {
   "from": "m38",
   "to": "m39"
  },
  {
   "from": "m39",
   "to": "m40"
  },
  {
   "from": "m40",
   "to": "m41"
  },
  {
   "from": "m41",
   "to": "m42"
  },
  {
   "from": "m42",
   "to": "m43"
  },
  {
   "from": "m43",
   "to": "m44"
  },
  {
   "from": "m44",
   "to": "m45"
  },
  {
   "from": "m45",
   "to": "m46"
  },
  {
   "from": "m46",
   "to": "m47"
  },
  {
   "from": "m47",
   "to": "m48"
  },
  {
   "from": "m0",
   "to": "m49"
  },
  {
   "from": "m49",
   "to": "m50"
  },
  {
   "from": "m50",
   "to": "m51"
  },
  {
   "from": "m51",
   "to": "m52"
  },
  {
   "from": "m52",
   "to": "m53"
  },
  {
   "from": "m53",
   "to": "m54"
  },
  {
   "from": "m54",
   "to": "m55"
  },
  {
   "from": "m55",
   "to": "m56"
  },
  {
   "from": "m56",
   "to": "m57"
  },
  {
   "from": "m57",
   "to": "m58"
  },
  {
   "from": "m58",
   "to": "m59"
  },
  {
   "from": "m59",
   "to": "m60"
  },
  {
   "from": "m0",
   "to": "m61"
  },
  {
   "from": "m61",
   "to": "m62"
  },
  {
   "from": "m62",
   "to": "m63"
  },
  {
   "from": "m63",
   "to": "m64"
  },
  {
   "from": "m64",
   "to": "m65"
  },
  {
   "from": "m65",
   "to": "m66"
  },
  {
   "from": "m66",
   "to": "m67"
  },
  {
   "from": "m67",
   "to": "m68"
  },
  {
   "from": "m68",
   "to": "m69"
  },
  {
   "from": "m69",
   "to": "m70"
  },
  {
   "from": "m70",
   "to": "m71"
  },
  {
   "from": "m71",
   "to": "m72"
  },
  {
   "from": "m0",
   "to": "m73"
  },
  {
   "from": "m73",
   "to": "m74"
  },
  {
   "from": "m74",
   "to": "m75"
  },
  {
   "from": "m75",
   "to": "m76"
  },
  {
   "from": "m76",
   "to": "m77"
  },
  {
   "from": "m77",
   "to": "m78"
  },
  {
   "from": "m78",
   "to": "m79"
  },
  {
   "from": "m79",
   "to": "m80"
  },
  {
   "from": "m80",
   "to": "m81"
  },
  {
   "from": "m81",
   "to": "m82"
  },
  {
   "from": "m82",
   "to": "m83"
  },
  {
   "from": "m83",
   "to": "m84"
  },
  {
   "from": "m0",
   "to": "m85"
  },
  {
   "from": "m85",
   "to": "m86"
  },
  {
   "from": "m86",
   "to": "m87"
  },
  {
   "from": "m87",
   "to": "m88"
  },
  {
   "from": "m88",
   "to": "m89"
  },
  {
   "from": "m89",
   "to": "m90"
  },
  {
   "from": "m90",
   "to": "m91"
  },
  {
   "from": "m91",
   "to": "m92"
  },
  {
   "from": "m92",
   "to": "m93"
  },
  {
   "from": "m93",
   "to": "m94"
  },
  {
   "from": "m94",
   "to": "m95"
  },
  {
   "from": "m95",
   "to": "m96"
  },
  {
   "from": "m1",
   "to": "m13"
  },
  {
   "from": "m13",
   "to": "m25"
  },
  {
   "from": "m25",
   "to": "m37"
  },
  {
   "from": "m37",
   "to": "m49"
  },
  {
   "from": "m49",
   "to": "m61"
  },
  {
   "from": "m61",
   "to": "m73"
  },
  {
   "from": "m73",
   "to": "m85"
  },
  {
   "from": "m85",
   "to": "m1"
  },
  {
   "from": "m4",
   "to": "m97",
   "arc": 187
  },
  {
   "from": "m97",
   "to": "m98",
   "arc": 187
  },
  {
   "from": "m98",
   "to": "m99",
   "arc": 187
  },
  {
   "from": "m99",
   "to": "m16",
   "arc": 187
  },
  {
   "from": "m16",
   "to": "m100",
   "arc": 187
  },
  {
   "from": "m100",
   "to": "m101",
   "arc": 187
  },
  {
   "from": "m101",
   "to": "m102",
   "arc": 187
  },
  {
   "from": "m102",
   "to": "m28",
   "arc": 187
  },
  {
   "from": "m28",
   "to": "m103",
   "arc": 187
  },
  {
   "from": "m103",
   "to": "m104",
   "arc": 187
  },
  {
   "from": "m104",
   "to": "m105",
   "arc": 187
  },
  {
   "from": "m105",
   "to": "m40",
   "arc": 187
  },
  {
   "from": "m40",
   "to": "m106",
   "arc": 187
  },
  {
   "from": "m106",
   "to": "m107",
   "arc": 187
  },
  {
   "from": "m107",
   "to": "m108",
   "arc": 187
  },
  {
   "from": "m108",
   "to": "m52",
   "arc": 187
  },
  {
   "from": "m52",
   "to": "m109",
   "arc": 187
  },
  {
   "from": "m109",
   "to": "m110",
   "arc": 187
  },
  {
   "from": "m110",
   "to": "m111",
   "arc": 187
  },
  {
   "from": "m111",
   "to": "m64",
   "arc": 187
  },
  {
   "from": "m64",
   "to": "m112",
   "arc": 187
  },
  {
   "from": "m112",
   "to": "m113",
   "arc": 187
  },
  {
   "from": "m113",
   "to": "m114",
   "arc": 187
  },
  {
   "from": "m114",
   "to": "m76",
   "arc": 187
  },
  {
   "from": "m76",
   "to": "m115",
   "arc": 187
  },
  {
   "from": "m115",
   "to": "m116",
   "arc": 187
  },
  {
   "from": "m116",
   "to": "m117",
   "arc": 187
  },
  {
   "from": "m117",
   "to": "m88",
   "arc": 187
  },
  {
   "from": "m88",
   "to": "m118",
   "arc": 187
  },
  {
   "from": "m118",
   "to": "m119",
   "arc": 187
  },
  {
   "from": "m119",
   "to": "m120",
   "arc": 187
  },
  {
   "from": "m120",
   "to": "m4",
   "arc": 187
  },
  {
   "from": "m8",
   "to": "m121",
   "arc": 342
  },
  {
   "from": "m121",
   "to": "m122",
   "arc": 342
  },
  {
   "from": "m122",
   "to": "m123",
   "arc": 342
  },
  {
   "from": "m123",
   "to": "m124",
   "arc": 342
  },
  {
   "from": "m124",
   "to": "m125",
   "arc": 342
  },
  {
   "from": "m125",
   "to": "m126",
   "arc": 342
  },
  {
   "from": "m126",
   "to": "m127",
   "arc": 342
  },
  {
   "from": "m127",
   "to": "m20",
   "arc": 342
  },
  {
   "from": "m20",
   "to": "m128",
   "arc": 342
  },
  {
   "from": "m128",
   "to": "m129",
   "arc": 342
  },
  {
   "from": "m129",
   "to": "m130",
   "arc": 342
  },
  {
   "from": "m130",
   "to": "m131",
   "arc": 342
  },
  {
   "from": "m131",
   "to": "m132",
   "arc": 342
  },
  {
   "from": "m132",
   "to": "m133",
   "arc": 342
  },
  {
   "from": "m133",
   "to": "m134",
   "arc": 342
  },
  {
   "from": "m134",
   "to": "m32",
   "arc": 342
  },
  {
   "from": "m32",
   "to": "m135",
   "arc": 342
  },
  {
   "from": "m135",
   "to": "m136",
   "arc": 342
  },
  {
   "from": "m136",
   "to": "m137",
   "arc": 342
  },
  {
   "from": "m137",
   "to": "m138",
   "arc": 342
  },
  {
   "from": "m138",
   "to": "m139",
   "arc": 342
  },
  {
   "from": "m139",
   "to": "m140",
   "arc": 342
  },
  {
   "from": "m140",
   "to": "m141",
   "arc": 342
  },
  {
   "from": "m141",
   "to": "m44",
   "arc": 342
  },
  {
   "from": "m44",
   "to": "m142",
   "arc": 342
  },
  {
   "from": "m142",
   "to": "m143",
   "arc": 342
  },
  {
   "from": "m143",
   "to": "m144",
   "arc": 342
  },
  {
   "from": "m144",
   "to": "m145",
   "arc": 342
  },
  {
   "from": "m145",
   "to": "m146",
   "arc": 342
  },
  {
   "from": "m146",
   "to": "m147",
   "arc": 342
  },
  {
   "from": "m147",
   "to": "m148",
   "arc": 342
  },
  {
   "from": "m148",
   "to": "m56",
   "arc": 342
  },
  {
   "from": "m56",
   "to": "m149",
   "arc": 342
  },
  {
   "from": "m149",
   "to": "m150",
   "arc": 342
  },
  {
   "from": "m150",
   "to": "m151",
   "arc": 342
  },
  {
   "from": "m151",
   "to": "m152",
   "arc": 342
  },
  {
   "from": "m152",
   "to": "m153",
   "arc": 342
  },
  {
   "from": "m153",
   "to": "m154",
   "arc": 342
  },
  {
   "from": "m154",
   "to": "m155",
   "arc": 342
  },
  {
   "from": "m155",
   "to": "m68",
   "arc": 342
  },
  {
   "from": "m68",
   "to": "m156",
   "arc": 342
  },
  {
   "from": "m156",
   "to": "m157",
   "arc": 342
  },
  {
   "from": "m157",
   "to": "m158",
   "arc": 342
  },
  {
   "from": "m158",
   "to": "m159",
   "arc": 342
  },
  {
   "from": "m159",
   "to": "m160",
   "arc": 342
  },
  {
   "from": "m160",
   "to": "m161",
   "arc": 342
  },
  {
   "from": "m161",
   "to": "m162",
   "arc": 342
  },
  {
   "from": "m162",
   "to": "m80",
   "arc": 342
  },
  {
   "from": "m80",
   "to": "m163",
   "arc": 342
  },
  {
   "from": "m163",
   "to": "m164",
   "arc": 342
  },
  {
   "from": "m164",
   "to": "m165",
   "arc": 342
  },
  {
   "from": "m165",
   "to": "m166",
   "arc": 342
  },
  {
   "from": "m166",
   "to": "m167",
   "arc": 342
  },
  {
   "from": "m167",
   "to": "m168",
   "arc": 342
  },
  {
   "from": "m168",
   "to": "m169",
   "arc": 342
  },
  {
   "from": "m169",
   "to": "m92",
   "arc": 342
  },
  {
   "from": "m92",
   "to": "m170",
   "arc": 342
  },
  {
   "from": "m170",
   "to": "m171",
   "arc": 342
  },
  {
   "from": "m171",
   "to": "m172",
   "arc": 342
  },
  {
   "from": "m172",
   "to": "m173",
   "arc": 342
  },
  {
   "from": "m173",
   "to": "m174",
   "arc": 342
  },
  {
   "from": "m174",
   "to": "m175",
   "arc": 342
  },
  {
   "from": "m175",
   "to": "m176",
   "arc": 342
  },
  {
   "from": "m176",
   "to": "m8",
   "arc": 342
  }
 ]
};
