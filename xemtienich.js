/* Các tiện ích: Lương và thuế, Đếm ngày, Lãi kép, Giá xăng, Giá vàng, và phần không khí, tia UV trong Thời tiết */

/* ---- Lương và thuế thu nhập cá nhân ----
   Thuế: Luật 109/2025/QH15 (biểu 5 bậc), Nghị quyết 110/2025/UBTVQH15 (giảm trừ), từ kỳ tính thuế 2026.
   Bảo hiểm: người lao động đóng 8% hưu trí, 1,5% y tế, 1% thất nghiệp. Trần hai quỹ đầu là 20 lần lương cơ sở (Nghị định 161/2026/NĐ-CP),
   trần thất nghiệp là 20 lần lương tối thiểu vùng (Nghị định 399/2026/NĐ-CP, từ 1/1/2027). Có văn bản mới thì sửa LUAT. */
const LUAT = { tu: '1/1/2027', coSo: 2530000, vung: { 1: 5700000, 2: 5080000, 3: 4450000, 4: 4040000 }, banThan: 15500000, phuThuoc: 6200000, bac: [[10e6, 5], [30e6, 10], [60e6, 20], [100e6, 30], [Infinity, 35]] };
function tinhLuong(g, npt, vung, bhx) {
  const L = LUAT, nen = bhx === null ? g : bhx, a = Math.min(nen, 20 * L.coSo), b = Math.min(nen, 20 * L.vung[vung]), R = Math.round;
  const ht = R(a * .08), yt = R(a * .015), tn = R(b * .01), bh = ht + yt + tn, gt = L.banThan + npt * L.phuThuoc, tt = Math.max(0, g - bh - gt);
  let d = 0; const bac = L.bac.map(([den, p]) => { const phan = Math.max(0, Math.min(tt, den) - d), r = { tu: d, den, p, phan, thue: phan * p / 100 }; d = den; return r; });
  const thue = R(bac.reduce((s, x) => s + x.thue, 0));
  return { g, ht, yt, tn, bh, gt, tt, bac, thue, net: g - bh - thue };
}
function nguocLuong(net, npt, vung, bhx) {   // thực nhận luôn tăng theo lương gộp nên dò chia đôi được
  let a = 0, b = net * 2 + 1e8; while (b - a > 1) { const m = Math.floor((a + b) / 2); if (tinhLuong(m, npt, vung, bhx).net >= net) b = m; else a = m; } return tinhLuong(b, npt, vung, bhx);
}
C.luong = {
  f: () => { const n = lay0('luong', 'chieu', 'gop') === 'net', r = lay0('luong', 'bh', 'het') === 'rieng'; return [
    { i: 'chieu', t: 'Bạn đang biết', l: 'seg', d: 'gop', op: [['gop', 'Lương gộp'], ['net', 'Thực nhận']] },
    { i: 'x', t: n ? 'Thực nhận mỗi tháng' : 'Lương gộp mỗi tháng', l: 'tien', d: '20000000' },
    { i: 'npt', t: 'Người phụ thuộc', l: 'so', d: '0', dv: 'người', nua: 1 },
    { i: 'vung', t: 'Vùng lương', l: 'sel', d: '1', op: [['1', 'Vùng I'], ['2', 'Vùng II'], ['3', 'Vùng III'], ['4', 'Vùng IV']], nua: 1 },
    { i: 'bh', t: 'Lương đóng bảo hiểm', l: 'seg', d: 'het', op: [['het', 'Cả lương gộp'], ['rieng', 'Mức khác']] },
    ...(r ? [{ i: 'bhx', t: 'Mức lương đóng bảo hiểm', l: 'tien', d: '10000000' }] : [])]; },
  t: v => { const x = so(v.x), n = Math.round(so(v.npt)), b = v.bh === 'rieng' ? so(v.bhx) : null; if (!(x > 0) || x > 1e11 || n < 0 || n > 20 || b !== null && !(b >= 0)) return null; const q = (v.chieu === 'net' ? nguocLuong : tinhLuong)(x, n, v.vung, b); return b !== null && b > q.g ? null : q; },
  k: v => { const q = C.luong.t(v), d = x => nf(x) + ' đ'; if (!q) return kqTo('Chưa tính được', '–', 'Nhập số tiền, tối đa 20 người phụ thuộc. Mức đóng bảo hiểm không được cao hơn lương gộp.');
    return v.chieu === 'net' ? kqTo('Lương gộp cần có', d(q.g), 'để thực nhận ' + d(q.net), [['Bảo hiểm', d(q.bh)], ['Thuế', d(q.thue)]]) : kqTo('Thực nhận mỗi tháng', d(q.net), 'bằng ' + nf(q.net / q.g * 100, 1) + '% lương gộp', [['Bảo hiểm', d(q.bh)], ['Thuế', d(q.thue)]]); },
  duoi: v => { const q = C.luong.t(v); if (!q) return ''; const h = (a, b, c = '') => `<div class="row tnr"><span class="op"><span class="t">${a}</span>${c ? `<span class="s">${c}</span>` : ''}</span><strong class="tn">${b}</strong></div>`, n = Math.round(so(v.npt));
    return `<h2>Từng khoản</h2>` + the(h('Lương gộp', nf(q.g)) + h('Hưu trí, tử tuất 8%', '−' + nf(q.ht)) + h('Bảo hiểm y tế 1,5%', '−' + nf(q.yt)) + h('Bảo hiểm thất nghiệp 1%', '−' + nf(q.tn)) + h('Thuế thu nhập cá nhân', '−' + nf(q.thue), q.tt ? 'Tính trên ' + nf(q.tt) + ' đ' : 'Chưa tới mức phải nộp') + h('Thực nhận', nf(q.net))) +
      `<details><summary>Thuế từng bậc</summary><p class="s">Thu nhập tính thuế là lương gộp trừ bảo hiểm ${nf(q.bh)} đ, trừ ${nf(LUAT.banThan)} đ cho bản thân${n ? ' và ' + nf(n * LUAT.phuThuoc) + ' đ cho ' + n + ' người phụ thuộc' : ''}.</p>${bang(['Bậc', 'Thuế suất', 'Phần tính thuế', 'Thuế'], q.bac.map((x, i) => [i + 1, x.p + '%', nf(x.phan), nf(x.thue)]))}</details>` +
      `<p class="hint">Cho người cư trú có hợp đồng từ 3 tháng, mức áp dụng từ ${LUAT.tu}. Trần đóng bảo hiểm xã hội, y tế là ${nf(20 * LUAT.coSo)} đ, thất nghiệp vùng này là ${nf(20 * LUAT.vung[v.vung])} đ. Chưa tính phụ cấp miễn thuế, giảm trừ y tế, học phí, từ thiện. Số cuối năm theo quyết toán có thể khác.</p>`; }
};

/* ---- Đếm ngày: mốc đã lưu ở D.dem, hai công cụ tính ở C.demk (khoảng cách) và C.demc (cộng trừ) ---- */
S.demM = 'moc';
function cachNgay(a, b) {   // a <= b: số năm, tháng, ngày lẻ
  let k = Math.max(0, Math.floor((dn(b) - dn(a)) / 30.44) - 2); while (addM(a, k + 1) <= b) k++; return [Math.floor(k / 12), k % 12, dn(b) - dn(addM(a, k))];
}
const chuCach = ([y, m, d]) => [y && y + ' năm', m && m + ' tháng', d && d + ' ngày'].filter(Boolean).join(' ') || '0 ngày';
function demMoc(r, t) {
  const d = KY[r.lap] ? r.ngay >= t ? r.ngay : cacKy(r.ngay, r.lap, t, cong(t, 800), 1)[0] : r.ngay, n = dn(d) - dn(t), o = { r, d, n };
  if (n < 0) { const q = -n, tron = [100, 200, 300, 500, 1000].find(x => x > q) || (Math.floor(q / 1000) + 1) * 1000; o.phu = chuCach(cachNgay(d, t)); o.toi = 'Tròn ' + nf(tron) + ' ngày vào ' + dmy(cong(d, tron)); }
  else { o.phu = n > 31 ? 'Còn ' + chuCach(cachNgay(t, d)) : ''; if (KY[r.lap] && d > r.ngay) o.toi = 'Lần thứ ' + (r.lap === 'Hằng năm' ? pt(d)[0] - pt(r.ngay)[0] : toLunar(d).y - toLunar(r.ngay).y) + ' kể từ ' + dmy(r.ngay); }
  return o;
}
const ngayOk = s => /^\d{4}-\d\d-\d\d$/.test(s) && s >= '1900-02-01' && s <= '2199-12-31';
C.demk = {
  f: () => [{ i: 'a', t: 'Từ ngày', l: 'date', d: T(), nua: 1 }, { i: 'b', t: 'Đến ngày', l: 'date', d: iso(pt(T())[0], 12, 31), nua: 1 }, { i: 'ca', t: 'Tính cả ngày đầu', l: 'seg', d: 'ko', op: [['ko', 'Không'], ['co', 'Có']] }],
  k: v => { if (!ngayOk(v.a) || !ngayOk(v.b)) return kqTo('Chưa tính được', '–', 'Chọn đủ hai ngày, từ năm 1900 tới 2199.');
    const [a, b] = v.a <= v.b ? [v.a, v.b] : [v.b, v.a], ca = v.ca === 'co', n = dn(b) - dn(a) + (ca ? 1 : 0); let lam = 0; const d0 = ca ? a : cong(a, 1), tu = Math.floor(n / 7); lam = tu * 5; for (let i = tu * 7; i < n; i++) { const w = mod(dn(d0) + i + 4, 7); if (w && w < 6) lam++; }
    return kqTo(thu(a) + ' ' + dmy(a) + ' tới ' + thu(b).toLowerCase() + ' ' + dmy(b), nf(n) + ' ngày', chuCach(cachNgay(a, ca ? cong(b, 1) : b)), [['Số tuần', tu ? nf(tu) + ' tuần' + (n % 7 ? ', ' + n % 7 + ' ngày' : '') : 'Chưa đủ 1 tuần'], ['Thứ Hai tới thứ Sáu', nf(lam) + ' ngày']]) + '<p class="hint">Ngày làm việc chưa trừ ngày lễ.</p>'; }
};
C.demc = {
  f: () => [{ i: 'a', t: 'Từ ngày', l: 'date', d: T() }, { i: 'h', t: 'Chiều', l: 'seg', d: 'sau', op: [['sau', 'Về sau'], ['truoc', 'Về trước']] }, { i: 'n', t: 'Số lượng', l: 'so', d: '100', dv: '', nua: 1 }, { i: 'dv', t: 'Đơn vị', l: 'sel', d: 'ngay', op: [['ngay', 'Ngày'], ['tuan', 'Tuần'], ['thang', 'Tháng'], ['nam', 'Năm']], nua: 1 }],
  t: v => { const n = Math.round(so(v.n)) * (v.h === 'truoc' ? -1 : 1); if (!ngayOk(v.a) || Math.abs(n) > 110000) return ''; const d = v.dv === 'ngay' ? cong(v.a, n) : v.dv === 'tuan' ? cong(v.a, 7 * n) : addM(v.a, v.dv === 'nam' ? 12 * n : n); return ngayOk(d) ? d : ''; },
  k: v => { const d = C.demc.t(v); if (!d) return kqTo('Chưa tính được', '–', 'Kết quả phải nằm trong khoảng từ năm 1900 tới 2199.'); const l = toLunar(d);
    return kqTo(thu(d), dmy(d), rel(d), [['Âm lịch', l.d + '/' + l.m + (l.leap ? ' nhuận' : '') + '/' + l.y], ['Cách hôm nay', nf(Math.abs(dn(d) - dn(T()))) + ' ngày']]) + '<button class="btn full" data-demluu="1">Lưu thành mốc đếm ngày</button>'; }
};
U.dem = () => {
  const dau = seg('demM', [['moc', 'Mốc của bạn'], ['demk', 'Khoảng cách'], ['demc', 'Cộng trừ']]); if (S.demM !== 'moc') return dau + tinhTrang(S.demM);
  const t = T(), A = D.dem.map(r => demMoc(r, t)).sort((x, y) => (x.n < 0) - (y.n < 0) || Math.abs(x.n) - Math.abs(y.n));
  return dau + (A.length ? '<div class="o2">' + A.map(o => `<button class="card demt${o.n < 0 ? ' qua' : ''}" data-mo="dem:${o.r.id}"><span class="dem-s"><b>${o.n ? nf(Math.abs(o.n)) : 'Nay'}</b>${o.n ? `<span>${o.n < 0 ? 'ngày đã qua' : 'ngày nữa'}</span>` : ''}</span><span class="op"><span class="t">${esc(o.r.ten)}</span><span class="s">${thu(o.d)}, ${dmy(o.d)}</span>${[o.phu, o.toi].filter(Boolean).map(x => `<span class="s">${x}</span>`).join('')}</span></button>`).join('') + '</div>' : trong('Chưa có mốc nào. Ví dụ ngày đi du lịch, ngày bắt đầu đi làm, ngày cưới.')) +
    '<button class="btn main full" data-them="dem">Thêm mốc</button><p class="hint">Ở đây chỉ đếm, không báo ra điện thoại. Muốn được nhắc thì thêm Sự kiện.</p>';
};
document.addEventListener('click', e => { if (e.target.closest('[data-demluu]')) { const d = C.demc.t(lay('demc')); if (d) form('dem', { ten: '', ngay: d, lap: 'Không' }, 1); } });

/* ---- Lãi kép ----
   Lãi năm r, nhập gốc m lần mỗi năm, quy ra lãi tháng tương đương để tiền góp giữa kỳ cũng được tính. Góp vào đầu mỗi tháng. */
const laiThang = (r, m) => Math.pow(1 + r / 100 / m, m / 12) - 1;
function laiKep(P, gop, r, m, n) {   // n tháng, trả về số dư từng tháng
  const i = laiThang(r, m), L = []; let s = P;
  for (let t = 1; t <= n; t++) { s = (s + gop) * (1 + i); L.push({ t, von: P + gop * t, co: s }); } return L;
}
const laiDonT = (P, gop, r, n) => r / 1200 * (P * n + gop * n * (n + 1) / 2);   // cùng số tiền, lãi không nhập gốc
const namThang = n => { const y = Math.floor(n / 12), t = n % 12; return [y ? y + ' năm' : '', t ? t + ' tháng' : ''].filter(Boolean).join(' '); };
C.kep = {
  f: () => [{ i: 'P', t: 'Số tiền ban đầu', l: 'tien', d: '100000000' }, { i: 'gop', t: 'Góp thêm mỗi tháng', l: 'tien', d: '5000000' }, { i: 'r', t: 'Lãi mỗi năm', l: 'so', d: '7', dv: '%', nua: 1 }, { i: 'nam', t: 'Để trong', l: 'so', d: '10', dv: 'năm', nua: 1 },
    { i: 'm', t: 'Lãi nhập gốc mỗi', l: 'seg', d: '1', op: [['12', 'Tháng'], ['4', 'Quý'], ['1', 'Năm']] }, { i: 'lp', t: 'Lạm phát mỗi năm', l: 'so', d: '3', dv: '%' }],
  t: v => { const P = so(v.P), g = so(v.gop), r = so(v.r, 1), n = Math.round(so(v.nam, 1) * 12), lp = so(v.lp, 1), m = +v.m;
    return P < 0 || g < 0 || !(P + g > 0) || r < 0 || r > 100 || n < 1 || n > 600 || lp < 0 || lp > 100 ? null : { P, g, r, n, lp, m, L: laiKep(P, g, r, m, n) }; },   // trên 1 triệu tỷ thì báo ở k
  k: v => { const q = C.kep.t(v); if (!q) return kqTo('Chưa tính được', '–', 'Nhập số tiền ban đầu hoặc tiền góp, lãi và lạm phát từ 0 tới 100%, thời gian tới 50 năm.');
    const c = q.L[q.n - 1], lai = c.co - c.von; if (c.co > 1e15) return kqTo('Số quá lớn', '–', 'Kết quả vượt 1 triệu tỷ đồng. Hãy giảm số tiền, mức lãi hoặc số năm.');
    return kqTo('Sau ' + namThang(q.n) + ' có', gon(c.co), q.lp ? 'Mua được như ' + gon(c.co / Math.pow(1 + q.lp / 100, q.n / 12)) + ' hôm nay' : '', [['Tiền bỏ vào', gon(c.von)], ['Tiền lãi', gon(lai)], ['Riêng lãi sinh lãi', gon(Math.max(0, lai - laiDonT(q.P, q.g, q.r, q.n)))]]); },
  duoi: v => { const q = C.kep.t(v); if (!q || q.L[q.n - 1].co > 1e15) return ''; const { P, g, r, m, n, L } = q, co = L[n - 1].co, it = n <= 24;
    const N = L.filter(x => it || x.t % 12 === 0 || x.t === n), ten = x => it ? 'Tháng ' + x.t : x.t % 12 ? namThang(x.t) : 'Năm ' + x.t / 12;
    const cuoi = (a, b, c) => laiKep(P, a, b, m, c)[c - 1].co, doi = r > 0 ? Math.ceil(Math.log(2) / Math.log(1 + laiThang(r, m)) - 1e-9) : 0;
    const thu = [...(n + 60 <= 600 ? [['Để thêm 5 năm', cuoi(g, r, n + 60)]] : []), ['Lãi thêm 1% mỗi năm', cuoi(g, r + 1, n)], ['Góp thêm 1 triệu mỗi tháng', cuoi(g + 1e6, r, n)]];
    return (N.length > 1 ? `<h2>Tiền lớn dần</h2><div class="card pad">${chu('Tiền bỏ vào', 'Tiền lãi')}${cot(N.map(x => ({ t: ten(x), a: x.von, b: x.co - x.von })), 'Tiền bỏ vào và tiền lãi cộng dồn')}</div>` : '')
      + '<h2>Nếu đổi một chút</h2>' + the(thu.map(([t, x]) => `<div class="row"><span class="op"><span class="t">${t}</span><span class="s">Có ${gon(x)}</span></span><strong>+${gon(x - co)}</strong></div>`).join(''))
      + (doi ? `<p class="hint">Với mức lãi này, một khoản để yên sẽ gấp đôi sau khoảng ${namThang(doi)}.</p>` : '')
      + `<details><summary>${it ? 'Từng tháng' : 'Từng năm'}</summary>${bang([it ? 'Tháng' : 'Năm', 'Bỏ vào', 'Lãi', 'Tổng'], N.map(x => [it ? x.t : nf(x.t / 12, 1), ...[x.von, x.co - x.von, x.co].map(y => nf(y / 1e6, 1))]))}<p class="hint">Đơn vị: triệu đồng, cộng dồn từ đầu.</p></details>`
      + '<p class="hint">Mức lãi và lạm phát là số bạn giả định, giữ nguyên suốt thời gian. Đầu tư thật có năm lên năm xuống. Tiền góp vào đầu mỗi tháng, chưa trừ thuế và phí. Muốn biết cần góp bao nhiêu để đạt một số tiền thì app Tài Sản đã có.</p>'; }
};

/* ---- Giá xăng: GitHub Actions chép bảng Petrolimex từ webgia.com vào nhánh ty-gia ----
   ds: [tên, vùng 1, vùng 2, vùng 1 lần trước, vùng 2 lần trước], doi: ngày thấy giá đổi. Số dưới đây chỉ dùng khi chưa lấy được số mới */
let XG = { luc: '04:00 31/12/2026', doi: '', ds: [['Xăng E10 RON 95 mức 5', 20930, 21340], ['Xăng E10 RON 95 mức 3', 18630, 19000], ['Xăng E5 RON 92 mức 2', 17900, 18250], ['Dầu DO 0,001S mức 5', 24450, 24930], ['Dầu DO 0,05S mức 2', 22350, 22790], ['Dầu hỏa 2-K', 22020, 22460]] };
let xgHoi = 0, xgLoi = '';
const nhanXg = o => { if (o && Array.isArray(o.ds) && o.ds.length && o.ds.every(x => typeof x[0] === 'string' && x[1] > 0 && x[2] > 0)) XG = o; };
nhanXg(LS.js('xang'));
async function layXg() {
  if (Date.now() - xgHoi < 36e5) return; xgHoi = Date.now();
  try { const r = await fetch('https://raw.githubusercontent.com/thanhtungdng/ca-nhan/ty-gia/xang.json', { cache: 'no-cache' }); if (!r.ok) throw Error('máy chủ báo lỗi ' + r.status + '.'); const o = await r.json(); nhanXg(o); LS.set('xang', JSON.stringify(o)); xgLoi = ''; }
  catch (e) { xgLoi = e instanceof TypeError ? 'không có mạng.' : e.message; xgHoi = Date.now() - 35e5; }
  if (S.tab === 'ich' && S.ich === 'xang') { if (banTay()) tinhLai('xang'); else ve(1); }
}
C.xang = {
  f: () => { const d = lay0('xang', 'kieu', 'tien') === 'duong'; return [
    { i: 'loai', t: 'Loại', l: 'sel', d: (XG.ds.find(x => /E10 RON 95 mức 3/.test(x[0])) || XG.ds[0])[0], op: XG.ds.map(x => [x[0], x[0]]) },
    { i: 'vung', t: 'Vùng giá', l: 'seg', d: '1', op: [['1', 'Vùng 1'], ['2', 'Vùng 2']] },
    { i: 'kieu', t: 'Muốn tính', l: 'seg', d: 'tien', op: [['tien', 'Số lít đổ được'], ['duong', 'Tiền đi đường']] },
    ...(d ? [{ i: 'km', t: 'Quãng đường', l: 'so', d: '100', dv: 'km', nua: 1 }, { i: 'l', t: 'Mức tiêu hao', l: 'so', d: '7', dv: 'lít/100 km', nua: 1 }] : [{ i: 'x', t: 'Số tiền đổ', l: 'tien', d: '100000' }])]; },
  k: v => { const g = XG.ds.find(x => x[0] === v.loai)[+v.vung], gia = nf(g) + ' đ một lít, vùng ' + v.vung;
    if (v.kieu === 'duong') { const km = so(v.km), l = km * so(v.l, 1) / 100; return l > 0 ? kqTo('Tiền xăng dầu', nf(l * g) + ' đ', gia, [['Lượng dùng', nf(l, 2) + ' lít'], ['Mỗi km', nf(l * g / km) + ' đ']]) : kqTo('Chưa tính được', '–', 'Nhập quãng đường và mức tiêu hao.'); }
    const x = so(v.x); return x > 0 ? kqTo('Đổ được', nf(x / g, 2) + ' lít', gia) : kqTo('Chưa tính được', '–', 'Nhập số tiền đổ.'); },
  duoi: v => { const i = +v.vung; return `<h2>Giá vùng ${i}</h2>` + the(XG.ds.map(x => { const c = x[i + 2] ? x[i] - x[i + 2] : 0; return `<button class="row nutd" data-c="xang:loai:${esc(x[0])}"><span class="op"><span class="t">${esc(x[0])}</span>${c ? `<span class="s">${c > 0 ? 'Tăng' : 'Giảm'} ${nf(Math.abs(c))} đ</span>` : ''}</span><strong>${nf(x[i])}</strong></button>`; }).join('')) +
    `<p class="hint">Đồng một lít, giá bán lẻ Petrolimex, chép từ webgia.com lúc ${esc(XG.luc)}.${XG.doi ? ' Giá đổi gần nhất: ' + dmy(XG.doi) + '.' : ''}${xgLoi ? ' Chưa lấy được số mới: ' + esc(xgLoi) : ''} Vùng 2 là nơi xa cảng, kho đầu mối. Cây xăng hãng khác có thể khác giá.</p>`; }
};

/* ---- Giá vàng, bạc: .github/gia-vang.py ghi vang.json vào nhánh ty-gia ----
   ds: l là v vàng, b bạc, n nữ trang; g là số gam của đơn vị niêm yết; mua là giá tiệm mua vào, ban là giá tiệm bán ra; t là [ngày, mua, bán] của ngày trước đó.
   ls: lịch sử [ngày, mua, bán] của vài loại. tg: giá thế giới USD một ounce. Số dưới đây chỉ dùng khi chưa lấy được số mới */
let VG = {"ds":[{"ten":"Nhẫn tròn DOJI Hưng Thịnh Vượng","l":"v","g":3.75,"mua":12900000,"ban":13350000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Kim TT, AVPL DOJI","l":"v","g":3.75,"mua":12900000,"ban":13350000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Vàng miếng SJC tại DOJI","l":"v","g":3.75,"mua":12910000,"ban":13310000,"ngay":"2027-01-01","gio":"18:00"},{"ten":"Vàng miếng SJC","l":"v","g":3.75,"mua":12910000,"ban":13310000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Nhẫn SJC 99,99%","l":"v","g":3.75,"mua":12890000,"ban":13290000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Vàng PNJ","l":"v","g":3.75,"mua":12600000,"ban":13050000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Nhẫn trơn Bảo Tín Minh Châu","l":"v","g":3.75,"mua":12990000,"ban":13390000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Nhẫn tròn Phú Quý","l":"v","g":3.75,"mua":12950000,"ban":13310000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Vàng miếng SJC tại Mi Hồng","l":"v","g":3.75,"mua":13200000,"ban":13350000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Vàng 99,9% Mi Hồng","l":"v","g":3.75,"mua":13200000,"ban":13350000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Nữ trang DOJI 99,99%","l":"n","g":3.75,"mua":12150000,"ban":12550000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Nữ trang DOJI 99,9%","l":"n","g":3.75,"mua":12100000,"ban":12500000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Nữ trang DOJI 99%","l":"n","g":3.75,"mua":11870000,"ban":12300000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Bạc DOJI 1 lượng","l":"b","g":37.5,"mua":1566000,"ban":1636000,"ngay":"2027-01-01","gio":"18:00"},{"ten":"Bạc DOJI 5 lượng","l":"b","g":187.5,"mua":7830000,"ban":8180000,"ngay":"2027-01-01","gio":"18:00"},{"ten":"Bạc 999 tại DOJI, miếng, thanh, thỏi","l":"b","g":37.5,"mua":1526000,"ban":1606000,"ngay":"2027-01-01","gio":"18:00"},{"ten":"Bạc thỏi Bảo Tín Mạnh Hải 1 lượng","l":"b","g":37.5,"mua":1523000,"ban":1570000,"ngay":"2027-01-01","gio":"20:40"},{"ten":"Bạc thỏi Bảo Tín Mạnh Hải 1 kg","l":"b","g":1000,"mua":40614000,"ban":41867000,"ngay":"2027-01-01","gio":"20:40"}],"ls":{},"tg":{"v":{"gia":3588.9,"luc":"2027-01-01 04:59","n":[]},"b":{"gia":42.54,"luc":"2027-01-01 04:59","n":[]}}};
const VG_NHAN = 'Nhẫn tròn DOJI Hưng Thịnh Vượng', VG_SJC = 'Vàng miếng SJC', OZ_G = 31.1034768, VG_DV = { chi: ['chỉ', 3.75], luong: ['lượng', 37.5], kg: ['kg', 1000] };
let vgHoi = 0, vgLoi = ''; Object.assign(S, { vgNguon: 'nuoc', vgKy: '90' });
const nhanVg = o => { if (o && Array.isArray(o.ds) && ['v', 'b'].every(l => o.ds.some(x => x.l === l)) && o.ds.every(x => typeof x.ten === 'string' && x.mua > 0 && x.ban > 0 && x.g > 0 && NGAYV.test(x.ngay))) VG = o; };
nhanVg(LS.js('vang'));
async function layVg() {
  layTg(); if (Date.now() - vgHoi < 18e5) return; vgHoi = Date.now();
  try { const r = await fetch('https://raw.githubusercontent.com/thanhtungdng/ca-nhan/ty-gia/vang.json', { cache: 'no-cache' }); if (!r.ok) throw Error('máy chủ báo lỗi ' + r.status + '.'); const o = await r.json(); nhanVg(o); LS.set('vang', JSON.stringify(o)); vgLoi = ''; }
  catch (e) { vgLoi = e instanceof TypeError ? 'không có mạng.' : e.message; vgHoi = Date.now() - 174e4; }
  if (S.tab === 'ich' && S.ich === 'vang') { if (banTay()) tinhLai('vang'); else ve(1); }
}
const vgBac = () => lay0('vang', 'kim', 'v') === 'b', vgChi = b => b ? VG_DV.luong : VG_DV.chi, vgThuong = s => s[0].toLowerCase() + s.slice(1);
const vgNgan = d => dmy(d).slice(0, 5), vgLech = c => c ? (c > 0 ? 'tăng ' : 'giảm ') + nf(Math.abs(c)) : 'không đổi';
C.vang = {
  f: () => { const b = vgBac(), ban = lay0('vang', 'kieu', 'ban') === 'ban', L = VG.ds.filter(x => b ? x.l === 'b' : x.l !== 'b'), dv = b ? ['luong', 'kg', 'chi'] : ['chi', 'luong'], chon = lay0('vang', 'dv', dv[0]); return [
    { i: 'kim', t: 'Kim loại', l: 'seg', d: 'v', op: [['v', 'Vàng'], ['b', 'Bạc']] },
    { i: 'loai', t: 'Loại', l: 'sel', d: L[0].ten, op: L.map(x => [x.ten, x.ten]) },
    { i: 'kieu', t: 'Bạn muốn', l: 'seg', d: 'ban', op: [['ban', 'Bán cho tiệm'], ['mua', 'Mua của tiệm']] },
    { i: b ? 'xb' : 'x', t: 'Số lượng', l: 'so', d: '1', dv: VG_DV[dv.includes(chon) ? chon : dv[0]][0], nua: 1 },
    { i: 'dv', t: 'Đơn vị', l: 'sel', d: dv[0], op: dv.map(k => [k, k === 'luong' ? 'Lượng (cây)' : k === 'kg' ? 'Kilôgam' : 'Chỉ']), ve: 1, nua: 1 },
    ...(ban ? [{ i: b ? 'gvb' : 'gv', t: 'Giá bạn đã mua, một ' + vgChi(b)[0] + ' (để 0 nếu không cần)', l: 'tien', d: '0' }] : [])]; },
  k: v => { const b = v.kim === 'b', r = VG.ds.find(x => x.ten === v.loai), x = so(b ? v.xb : v.x, 1), [dv, g] = VG_DV[v.dv], [dn1, g1] = vgChi(b), ban = v.kieu === 'ban', gam = x * g, gia = ban ? r.mua : r.ban, von = ban ? so(b ? v.gvb : v.gv) : 0;
    if (!(x > 0) || gam > 1e7) return kqTo('Chưa tính được', '–', 'Nhập số lượng lớn hơn 0.');
    const tien = gam * gia / r.g, goc = gam * von / g1, lai = tien - goc;
    return kqTo(ban ? 'Bán được' : 'Mua hết', nf(tien) + ' đ', nf(x, 3) + ' ' + dv + ', ' + vgThuong(r.ten), [['Tiệm mua vào, một ' + dn1, nf(r.mua / r.g * g1) + ' đ'], ['Tiệm bán ra, một ' + dn1, nf(r.ban / r.g * g1) + ' đ'],
      ...(von > 0 ? [[Math.abs(lai) < .5 ? 'Hòa vốn' : lai > 0 ? 'Đang lãi' : 'Đang lỗ', nf(Math.abs(lai)) + ' đ (' + nf(Math.abs(lai) / goc * 100, 1) + '%)']] : []), ['Chênh mua và bán', nf(gam * (r.ban - r.mua) / r.g) + ' đ']]); },
  duoi: v => { const b = v.kim === 'b', r = VG.ds.find(x => x.ten === v.loai), L = VG.ds.filter(x => b ? x.l === 'b' : x.l !== 'b'), moi = VG.ds.reduce((a, x) => x.ngay + x.gio > a.ngay + a.gio ? x : a), cot = v.kieu === 'ban' ? 1 : 2, [dv, g1] = vgChi(b);
    const dong = x => { const c = x.t && (cot === 1 ? x.mua : x.ban) - x.t[cot], p = [x.t && (cot === 1 ? 'Mua vào ' : 'Bán ra ') + vgLech(c) + ' so với ' + vgNgan(x.t[0]), b && x.g !== g1 && 'Tính ra một lượng: ' + nf(x.mua / x.g * g1) + ' và ' + nf(x.ban / x.g * g1), x.ngay < moi.ngay && 'Giá cũ, ngày ' + dmy(x.ngay)].filter(Boolean);
      return `<button class="vgd${x === r ? ' on' : ''}" data-c="vang:loai:${esc(x.ten)}"${x === r ? ' aria-current="true"' : ''}><span class="op"><span class="t">${esc(x.ten)}</span>${p.map(y => `<span class="s">${y}</span>`).join('')}</span><strong>${nf(x.mua)}</strong><strong>${nf(x.ban)}</strong></button>`; };
    const bangGia = X => '<div class="card vgb"><div class="vgd"><span></span><span>Mua vào</span><span>Bán ra</span></div>' + X.map(dong).join('') + '</div>', nt = L.filter(x => x.l === 'n'), cu = dn(T()) - dn(moi.ngay);
    const w = VG.tg && VG.tg[b ? 'b' : 'v'], usd = TG.USD && TG.USD[3], tg = w && usd ? w.gia * usd / OZ_G * g1 : 0, h = (a, z, c = '') => `<div class="row tnr"><span class="op"><span class="t">${a}</span>${c ? `<span class="s">${c}</span>` : ''}</span><strong class="tn">${z}</strong></div>`, lech = r.ban / r.g * g1 - tg;
    return (cu > 1 ? `<p class="loi">Giá đang hiện là của ngày ${dmy(moi.ngay)}, ${cu} ngày chưa có số mới.</p>` : '') + (!b && !L.some(x => x.ten === VG_NHAN) ? '<p class="loi">Chưa lấy được giá nhẫn DOJI trong 7 ngày qua.</p>' : '') +
      (b ? '<h2>Giá bạc</h2>' + bangGia(L) : '<h2>Giá một chỉ</h2>' + bangGia(L.filter(x => x.l === 'v'))) + vgHinh(b, r, cot) +
      (tg ? '<h2>So với thế giới</h2>' + the(h('Một ounce', nf(w.gia, 2) + ' USD', 'Hợp đồng COMEX, lúc ' + esc(w.luc.slice(11)) + ' ' + vgNgan(w.luc.slice(0, 10))) + h('Quy ra một ' + dv, nf(tg) + ' đ', 'Theo giá USD bán ra của Vietcombank') + h('Loại đang chọn bán ra ' + (lech < 0 ? 'thấp hơn' : 'cao hơn'), nf(Math.abs(lech)) + ' đ', nf(Math.abs(lech) / tg * 100, 1) + '% so với thế giới')) : '') +
      (nt.length ? `<details${r.l === 'n' ? ' open' : ''}><summary>Nữ trang DOJI</summary>${bangGia(nt)}</details>` : '') +
      `<p class="hint">Cập nhật ${esc(moi.gio)} ngày ${dmy(moi.ngay)}, vài lần một ngày nên có thể chậm vài giờ.${vgLoi ? ' Chưa lấy được số mới: ' + esc(vgLoi) : ''} Nhẫn và nữ trang DOJI lấy từ topi.vn, các loại khác từ webgia.com, thế giới từ Yahoo Finance. Mua vào, bán ra là giá của tiệm. 1 lượng = 10 chỉ = 37,5 gam. Quy đổi thế giới chưa tính thuế, phí. Hỏi lại tiệm trước khi mua bán.</p>`; }
};
/* Biểu đồ giá: trong nước theo loại đang chọn, chưa đủ hai ngày thì vàng mượn SJC. Chạm hoặc rê để xem từng ngày */
let vgBd = null;
function vgHinh(b, r, cot) {
  const ls = VG.ls || {}, co = k => (ls[k] || []).length > 1, w = ((VG.tg || {})[b ? 'b' : 'v'] || {}).n || [], ten = co(r.ten) ? r.ten : !b && co(VG_SJC) ? VG_SJC : '', ngoai = S.vgNguon === 'tg' || !ten;
  const het = (ngoai ? w.map(x => [x[0], x[1]]) : ls[ten].map(x => [x[0], x[cot]])), D0 = het.filter(x => x[0] >= cong(T(), -S.vgKy)); if (het.length < 2) return '';
  const nut = '<h2>Giá mấy tháng qua</h2>' + (ten && w.length > 1 ? seg('vgNguon', [['nuoc', 'Trong nước'], ['tg', 'Thế giới']]) : '') + seg('vgKy', [['30', '1 tháng'], ['90', '3 tháng'], ['180', '6 tháng']]);
  if (D0.length < 2) return nut + '<div class="card pad s">Khoảng này chưa đủ hai ngày có giá.</div>';
  const so1 = D0.map(x => x[1]), lo = Math.min(...so1), hi = Math.max(...so1), n0 = dn(D0[0][0]), n1 = dn(D0[D0.length - 1][0]), X = d => 4 + 312 * (dn(d) - n0) / (n1 - n0), Y = g => 112 - 100 * (g - lo) / (hi - lo || 1), dv = ngoai ? ' USD' : ' đ', le = ngoai ? 2 : 0, cuoi = D0[D0.length - 1], pt1 = (cuoi[1] / D0[0][1] - 1) * 100;
  vgBd = D0.map(x => [X(x[0]), Y(x[1]), dmy(x[0]), nf(x[1], le) + dv]); const c = vgBd[vgBd.length - 1];
  return nut + `<div class="card pad"><span class="s">${ngoai ? (b ? 'Bạc' : 'Vàng') + ' thế giới, một ounce' : esc(ten) + ', tiệm ' + (cot === 1 ? 'mua vào' : 'bán ra')}</span><div class="vgo" id="vgo" aria-live="off"><b>${c[3]}</b><span class="s">${c[2]}</span></div>
<svg class="duong vgs" id="vgs" viewBox="0 0 320 120" role="img" aria-label="Từ ${dmy(D0[0][0])} tới ${dmy(cuoi[0])}, thấp nhất ${nf(lo, le) + dv}, cao nhất ${nf(hi, le) + dv}"><path class="vgl" d="M4 12H316M4 112H316"/><polyline points="${vgBd.map(x => x[0].toFixed(1) + ',' + x[1].toFixed(1)).join(' ')}"/><path class="vgk" id="vgk" d="M${c[0]} 8V116"/><circle id="vgc" cx="${c[0]}" cy="${c[1]}" r="4.5"/></svg>
<div class="cotn"><span>${dmy(D0[0][0])}</span><span>${dmy(cuoi[0])}</span></div><p class="s">Thấp nhất ${nf(lo, le) + dv}, cao nhất ${nf(hi, le) + dv}. ${Math.abs(pt1) < .05 ? 'Cuối kỳ bằng đầu kỳ' : 'Cuối kỳ ' + (pt1 > 0 ? 'cao' : 'thấp') + ' hơn đầu kỳ ' + nf(Math.abs(pt1), 1) + '%'}.</p></div>` +
    (!ngoai && ten !== r.ten && ls[r.ten] ? `<p class="hint">Giá ${vgThuong(r.ten)} bắt đầu được ghi từ ${dmy(ls[r.ten][0][0])}, từ ngày hôm sau sẽ có biểu đồ riêng. Trong lúc chờ, đây là giá SJC.</p>` : '') +
    `<details><summary>Giá từng ngày</summary>${bang(['Ngày', ngoai ? 'USD một ounce' : cot === 1 ? 'Mua vào' : 'Bán ra'], D0.slice(-31).reverse().map(x => [dmy(x[0]), nf(x[1], le)]))}</details>`;
}
function vgRe(e) {
  const s = e.target.closest && e.target.closest('#vgs'); if (!s || !vgBd) return; const q = s.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * 320, p = vgBd.reduce((a, z) => Math.abs(z[0] - x) < Math.abs(a[0] - x) ? z : a);
  $('vgo').innerHTML = `<b>${p[3]}</b><span class="s">${p[2]}</span>`; $('vgk').setAttribute('d', `M${p[0]} 8V116`); $('vgc').setAttribute('cx', p[0]); $('vgc').setAttribute('cy', p[1]);
}
document.addEventListener('pointermove', vgRe); document.addEventListener('pointerdown', vgRe);

/* ---- Không khí và tia UV: Open-Meteo, dữ liệu CAMS ---- */
const AQI = [[50, 'Tốt', '#2c9a5b', 'Ra ngoài bình thường.'], [100, 'Trung bình', '#e0a400', 'Hầu hết mọi người ra ngoài bình thường.'], [150, 'Kém', '#e4722e', 'Trẻ nhỏ, người già, người có bệnh hô hấp nên bớt vận động mạnh ngoài trời.'], [200, 'Xấu', '#c22f2f', 'Nên bớt vận động mạnh ngoài trời, ra đường nên đeo khẩu trang lọc bụi mịn.'], [300, 'Rất xấu', '#8446b0', 'Nên hạn chế ra ngoài.'], [1e9, 'Nguy hại', '#7a1f35', 'Nên ở trong nhà, đóng cửa.']];
const UVB = [[2, 'Thấp', '#2c9a5b'], [5, 'Trung bình', '#e0a400'], [7, 'Cao', '#e4722e'], [10, 'Rất cao', '#c22f2f'], [1e9, 'Cực cao', '#8446b0']];
let kkHoi = '', kkLoi = '';
async function layKk() {
  const n = noiTt(), k = n[1] + ',' + n[2], c = LS.js('kk'); if (c && c.k === k && Date.now() - c.luc < 36e5 || kkHoi === k) return; kkHoi = k;
  try { const r = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${n[1]}&longitude=${n[2]}&hourly=us_aqi,pm2_5,uv_index&timezone=Asia%2FHo_Chi_Minh&forecast_days=3`), j = await r.json(); if (!r.ok || !j.hourly) throw Error(r.status === 429 ? 'Open-Meteo báo quá nhiều lượt gọi, thử lại sau.' : 'Open-Meteo báo lỗi ' + r.status + '.'); LS.set('kk', JSON.stringify({ k, luc: Date.now(), h: j.hourly })); kkLoi = ''; }
  catch (e) { kkLoi = e instanceof TypeError ? 'Không lấy được số liệu không khí. Kiểm tra mạng.' : e.message; }
  finally { if (kkHoi === k) kkHoi = ''; } if (S.tab === 'ich' && (S.ich === 'tt' || !S.ich)) ve(1, 1);
}
function kkGio() {   // số liệu đã lưu và vị trí giờ này, i < 0 là chưa có
  const n = noiTt(), c = LS.js('kk'), h = c && c.k === n[1] + ',' + n[2] ? c.h : null;
  return { h, i: h ? h.time.findIndex(x => x.slice(0, 13) === T() + 'T' + z2(new Date().getHours())) : -1 };
}
function kkNho() {   // dòng UV, AQI giờ này trên ô Thời tiết của tab Tiện ích
  const { h, i } = kkGio(); if (i < 0) return '';
  const o = (ten, x, B) => { if (x === null || x === undefined) return ''; const m = B.find(b => x <= b[0]); return `<span><i style="background:${m[2]}"></i>${ten} ${x}<span class="an"> ${m[1]}</span></span>`; }, u = h.uv_index[i];
  return `<span class="kk-n">${o('UV', u === null ? null : Math.round(u), UVB)}${o('AQI', h.us_aqi[i], AQI)}</span>`;
}
function kkThe() {
  const { h, i } = kkGio(), t = T(), dau = '<h2>Không khí và nắng</h2>';
  if (i < 0) return dau + `<div class="card pad s" role="status">${kkLoi ? esc(kkLoi) : 'Đang lấy số liệu…'}</div>`;
  const a = h.us_aqi[i], m = a === null ? null : AQI.find(x => a <= x[0]), pm = h.pm2_5[i], N = h.time.map((x, j) => ({ d: x.slice(0, 10), g: +x.slice(11, 13), u: Math.round(h.uv_index[j] ?? 0) })), H = N.filter(x => x.d === t), con = H.filter(x => x.g >= +h.time[i].slice(11, 13)), cao = H.reduce((p, x) => x.u > p.u ? x : p, H[0]), u = N[i].u, um = UVB.find(x => u <= x[0]), nang = H.filter(x => x.u >= 3), conNang = con.some(x => x.u >= 3);
  const o = (ten, so, mm, phu) => `<div class="kk-o"><span class="s">${ten}</span><b>${so}</b><span class="kk-m"><i style="background:${mm[2]}"></i>${mm[1]}</span><span class="s">${phu}</span></div>`;
  return dau + `<div class="card pad"><div class="kk">${m ? o('Chỉ số AQI', a, m, 'Bụi mịn PM2.5: ' + (pm === null ? '–' : nf(pm, 0) + ' µg/m³')) : ''}${o('Tia UV giờ này', u, um, cao.u ? 'Cao nhất ' + cao.u + ' lúc ' + cao.g + 'h' : 'Cả ngày thấp')}</div><p class="s kk-l">${m ? m[3] + ' ' : ''}${conNang ? 'Từ ' + nang[0].g + 'h tới ' + (nang[nang.length - 1].g + 1) + 'h nên che nắng, bôi kem chống nắng.' : nang.length ? 'Nắng gắt hôm nay đã qua.' : 'Hôm nay không cần chống nắng.'}</p></div><p class="hint">AQI theo thang của Mỹ. Đây là số ước tính trên vùng rộng khoảng 45 km, không phải trạm đo gần bạn, nên chỉ để tham khảo.${kkLoi ? ' ' + esc(kkLoi) : ''}</p>`;
}
if (S.tab === 'ich') ve(1);
