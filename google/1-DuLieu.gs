/**
 * @OnlyCurrentDoc
 */
/* Góc Riêng, phần 1: lưu dữ liệu vào chính Google Sheet chứa đoạn code này.
   Phải mở từ trong file Sheet: Tiện ích mở rộng > Apps Script. Chỉ xin quyền với đúng file đó.
   Cài lần đầu: chọn hàm caiDat rồi bấm Chạy. Mã bí mật hiện ở Nhật ký thực thi, không nằm trong file này. */
var PHIEN = 2;

function caiDat() {
  var P = PropertiesService.getScriptProperties();
  bang('DuLieu');
  if (!P.getProperty('KEY')) P.setProperty('KEY', maMoi());
  Logger.log('Mã bí mật: ' + P.getProperty('KEY'));
}

/* Lộ mã thì chạy hàm này. Mọi máy phải nhập mã mới. */
function doiMaBiMat() {
  PropertiesService.getScriptProperties().setProperty('KEY', maMoi());
  Logger.log('Mã bí mật mới: ' + PropertiesService.getScriptProperties().getProperty('KEY'));
}

function maMoi() { return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''); }

function doGet() { return ra({ ok: false, loi: 'Đây là phần máy chủ của app Góc Riêng.' }); }

function doPost(e) {
  try {
    var q = JSON.parse(e.postData.contents), ma = PropertiesService.getScriptProperties().getProperty('KEY');
    if (!ma) return ra({ ok: false, loi: 'Chưa chạy hàm caiDat trong Apps Script.' });
    if (typeof q.key !== 'string' || !bangNhau(q.key, ma)) return ra({ ok: false, sai: true, loi: 'Mã bí mật không đúng.' });
    if (q.a === 'dongbo') return ra(dongBo(Number(q.tu) || 0, q.ds || []));
    if (q.a === 'lich' || q.a === 'tygia') return ra({ ok: false, chuaCo: true, loi: 'Chưa nối phần lịch nhắc.' });
    return ra({ ok: false, loi: 'Yêu cầu lạ. Có thể đoạn code đang là bản cũ, hoặc bạn dán nhầm link của phần kia.' });
  } catch (er) { return ra({ ok: false, loi: String(er && er.message || er) }); }
}

function ra(o) { o.phien = PHIEN; return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function bangNhau(a, b) {
  var x = a.length ^ b.length;
  for (var i = 0; i < b.length; i++) x |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return x === 0;
}

var COT = ['id', 'loai', 'noi_dung', 'sua_luc', 'da_xoa', 'so_ban'];
function bang(ten) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), s = ss.getSheetByName(ten);
  if (!s) { s = ss.insertSheet(ten); s.getRange(1, 1, s.getMaxRows(), COT.length).setNumberFormat('@'); s.getRange(1, 1, 1, COT.length).setValues([COT]); s.setFrozenRows(1); }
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
