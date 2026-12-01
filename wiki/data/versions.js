/* LOOTANIA Wiki 資料版本清單
 * 新增版本：把資料放進 data/<資料夾>/，在 versions 最前面加一筆，並把 latest 改成新版本名稱。
 * version 要和天賦模擬的天賦版本名稱完全相同（例如 "LOOTANIA Beta v 0.10.5"），天賦模擬才會抓到對應資料；
 * 找不到同名版本時，天賦模擬會改用 latest。
 */
window.LOOTANIA_VERSIONS = {
  "latest": "LOOTANIA S1",
  "versions": [
    {
      "version": "LOOTANIA S1",
      "dir": "s1",
      "note": ""
    },
    {
      "version": "LOOTANIA Beta v 0.11.5",
      "dir": "v0.11.0",
      "note": "",
      "aliases": ["LOOTANIA Beta v 0.11.0", "LOOTANIA Beta v 0.11.1", "LOOTANIA Beta v 0.11.2", "LOOTANIA Beta v 0.11.3", "LOOTANIA Beta v 0.11.4" ]
    },
    {
      "version": "LOOTANIA Beta v 0.10.5",
      "dir": "v0.10.5",
      "note": ""
    }
  ]
};
