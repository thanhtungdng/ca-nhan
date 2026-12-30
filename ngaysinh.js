/* Phân tích ngày sinh, phần tính. Chỉ tính toán, không có chữ luận giải (xem loigiai.js) và không vẽ (xem app.js).
   Nạp trước app.js: các hàm của app.js (mod, jdn, kinh, goc...) chỉ được gọi khi chạy, không gọi lúc nạp. */
const HANH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];                       // xếp theo vòng tương sinh
const CHI_HANH = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];                  // Tý Thủy, Sửu Thổ, Dần Mộc...
const TANG = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 6, 4], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]];   // can ẩn trong chi: bản khí đứng đầu
const TANG_TL = { 1: [1], 2: [.7, .3], 3: [.6, .3, .1] };
const CUNG_HD = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư'];
const NGUYEN_TO = ['Lửa', 'Đất', 'Khí', 'Nước'], TINH_CHAT = ['Khởi đầu', 'Kiên định', 'Linh hoạt'];
const SAO_CQ = ['Sao Hỏa', 'Sao Kim', 'Sao Thủy', 'Mặt Trăng', 'Mặt Trời', 'Sao Thủy', 'Sao Kim', 'Sao Diêm Vương', 'Sao Mộc', 'Sao Thổ', 'Sao Thiên Vương', 'Sao Hải Vương'];
const MUI = ['123', '456', '789', '147', '258', '369', '159', '357'];
const MIEN_BAC = ['hn', 'hp', 'hl', 'sp', 'th', 'vi'];

/* Giờ đồng hồ ở Việt Nam từng lệch với giờ thế giới khác nhau qua các thời kỳ (Wikipedia: Time in Vietnam).
   Trả về [số giờ, có chắc không]. Không biết nơi sinh mà hai miền khác nhau thì lấy +7 và báo là chưa chắc. */
function muiGio(d, noi) {
  if (d < '1942-12-31') return [7, true];
  if (d < '1945-03-14') return [8, true];
  if (d < '1945-09-02') return [9, true];
  if (d < '1947-04-01') return [7, true];
  const bac = MIEN_BAC.includes(noi);
  if (d < '1954-10-01') return [8, false];
  if (d < '1955-07-01') return bac ? [7, true] : noi ? [8, true] : [7, false];
  if (d >= '1960-01-01' && d < '1975-06-13') return bac ? [7, true] : noi ? [8, true] : [7, false];
  return [7, true];
}
const docGio = g => { const m = /^(\d{1,2}):(\d{2})/.exec(g || ''); return m ? +m[1] + m[2] / 60 : null; };
const lech = (a, b) => mod(a - b + 180, 360) - 180;                      // góc từ b tới a, trong khoảng -180..180
/* Lúc Mặt Trời tới kinh độ k, gần thời điểm j */
function lucKinh(k, j) { for (let i = 0; i < 8; i++) j += lech(k, kinh(j)) / .98565; return j; }

/* Kinh độ Mặt Trăng, rút gọn từ Meeus, Astronomical Algorithms, chương 47 (các số hạng lớn nhất) */
function kinhTrang(j) {
  const T = (j - 2451545) / 36525, r = PI / 180;
  const L = 218.3164477 + 481267.88123421 * T, D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, N = 134.9633964 + 477198.8675055 * T, F = 93.272095 + 483202.0175233 * T;
  const S = [[6.288774, 0, 0, 1, 0], [1.274027, 2, 0, -1, 0], [.658314, 2, 0, 0, 0], [.213618, 0, 0, 2, 0], [-.185116, 0, 1, 0, 0], [-.114332, 0, 0, 0, 2], [.058793, 2, 0, -2, 0], [.057066, 2, -1, -1, 0], [.053322, 2, 0, 1, 0], [.045758, 2, -1, 0, 0], [-.040923, 0, 1, -1, 0], [-.03472, 1, 0, 0, 0], [-.030383, 0, 1, 1, 0], [.015327, 2, 0, 0, -2], [-.012528, 0, 0, 1, 2], [.01098, 0, 0, 1, -2], [.010675, 4, 0, -1, 0], [.010034, 0, 0, 3, 0], [.008548, 4, 0, -2, 0], [-.007888, 2, 1, -1, 0], [-.006766, 2, 1, 0, 0], [-.005163, 1, 0, -1, 0]];
  return mod(L + S.reduce((s, [a, d, m, n, f]) => s + a * Math.sin(r * (d * D + m * M + n * N + f * F)), 0), 360);
}
/* Cung mọc: điểm hoàng đạo đang lên ở chân trời phía đông */
function kinhMoc(j, vi, kinhDo) {
  const T = (j - 2451545) / 36525, r = PI / 180, e = (23.439291 - .0130042 * T) * r, f = vi * r;
  const q = mod(280.46061837 + 360.98564736629 * (j - 2451545) + .000387933 * T * T + kinhDo, 360) * r;
  return mod(Math.atan2(Math.cos(q), -(Math.sin(q) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / r, 360);
}

/* ---- Tứ trụ: năm đổi ở Lập xuân, tháng đổi ở 12 tiết, ngày đổi lúc 23 giờ ---- */
function truTai(d, gio, j) {
  const K = kinh(j), [y, m] = pt(d), dem = gio !== null && gio >= 23 ? cong(d, 1) : d;
  const nam = m <= 2 && K >= 270 && K < 315 ? y - 1 : y, t = Math.floor(mod(K - 315, 360) / 30), cn = canNg(dem);
  const R = [[canN(nam), chiN(nam)], [(canN(nam) % 5 * 2 + 2 + t) % 10, (t + 2) % 12], [cn, chiNg(dem)]];
  if (gio !== null) { const g = Math.floor((gio + 1) / 2) % 12; R.push([(cn % 5 * 2 + g) % 10, g]); }
  return { tru: R, nam };
}
/* Quan hệ của một hành với Nhật chủ: 0 cùng hành, 1 mình sinh ra, 2 mình khắc, 3 khắc mình, 4 sinh ra mình */
const quanHe = (h, chu) => mod(h - chu, 5);
const THAP = [['Tỷ kiên', 'Kiếp tài'], ['Thực thần', 'Thương quan'], ['Thiên tài', 'Chính tài'], ['Thất sát', 'Chính quan'], ['Thiên ấn', 'Chính ấn']];   // [cùng âm dương, khác âm dương]
const thapThan = (can, chu) => THAP[quanHe(can >> 1, chu >> 1)][(can + chu) % 2];

function tuTru(h, j) {
  const gio = docGio(h.gio), { tru, nam } = truTai(h.sinh, gio, j), chu = tru[2][0], hc = chu >> 1;
  const diem = [0, 0, 0, 0, 0]; let duong = 0;
  tru.forEach(([c, b]) => { diem[c >> 1]++; TANG[b].forEach((t, i) => diem[t >> 1] += TANG_TL[TANG[b].length][i]); duong += (c % 2 ? 0 : 1) + (b % 2 ? 0 : 1); });
  const tong = tru.length * 2;
  /* Vượng nhược: phần cùng hành và phần sinh ra Nhật chủ trên tổng, bỏ chính Nhật chủ, chi tháng tính gấp đôi */
  let giup = 0, het = 0;
  tru.forEach(([c, b], i) => { if (i !== 2) { het++; if ([0, 4].includes(quanHe(c >> 1, hc))) giup++; } const w = i === 1 ? 2 : 1; het += w; TANG[b].forEach((t, k) => { if ([0, 4].includes(quanHe(t >> 1, hc))) giup += w * TANG_TL[TANG[b].length][k]; }); });
  const luc = giup / het, the = luc >= .5 ? 'vượng' : luc <= .4 ? 'nhược' : 'cân bằng';
  /* Hành nên thêm: vượng thì chọn hành làm vơi, nhược thì chọn hành bồi đắp, cân bằng thì chọn hành ít nhất */
  const nhom = the === 'vượng' ? [1, 2, 3] : the === 'nhược' ? [4, 0] : [0, 1, 2, 3, 4], bu = nhom.map(k => (hc + k) % 5).sort((a, b) => diem[a] - diem[b])[0];
  const troi = diem.indexOf(Math.max(...diem));
  return { tru, nam, chu, hc, diem, tong, duong, luc, the, bu, troi, thieu: diem.map((x, i) => x ? -1 : i).filter(i => i >= 0) };
}
/* Đại vận: từ ngày sinh tới tiết kế tiếp (thuận) hoặc tiết vừa qua (nghịch), 3 ngày tính là 1 tuổi */
function daiVan(h, t, j) {
  const thuan = (t.tru[0][0] % 2 === 0) === (h.gioi === 'Nam'), K = kinh(j), k0 = Math.floor(mod(K - 315, 360) / 30) * 30 + 315;
  const dich = thuan ? k0 + 30 : k0, xa = Math.abs(lucKinh(mod(dich, 360), j + lech(dich, K) / .98565) - j), tuoi = xa / 3, [c, b] = t.tru[1], y0 = pt(h.sinh);
  const batDau = y0[0] + (y0[1] - 1) / 12 + y0[2] / 365 + tuoi;
  return { thuan, tuoi, L: Array.from({ length: 9 }, (_, i) => { const s = (i + 1) * (thuan ? 1 : -1), can = mod(c + s, 10); return { can, chi: mod(b + s, 12), tu: tuoi + i * 10, namTu: Math.floor(batDau + i * 10), namDen: Math.floor(batDau + i * 10 + 10), q: quanHe(can >> 1, t.hc) }; }) };
}

/* ---- Thần số học ---- */
function thanSo(h) {
  const [y, m, d] = pt(h.sinh), so = h.sinh.replace(/\D/g, ''), cd = goc(tongSo(so), 1), rut = n => goc(n), giu = n => n === 33 ? 6 : goc(n, 1);
  const cd2 = goc(goc(d, 1) + goc(m, 1) + goc(tongSo(String(y)), 1), 1);
  const D1 = giu(d), M1 = giu(m), Y1 = giu(tongSo(String(y))), p1 = giu(M1 + D1), p2 = giu(D1 + Y1);
  const dinh = [p1, p2, giu(p1 + p2), giu(M1 + Y1)], a = rut(m), b = rut(d), c = rut(tongSo(String(y))), t1 = Math.abs(a - b), t2 = Math.abs(b - c);
  const thach = [t1, t2, Math.abs(t1 - t2), Math.abs(a - c)], het = 36 - goc(cd);
  const dem = Array.from({ length: 10 }, (_, i) => [...so].filter(x => +x === i).length), du = s => [...s].every(x => dem[x]), khong = s => [...s].every(x => !dem[x]);
  const ten = bo(h.ten).replace(/[^a-z]/g, '') ? tenSo(h.ten) : null;
  return { cd, cd2, ngay: goc(d, 1), thaiDo: goc(tongSo(String(d)) + tongSo(String(m)), 1), ten, truong: ten ? goc(cd + ten.all, 1) : 0, dem, mui: MUI.filter(du), trong: MUI.filter(khong),
    dinh: dinh.map((so, i) => ({ so, thach: thach[i], tu: i ? het + 1 + (i - 1) * 9 : 0, den: i < 3 ? het + i * 9 : null })) };
}
const namCn = (sinh, y) => { const p = pt(sinh); return goc(goc(p[2]) + goc(p[1]) + goc(tongSo(String(y)))); };

/* ---- Tính tất cả ---- */
function tinhNs(h) {
  const gio = docGio(h.gio), noi = NOI[h.noi], [mg, chac] = muiGio(h.sinh, h.noi), dau = jdn(h.sinh) - .5 - mg / 24, j = dau + (gio === null ? 12 : gio) / 24;
  const K = kinh(j), t = tuTru(h, j), l = toLunar(h.sinh), nhac = [];
  const cua = x => Math.floor(x / 30), thang = x => Math.floor(mod(x - 315, 360) / 30), K0 = kinh(dau), K1 = kinh(dau + 1);
  if (gio === null) {
    if (cua(K0) !== cua(K1)) nhac.push('Ngày này Mặt Trời chuyển từ cung ' + CUNG_HD[cua(K0)] + ' sang ' + CUNG_HD[cua(K1)] + '. Cần giờ sinh mới biết chắc cung.');
    if (thang(K0) !== thang(K1)) nhac.push('Ngày này đúng lúc đổi tiết, nên trụ tháng' + (thang(K1) === 0 ? ' và trụ năm' : '') + ' có thể khác. Cần giờ sinh mới chắc.');
  } else {
    if (gio >= 23) nhac.push('Sinh từ 23 giờ được tính sang trụ ngày hôm sau. Có trường phái giữ ngày cũ tới 0 giờ.');
    if (Math.abs(lech(Math.round(K / 30) * 30, K)) < .05) nhac.push('Giờ sinh sát lúc Mặt Trời đổi cung (lệch dưới 1 giờ 15 phút), nên cung hoàng đạo có thể khác nếu giờ sinh không thật đúng.');
    if (Math.abs(lech(Math.round((K - 15) / 30) * 30 + 15, K)) < .05) nhac.push('Giờ sinh sát lúc đổi tiết, nên trụ tháng có thể khác nếu giờ sinh không thật đúng.');
  }
  if (!chac) nhac.push('Thời kỳ này giờ đồng hồ ở Việt Nam không thống nhất. ' + (h.noi ? 'Kết quả cần giờ sinh có thể lệch 1 giờ.' : 'Chọn nơi sinh để tính đúng hơn.'));
  if (l.y !== t.nam) nhac.push('Sinh giữa Tết và Lập xuân: tuổi âm lịch là ' + CAN[canN(l.y)] + ' ' + CHI[chiN(l.y)] + ', còn trụ năm của tứ trụ là ' + CAN[t.tru[0][0]] + ' ' + CHI[t.tru[0][1]] + '. Hai môn dùng mốc đổi năm khác nhau.');
  if (h.sinh < '1968-01-01') nhac.push('Trước 1968 Việt Nam dùng lịch tính theo múi giờ khác, nên ngày âm lịch có thể lệch với giấy tờ cũ.');
  const trang = gio === null ? (cua(kinhTrang(dau)) === cua(kinhTrang(dau + 1)) ? kinhTrang(j) : null) : kinhTrang(j);
  const na = NA[Math.floor(mod(l.y - 4, 60) / 2)];
  return { h, gio, K, l, nhac, tru: t, van: daiVan(h, t, j), ts: thanSo(h), cung: cua(K), trang, moc: gio !== null && noi ? kinhMoc(j, noi[1], noi[2]) : null, na, menh: na.split(' ').pop(), que: cung(l.y, h.gioi === 'Nam') };
}

/* ---- Ghép ba môn thành năm trục tính cách ----
   Mỗi yếu tố có điểm -2..2 trên từng trục (bảng TS_D, CAN_D, HANH_D, CUNG_D do app tự đặt theo mô tả phổ biến của từng môn).
   Trong một môn lấy trung bình theo trọng số, rồi ba môn góp ngang nhau. */
const TRUC5 = [['Hướng nội', 'Hướng ngoại'], ['Hài hòa', 'Quyết đoán'], ['Thực tế', 'Sáng tạo'], ['Linh hoạt', 'Kỷ luật'], ['Cảm xúc', 'Lý trí']];
const TS_D = { 1: [1, 2, 0, 0, 1], 2: [-1, -2, 0, 0, -2], 3: [2, 0, 2, -1, -1], 4: [-1, 0, -2, 2, 1], 5: [2, 1, 1, -2, 0], 6: [0, -1, 0, 1, -2], 7: [-2, 0, 1, 0, 2], 8: [1, 2, -1, 1, 1], 9: [1, -1, 1, -1, -2], 11: [0, -1, 2, -1, -2], 22: [0, 1, 0, 2, 1], 33: [1, -1, 1, 0, -2] };
const CAN_D = [[0, 2, 0, 1, 0], [0, -2, 1, -1, -1], [2, 1, 1, -1, -1], [-1, -1, 1, 0, -1], [-1, 1, -2, 2, 1], [-1, -1, -1, 1, -1], [1, 2, -1, 1, 1], [-1, 0, 1, 1, 0], [2, 1, 1, -2, 1], [-2, -1, 1, -1, -1]];
const HANH_D = [[1, 0, 1, 0, -1], [2, 1, 1, -1, -1], [-1, -1, -2, 1, 0], [0, 2, -1, 2, 1], [-1, -1, 2, -2, 1]];
const CUNG_D = [[2, 2, 0, -1, 0], [-1, 0, -2, 1, 0], [2, 0, 1, -2, 2], [-2, -1, 0, 0, -2], [2, 2, 1, 0, -1], [-1, 0, -2, 2, 2], [1, -2, 1, -1, 0], [-2, 2, 0, 1, -1], [2, 1, 1, -2, 0], [-1, 1, -2, 2, 1], [0, 1, 2, -1, 2], [-1, -2, 2, -2, -2]];
const NGUONG = .35;
function ghep(r) {
  const tb = L => TRUC5.map((_, i) => L.reduce((s, [d, w]) => s + d[i] * w, 0) / L.reduce((s, x) => s + x[1], 0));
  const mon = [tb([[TS_D[r.ts.cd], 2], [TS_D[r.ts.ngay], 1], ...(r.ts.ten && r.ts.ten.all ? [[TS_D[r.ts.ten.all], 1]] : [])]),
    tb([[CAN_D[r.tru.chu], 2], [HANH_D[r.tru.troi], 1]]),
    tb([[CUNG_D[r.cung], 2], ...(r.trang !== null ? [[CUNG_D[Math.floor(r.trang / 30)], 1]] : []), ...(r.moc !== null ? [[CUNG_D[Math.floor(r.moc / 30)], 1]] : [])])];
  return TRUC5.map((t, i) => { const v = mon.map(m => m[i]), x = (v[0] + v[1] + v[2]) / 3, duong = v.filter(a => a >= NGUONG).length, am = v.filter(a => a <= -NGUONG).length;
    return { i, v, x, ben: x >= 0 ? 1 : 0, cung: x >= 0 ? duong : am, trai: x >= 0 ? am : duong, ro: Math.abs(x) >= NGUONG && Math.max(duong, am) >= 2 }; });
}
