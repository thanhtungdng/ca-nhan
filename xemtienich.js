/* Năm tiện ích: Lương và thuế, Đếm ngày, Giá xăng, Giá vàng, và phần không khí, tia UV trong Thời tiết */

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

/* ---- Giá vàng: GitHub Actions chép bảng giá từ webgia.com vào nhánh ty-gia, đồng một chỉ ----
   ds: mua là giá tiệm mua vào, ban là giá tiệm bán ra, t là [ngày, mua, bán] của ngày trước đó. oz: giá thế giới, USD một ounce. Số dưới đây chỉ dùng khi chưa lấy được số mới */
let VG = {"ds": [{"ten": "Vàng miếng SJC", "mua": 12910000, "ban": 13310000, "gio": "20:15", "ngay": "2027-01-01"}, {"ten": "Nhẫn SJC 99,99%", "mua": 12890000, "ban": 13290000, "gio": "20:15", "ngay": "2027-01-01"}, {"ten": "DOJI, miếng SJC", "mua": 12910000, "ban": 13310000, "gio": "18:00", "ngay": "2027-01-01"}, {"ten": "PNJ", "mua": 12600000, "ban": 13050000, "gio": "20:15", "ngay": "2027-01-01"}, {"ten": "Bảo Tín Minh Châu, nhẫn trơn", "mua": 12990000, "ban": 13390000, "gio": "20:15", "ngay": "2027-01-01"}, {"ten": "Phú Quý, nhẫn tròn", "mua": 12950000, "ban": 13310000, "gio": "20:15", "ngay": "2027-01-01"}, {"ten": "Mi Hồng, miếng SJC", "mua": 13200000, "ban": 13350000, "gio": "20:15", "ngay": "2027-01-01"}, {"ten": "Mi Hồng, vàng 99,9%", "mua": 13200000, "ban": 13350000, "gio": "20:15", "ngay": "2027-01-01"}], "oz": 3577.32};
let vgHoi = 0, vgLoi = '';
const nhanVg = o => { if (o && Array.isArray(o.ds) && o.ds.length && o.ds.every(x => x && typeof x.ten === 'string' && x.mua > 0 && x.ban > 0 && NGAYV.test(x.ngay))) VG = o; };
nhanVg(LS.js('vang'));
async function layVg() {
  layTg(); if (Date.now() - vgHoi < 36e5) return; vgHoi = Date.now();
  try { const r = await fetch('https://raw.githubusercontent.com/thanhtungdng/ca-nhan/ty-gia/vang.json', { cache: 'no-cache' }); if (!r.ok) throw Error('máy chủ báo lỗi ' + r.status + '.'); const o = await r.json(); nhanVg(o); LS.set('vang', JSON.stringify(o)); vgLoi = ''; }
  catch (e) { vgLoi = e instanceof TypeError ? 'không có mạng.' : e.message; vgHoi = Date.now() - 35e5; }
  if (S.tab === 'ich' && S.ich === 'vang') { if (banTay()) tinhLai('vang'); else ve(1); }
}
const OZ_G = 31.1034768, CHI_G = 3.75;
C.vang = {
  f: () => [
    { i: 'loai', t: 'Loại vàng', l: 'sel', d: VG.ds[0].ten, op: VG.ds.map(x => [x.ten, x.ten]) },
    { i: 'kieu', t: 'Bạn muốn', l: 'seg', d: 'ban', op: [['ban', 'Bán vàng'], ['mua', 'Mua vàng']] },
    { i: 'x', t: 'Số lượng', l: 'so', d: '1', dv: lay0('vang', 'dv', 'chi') === 'luong' ? 'lượng' : 'chỉ', nua: 1 },
    { i: 'dv', t: 'Đơn vị', l: 'sel', d: 'chi', op: [['chi', 'Chỉ'], ['luong', 'Lượng (cây)']], ve: 1, nua: 1 }],
  k: v => { const g = VG.ds.find(x => x.ten === v.loai), x = so(v.x, 1), chi = v.dv === 'luong' ? x * 10 : x, ban = v.kieu === 'ban'; if (!(x > 0) || chi > 1e6) return kqTo('Chưa tính được', '–', 'Nhập số lượng lớn hơn 0.');
    return kqTo(ban ? 'Bán được' : 'Mua hết', nf(chi * (ban ? g.mua : g.ban)) + ' đ', nf(x, 3) + (v.dv === 'luong' ? ' lượng, ' : ' chỉ, ') + g.ten, [[ban ? 'Tiệm mua vào, một chỉ' : 'Tiệm bán ra, một chỉ', nf(ban ? g.mua : g.ban) + ' đ'], ['Mua rồi bán ngay lỗ', nf(chi * (g.ban - g.mua)) + ' đ']]); },
  duoi: v => { const moi = VG.ds.reduce((a, x) => x.ngay + x.gio > a.ngay + a.gio ? x : a), usd = TG.USD && TG.USD[3], tg = VG.oz && usd ? VG.oz * usd / OZ_G * CHI_G : 0, s0 = VG.ds[0];
    const doi = x => { if (!x.t) return ''; const c = x.ban - x.t[2]; return (c ? (c > 0 ? 'Tăng ' : 'Giảm ') + nf(Math.abs(c)) : 'Không đổi') + ' so với ' + dmy(x.t[0]).slice(0, 5); };
    return '<h2>Giá một chỉ</h2><div class="card vgb"><div class="vgd"><span></span><span>Mua vào</span><span>Bán ra</span></div>' + VG.ds.map(x => { const p = [doi(x), x.ngay < moi.ngay ? 'Giá cũ, ngày ' + dmy(x.ngay) : ''].filter(Boolean).join('. '); return `<button class="vgd${x.ten === v.loai ? ' on' : ''}" data-c="vang:loai:${esc(x.ten)}"><span class="op"><span class="t">${esc(x.ten)}</span>${p ? `<span class="s">${p}</span>` : ''}</span><strong>${nf(x.mua)}</strong><strong>${nf(x.ban)}</strong></button>`; }).join('') + '</div>' +
      (tg ? '<h2>Giá thế giới</h2>' + the(`<div class="row tnr"><span class="op"><span class="t">Một ounce</span></span><strong class="tn">${nf(VG.oz, 2)} USD</strong></div><div class="row tnr"><span class="op"><span class="t">Quy ra một chỉ</span><span class="s">Theo giá USD bán ra của Vietcombank</span></span><strong class="tn">${nf(tg)}</strong></div>` + (s0.ten === 'Vàng miếng SJC' ? `<div class="row tnr"><span class="op"><span class="t">SJC bán ra ${s0.ban >= tg ? 'cao' : 'thấp'} hơn</span></span><strong class="tn">${nf(Math.abs(s0.ban - tg))}</strong></div>` : '')) : '') +
      `<p class="hint">Đồng một chỉ, chép từ webgia.com lúc ${esc(moi.gio)} ${dmy(moi.ngay)}, vài lần một ngày nên có thể chậm vài giờ.${vgLoi ? ' Chưa lấy được số mới: ' + esc(vgLoi) : ''} Quy đổi thế giới chưa tính thuế, phí. Hỏi lại tiệm trước khi mua bán.</p>`; }
};

/* ---- Không khí và tia UV: Open-Meteo, dữ liệu CAMS ---- */
const AQI = [[50, 'Tốt', '#2c9a5b', 'Ra ngoài bình thường.'], [100, 'Trung bình', '#e0a400', 'Hầu hết mọi người ra ngoài bình thường.'], [150, 'Kém', '#e4722e', 'Trẻ nhỏ, người già, người có bệnh hô hấp nên bớt vận động mạnh ngoài trời.'], [200, 'Xấu', '#c22f2f', 'Nên bớt vận động mạnh ngoài trời, ra đường nên đeo khẩu trang lọc bụi mịn.'], [300, 'Rất xấu', '#8446b0', 'Nên hạn chế ra ngoài.'], [1e9, 'Nguy hại', '#7a1f35', 'Nên ở trong nhà, đóng cửa.']];
const UVB = [[2, 'Thấp', '#2c9a5b'], [5, 'Trung bình', '#e0a400'], [7, 'Cao', '#e4722e'], [10, 'Rất cao', '#c22f2f'], [1e9, 'Cực cao', '#8446b0']];
let kkHoi = '', kkLoi = '';
async function layKk() {
  const n = noiTt(), k = n[1] + ',' + n[2], c = LS.js('kk'); if (c && c.k === k && Date.now() - c.luc < 36e5 || kkHoi === k) return; kkHoi = k;
  try { const r = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${n[1]}&longitude=${n[2]}&hourly=us_aqi,pm2_5,uv_index&timezone=Asia%2FHo_Chi_Minh&forecast_days=3`), j = await r.json(); if (!r.ok || !j.hourly) throw Error(r.status === 429 ? 'Open-Meteo báo quá nhiều lượt gọi, thử lại sau.' : 'Open-Meteo báo lỗi ' + r.status + '.'); LS.set('kk', JSON.stringify({ k, luc: Date.now(), h: j.hourly })); kkLoi = ''; }
  catch (e) { kkLoi = e instanceof TypeError ? 'Không lấy được số liệu không khí. Kiểm tra mạng.' : e.message; }
  finally { if (kkHoi === k) kkHoi = ''; } if (S.tab === 'ich' && S.ich === 'tt') ve(1, 1);
}
function kkThe() {
  const n = noiTt(), c = LS.js('kk'), t = T(), h = c && c.k === n[1] + ',' + n[2] ? c.h : null, i = h ? h.time.findIndex(x => x.slice(0, 13) === t + 'T' + z2(new Date().getHours())) : -1, dau = '<h2>Không khí và nắng</h2>';
  if (i < 0) return dau + `<div class="card pad s" role="status">${kkLoi ? esc(kkLoi) : 'Đang lấy số liệu…'}</div>`;
  const a = h.us_aqi[i], m = a === null ? null : AQI.find(x => a <= x[0]), pm = h.pm2_5[i], N = h.time.map((x, j) => ({ d: x.slice(0, 10), g: +x.slice(11, 13), u: Math.round(h.uv_index[j] ?? 0) })), H = N.filter(x => x.d === t), con = H.filter(x => x.g >= +h.time[i].slice(11, 13)), cao = H.reduce((p, x) => x.u > p.u ? x : p, H[0]), u = N[i].u, um = UVB.find(x => u <= x[0]), nang = H.filter(x => x.u >= 3), conNang = con.some(x => x.u >= 3);
  const o = (ten, so, mm, phu) => `<div class="kk-o"><span class="s">${ten}</span><b>${so}</b><span class="kk-m"><i style="background:${mm[2]}"></i>${mm[1]}</span><span class="s">${phu}</span></div>`;
  return dau + `<div class="card pad"><div class="kk">${m ? o('Chỉ số AQI', a, m, 'Bụi mịn PM2.5: ' + (pm === null ? '–' : nf(pm, 0) + ' µg/m³')) : ''}${o('Tia UV giờ này', u, um, cao.u ? 'Cao nhất ' + cao.u + ' lúc ' + cao.g + 'h' : 'Cả ngày thấp')}</div><p class="s kk-l">${m ? m[3] + ' ' : ''}${conNang ? 'Từ ' + nang[0].g + 'h tới ' + (nang[nang.length - 1].g + 1) + 'h nên che nắng, bôi kem chống nắng.' : nang.length ? 'Nắng gắt hôm nay đã qua.' : 'Hôm nay không cần chống nắng.'}</p></div><p class="hint">AQI theo thang của Mỹ. Đây là số ước tính trên vùng rộng khoảng 45 km, không phải trạm đo gần bạn, nên chỉ để tham khảo.${kkLoi ? ' ' + esc(kkLoi) : ''}</p>`;
}
if (S.tab === 'ich') ve(1);
