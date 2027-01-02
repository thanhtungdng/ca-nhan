/* Mục Giải trí: cờ vua, cờ tướng, caro, sudoku (chép cách chơi từ app Gia Đình) và cờ vây. Luật, máy chơi ở luatco.js, luatvay.js; bài đọc ở baico.js.
   Thêm trò mới: thêm vào TRO và ICH (bieutuong.js), MACDINH, VE, MAU, TA dưới đây, BAICO (baico.js). Màn hình: S.ich = 'gt' là danh sách, S.ich = mã trò; S.st = '' chọn ván, 'van' đang chơi, 'bai' bài chiếu hết.
   Ván dở, cài đặt, số ván thắng chỉ lưu trên máy này (tk_co_…), không đồng bộ. Mọi nút đi qua data-tc="lệnh:giá trị" */
(() => {
const L = window.LUATCO, VY = window.LUATVAY, B = window.BAICO;
const MUC = ['Mới học', 'Dễ', 'Vừa', 'Khó'], COSDK = ['dễ', 'vừa', 'khó'];
const MACDINH = { vua: { the: 'du', kieu: 'may', muc: 1, ben: 1 }, tuong: { the: 'du', kieu: 'may', muc: 1, ben: 1 }, caro: { n: 15, kieu: 'may', muc: 1, ben: 1, hai: 0 }, covay: { n: 9, kieu: 'may', muc: 1, ben: 1 }, sudo: { n: 9, cap: 1 } };
const THE = { vua: { du: ['Đủ quân', L.DAU.v], tot: ['Vua và Tốt', '4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1'], xe: ['Vua, Xe, Tốt', 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1'], dua: ['Đua tốt', '8/pppppppp/8/8/8/8/PPPPPPPP/8 w - - 0 1'], chap: ['Chấp Hậu', 0, 5] },
  tuong: { du: ['Đủ quân', L.DAU.t], it: ['Tướng, Xe, Tốt', 'r3k3r/9/9/p1p1p1p1p/9/9/P1P1P1P1P/9/9/R3K3R w - - 0 1'], chma: ['Chấp hai Mã', 0, 2, 2], chxe: ['Chấp một Xe', 0, 4, 1] } };
const doc = k => LS.js('co_' + k, null), ghi = (k, v) => LS.set('co_' + k, JSON.stringify(v));
const van = {}, M = { o: undefined, phong: null, ve: '', doa: false, tin: '', tab: 'choi', quan: 0, bai: null, nghi: null };   // M: trạng thái màn đang chơi, không lưu
const cai = (g, o) => { const c = { ...MACDINH[g], ...doc('cd_' + g) }; if (o) { Object.assign(c, o); ghi('cd_' + g, c); } if (g === 'covay' && c.n === 19) c.kieu = 'hai'; return c; };
const luu = g => ghi('van_' + g, van[g]);
function lay1(g) {   // đọc ván đã lưu; dữ liệu hỏng thì bỏ, không để đứng màn hình
  if (van[g] === undefined) { van[g] = doc('van_' + g); if (van[g]) try { VE[g](van[g]); moTa(g, van[g]); } catch (e) { van[g] = null; luu(g); } M.ve = ''; } return van[g];
}
const dangDo = (g, v) => !!v && !v.xong && (g === 'sudo' ? v.b.some((x, i) => x !== v.de[i]) : v.nuoc.length > 0);
const moTa = (g, v) => g === 'sudo' ? `${v.n} × ${v.n}, mức ${COSDK[v.cap - 1]}, còn ${v.b.filter(x => !x).length} ô trống` : `${g === 'caro' || g === 'covay' ? 'Bàn ' + v.n + ' × ' + v.n : THE[g][v.the][0]}, ${v.kieu === 'may' ? 'với máy mức ' + MUC[v.muc] : 'hai người'}, đã đi ${v.nuoc.length} nước`;
const TENBEN = { vua: ['Đen', 'Trắng'], tuong: ['Đen', 'Đỏ'], caro: ['O', 'X'], covay: ['Trắng', 'Đen'] }, tenBen = (g, t) => TENBEN[g][t > 0 ? 1 : 0];
const nut = (lenh, chu, l = '', tat = 0, them = '') => `<button class="btn ${l}" data-tc="${lenh}"${tat ? ' disabled' : ''}${them}>${chu}</button>`;
const bat = (lenh, chu, on) => nut(lenh, chu, on ? 'gt-bat' : '', 0, ` aria-pressed="${!!on}"`);
const chonO = (ten, lenh, A, v) => `<div class="lb">${ten}</div><div class="seg" role="group" aria-label="${ten}">${A.map(x => `<button data-tc="${lenh}:${x[0]}" class="${String(x[0]) === String(v) ? 'on' : ''}" aria-pressed="${String(x[0]) === String(v)}">${x[1]}</button>`).join('')}</div>`;
const chip = (ten, lenh, A, v) => `<div class="chips gt-chip" role="group" aria-label="${ten}">${A.map(x => `<button data-tc="${lenh}:${x[0]}" class="${x[0] === v ? 'on' : ''}" aria-pressed="${x[0] === v}">${x[1]}</button>`).join('')}</div>`;
const lai = () => ve(1, 1), moi1 = () => { ve(0, 1); };

/* ---------- Quân cờ ---------- */
const QUANV = [null,
  '<path d="M22.500 6.500a6 6 0 0 1 4 10.400l2.300 2.600q.700 1.500-1 1.500h-1.300c.200 5 2 8.500 5.500 11.500H13c3.500-3 5.300-6.500 5.500-11.500h-1.300q-1.700 0-1-1.500l2.300-2.600a6 6 0 0 1 4-10.400z"/><path d="M11 33.500h23q1.500 0 1.500 1.500v3.500h-26V35q0-1.500 1.500-1.500z"/>',
  '<path d="M12.500 32.500c-.500-6 3-9 6.500-12.500-2 .300-3.500 1.800-5 2-1.500 1.500-3.300 2-4.500.500-1.300-1.600-.500-3 .300-4.500 1.700-3 2.700-6.500 6.200-8.500l.500-4.500 4 3.200C29 9 34 17 33 32.500z"/><path class="ve" d="M17.500 13.300h.01M10.800 20.300h.01M24.500 11.500c4 3.500 5.300 9 5.300 15.500"/><path d="M11 33.500h23q1.500 0 1.500 1.500v3.500h-26V35q0-1.500 1.500-1.500z"/>',
  '<circle cx="22.500" cy="7" r="2.700"/><path d="M22.500 9.700c6 4 8.500 9 6.500 13.300-.600 1.300-1.500 2-2.500 2.500l1.500 7H17l1.500-7c-1-.500-1.900-1.200-2.500-2.500-2-4.300.500-9.300 6.500-13.300z"/><path class="ve" d="M22.500 14v7M19.300 17.300h6.400"/><path d="M11 33.500h23q1.500 0 1.500 1.500v3.500h-26V35q0-1.500 1.500-1.500z"/>',
  '<path d="M12 7.500h5v3.500h3V7.500h5v3.500h3V7.500h5V14q0 1.500-1.300 2.200L29.500 18l1.300 14.500H14.200L15.500 18l-2.200-1.800Q12 15.500 12 14z"/><path class="ve" d="M16 18h13"/><path d="M11 33.500h23q1.500 0 1.500 1.500v3.500h-26V35q0-1.500 1.500-1.500z"/>',
  '<path d="M13.500 32.500L9 14.500l7 8 1.500-12 5 11 5-11 1.500 12 7-8-4.500 18z"/><circle cx="8.700" cy="12.500" r="2.300"/><circle cx="17" cy="8.500" r="2.300"/><circle cx="28" cy="8.500" r="2.300"/><circle cx="36.300" cy="12.500" r="2.300"/><path class="ve" d="M14.500 28.500h16"/><path d="M11 33.500h23q1.500 0 1.500 1.500v3.500h-26V35q0-1.500 1.500-1.500z"/>',
  '<path d="M21 3.500h3V6h2.500v3H24v3.500h-3V9h-2.500V6H21z"/><path d="M22.500 12.500c3 0 4 2.500 3.500 5 3-3 9.500-2.500 10 2.500.400 5-4 8-5.500 12.500h-16C13 28 8.600 25 9 20c.500-5 7-5.500 10-2.500-.500-2.500.500-5 3.500-5z"/><path class="ve" d="M22.500 19v9M15 28.500h15"/><path d="M11 33.500h23q1.500 0 1.500 1.500v3.500h-26V35q0-1.500 1.500-1.500z"/>'];
const TENV = ['', 'Tốt', 'Mã', 'Tượng', 'Xe', 'Hậu', 'Vua'], TENT = ['', 'Tốt', 'Mã', 'Tượng', 'Xe', 'Pháo', 'Tướng', 'Sĩ'], HAN = { 1: ['', '兵', '馬', '相', '車', '炮', '帥', '仕'], '-1': ['', '卒', '馬', '象', '車', '砲', '將', '士'] };
const kieuChu = () => doc('chu') || 'hai';
const quanV = p => `<svg viewBox="4 1 37 39" class="gt-qv ${p > 0 ? 'tr' : 'den'}" aria-hidden="true">${QUANV[Math.abs(p)]}</svg>`;
const quanT = p => { const k = kieuChu(), a = Math.abs(p), v = TENT[a], h = HAN[p > 0 ? 1 : -1][a], w = v.length > 4 ? ' textLength="27" lengthAdjust="spacingAndGlyphs"' : '';
  return `<svg viewBox="0 0 40 40" class="gt-qt ${p > 0 ? 'do' : 'den'}" aria-hidden="true"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="16"/>${k === 'han' ? `<text class="han" x="20" y="28" font-size="22">${h}</text>` : k === 'viet' ? `<text x="20" y="24.800" font-size="13.5"${w}>${v}</text>` : `<text class="han" x="20" y="21.5" font-size="16.5">${h}</text><text x="20" y="31.5" font-size="${v.length > 3 ? 8.6 : 9.8}"${v.length > 4 ? ' textLength="21.5" lengthAdjust="spacingAndGlyphs"' : ''}>${v}</text>`}</svg>`; };
const keTuong = (() => { let d = ''; for (let r = 0; r < 10; r++) d += `M5 ${5 + r * 10}H85`; for (let q = 0; q < 9; q++) { const x = 5 + q * 10; d += q % 8 ? `M${x} 5V45M${x} 55V95` : `M${x} 5V95`; } return `<svg class="gt-ke" viewBox="0 0 90 100" aria-hidden="true"><path d="${d}M35 5L55 25M55 5L35 25M35 75L55 95M55 75L35 95"/><text x="24" y="52">SÔNG</text><text x="66" y="52">SÔNG</text></svg>`; })();
const toaDo = (g, o) => g === 'vua' ? 'abcdefgh'[o % 8] + (8 - (o >> 3)) : 'cột ' + (o % 9 + 1) + ' hàng ' + (10 - Math.floor(o / 9));
/* Bàn cờ vua, cờ tướng. o: di (ô đi được), chon, cu (hai ô nước vừa đi), dau (ô tô đậm), doa, chieu, dao (xoay bàn), ve (trượt quân), tinh (chỉ xem) */
function banCo(g, b, o) {
  const C = g === 'vua' ? 8 : 9, N = b.length, co = (A, i) => A && A.includes(i), T = g === 'vua' ? TENV : TENT, the = o.tinh ? 'span' : 'button'; let h = '';
  for (let k = 0; k < N; k++) {
    const i = o.dao ? N - 1 - k : k, p = b[i], di = co(o.di, i), c = [];
    if (g === 'vua') c.push(((i >> 3) + i) & 1 ? 'g-dam' : 'g-nhat'); if (o.chon === i) c.push('g-chon'); if (co(o.cu, i)) c.push('g-cu'); if (co(o.dau, i)) c.push('g-dau'); if (co(o.doa, i)) c.push('g-doa'); if (o.chieu === i) c.push('g-chieu'); if (di) c.push(p ? 'g-an' : 'g-di');
    let tr = ''; if (o.ve && o.ve[1] === i) { const a = o.dao ? N - 1 - o.ve[0] : o.ve[0]; tr = ` style="--dx:${a % C - k % C};--dy:${Math.floor(a / C) - Math.floor(k / C)}"`; }
    const ten = `${toaDo(g, i)}, ${p ? T[Math.abs(p)] + ' ' + (p > 0 ? g === 'vua' ? 'trắng' : 'đỏ' : 'đen') : 'trống'}${di ? ', đi được' : ''}`;
    h += `<${the}${o.tinh ? '' : ` data-tc="o:${i}" aria-label="${ten}"`} class="${c.join(' ')}">${p ? `<span class="g-q${tr ? ' g-chay' : ''}"${tr}>${g === 'vua' ? quanV(p) : quanT(p)}</span>` : ''}</${the}>`;
  }
  return `<div class="gt-ban gt-${g}${o.tinh ? ' gt-tinh' : ''}" ${o.tinh ? 'role="img" aria-label="Hình minh họa cách đi"' : 'role="group" aria-label="Bàn cờ"'}>${g === 'tuong' ? keTuong : ''}${h}</div>`;
}

/* ---------- Dùng chung: dòng mỗi bên, kết quả, số ván thắng ---------- */
const hang = (g, v, ben, luot, giua = '', phu = '') => `<div class="gt-h${luot ? ' luot' : ''}"><b>${v.kieu === 'may' ? ben === v.ben ? 'Bạn, ' + tenBen(g, ben) : 'Máy, ' + MUC[v.muc] : 'Bên ' + tenBen(g, ben)}</b><span class="gt-g">${giua}</span><span class="s">${luot ? v.kieu === 'may' && ben !== v.ben ? 'Đang nghĩ…' : 'Tới lượt' : ''}${phu}</span></div>`;
const LYDO = { chieuhet: 'Chiếu hết.', chieumai: 'Chiếu lặp lại mãi thì bị xử thua.', laplai: 'Thế cờ lặp lại ba lần.', khongan: 'Đi quá nhiều nước mà không ăn quân.', thieuquan: 'Hai bên không đủ quân để chiếu hết.', toi: 'Tốt đã tới hàng cuối.', hetquan: 'Đã ăn hết quân bên kia.', tac: 'Hết nước đi nên đếm Tốt.', day: 'Đã kín bàn.', thang: '' };
const kqVan = (g, v, H) => { const ta = v.kieu === 'may' && H.thang === v.ben, ly = H.chu || (H.vi === 'hetnuoc' ? g === 'vua' ? 'Bên tới lượt hết nước đi mà không bị chiếu.' : 'Bên tới lượt hết nước đi thì thua.' : LYDO[H.vi]);
  return `<section class="gt-kq" role="status"><b>${!H.thang ? 'Hòa cờ' : v.kieu === 'may' ? ta ? 'Bạn thắng' : 'Máy thắng ván này' : tenBen(g, H.thang) + ' thắng'}</b>${ly ? `<p>${ly}</p>` : ''}<div class="hai">${nut('lui', 'Đi lại')}${nut('moi', 'Ván mới', 'main')}</div></section>`; };
function ghiThang(g, v, thang) { if (v.ghi) return; v.ghi = 1; if (v.kieu === 'may' && thang === v.ben) { const k = doc('thang') || {}; k[g + v.muc] = (k[g + v.muc] || 0) + 1; ghi('thang', k); } }
const thangVe = g => { const k = doc('thang') || {}, A = MUC.map((t, i) => k[g + i] ? `${t} ${k[g + i]} ván` : '').filter(Boolean); return A.length ? `<p class="hint">Đã thắng máy trên thiết bị này: ${A.join(', ')}.</p>` : ''; };

/* ---------- Cờ vua, cờ tướng: nuoc = danh sách nước đi, thế cờ luôn dựng lại từ đó ---------- */
let nhoT = {};
function theCo(g, v) {
  const k = g + v.id + '.' + v.nuoc.length + '.' + (v.nuoc[v.nuoc.length - 1] ?? ''); if (nhoT.k === k) return nhoT;
  const s = L.docFen(g === 'vua' ? 'v' : 't', v.fen, v.the === 'dua'), ks = [L.khoa(s)], ch = [], an = [];
  v.nuoc.forEach(m => { const u = L.di(s, m); if (u.an) an.push(u.an); ks.push(L.khoa(s)); ch.push(L.chieu(s, s.t)); });
  return nhoT = { k, s, ks, ch, an, het: L.het(s, ks, ch), ds: L.hopLe(s) };
}
const anDuoc = (g, T, ben) => (g === 'vua' ? [5, 4, 3, 2, 1] : [4, 5, 2, 3, 7, 1]).map(q => { const n = T.an.filter(p => p === -ben * q).length; return n ? `<span class="gt-a">${g === 'vua' ? quanV(-ben * q) : quanT(-ben * q)}${n > 1 ? `<small>${n}</small>` : ''}</span>` : ''; }).join('');
function veCo(g, v) {
  const T = theCo(g, v), s = T.s, may = v.kieu === 'may' && s.t !== v.ben, dao = (v.kieu === 'may' && v.ben < 0) !== !!v.dao, cuoi = v.nuoc[v.nuoc.length - 1], ty = dao ? 1 : -1, gy = v.gy && v.gy.n === v.nuoc.length ? v.gy : null;
  const di = M.o === undefined || T.het || may ? null : T.ds.filter(m => L.tu(m) === M.o).map(L.den); let doa = null;
  if (M.doa && !T.het) { const ben = v.kieu === 'may' ? v.ben : s.t, r = L.chep(s); r.t = -ben; r.e = -1; doa = L.sinh(r, true).map(L.den).filter(o => s.b[o] * ben > 0); }
  const chieu = L.chieu(s, s.t), vua = g === 'vua' ? 'Vua' : 'Tướng', hai = cuoi === undefined ? null : [L.tu(cuoi), L.den(cuoi)], O = { dao, di, doa, chon: di ? M.o : undefined, cu: hai, chieu: chieu ? L.vuaO(s, s.t) : -1, dau: gy && (gy.buoc > 1 ? [L.tu(gy.m), L.den(gy.m)] : [L.tu(gy.m)]), ve: M.ve === v.nuoc.length ? hai : null };
  const tin = M.phong ? '' : chieu ? may ? 'Máy đang bị chiếu.' : `Chiếu! ${vua} ${tenBen(g, s.t).toLowerCase()} phải chạy, che hoặc ăn quân đang chiếu.` : gy && !may ? gy.buoc > 1 ? 'Thử đi quân này tới ô đang tô.' : 'Xem quân đang tô. Bấm Gợi ý lần nữa để biết đi đâu.' : M.doa && !may ? doa.length ? 'Quân viền đỏ đang có thể bị ăn.' : 'Không quân nào của bạn đang bị dọa.' : '';
  const H = t => hang(g, v, t, !T.het && s.t === t, anDuoc(g, T, t));
  return H(ty) + banCo(g, s.b, O) + H(-ty) + (T.het ? kqVan(g, v, T.het) : `<p class="gt-tin" role="status">${tin}</p>`) +
    (M.phong ? `<section class="card pad"><b>Đổi Tốt thành quân nào?</b><div class="gt-pc">${[5, 4, 3, 2].map(q => nut('phong:' + q, quanV(q * s.t) + TENV[q])).join('')}</div></section>` : '') +
    `<div class="gt-n">${T.het ? '' : nut('lui', 'Đi lại', '', !v.nuoc.length || v.kieu === 'may' && v.ben < 0 && v.nuoc.length < 2) + nut('goi', 'Gợi ý', '', may) + bat('doa', 'Quân bị dọa', M.doa)}${nut('dao', 'Xoay bàn')}</div>`;
}
function diCo(g, m) { const v = van[g]; v.nuoc.push(m); v.gy = null; M.o = undefined; M.phong = null; M.ve = v.nuoc.length; const H = theCo(g, v).het; v.xong = H ? 1 : 0; if (H) ghiThang(g, v, H.thang); luu(g); lai(); }
function bamCo(g, o) {
  const v = van[g], T = theCo(g, v), s = T.s; if (T.het || v.kieu === 'may' && s.t !== v.ben) return; M.phong = null;
  if (M.o !== undefined) { const A = T.ds.filter(m => L.tu(m) === M.o && L.den(m) === o); if (A.length > 1) { M.phong = { a: M.o, z: o }; return lai(); } if (A.length) return diCo(g, A[0]); }
  M.o = s.b[o] * s.t > 0 && M.o !== o ? o : undefined; lai();
}
function fenMoi(g, c) { const X = THE[g][c.the]; if (X[1]) return X[1]; const s = L.docFen(g === 'vua' ? 'v' : 't', g === 'vua' ? L.DAU.v : L.DAU.t), ben = c.kieu === 'may' ? -c.ben : -1; let n = X[3] || 1; for (let i = 0; i < s.b.length && n; i++) if (s.b[i] === ben * X[2]) { s.b[i] = 0; n--; } return L.raFen(s); }

/* ---------- Bài chiếu hết trong một nước ---------- */
function baiCo(g, i) { const x = window.BAICO_BAI[g][i].split('|'), f = x[0].split('~'), s = L.docFen(g === 'vua' ? 'v' : 't', f[0] + ' w ' + (f[1] || '-') + ' - 0 1'); return { s, m: L.hopLe(s).find(m => L.tenNuoc(s, m) === x[1]) }; }
function veBai(g) {
  const A = window.BAICO_BAI[g], X = doc('bai_' + g) || []; if (!M.bai || M.bai.g !== g) M.bai = { g, i: Math.max(0, A.findIndex((_, k) => !X.includes(k))) };
  const c = M.bai, P = baiCo(g, c.i), s = P.s, vua = g === 'vua' ? 'Vua' : 'Tướng', O = { chon: M.o, di: M.o === undefined || c.xong ? null : L.hopLe(s).filter(m => L.tu(m) === M.o).map(L.den) };
  if (c.xong) { L.di(s, P.m); O.cu = [L.tu(P.m), L.den(P.m)]; O.chieu = L.vuaO(s, -1); if (M.ve === 'bai') O.ve = O.cu; } else if (c.chi) O.dau = c.chi > 1 ? [L.tu(P.m), L.den(P.m)] : [L.tu(P.m)];
  return `<div class="gt-bt"><button class="ib" data-tc="baiq:-1" aria-label="Bài trước"${c.i ? '' : ' disabled'}>${ic('left')}</button><span><b>Bài ${c.i + 1}/${A.length}</b><span class="s">${X.includes(c.i) ? 'Đã giải' : 'Chưa giải'}, ${tenBen(g, 1)} đi</span></span><button class="ib" data-tc="baiq:1" aria-label="Bài sau"${c.i < A.length - 1 ? '' : ' disabled'}>${ic('right')}</button></div>${banCo(g, s.b, O)}` +
    (c.xong ? `<section class="gt-kq" role="status"><b>Chiếu hết</b><p>${vua} đen không chạy, không che, không ăn được quân đang chiếu.</p>${c.i < A.length - 1 ? nut('baiq:1', 'Bài tiếp theo', 'main full') : ''}</section>` : `<p class="gt-tin" role="status">${c.tin || `Tìm một nước để ${vua} đen hết đường thoát.`}</p><div class="gt-n">${nut('baig', c.chi === 1 ? 'Chỉ luôn nước đi' : 'Gợi ý', '', c.chi > 1)}</div>`);
}
function bamBai(g, o) {
  const c = M.bai, P = baiCo(g, c.i), s = P.s; if (c.xong) return;
  if (M.o !== undefined) { const A = L.hopLe(s).filter(m => L.tu(m) === M.o && L.den(m) === o); if (A.length) {
    if (A.includes(P.m)) { c.xong = 1; c.tin = ''; M.ve = 'bai'; const X = doc('bai_' + g) || []; if (!X.includes(c.i)) { X.push(c.i); ghi('bai_' + g, X); } }
    else { L.di(s, A[0]); const vua = g === 'vua' ? 'Vua' : 'Tướng'; c.tin = !L.chieu(s, s.t) ? `Nước này chưa chiếu ${vua}.` : L.hopLe(s).some(m => Math.abs(s.b[L.tu(m)]) === 6) ? `Có chiếu, nhưng ${vua} đen vẫn chạy được.` : 'Có chiếu, nhưng bên đen che hoặc ăn được quân đang chiếu.'; }
    M.o = undefined; return lai(); } }
  M.o = s.b[o] > 0 && M.o !== o ? o : undefined; lai();
}

/* ---------- Caro: nuoc = các ô đã đặt theo thứ tự ---------- */
function theCaro(v) { const b = Array(v.n * v.n).fill(0); let t = 1; v.nuoc.forEach(o => { b[o] = t; t = -t; }); const x = { n: v.n, k: v.n === 3 ? 3 : v.n === 6 ? 4 : 5, haiDau: !!v.hai && v.n > 6, b, t }; x.w = v.nuoc.length ? L.caroThang(x, v.nuoc[v.nuoc.length - 1]) : null; x.het = x.w ? { thang: -t, vi: 'thang' } : v.nuoc.length === b.length ? { thang: 0, vi: 'day' } : null; return x; }
function veCaro(v) {
  const x = theCaro(v), may = v.kieu === 'may' && x.t !== v.ben, cuoi = v.nuoc[v.nuoc.length - 1], gy = v.gy && v.gy.n === v.nuoc.length ? v.gy.m : -1, moi = M.ve === v.nuoc.length, H = t => hang('caro', v, t, !x.het && x.t === t), ty = v.kieu === 'may' ? -v.ben : -1;
  return H(ty) + `<div class="gt-ban gt-caro c${v.n}" style="--n:${v.n}" role="group" aria-label="Bàn caro">${x.b.map((p, o) => `<button data-tc="o:${o}" class="${[p > 0 ? 'g-x' : p < 0 ? 'g-o' : '', x.w && x.w.includes(o) ? 'g-thang' : '', o === cuoi && !x.w ? 'g-cu' : '', o === cuoi && moi ? 'g-moi' : '', o === M.o ? 'g-thu' : '', o === gy ? 'g-dau' : ''].filter(Boolean).join(' ')}" aria-label="Hàng ${Math.floor(o / v.n) + 1} cột ${o % v.n + 1}, ${p > 0 ? 'X' : p < 0 ? 'O' : 'trống'}">${p || o === M.o ? `<svg viewBox="0 0 24 24" aria-hidden="true">${(p || x.t) > 0 ? '<path d="M5 5l14 14M19 5L5 19"/>' : '<circle cx="12" cy="12" r="7.5"/>'}</svg>` : ''}</button>`).join('')}</div>` + H(-ty) +
    (x.het ? kqVan('caro', v, x.het) : `<p class="gt-tin" role="status">${M.o !== undefined ? 'Bấm lần nữa vào ô đó để đặt quân.' : gy >= 0 ? 'Thử đặt vào ô đang tô.' : x.k + ' quân thẳng hàng là thắng.'}</p><div class="gt-n">${nut('lui', 'Đi lại', '', !v.nuoc.length || v.kieu === 'may' && v.ben < 0 && v.nuoc.length < 2)}${nut('goi', 'Gợi ý', '', may)}</div>`);
}
function datCaro(o) { const v = van.caro; v.nuoc.push(o); v.gy = null; M.o = undefined; M.ve = v.nuoc.length; const H = theCaro(v).het; v.xong = H ? 1 : 0; if (H) ghiThang('caro', v, H.thang); luu('caro'); lai(); }
function bamCaro(o) { const v = van.caro, x = theCaro(v); if (x.het || x.b[o] || v.kieu === 'may' && x.t !== v.ben) return; if (v.n === 15 && M.o !== o) { M.o = o; return lai(); } datCaro(o); }

/* ---------- Cờ vây: nuoc = các điểm đã đặt, -1 là bỏ lượt. Hai lượt bỏ liền nhau thì sang đếm điểm: v.chet là các quân chết, v.chot khi đã chốt ---------- */
const SAO = { 9: [20, 24, 40, 56, 60], 13: [42, 45, 48, 81, 84, 87, 120, 123, 126], 19: [60, 66, 72, 174, 180, 186, 288, 294, 300] };
let nhoV = {};
const theVay = v => { const k = v.id + '.' + v.nuoc.length + '.' + v.nuoc[v.nuoc.length - 1]; return nhoV.k === k ? nhoV.T : (nhoV = { k, T: VY.the(v.n, v.nuoc) }).T; };
const so1 = x => nf(x, 1);
function veVay(v) {
  const T = theVay(v), s = T.s, n = v.n, may = v.kieu === 'may' && s.t !== v.ben, cuoi = v.nuoc[v.nuoc.length - 1], dem = T.het && v.chet, D = dem ? VY.diem(s, v.chet) : null, gy = !T.het && v.gy && v.gy.n === v.nuoc.length ? v.gy.m : null, moi = M.ve === v.nuoc.length, ty = v.kieu === 'may' ? -v.ben : -1;
  const ke = `<svg class="gt-ke" viewBox="0 0 ${n * 10} ${n * 10}" aria-hidden="true"><path d="${Array.from({ length: n }, (_, i) => `M5 ${5 + i * 10}H${n * 10 - 5}M${5 + i * 10} 5V${n * 10 - 5}`).join('')}"/>${SAO[n].map(o => `<circle cx="${5 + o % n * 10}" cy="${5 + Math.floor(o / n) * 10}" r="1.3"/>`).join('')}</svg>`;
  let h = ''; for (let o = 0; o < n * n; o++) { const p = s.b[VY.vao(n, o)], chet = dem && v.chet.includes(o), dat = D && D.dat[o], m = p || (o === M.o ? s.t : 0);
    h += `<button data-tc="o:${o}" class="${[o === cuoi ? 'g-cuoi' : '', o === gy ? 'g-dau' : ''].filter(Boolean).join(' ')}" aria-label="Hàng ${Math.floor(o / n) + 1} cột ${o % n + 1}, ${p > 0 ? 'quân đen' : p < 0 ? 'quân trắng' : 'trống'}${chet ? ', chết' : ''}">${m ? `<i class="g-da ${m > 0 ? 'den' : 'tr'}${p ? '' : ' mo'}${chet ? ' chet' : ''}${o === cuoi && moi ? ' g-moi' : ''}"></i>` : ''}${dat && (!p || chet) ? `<u class="${dat > 0 ? 'den' : 'tr'}"></u>` : ''}</button>`; }
  const H = t => hang('covay', v, t, !T.het && s.t === t, T.an[t] ? `<span class="s">Bắt được ${T.an[t]}</span>` : '', D ? so1(t > 0 ? D.den : D.trang) + ' điểm' : '');
  const cuoiVan = () => !dem ? '<p class="gt-tin" role="status">Đang tính quân chết…</p>' : v.chot ? kqVan('covay', v, { thang: D.hon > 0 ? 1 : -1, chu: `${tenBen('covay', D.hon > 0 ? 1 : -1)} hơn ${so1(Math.abs(D.hon))} điểm.` }) :
    `<section class="gt-kq" role="status"><b>${tenBen('covay', D.hon > 0 ? 1 : -1)} đang hơn ${so1(Math.abs(D.hon))} điểm</b><p>Quân mờ là quân chết do app đoán. Đoán sai thì bấm vào nhóm quân để sửa.</p><div class="hai">${nut('lui', 'Chơi tiếp')}${nut('chot', 'Chốt điểm', 'main')}</div></section>`;
  return H(ty) + `<div class="gt-ban gt-covay n${n}" style="--n:${n}" role="group" aria-label="Bàn cờ vây">${ke}${h}</div>` + H(-ty) + (T.het ? cuoiVan() :
    `<p class="gt-tin" role="status">${M.tin || (M.o !== undefined ? 'Bấm lần nữa vào điểm đó để đặt quân.' : gy === -1 ? 'Ván đã ngã ngũ, có thể bỏ lượt.' : gy !== null ? 'Thử đặt vào điểm đang tô.' : cuoi === -1 ? (v.kieu === 'may' && !may ? 'Máy bỏ lượt. Bạn cũng bỏ lượt thì hết ván.' : 'Bên kia vừa bỏ lượt.') : '')}</p><div class="gt-n">${nut('lui', 'Đi lại', '', !v.nuoc.length || v.kieu === 'may' && v.ben < 0 && v.nuoc.length < 2)}${n < 19 ? nut('goi', M.nghi && M.nghi.goi ? 'Đang nghĩ…' : 'Gợi ý', '', may || M.nghi) : ''}${nut('bo', 'Bỏ lượt', '', may)}</div>`);
}
function datVay(o) { const v = van.covay; huyNghi(); v.nuoc.push(o); v.gy = null; v.chet = null; M.o = undefined; M.tin = ''; M.ve = v.nuoc.length; luu('covay'); lai(); }
const LYVAY = { ko: 'Chưa được đi lại chỗ này, vì bàn cờ sẽ lặp lại thế cũ.', tu: 'Không đặt được, quân này sẽ hết khí ngay.' };
function bamVay(o) {
  const v = van.covay, T = theVay(v); if (v.chot) return;
  if (T.het) { if (!v.chet || !T.s.b[VY.vao(v.n, o)]) return; const N = VY.nhom(T.s, o), co = v.chet.includes(o); v.chet = co ? v.chet.filter(x => !N.includes(x)) : v.chet.concat(N); luu('covay'); return lai(); }
  if (v.kieu === 'may' && T.s.t !== v.ben) return; const ly = VY.duoc(T, o); M.tin = ''; if (ly) { M.o = undefined; M.tin = LYVAY[ly] || ''; return lai(); }
  if (v.n > 9 && M.o !== o) { M.o = o; return lai(); } datVay(o);
}

/* ---------- Sudoku: de = đề, b = đang điền, nh = ghi nháp, ls = để đi lại ---------- */
function veSudo(v) {
  const n = v.n, G = L.sdNhom(n), xong = v.b.every((x, i) => x === v.giai[i]), c = v.o ?? -1, trung = new Set(), gy = v.gy, so = c >= 0 ? v.b[c] : 0;
  v.b.forEach((x, i) => { if (x && G.K[i].some(k => v.b[k] === x)) trung.add(i); }); const con = x => n - v.b.filter(y => y === x).length;
  return `<div class="gt-h luot"><b>${n} × ${n}, mức ${COSDK[v.cap - 1]}</b><span class="gt-g"></span><span class="s">${xong ? 'Xong' : 'Còn ' + v.b.filter(x => !x).length + ' ô'}</span></div><div class="gt-ban gt-sudo s${n}" style="--n:${n}" role="group" aria-label="Bàn sudoku">${v.b.map((x, i) => { const r = Math.floor(i / n), q = i % n;
    return `<button data-tc="o:${i}" class="${[v.de[i] ? 'g-de' : '', q % G.C === G.C - 1 && q < n - 1 ? 'g-vp' : '', r % G.R === G.R - 1 && r < n - 1 ? 'g-vd' : '', gy && gy.nhom.includes(i) ? 'g-nhom' : c >= 0 && !xong && !gy && G.K[c].includes(i) ? 'g-kem' : '', i === c && !xong ? 'g-chon' : '', so && x === so && i !== c ? 'g-cung' : '', trung.has(i) || v.bao && x && x !== v.giai[i] ? 'g-sai' : ''].filter(Boolean).join(' ')}" aria-label="Hàng ${r + 1} cột ${q + 1}, ${x ? 'số ' + x : 'trống'}">${x || (v.nh[i] ? `<span class="g-nhap">${Array.from({ length: n }, (_, k) => `<i>${v.nh[i] >> k + 1 & 1 ? k + 1 : ''}</i>`).join('')}</span>` : '')}</button>`; }).join('')}</div>` +
    (xong ? `<section class="gt-kq" role="status"><b>Xong bàn này</b><p>${v.goi ? 'Đã dùng gợi ý ' + v.goi + ' lần.' : 'Không dùng gợi ý lần nào.'}</p>${nut('moi', 'Bàn mới', 'main full')}</section>` :
      `<p class="gt-tin" role="status">${gy ? gy.chu : v.tin || (trung.size ? 'Ô đỏ đang bị trùng trong hàng, cột hoặc khối.' : !v.b.includes(0) ? 'Đã kín bàn nhưng còn ô chưa đúng.' : c < 0 ? 'Chọn một ô trống rồi chọn số ở dưới.' : '')}</p><div class="gt-so" style="--n:${n}" role="group" aria-label="Điền vào ô">${Array.from({ length: n }, (_, k) => `<button data-tc="so:${k + 1}" aria-label="Điền số ${k + 1}, còn ${con(k + 1)}"${con(k + 1) <= 0 && !v.but ? ' class="du"' : ''}>${k + 1}</button>`).join('')}</div><div class="gt-n">${nut('sdlui', 'Đi lại', '', !v.ls.length)}${nut('so:0', 'Xóa')}${bat('but', 'Bút chì', v.but)}${nut('goi', 'Gợi ý')}${bat('bao', 'Báo sai', v.bao)}</div>`);
}
function dienSo(x) {
  const v = van.sudo, c = v.o; v.gy = null; v.tin = ''; if (v.xong) return; if (c === undefined || c === null) { v.tin = 'Chọn một ô trống trước.'; return lai(); } if (v.de[c]) { v.tin = 'Ô này là của đề, không sửa được.'; return lai(); }
  const d = [c, v.b[c], v.nh[c]]; v.ls.push(d); if (v.ls.length > 200) v.ls.shift();
  if (v.but && x) { if (!v.b[c]) v.nh[c] ^= 1 << x; else v.ls.pop(); } else { const b = x === v.b[c] ? 0 : x; if (!x) v.nh[c] = 0; v.b[c] = b; if (b) L.sdNhom(v.n).K[c].forEach(k => { if (v.nh[k] >> b & 1) { d.push([k, v.nh[k]]); v.nh[k] &= ~(1 << b); } }); }
  v.xong = v.b.every((y, i) => y === v.giai[i]) ? 1 : 0; luu('sudo'); lai();
}
function goiSudo() {   // lần đầu chỉ chỗ nhìn, lần sau mới điền
  const v = van.sudo; v.tin = '';
  if (v.gy && v.gy.r) { const r = v.gy.r, but = v.but; v.gy = null; v.o = r.o; v.goi++; v.but = 0; if (v.b[r.o] !== r.so) dienSo(r.so); v.but = but; luu('sudo'); return lai(); }
  const sai = v.b.map((x, i) => x && x !== v.giai[i] ? i : -1).filter(i => i >= 0); if (sai.length) { v.o = sai[0]; v.gy = { nhom: sai, chu: (sai.length > 1 ? sai.length + ' ô đang tô' : 'Ô đang tô') + ' chưa đúng. Xóa đi rồi nghĩ lại.' }; return lai(); }
  let b = L.sdBuoc(v.b, v.n, false); const sau = !b; if (sau) b = L.sdBuoc(v.b, v.n, true); if (!b) return; const k = { khoi: 'khối', hang: 'hàng', cot: 'cột' }[b.kieu]; v.o = b.kieu === 'o' ? b.o : null;
  v.gy = { r: { o: b.o, so: b.so }, nhom: b.kieu === 'o' ? [b.o] : b.nhom, chu: (sau ? 'Bước này phải loại trừ sâu, nên ghi nháp trước. ' : '') + (b.kieu === 'o' ? 'Ô đang tô chỉ còn một số điền được.' : `Trong ${k} đang tô, số ${b.so} chỉ còn một chỗ đặt.`) + ' Bấm Gợi ý lần nữa để điền.' }; lai();
}

const VE = { vua: v => veCo('vua', v), tuong: v => veCo('tuong', v), caro: veCaro, covay: veVay, sudo: veSudo };

/* ---------- Máy đi: vẽ xong màn hình rồi mới nghĩ. Rời màn hình hoặc đi lại thì bỏ ---------- */
const luot = (g, v) => g === 'caro' || g === 'covay' ? v.nuoc.length % 2 ? -1 : 1 : theCo(g, v).s.t;
const dangChoi = () => S.tab === 'ich' && S.st === 'van' && CO.includes(S.ich) ? S.ich : '';
function huyNghi() { if (M.nghi) { clearTimeout(M.nghi.hen); if (M.nghi.huy) M.nghi.huy(); M.nghi = null; } }
function sau() {
  const g = dangChoi(), v = g && van[g]; if (M.nghi && M.nghi.v !== v) huyNghi(); if (!v) return;
  const kq = $('m').querySelector('.gt-kq'); if (kq && !M.kq) kq.scrollIntoView({ block: 'nearest' }); M.kq = !!kq;
  if (g === 'sudo' || v.xong || M.nghi) return; const k = v.nuoc.length, con = () => van[g] === v && v.nuoc.length === k && dangChoi() === g;
  const hen = (f, ms) => { const N = M.nghi = { v }; N.hen = setTimeout(() => { if (con()) f(N); else if (M.nghi === N) M.nghi = null; }, ms); };
  if (g === 'covay' && theVay(v).het) { if (!v.chet) hen(N => { N.huy = VY.doanChet(v.n, v.nuoc, c => { M.nghi = null; if (con()) { v.chet = c; luu(g); lai(); } }); }, 50); return; }
  if (v.kieu !== 'may' || luot(g, v) === v.ben) return;
  hen(N => {
    if (g === 'covay') { N.huy = VY.may(v.n, v.nuoc, v.muc, o => { M.nghi = null; if (con()) datVay(o); }); return; }
    M.nghi = null; if (g === 'caro') return datCaro(L.caroMay(theCaro(v), v.muc)); const T = theCo(g, v), m = L.mayDi(T.s, v.muc, T.ks); if (m !== null) diCo(g, m);
  }, 450);
}

/* ---------- Chọn ván, luật, danh sách trò ---------- */
function chonVan(g) {
  const c = cai(g), v = lay1(g), d = dangDo(g, v), co = g === 'vua' || g === 'tuong'; let h = d ? `<section class="dam"><span class="dn">Ván đang dở</span><p>${moTa(g, v)}</p>${nut('tiep', 'Chơi tiếp', 'full')}</section>` : '';
  h += `<section class="card pad gt-c"><b>${d ? 'Ván mới, thay ván đang dở' : g === 'sudo' ? 'Bàn mới' : 'Ván mới'}</b>`;
  if (g === 'sudo') h += chonO('Cỡ bàn', 'cd:n', [[4, '4 × 4'], [6, '6 × 6'], [9, '9 × 9']], c.n) + chonO('Mức', 'cd:cap', [[1, 'Dễ'], [2, 'Vừa'], [3, 'Khó']], c.cap);
  if (g === 'caro') h += chonO('Cỡ bàn', 'cd:n', [3, 6, 10, 15].map(x => [x, x + ' × ' + x]), c.n) + `<p class="hint">${c.n === 3 ? 'Ba' : c.n === 6 ? 'Bốn' : 'Năm'} quân thẳng hàng là thắng.${c.n === 15 ? ' Ô nhỏ nên bấm hai lần vào cùng một ô để đặt quân.' : ''}</p>` + (c.n > 6 ? chonO('Hàng năm bị chặn hai đầu', 'cd:hai', [[0, 'Vẫn thắng'], [1, 'Chưa thắng']], c.hai) : '');
  if (g === 'covay') h += chonO('Cỡ bàn', 'cd:n', [9, 13, 19].map(x => [x, x + ' × ' + x]), c.n) + `<p class="hint">${c.n === 9 ? 'Bàn nhỏ, hợp để làm quen.' : 'Giao điểm nhỏ nên bấm hai lần vào cùng một điểm để đặt quân.'}${c.n === 19 ? ' Bàn 19 chỉ chơi hai người, máy của app chưa đủ sức.' : ''}</p>`;
  if (co) h += `<div class="lb">Bàn cờ</div>` + chip('Bàn cờ', 'cd:the', Object.entries(THE[g]).map(([k, x]) => [k, x[0]]), c.the) + (THE[g][c.the][2] ? `<p class="hint">${c.kieu === 'may' ? 'Máy' : 'Bên đi sau'} ${THE[g][c.the][0].toLowerCase()}.</p>` : c.the === 'dua' ? '<p class="hint">Chỉ có Tốt. Ai đưa được một Tốt tới hàng cuối trước thì thắng.</p>' : '');
  if (g !== 'sudo') h += (g === 'covay' && c.n === 19 ? '' : chonO('Chơi với', 'cd:kieu', [['may', 'Máy'], ['hai', 'Hai người']], c.kieu)) + (c.kieu === 'may' ? chonO('Mức của máy', 'cd:muc', MUC.map((x, i) => [i, x]), c.muc) + chonO('Bạn cầm', 'cd:ben', [[1, tenBen(g, 1) + ', đi trước'], [-1, tenBen(g, -1) + ', đi sau']], c.ben) : '');
  h += nut('batdau', 'Bắt đầu', 'main full') + (g === 'sudo' ? '' : thangVe(g)) + '</section>';
  if (co) { const X = doc('bai_' + g) || []; h += the(`<button class="row nutd" data-tc="bai"><span class="op"><span class="t">Chiếu hết trong một nước</span><span class="s">Đã giải ${X.length}/${window.BAICO_BAI[g].length} bài</span></span>${ic('right')}</button>`); }
  if (g === 'tuong') h += `<div class="gt-chu">${chonO('Chữ trên quân', 'chu', [['hai', 'Hán và Việt'], ['viet', 'Chữ Việt'], ['han', 'Chữ Hán']], kieuChu())}</div>`;
  return h;
}
function cachChoi(g) {
  const Q = window.BAICO_QUAN[g], x = B[g]; let h = '';
  if (Q) { const i = M.quan, q = Q[i], b = new Int8Array(g === 'vua' ? 64 : 90), dich = {}, can = {}; q[3].forEach(o => { dich[o] = 1; b[o] = -1; }); q[4].forEach(o => { can[o] = 1; b[o] = 1; }); b[q[2]] = q[0];
    h = `<h2>Cách đi từng quân</h2>${chip('Chọn quân', 'quan', Q.map((y, k) => [k, y[1]]), i)}${banCo(g, b, { di: L.sanDi(g === 'vua' ? 'v' : 't', q[0], q[2], dich, can), chon: q[2], tinh: 1 })}<p class="gt-tin">${q[5]}</p><p class="hint gt-giua">Chấm tròn là chỗ đi được, vòng tròn là quân ăn được.</p>`; }
  const y = A => `<ul class="gt-l">${A.map(l => `<li>${l}</li>`).join('')}</ul>`;
  return h + `<h2>Luật chơi</h2><div class="card">${x.luat.map(([t, A], i) => `<details${i ? '' : ' open'}><summary>${t}</summary>${y(A)}</details>`).join('')}</div><h2>Bài cho người mới</h2><div class="card">${x.hoc.map(([t, m, A]) => `<details><summary>${t}</summary><p class="s">${m}</p>${y(A)}</details>`).join('')}</div>`;
}
/* Hình nhỏ của từng trò ở danh sách */
const o1 = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const MAU = {
  vua: `<svg viewBox="0 0 80 60" class="m-vua"><path class="n" d="M0 0h20v20H0zM40 0h20v20H40zM20 20h20v20H20zM60 20h20v20H60zM0 40h20v20H0zM40 40h20v20H40z"/><g transform="translate(17.5 -1) scale(.58)" class="gt-qv den">${QUANV[2]}</g><g transform="translate(37 19) scale(.58)" class="gt-qv tr">${QUANV[5]}</g><g transform="translate(57.500 -1) scale(.58)" class="gt-qv tr">${QUANV[1]}</g></svg>`,
  tuong: `<svg viewBox="0 0 80 60" class="m-tuong"><path d="M0 10H80M0 30H80M0 50H80M20 0V60M40 0V60M60 0V60M20 10L60 50M60 10L20 50"/><g transform="translate(9 19) scale(.56)" class="gt-qt den"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="16"/><text class="han" x="20" y="28" font-size="22">車</text></g><g transform="translate(48 19) scale(.56)" class="gt-qt do"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="16"/><text class="han" x="20" y="28" font-size="22">帥</text></g></svg>`,
  caro: `<svg viewBox="0 0 80 60" class="m-caro"><path d="M0 15H80M0 30H80M0 45H80M10 0V60M25 0V60M40 0V60M55 0V60M70 0V60"/><path class="x" d="M14 4l7 7m0-7l-7 7M29 19l7 7m0-7l-7 7M44 34l7 7m0-7l-7 7M59 4l7 7m0-7l-7 7"/>${o1(47.5, 22.5, 4, 'o')}${o1(32.5, 37.5, 4, 'o')}${o1(62.5, 52.5, 4, 'o')}</svg>`,
  covay: `<svg viewBox="0 0 80 60" class="m-vay"><path d="M0 10H80M0 23.300H80M0 36.600H80M0 50H80M13 0V60M26.500 0V60M40 0V60M53.500 0V60M67 0V60"/>${o1(26.5, 23.3, 6, 'den')}${o1(40, 23.3, 6, 'tr')}${o1(26.5, 36.6, 6, 'den')}${o1(40, 36.6, 6, 'den')}${o1(53.5, 36.6, 6, 'tr')}${o1(53.5, 10, 6, 'tr')}${o1(13, 50, 6, 'den')}</svg>`,
  sudo: `<svg viewBox="0 0 80 60" class="m-sudo"><path d="M0 20H80M20 0V60M60 0V60"/><path class="dd" d="M0 40H80M40 0V60"/><text x="10" y="16">5</text><text x="50" y="16">3</text><text x="30" y="36" class="e">7</text><text x="70" y="36">1</text><text x="10" y="56">8</text><text x="50" y="56" class="e">6</text></svg>`,
  get rubik() { return window.XEMRB.bia(); }
};
/* Rubik không phải ván cờ, màn riêng ở xemrubik.js */
const CO = TRO.filter(g => g !== 'rubik');
const TA = { vua: 'Máy hoặc hai người', tuong: 'Máy hoặc hai người', caro: 'Bàn 3 tới 15 ô', covay: 'Bàn 9, 13 và 19', sudo: 'Ba mức, có gợi ý', rubik: '7 loại khối' };
U.gt = () => { const A = TRO.map(g => [g, g !== 'rubik' && dangDo(g, lay1(g))]), d = A.filter(x => x[1]).sort((a, b) => (van[b[0]].luc || 0) - (van[a[0]].luc || 0))[0];
  return (d ? `<section class="dam"><span class="dn">Ván đang dở</span><p><b>${ICH[d[0]][0]}</b><br>${moTa(d[0], van[d[0]])}</p>${nut('mo:' + d[0], 'Chơi tiếp', 'full')}</section>` : '') +
    `<div class="gt-ds">${A.map(([g, x]) => `<button data-go="${g}"><span class="gt-hinh" aria-hidden="true">${MAU[g]}</span><b>${ICH[g][0]}</b><span class="s">${x ? 'Đang chơi dở' : TA[g]}</span></button>`).join('')}</div><p class="hint">Ván dở và số ván thắng chỉ lưu trên thiết bị này. Chơi được cả khi không có mạng.</p>`; };
CO.forEach(g => U[g] = () => {
  const v = S.st === 'van' && lay1(g); if (S.st === 'van' && !v) S.st = '';
  if (M.man !== g + S.st) { M.man = g + S.st; M.o = undefined; M.phong = null; M.tin = ''; M.kq = false; if (!S.st && M.tro !== g) { M.tab = 'choi'; M.quan = 0; } M.tro = g; }
  queueMicrotask(sau); let h;
  if (v) { h = `<div class="gt-v">${VE[g](v)}</div>`; M.ve = ''; return h; }
  if (S.st === 'bai') { h = `<div class="gt-v">${veBai(g)}</div>`; M.ve = ''; return h; }
  return `<div class="seg" role="group" aria-label="Phần">${[['choi', 'Chơi'], ['cach', 'Cách chơi']].map(([k, t]) => `<button data-tc="phan:${k}" class="${M.tab === k ? 'on' : ''}" aria-pressed="${M.tab === k}">${t}</button>`).join('')}</div><div class="gt-m">${M.tab === 'choi' ? chonVan(g) : cachChoi(g)}</div>`;
});

/* ---------- Lệnh của các nút ---------- */
function moVan(g, c) {
  huyNghi(); M.o = undefined; M.phong = null; M.ve = ''; M.tin = ''; const r = { id: Date.now(), luc: Date.now() };
  if (g === 'sudo') { const d = L.sdTao(c.n, c.cap); van.sudo = { ...r, n: c.n, cap: c.cap, de: d.de, giai: d.giai, b: d.de.slice(), nh: d.de.map(() => 0), ls: [], goi: 0, bao: 0, o: null }; }
  else { Object.assign(r, { kieu: c.kieu, muc: c.muc, ben: c.kieu === 'may' ? c.ben : 1, nuoc: [] }); van[g] = g === 'caro' ? { ...r, n: c.n, hai: c.hai } : g === 'covay' ? { ...r, n: c.n } : { ...r, the: c.the, fen: fenMoi(g, c) }; }
  luu(g); S.st = 'van'; moi1();
}
const LENH = {
  phan(g, a) { M.tab = a; lai(); }, quan(g, a) { M.quan = +a; lai(); }, chu(g, a) { ghi('chu', a); lai(); },
  cd(g, a) { const [k, x] = a.split(':'); cai(g, { [k]: /^-?\d+$/.test(x) ? +x : x }); lai(); },
  mo(g, a) { S.ich = a; S.st = 'van'; van[a].luc = Date.now(); luu(a); moi1(); },
  tiep(g) { S.st = 'van'; van[g].luc = Date.now(); luu(g); moi1(); }, batdau(g) { moVan(g, cai(g)); }, moi(g) { const v = van[g]; moVan(g, { ...cai(g), ...v }); }, bai() { M.bai = null; S.st = 'bai'; moi1(); },
  o(g, a) { const o = +a; if (S.st === 'bai') return bamBai(g, o); if (g === 'caro') return bamCaro(o); if (g === 'covay') return bamVay(o); if (g === 'sudo') { const v = van.sudo; if (v.xong) return; v.o = v.o === o ? null : o; v.gy = null; v.tin = ''; return lai(); } bamCo(g, o); },
  phong(g, a) { const P = M.phong, m = P && theCo(g, van[g]).ds.find(x => L.tu(x) === P.a && L.den(x) === P.z && L.phong(x) === +a); if (m) diCo(g, m); },
  lui(g) { const v = van[g]; huyNghi(); const het = g === 'covay' && theVay(v).het; v.nuoc.pop(); if (het && v.nuoc[v.nuoc.length - 1] === -1) v.nuoc.pop(); if (v.kieu === 'may') while (v.nuoc.length && luot(g, v) !== v.ben) v.nuoc.pop(); v.xong = 0; v.chot = 0; v.chet = null; v.gy = null; M.o = undefined; M.phong = null; M.tin = ''; luu(g); lai(); },
  goi(g) {
    if (g === 'sudo') return goiSudo(); const v = van[g], n = v.nuoc.length; if (v.xong || M.nghi || v.kieu === 'may' && luot(g, v) !== v.ben) return;
    if (g === 'covay') { const N = M.nghi = { v, goi: 1 }; M.tin = ''; M.o = undefined; lai(); N.huy = VY.may(v.n, v.nuoc, 3, m => { M.nghi = null; if (v.nuoc.length === n && van[g] === v) { v.gy = { n, m }; if (dangChoi() === g) lai(); } }, 2000); return; }
    if (g === 'caro') v.gy = { n, m: L.caroMay(theCaro(v), 3, 500) }; else if (v.gy && v.gy.n === n) v.gy.buoc = 2; else { const T = theCo(g, v); v.gy = { n, buoc: 1, m: L.mayDi(T.s, 3, T.ks, 600) }; M.o = undefined; } lai(); },
  bo(g) { const v = van[g]; if (v.kieu === 'may' && luot(g, v) !== v.ben) return; datVay(-1); }, chot(g) { const v = van[g]; v.chot = 1; v.xong = 1; ghiThang(g, v, VY.diem(theVay(v).s, v.chet).hon > 0 ? 1 : -1); luu(g); lai(); },
  doa() { M.doa = !M.doa; lai(); }, dao(g) { van[g].dao = !van[g].dao; luu(g); lai(); },
  baiq(g, a) { M.bai = { g, i: M.bai.i + +a }; M.o = undefined; lai(); }, baig() { const c = M.bai; c.chi = (c.chi || 0) + 1; c.tin = c.chi > 1 ? 'Đưa quân đang tô tới ô đang tô.' : 'Quân đang tô sẽ chiếu hết. Nó phải đi đâu?'; M.o = undefined; lai(); },
  so(g, a) { dienSo(+a); }, but() { van.sudo.but = van.sudo.but ? 0 : 1; luu('sudo'); lai(); }, bao() { van.sudo.bao = van.sudo.bao ? 0 : 1; luu('sudo'); lai(); },
  sdlui() { const v = van.sudo, x = v.ls.pop(); if (!x) return; v.b[x[0]] = x[1]; v.nh[x[0]] = x[2]; x.slice(3).forEach(y => v.nh[y[0]] = y[1]); v.o = x[0]; v.gy = null; v.tin = ''; luu('sudo'); lai(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-tc]'); if (!b) return; const x = b.dataset.tc, i = x.indexOf(':'); LENH[i < 0 ? x : x.slice(0, i)](S.ich, i < 0 ? '' : x.slice(i + 1)); });
})();
