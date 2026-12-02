/**
 * LOOTANIA Wiki 資料錯誤回報：接收網站送出的回報，寫進這份 Google 試算表。
 *
 * 設定步驟（只要做一次）：
 * 1. 開啟回報用的試算表 → 擴充功能 → Apps Script。
 * 2. 把這個檔案的內容整個貼上（取代原本的 Code.gs），按儲存。
 * 3. 部署 → 新增部署作業 → 類型選「網頁應用程式」：
 *      執行身分：我
 *      誰可以存取：所有人
 *    按「部署」，依畫面授權，複製產生的「網頁應用程式網址」（https://script.google.com/macros/s/…/exec）。
 * 4. 把網址填進 wiki/data/report.js 的 endpoint，push 後網站就會出現「回報」按鈕。
 *
 * 之後修改這個程式碼時：部署 → 管理部署作業 → 編輯 → 版本選「新版本」→ 部署（網址不變）。
 * 回報寫在名為「回報」的工作表（不存在會自動建立）；修正完成後直接刪除該列即可。
 */
var SHEET_NAME = '回報';
var HEADERS = ['時間', '資料版本', '項目編號', '項目名稱', '錯誤類型', '說明', '聯絡方式', '語言', '頁面網址'];
var TYPES = ['數值錯誤', '說明文字錯誤', '翻譯錯誤', '圖示錯誤', '缺少資料', '其他'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var text = clip(d.text, 1000);
    if (!text) return out('empty');
    lock.waitLock(10000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
    sh.appendRow([
      new Date(),
      clip(d.version, 60),
      clip(d.id, 20),
      clip(d.name, 80),
      TYPES.indexOf(d.type) >= 0 ? d.type : '其他',
      text,
      clip(d.contact, 100),
      clip(d.lang, 5),
      clip(d.page, 300)
    ]);
    return out('ok');
  } catch (err) {
    return out('error');
  } finally {
    try { lock.releaseLock(); } catch (err) {}
  }
}

// 開頭是 = + - @ 的文字加上 '，避免被試算表當成公式執行
function clip(v, n) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(status) {
  return ContentService.createTextOutput(JSON.stringify({ status: status })).setMimeType(ContentService.MimeType.JSON);
}
