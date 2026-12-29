const z2 = function (n) { return (n < 10 ? '0' : '') + n; };
const iso = function (y, m, d) { return y + '-' + z2(m) + '-' + z2(d); };
const today = function () { var d = new Date(); return iso(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
const pt = function (s) { return s.split('-').map(Number); };
const dn = function (s) { var p = pt(s); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 864e5); };
const fromDn = function (n) { var d = new Date(n * 864e5); return iso(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); };
const last = function (y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); };
const addM = function (s, k) { var p = pt(s), w = Math.floor(k), m = p[1] - 1 + w, y = p[0] + Math.floor(m / 12); m = ((m % 12) + 12) % 12 + 1; return fromDn(dn(iso(y, m, Math.min(p[2], last(y, m)))) + Math.round((k - w) * 28)); };
const dmy = function (s) { if (!s) return ''; var p = pt(s); return z2(p[2]) + '/' + z2(p[1]) + '/' + p[0]; };
const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const thu = function (s) { return THU[((dn(s) + 4) % 7 + 7) % 7]; };
const months = function (a, b) { var p = pt(a), q = pt(b); return (q[0] - p[0]) * 12 + q[1] - p[1] - (q[2] < p[2] && q[2] < last(q[0], q[1]) ? 1 : 0); };
const age = function (s, at) { if (!s) return ''; var m = months(s, at || today()); if (m < 0) return ''; if (m < 1) return (dn(at || today()) - dn(s)) + ' ngày'; if (m < 24) return m + ' tháng'; if (m < 72) return Math.floor(m / 12) + ' tuổi' + (m % 12 ? ' ' + m % 12 + ' th' : ''); return Math.floor(m / 12) + ' tuổi'; };
const rel = function (s) { var n = dn(s) - dn(today()); return isNaN(n) ? 'Chưa ghi ngày' : n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : n === -1 ? 'Hôm qua' : n > 0 ? 'Còn ' + n + ' ngày' : 'Quá ' + -n + ' ngày'; };

/* ---------- Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ +7) ---------- */
const INT = Math.floor, PI = Math.PI;
function jd(d, m, y) { return dn(iso(y, m, d)) + 2440588; }
function newMoon(k) {
  var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  var J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  var S = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3, L = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3, F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  var s = function (x) { return Math.sin(x * dr); };
  var c = (0.1734 - 0.000393 * T) * s(S) + 0.0021 * s(2 * S) - 0.4068 * s(L) + 0.0161 * s(2 * L) - 0.0004 * s(3 * L) + 0.0104 * s(2 * F) - 0.0051 * s(S + L) - 0.0074 * s(S - L) + 0.0004 * s(2 * F + S) - 0.0004 * s(2 * F - S) - 0.0006 * s(2 * F + L) + 0.001 * s(2 * F - L) + 0.0005 * s(2 * L + S);
  var dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return INT(J + c - dt + 0.5 + 7 / 24);
}
function sunLong(j) {
  var T = (j - 2451545.5 - 7 / 24) / 36525, T2 = T * T, dr = PI / 180;
  var A = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2, L = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  L += (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * A) + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * A) + 0.00029 * Math.sin(dr * 3 * A);
  L *= dr; L -= PI * 2 * INT(L / (PI * 2)); return INT(L / PI * 6);
}
function month11(y) { var k = INT((jd(31, 12, y) - 2415021) / 29.530588853), n = newMoon(k); return sunLong(n) >= 9 ? newMoon(k - 1) : n; }
function leapOff(a) { var k = INT((a - 2415021.076998695) / 29.530588853 + 0.5), l, i = 1, x = sunLong(newMoon(k + 1)); do { l = x; i++; x = sunLong(newMoon(k + i)); } while (x !== l && i < 14); return i - 1; }
function toLunar(s) {
  var p = pt(s), n = jd(p[2], p[1], p[0]), k = INT((n - 2415021.076998695) / 29.530588853), st = newMoon(k + 1); if (st > n) st = newMoon(k);
  var a = month11(p[0]), b = a, y; if (a >= st) { y = p[0]; a = month11(p[0] - 1); } else { y = p[0] + 1; b = month11(p[0] + 1); }
  var diff = INT((st - a) / 29), m = diff + 11, leap = false;
  if (b - a > 365) { var lo = leapOff(a); if (diff >= lo) { m = diff + 10; leap = diff === lo; } }
  if (m > 12) m -= 12; if (m >= 11 && diff < 4) y--;
  return { d: n - st + 1, m: m, y: y, leap: leap };
}
function fromLunar(d, m, y) {   // tháng thường; ngày 30 trong tháng thiếu thì lấy ngày 29
  var a, b; if (m < 11) { a = month11(y - 1); b = month11(y); } else { a = month11(y); b = month11(y + 1); }
  var k = INT(0.5 + (a - 2415021.076998695) / 29.530588853), off = m - 11; if (off < 0) off += 12;
  if (b - a > 365 && off >= leapOff(a)) off++;
  var st = newMoon(k + off), len = newMoon(k + off + 1) - st;
  return fromDn(st + Math.min(d, len) - 1 - 2440588);
}

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
