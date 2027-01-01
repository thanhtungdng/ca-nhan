/* Tổng kết tuần: thứ hai tới chủ nhật. Mở từ Sổ tay, và từ Sắp tới vào chủ nhật, thứ hai.
   Việc lặp lại không có ngày xong nên ghi thêm ở r.lx (chuỗi ngày, cách nhau dấu phẩy), chỉ có từ khi có tính năng này. */
const tuanDau = d => cong(d, -mod(dn(d) + 3, 7));
const LX_DAI = 120;   // số ngày gần nhất được giữ
const ghiLx = r => { const L = (r.lx ? r.lx.split(',') : []).filter(x => x > cong(T(), -LX_DAI)); L.push(T()); r.lx = L.join(','); };
function tuanSo(a) {
  const b = cong(a, 6), t = T(), het = b < t ? b : t, trongT = d => d && d >= a && d <= b, X = [];
  for (const [l, s] of [['viec', 'Việc'], ['bc', 'Bước'], ['kp', 'Kế hoạch'], ['mu', 'Đã trả']]) D[l].forEach(r => { if (trongT(r.xong)) X.push({ d: r.xong, t: l, r, s }); });
  D.viec.forEach(r => (r.lx ? r.lx.split(',') : []).filter(trongT).forEach(d => X.push({ d, t: 'viec', r, s: 'Việc ' + r.lap.toLowerCase() })));
  X.sort((x, y) => x.d < y.d ? -1 : x.d > y.d ? 1 : 0);
  const N = Array.from({ length: 7 }, (_, i) => cong(a, i));
  const H = D.tq.map(h => { const hen = N.filter(d => tqCo(h, d)), lam = N.filter(d => h.ng.includes(d)); return { h, hen, lam, can: hen.length, dat: hen.filter(d => h.ng.includes(d)).length }; });
  return { a, b, het, N, X, H, can: H.reduce((n, x) => n + x.can, 0), dat: H.reduce((n, x) => n + x.dat, 0), phut: D.pts.filter(r => trongT(r.d)).reduce((n, r) => n + r.p, 0) };
}
/* Việc lặp làm nhiều lần trong tuần thì gộp một dòng, ghi ở lần cuối */
const tuanGom = X => X.filter((o, i) => !X.some((x, j) => j > i && x.r === o.r)).map(o => ({ ...o, n: X.filter(x => x.r === o.r).length }));
const tuanTen = a => dmy(a).slice(0, 5) + ' đến ' + dmy(cong(a, 6)).slice(0, 5);
const tuanCau = s => ['Xong ' + s.X.length + ' việc', s.can ? 'thói quen ' + s.dat + '/' + s.can + ' lượt' : ''].filter(Boolean).join(', ');
const tuanNut = (a, ten) => `<div class="card mhs">${dongCd('tuan', CDI.lich, ten, tuanCau(tuanSo(a)))}</div>`;
/* Chủ nhật xem tuần này, thứ hai xem tuần vừa rồi. Tuần trống thì không hiện */
function tuanToi() {
  const t = T(), i = mod(dn(t) + 3, 7); if (i > 0 && i < 6) return '';
  const a = tuanDau(i ? t : cong(t, -1)), s = tuanSo(a); return s.X.length || s.dat ? tuanNut(a, i ? 'Tổng kết tuần này' : 'Tổng kết tuần vừa rồi') : '';
}
const tuanSoTay = () => tuanNut(tuanDau(T()), 'Tổng kết tuần');
const HDT = {
  tuan() { const t = T(); S.tuanD = tuanDau(mod(dn(t) + 3, 7) ? t : cong(t, S.tab === 'toi' ? -1 : 0)); HD.tuanVe(); },
  tuanT() { S.tuanD = cong(S.tuanD, -7); HD.tuanVe('tuanT'); },
  tuanS() { S.tuanD = cong(S.tuanD, 7); HD.tuanVe('tuanS'); },
  tuanVe(nut) {
    const t = T(), a = S.tuanD, s = tuanSo(a), tr = tuanSo(cong(a, -7)), nay = a === tuanDau(t), dem = s.N.map(d => s.X.filter(o => o.d === d).length), lon = Math.max(1, ...dem), lech = s.X.length - tr.X.length;
    const cu = tr.X.length || tr.dat ? nay ? `Tuần trước xong ${tr.X.length} việc` : lech ? `${lech > 0 ? 'Nhiều' : 'Ít'} hơn tuần trước ${Math.abs(lech)} việc` : 'Bằng tuần trước' : '';
    const tre = nay ? ca(moc('0000-01-01', cong(t, -1), 0, 1), []) : [], toiN = nay ? ca(moc(cong(a, 7), cong(a, 13)), ngoaiGd(cong(a, 7), cong(a, 13))) : [];
    hop('Tổng kết tuần', `<div class="tu-d"><button class="ib" data-act="tuanT" aria-label="Tuần trước">${ic('left')}</button><b>${tuanTen(a)}${nay ? '<span class="s">Tuần này</span>' : ''}</b><button class="ib" data-act="tuanS" aria-label="Tuần sau"${nay ? ' disabled' : ''}>${ic('right')}</button></div>
<div class="tu-o"><div class="card"><b>${s.X.length}</b><span class="s">việc đã xong</span></div>${s.can ? `<div class="card"><b>${s.dat}/${s.can}</b><span class="s">lượt thói quen</span></div>` : ''}${s.phut ? `<div class="card"><b>${s.phut}</b><span class="s">phút tập trung</span></div>` : ''}</div>${cu ? `<p class="s">${cu}.</p>` : ''}
${s.X.length ? `<div class="tu-c" role="img" aria-label="Số việc xong từng ngày: ${s.N.map((d, i) => thu(d) + ' ' + dem[i]).join(', ')}">${s.N.map((d, i) => `<span class="${d > t ? 'sau' : ''}"><b>${dem[i] || ''}</b><i style="height:${dem[i] ? 8 + 48 * dem[i] / lon : 3}px"></i>${THN[mod(dn(d) + 4, 7)]}</span>`).join('')}</div>
<h2>Đã xong</h2>${the(tuanGom(s.X).map(o => `<div class="row">${oNgay(o.d)}<button class="op" data-mo="${o.t}:${o.r.id}"><span class="t">${esc(o.r.ten)}</span><span class="s">${esc(o.s)}${o.n > 1 ? `, ${o.n} lần` : ''}</span></button></div>`).join(''))}` : trong(nay ? 'Tuần này chưa có việc nào xong.' : 'Tuần này không có việc nào được đánh dấu xong.')}
${s.H.length ? `<h2>Thói quen</h2>${the(s.H.map(x => `<div class="row tu-h"><span class="op"><span class="t">${esc(x.h.ten)}</span><span class="tu-n" aria-hidden="true">${s.N.map(d => `<i class="${x.h.ng.includes(d) ? 'on' : x.hen.includes(d) ? d > t ? 'sau' : '' : 'ko'}">${THN[mod(dn(d) + 4, 7)]}</i>`).join('')}</span></span><b>${x.dat}/${x.can}</b></div>`).join(''))}` : ''}
${tre.length ? `<h2>Còn trễ</h2>${the(tre.slice(0, 5).map(o => dong(o, 1)).join(''))}${tre.length > 5 ? `<p class="hint">Và ${tre.length - 5} mục nữa, xem ở Sắp tới.</p>` : ''}` : ''}
${toiN.length ? `<h2>Tuần tới có ${toiN.length} mục</h2>${the(toiN.slice(0, 5).map(o => dong(o)).join(''))}${toiN.length > 5 ? `<p class="hint">Và ${toiN.length - 5} mục nữa, xem ở Lịch.</p>` : ''}` : ''}
<p class="hint">Việc lặp lại chỉ được đếm từ khi có phần này, vì trước đó app không lưu ngày làm xong của từng lần.</p>`);
    if (nut) { const b = $('dlg').querySelector(`[data-act="${nut}"]:not(:disabled)`) || $('dlg').querySelector('[data-act=tuanT]'); b.focus({ preventScroll: true }); }
  }
};
