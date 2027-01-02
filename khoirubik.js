/* Hình học và cách quay của các khối rubik: lập phương 2–5 tầng, tam giác (pyraminx), megaminx, lăng trụ 6 cạnh. Không dùng thư viện, chạy được cả trong node.
   Cách dựng: lấy khối đặc, cắt bằng các mặt phẳng của các lớp thành từng mảnh. Mỗi mảnh nhớ hình gốc và phép quay hiện tại, nên khối đổi hình (lăng trụ) cũng vẽ đúng.
   K = KHOI.tao('333'); tt = K.xong() là trạng thái (mỗi mảnh một ma trận 3×3); K.quay(tt, "R U R'"); K.ve(tt, …) ra SVG */
(() => {
const cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], co = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const cong = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], nhanS = (a, k) => [a[0] * k, a[1] * k, a[2] * k], chuan = a => nhanS(a, 1 / Math.hypot(...a)), tb = A => nhanS(A.reduce((x, y) => cong(x, y), [0, 0, 0]), 1 / A.length);
const DV = [1, 0, 0, 0, 1, 0, 0, 0, 1], ap = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const nhanM = (a, b) => { const r = Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; }, chuyen = m => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
/* quay quanh n một góc (độ) thuận chiều kim đồng hồ khi nhìn từ ngoài vào mặt có hướng n */
function maQuay(n, g) { const r = -g * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), t = 1 - c, [x, y, z] = n; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; }
const SS = 1e-6;
/* ---------- Khối đặc = danh sách mặt { n, mau (null là mặt trong), P: các đỉnh }. ---------- */
function khoiTu(mat, lon) {   // giao của các nửa không gian n·x ≤ d
  let K = [[[1, 0, 0]], [[-1, 0, 0]], [[0, 1, 0]], [[0, -1, 0]], [[0, 0, 1]], [[0, 0, -1]]].map(([n]) => { const u = Math.abs(n[1]) > .5 ? [1, 0, 0] : [0, 1, 0], v = co(n, u), c = nhanS(n, lon); return { n, mau: null, P: [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => cong(cong(c, u, a * lon), v, b * lon)) }; });
  for (const { n, d, mau } of mat) K = cat(K, n, d, mau)[0]; return K;
}
function cat(K, n, d, mau = null) {   // chia theo mặt phẳng n·x = d: [phần trong, phần ngoài]
  const A = [], B = [], G = [];
  for (const f of K) { const a = [], b = [], N = f.P.length; for (let i = 0; i < N; i++) { const p = f.P[i], q = f.P[(i + 1) % N], x = cham(p, n) - d, y = cham(q, n) - d; if (x <= SS) a.push(p); if (x >= -SS) b.push(p); if (x < -SS && y > SS || x > SS && y < -SS) { const g = cong(p, cong(q, p, -1), x / (x - y)); a.push(g); b.push(g); G.push(g); } else if (Math.abs(x) <= SS) G.push(p); } if (a.length > 2) A.push({ ...f, P: a }); if (b.length > 2) B.push({ ...f, P: b }); }
  const duoi = X => X.some(f => f.P.some(p => Math.abs(cham(p, n) - d) > SS)) ? X.filter(f => f.P.some(p => Math.abs(cham(p, n) - d) > SS)) : null, a = duoi(A), b = duoi(B); if (!a || !b) return [a, b];
  const P = []; G.forEach(g => { if (!P.some(p => Math.hypot(...cong(p, g, -1)) < 1e-5)) P.push(g); }); const c = tb(P), u = chuan(cong(P[0], c, -1)), v = co(n, u), goc = p => Math.atan2(cham(cong(p, c, -1), v), cham(cong(p, c, -1), u)); P.sort((x, y) => goc(x) - goc(y));
  a.push({ n, mau, P }); b.push({ n: nhanS(n, -1), mau: null, P: P.slice().reverse() }); return [a, b];
}
const LP = { U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1], D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1] }, HANG = { U: [[1, 0, 0], [0, 0, 1]], R: [[0, 0, -1], [0, -1, 0]], F: [[1, 0, 0], [0, -1, 0]], D: [[1, 0, 0], [0, 0, -1]], L: [[0, 0, 1], [0, -1, 0]], B: [[-1, 0, 0], [0, -1, 0]] };
const NHO = {};
function tao(ma) {
  if (NHO[ma]) return NHO[ma]; const N = /^\d+$/.test(ma) ? ma.length && +ma[0] : 0; let mat, truc, cap, goc, thu = 1, nua = 1.5;   // truc: mặt → hướng, cap: các vị trí cắt dọc mỗi hướng tính từ ngoài vào
  if (N) { nua = N / 2; mat = Object.entries(LP).map(([m, n]) => ({ n, d: nua, mau: m })); truc = LP; cap = Array.from({ length: N - 1 }, (_, i) => nua - 1 - i); goc = 90; thu = 1.5 / nua; }
  else if (ma === 'lang') { const c = Math.sqrt(3) / 2, k = 1.45; mat = [['U', [0, 1, 0], 1.28], ['D', [0, -1, 0], 1.28], ['F', [0, 0, 1], k], ['B', [0, 0, -1], k], ['X', [c, 0, .5], k], ['Y', [c, 0, -.5], k], ['Z', [-c, 0, -.5], k], ['W', [-c, 0, .5], k]].map(([mau, n, d]) => ({ mau, n, d })); truc = LP; cap = [.5, -.5]; goc = 90; }
  else if (ma === 'tam') { const dU = [0, 1, 0], a = Math.sqrt(8) / 3, y = -1 / 3, V = { U: dU, L: [-a * Math.sin(Math.PI / 3), y, a / 2], R: [a * Math.sin(Math.PI / 3), y, a / 2], B: [0, y, -a] }; truc = V;   // đỉnh; mặt đối diện đỉnh có hướng ngược lại
    mat = [['F', 'B'], ['D', 'U'], ['L', 'R'], ['R', 'L']].map(([mau, v]) => ({ mau, n: nhanS(V[v], -1), d: .85 })); cap = [.85 * 3 - .85 * 4 / 3, .85 * 3 - .85 * 8 / 3]; goc = 120; }
  else if (ma === 'mega') { const t = Math.atan(2), v = (d, tr) => [Math.sin(t) * Math.sin(d * Math.PI / 180), tr * Math.cos(t), Math.sin(t) * Math.cos(d * Math.PI / 180)]; truc = { U: [0, 1, 0], F: v(0, 1), R: v(72, 1), BR: v(144, 1), BL: v(216, 1), L: v(288, 1), DR: v(36, -1), DBR: v(108, -1), DB: v(180, -1), DBL: v(252, -1), DL: v(324, -1), D: [0, -1, 0] }; mat = Object.entries(truc).map(([mau, n]) => ({ mau, n, d: 1.42 })); cap = [.97]; goc = 72; }
  /* cắt: mỗi mặt phẳng một lần, mỗi mảnh nhớ nằm phía nào của từng mặt phẳng */
  const MP = []; for (const n of Object.values(truc)) for (const d of cap) if (!MP.some(p => Math.abs(cham(p.n, n) + 1) < SS && Math.abs(p.d + d) < SS)) MP.push({ n, d });
  let M = [{ K: khoiTu(mat, 9), s: [] }]; for (const p of MP) M = M.flatMap(({ K, s }) => { const [a, b] = cat(K, p.n, p.d); return [a && { K: a, s: s.concat(-1) }, b && { K: b, s: s.concat(1) }].filter(Boolean); });
  const Hx = Object.values(truc).map(chuan);
  M = M.filter(m => m.K.some(f => f.mau)).map(({ K, s }, id) => { const g = ma === 'lang' ? [0, 1, 2].map(i => { let x = 0; MP.forEach((p, j) => { const k = Math.abs(p.n[i]) > .5 ? 1 : 0; if (k) x += s[j] * Math.sign(p.n[i]) / 2; }); return x; }) : tb(K.filter(f => f.mau).flatMap(f => f.P)); const mau = K.filter(f => f.mau);
    return { id, s, g, K: K.map(f => { const c = tb(f.P); return { n: f.n, mau: f.mau, P: f.P, c, nho: f.mau ? f.P.map(p => { const v = cong(p, c, -1), l = Math.hypot(...v); return cong(c, v, 1 - (ma === 'mega' ? .06 : ma === 'tam' ? .11 : .125) / l); }) : null }; }), mau: mau.map(f => f.mau), loai: 'tcg'[Math.min(mau.length, 3) - 1] }; });
  /* ô màu, đánh số cố định. Lập phương: theo mặt U R F D L B, trái sang phải, trên xuống dưới */
  let O = M.flatMap(m => m.K.map((f, j) => f.mau && { m: m.id, j, mau: f.mau, c: f.c, n: f.n }).filter(Boolean));
  if (N) O = O.map(o => { const [r, d] = HANG[o.mau], x = Math.round(cham(o.c, r) + nua - .5), y = Math.round(cham(o.c, d) + nua - .5); return { ...o, i: 'URFDLB'.indexOf(o.mau) * N * N + y * N + x }; }).sort((a, b) => a.i - b.i);
  O.forEach((o, i) => { o.i = i; M[o.m].K[o.j].o = i; });
  const khoa = v => v.map(x => Math.round(x * 50) + 0).join(), VT = {}, SL = {}; O.forEach(o => VT[khoa(o.c) + '|' + khoa(o.n)] = o.i); M.forEach(m => SL[khoa(m.g)] = m.id);
  const tim = (B, v) => { const k = khoa(v); if (k in B) return B[k]; const r = v.map(x => Math.round(x * 50)); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const h = [r[0] + a, r[1] + b, r[2] + c].map(x => x + 0).join(); if (h in B) return B[h]; } };
  const oTai = (c, n) => { const a = tim(VT, c) !== undefined; for (let d = 0; d < 1; d++) { const k = khoa(c) + '|' + khoa(n); if (k in VT) return VT[k]; } return O.find(o => Math.hypot(...cong(o.c, c, -1)) < .03 && cham(o.n, n) > .9).i; };
  /* ---------- Nước quay: { n, lo, hi: khoảng lớp dọc n, g: góc } ---------- */
  const DIN = {};
  function nuoc(t) {
    if (DIN[t]) return DIN[t]; let n, lo = -99, hi = 99, g, x;
    if (N || ma === 'lang') {
      const c = N ? cap : [.5, -.5], n0 = N || 3;
      if (x = /^(\d?)([URFDLB])(w?)([2']?)$/.exec(t)) { const k = x[3] ? +(x[1] || 2) : x[1] ? +x[1] : 1; n = LP[x[2]]; lo = k >= n0 ? -99 : c[k - 1]; if (!x[3] && x[1]) hi = c[k - 2]; g = x[4]; }
      else if (x = /^([MESxyz])([2']?)$/.exec(t)) { const S = { M: 'L', E: 'D', S: 'F', x: 'R', y: 'U', z: 'F' }; n = LP[S[x[1]]]; if (/[MES]/.test(x[1])) { hi = N && N % 2 === 0 ? nua - 1 : .5; lo = -hi; } g = x[2]; }
      g = g === '2' ? 180 : g ? -90 : 90;
    } else if (ma === 'tam') { x = /^([ULRBulrb])('?)$/.exec(t); if (x) { const k = x[1].toUpperCase(); n = truc[k]; lo = x[1] === k ? cap[1] : cap[0]; g = x[2] ? -120 : 120; } }
    else { x = /^(DBL|DBR|DB|DL|DR|BL|BR|[URFLD])(2?)('?)$/.exec(t); if (x) { n = truc[x[1]]; lo = cap[0]; g = 72 * (x[2] ? 2 : 1) * (x[3] ? -1 : 1); } else if (x = /^y(2?)('?)$/.exec(t)) { n = truc.U; g = 72 * (x[1] ? 2 : 1) * (x[2] ? -1 : 1); } }
    if (!n) throw new Error('Không hiểu nước ' + t + ' của khối ' + ma); return DIN[t] = { t, n, lo, hi, g, R: maQuay(n, g) };
  }
  const tach = s => Array.isArray(s) ? s : s.replace(/[()]/g, ' ').split(/\s+/).filter(Boolean), nguoc = s => tach(s).slice().reverse().map(t => /^.*2$/.test(t) && goc === 90 ? t : t.endsWith("'") ? t.slice(0, -1) : t + "'");
  const trong = (q, g) => { const x = cham(g, q.n); return x > q.lo + SS && x < q.hi - SS; };
  const xong = () => M.map(() => DV), quay = (tt, s) => tach(s).reduce((a, t) => { const q = nuoc(t); return a.map((R, i) => trong(q, ap(R, M[i].g)) ? nhanM(q.R, R) : R); }, tt);
  /* màu tại từng vị trí: mau[i] = ô gốc nào đang nằm ở vị trí i (chỉ dùng cho khối không đổi hình) */
  const oDang = tt => { const r = Array(O.length); O.forEach(o => { r[oTai(ap(tt[o.m], o.c), ap(tt[o.m], o.n))] = o.i; }); return r; };
  const HV = {}, hoanVi = t => HV[t] || (HV[t] = oDang(quay(xong(), t))), quayO = (f, s) => tach(s).reduce((a, t) => hoanVi(t).map(i => a[i]), f);
  const slot = (tt, i) => { const g = ap(tt[i], M[i].g); const k = tim(SL, g); return k === undefined ? M.reduce((a, m) => Math.hypot(...cong(m.g, g, -1)) < Math.hypot(...cong(M[a].g, g, -1)) ? m.id : a, 0) : k; };
  /* ---------- Vẽ: thứ tự trước sau tính chính xác theo các mặt phẳng cắt ---------- */
  const TO = { lang: 37, mega: 40, tam: 34 }[ma] || 30 * thu, XA = 11 / thu, LECH = ma === 'tam' ? [0, .45, 0] : [0, 0, 0];
  const GOC = ma === 'tam' ? { a: 28, b: 16 } : ma === 'mega' ? { a: 12, b: 30 } : ma === 'lang' ? { a: 24, b: 30 } : { a: 33, b: 29 }, GOCS = ma === 'tam' ? { a: 208, b: -30 } : { a: GOC.a + 180, b: -GOC.b };
  /* mau: i (số ô gốc) → màu; nhin: { a, b }; dang: { t: nước, p: phần đã quay 0…1 } */
  function ve(tt, mau, nhin = GOC, dang = null, lop = 'rb-svg', khung = '-82 -84 164 168') {
    const a = nhin.a * Math.PI / 180, b = nhin.b * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), V = [ca, 0, -sa, -sb * sa, cb, -sb * ca, cb * sa, sb, cb * ca], mat0 = ap(chuyen(V), [0, 0, XA]);
    const q = dang && nuoc(dang.t), Rq = q && maQuay(q.n, q.g * dang.p), ds = tt.map((R, i) => { const g = ap(R, M[i].g), l = !q ? 0 : cham(g, q.n) <= q.lo + SS ? -1 : cham(g, q.n) >= q.hi - SS ? 1 : 0; return { i, l, s: M[slot(tt, i)].s }; });
    const matQ = q ? ap(chuyen(Rq), mat0) : mat0, phia = m => MP.map(p => cham(m, p.n) > p.d ? 1 : -1), p0 = phia(mat0), p1 = q ? phia(matQ) : p0, c0 = q ? cham(mat0, q.n) : 0;
    const bac = l => l === 0 ? 2 : l < 0 ? (c0 < q.lo ? 3 : 1) : (c0 > q.hi ? 3 : 1);
    ds.sort((x, y) => { if (x.l !== y.l) return bac(x.l) - bac(y.l); const P = q && x.l === 0 ? p1 : p0; for (let k = 0; k < MP.length; k++) if (x.s[k] !== y.s[k]) return x.s[k] === P[k] ? 1 : -1; return 0; });
    const ch = v => { const w = ap(V, v), s = TO * XA / (XA - w[2]); return (w[0] * s).toFixed(1) + ' ' + ((-w[1] - LECH[1] * -1) * s).toFixed(1); }, D = P => 'M' + P.map(ch).join('L') + 'z'; let h = '';
    for (const { i, l } of ds) { const R = q && l === 0 ? nhanM(Rq, tt[i]) : tt[i]; let den = '', o = ''; for (const f of M[i].K) { const n = ap(R, f.n), c = ap(R, f.c); if (cham(cong(mat0, c, -1), n) <= 0) continue; den += D(f.P.map(p => ap(R, p))); if (f.mau) { const m = mau(f.o); o += `<path d="${D(f.nho.map(p => ap(R, cong(p, f.n, .004))))}" fill="${m}" stroke="${m}"/>`; } } if (den) h += `<path d="${den}" class="d"/>${o}`; }
    return `<svg viewBox="${khung}" class="${lop}" aria-hidden="true">${h}</svg>`;
  }
  /* chiếu một điểm ra khung vẽ; tia từ mắt qua điểm (x, y) của khung vẽ chạm mảnh nào: { i, p: điểm chạm, n: hướng mặt } */
  const khungN = nhin => { const a = nhin.a * Math.PI / 180, b = nhin.b * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); return [ca, 0, -sa, -sb * sa, cb, -sb * ca, cb * sa, sb, cb * ca]; };
  const chieu = (v, nhin) => { const w = ap(khungN(nhin), v), s = TO * XA / (XA - w[2]); return [w[0] * s, (LECH[1] - w[1]) * s]; };
  function tro(tt, nhin, [x, y]) {
    const V = chuyen(khungN(nhin)), mat0 = ap(V, [0, LECH[1], XA]), d = ap(V, [x / TO, -y / TO, -XA]); let gan = null;
    M.forEach((m, i) => { const r = chuyen(tt[i]), o = ap(r, mat0), e = ap(r, d); for (const f of m.K) { const k = cham(e, f.n); if (k > -SS) continue; const t = cham(cong(f.c, o, -1), f.n) / k; if (gan && t >= gan.t) continue; const p = cong(o, e, t); if (m.K.every(g => cham(cong(p, g.c, -1), g.n) < 1e-4)) gan = { t, i, p: ap(tt[i], p), n: ap(tt[i], f.n) }; } });
    return gan;
  }
  return NHO[ma] = { ma, N, M, O, truc, mat, nuoc, tach, nguoc, xong, quay, oDang, quayO, hoanVi, slot, ve, chieu, tro, GOC, GOCS };
}
const X = { tao, maQuay, cham, cong, ap, chuan, nhanS, tb, co, HANG, LP }; if (typeof module !== 'undefined') module.exports = X; else window.KHOI = X;
})();
