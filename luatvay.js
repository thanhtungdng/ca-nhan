/* Luật và máy chơi cờ vây cho mục Giải trí. Không đụng tới giao diện hay số liệu.
   Bàn n × n có viền: mảng (n + 2)², quân 1 Đen, -1 Trắng, 0 trống, 2 viền. Điểm o (0 .. n*n-1, trên trái trước) đổi qua lại bằng vao, ra.
   Tính điểm theo đất và quân trên bàn (luật Trung Quốc), Trắng được cộng KOMI. Cấm lặp lại mọi thế đã có trên bàn. */
(function (root) {
'use strict';
const KOMI = { 9: 6.5, 13: 7.5, 19: 7.5 }, rnd = Math.random;
const vao = (n, o) => (n + 2) * (1 + Math.floor(o / n)) + 1 + o % n, ra = (n, p) => (Math.floor(p / (n + 2)) - 1) * n + p % (n + 2) - 1;
const HN = {};   // theo cỡ bàn: bốn hướng, bốn góc, mọi điểm trong bàn, khoảng cách tới mép (1 là sát mép)
const hinh = n => HN[n] || (HN[n] = { w: n + 2, H: [1, -1, n + 2, -n - 2], G: [n + 3, n + 1, -n - 1, -n - 3], D: Array.from({ length: n * n }, (_, o) => vao(n, o)), mep: (() => { const a = new Uint8Array((n + 2) * (n + 2)); for (let o = 0; o < n * n; o++) { const r = Math.floor(o / n), c = o % n; a[vao(n, o)] = 1 + Math.min(r, c, n - 1 - r, n - 1 - c); } return a; })() });
function banMoi(n) { const b = new Int8Array((n + 2) * (n + 2)).fill(2); hinh(n).D.forEach(p => b[p] = 0); return { n, b, t: 1, ko: -1 }; }
const chep = s => ({ n: s.n, b: s.b.slice(), t: s.t, ko: s.ko });

/* Nhóm quân chứa p: trả số khí, dừng khi đủ max. Sau khi gọi: NG[0..nng-1] là các quân đã duyệt, khi1 là khí đầu tiên thấy */
const NG = new Int16Array(441), DAU = new Int32Array(441); let nng = 0, moc = 0, khi1 = -1;
function khi(s, p, max) {
  const b = s.b, H = hinh(s.n).H, mau = b[p]; let dem = 0; moc++; nng = 1; NG[0] = p; DAU[p] = moc; khi1 = -1;
  for (let i = 0; i < nng; i++) for (let k = 0; k < 4; k++) { const q = NG[i] + H[k]; if (DAU[q] === moc) continue; const v = b[q]; if (v === 0) { DAU[q] = moc; if (!dem) khi1 = q; if (++dem >= max) return dem; } else if (v === mau) { DAU[q] = moc; NG[nng++] = q; } }
  return dem;
}
/* Đặt quân ở p. Trả số quân ăn được, hoặc -1 nếu không được đi (có quân, tự hết khí, đang ko). Nước sai thì bàn giữ nguyên */
function dat(s, p) {
  const b = s.b, t = s.t, H = hinh(s.n).H; if (b[p] !== 0 || p === s.ko) return -1;
  let an = 0, cuoi = -1, thoang = false; b[p] = t;
  for (let k = 0; k < 4; k++) { const q = p + H[k]; if (b[q] === 0) thoang = true; else if (b[q] === -t && !khi(s, q, 1)) { an += nng; cuoi = NG[0]; for (let i = 0; i < nng; i++) b[NG[i]] = 0; } }
  if (!an && !thoang && !khi(s, p, 1)) { b[p] = 0; return -1; }
  s.ko = an === 1 && khi(s, p, 2) === 1 && nng === 1 ? cuoi : -1; s.t = -t; return an;
}
const bo = s => { s.ko = -1; s.t = -s.t; };
/* Mắt của bên t: bốn phía là quân mình, các góc chéo không bị lấn quá mức */
function mat(s, p, t) { const b = s.b, h = hinh(s.n); for (let k = 0; k < 4; k++) { const v = b[p + h.H[k]]; if (v !== t && v !== 2) return false; } let la = 0, vien = 0; for (let k = 0; k < 4; k++) { const v = b[p + h.G[k]]; if (v === -t) la++; else if (v === 2) vien = 1; } return la + vien < 2; }

/* Thế cờ dựng lại từ danh sách nước (-1 là bỏ lượt): bàn, số quân mỗi bên bị ăn, khóa các thế đã qua */
const khoa = s => String.fromCharCode.apply(null, Array.from(s.b, x => x + 66));
function the(n, nuoc) {
  const s = banMoi(n), an = { '1': 0, '-1': 0 }, ks = new Set([khoa(s)]);
  nuoc.forEach(o => { if (o < 0) bo(s); else { const t = s.t, a = dat(s, vao(n, o)); if (a < 0) throw Error('nước sai'); an[t] += a; ks.add(khoa(s)); } });
  return { s, an, ks, het: nuoc.length > 1 && nuoc[nuoc.length - 1] < 0 && nuoc[nuoc.length - 2] < 0 };
}
function duoc(T, o) {   // '' là đi được, còn lại là lý do
  const s = chep(T.s), p = vao(s.n, o); if (s.b[p]) return 'co'; if (p === s.ko) return 'ko'; if (dat(s, p) < 0) return 'tu'; return T.ks.has(khoa(s)) ? 'ko' : '';
}
/* Đếm điểm. chet: các điểm có quân chết, coi như nhấc ra. dat1: điểm trống thuộc về ai, 0 là chung */
function diem(s, chet) {
  const n = s.n, b = s.b.slice(), h = hinh(n), xem = new Uint8Array(b.length), dat1 = Array(n * n).fill(0), d = { '1': 0, '-1': 0 }; (chet || []).forEach(o => b[vao(n, o)] = 0);
  h.D.forEach(p => {
    if (b[p]) { d[b[p]]++; return; } if (xem[p]) return; const L = [p]; let den = false, tr = false; xem[p] = 1;
    for (let i = 0; i < L.length; i++) for (const k of h.H) { const q = L[i] + k, v = b[q]; if (v === 1) den = true; else if (v === -1) tr = true; else if (v === 0 && !xem[q]) { xem[q] = 1; L.push(q); } }
    const ai = den === tr ? 0 : den ? 1 : -1; if (ai) { d[ai] += L.length; L.forEach(q => dat1[ra(n, q)] = ai); }
  });
  return { den: d[1], trang: d[-1] + KOMI[n], hon: d[1] - d[-1] - KOMI[n], dat: dat1 };
}
const nhom = (s, o) => { khi(s, vao(s.n, o), 999); return Array.from(NG.subarray(0, nng), p => ra(s.n, p)); };

/* ---------- Máy chơi: thử nhiều ván ngẫu nhiên có chọn lọc rồi chọn nước thắng nhiều nhất (MCTS, có thống kê RAVE) ---------- */
const TR = new Int16Array(361);
function choiNgau(s, truoc, ghi) {   // đi tới hết ván trên s. ghi[p]: bên đi vào p trước. Trả Đen thắng hay không
  const n = s.n, b = s.b, h = hinh(n), H = h.H, max = n * n * 2.2; let bl = 0, k, q; let m = 0; for (k = 0; k < h.D.length; k++) if (!b[h.D[k]]) TR[m++] = h.D[k];
  for (let lan = 0; lan < max && bl < 2; lan++) {
    const t = s.t; let p = -1;
    if (truoc > 0 && rnd() < .9) {   // quanh nước vừa đi: ăn nhóm còn một khí, hoặc cứu nhóm mình vừa bị dọa
      for (k = 0; k < 4 && p < 0; k++) { q = truoc + H[k]; if (b[q] === t && khi(s, q, 2) === 1) { const thoat = khi1; for (let i = 0; i < nng && p < 0; i++) for (let j = 0; j < 4; j++) { const e = NG[i] + H[j]; if (b[e] === -t) { const sNG = NG.slice(0, nng), c = nng; if (khi(s, e, 2) === 1 && khi1 !== s.ko) p = khi1; NG.set(sNG); nng = c; if (p >= 0) break; } } if (p < 0) { b[thoat] = t; if (khi(s, thoat, 2) > 1) p = thoat; b[thoat] = 0; } } }
      if (p < 0 && b[truoc] === -t && khi(s, truoc, 2) === 1) p = khi1;
      if (p >= 0) { const a = dat(s, p); if (a < 0) p = -1; else if (a > 0) { m = 0; for (k = 0; k < h.D.length; k++) if (!b[h.D[k]]) TR[m++] = h.D[k]; } }
    }
    if (p < 0) {
      let c = m; while (c > 0) { const i = Math.floor(rnd() * c), x = TR[i]; if (b[x]) { TR[i] = TR[--c]; TR[c] = TR[--m]; continue; } if (!mat(s, x, t)) { const a = dat(s, x); if (a >= 0) { p = x; if (a > 0) { m = 0; for (k = 0; k < h.D.length; k++) if (!b[h.D[k]]) TR[m++] = h.D[k]; } break; } } c--; TR[i] = TR[c]; TR[c] = x; }
    }
    if (p < 0) { bo(s); bl++; truoc = -1; } else { bl = 0; truoc = p; if (ghi && !ghi[p]) ghi[p] = t; }
  }
  let d = -KOMI[n]; for (k = 0; k < h.D.length; k++) { const p = h.D[k]; let v = b[p]; if (!v) { let a = 0, c = 0; for (let j = 0; j < 4; j++) { const x = b[p + H[j]]; if (x === 1) a = 1; else if (x === -1) c = 1; } v = a === c ? 0 : a ? 1 : -1; } d += v; if (chu) chu[p] += v; }
  return d > 0;
}
let chu = null;   // cộng dồn: mỗi điểm thuộc về ai ở cuối các ván thử
function conCua(s, truoc, ks) {   // các nước đáng xét, kèm điểm ưu tiên ban đầu
  const h = hinh(s.n), L = [], t = s.t, it = h.D.filter(p => s.b[p]).length, w = h.w;
  for (const p of h.D) {
    if (s.b[p] || p === s.ko || mat(s, p, t)) continue; const x = chep(s), a = dat(x, p); if (a < 0 || ks && ks.has(khoa(x))) continue;
    let u = .5, ke = false; for (const k of h.H) if (s.b[p + k] === 1 || s.b[p + k] === -1) ke = true; for (const k of h.G) if (s.b[p + k] === 1 || s.b[p + k] === -1) ke = true;
    if (a) u += Math.min(.35, .18 + a * .05); const kh = khi(x, p, 3); if (kh === 1 && a < 2) u -= .3;
    for (const k of h.H) { const q = p + k; if (s.b[q] === t && khi(s, q, 2) === 1 && kh > 1) u += .2; else if (s.b[q] === -t && !a && khi(x, q, 2) === 1) u += .08; }
    if (!ke) { if (h.mep[p] === 1) u -= .25; else if (h.mep[p] === 2) u -= .1; else if (it < s.n * 1.3) u += .06; }
    if (truoc > 0) { const d = Math.abs(p % w - truoc % w) + Math.abs(Math.floor(p / w) - Math.floor(truoc / w)); if (d < 4) u += .03 * (4 - d); }
    L.push({ p, u: Math.max(.05, Math.min(.95, u)), v: 0, w: 0, rv: 0, rw: 0, con: null });
  }
  return L;
}
/* Mỗi lượt thử: xuống cây, thêm lá, chơi ngẫu nhiên, ghi lại. w luôn nhìn từ bên đi nước đó */
function motLan(goc, s0) {
  const s = chep(s0), D = [], ghi = new Int8Array(s.b.length); let nut = goc, truoc = goc.p, bl = 0;
  while (nut.con && nut.con.length) {
    let hay = null, tot = -1; const ln = Math.sqrt(nut.v + 1);
    for (const c of nut.con) { const rv = c.rv + 12, r = (c.rw + c.u * 12) / rv, be = rv / (rv + c.v + 4 * .25 * rv * c.v / 25 + .0001), q = (c.v ? c.w / c.v * (1 - be) : 0) + r * (c.v ? be : 1) + .25 * c.u * ln / (1 + c.v); if (q > tot) { tot = q; hay = c; } }
    const t = s.t; if (dat(s, hay.p) < 0) { nut.con = nut.con.filter(c => c !== hay); continue; } D.push([nut, hay, t]); ghi[hay.p] = ghi[hay.p] || t; truoc = hay.p; nut = hay; if (++bl > 60) break;
  }
  if (!nut.con && (nut.v >= 4 || nut === goc)) nut.con = conCua(s, truoc, nut === goc ? goc.ks : null);
  const den = choiNgau(s, truoc, ghi);
  goc.v++; for (const [cha, c, t] of D) { c.v++; if (den === (t > 0)) c.w++; for (const a of cha.con) if (ghi[a.p] === t) { a.rv++; if (den === (t > 0)) a.rw++; } }
}
/* Chạy từng khúc ngắn để màn hình không đứng. xong(kết quả) được gọi khi hết lượt; trả hàm để hủy */
function chay(lam, lan, ms, xong) {
  let i = 0, huy = false; const het = Date.now() + ms;
  (function khuc() { if (huy) return; const nghi = performance.now() + 22; while (i < lan && performance.now() < nghi) { lam(); i++; } if (i >= lan || Date.now() > het) xong(i); else setTimeout(khuc, 0); })();
  return () => { huy = true; };
}
const MUC = [[60, 800], [250, 1500], [1500, 3000], [12000, 5000]];   // mỗi mức: số ván thử tối đa, mili giây tối đa
/* Chọn nước cho bên tới lượt. Trả điểm o hoặc -1 (bỏ lượt) qua xong */
function may(n, nuoc, muc, xong, ms) {
  const T = the(n, nuoc), s = T.s, cu = nuoc[nuoc.length - 1], goc = { p: cu >= 0 ? vao(n, cu) : -1, v: 0, con: null, ks: T.ks }, own = new Float64Array(s.b.length), M = MUC[muc], t = s.t;
  goc.con = conCua(s, goc.p, T.ks); if (!goc.con.length) { const h = setTimeout(() => xong(-1), 0); return () => clearTimeout(h); }
  return chay(() => { chu = own; try { motLan(goc, s); } finally { chu = null; } }, M[0], ms || M[1], lan => {
    const yen = p => Math.abs(own[p]) / lan > .8, D = hinh(n).D, con = goc.con;
    /* Mọi điểm đã rõ thuộc về ai, và mỗi nước còn lại chỉ lấp đất của một bên: bỏ lượt */
    let hon = -KOMI[n]; D.forEach(p => hon += own[p] > 0 ? 1 : -1);
    const ro = nuoc.length > n * 2 && D.every(yen), nhan = nuoc.length > n * 2 && cu === -1 && hon * t > 0 && D.filter(p => !yen(p)).length < n / 2;
    if (ro || nhan) return xong(-1);
    /* Không lấp đất đã chắc là của mình hay của bên kia, khi vẫn còn nước khác */
    const mo = nuoc.length > n * 2 ? con.filter(c => !yen(c.p)) : con, L = (mo.length ? mo : con).slice().sort((a, b) => b.v - a.v);
    let c = L[0]; if (muc < 2 && L.length > 1) { const K = L.slice(0, muc ? 3 : 8).filter(x => x.u >= .3); if (K.length && rnd() < (muc ? .35 : .6)) c = K[Math.floor(rnd() * K.length)]; }
    xong(ra(n, c.p));
  });
}
/* Đoán quân chết khi hết ván: nhóm nào cuối các ván thử hầu như thuộc về bên kia */
function doanChet(n, nuoc, xong) {
  const s0 = the(n, nuoc).s, own = new Float64Array(s0.b.length);
  const G = [1, -1].map(t => { const s = chep(s0); s.t = t; return [{ p: -1, v: 0, con: null, ks: null }, s]; }); let i = 0;   // thử cả hai bên đi trước cho công bằng
  return chay(() => { const g = G[i++ % 2]; chu = own; try { motLan(g[0], g[1]); } finally { chu = null; } }, 1000, 2000, lan => {
    const xem = {}, chet = []; for (let o = 0; o < n * n; o++) { const v = s0.b[vao(n, o)]; if (!v || xem[o]) continue; const N = nhom(s0, o); N.forEach(x => xem[x] = 1); if (N.reduce((a, x) => a + own[vao(n, x)], 0) * v / N.length / lan < -.4) chet.push(...N); }
    xong(chet);
  });
}
root.LUATVAY = { KOMI, the, duoc, diem, nhom, may, doanChet, vao, ra, banMoi, dat };
})(typeof window !== 'undefined' ? window : globalThis);
