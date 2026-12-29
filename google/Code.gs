/* Cá Nhân: phần chạy trên Google của bạn.
   Lưu dữ liệu vào một Google Sheet riêng, ghi nhắc vào Google Calendar, lấy tỷ giá Vietcombank.
   Cài lần đầu: chọn hàm caiDat rồi bấm Chạy. Mã bí mật hiện ở Nhật ký thực thi, không nằm trong file này. */
var PHIEN = 1, MUI = 'Asia/Ho_Chi_Minh';

function caiDat() {
  var P = PropertiesService.getScriptProperties();
  if (!P.getProperty('SHEET')) {
    var ss = SpreadsheetApp.create('Cá Nhân (dữ liệu, đừng sửa tay)');
    P.setProperty('SHEET', ss.getId());
  }
  bang('DuLieu'); bang('Lich'); lich().setName('Cá Nhân');
  SpreadsheetApp.openById(P.getProperty('SHEET')).rename('Cá Nhân (dữ liệu, đừng sửa tay)');
  if (!P.getProperty('KEY')) P.setProperty('KEY', maMoi());
  Logger.log('Mã bí mật: ' + P.getProperty('KEY'));
  Logger.log('File dữ liệu: ' + SpreadsheetApp.openById(P.getProperty('SHEET')).getUrl());
}

/* Lộ mã thì chạy hàm này. Mọi máy phải nhập mã mới. */
function doiMaBiMat() {
  PropertiesService.getScriptProperties().setProperty('KEY', maMoi());
  Logger.log('Mã bí mật mới: ' + PropertiesService.getScriptProperties().getProperty('KEY'));
}

function maMoi() { return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''); }

function doGet() { return ra({ ok: false, loi: 'Đây là phần máy chủ của app Cá Nhân.' }); }

function doPost(e) {
  try {
    var q = JSON.parse(e.postData.contents), ma = PropertiesService.getScriptProperties().getProperty('KEY');
    if (!ma) return ra({ ok: false, loi: 'Chưa chạy hàm caiDat trong Apps Script.' });
    if (typeof q.key !== 'string' || !bangNhau(q.key, ma)) return ra({ ok: false, sai: true, loi: 'Mã bí mật không đúng.' });
    if (q.a === 'dongbo') return ra(dongBo(Number(q.tu) || 0, q.ds || []));
    if (q.a === 'lich') return ra(ghiLich(q.ds || []));
    if (q.a === 'tygia') return ra(tyGia());
    return ra({ ok: false, loi: 'Yêu cầu lạ. Có thể Code.gs đang là bản cũ.' });
  } catch (er) { return ra({ ok: false, loi: String(er && er.message || er) }); }
}

function ra(o) { o.phien = PHIEN; return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function bangNhau(a, b) {
  var x = a.length ^ b.length;
  for (var i = 0; i < b.length; i++) x |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return x === 0;
}

var COT = { DuLieu: ['id', 'loai', 'noi_dung', 'sua_luc', 'da_xoa', 'so_ban'], Lich: ['ma', 'su_kien', 'dau_van', 'bat_dau'] };
function bang(ten) {
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')), s = ss.getSheetByName(ten);
  if (!s) { s = ss.insertSheet(ten); s.getRange(1, 1, s.getMaxRows(), COT[ten].length).setNumberFormat('@'); s.getRange(1, 1, 1, COT[ten].length).setValues([COT[ten]]); s.setFrozenRows(1); }
  return s;
}
function doc(s, n) { var c = s.getLastRow() - 1; return c > 0 ? s.getRange(2, 1, c, n).getValues() : []; }

/* ---------- Dữ liệu: mỗi mục một dòng, bản sửa sau thắng. Xóa chỉ đánh dấu, nội dung cũ vẫn còn trong Sheet. ---------- */
function dongBo(tu, ds) {
  if (ds.length > 500) return { ok: false, loi: 'Gửi quá 500 mục một lần.' };
  for (var i = 0; i < ds.length; i++) {
    var k = ds[i];
    if (!k || !/^[a-z0-9_]{2,20}$/i.test(k.id) || !/^[a-z]{1,8}$/.test(k.l) || typeof k.j !== 'string' || k.j.charAt(0) !== '{' || k.j.length > 45000 || !(Number(k.s) > 0)) return { ok: false, loi: 'Có mục không hợp lệ hoặc quá dài.' };
  }
  var khoa = LockService.getScriptLock();
  if (!khoa.tryLock(20000)) return { ok: false, loi: 'Google đang bận, app sẽ thử lại.' };
  try {
    var s = bang('DuLieu'), R = doc(s, 6), o = {}, ban = 0, moi = [], tra = {};
    R.forEach(function (r, i) { o[r[0]] = i; ban = Math.max(ban, Number(r[5]) || 0); });
    var truoc = ban;
    ds.forEach(function (k) {
      var i = o[k.id], cu = i === undefined ? null : R[i];
      if (cu && Number(cu[3]) > Number(k.s)) { tra[k.id] = 1; return; }
      // khóa của Ngăn khóa: không cho máy khác tạo khóa mới đè lên khóa đang dùng, vì sẽ mất hết nội dung đã mã hóa
      if (cu && k.id === 'khoa' && !k.x && String(cu[4]) !== '1' && JSON.parse(cu[2]).id !== JSON.parse(k.j).id) { tra[k.id] = 1; return; }
      var r = [k.id, k.l, k.j, String(Number(k.s)), k.x ? '1' : '', String(++ban)];
      if (cu) { R[i] = r; s.getRange(i + 2, 1, 1, 6).setNumberFormat('@').setValues([r]); }
      else { o[k.id] = R.length; R.push(r); moi.push(r); }
    });
    if (moi.length) {
      var d = s.getLastRow() + 1;
      if (d + moi.length > s.getMaxRows()) s.insertRowsAfter(s.getMaxRows(), moi.length + 200);
      s.getRange(d, 1, moi.length, 6).setNumberFormat('@').setValues(moi);
    }
    SpreadsheetApp.flush();
    return { ok: true, ban: ban, truoc: truoc, ds: R.filter(function (r) { return Number(r[5]) > tu || tra[r[0]]; }).map(function (r) {
      return { id: String(r[0]), l: String(r[1]), j: String(r[2]), s: Number(r[3]), x: String(r[4]) === '1' ? 1 : 0 };
    }) };
  } finally { khoa.releaseLock(); }
}

/* ---------- Nhắc qua Google Calendar: lịch riêng tên Cá Nhân, app gửi cả danh sách, ở đây chỉ sửa chỗ khác ---------- */
function lich() {
  var P = PropertiesService.getScriptProperties(), id = P.getProperty('LICH'), c = id && CalendarApp.getCalendarById(id);
  if (!c) {   // chưa có hoặc bạn đã xóa lịch: tạo lại, bỏ sổ cũ
    c = CalendarApp.createCalendar('Cá Nhân', { timeZone: MUI, color: CalendarApp.Color.YELLOW });
    P.setProperty('LICH', c.getId());
    var s = bang('Lich'); if (s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, 4).clearContent();
  }
  return c;
}
function ghiLich(ds) {
  if (ds.length > 400) return { ok: false, loi: 'Quá 400 lời nhắc.' };
  var khoa = LockService.getUserLock();
  if (!khoa.tryLock(1000)) return { ok: true, con: 1, ban: true };
  try {
    var het = Date.now() + 200000, c = lich(), s = bang('Lich'), so = {}, can = {}, con = 0, doi = 0, nay = Date.now();
    doc(s, 4).forEach(function (r) { if (r[0]) so[r[0]] = [String(r[1]), String(r[2]), Number(r[3])]; });
    var soCu = Object.keys(so).length;
    try {
      ds.forEach(function (n) { can[n.k] = 1; });
      Object.keys(so).forEach(function (k) {
        if (can[k]) return;
        if (so[k][2] > nay) { if (Date.now() > het) { con++; return; } xoaSk(c, so[k][0]); doi++; }
        delete so[k];   // mốc đã qua thì để nguyên trong lịch làm nhật ký
      });
      ds.forEach(function (n) {
        var dau = [n.d, n.g, n.ten, (n.p || []).join(',')].join('|'), cu = so[n.k];
        if (cu && cu[1] === dau) return;
        if (Date.now() > het) { con++; return; }
        var a = new Date(n.d + 'T' + n.g + ':00+07:00'); if (isNaN(a.getTime())) return;
        if (cu) { xoaSk(c, cu[0]); delete so[n.k]; }
        var ev = c.createEvent(String(n.ten).slice(0, 200), a, new Date(a.getTime() + 15 * 60000));
        so[n.k] = [ev.getId(), dau, a.getTime()]; doi++;
        ev.removeAllReminders(); (n.p || []).slice(0, 5).forEach(function (p) { ev.addPopupReminder(p); });
      });
    } finally {
      if (doi || Object.keys(so).length !== soCu) {
        if (s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, 4).clearContent();
        var V = Object.keys(so).map(function (k) { return [k, so[k][0], so[k][1], String(so[k][2])]; });
        if (V.length) {
          if (V.length + 1 > s.getMaxRows()) s.insertRowsAfter(s.getMaxRows(), V.length + 50);
          s.getRange(2, 1, V.length, 4).setNumberFormat('@').setValues(V);
        }
      }
    }
    return { ok: true, con: con, doi: doi };
  } finally { khoa.releaseLock(); }
}
function xoaSk(c, id) { var e = c.getEventById(id); if (e) try { e.deleteEvent(); } catch (er) { } }   // bạn đã tự xóa trong lịch thì thôi

/* ---------- Tỷ giá Vietcombank, giữ lại 1 giờ ---------- */
function tyGia() {
  var K = CacheService.getScriptCache(), cu = K.get('tg'); if (cu) return JSON.parse(cu);
  var x = UrlFetchApp.fetch('https://portal.vietcombank.com.vn/Usercontrols/TVPortal.TyGia/pXML.aspx', { muteHttpExceptions: true });
  if (x.getResponseCode() !== 200) return { ok: false, loi: 'Vietcombank trả lỗi ' + x.getResponseCode() };
  var t = x.getContentText(), ds = {}, m, re = /CurrencyCode="([A-Z]{3})"[^>]*?Buy="([^"]*)"\s+Transfer="([^"]*)"\s+Sell="([^"]*)"/g, so = function (s) { return Number(s.replace(/,/g, '')) || 0; };
  while ((m = re.exec(t))) ds[m[1]] = [so(m[2]), so(m[3]), so(m[4])];
  if (!ds.USD) return { ok: false, loi: 'Không đọc được bảng tỷ giá.' };
  var o = { ok: true, luc: (/<DateTime>([^<]*)/.exec(t) || [])[1] || '', ds: ds };
  K.put('tg', JSON.stringify(o), 3600); return o;
}
