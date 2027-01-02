/* Phần Rubik trong mục Giải trí. Nội dung ở bairubik.js, hình khối ở khoirubik.js, tìm lời giải ở luatrubik.js (3×3) và giairubik.js (2×2, tam giác, đề xáo).
   Màn hình: S.ich = 'rubik', S.st là đường đi: '' chọn khối, 'k.<khối>' các bước, 'b.<khối>.<số>' một bước, 'ct' / 'ct.<bảng>' / 'c.<bảng>.<mã>' công thức, 'gi.<khối>' tô màu, 'giai.<khối>' lời giải, 'choi.<khối>' chơi khối ảo (choirubik.js), 'gio', 'hong', 'nhanh', 'hoi', 'kl'.
   Chỗ đang học, màu đã tô, công thức đã thuộc, thời gian đã bấm chỉ lưu trên máy này (tk_co_rubik, tk_co_rubik_gio). Nút đi qua data-rb="lệnh:giá trị" */
(() => {
const KH = window.KHOI, L3 = window.LUATRB, GR = window.GIAIRB, B = window.BAIRB, { KHOIS, BANG } = B;
const MA = ['333', '222', '444', '555', 'tam', 'mega', 'lang'], TEN = { U: 'vàng', D: 'trắng', F: 'xanh lá', B: 'xanh dương', R: 'cam', L: 'đỏ' }, TENT = { F: 'xanh lá', L: 'đỏ', R: 'xanh dương', D: 'vàng' }, tenMau = ma => ma === 'tam' ? TENT : TEN;
const MATT = { U: 'Mặt trên', D: 'Mặt dưới', F: 'Mặt trước', B: 'Mặt sau', R: 'Mặt phải', L: 'Mặt trái', BR: 'Mặt sau bên phải', BL: 'Mặt sau bên trái', DR: 'Mặt dưới bên phải', DL: 'Mặt dưới bên trái', DBR: 'Mặt dưới, phía sau bên phải', DBL: 'Mặt dưới, phía sau bên trái', DB: 'Mặt dưới, phía sau' }, DINH = { U: 'đỉnh trên', L: 'đỉnh trái', R: 'đỉnh phải', B: 'đỉnh sau' };
const docL = () => LS.js('co_rubik', null) || {}, ghiL = o => LS.set('co_rubik', JSON.stringify({ ...docL(), ...o }));
const mauCua = ma => { const Q = KHOIS[ma]; return x => x === 'x' ? Q.xa || '#858a9b' : x === '.' ? '#3b3f4f' : Q.mau[x]; };
/* đọc một nước thành lời */
function keNuoc(ma, t) {
  const nguoc = t.endsWith("'"), hai = /2'?$/.test(t) && !/^2$/.test(t), c = t.replace(/2?'?$/, ''), chieu = nguoc ? 'ngược chiều kim đồng hồ' : 'thuận chiều kim đồng hồ';
  if (ma === 'tam') return `${c === c.toUpperCase() ? 'Hai lớp quanh' : 'Chỉ'} ${DINH[c.toUpperCase()]}, ${chieu}`; if (ma === 'mega') return c === 'y' ? 'Xoay cả khối' : `${MATT[c]}, ${hai ? 'hai nấc, ' : ''}${chieu}`;
  const g = hai ? 'nửa vòng' : chieu, x = /^(\d?)([URFDLB])(w?)$/.exec(c); if (x) { const k = x[3] ? +(x[1] || 2) : 0, m = MATT[x[2]].toLowerCase(); return (k ? `${k === 3 ? 'Ba' : 'Hai'} lớp từ ${m}` : x[1] ? `Chỉ lớp thứ hai từ ${m}` : MATT[x[2]]) + ', ' + g; }
  return { M: 'Lớp giữa đứng, ' + (hai ? g : nguoc ? 'quay lên' : 'quay xuống'), E: 'Lớp giữa nằm, ' + (hai ? g : nguoc ? 'sang trái' : 'sang phải'), S: 'Lớp giữa song song mặt trước, ' + g, x: 'Xoay cả khối ' + (hai ? g : nguoc ? 'về phía mình' : 'ra phía sau'), y: 'Xoay cả khối ngang, ' + (hai ? g : nguoc ? 'sang phải' : 'sang trái'), z: 'Xoay cả khối như mặt trước, ' + g }[c];
}
/* ---------- Hình ---------- */
const hinh = (ma, d, a = '', nhin) => { const K = KH.tao(ma), c = mauCua(ma); return K.ve(a ? K.quay(K.xong(), a) : K.xong(), i => c(d[i]), nhin); }, goc = ma => KH.tao(ma).O.map(o => o.mau);
const hinhDau = (ma, d, a) => hinh(ma, B.hinhDich(ma, d), KH.tao(ma).nguoc(a));
function hinhTren(d, a) {   // nhìn từ trên: 9 ô và vạch màu bốn bên
  const K = KH.tao('333'), D = B.hinhDich('333', d), f = K.oDang(K.quay(K.xong(), K.nguoc(a))).map(i => D[i]), c = mauCua('333'); let h = '<rect x="13" y="13" width="74" height="74" rx="6" class="d"/>';
  for (let i = 0; i < 9; i++) h += `<rect x="${16 + i % 3 * 23}" y="${16 + Math.floor(i / 3) * 23}" width="22" height="22" rx="3" fill="${c(f[i])}"/>`;
  [[47, 46, 45], [11, 10, 9], [18, 19, 20], [36, 37, 38]].forEach((A, m) => A.forEach((o, i) => { if (f[o] === 'x') return; const t = 17 + i * 23; h += `<rect ${m % 2 ? `x="${m === 1 ? 90 : 3}" y="${t}" width="7" height="20"` : `x="${t}" y="${m ? 90 : 3}" width="20" height="7"`} rx="2.500" class="v" fill="${c(f[o])}"/>`; }));
  return `<svg viewBox="0 0 100 100" class="rb-tr" aria-hidden="true">${h}</svg>`;
}

/* ---------- Trình chạy công thức: P.tt là khối hiện tại, P.i là số nước đã đi ---------- */
const M = { man: null, th: 0, tab: 'buoc', kh: '', mat: 'F', mau: 'F', loi: null, tim: false, xao: null, loc: 0 }; let P = null;
const nhanh = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function nap(id, ma, d, a, dau) { if (P && P.id === id) return; dung(); const K = KH.tao(ma); P = { id, ma, K, d, A: K.tach(a), goc: dau || K.xong(), i: 0, nhin: { ...K.GOC }, chay: 0, hh: null }; P.tt = P.goc; }
function dung() { if (P) { P.chay = 0; clearTimeout(P.cho); if (P.hh) { cancelAnimationFrame(P.hh.r); P.tt = P.hh.tt; P.i = P.hh.i; P.hh = null; } } }
const veP = x => { const c = mauCua(P.ma); return P.K.ve(P.tt, i => c(P.d[i]), P.nhin, x); }, veKhoi = (x = null) => { const e = $('rbk'); if (e) e.innerHTML = veP(x); };
function veNut() {
  const q = P, k = q && (q.hh ? Math.max(q.hh.i, q.i) : q.i), e = $('rbt'); if (!q || !e) return; const m = k ? q.A[k - 1] : '';
  e.innerHTML = m ? `<b>${m}</b><span>${keNuoc(q.ma, m)}</span>` : `<span>${q.A.length} nước. Bấm Tới để xem từng nước.</span>`;
  document.querySelectorAll('#rbc [data-rb]').forEach((b, i) => { b.className = i === k - 1 ? 'on' : i < k ? 'qua' : ''; if (i === k - 1) { b.setAttribute('aria-current', 'step'); const h = b.parentNode; h.scrollTop = b.offsetTop - h.clientHeight / 2 + 22; } else b.removeAttribute('aria-current'); });
  const het = k === q.A.length, N = s => document.querySelector(`[data-rb="${s}"]`); N('dau').disabled = N('lui').disabled = !k; N('toi').disabled = het; N('chay').textContent = q.chay ? 'Dừng' : het ? 'Xem lại' : 'Tự chạy';
  const d = $('rbd'); if (d) { d.textContent = `${k}/${q.A.length}`; $('rbx').hidden = !het; const l = docL(), g = l.giai && l.giai[q.ma]; if (g && g.i !== q.i) { g.i = q.i; ghiL({ giai: l.giai }); } }
}
function di(chieu, xong) {   // một nước có hình chuyển động; chieu -1 là lùi lại
  const q = P; if (q.hh) { cancelAnimationFrame(q.hh.r); q.tt = q.hh.tt; q.i = q.hh.i; q.hh = null; } const i = q.i + chieu; if (i < 0 || i > q.A.length) { veKhoi(); return veNut(); }
  const t = chieu > 0 ? q.A[q.i] : q.K.nguoc(q.A[i])[0], toi = { tt: q.K.quay(q.tt, t), i }, ms = nhanh() ? 0 : Math.abs(q.K.nuoc(t).g) > 130 ? 620 : 430, t0 = performance.now(); q.hh = toi; veNut();
  const buoc = n => { if (P !== q || q.hh !== toi) return; if (!$('rbk')) return dung(); const p = ms ? Math.min(1, Math.max(0, (n - t0) / ms)) : 1; if (p < 1) { veKhoi({ t, p: p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p) }); toi.r = requestAnimationFrame(buoc); } else { q.tt = toi.tt; q.i = i; q.hh = null; veKhoi(); veNut(); if (xong) xong(); } };
  toi.r = requestAnimationFrame(buoc);
}
function tuChay() { const q = P; if (!q.chay) return; if (q.i >= q.A.length) { q.chay = 0; return veNut(); } di(1, () => { if (q.chay) q.cho = setTimeout(() => P === q && $('rbk') ? tuChay() : dung(), nhanh() ? 900 : 260); }); }
const nutR = (l, chu, c = '', them = '') => `<button class="btn ${c}" data-rb="${l}"${them}>${chu}</button>`, hangR = (l, t, s, h = '') => `<button class="row nutd" data-rb="${l}">${h}<span class="op"><span class="t">${t}</span>${s ? `<span class="s">${s}</span>` : ''}</span>${ic('right')}</button>`;
const khungChay = () => { queueMicrotask(veNut); return `<div class="rb-v"><div class="rb-k" id="rbk" role="img" aria-label="Khối rubik, kéo ngang để xoay góc nhìn">${veP()}</div><div class="rb-p"><p class="rb-t" id="rbt" role="status"></p><div class="gt-n">${nutR('dau', 'Về đầu')}${nutR('lui', 'Lùi')}${nutR('chay', 'Tự chạy')}${nutR('toi', 'Tới', 'main')}</div><div class="rb-c" id="rbc" role="group" aria-label="Công thức">${P.A.map((m, i) => `<button data-rb="nhay:${i + 1}" aria-label="Nước ${i + 1}: ${keNuoc(P.ma, m)}">${m}</button>`).join('')}</div>${nutR('khuat', P.nhin.b > 0 ? 'Xem mặt khuất' : 'Về góc nhìn thường', 'rb-nho')}</div></div>`; };
const dauTrang = (t, s, tr, sa, l) => `<div class="gt-bt"><button class="ib" data-rb="${l}:${tr || ''}" aria-label="Trước"${tr ? '' : ' disabled'}>${ic('left')}</button><span><b>${t}</b><span class="s">${s}</span></span><button class="ib" data-rb="${l}:${sa || ''}" aria-label="Sau"${sa ? '' : ' disabled'}>${ic('right')}</button></div>`;
const y = (s, c = '') => `<p class="rb-y ${c}">${s}</p>`, ds = A => `<ul class="gt-l rb-l">${A.map(x => `<li>${x}</li>`).join('')}</ul>`, chonM = (l, A, v, ten) => `<div class="chips gt-chip" role="group" aria-label="${ten}">${A.map(([k, t]) => `<button data-rb="${l}:${k}" class="${k === v ? 'on' : ''}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;

/* ---------- Chọn khối, các bước ---------- */
const tenBuoc = h => `${KHOIS[h.ma].ten}, bước ${h.n}`;
function trangDau() {
  const h = docL().hoc; return (h && KHOIS[h.ma] && KHOIS[h.ma].b[h.n - 1] ? `<section class="dam"><span class="dn">Đang học dở</span><p><b>${tenBuoc(h)}</b><br>${KHOIS[h.ma].b[h.n - 1].t}</p>${nutR(`di:b.${h.ma}.${h.n}`, 'Học tiếp', 'full')}</section>` : '') +
    `<div class="card">${hangR('di:choi.' + CH.gan().ma, 'Chơi trên máy', CH.gan().dang ? 'Đang chơi dở khối ' + KHOIS[CH.gan().ma].ten : 'Vuốt để xoay khối ảo, không cần khối thật. Có cả 7 loại')}</div><h2>Bạn đang cầm khối nào?</h2><div class="gt-ds rb-ds7">${MA.map(m => `<button data-rb="di:k.${m}"><span class="gt-hinh rb-nen">${hinh(m, goc(m), KHOIS[m].xao)}</span><b>${KHOIS[m].ten}</b><span class="s">${[KHOIS[m].ten2, KHOIS[m].s].filter(Boolean).join(', ')}</span></button>`).join('')}</div>` +
    `<h2>Tìm nhanh</h2><div class="card">${[['gi.333', 'Tìm lời giải', 'Tô màu khối thật, app chỉ từng nước. Có cho 3×3, 2×2, tam giác'], ['ct', 'Công thức', 'F2L, OLL, PLL, 2×2 nhanh, lỗi của 4×4 và 5×5'], ['gio', 'Bấm giờ', 'Đề xáo cho cả 7 khối, lưu thời gian'], ['hong', 'Khối hỏng', 'Làm đúng hết mà không ra, ba dấu hiệu'], ['nhanh', 'Xoay nhanh', 'Dùng ngón tay, lịch tập theo mức thời gian'], ['hoi', 'Hỏi đáp', B.HOI.reduce((a, x) => a + x[1].length, 0) + ' câu người mới hay hỏi'], ['kl', 'Kỷ lục thế giới', 'Tính tới ' + B.KYLUC.ngay]].map(([l, t, s]) => hangR('di:' + l, t, s)).join('')}</div><p class="hint">Chưa giải lần nào thì bắt đầu với 3×3. Các khối khác dùng lại phần lớn công thức của nó.</p>`;
}
function trangKhoi(ma) {
  const Q = KHOIS[ma], seg = `<div class="seg" role="group" aria-label="Phần">${[['buoc', 'Các bước'], ['kh', 'Ký hiệu']].map(([k, t]) => `<button data-rb="tab:${k}" class="${M.tab === k ? 'on' : ''}" aria-pressed="${M.tab === k}">${t}</button>`).join('')}</div>`, ten = `<h2 class="rb-h2">${Q.ten}</h2>`;
  if (M.tab === 'kh') { const A = Q.ky, k = M.kh && A.includes(M.kh.replace(/'$/, '')) || M.kh && A.includes(M.kh.replace(/2$/, '')) ? M.kh : A[0], ds = ma === 'tam' || ma === 'mega' ? ['', "'"] : ['', "'", '2']; nap(`k.${ma}.${k}`, ma, goc(ma), k); return ten + seg + y(Q.kyd) + `<div class="rb-kv">${khungChay()}</div><div class="card rb-kh">${A.map(m => `<div class="row"><span class="op"><span class="t">${m}</span><span class="s">${keNuoc(ma, m).replace(/, (thuận|quay|sang|ra).*/, '')}</span></span>${ds.map(d => `<button data-rb="kh:${m + d}" class="${k === m + d ? 'on' : ''}" aria-pressed="${k === m + d}" aria-label="${keNuoc(ma, m + d)}">${m + d}</button>`).join('')}</div>`).join('')}</div>`; }
  return ten + seg + y(Q.cam + (ma === 'lang' ? '' : ' Ô xám là ô chưa cần để ý ở bước đó.')) + `<div class="card">${Q.b.map((x, i) => hangR(`di:b.${ma}.${i + 1}`, `${i + 1}. ${x.t}`, x.s, `<span class="rb-h">${hinh(ma, B.hinhDich(ma, x.d))}</span>`)).join('')}</div>${nutR('di:choi.' + ma, 'Chơi khối này trên máy', 'main full')}<div class="hai rb-hk">${Q.giai ? nutR('di:gi.' + ma, 'Tìm lời giải') : ''}${nutR('bamgio:' + ma, 'Xáo và bấm giờ')}</div><p class="hint">Chưa quen chữ R, U, F thì xem Ký hiệu trước. ${ma === 'mega' ? 'Màu mỗi hãng mỗi khác, chỉ cần để ý mặt bắt đầu (ở đây là trắng) và mặt đối diện (ở đây là xám).' : ma === 'tam' ? 'Hình dùng bốn màu thông dụng: xanh lá, đỏ, xanh dương, vàng.' : ma === 'lang' ? 'Hình lấy loại có hai mặt lục giác. Khối của bạn có thể khác màu hoặc khác hướng cắt.' : 'Hình dùng bộ màu thông dụng: vàng đối trắng, xanh lá đối xanh dương, cam đối đỏ.'}</p>`;
}
function trangBuoc(ma, n) {
  const Q = KHOIS[ma], x = Q.b[n - 1], A = x.c || [], c = A[M.th] || A[0]; let h = dauTrang(x.t, `${Q.ten}, bước ${n}/${Q.b.length}`, n > 1 && `b.${ma}.${n - 1}`, n < Q.b.length && `b.${ma}.${n + 1}`, 'di') + y(x.y);
  if (c) { const d = B.hinhDich(ma, c[3] || x.d), K = KH.tao(ma); nap(`b.${ma}.${n}.${M.th}`, ma, d, c[1], K.quay(K.xong(), K.nguoc(c[1]))); h += chonM('th', A.map((z, i) => [i, z[0]]), A[M.th] ? M.th : 0, 'Trường hợp') + y(c[2]) + khungChay(); }
  else h += `<div class="rb-k rb-tinh">${hinh(ma, B.hinhDich(ma, x.d))}</div>`; if (x.di) h += nutR('di:k.' + x.di, `Mở các bước ${KHOIS[x.di].ten}`, 'full');
  return h + (x.m ? `<h2>Lưu ý</h2><section class="card pad">${ds(x.m)}</section>` : '') + (n < Q.b.length ? nutR(`di:b.${ma}.${n + 1}`, `Sang bước ${n + 1}`, 'main full') : nutR('xonghoc:' + ma, 'Học xong', 'main full'));
}

/* ---------- Bảng công thức ---------- */
const tatCa = b => BANG[b].nhom.flatMap(x => x[1]), hinhCt = (X, c) => X.kieu === 'tren' ? hinhTren(c[3] || X.d, c[2]) : hinhDau(c[4] || X.khoi, c[3] || X.d, c[2]), thuoc = () => docL().thuoc || [];
function trangCt() { const t = thuoc(); return y('Mỗi công thức có hình nhận biết và khối quay mẫu. Đánh dấu Đã thuộc để biết còn bao nhiêu.') + `<div class="card">${Object.entries(BANG).map(([k, X]) => { const A = tatCa(k), n = A.filter(c => t.includes(k + c[0])).length; return hangR('di:ct.' + k, X.ten, X.s + (n ? `, đã thuộc ${n}/${A.length}` : ''), `<span class="rb-h">${hinhCt(X, A[X.kieu === 'tren' ? A.length > 30 ? 26 : 0 : 2])}</span>`); }).join('')}</div>${y('Học theo thứ tự trên: Rút gọn tầng cuối trước, sau đó F2L, PLL, cuối cùng mới tới OLL.', 'hint')}`; }
function trangBang(k) {
  const X = BANG[k], t = thuoc(), A = tatCa(k), n = A.filter(c => t.includes(k + c[0])).length;
  return `<h2 class="rb-h2">${X.ten}</h2>` + y(X.y) + chonM('loc', [[0, `Tất cả ${A.length}`], [1, `Chưa thuộc ${A.length - n}`], [2, `Đã thuộc ${n}`]], M.loc, 'Lọc') + (X.nhom.map(([ten, D]) => { const L = D.filter(c => !M.loc || t.includes(k + c[0]) === (M.loc === 2)); return L.length ? `<h2>${ten}</h2><div class="rb-ct ${X.kieu}">${L.map(c => `<button data-rb="di:c.${k}.${c[0]}"><span class="rb-hc">${hinhCt(X, c)}</span><span class="op"><span class="t">${c[1]}${t.includes(k + c[0]) ? ' <i class="rb-da">Đã thuộc</i>' : ''}</span><span class="rb-a">${c[2]}</span></span></button>`).join('')}</div>` : ''; }).join('') || `<p class="hint">${M.loc === 2 ? 'Chưa đánh dấu công thức nào.' : 'Đã thuộc hết bảng này.'}</p>`);
}
function trangMot(k, id) {
  const X = BANG[k], A = tatCa(k), i = A.findIndex(c => c[0] === id), c = A[i], ma = c[4] || X.khoi, K = KH.tao(ma), d = B.hinhDich(ma, c[3] || X.d), da = thuoc().includes(k + id); nap(`c.${k}.${id}`, ma, d, c[2], K.quay(K.xong(), K.nguoc(c[2])));
  return dauTrang(c[1], `${X.ten.split(',')[0]}, ${i + 1}/${A.length}`, i && `c.${k}.${A[i - 1][0]}`, A[i + 1] && `c.${k}.${A[i + 1][0]}`, 'di') + y(X.nhom.find(x => x[1].includes(c))[0], 'rb-giua') + (X.kieu === 'tren' ? `<div class="rb-mot">${hinhCt(X, c)}</div>` : '') + khungChay() + nutR(`thuoc:${k + id}`, da ? 'Bỏ dấu đã thuộc' : 'Đã thuộc', da ? 'full' : 'main full');
}

/* ---------- Tô màu, tìm lời giải ---------- */
const MAT = { 333: [...'FRBLUD'], 222: [...'FRBLUD'], tam: [...'FLRD'] }, NHIN = { F: [24, 24], R: [114, 24], B: [204, 24], L: [294, 24], U: [24, 62], D: [24, -62] }, NHINT = { F: [0, 12], R: [120, 12], L: [240, 12], D: [0, -65] };
const tamO = ma => ma === '333' ? [4, 13, 22, 31, 40, 49] : [], trong = ma => goc(ma).map((x, i) => tamO(ma).includes(i) ? x : '.'), nhapCua = ma => { const s = (docL().nhap || {})[ma], t = trong(ma); return typeof s === 'string' && s.length === t.length && [...s].every(x => x === '.' || KHOIS[ma].mau[x]) && tamO(ma).every(i => s[i] === t[i]) ? [...s] : t; };
const ghiNhap = (ma, f) => { const l = docL(), g = { ...l.giai }; delete g[ma]; ghiL({ nhap: { ...l.nhap, [ma]: f.join('') }, giai: g }); };
const CAMM = { 333: { U: 'Nhìn từ trên xuống, tâm xanh lá ở phía dưới.', D: 'Nhìn vào đáy, tâm xanh lá ở phía trên.', '': 'Nhìn thẳng vào mặt này, tâm vàng ở phía trên.' }, 222: { F: 'Chọn một mặt làm mặt trước rồi giữ nguyên cách cầm.', R: 'Mặt bên phải của mặt trước.', B: 'Mặt đối diện mặt trước. Xoay khối ngang, không lật.', L: 'Mặt bên trái của mặt trước.', U: 'Nhìn từ trên xuống, mặt trước ở phía dưới.', D: 'Nhìn vào đáy, mặt trước ở phía trên.' }, tam: { F: 'Chọn một mặt làm mặt trước, đỉnh nhọn hướng lên.', L: 'Mặt bên trái, đỉnh nhọn vẫn hướng lên.', R: 'Mặt bên phải, đỉnh nhọn vẫn hướng lên.', D: 'Ngửa khối để nhìn đáy, cạnh giáp mặt trước ở phía trên.' } };
const tenMatNhap = (ma, m) => ma === '333' ? 'Mặt tâm ' + TEN[m] : ma === 'tam' && m === 'D' ? 'Mặt đáy' : MATT[m];
function hinhMat(ma, m, f, sai, bam) {   // một mặt trải phẳng, nhìn thẳng từ ngoài vào
  const K = KH.tao(ma), A = K.O.filter(o => o.mau === m), n = A[0].n, t0 = m === 'U' ? [0, 0, -1] : m === 'D' ? [0, 0, 1] : [0, 1, 0], len = KH.chuan(KH.cong(t0, n, -KH.cham(t0, n))), ph = KH.co(len, n), c = mauCua(ma), P2 = P => P.map(p => [KH.cham(p, ph), -KH.cham(p, len)]), tatCaD = A.flatMap(o => P2(K.M[o.m].K[o.j].P)), lo = [0, 1].map(k => Math.min(...tatCaD.map(p => p[k]))), hi = [0, 1].map(k => Math.max(...tatCaD.map(p => p[k]))), s = 100 / Math.max(hi[0] - lo[0], hi[1] - lo[1]), D = P => 'M' + P2(P).map(p => ((p[0] - lo[0]) * s).toFixed(1) + ' ' + ((p[1] - lo[1]) * s).toFixed(1)).join('L') + 'z';
  return `<svg viewBox="-3 -3 ${((hi[0] - lo[0]) * s + 6).toFixed(1)} ${((hi[1] - lo[1]) * s + 6).toFixed(1)}" class="rb-mat"${bam ? '' : ' aria-hidden="true"'}>${A.map(o => { const k = K.M[o.m].K[o.j], x = f[o.i], co = tamO(ma).includes(o.i); return `<path d="${D(k.P)}" class="d"/><path d="${D(k.nho)}" class="o${sai.includes(o.i) ? ' sai' : ''}${co ? ' co' : ''}" style="fill:${x === '.' ? 'var(--o)' : c(x)}"${bam && !co ? ` data-rb="o:${o.i}" role="button" tabindex="0" aria-label="Ô ${A.indexOf(o) + 1}, ${x === '.' ? 'chưa tô' : tenMau(ma)[x]}"` : ''}/>`; }).join('')}</svg>`;
}
const TENM = { goc: 'góc', canh: 'cạnh', tam: 'ba màu ở giữa', dinh: 'đỉnh nhỏ' }, LOI = { manh: d => `Có một mảnh ${TENM[d.ten]} mang màu không thể đi chung. Xem lại các ô viền đỏ.`, trung: d => `Có hai mảnh ${TENM[d.ten]} giống hệt nhau. Xem lại các ô viền đỏ.`, xoaygoc: () => 'Khối này không giải được: có một góc bị xoay lệch. Thường là tô nhầm màu ở một góc, hoặc góc đó từng bị vặn.', latcanh: d => d.ma === 'tam' ? 'Khối này không giải được: có cạnh bị lật hoặc bị đổi chỗ. Thường là tô nhầm, hoặc khối từng bị tháo ra lắp lại.' : 'Khối này không giải được: có một cạnh bị lật. Thường là tô ngược hai màu của một cạnh, hoặc khối từng bị tháo ra lắp lại.', doicho: () => 'Khối này không giải được: có hai mảnh bị đổi chỗ cho nhau. Thường là tô nhầm, hoặc khối từng bị tháo ra lắp lại.' };
function trangTo(ma) {
  const f = nhapCua(ma), T = MAT[ma], K = KH.tao(ma), g = (docL().giai || {})[ma], con = f.filter(x => x === '.').length, ten = tenMau(ma), C = ma === 'tam' ? [...'FLRD'] : [...'UDFBRL'], dem = c => f.filter(x => x === c).length, moi = K.O.length / T.length; if (!T.includes(M.mat)) M.mat = 'F'; if (!C.includes(M.mau)) M.mau = 'F'; const m = M.mat, i0 = T.indexOf(m), sai = M.loi && M.loi.o || [], [a, b] = (ma === 'tam' ? NHINT : NHIN)[m];
  return chonM('khoi', ['333', '222', 'tam'].map(x => [x, KHOIS[x].ten]), ma, 'Chọn khối') + (g && g.i < g.a.length ? `<section class="dam"><span class="dn">Lời giải đang dở</span><p>Đã đi ${g.i}/${g.a.length} nước</p>${nutR('di:giai.' + ma, 'Giải tiếp', 'full')}</section>` : '') +
    y(`Tô màu các mặt theo khối thật, app chỉ từng nước để giải, ${ma === '333' ? 'thường khoảng 20 nước' : ma === '222' ? 'nhiều nhất 11 nước' : 'nhiều nhất 11 nước, chưa kể bốn đỉnh nhỏ'}. Chọn màu rồi bấm vào ô.`) +
    `<section class="card pad rb-n"><div class="rb-ds" style="--n:${T.length}" role="group" aria-label="Chọn mặt">${T.map(x => `<button data-rb="mat:${x}" class="${x === m ? 'on' : ''}" aria-pressed="${x === m}" aria-label="${tenMatNhap(ma, x)}">${hinhMat(ma, x, f, sai)}</button>`).join('')}</div><div class="rb-nd"><div><b>${tenMatNhap(ma, m)}</b><p class="hint">${CAMM[ma][m] || CAMM[ma]['']}</p></div><span class="rb-xem">${hinh(ma, f, '', { a, b })}</span></div><div class="rb-g ${ma}">${hinhMat(ma, m, f, sai, 1)}</div>` +
    `<div class="rb-m" style="--n:${C.length}" role="group" aria-label="Chọn màu">${C.map(c => `<button data-rb="mau:${c}" class="${c === M.mau ? 'on' : ''}" aria-pressed="${c === M.mau}" aria-label="Màu ${ten[c]}, đã tô ${dem(c)} trên ${moi} ô"><i style="background:${KHOIS[ma].mau[c]}"></i><small class="${dem(c) > moi ? 'qua' : ''}">${dem(c)}/${moi}</small></button>`).join('')}</div><div class="hai">${nutR('matk:-1', 'Mặt trước đó', '', i0 ? '' : ' disabled')}${nutR('matk:1', 'Mặt tiếp theo', '', i0 < T.length - 1 ? '' : ' disabled')}</div></section>` +
    (M.loi ? `<section class="gt-kq rb-loi" role="alert"><p>${M.loi.chu}</p></section>` : '') + nutR('tim:' + ma, M.tim ? 'Đang tìm…' : con ? `Còn ${con} ô chưa tô` : 'Tìm lời giải', 'main full', M.tim || con ? ' disabled' : '') + `<div class="gt-n rb-d">${nutR('mau1:' + ma, 'Thử một khối ngẫu nhiên')}${nutR('xoa:' + ma, 'Xóa hết màu', '', con === K.O.length - tamO(ma).length ? ' disabled' : '')}</div>`;
}
function trangGiai(ma) {
  const g = (docL().giai || {})[ma], f = nhapCua(ma); if (!g || f.includes('.')) return ''; const id = 'g' + g.luc, moi = !P || P.id !== id; nap(id, ma, f, g.a); if (moi && g.i) { P.i = Math.min(g.i, P.A.length); P.tt = P.K.quay(P.goc, P.A.slice(0, P.i)); }
  return `<div class="gt-bt rb-bt"><span><b>Lời giải ${P.A.length} nước</b><span class="s">Đã đi <span id="rbd"></span></span></span></div>${y(`Cầm khối <b>${ma === '333' ? 'tâm vàng ở trên, tâm xanh lá ở trước mặt' : ma === '222' ? 'đúng như lúc tô màu, mặt trước ở trước mặt' : 'đúng như lúc tô màu, đỉnh nhọn hướng lên'}</b> và giữ nguyên tới hết. Bấm Tới, xem hình quay rồi làm theo.${ma === 'tam' ? ' Chữ hoa là quay hai lớp quanh đỉnh, chữ thường chỉ quay đỉnh nhỏ.' : ''}`)}<section class="gt-kq" id="rbx" role="status" hidden><b>Xong</b><p>Khối của bạn giờ phải đủ các mặt. Nếu chưa, có thể đã quay nhầm một nước, hãy tô lại màu hiện tại.</p></section>${khungChay()}`;
}

/* ---------- Bấm giờ ---------- */
const G = { chay: 0, t0: 0, chan: 0, xong: 0 }, docG = () => LS.js('co_rubik_gio', null) || {}, gioMa = () => { const m = docL().gio; return KHOIS[m] ? m : '333'; };
const giay = ms => { const c = Math.floor(ms / 10), p = Math.floor(c / 6000), s = Math.floor(c / 100) % 60; return (p ? p + ':' + z2(s) : s) + ',' + z2(c % 100); };
const tbBo = A => { if (A.some(x => x === undefined)) return null; const s = A.slice().sort((a, b) => a - b).slice(1, -1); return s.reduce((a, b) => a + b, 0) / s.length; };   // bỏ lần nhanh nhất và chậm nhất, như luật thi
function xaoMoi(ma) { M.xao = { ma, a: null }; const X = M.xao; setTimeout(() => { if (M.xao !== X) return; X.a = GR.xao(ma); if ($('rbgio') && !G.chay) ve(1, 1); }, 40); }
function trangGio() {
  const ma = gioMa(), A = docG()[ma] || [], t = A.map(x => x[0]), k5 = t.length > 4 && tbBo(t.slice(-5)), k12 = t.length > 11 && tbBo(t.slice(-12)); if (!M.xao || M.xao.ma !== ma) xaoMoi(ma); const X = M.xao.a;
  return chonM('giokhoi', MA.map(x => [x, KHOIS[x].ten]), ma, 'Chọn khối') + `<section class="card pad rb-xao"><span class="lb">Đề xáo</span><div class="rb-xd"><p>${X ? X.join(' ') : 'Đang tạo đề…'}</p>${X ? `<span class="rb-xem">${hinh(ma, goc(ma), X)}</span>` : ''}</div><div class="gt-n">${nutR('xaolai', 'Đề khác')}${nutR('xemxao', M.xemx ? 'Ẩn cách quay' : 'Xem cách quay', '', X ? '' : ' disabled')}</div></section>${M.xemx && X ? (nap('x' + X.join(''), ma, goc(ma), X), khungChay()) : ''}` +
    `<button class="rb-dh" id="rbgio" data-rb="bam"><b id="rbso">${giay(G.xong)}</b><span id="rbgo">Bấm để bắt đầu</span></button><div class="rb-tk">${[['Nhanh nhất', t.length ? Math.min(...t) : null], ['Trung bình 5', k5], ['Trung bình 12', k12]].map(([n, v]) => `<div><span class="s">${n}</span><b>${v ? giay(v) : 'Chưa có'}</b></div>`).join('')}</div>` +
    (t.length ? `<h2>${t.length} lần đã bấm</h2><div class="card">${A.map((x, i) => [x, i]).slice(-10).reverse().map(([x, i]) => `<div class="row"><span class="op"><span class="t">${giay(x[0])}</span><span class="s">${new Date(x[1]).toLocaleDateString('vi-VN')}</span></span>${nutR('xoagio:' + i, 'Xóa')}</div>`).join('')}</div>` : '') + '<p class="hint">Cầm khối đã giải, vàng ở trên, xanh lá ở trước rồi xáo theo đề. Trên máy tính, phím cách cũng bấm được. Trung bình 5 và 12 bỏ lần nhanh nhất và chậm nhất. Chỉ lưu trên thiết bị này.</p>';
}
function chayGio() { G.chay = 1; G.t0 = performance.now(); $('rbgo').textContent = 'Bấm để dừng'; $('rbgio').classList.add('on'); const f = () => { if (!G.chay) return; const e = $('rbso'); if (!e) { G.chay = 0; return; } e.textContent = giay(performance.now() - G.t0); requestAnimationFrame(f); }; f(); }
function dungGio() { const ms = Math.round(performance.now() - G.t0), ma = gioMa(), g = docG(); G.chay = 0; G.chan = Date.now(); G.xong = ms; g[ma] = (g[ma] || []).concat([[ms, Date.now()]]).slice(-500); LS.set('co_rubik_gio', JSON.stringify(g)); M.xemx = 0; xaoMoi(ma); ve(1, 1); }

/* ---------- Bài đọc ---------- */
const DOC = {
  hong: () => `<h2 class="rb-h2">Khối hỏng</h2>${B.HONGY.map(x => y(x)).join('')}${B.HONG.map(([t, d, s, k, ma, f], i) => { const x = goc(ma); f(x); return `<section class="card pad rb-hg"><span class="rb-hc">${hinh(ma, x)}</span><div><b>${i + 1}. ${t}</b><p>${d}</p><p><b>Hay thấy khi:</b> ${k}</p><p><b>Cách sửa:</b> ${s}</p></div></section>`; }).join('')}${nutR('di:gi.333', 'Kiểm tra khối bằng cách tô màu', 'main full')}`,
  nhanh: () => `<h2 class="rb-h2">Xoay nhanh</h2>${B.NHANH.map(([t, A]) => `<h2>${t}</h2><section class="card pad">${ds(A)}</section>`).join('')}<h2>Lịch tập theo mức thời gian</h2><div class="card">${B.LICH.map(([t, s]) => `<div class="row"><span class="op"><span class="t">${t}</span><span class="s">${s}</span></span></div>`).join('')}</div><p class="hint">Các mức này là kinh nghiệm chung cho 3×3, không phải chuẩn chính thức. Mỗi ngày 15 tới 20 phút đều đặn tốt hơn một buổi dài.</p><div class="hai">${nutR('di:ct', 'Mở công thức')}${nutR('di:gio', 'Bấm giờ')}</div>`,
  hoi: () => `<h2 class="rb-h2">Hỏi đáp</h2>${B.HOI.map(([t, A]) => `<h2>${t}</h2><div class="card">${A.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`).join('')}`,
  kl: () => { const k = B.KYLUC; return `<h2 class="rb-h2">Kỷ lục thế giới</h2>${y(`Tính tới ${k.ngay}, đơn vị giây. Số này không tự cập nhật.`)}<div class="card rb-kl">${k.A.map(([t, a, b, c, d]) => `<div class="row"><b class="t">${t}</b><span><span class="s">Một lần</span><b>${a}</b><span class="s">${b}</span></span><span><span class="s">Trung bình 5</span><b>${c}</b><span class="s">${d}</span></span></div>`).join('')}</div><p class="hint">Nguồn: <a href="${k.nguon}" target="_blank" rel="noopener">Wikipedia, danh sách kỷ lục speedcubing</a>. Số mới nhất xem ở <a href="${k.wca}" target="_blank" rel="noopener">trang của Hiệp hội Cube Thế giới</a>.</p>`; }
};
/* ---------- Đường đi ---------- */
function trang(st) {
  const [a, b, c] = st.split('.'); if (!a) return trangDau(); if (DOC[st]) return DOC[st](); if (a === 'gio') return trangGio(); if (a === 'k' && KHOIS[b]) return trangKhoi(b); if (a === 'b' && KHOIS[b] && KHOIS[b].b[c - 1]) return trangBuoc(b, +c);
  if (a === 'ct') return b ? BANG[b] && trangBang(b) : trangCt(); if (a === 'c' && BANG[b] && tatCa(b).some(x => x[0] === c)) return trangMot(b, c); if (a === 'choi' && KHOIS[b]) return CH.trang(b); if (a === 'gi' && MAT[b]) return trangTo(b); if (a === 'giai' && MAT[b]) return trangGiai(b);
}
window.RBLUI = st => { const [a, b] = st.split('.'); return a === 'b' ? 'k.' + b : a === 'c' ? 'ct.' + b : a === 'ct' && b ? 'ct' : a === 'giai' ? 'gi.' + b : ''; };
U.rubik = () => {
  if (!S.st.startsWith('choi.')) CH.roi(); if (M.man !== S.st) { dung(); P = null; M.th = 0; M.loi = null; M.xemx = 0; G.chay = 0; if (!S.st.startsWith('k.') || M.man && !/^[bk]\./.test(M.man)) M.tab = 'buoc'; if (!/^ct?\./.test(S.st)) M.loc = 0; M.man = S.st; }
  let h = trang(S.st); if (!h) { M.man = S.st = ''; h = trangDau(); } return `<div class="gt-m rb">${h}</div>`;
};

/* ---------- Lệnh của các nút ---------- */
const CH = window.CHOIRB({ KHOIS, MA, mauCua, keNuoc, nutR, giay, nhanh, lai: () => ve(1, 1), sang: st => sang(st) });
const lai = () => ve(1, 1), sang = st => { S.st = st; ve(0, 1); };
const LENH = {
  di(a) { if (!a) return; const x = a.split('.'); if (x[0] === 'b') ghiL({ hoc: { ma: x[1], n: +x[2] } }); sang(a); if (x[0] === 'gi') setTimeout(() => GR.chuanBi(x[1]), 500); }, xonghoc(a) { ghiL({ hoc: null }); sang('k.' + a); }, khoi(a) { M.loi = null; LENH.di('gi.' + a); },
  tab(a) { M.tab = a; dung(); P = null; lai(); }, th(a) { M.th = +a; lai(); }, loc(a) { M.loc = +a; lai(); }, kh(a) { M.kh = a; dung(); P = null; lai(); di(1); },
  thuoc(a) { const t = thuoc(); ghiL({ thuoc: t.includes(a) ? t.filter(x => x !== a) : t.concat(a) }); lai(); },
  dau() { dung(); P.i = 0; P.tt = P.goc; veKhoi(); veNut(); }, lui() { P.chay = 0; clearTimeout(P.cho); di(-1); }, toi() { P.chay = 0; clearTimeout(P.cho); di(1); },
  chay() { if (P.chay) { P.chay = 0; clearTimeout(P.cho); return veNut(); } if (P.i >= P.A.length) LENH.dau(); P.chay = 1; tuChay(); }, nhay(a) { dung(); P.i = +a - 1; P.tt = P.K.quay(P.goc, P.A.slice(0, P.i)); di(1); },
  khuat() { const x = P.nhin.b > 0; P.nhin = { ...(x ? P.K.GOCS : P.K.GOC) }; document.querySelector('[data-rb="khuat"]').textContent = x ? 'Về góc nhìn thường' : 'Xem mặt khuất'; if (!P.hh) veKhoi(); },
  mat(a) { M.mat = a; lai(); }, matk(a) { const T = MAT[S.st.split('.')[1]]; M.mat = T[T.indexOf(M.mat) + +a]; lai(); }, mau(a) { M.mau = a; lai(); },
  o(a) { const ma = S.st.split('.')[1], f = nhapCua(ma); f[a] = f[a] === M.mau ? '.' : M.mau; M.loi = null; ghiNhap(ma, f); lai(); }, xoa(ma) { const cu = docL(); M.loi = null; M.mat = 'F'; ghiNhap(ma, trong(ma)); lai(); bao('Đã xóa màu', () => { ghiL(cu); ve(1, 1); }); },
  mau1(ma) { M.loi = null; ghiNhap(ma, KH.tao(ma).quayO(goc(ma), GR.xao(ma))); lai(); },
  tim(ma) {
    const f = nhapCua(ma), loi = d => { const ten = tenMau(ma); M.loi = { o: d.o, chu: d.loi === 'dem' ? `Mỗi màu phải có đúng ${ma === '222' ? 4 : 9} ô. Hiện ${Object.keys(ten).filter(c => (d.dem[c] || 0) !== (ma === '222' ? 4 : 9)).map(c => `${ten[c]} có ${d.dem[c] || 0}`).join(', ')}.` : LOI[d.loi]({ ...d, ma }) }; if (d.o) M.mat = KH.tao(ma).O[d.o[0]].mau; };
    const d3 = ma === '333' && L3.doc(f); if (d3 && d3.loi) { loi(d3); return lai(); } if (ma === '333' ? f.join() === L3.XONG.join() : ma === '222' ? GR.xong2(f) : GR.xongT(f)) { M.loi = { chu: 'Khối này đã xong sẵn, không cần giải.' }; return lai(); }
    M.loi = null; M.tim = true; lai(); setTimeout(() => { let r = {}; try { r = ma === '333' ? { giai: L3.giai(f, 20, 900) } : GR[ma === '222' ? 'giai2' : 'giaiT'](f); } finally { M.tim = false; } const o = S.ich === 'rubik' && S.st === 'gi.' + ma; if (nhapCua(ma).join() !== f.join()) return o && lai(); if (r.loi) { loi(r); return o && lai(); } ghiL({ giai: { ...docL().giai, [ma]: { a: r.giai, i: 0, luc: Date.now() } } }); if (o) sang('giai.' + ma); }, 60);
  },
  ...CH.lenh,
  bamgio(a) { ghiL({ gio: a }); G.xong = 0; sang('gio'); }, giokhoi(a) { ghiL({ gio: a }); G.xong = 0; M.xemx = 0; lai(); }, xaolai() { M.xemx = 0; xaoMoi(gioMa()); lai(); }, xemxao() { M.xemx = !M.xemx; dung(); P = null; lai(); }, bam() { if (!G.chay && Date.now() - G.chan > 500) chayGio(); },
  xoagio(a) { const cu = docG(), ma = gioMa(), g = { ...cu, [ma]: cu[ma].filter((_, i) => i !== +a) }; LS.set('co_rubik_gio', JSON.stringify(g)); lai(); bao('Đã xóa một lần bấm', () => { LS.set('co_rubik_gio', JSON.stringify(cu)); ve(1, 1); }); }
};
const chayLenh = b => { const x = b.dataset.rb, i = x.indexOf(':'); LENH[i < 0 ? x : x.slice(0, i)](i < 0 ? '' : x.slice(i + 1)); };
document.addEventListener('click', e => { const b = e.target.closest('[data-rb]'); if (b) chayLenh(b); });
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') G.chuot = 0;
  const o = e.target.closest && e.target.closest('path[data-rb]'); if (o && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const l = o.dataset.rb; chayLenh(o); const n = document.querySelector(`path[data-rb="${l}"]`); if (n) n.focus(); return; }
  if (e.key === ' ' && $('rbgio') && !$('dlg').open && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && (G.chay || e.target.tagName !== 'BUTTON' || e.target.id === 'rbgio' || G.chuot)) { e.preventDefault(); G.cach = 1; if (e.repeat) return; if (G.chay) dungGio(); else LENH.bam(); }
});
document.addEventListener('keyup', e => { if (e.key === ' ' && G.cach) { G.cach = 0; e.preventDefault(); } });
/* dừng đồng hồ ngay lúc chạm; kéo ngang hình khối để xoay góc nhìn, kéo dọc vẫn cuộn trang */
let keo = null; document.addEventListener('pointerdown', e => { G.chuot = 1; if (G.chay && $('rbgio') && e.target.closest('#rbgio')) { e.preventDefault(); return dungGio(); } if (P && e.target.closest('#rbk')) keo = { x: e.clientX, a: P.nhin.a }; });
document.addEventListener('pointermove', e => { if (!keo || !P || !$('rbk')) return; P.nhin.a = keo.a + (keo.x - e.clientX) * .6; if (!P.hh) veKhoi(); });
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => keo = null));
window.XEMRB = { bia: () => hinh('333', goc('333'), "R U2 F' L D").replace('class="rb-svg"', 'class="m-rubik"').replace('-82 -84 164 168', '-106 -74 212 142') };
})();
