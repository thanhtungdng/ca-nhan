/* Góc Riêng, phần 2: ghi nhắc vào Google Calendar.
   Dự án riêng, tạo ở script.google.com/create, dùng kèm file 2-appsscript.json.
   Chỉ xin một quyền: tạo lịch mới và sửa sự kiện trong lịch do chính nó tạo. Không đọc được lịch khác hay Sheet dữ liệu.
   Cài lần đầu: chọn hàm caiDat rồi bấm Chạy. Mã bí mật hiện ở Nhật ký thực thi, không nằm trong file này. */
var PHIEN = 2, MUI = 'Asia/Ho_Chi_Minh';

function caiDat() {
  var P = PropertiesService.getScriptProperties();
  lich();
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
    if (q.a === 'thu') return ra({ ok: true });
    if (q.a === 'lich') return ra(ghiLich(q.ds || []));
    return ra({ ok: false, loi: 'Yêu cầu lạ. Có thể đoạn code đang là bản cũ, hoặc bạn dán nhầm link của phần kia.' });
  } catch (er) { return ra({ ok: false, loi: String(er && er.message || er) }); }
}

function ra(o) { o.phien = PHIEN; return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function bangNhau(a, b) {
  var x = a.length ^ b.length;
  for (var i = 0; i < b.length; i++) x |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return x === 0;
}

/* ---------- Nhắc qua Google Calendar: lịch riêng tên Góc Riêng, app gửi cả danh sách, ở đây chỉ sửa chỗ khác ---------- */
function lich() {
  var P = PropertiesService.getScriptProperties(), id = P.getProperty('LICH');
  if (id) try { Calendar.Calendars.get(id); return id; } catch (e) { if (!mat(e)) throw e; }
  // chưa có hoặc bạn đã xóa lịch: tạo lại, bỏ sổ cũ
  id = Calendar.Calendars.insert({ summary: 'Góc Riêng', timeZone: MUI }).id;
  P.setProperty('LICH', id);
  Object.keys(P.getProperties()).forEach(function (k) { if (k.indexOf('n:') === 0) P.deleteProperty(k); });
  return id;
}
function mat(e) { return /not found|deleted|không tìm thấy|\b404\b|\b410\b/i.test(String(e && e.message || e)); }
function ghiLich(ds) {
  if (ds.length > 400) return { ok: false, loi: 'Quá 400 lời nhắc.' };
  var khoa = LockService.getUserLock();
  if (!khoa.tryLock(1000)) return { ok: true, con: 1, ban: true };
  try {
    var het = Date.now() + 200000, c = lich(), P = PropertiesService.getScriptProperties(), T = P.getProperties(), so = {}, can = {}, con = 0, doi = 0, nay = Date.now();
    Object.keys(T).forEach(function (k) { if (k.indexOf('n:') === 0) so[k.slice(2)] = JSON.parse(T[k]); });
    ds.forEach(function (n) { can[n.k] = 1; });
    Object.keys(so).forEach(function (k) {
      if (can[k]) return;
      if (so[k][2] > nay) { if (Date.now() > het) { con++; return; } xoaSk(c, so[k][0]); doi++; }
      P.deleteProperty('n:' + k);   // mốc đã qua thì để nguyên trong lịch làm nhật ký
    });
    ds.forEach(function (n) {
      var dau = [n.d, n.g, n.ten, (n.p || []).join(',')].join('|'), cu = so[n.k];
      if (cu && cu[1] === dau) return;
      if (Date.now() > het) { con++; return; }
      var a = new Date(n.d + 'T' + n.g + ':00+07:00'); if (isNaN(a.getTime())) return;
      if (cu) xoaSk(c, cu[0]);
      var ev = Calendar.Events.insert({
        summary: String(n.ten).slice(0, 200),
        start: { dateTime: a.toISOString(), timeZone: MUI }, end: { dateTime: new Date(a.getTime() + 15 * 60000).toISOString(), timeZone: MUI },
        reminders: { useDefault: false, overrides: (n.p || []).slice(0, 5).map(function (p) { return { method: 'popup', minutes: p }; }) }
      }, c);
      P.setProperty('n:' + n.k, JSON.stringify([ev.id, dau, a.getTime()])); doi++;   // ghi sổ ngay để lỡ dừng giữa chừng cũng không tạo trùng
    });
    return { ok: true, con: con, doi: doi };
  } finally { khoa.releaseLock(); }
}
function xoaSk(c, id) { try { Calendar.Events.remove(c, id); } catch (e) { if (!mat(e)) throw e; } }   // bạn đã tự xóa trong lịch thì thôi
