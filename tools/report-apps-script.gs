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
 *
 * 回報管理畫面：重新整理試算表後，上方選單會出現「路塔回報 → 開啟回報管理」（第一次使用需授權）。
 *   可以看所有回報與截圖，處理好的按「已處理」會刪除該列與它的截圖（截圖移到雲端硬碟垃圾桶，30 天內可還原）。
 *   管理畫面只在試算表裡開啟，只有能編輯這份試算表的人看得到；更新這部分不需要重新部署。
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

/* ---------- 回報管理畫面（試算表選單 → 開啟回報管理） ---------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('路塔回報').addItem('開啟回報管理', 'openManager').addToUi();
}

function openManager() {
  var html = HtmlService.createHtmlOutput(MANAGER_HTML).setWidth(960).setHeight(680);
  SpreadsheetApp.getUi().showModelessDialog(html, '路塔錯誤回報管理');
}

function fileIds_(cell) {
  var out = [], re = /\/d\/([\w-]{20,})/g, m;
  while ((m = re.exec(String(cell || '')))) out.push(m[1]);
  return out;
}

// 列出所有回報（新的在前）
function listReports() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues(), out = [];
  for (var i = 0; i < v.length; i++) {
    var r = v[i], t = r[0] instanceof Date ? r[0] : null;
    if (!t && !r[5]) continue;
    var imgCell = String(r[9] || '');
    out.push({
      row: i + 2, ms: t ? t.getTime() : 0,
      time: t ? Utilities.formatDate(t, Session.getScriptTimeZone(), 'yyyy/MM/dd HH:mm') : String(r[0] || ''),
      version: String(r[1] || ''), id: String(r[2] || ''), name: String(r[3] || ''), type: String(r[4] || ''),
      text: String(r[5] || ''), contact: String(r[6] || ''), lang: String(r[7] || ''), page: String(r[8] || ''),
      images: fileIds_(imgCell), imageNote: /圖片儲存失敗/.test(imgCell) ? imgCell : ''
    });
  }
  return out.reverse();
}

// 讀取截圖（只限截圖資料夾裡的檔案）
function getImage(fileId) {
  if (!/^[\w-]{20,}$/.test(String(fileId))) throw new Error('檔案編號不正確');
  var f = DriveApp.getFileById(fileId), parents = f.getParents(), ok = false;
  while (parents.hasNext()) if (parents.next().getName() === IMAGE_FOLDER) ok = true;
  if (!ok) throw new Error('不是回報截圖');
  var b = f.getBlob();
  return { url: f.getUrl(), data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}

// 已處理：刪除該列，並把它的截圖移到垃圾桶。用時間核對是同一筆，避免刪錯列。
function resolveReport(row, ms) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sh) throw new Error('找不到「' + SHEET_NAME + '」工作表');
    var match = function (r) { var t = sh.getRange(r, 1).getValue(); return t instanceof Date && t.getTime() === ms; };
    if (!(row >= 2 && row <= sh.getLastRow() && match(row))) {
      row = 0;
      var col = sh.getLastRow() >= 2 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues() : [];
      for (var i = 0; i < col.length; i++) if (col[i][0] instanceof Date && col[i][0].getTime() === ms) { row = i + 2; break; }
      if (!row) throw new Error('找不到這筆回報（可能已被刪除），請重新整理');
    }
    var ids = fileIds_(sh.getRange(row, HEADERS.length).getValue()), trashed = 0;
    for (var j = 0; j < ids.length; j++) { try { DriveApp.getFileById(ids[j]).setTrashed(true); trashed++; } catch (e) {} }
    sh.deleteRow(row);
    return { ok: true, trashed: trashed };
  } finally { lock.releaseLock(); }
}

var MANAGER_HTML = String.raw`<!doctype html><html><head><meta charset="utf-8"><base target="_blank">
<style>
body{margin:0;font:13px/1.5 "Noto Sans TC",system-ui,sans-serif;color:#222;background:#f6f6f6}
.top{position:sticky;top:0;z-index:2;display:flex;gap:8px;align-items:center;padding:10px 12px;background:#fff;border-bottom:1px solid #ddd}
.top b{font-size:14px}.top input{flex:1;padding:5px 8px;border:1px solid #ccc;border-radius:4px;font:inherit}
.top select{padding:4px;border:1px solid #ccc;border-radius:4px;font:inherit}
button{font:inherit;padding:4px 10px;border:1px solid #bbb;border-radius:4px;background:#fff;cursor:pointer}
button:hover{border-color:#888}button:disabled{opacity:.5;cursor:default}
#list{padding:10px 12px;display:flex;flex-direction:column;gap:10px}
.card{background:#fff;border:1px solid #ddd;border-radius:6px;padding:10px 12px}
.meta{color:#777;font-size:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.type{background:#fde9d9;color:#a14a10;border-radius:3px;padding:0 6px}
.it{margin:4px 0;font-weight:600}.it a{color:#1a5fb4;text-decoration:none;font-weight:400;margin-left:6px}
.text{white-space:pre-wrap;margin:4px 0}.contact{color:#555;font-size:12px}
.imgs{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.imgs a{display:block;width:150px;height:110px;border:1px solid #ddd;border-radius:4px;overflow:hidden;background:#eee;color:#888;font-size:11px;text-align:center;line-height:110px}
.imgs img{width:100%;height:100%;object-fit:contain;background:#222}
.warn{color:#b3261e;font-size:12px}
.act{display:flex;justify-content:flex-end;gap:8px;margin-top:6px}
.del.armed{background:#b3261e;color:#fff;border-color:#b3261e}
.empty{color:#888;text-align:center;padding:40px 0}
#msg{font-size:12px;color:#777}
</style></head><body>
<div class="top"><b>回報</b><span id="cnt"></span><input id="q" placeholder="搜尋名稱、編號、說明…"><select id="ft"><option value="">全部類型</option></select><button id="reload" type="button">重新整理</button><span id="msg"></span></div>
<div id="list"><div class="empty">讀取中…</div></div>
<script>
var all = [], imgCache = {};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function setMsg(t){document.getElementById('msg').textContent=t||'';}
function load(done){if(!done)setMsg('讀取中…');google.script.run.withSuccessHandler(function(r){all=r||[];fillTypes();render();setMsg(done||'');}).withFailureHandler(function(e){setMsg('讀取失敗：'+e.message);}).listReports();}
function fillTypes(){var sel=document.getElementById('ft'),cur=sel.value,ts=[];all.forEach(function(r){if(r.type&&ts.indexOf(r.type)<0)ts.push(r.type);});
  sel.innerHTML='<option value="">全部類型</option>'+ts.map(function(t){return '<option>'+esc(t)+'</option>';}).join('');sel.value=ts.indexOf(cur)>=0?cur:'';}
function render(){
  var q=document.getElementById('q').value.trim().toLowerCase(),ft=document.getElementById('ft').value;
  var rs=all.filter(function(r){return(!ft||r.type===ft)&&(!q||[r.name,r.id,r.text,r.contact,r.version].join(' ').toLowerCase().indexOf(q)>=0);});
  document.getElementById('cnt').textContent=rs.length+(rs.length!==all.length?' / '+all.length:'')+' 筆';
  var L=document.getElementById('list');
  if(!rs.length){L.innerHTML='<div class="empty">'+(all.length?'沒有符合的回報':'目前沒有回報 🎉')+'</div>';return;}
  L.innerHTML=rs.map(function(r){
    return '<div class="card" data-row="'+r.row+'" data-ms="'+r.ms+'"><div class="meta"><span>'+esc(r.time)+'</span><span>'+esc(r.version)+'</span>'+(r.type?'<span class="type">'+esc(r.type)+'</span>':'')+(r.lang?'<span>'+esc(r.lang)+'</span>':'')+'</div>'
     +'<div class="it">'+(r.id?esc(r.name)+'（'+esc(r.id)+'）':'一般回報')+(r.page&&/^https?:/.test(r.page)?'<a href="'+esc(r.page)+'">開啟頁面 ↗</a>':'')+'</div>'
     +'<div class="text">'+esc(r.text)+'</div>'+(r.contact?'<div class="contact">聯絡：'+esc(r.contact)+'</div>':'')
     +(r.images.length?'<div class="imgs">'+r.images.map(function(id){return '<a data-img="'+esc(id)+'" href="https://drive.google.com/file/d/'+esc(id)+'/view">載入中…</a>';}).join('')+'</div>':'')
     +(r.imageNote?'<div class="warn">'+esc(r.imageNote)+'</div>':'')
     +'<div class="act"><button type="button" class="del">已處理（刪除）</button></div></div>';}).join('');
  L.querySelectorAll('a[data-img]').forEach(loadImg);}
function loadImg(a){var id=a.getAttribute('data-img');
  if(imgCache[id]){a.innerHTML='<img src="'+imgCache[id]+'" alt="">';return;}
  google.script.run.withSuccessHandler(function(r){imgCache[id]=r.data;a.innerHTML='<img src="'+r.data+'" alt="">';}).withFailureHandler(function(){a.textContent='無法讀取（可能已刪除）';}).getImage(id);}
document.getElementById('list').addEventListener('click',function(e){
  var b=e.target.closest('button.del');if(!b)return;var card=b.closest('.card');
  if(!b.classList.contains('armed')){b.classList.add('armed');b.textContent='確定刪除？';setTimeout(function(){if(b.isConnected&&!b.disabled){b.classList.remove('armed');b.textContent='已處理（刪除）';}},4000);return;}
  b.disabled=true;b.textContent='刪除中…';
  var row=+card.getAttribute('data-row'),ms=+card.getAttribute('data-ms');
  google.script.run.withSuccessHandler(function(r){load('已刪除'+(r.trashed?'，截圖 '+r.trashed+' 張已移到垃圾桶':''));})
    .withFailureHandler(function(err){setMsg('刪除失敗：'+err.message);b.disabled=false;b.classList.remove('armed');b.textContent='已處理（刪除）';load();}).resolveReport(row,ms);});
document.getElementById('q').addEventListener('input',render);
document.getElementById('ft').addEventListener('change',render);
document.getElementById('reload').addEventListener('click',function(){load();});
load();
</script></body></html>`;

