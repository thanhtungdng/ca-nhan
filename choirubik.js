/* Chơi rubik ảo trên máy: vuốt trên khối để xoay lớp, kéo chỗ trống để xoay cả khối, xáo, hoàn tác, đếm nước, bấm giờ.
   Hình và nước quay ở khoirubik.js. xemrubik.js gọi CHOIRB(...) một lần rồi dùng trang(), lenh, roi().
   Ván dở và kết quả tốt nhất chỉ lưu trên máy này (tk_co_rubik_choi): { v: { <khối>: { x: đề xáo, n: các nước, ms, giup, xong } }, tot: { <khối>: { ms, n } }, ma: khối chơi gần nhất } */
window.CHOIRB = ({ KHOIS, MA, mauCua, keNuoc, nutR, giay, nhanh, lai, sang }) => {
const KH = window.KHOI, L3 = window.LUATRB, GR = window.GIAIRB;
const doc = () => LS.js('co_rubik_choi', null) || {}, vanCua = ma => { const v = (doc().v || {})[ma], K = KH.tao(ma); try { K.tach(v.x).concat(v.n).forEach(K.nuoc); return v; } catch (e) { return { x: [], n: [], ms: 0 }; } };
let C = null, keo = null, G = { khac: false };   // C: { ma, K, c: ván, tt, nhin, hh: đang chuyển động, t0: lúc đồng hồ chạy tiếp, giai: các nước app đang giải giúp }
const ghi = () => { const d = doc(); LS.set('co_rubik_choi', JSON.stringify({ ...d, ma: C.ma, v: { ...d.v, [C.ma]: C.c } })); };
const ms = () => C.c.ms + (C.t0 ? performance.now() - C.t0 : 0), dem = A => A.filter(t => !/^[xyz]/.test(t)).length;
function ngung() { if (C && C.t0) { C.c.ms = Math.round(ms()); C.t0 = 0; clearInterval(C.dong); ghi(); } }
function chayDong() { if (C.t0 || !C.c.x.length || C.c.xong) return; C.t0 = performance.now(); C.dong = setInterval(() => $('rbch') ? vietSo() : roi(), 100); }
/* rời màn hình: dừng đồng hồ, hoàn tất nước đang quay dở */
function roi() { if (!C) return; hetHinh(); C.giai = null; keo = null; ngung(); C = null; }
function mo(ma) { if (C && C.ma === ma) return; roi(); const K = KH.tao(ma), c = vanCua(ma); C = { ma, K, c, tt: K.quay(K.xong(), c.x.concat(c.n)), nhin: { ...K.GOC }, hh: null, t0: 0, giai: null }; }
/* xong khi mọi ô cùng màu đều quay về một hướng, đúng cho cả khối đổi hình và không phụ thuộc cách cầm */
function daXong(K, tt) { const H = {}; return K.O.every(o => { const n = KH.ap(tt[o.m], o.n), h = H[o.mau] || (H[o.mau] = n); return KH.cham(h, n) > .99; }); }

/* ---------- Các lớp vuốt được, mỗi lớp một nước thuận ---------- */
const LOP = {}, lopCua = ma => LOP[ma] || (LOP[ma] = ma === 'mega' ? Object.keys(KH.tao(ma).truc) : ma === 'tam' ? [...'ULRBulrb'] : [['U', 'D', 'E'], ['R', 'L', 'M'], ['F', 'B', 'S']].flatMap(([a, b, g]) => { const N = ma === 'lang' ? 3 : +ma[0]; return [a, b].concat(N > 3 ? ['2' + a, '2' + b] : [], N % 2 ? g : []); }));
/* đi k nấc của một nước gốc thì viết là gì */
function ten(ma, t, k) { if (ma === 'tam') { k = ((k % 3) + 3) % 3; return k ? t + (k === 2 ? "'" : '') : ''; } if (ma === 'mega') return k ? t + (Math.abs(k) > 1 ? '2' : '') + (k < 0 ? "'" : '') : ''; return k ? t + (Math.abs(k) > 1 ? '2' : k < 0 ? "'" : '') : ''; }
/* điểm chạm (x, y trong khung vẽ), hướng kéo d → lớp nào quay. Trả về nước gốc và số độ cho mỗi đơn vị kéo */
function chonLop(ma, K, tt, nhin, h, d) {
  const M = K.M[h.i], g = KH.ap(tt[h.i], M.g), dai = Math.hypot(...d), a0 = K.chieu(h.p, nhin); let tot = null;
  for (const t of lopCua(ma)) {
    const q = K.nuoc(t), x = KH.cham(g, q.n); if (!(x > q.lo + 1e-6 && x < q.hi - 1e-6) || Math.abs(KH.cham(q.n, h.n)) > .9) continue;
    if (ma === 'tam' && t === t.toUpperCase() && x > K.nuoc(t.toLowerCase()).lo) continue;   // chạm đỉnh nhỏ thì chỉ quay đỉnh nhỏ
    const a1 = K.chieu(KH.ap(KH.maQuay(q.n, 2), h.p), nhin), J = [(a1[0] - a0[0]) / 2, (a1[1] - a0[1]) / 2], l = Math.hypot(...J); if (l < .05) continue;
    const cos = (J[0] * d[0] + J[1] * d[1]) / l / dai, diem = Math.abs(cos) * (ma === 'lang' ? l ** .3 : 1); if (Math.abs(cos) > .5 && (!tot || diem > tot.diem)) tot = { t, diem, J: [J[0] / l, J[1] / l], l: Math.max(l, .45), g: q.g };
  }
  return tot;
}

/* ---------- Vẽ ---------- */
const hinh = (x = null) => { const c = mauCua(C.ma); return C.K.ve(C.tt, i => c(C.K.O[i].mau), C.nhin, x, 'rb-svg', '-84 -84 168 168'); }, veC = x => { const e = $('rbch'); if (e) e.innerHTML = hinh(x); };
function vietSo() { const e = $('rbcg'); if (!e) return; e.textContent = C.c.x.length ? giay(ms()) : 'Chưa xáo'; $('rbcn').textContent = dem(C.c.n); const h = document.querySelector('[data-rb="choilui"]'); if (h) h.disabled = !C.c.n.length || C.c.xong || !!C.giai; }
/* hoàn tất ngay nước đang chuyển động */
function hetHinh() { const h = C && C.hh; if (!h) return; C.hh = null; cancelAnimationFrame(h.r); h.xong(); }
function chuyen(t, tu, den, xong) {   // vẽ nước gốc t từ phần tu tới phần den, xong thì gọi xong()
  const q = C.K.nuoc(t), dai = nhanh() ? 0 : Math.min(420, 90 + Math.abs(q.g * (den - tu)) * 2.2), t0 = performance.now(), h = { xong }, X = C; C.hh = h;
  const buoc = n => { if (C !== X || C.hh !== h) return; const p = dai ? Math.min(1, Math.max(0, (n - t0) / dai)) : 1; if (p < 1) { veC({ t, p: tu + (den - tu) * (1 - (1 - p) * (1 - p)) }); h.r = requestAnimationFrame(buoc); } else { C.hh = null; xong(); veC(); } }; h.r = requestAnimationFrame(buoc);
}
function chot(t) {   // ghi nhận một nước của người chơi hoặc của app
  C.tt = C.K.quay(C.tt, t); if (C.c.xong) { C.c = { x: [], n: C.c.x.concat(C.c.n), ms: 0 }; lai(); } C.c.n.push(t); chayDong();
  if (C.c.x.length && daXong(C.K, C.tt)) { ngung(); C.c.xong = 1; C.giai = null; const d = doc(), m = C.ma, cu = (d.tot || {})[m]; C.c.moi = 0; if (!C.c.giup && (!cu || C.c.ms < cu.ms)) { C.c.moi = 1; LS.set('co_rubik_choi', JSON.stringify({ ...d, tot: { ...d.tot, [m]: { ms: C.c.ms, n: dem(C.c.n) } } })); } ghi(); lai(); return; }
  ghi(); vietSo();
}
function quayMot(t) { hetHinh(); if (!C) return; chuyen(t, 0, 1, () => chot(t)); }
function giaiTiep() { const X = C; if (!C || !C.giai) return; const t = C.giai.shift(); if (!t) { C.giai = null; return lai(); } chuyen(t, 0, 1, () => { chot(t); setTimeout(() => C === X && $('rbch') && C.giai && giaiTiep(), nhanh() ? 500 : 130); }); }
/* lời giải từ trạng thái hiện tại. 3×3 có thể đã bị quay lớp giữa nên xoay cả khối cho tâm về chỗ quen trước */
function timGiai() {
  const { ma, K, tt } = C, f = K.oDang(tt).map(i => K.O[i].mau); if (ma === '222') return GR.giai2(f).giai; if (ma === 'tam') return GR.giaiT(f).giai;
  for (const a of ['', 'x', 'x2', "x'", 'z', "z'"]) for (const b of ['', 'y', 'y2', "y'"]) { const s = [a, b].filter(Boolean), g = K.quayO(f, s); if ([4, 13, 22, 31, 40, 49].every((i, k) => g[i] === 'URFDLB'[k])) return s.concat(L3.giai(g, 20, 900)); }
}

/* ---------- Màn hình ---------- */
function trang(ma) {
  mo(ma); const c = C.c, Q = KHOIS[ma], t = (doc().tot || {})[ma], n = dem(c.n);
  return `<select id="rbchon" class="rb-sl" aria-label="Chọn khối">${MA.map(x => `<option value="${x}"${x === ma ? ' selected' : ''}>${KHOIS[x].ten}</option>`).join('')}</select>` + (c.xong ? `<section class="gt-kq rb-cx" role="status"><b>${c.giup ? 'App đã giải xong' : 'Bạn đã giải xong'}</b><p>${n} nước, ${giay(c.ms)}${c.giup ? '. Lần này có app giúp nên không tính kết quả.' : c.moi ? '. Đây là lần nhanh nhất của bạn với khối này.' : ''}</p></section>` : '') +
    `<div class="rb-cs"><span><small>Thời gian</small><b id="rbcg">${c.x.length ? giay(ms()) : 'Chưa xáo'}</b></span><span><small>Số nước</small><b id="rbcn">${n}</b></span><span><small>Nhanh nhất</small><b>${t ? giay(t.ms) : 'Chưa có'}</b></span></div>` +
    `<div class="rb-v rb-cv"><div class="rb-k rb-ch" id="rbch" role="img" aria-label="Khối ${Q.ten} ảo. Vuốt để xoay, hoặc dùng các nút xoay bên dưới">${hinh()}</div><div class="rb-p"><div class="gt-n">${nutR('choixao', c.x.length ? 'Xáo mới' : 'Xáo khối', c.x.length && !c.xong ? '' : 'main')}${nutR('choilui', 'Hoàn tác', '', c.n.length && !c.xong && !C.giai ? '' : ' disabled')}${nutR('choigoc', G.khac ? 'Về góc nhìn thường' : 'Xem mặt khuất')}</div>${c.x.length && !c.xong ? `<div class="gt-n">${Q.giai ? nutR('choigiai', C.giai ? 'Dừng giải' : C.tim ? 'Đang tìm…' : 'App giải giúp', '', C.tim ? ' disabled' : '') : ''}${nutR('choidau', 'Chơi lại đề này', '', c.n.length && !C.giai ? '' : ' disabled')}</div>` : ''}` +
    `<p class="hint">Vuốt trên khối để xoay lớp đó. Kéo chỗ trống bên ngoài để xoay cả khối. Đồng hồ chạy từ nước đầu tiên sau khi xáo.</p><details class="rb-cb"${G.nut ? ' open' : ''}><summary>Xoay bằng nút</summary><p class="hint">Các nút tính theo góc nhìn thường. Trên máy tính, gõ chữ của mặt để xoay, thêm Shift để xoay ngược.</p><div class="rb-c">${Q.ky.flatMap(m => [m, m + "'"]).map(m => `<button data-rb="choiq:${m}" aria-label="${keNuoc(ma, m)}">${m}</button>`).join('')}</div></details></div></div>${nutR('di:k.' + ma, `Xem các bước giải ${Q.ten}`, 'full')}`;
}
const thay = (c, loi) => { const ma = C.ma; hetHinh(); C.giai = null; ngung(); const luu = JSON.stringify(C.c); C.c = c; C.tt = C.K.quay(C.K.xong(), c.x.concat(c.n)); ghi(); lai(); if (loi) bao(loi, () => { const d = doc(); roi(); LS.set('co_rubik_choi', JSON.stringify({ ...d, v: { ...d.v, [ma]: JSON.parse(luu) } })); lai(); }); };
const vethuong = () => { if (G.khac) { G.khac = false; C.nhin = { ...C.K.GOC }; const e = document.querySelector('[data-rb="choigoc"]'); if (e) e.textContent = 'Xem mặt khuất'; } };
const lenh = {
  choixao() { const do_ = C.c.x.length && C.c.n.length && !C.c.xong; G.khac = false; C.nhin = { ...C.K.GOC }; thay({ x: GR.xao(C.ma), n: [], ms: 0 }, do_ ? 'Đã xáo đề mới' : ''); },
  choidau() { thay({ x: C.c.x, n: [], ms: 0 }, 'Đã về đầu đề này'); },
  choilui() { hetHinh(); if (!C || C.c.xong || C.giai || !C.c.n.length) return; const t = C.K.nguoc(C.c.n[C.c.n.length - 1])[0]; C.c.n.pop(); ghi(); chuyen(t, 0, 1, () => { C.tt = C.K.quay(C.tt, t); vietSo(); }); vietSo(); },
  choigoc() { if (G.khac) vethuong(); else { G.khac = true; C.nhin = { ...C.K.GOCS }; document.querySelector('[data-rb="choigoc"]').textContent = 'Về góc nhìn thường'; } if (!C.hh) veC(); },
  choiq(t) { if (C.giai) return; vethuong(); quayMot(t); },
  choigiai() { hetHinh(); if (!C || C.c.xong) return; if (C.giai) { C.giai = null; return lai(); } C.tim = 1; lai(); const X = C, n = C.c.n.length; setTimeout(() => { X.tim = 0; if (C !== X) return; if (C.c.n.length !== n || C.hh) return lai(); let a; try { a = timGiai(); } catch (e) {} if (!a) return lai(); C.c.giup = 1; C.giai = a; lai(); giaiTiep(); }, 60); }
};

/* ---------- Vuốt, kéo ---------- */
const diem = e => { const m = $('rbch').querySelector('svg').getScreenCTM(); return [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; };
document.addEventListener('pointerdown', e => { if (!C || !e.target.closest || !e.target.closest('#rbch') || keo || e.button) return; hetHinh(); if (!C) return; const p = diem(e); keo = { id: e.pointerId, luc: performance.now(), p, x: e.clientX, y: e.clientY, n: { ...C.nhin }, h: C.giai ? null : C.K.tro(C.tt, C.nhin, p), kieu: '' }; try { $('rbch').setPointerCapture(e.pointerId); } catch (x) {} });
document.addEventListener('pointermove', e => {
  if (!keo || e.pointerId !== keo.id) return; if (!C || !$('rbch')) { keo = null; return; } const dx = e.clientX - keo.x, dy = e.clientY - keo.y;
  if (!keo.kieu) { if (Math.hypot(dx, dy) < 9) return; const p = diem(e), d = [p[0] - keo.p[0], p[1] - keo.p[1]]; keo.l = keo.h && chonLop(C.ma, C.K, C.tt, C.nhin, keo.h, d); keo.kieu = keo.l ? 'lop' : 'khoi'; }
  if (keo.kieu === 'khoi') { C.nhin = { a: keo.n.a - dx * .6, b: Math.max(-88, Math.min(88, keo.n.b + dy * .6)) }; if (!G.khac) { G.khac = true; document.querySelector('[data-rb="choigoc"]').textContent = 'Về góc nhìn thường'; } if (!C.hh) veC(); return; }
  const p = diem(e), l = keo.l, max = C.ma === 'tam' ? 1.25 : 2.25; keo.a = Math.max(-max, Math.min(max, ((p[0] - keo.p[0]) * l.J[0] + (p[1] - keo.p[1]) * l.J[1]) / l.l / l.g)); veC({ t: l.t, p: keo.a });
});
const tha = e => { if (!keo || e.pointerId !== keo.id) return; const k = keo; keo = null; if (!C || k.kieu !== 'lop' || !$('rbch')) return; const a = k.a || 0, d = Math.abs(a), n = e.type === 'pointercancel' ? 0 : Math.sign(a) * (d < (performance.now() - k.luc < 350 ? .09 : .18) ? 0 : Math.max(1, Math.floor(d + .6))), t = ten(C.ma, k.l.t, n); chuyen(k.l.t, a, n, () => { if (t) chot(t); }); };
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, tha));
document.addEventListener('change', e => { if (e.target.id === 'rbchon') sang('choi.' + e.target.value); });
document.addEventListener('visibilitychange', () => { if (document.hidden) ngung(); });
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('rb-cb')) G.nut = e.target.open; }, true);
document.addEventListener('keydown', e => { if (!C || !$('rbch') || C.giai || e.ctrlKey || e.metaKey || e.altKey || e.repeat || $('dlg').open || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const m = e.key.toUpperCase(); if (!/^[URFDLB]$/.test(m) || !KHOIS[C.ma].ky.includes(m)) return; e.preventDefault(); lenh.choiq(m + (e.shiftKey ? "'" : '')); });
return { trang, lenh, roi: () => { roi(); G.khac = false; }, gan: () => { const d = doc(); return { ma: KHOIS[d.ma] ? d.ma : '333', dang: Object.entries(d.v || {}).some(([m, v]) => m === d.ma && v.x && v.x.length && v.n.length && !v.xong) }; } };
};
