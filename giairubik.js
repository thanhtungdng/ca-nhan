/* Đề xáo cho mọi khối, tìm lời giải cho 2×2 và khối tam giác từ màu đã tô (3×3 ở luatrubik.js). Không có giao diện, chạy được cả trong node. */
(() => {
const nut = typeof module !== 'undefined', KH = nut ? require('./khoirubik.js') : window.KHOI, L3 = nut ? require('./luatrubik.js') : window.LUATRB;
const ngau = n => Math.floor(Math.random() * n);
/* Tìm sâu dần trên mảng ô màu. bang: các bảng [khóa(f), Map khóa → số nước còn lại ít nhất] */
function timSau(f, HV, xongKhoa, bang, max) {
  const di = [], ten = Object.keys(HV), h = g => { let m = 0; for (const [k, B] of bang) { const x = B.get(k(g)); if (x === undefined) return 99; if (x > m) m = x; } return m; };
  const t = (g, con, truoc) => { if (h(g) > con) return false; if (!con) return xongKhoa(g); for (const m of ten) { if (m[0] === truoc) continue; di.push(m); if (t(HV[m].map(i => g[i]), con - 1, m[0])) return true; di.pop(); } return false; };
  for (let d = h(f); d <= max; d++) if (t(f, d, '')) return di; return null;
}
function loang(goc, HV, khoa) { const B = new Map([[khoa(goc), 0]]); let q = [goc]; for (let d = 1; q.length; d++) { const r = []; for (const f of q) for (const m in HV) { const g = HV[m].map(i => f[i]), k = khoa(g); if (!B.has(k)) { B.set(k, d); r.push(g); } } q = r; } return B; }
const demMau = (f, M, n) => { const d = {}; f.forEach(x => d[x] = (d[x] || 0) + 1); return M.some(m => d[m] !== n) ? { loi: 'dem', dem: d, n } : null; };

/* ---------- 2×2: không có tâm, nên lấy góc sau-dưới-trái làm chuẩn rồi chỉ quay U, R, F ---------- */
const G2 = [[3, 4, 9], [2, 8, 17], [0, 16, 21], [1, 20, 5], [13, 11, 6], [12, 19, 10], [14, 23, 18], [15, 7, 22]], T2 = ['URF', 'UFL', 'ULB', 'UBR', 'DFR', 'DLF', 'DBL', 'DRB'], DOI = { U: 'D', D: 'U', R: 'L', L: 'R', F: 'B', B: 'F' };
let B2 = null;
function bang2() {
  if (B2) return B2; const K = KH.tao('222'), HV = {}, goc = K.O.map(o => o.mau); for (const m of ['U', 'R', 'F']) for (const s of ['', '2', "'"]) HV[m + s] = K.hoanVi(m + s);
  const moi = A => g => { let s = ''; for (const a of G2) { const x = [...A].findIndex(j => { const t = T2[j]; return a.every(i => t.includes(g[i])) && a.length === 3; }); s += x < 0 ? '.' : x + '' + a.findIndex(i => g[i] === T2[A[x]][0]); } return s; };
  return B2 = { HV, goc, bang: [[0, 1, 2], [3, 4, 5]].map(A => { const k = moi(A); return [k, loang(goc, HV, k)]; }) };
}
function giai2(f) {
  const loi = demMau(f, [...'URFDLB'], 4); if (loi) return loi;
  for (let i = 0; i < 8; i++) { const s = G2[i].map(x => f[x]), t = s.join(''); if (!T2.some(u => (u + u).includes(t))) return { loi: 'manh', ten: 'goc', o: G2[i] }; for (let j = 0; j < i; j++) if (G2[j].map(x => f[x]).sort().join() === s.slice().sort().join()) return { loi: 'trung', ten: 'goc', o: G2[i].concat(G2[j]) }; }
  const [a, b, c] = G2[6].map(i => f[i]), D = { [a]: 'D', [b]: 'B', [c]: 'L', [DOI[a]]: 'U', [DOI[b]]: 'F', [DOI[c]]: 'R' }, g = f.map(x => D[x]); let s = 0; G2.forEach(a => { s += a.findIndex(i => 'UD'.includes(g[i])); }); if (s % 3) return { loi: 'xoaygoc' };
  const { HV, goc, bang } = bang2(), d = timSau(g, HV, x => x.every((v, i) => v === goc[i]), bang, 11); return d ? { giai: d } : { loi: 'xoaygoc' };
}
const xong2 = f => [0, 4, 8, 12, 16, 20].every(i => [1, 2, 3].every(j => f[i + j] === f[i]));

/* ---------- Tam giác: 4 đỉnh nhỏ tính riêng, còn lại tìm sâu dần ---------- */
let BT = null;
function bangT() {
  if (BT) return BT; const K = KH.tao('tam'), HV = {}, goc = K.O.map(o => o.mau); for (const m of 'URLB') for (const s of ['', "'"]) HV[m + s] = K.hoanVi(m + s);
  const canh = K.M.filter(m => m.loai === 'c').map(m => K.O.filter(o => o.m === m.id).map(o => o.i)), g3 = K.M.filter(m => m.loai === 'g').map(m => ({ id: m.id, g: m.g, o: K.O.filter(o => o.m === m.id).map(o => o.i) }));
  const dinh = {}; for (const v of 'URLB') { const A = g3.filter(m => KH.cham(m.g, KH.chuan(K.truc[v])) > .5).sort((a, b) => KH.cham(b.g, K.truc[v]) - KH.cham(a.g, K.truc[v])); dinh[v] = { nho: A[0].o, tam: A[1].o }; }
  const oC = canh.flat(), oT = Object.values(dinh).flatMap(x => x.tam), kC = g => oC.map(i => g[i]).join(''), kT = g => oT.map(i => g[i]).join(''); return BT = { K, HV, goc, canh, dinh, bang: [[kC, loang(goc, HV, kC)], [kT, loang(goc, HV, kT)]] };
}
const MAT3 = { U: 'D', R: 'L', L: 'R', B: 'F' };   // mặt đối diện mỗi đỉnh
function giaiT(f) {
  const loi = demMau(f, [...'FLRD'], 9); if (loi) return loi; const { K, HV, goc, canh, dinh, bang } = bangT(), D = {}, xoay = {};
  const thuTu = (A, g) => A.slice().sort((a, b) => 'FLRD'.indexOf(goc[a]) - 'FLRD'.indexOf(goc[b])).map(i => g[i]).join('');
  for (const v in dinh) { const { nho, tam } = dinh[v], c = tam.map(i => f[i]); if (new Set(c).size < 3) return { loi: 'manh', ten: 'tam', o: tam }; if (new Set(nho.map(i => f[i])).size < 3 || nho.some(i => !c.includes(f[i]))) return { loi: 'manh', ten: 'dinh', o: nho }; const th = [...'FLRD'].find(x => !c.includes(x)); if (Object.values(D).includes(MAT3[v]) || D[th]) return { loi: 'manh', ten: 'tam', o: tam }; D[th] = MAT3[v]; }
  const g = f.map(x => D[x]), dung = { };
  for (const v in dinh) for (const [t, A] of Object.entries(dinh[v])) { const k = [goc, ...["", "'"].map(s => K.quayO(goc, (t === 'nho' ? v.toLowerCase() : v) + s))].map(x => thuTu(A, x)).indexOf(thuTu(A, g)); if (k < 0) return { loi: 'manh', ten: t === 'nho' ? 'dinh' : 'tam', o: A }; if (t === 'nho') xoay[v] = k; }
  for (let i = 0; i < 6; i++) { const s = canh[i].map(x => g[x]).sort().join(''); if (s[0] === s[1]) return { loi: 'manh', ten: 'canh', o: canh[i] }; for (let j = 0; j < i; j++) if (canh[j].map(x => g[x]).sort().join('') === s) return { loi: 'trung', ten: 'canh', o: canh[i].concat(canh[j]) }; }
  const oN = new Set(Object.values(dinh).flatMap(x => x.nho)), d = bang[0][1].has(bang[0][0](g)) && timSau(g, HV, x => x.every((v, i) => oN.has(i) || v === goc[i]), bang, 12); if (!d) return { loi: 'latcanh' };
  /* đỉnh nhỏ quay theo lớp lớn, nên tính lại sau khi giải xong phần chính */
  const h = K.quayO(g, d), cuoi = []; for (const v in dinh) { const A = dinh[v].nho, k = [goc, K.quayO(goc, v.toLowerCase()), K.quayO(goc, v.toLowerCase() + "'")].map(x => thuTu(A, x)).indexOf(thuTu(A, h)); if (k) cuoi.push(v.toLowerCase() + (k === 1 ? "'" : '')); } return { giai: d.concat(cuoi) };
}
const xongT = f => { const { goc } = bangT(), m = {}; return f.every((x, i) => (m[goc[i]] = m[goc[i]] || x) === x); };

/* ---------- Đề xáo ---------- */
function xao(ma) {
  const day = (A, D, n) => { const r = []; let t = '', t2 = ''; while (r.length < n) { const m = A[ngau(A.length)], k = m.replace(/^\d?|w$/g, '').replace(/^3/, ''); if (k === t || k === t2 && DOI[k] === t) continue; r.push(m + D[ngau(D.length)]); t2 = t; t = k; } return r; }, L = [...'URFDLB'];
  if (ma === '333' || ma === 'lang') { for (;;) { const s = L3.giai(L3.ngauNhien(), 22, 250); if (s.length > 3) return L3.nguoc(s); } }
  if (ma === '222') return day([...'URF'], ['', '2', "'"], 11); if (ma === 'tam') return day([...'URLB'], ['', "'"], 10).concat([...'urlb'].flatMap(x => [[], [x], [x + "'"]][ngau(3)]));
  if (ma === 'mega') return day(['U', 'F', 'R', 'L', 'BL', 'BR', 'DL', 'DR', 'DBL', 'DBR', 'DB', 'D'], ['', "'", '2', "2'"], 50);
  return ma === '444' ? day(L.concat('Uw', 'Rw', 'Fw'), ['', '2', "'"], 40) : day(L.concat('Uw', 'Rw', 'Fw', 'Dw', 'Lw', 'Bw'), ['', '2', "'"], 60);
}
const X = { giai2, giaiT, xong2, xongT, xao, chuanBi: m => m === '222' ? bang2() : m === 'tam' ? bangT() : L3.chuanBi() }; if (nut) module.exports = X; else window.GIAIRB = X;
})();
