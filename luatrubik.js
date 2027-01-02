/* Khối rubik 3×3: cách quay, kiểm màu đã nhập, tìm lời giải ngắn (hai pha kiểu Kociemba). Không có giao diện, chạy được cả trong node.
   Khối là mảng 54 ô, xếp theo mặt U R F D L B, mỗi mặt 9 ô đọc trái sang phải, trên xuống dưới khi nhìn thẳng vào mặt đó. Giá trị ô là chữ của mặt có tâm cùng màu. */
(() => {
const MAT = 'URFDLB';
// mỗi mặt: hướng ra ngoài, hướng sang phải, hướng xuống dưới (x phải, y lên, z về phía người xem)
const HUONG = { U: [[0, 1, 0], [1, 0, 0], [0, 0, 1]], R: [[1, 0, 0], [0, 0, -1], [0, -1, 0]], F: [[0, 0, 1], [1, 0, 0], [0, -1, 0]], D: [[0, -1, 0], [1, 0, 0], [0, 0, -1]], L: [[-1, 0, 0], [0, 0, 1], [0, -1, 0]], B: [[0, 0, -1], [-1, 0, 0], [0, -1, 0]] };
const cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], co = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const O = []; for (const m of MAT) { const [n, r, d] = HUONG[m]; for (let i = 0; i < 9; i++) O.push({ m, n, p: n.map((x, k) => x + r[k] * (i % 3 - 1) + d[k] * (Math.floor(i / 3) - 1)) }); }
const khoa = (p, n) => p.join() + '|' + n.join(), VT = {}; O.forEach((o, i) => VT[khoa(o.p, o.n)] = i);
const quayV = (v, n) => { const s = cham(v, n), c = co(v, n); return v.map((_, k) => c[k] + n[k] * s + 0); };   // một phần tư vòng, thuận chiều kim đồng hồ khi nhìn vào mặt n
const DI = {};   // DI[nước][ô đích] = ô nguồn
for (const m of MAT) { const n = HUONG[m][0], q = O.map((_, i) => i); O.forEach((o, i) => { if (cham(o.p, n) === 1) q[VT[khoa(quayV(o.p, n), quayV(o.n, n))]] = i; }); const q2 = q.map(i => q[i]); DI[m] = q; DI[m + '2'] = q2; DI[m + "'"] = q2.map(i => q[i]); }
const XONG = [...MAT].flatMap(m => Array(9).fill(m));
const tach = s => Array.isArray(s) ? s : s.split(/\s+/).filter(Boolean);
const quay = (f, s) => tach(s).reduce((a, m) => DI[m].map(i => a[i]), f);
const nguoc = s => tach(s).slice().reverse().map(m => m[1] === '2' ? m : m[1] ? m[0] : m + "'");

/* ---------- Mảnh góc, mảnh cạnh ---------- */
const GOC = [[8, 9, 20], [6, 18, 38], [0, 36, 47], [2, 45, 11], [29, 26, 15], [27, 44, 24], [33, 53, 42], [35, 17, 51]];
const CANH = [[5, 10], [7, 19], [3, 37], [1, 46], [32, 16], [28, 25], [30, 43], [34, 52], [23, 12], [21, 41], [50, 39], [48, 14]];
const mGoc = GOC.map(a => a.map(i => XONG[i]).join('')), mCanh = CANH.map(a => a.map(i => XONG[i]).join(''));
const le = p => { let n = 0; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) n ^= 1; return n; };
/* Đọc khối ra các mảnh. Trả về { k } hoặc { loi, o: các ô đáng ngờ, mat: các mặt quanh mảnh đó } */
function doc(f) {
  const dem = {}; f.forEach(x => dem[x] = (dem[x] || 0) + 1); if (f.some(x => !MAT.includes(x))) return { loi: 'thieu' };
  for (const m of MAT) if (dem[m] !== 9) return { loi: 'dem', dem };
  const k = { cp: [], co: [], ep: [], eo: [] };
  for (const [ten, VTM, M, p, o] of [['canh', CANH, mCanh, 'ep', 'eo'], ['goc', GOC, mGoc, 'cp', 'co']]) for (let i = 0; i < VTM.length; i++) {
    const s = VTM[i].map(x => f[x]); let thay = -1, x = 0; for (; x < s.length; x++) { thay = M.indexOf(s.slice(x).concat(s.slice(0, x)).join('')); if (thay >= 0) break; }
    const mat = [...M[i]], oo = VTM[i]; if (thay < 0) return { loi: 'manh', ten, o: oo, mat }; const tr = k[p].indexOf(thay); if (tr >= 0) return { loi: 'trung', ten, o: oo.concat(VTM[tr]), mat, mat2: [...M[tr]] };
    k[p][i] = thay; k[o][i] = x;
  }
  if (k.co.reduce((a, b) => a + b) % 3) return { loi: 'xoaygoc' }; if (k.eo.reduce((a, b) => a + b) % 2) return { loi: 'latcanh' }; if (le(k.cp) !== le(k.ep)) return { loi: 'doicho' };
  return { k };
}
const nhan = (a, b) => ({ cp: b.cp.map(i => a.cp[i]), co: b.cp.map((i, j) => (a.co[i] + b.co[j]) % 3), ep: b.ep.map(i => a.ep[i]), eo: b.ep.map((i, j) => (a.eo[i] + b.eo[j]) % 2) });
const NUOC = [...MAT].flatMap(m => [m, m + '2', m + "'"]), KN = NUOC.map(m => doc(quay(XONG, m)).k);
function ngauNhien() {   // trộn đều mọi thế có thể gặp
  const tron = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const k = { cp: tron(8), ep: tron(12), co: [], eo: [] }; if (le(k.cp) !== le(k.ep)) [k.ep[0], k.ep[1]] = [k.ep[1], k.ep[0]];
  let s = 0; for (let i = 0; i < 7; i++) s += k.co[i] = Math.floor(Math.random() * 3); k.co[7] = (30 - s) % 3; s = 0; for (let i = 0; i < 11; i++) s += k.eo[i] = Math.floor(Math.random() * 2); k.eo[11] = s % 2; return raO(k);
}
function raO(k) { const f = XONG.slice(); GOC.forEach((a, i) => a.forEach((_, j) => f[a[(j + k.co[i]) % 3]] = mGoc[k.cp[i]][j])); CANH.forEach((a, i) => a.forEach((_, j) => f[a[(j + k.eo[i]) % 2]] = mCanh[k.ep[i]][j])); return f; }

/* ---------- Tìm lời giải. Pha 1 đưa về nhóm chỉ cần U, D, R2, L2, F2, B2; pha 2 giải nốt ---------- */
const GT = [1, 1, 2, 6, 24, 120, 720, 5040], P2 = [0, 1, 2, 9, 10, 11, 4, 7, 13, 16];   // các nước của pha 2 trong NUOC
const soHV = p => { let r = 0; for (let i = 0; i < p.length; i++) { let n = 0; for (let j = i + 1; j < p.length; j++) if (p[j] < p[i]) n++; r += n * GT[p.length - 1 - i]; } return r; };
const hvSo = (r, n) => { const a = Array.from({ length: n }, (_, i) => i), p = []; for (let i = n - 1; i >= 0; i--) { p.push(a.splice(Math.floor(r / GT[i]), 1)[0]); r %= GT[i]; } return p; };
const soTw = co => { let r = 0; for (let i = 0; i < 7; i++) r = r * 3 + co[i]; return r; }, soFl = eo => { let r = 0; for (let i = 0; i < 11; i++) r = r * 2 + eo[i]; return r; };
let B = null;
function dungBang() {   // khoảng nửa giây, chỉ làm một lần
  const LT = [], sl = new Int16Array(4096).fill(-1); for (let m = 0; m < 4096; m++) { let n = 0; for (let i = 0; i < 12; i++) n += m >> i & 1; if (n === 4) { sl[m] = LT.length; LT.push(m); } }
  const bang = (N, ms, f) => { const T = new Uint16Array(N * ms.length); for (let i = 0; i < N; i++) { const g = f(i); for (let j = 0; j < ms.length; j++) T[i * ms.length + j] = g(KN[ms[j]]); } return T; }, M18 = NUOC.map((_, i) => i);
  const tw = bang(2187, M18, r => { const c = Array(8); let s = 0; for (let i = 6; i >= 0; i--) { s += c[i] = r % 3; r = Math.floor(r / 3); } c[7] = (30 - s) % 3; return m => soTw(m.cp.map((i, j) => (c[i] + m.co[j]) % 3)); });
  const fl = bang(2048, M18, r => { const c = Array(12); let s = 0; for (let i = 10; i >= 0; i--) { s += c[i] = r & 1; r >>= 1; } c[11] = s % 2; return m => soFl(m.ep.map((i, j) => (c[i] + m.eo[j]) % 2)); });
  const sc = bang(495, M18, r => { const x = LT[r]; return m => { let y = 0; m.ep.forEach((i, j) => { if (x >> i & 1) y |= 1 << j; }); return sl[y]; }; });
  const cp = bang(40320, P2, r => { const p = hvSo(r, 8); return m => soHV(m.cp.map(i => p[i])); }), ep = bang(40320, P2, r => { const p = hvSo(r, 8); return m => soHV(m.ep.slice(0, 8).map(i => p[i])); });
  const sp = bang(24, P2, r => { const p = hvSo(r, 4); return m => soHV(m.ep.slice(8).map(i => p[i - 8])); });
  const xa = (T, N, S, K, n, s0) => { const A = new Int8Array(N * K).fill(-1); let q = [s0]; A[s0] = 0; for (let d = 1; q.length; d++) { const r = []; for (const x of q) { const a = Math.floor(x / K), b = x % K; for (let j = 0; j < n; j++) { const y = T[a * n + j] * K + S[b * n + j]; if (A[y] < 0) { A[y] = d; r.push(y); } } } q = r; } return A; };
  const s0 = sl[0b111100000000]; return { sl, s0, tw, fl, sc, cp, ep, sp, xT: xa(tw, 2187, sc, 495, 18, s0), xF: xa(fl, 2048, sc, 495, 18, s0), xC: xa(cp, 40320, sp, 24, 10, 0), xE: xa(ep, 40320, sp, 24, 10, 0) };
}
/* f: khối hợp lệ. Trả về danh sách nước. Dừng khi được ≤ dat nước (tìm thêm một chút xem có ngắn hơn), hoặc hết ms mà đã có lời giải */
function giai(f, dat = 20, ms = 1200) {
  const k0 = doc(f).k; if (!k0) return null; B = B || dungBang(); const { tw, fl, sc, cp, ep, sp, xT, xF, xC, xE } = B, t0 = Date.now(), ds = []; let tot = null, han = 31, het = false, dem = 0;
  const du = () => tot && Date.now() - t0 > (han <= dat ? 150 : ms);
  const bo = (a, b) => a === b || a === b + 3;   // không quay lại cùng mặt; hai mặt đối nhau chỉ quay theo một thứ tự
  const pha2 = (c, e, s, con, truoc) => { if (!c && !e && !s) return true; const h = Math.max(xC[c * 24 + s], xE[e * 24 + s]); if (h > con) return false;
    for (let j = 0; j < 10; j++) { const m = P2[j], mm = Math.floor(m / 3); if (bo(truoc, mm)) continue; ds.push(m); if (pha2(cp[c * 10 + j], ep[e * 10 + j], sp[s * 10 + j], con - 1, mm)) return true; ds.pop(); } return false; };
  const sang2 = truoc => { const k = ds.reduce((a, m) => nhan(a, KN[m]), k0), c = soHV(k.cp), e = soHV(k.ep.slice(0, 8)), s = soHV(k.ep.slice(8).map(x => x - 8)), n = ds.length;
    for (let d = Math.max(xC[c * 24 + s], xE[e * 24 + s]); d <= Math.min(10 + (tot ? 0 : 8), han - 1 - n); d++) if (pha2(c, e, s, d, truoc)) { tot = ds.slice(); han = tot.length; ds.length = n; break; } if (du()) het = true; };
  const pha1 = (t, l, s, con, truoc) => { if (het || (++dem & 1023) === 0 && du()) { het = true; return; } if (!con) { if (!t && !l && s === B.s0) sang2(truoc); return; }
    for (let m = 0; m < 18 && !het; m++) { const mm = Math.floor(m / 3); if (bo(truoc, mm)) continue; const a = tw[t * 18 + m], b = fl[l * 18 + m], c = sc[s * 18 + m]; if (Math.max(xT[a * 495 + c], xF[b * 495 + c]) >= con) continue; ds.push(m); pha1(a, b, c, con - 1, mm); ds.pop(); } };
  let la = 0; k0.ep.forEach((x, i) => { if (x > 7) la |= 1 << i; }); const t = soTw(k0.co), l = soFl(k0.eo), s = B.sl[la];
  for (let d = 0; d < han && !het; d++) { if (Math.max(xT[t * 495 + s], xF[l * 495 + s]) <= d) pha1(t, l, s, d, -9); if (du()) het = true; }
  return tot.map(m => NUOC[m]);
}
const X = { MAT, HUONG, O, GOC, CANH, XONG, quay, nguoc, tach, doc, ngauNhien, giai, chuanBi: () => { B = B || dungBang(); } };
if (typeof module !== 'undefined') module.exports = X; else window.LUATRB = X;
})();
