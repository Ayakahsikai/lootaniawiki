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
 *   這一版新增截圖上傳（會用到 Google 雲端硬碟）：貼上程式後，先在上方函式選單選「authorizeDrive」按「執行」，
 *   依畫面授權（進階 → 前往（不安全）→ 允許），再重新部署「新版本」。沒有授權雲端硬碟時，回報仍會寫入，
 *   但「圖片」欄會顯示「圖片儲存失敗」。
 * 回報寫在名為「回報」的工作表（不存在會自動建立）；修正完成後直接刪除該列即可。
 * 截圖存在雲端硬碟的「路塔錯誤回報圖片」資料夾（只有你看得到），「圖片」欄是檔案連結；不需要時可一併刪除。
 */
var SHEET_NAME = '回報';
var HEADERS = ['時間', '資料版本', '項目編號', '項目名稱', '錯誤類型', '說明', '聯絡方式', '語言', '頁面網址', '圖片'];
var IMAGE_FOLDER = '路塔錯誤回報圖片';
var MAX_IMAGES = 3, MAX_IMAGE_BYTES = 5 * 1024 * 1024;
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
    else if (sh.getRange(1, HEADERS.length).getValue() !== HEADERS[HEADERS.length - 1]) sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);   // 舊表頭補上新欄位
    var links;
    try { links = saveImages(d.images, clip(d.id, 20)); }
    catch (err) { links = ['圖片儲存失敗：' + String(err && err.message || err).slice(0, 200)]; }   // 圖片失敗也要留下文字回報
    sh.appendRow([
      new Date(),
      clip(d.version, 60),
      clip(d.id, 20),
      clip(d.name, 80),
      TYPES.indexOf(d.type) >= 0 ? d.type : '其他',
      text,
      clip(d.contact, 100),
      clip(d.lang, 5),
      clip(d.page, 300),
      links.join('\n')
    ]);
    var bad = links.filter(function (x) { return /^圖片儲存失敗/.test(x); });
    return out('ok', { images: links.length - bad.length, imageError: bad.length ? bad[0] : '' });
  } catch (err) {
    return out('error', { message: String(err && err.message || err).slice(0, 200) });
  } finally {
    try { lock.releaseLock(); } catch (err) {}
  }
}

// 截圖：只接受 data:image/png|jpeg|webp|gif;base64，最多 3 張、每張 5MB，存進雲端硬碟資料夾，回傳檔案連結
function saveImages(list, id) {
  if (!Array.isArray(list) || !list.length) return [];
  var it = DriveApp.getFoldersByName(IMAGE_FOLDER), folder = it.hasNext() ? it.next() : DriveApp.createFolder(IMAGE_FOLDER);
  var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss'), out = [];
  for (var i = 0; i < list.length && out.length < MAX_IMAGES; i++) {
    var m = /^data:(image\/(png|jpeg|webp|gif));base64,([A-Za-z0-9+\/=]+)$/.exec(String(list[i] || ''));
    if (!m) continue;
    var bytes = Utilities.base64Decode(m[3]);
    if (!bytes.length || bytes.length > MAX_IMAGE_BYTES) continue;
    var name = stamp + (id ? '-' + id.replace(/[^\w-]/g, '') : '') + '-' + (out.length + 1) + '.' + (m[2] === 'jpeg' ? 'jpg' : m[2]);
    out.push(folder.createFile(Utilities.newBlob(bytes, m[1], name)).getUrl());
  }
  return out;
}

// 在編輯器手動執行一次，授權雲端硬碟（建立截圖資料夾）
function authorizeDrive() {
  var it = DriveApp.getFoldersByName(IMAGE_FOLDER), folder = it.hasNext() ? it.next() : DriveApp.createFolder(IMAGE_FOLDER);
  Logger.log('雲端硬碟已授權，截圖資料夾：' + folder.getUrl());
}

// 開頭是 = + - @ 的文字加上 '，避免被試算表當成公式執行
function clip(v, n) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(status, extra) {
  var o = extra || {}; o.status = status; o.version = 3;
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
