/* Lịch vạn niên: phần tính. Dùng toLunar, dn... của lich.js và ngay(), canNg, chiNg... của app.js khi chạy.
   Mỗi quy tắc dưới đây có ít nhất hai nguồn khớp nhau (lịch Việt trên mạng, bài chú giải của Phan Kế Bính, thư viện lunar_python).
   Sao và hoàng đạo theo tháng âm lịch; trực, Thiên xá theo tiết khí. Điểm cộng trừ là do app tự đặt, không phải sách cổ. */
const VIEC = {
  cuoi: ['Cưới hỏi', 'cưới hỏi'], kt: ['Khai trương', 'khai trương'], ky: ['Ký kết, giao dịch', 'ký kết'], dt: ['Động thổ, sửa nhà', 'động thổ'], nt: ['Nhập trạch, chuyển nhà', 'chuyển nhà'],
  xh: ['Xuất hành, đi xa', 'đi xa'], mua: ['Mua xe, mua sắm lớn', 'mua sắm lớn'], hoc: ['Nhập học, nhận việc', 'nhập học, nhận việc'], cung: ['Cúng lễ, cầu an', 'cúng lễ'], an: ['An táng, cải táng', 'an táng']
};
const VK = Object.keys(VIEC);

/* tên, 12 giá trị theo tháng âm 1 đến 12 (can hoặc chi của ngày), điểm, việc liên quan (* là mọi việc), lời giải */
const b3 = s => s + ' ' + s + ' ' + s, b2 = s => s + ' ' + s, mua4 = L => L.flatMap(x => [x, x, x]).join(' ');
const SAO_TOT = [
  ['Thiên đức', 'Đinh Thân Nhâm Tân Hợi Giáp Quý Dần Bính Ất Tỵ Canh', 2, '*', 'Phúc đức của trời, hợp mọi việc'],
  ['Thiên đức hợp', 'Nhâm Tỵ Đinh Bính Dần Kỷ Mậu Hợi Tân Canh Thân Ất', 2, '*', 'Đi cùng Thiên đức, hợp mọi việc'],
  ['Nguyệt đức', b3('Bính Giáp Nhâm Canh'), 2, '*', 'Phúc đức của tháng, hợp mọi việc'],
  ['Nguyệt đức hợp', b3('Tân Kỷ Đinh Ất'), 2, '*', 'Hợp mọi việc, trừ kiện tụng'],
  ['Nguyệt ân', 'Bính Đinh Canh Kỷ Mậu Tân Nhâm Quý Canh Ất Giáp Tân', 1, '*', 'Hợp mọi việc'],
  ['Thiên quý', mua4(['Giáp,Ất', 'Bính,Đinh', 'Canh,Tân', 'Nhâm,Quý']), 1, '*', 'Hợp mọi việc'],
  ['Tam hợp', 'Ngọ,Tuất Mùi,Hợi Thân,Tý Dậu,Sửu Tuất,Dần Hợi,Mão Tý,Thìn Sửu,Tỵ Dần,Ngọ Mão,Mùi Thìn,Thân Tỵ,Dậu', 1, '*', 'Ngày và tháng hợp nhau'],
  ['Lục hợp', 'Hợi Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý', 1, '*', 'Ngày và tháng hợp nhau thành cặp'],
  ['Sinh khí', 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi', 1, '*', 'Hợp làm nhà, sửa nhà, trồng cây'],
  ['Hoàng ân', 'Tuất Sửu Dần Tỵ Dậu Mão Tý Ngọ Hợi Thìn Thân Mùi', 1, '*', 'Hợp mọi việc'],
  ['Đại hồng sa', mua4(['Tý,Sửu', 'Thìn,Tỵ', 'Ngọ,Mùi', 'Thân,Tuất']), 1, '*', 'Hợp mọi việc'],
  ['Thiên hỷ', 'Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu', 2, 'cuoi', 'Sao vui, hợp nhất là cưới hỏi'],
  ['Ích hậu', 'Tý Ngọ Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi', 1, 'cuoi', 'Hợp cưới hỏi'],
  ['Phổ hộ', 'Thân Dần Dậu Mão Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi', 1, 'cuoi xh cung', 'Hợp làm phúc, cưới hỏi, đi xa'],
  ['Mẫu thương', mua4(['Hợi,Tý', 'Dần,Mão', 'Thìn,Sửu', 'Thân,Dậu']), 1, 'kt mua ky', 'Hợp cầu tài, khai trương'],
  ['Lộc khố', 'Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão', 1, 'kt mua ky', 'Hợp khai trương, giao dịch'],
  ['Ngũ phú', b3('Hợi Dần Tỵ Thân'), 1, 'kt mua ky', 'Hợp cầu tài, mua bán'],
  ['Dịch mã', b3('Thân Tỵ Dần Hợi'), 1, 'xh nt', 'Hợp đi xa, dời chỗ'],
  ['Thiên mã', b2('Ngọ Thân Tuất Tý Dần Thìn'), 1, 'xh', 'Hợp đi xa, cầu tài'],
  ['Phúc sinh', 'Dậu Mão Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân', 1, 'cung', 'Hợp cầu phúc'],
  ['Thánh tâm', 'Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân Mão Dậu Thìn Tuất', 1, 'cung', 'Hợp cúng lễ, cầu phúc'],
  ['Giải thần', 'Thân Thân Tuất Tuất Tý Tý Dần Dần Thìn Thìn Ngọ Ngọ', 1, 'cung', 'Hợp cúng giải, hòa giải']
].map(r => [r[0], r[1].split(' '), r[2], r[3], r[4]]);
const SAO_XAU = [
  ['Sát chủ', 'Tý Tỵ Mùi Mão Thân Tuất Sửu Hợi Ngọ Dậu Dần Thìn', 4, '*', 'Kiêng mọi việc lớn'],
  ['Thụ tử', 'Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân Mão Dậu', 4, '*', 'Kiêng mọi việc lớn'],
  ['Thiên cương', 'Tỵ Tý Mùi Dần Dậu Thìn Hợi Ngọ Sửu Thân Mão Tuất', 2, '*', 'Xấu cho mọi việc'],
  ['Đại hao', 'Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ', 1, 'kt ky mua', 'Dễ hao tốn, kiêng việc tiền bạc'],
  ['Tiểu hao', 'Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn', 1, 'kt ky mua', 'Hao nhỏ, kiêng việc tiền bạc'],
  ['Cô thần', 'Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu', 2, 'cuoi', 'Kiêng cưới hỏi'],
  ['Quả tú', 'Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão', 2, 'cuoi', 'Kiêng cưới hỏi'],
  ['Vãng vong', 'Dần Tỵ Thân Hợi Mão Ngọ Dậu Tý Thìn Mùi Tuất Sửu', 2, 'xh cuoi dt nt', 'Kiêng đi xa, cưới hỏi, động thổ'],
  ['Thiên hỏa', b3('Tý Mão Ngọ Dậu'), 2, 'dt nt', 'Kiêng làm nhà, lợp mái'],
  ['Địa hỏa', 'Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi', 1, 'dt', 'Kiêng làm nhà'],
  ['Hỏa tai', 'Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Tý Ngọ', 2, 'dt nt', 'Kiêng làm nhà, làm bếp'],
  ['Băng tiêu ngọa giải', 'Tỵ Tý Sửu Thân Mão Tuất Hợi Ngọ Mùi Dần Dậu Thìn', 2, 'dt nt', 'Kiêng làm nhà'],
  ['Thổ cấm', mua4(['Hợi', 'Dần', 'Tỵ', 'Thân']), 2, 'dt an', 'Kiêng động thổ, an táng'],
  ['Trùng tang', 'Giáp Ất Mậu Bính Đinh Kỷ Canh Tân Kỷ Nhâm Quý Mậu', 3, 'an cuoi', 'Kiêng an táng, cưới hỏi'],
  ['Trùng phục', 'Canh Tân Kỷ Nhâm Quý Mậu Giáp Ất Kỷ Bính Đinh Mậu', 2, 'an cuoi', 'Kiêng an táng, cưới hỏi']
].map(r => [r[0], r[1].split(' '), r[2], r[3], r[4]]);
const THIEN_AN = [0, 1, 2, 3, 4, 15, 16, 17, 18, 19, 45, 46, 47, 48, 49];   // vị trí trong 60 hoa giáp, 0 là Giáp Tý

/* trực: điểm chung, việc hợp, việc kiêng, câu nên, câu kiêng */
const TRUC_V = [
  [1, 'xh hoc cung', 'dt an', 'gặp gỡ, nhận việc, đi xa', 'đào đất, an táng'],
  [0, 'cung', 'cuoi kt ky', 'dọn dẹp, cúng lễ', 'cưới hỏi, khai trương, ký kết'],
  [1, 'cung mua', 'dt an', 'nhập kho, cúng lễ, mua sắm', 'động thổ, an táng'],
  [1, '', '', 'san nền, sửa đường, việc nhẹ đều đặn', 'tranh cãi, kiện tụng'],
  [1, 'cuoi nt ky', 'xh', 'cưới hỏi, nhập trạch, ký kết dài hạn', 'đi xa, kiện tụng'],
  [0, 'dt', 'xh nt', 'sửa sang, gieo trồng', 'đi xa, chuyển nhà'],
  [-4, '', 'cuoi kt ky dt nt xh mua hoc an', 'tháo dỡ đồ cũ', 'mọi việc lớn'],
  [-2, 'cung', 'xh dt', 'cúng lễ, cầu an', 'đi sông nước, leo cao, việc lớn'],
  [2, 'cuoi kt ky nt dt hoc', '', 'cưới hỏi, khai trương, ký kết, nhập học', 'kiện tụng, tranh chấp'],
  [0, 'mua', 'an xh nt', 'thu tiền, nhập kho, mua bán', 'an táng, đi xa, chuyển nhà'],
  [2, 'kt hoc cuoi xh dt', 'an', 'khai trương, nhập học, cưới hỏi', 'an táng'],
  [-2, '', 'kt cuoi xh', 'đắp vá, lấp hố', 'khai trương, cưới hỏi, đi xa']
];
/* 28 tú, bắt đầu từ Giác: tên, tên đủ, loại (1 tốt, 0 bình, -1 xấu), việc hợp, việc kiêng */
const TU28 = [
  ['Giác', 'Giác Mộc Giao, cá sấu', 0, 'cuoi dt hoc', 'an'], ['Cang', 'Cang Kim Long, rồng', -1, '', 'cuoi dt an'], ['Đê', 'Đê Thổ Lạc, lạc đà', -1, '', 'cuoi dt an xh'], ['Phòng', 'Phòng Nhật Thố, thỏ', 1, 'cuoi dt', ''],
  ['Tâm', 'Tâm Nguyệt Hồ, cáo', -1, '', 'cuoi dt an'], ['Vĩ', 'Vĩ Hỏa Hổ, hổ', 1, 'cuoi an dt', ''], ['Cơ', 'Cơ Thủy Báo, báo', 1, 'an dt', ''], ['Đẩu', 'Đẩu Mộc Giải, cua', 1, 'dt an', ''],
  ['Ngưu', 'Ngưu Kim Ngưu, trâu', -1, '', 'cuoi dt xh'], ['Nữ', 'Nữ Thổ Bức, dơi', -1, '', 'dt an'], ['Hư', 'Hư Nhật Thử, chuột', -1, '', 'cuoi dt kt'], ['Nguy', 'Nguy Nguyệt Yến, chim én', 0, 'an', 'dt'],
  ['Thất', 'Thất Hỏa Trư, lợn', 1, 'cuoi dt an', ''], ['Bích', 'Bích Thủy Du, rái cá', 1, 'cuoi dt', ''], ['Khuê', 'Khuê Mộc Lang, sói', 0, 'hoc dt', 'an kt'], ['Lâu', 'Lâu Kim Cẩu, chó', 1, 'cuoi dt', ''],
  ['Vị', 'Vị Thổ Trĩ, chim trĩ', 1, 'cuoi dt an', ''], ['Mão', 'Mão Nhật Kê, gà', -1, 'dt', 'an cuoi xh'], ['Tất', 'Tất Nguyệt Ô, quạ', 1, 'cuoi an dt', ''], ['Chủy', 'Chủy Hỏa Hầu, khỉ', -1, '', 'an'],
  ['Sâm', 'Sâm Thủy Viên, vượn', 0, 'dt hoc', 'cuoi an'], ['Tỉnh', 'Tỉnh Mộc Hãn, dê rừng', 0, 'dt hoc', 'an'], ['Quỷ', 'Quỷ Kim Dương, dê', -1, 'an', 'cuoi dt'], ['Liễu', 'Liễu Thổ Chương, hoẵng', -1, '', 'an dt'],
  ['Tinh', 'Tinh Nhật Mã, ngựa', 0, 'dt', 'cuoi an'], ['Trương', 'Trương Nguyệt Lộc, hươu', 1, 'cuoi dt an', ''], ['Dực', 'Dực Hỏa Xà, rắn', -1, '', 'cuoi dt an'], ['Chẩn', 'Chẩn Thủy Dẫn, giun', 1, 'cuoi dt an', '']
];
const LOAI_TU = { 1: 'sao tốt', 0: 'sao bình', '-1': 'sao xấu' };
const LY_KY = { 'Tam nương': 'mùng 3, 7, 13, 18, 22, 27 âm lịch', 'Nguyệt kỵ': 'mùng 5, 14, 23 âm lịch', 'Dương công kỵ nhật': 'một trong 13 ngày kiêng của năm', 'Nguyệt tận': 'ngày cuối tháng âm', 'Tứ ly': 'ngày trước Xuân phân, Hạ chí, Thu phân, Đông chí', 'Tứ tuyệt': 'ngày trước Lập xuân, Lập hạ, Lập thu, Lập đông' };

const co = (s, v) => s === '*' || s.split(' ').includes(v);
const gz = d => mod(jdn(d) + 49, 60);   // 0 là Giáp Tý
const tietMoi = d => { const a = Math.floor(kinhNg(cong(d, -1)) / 15), b = Math.floor(kinhNg(d) / 15); return a === b ? '' : TIET[b]; };
const VN_NHO = new Map();
function ngayDu(d) {   // ngay() cộng thêm sao, tú, tiết đầu kỳ
  if (VN_NHO.has(d)) return VN_NHO.get(d);
  const x = { ...ngay(d), d }, i = x.l.m - 1, ten = [CAN[canNg(d)], CHI[x.c]], g = gz(d), trung = r => r[1][i].split(',').some(v => ten.includes(v));
  x.g = g; x.tr = TRUC.indexOf(x.truc); x.tiet1 = tietMoi(d); x.mai = tietMoi(cong(d, 1));
  x.ky = [...x.ky];
  if (['Xuân phân', 'Hạ chí', 'Thu phân', 'Đông chí'].includes(x.mai)) x.ky.push('Tứ ly');
  if (['Lập xuân', 'Lập hạ', 'Lập thu', 'Lập đông'].includes(x.mai)) x.ky.push('Tứ tuyệt');
  x.tot = SAO_TOT.filter(trung).map(r => [r[0], r[2], r[3], r[4]]);
  if (THIEN_AN.includes(g)) x.tot.push(['Thiên ân', 1, '*', 'Hợp mọi việc']);
  if (g === [14, 30, 44, 0][Math.floor(mod(kinhNg(d) - 315, 360) / 90)]) x.tot.unshift(['Thiên xá', 3, '*', 'Ngày trời tha lỗi, mỗi năm chỉ vài ngày']);
  x.xau = SAO_XAU.filter(trung).map(r => [r[0], r[2], r[3], r[4]]);
  x.tu = mod(jdn(d) + 11, 28);
  if (VN_NHO.size > 2500) VN_NHO.clear();
  VN_NHO.set(d, x); return x;
}
/* Xét một ngày cho một việc ('' là xét chung). ai: [{ten, c}] người cần tránh xung tuổi.
   Trả về muc 3 rất tốt, 2 tốt, 1 thường, 0 nên tránh; diem để xếp hạng; ly: [điểm, tên, lời]; chan: lý do buộc phải xếp vào nên tránh */
const MUC = ['Nên tránh', 'Bình thường', 'Tốt', 'Rất tốt'], MUC_L = ['no', '', 'ok', 'ok'];
function xetNgay(d, v = '', ai = []) {
  const x = ngayDu(d), ly = [], chan = [], them = (p, t, s) => ly.push([p, t, s]), T1 = TRUC_V[x.tr], U1 = TU28[x.tu], ten = v ? VIEC[v][1] : '';
  them(x.hd ? 2 : -1, x.hd ? 'Hoàng đạo ' + x.sao : 'Hắc đạo ' + x.sao, x.hd ? 'Thuộc 6 sao ngày tốt' : 'Thuộc 6 sao ngày xấu');
  const tk = v && co(T1[2], v), th = v && co(T1[1], v);
  them(tk ? Math.min(-3, T1[0]) : th ? Math.max(2, T1[0]) : v === 'cung' ? Math.max(-1, T1[0]) : T1[0], 'Trực ' + x.truc, tk ? 'Kiêng ' + ten : 'Hợp ' + T1[3] + (T1[4] ? '; kiêng ' + T1[4] : ''));
  if (tk) chan.push('trực ' + x.truc);
  x.tot.forEach(s => { if (s[2] === '*') them(s[1], s[0], s[3]); else if (v && co(s[2], v)) them(s[1] + 1, s[0], s[3]); });
  x.xau.forEach(s => { if (s[2] === '*') { them(-s[1], s[0], s[3]); if (s[1] > 3 && v !== 'cung') chan.push(s[0]); } else if (v && co(s[2], v)) them(-s[1] - 1, s[0], s[3]); });
  const uk = v && co(U1[4], v), uh = v && co(U1[3], v);
  them(uk ? -2 : uh ? Math.max(1, U1[2] + 1) : U1[2], 'Sao ' + U1[0], uk ? 'Kiêng ' + ten : uh ? 'Hợp ' + ten : 'Nhị thập bát tú, ' + LOAI_TU[U1[2]]);
  x.ky.forEach(k => { const nhe = k === 'Nguyệt tận' || v === 'cung'; them(nhe ? -1 : -3, k, 'Ngày kiêng dân gian: ' + LY_KY[k]); if (v && !nhe) chan.push(k); });
  ai.filter(a => mod(x.c + 6, 12) === a.c).forEach(a => { them(-5, 'Xung tuổi ' + a.ten, 'Ngày ' + CHI[x.c] + ' xung tuổi ' + CHI[a.c]); chan.push('xung tuổi ' + a.ten); });
  const diem = ly.reduce((a, b) => a + b[0], 0), vuong = !v && x.ky.some(k => k !== 'Nguyệt tận');   // xét chung mà vướng ngày kiêng thì không gọi là ngày tốt
  return { x, ly: ly.filter(l => l[0]).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])), chan, diem, muc: chan.length || diem <= -3 ? 0 : diem >= 3 && vuong ? 1 : diem >= 7 ? 3 : diem >= 3 ? 2 : 1 };
}

/* ---- Giờ, hướng ---- */
const LTP = [['Đại an', 1, 'yên ổn, đi đường thuận'], ['Tốc hỷ', 1, 'tin vui đến sớm'], ['Lưu niên', 0, 'việc chậm, nên hoãn'], ['Xích khẩu', 0, 'dễ cãi vã, giữ lời'], ['Tiểu cát', 1, 'gặp may nhỏ, buôn bán có lời'], ['Tuyệt lộ', 0, 'dễ trắc trở']];
function gioNgay(d) {
  const x = ngayDu(d), g0 = mod((x.c - 2) * 2, 12);
  return CHI.map((c, i) => { const s = mod(i - g0, 12); return { i, c, can: CAN[(canNg(d) % 5 * 2 + i) % 10], sao: SAO[s], tot: TOT.includes(s), lt: LTP[mod(x.l.d + x.l.m + i - 2, 6)], gio: mod(i * 2 - 1, 24) + 'h đến ' + (i * 2 + 1) + 'h', xung: CHI[(i + 6) % 12] }; });
}
const HUONG8 = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
const HY = [1, 7, 5, 4, 3], TAI = [3, 3, 2, 2, 0, 4, 5, 5, 6, 7];
function huongNgay(d) {   // số là vị trí trong HUONG8; hac null: ở trên trời, không phải tránh hướng nào
  const c = canNg(d), k = mod(gz(d) - 45, 60); let n = k, hac = null;
  for (const [h, dai] of [[1, 6], [2, 5], [3, 6], [4, 5], [5, 6], [6, 5], [7, 6], [0, 5]]) { if (n < dai) { hac = h; break } n -= dai; }
  return { hy: HY[c % 5], tai: TAI[c], hac };
}

/* ---- Ngày lễ ----
   id, tên đủ, chữ ngắn trong ô lịch, nhóm, ngày. Nhóm: n nghỉ hưởng lương, p lễ phổ biến, k ngày kỷ niệm (không tự nhắc).
   Ngày: 'MM-DD' dương lịch; 'a:ngày-tháng' âm lịch; 'giao'; 't:tiết khí'; 'c:tháng-n' chủ nhật thứ n của tháng. Số cuối: có từ năm nào */
const LE = [
  ['tdl', 'Tết Dương lịch', 'Tết Dương', 'n', '01-01'], ['tet', 'Tết Nguyên đán', 'Mùng 1 Tết', 'n', 'a:1-1'], ['gto', 'Giỗ Tổ Hùng Vương', 'Giỗ Tổ', 'n', 'a:10-3'], ['304', 'Ngày Giải phóng miền Nam', 'Lễ 30/4', 'n', '04-30'], ['15', 'Quốc tế Lao động', 'Lễ 1/5', 'n', '05-01'],
  ['277', 'Tổ quốc tri ân, Thương binh Liệt sĩ', 'Tri ân', 'n', '07-27', 2027], ['29', 'Quốc khánh', 'Quốc khánh', 'n', '09-02'], ['vh', 'Ngày Văn hóa Việt Nam', 'Văn hóa', 'n', '11-24', 2026],
  ['ot', 'Ông Công ông Táo', 'Ông Táo', 'p', 'a:23-12'], ['gt', 'Giao thừa', 'Giao thừa', 'p', 'giao'], ['nt', 'Rằm tháng Giêng', 'Rằm Giêng', 'p', 'a:15-1'], ['val', 'Lễ tình nhân', 'Tình nhân', 'p', '02-14'], ['83', 'Quốc tế Phụ nữ', 'Phụ nữ 8/3', 'p', '03-08'],
  ['ht', 'Tết Hàn thực', 'Hàn thực', 'p', 'a:3-3'], ['tm', 'Thanh minh', 'Thanh minh', 'p', 't:Thanh minh'], ['me', 'Ngày của Mẹ', 'Của Mẹ', 'p', 'c:5-2'], ['pd', 'Lễ Phật đản', 'Phật đản', 'p', 'a:15-4'], ['16', 'Quốc tế Thiếu nhi', 'Thiếu nhi', 'p', '06-01'],
  ['cha', 'Ngày của Cha', 'Của Cha', 'p', 'c:6-3'], ['dn', 'Tết Đoan ngọ', 'Đoan ngọ', 'p', 'a:5-5'], ['gd', 'Ngày Gia đình Việt Nam', 'Gia đình', 'p', '06-28'], ['vl', 'Lễ Vu Lan', 'Vu Lan', 'p', 'a:15-7'], ['tt', 'Tết Trung thu', 'Trung thu', 'p', 'a:15-8'],
  ['2010', 'Phụ nữ Việt Nam', 'Phụ nữ 20/10', 'p', '10-20'], ['2011', 'Nhà giáo Việt Nam', 'Nhà giáo', 'p', '11-20'], ['noel', 'Giáng sinh', 'Giáng sinh', 'p', '12-25'],
  ['32', 'Thành lập Đảng', '', 'k', '02-03'], ['272', 'Thầy thuốc Việt Nam', 'Thầy thuốc', 'k', '02-27'], ['263', 'Thành lập Đoàn', '', 'k', '03-26'], ['75', 'Chiến thắng Điện Biên Phủ', '', 'k', '05-07'], ['195', 'Sinh nhật Bác Hồ', '', 'k', '05-19'], ['216', 'Báo chí Việt Nam', '', 'k', '06-21'],
  ['198', 'Cách mạng tháng Tám', '', 'k', '08-19'], ['1010', 'Giải phóng Thủ đô', '', 'k', '10-10'], ['1310', 'Doanh nhân Việt Nam', '', 'k', '10-13'], ['2212', 'Quân đội Nhân dân', 'Quân đội', 'k', '12-22']
];
const LE_NHOM = { n: 'Ngày nghỉ hưởng lương', p: 'Lễ phổ biến', k: 'Ngày kỷ niệm' };
/* Kỳ nghỉ đã công bố (Bộ Nội vụ, Bộ luật Lao động sửa đổi). Mỗi năm thêm một nhóm; năm chưa có thì chỉ tính đúng ngày lễ */
const NGHI = [['2027-01-01', '2027-01-03', 'tdl'], ['2027-02-04', '2027-02-10', 'tet'], ['2027-04-16', '2027-04-18', 'gto'], ['2027-04-30', '2027-05-03', '304'], ['2027-07-27', '2027-07-27', '277'], ['2027-09-02', '2027-09-05', '29'], ['2027-11-24', '2027-11-24', 'vh']];
const kyNghi = d => NGHI.find(([a, b]) => d >= a && d <= b), coLichNghi = y => NGHI.some(k => k[0].startsWith(y + '-'));
function leNgay(d) {
  const x = ngayDu(d), [y, m, n] = pt(d), l = x.l, am = l.leap ? '' : 'a:' + l.d + '-' + l.m, giao = l.d > 28 && l.m === 12 && toLunar(cong(d, 1)).d === 1, cn = thu(d) === THU[0] ? 'c:' + m + '-' + Math.ceil(n / 7) : '', K = [d.slice(5), am, giao && 'giao', x.tiet1 && 't:' + x.tiet1, cn];
  return LE.filter(r => K.includes(r[4]) && y >= (r[5] || 0));
}
const nghiLe = d => coLichNghi(pt(d)[0]) ? !!kyNghi(d) : leNgay(d).some(r => r[3] === 'n') || (l => !l.leap && l.m === 1 && (l.d === 2 || l.d === 3))(ngayDu(d).l);
/* D.hs.le: danh sách id lễ được nhắc, 'tat' là không nhắc gì, chưa có là theo mặc định (nhóm n và p) */
const leNhac = () => { const v = D.hs.le; return v === 'tat' ? [] : v ? v.split(',') : LE.filter(r => r[3] !== 'k').map(r => r[0]); };
function mocLe(a, b, ds = leNhac()) {   // các lễ được nhắc từ ngày a tới b, kèm ngày bắt đầu kỳ nghỉ nếu kỳ nghỉ đến trước ngày lễ
  const R = [];
  for (let d = a; d <= b; d = cong(d, 1)) {
    leNgay(d).forEach(r => { if (!ds.includes(r[0])) return; const k = NGHI.find(k => k[0] === d && k[1] > d && k[2] === r[0]); R.push({ d, id: r[0], ten: r[1], s: k ? 'Nghỉ tới ' + dmy(k[1]).slice(0, 5) : r[3] === 'n' ? 'Ngày nghỉ lễ' : 'Ngày lễ' }); });
    const k = NGHI.find(k => k[0] === d && ds.includes(k[2])); if (k && !leNgay(d).some(r => r[0] === k[2])) R.push({ d, id: k[2] + '-nghi', ten: 'Bắt đầu nghỉ ' + LE.find(r => r[0] === k[2])[1], s: 'Nghỉ tới ' + dmy(k[1]).slice(0, 5) });
  }
  return R;
}
const ramMung = l => l.d === 1 ? 'Mùng một' : l.d === 15 ? 'Rằm' : '';

/* ---- Âm sang dương, có tháng nhuận ---- */
function thangNhuan(y) {   // 0 nếu năm âm y không nhuận
  for (let d = fromLunar(1, 1, y), i = 0; i < 14; i++) { const l = toLunar(d); if (l.y !== y) break; if (l.leap) return l.m; d = cong(d, toLunar(cong(d, 29)).d === 1 ? 29 : 30); } return 0;
}
function amSangDuong(n, m, y, nhuan) {   // { d, dai } ; d rỗng nếu tháng đó không có ngày n
  let a = fromLunar(1, m, y); const dai0 = s => toLunar(cong(s, 29)).d === 1 ? 29 : 30;
  if (nhuan) { if (thangNhuan(y) !== m) return { d: '', dai: 0 }; a = cong(a, dai0(a)); }
  const dai = dai0(a); return { d: n > dai ? '' : cong(a, n - 1), dai };
}

/* ---- Tuổi theo năm: kim lâu, hoang ốc, tam tai ---- */
const HOANG_OC = ['Hoang ốc', 'Nhất cát', 'Nhì nghi', 'Tam địa sát', 'Tứ tấn tài', 'Ngũ thọ tử'];
function hanTuoi(sinhAm, nam) {   // sinhAm: năm sinh âm lịch
  const t = nam - sinhAm + 1, k = t % 9, h = (Math.floor(t / 10) + t % 10) % 6, c = chiN(sinhAm), dau = { 0: 2, 1: 11, 2: 8, 3: 5 }[c % 4];
  return { t, kl: { 1: 'thân', 3: 'thê', 6: 'tử', 8: 'lục súc' }[k] || '', ho: [0, 3, 5].includes(h) ? HOANG_OC[h] : '', tt: mod(chiN(nam) - dau, 12) < 3 };
}
