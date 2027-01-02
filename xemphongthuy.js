/* Màn hình Phong thủy: Bản mệnh, Nhà, Theo năm, Thước Lỗ Ban, La bàn. Phần tính ở phongthuy.js, chữ ở phongthuychu.js.
   D.nha (đồng bộ): { id, ten, kieu: dat | cc, do: độ hướng nhà, ud: '1' nếu hướng chỉ ước lượng, nam: năm vào ở hoặc sửa lớn, chu: { id, ten, y, g },
   p: [{ id, l: loại, c: khu 0..8, h: hướng quay hoặc -1, ai: người hoặc null }], kt: { mã: 'd' đạt | 'c' chưa }, ghichu }.
   S.phM: ban | nha | nam | lo | kim. S.phC, S.phD: người đang xem và người so cùng, { id, ten, y, g, sinh?, gio? }. S.phN: nhà đang mở. S.phT: mục của nhà. S.phO: khu đang chọn. */
Object.assign(S, { phM: 'ban', phC: null, phD: null, phN: '', phT: 'tq', phO: -1, phY: 0, phTh: -1, phK: 'rong', phSo: '81', phDo: [], phTay: '', phG: 0 });
const PT_MUC = [['ban', 'Bản mệnh'], ['nha', 'Nhà'], ['nam', 'Năm'], ['lo', 'Lỗ Ban'], ['kim', 'La bàn']], PT_MAU = { 1: 'ok', 0: '', '-1': 'no' };
const ptDau = d => PT_MAU[Math.sign(d)], ptSoDo = d => nf(mod(d, 360), 1) + '°', ptNamNay = () => ptLuc(T()).nam, ptVanNay = () => ptVan(ptNamNay());
const ptVanNam = v => { const y = 1864 + (v - 1) * 20, t = y + Math.floor((ptNamNay() - y) / 180) * 180; return t + '–' + (t + 19); };
const ptKhuTen = c => c === PT_TRUNG ? 'Giữa nhà' : HUONG8[c], ptThuong = s => s.charAt(0).toLowerCase() + s.slice(1), ptHoa = s => s.charAt(0).toUpperCase() + s.slice(1);
const ptGoi = o => o.id === 'toi' ? 'Bạn' : o.ten || htTen(o.y), ptCua = o => o.id === 'toi' ? 'bạn' : ptGoi(o), ptHoac = L => L.length > 1 ? L.slice(0, -1).join(', ') + ' hoặc ' + L[L.length - 1] : L[0], ptTag = (k, s) => `<span class="tag ${k}">${s}</span>`;
const ptNha = () => D.nha.find(r => r.id === S.phN) || D.nha[0] || null, ptNhaTen = l => PT_PHONG[l].ten;
/* Lưới chín khu, mặt tiền (hướng h0) ở hàng trên, nhìn từ trong nhà ra */
const ptLuoi = (h0, f) => `<div class="pt-l">${[7, 0, 1, 6, 8, 2, 5, 4, 3].map(i => f(i === 8 ? 8 : mod(h0 + i, 8))).join('')}</div>`;
const ptO = (c, k, tren, duoi) => `<button data-pt="o:${c}" class="${k}${S.phO === c ? ' on' : ''}" aria-pressed="${S.phO === c}">${tren}${duoi || ''}</button>`;
/* La bàn: vành ngoài 24 sơn, vành trong tám hướng của cung phi; do là độ đang đo để vẽ kim */
function ptTron(q, moc) {
  const g = d => (d - 90) * PI / 180, diem = (d, r) => (200 + r * Math.cos(g(d))).toFixed(1) + ' ' + (200 + r * Math.sin(g(d))).toFixed(1), quat = (a, e, r0, r1) => `M${diem(a, r0)}L${diem(a, r1)}A${r1} ${r1} 0 0 1 ${diem(e, r1)}L${diem(e, r0)}A${r0} ${r0} 0 0 0 ${diem(a, r0)}Z`, chu = (d, r, t, k = '', s = '') => { const [x, y] = diem(d, r).split(' '); return `<text x="${x}" y="${+y + 5}" class="${k}"${s}>${t}</text>`; };
  return `<svg class="kim pt-k" viewBox="0 0 400 400" role="img" aria-label="La bàn 24 sơn${q ? ' và tám hướng của cung ' + q[0] : ''}">${HUONG8.map((t, h) => { const u = q && ptDu(q, h), d = h * 45, [x, y] = diem(d, 108).split(' ').map(Number); return `<path d="${quat(d - 22.5, d + 22.5, 54, 152)}" fill="var(${u ? u[1] ? '--oks' : '--errs' : '--soft'})"/><text class="h" x="${x}" y="${y}">${t}</text>${u ? `<text x="${x}" y="${y + 17}" style="fill:var(${u[1] ? '--ok' : '--err'})">${u[0]}</text>` : ''}`; }).join('')}${PT_SON.map((t, s) => { const d = s * 15 - 15; return `<path d="${quat(d - 7.5, d + 7.5, 156, 196)}" fill="var(--card)"/>` + chu(d, 176, t, 'pt-s'); }).join('')}${moc === undefined ? '' : `<path class="pt-m" d="M${diem(moc, 196)}L${diem(moc, 56)}"/>`}${q ? `<text class="h" x="200" y="198" style="font-size:20px">${q[0]}</text><text x="200" y="218">${q[2]}</text>` : ''}</svg>`;
}
/* ---- Chọn người: lấy trong danh sách (mình, Người quen, người đã xem ngày sinh), thiếu gì thì hỏi thêm, không có thì nhập mới ----
   Người mới được thêm vào Người quen nếu để dấu tích. Thông tin bổ sung cũng ghi lại vào Người quen. */
const ptTu = id => { const p = vlNguoi().find(p => p.id === id); return p ? { id, ten: id === 'toi' ? '' : p.ten, y: p.y, g: p.gioi || 'Nam' } : null; };
const ptThieu = () => D.ng.filter(r => { const s = docSinh(r.sinh); return !s || !s.y; });
function ptNguoi(k, o, nhan, trong = 'Chọn người') {
  const L = vlNguoi(), X = ptThieu(), cu = o && o.y && !L.some(p => p.id === o.id), v = o && o.y ? cu ? 'cu' : o.id : L.length || X.length || trong !== 'Chọn người' ? '' : 'moi', op = (a, b) => `<option value="${a}"${a === v ? ' selected' : ''}>${b}</option>`;
  return `<label for="${k}i">${nhan}</label><select id="${k}i" data-ptn="${k}">${op('', trong)}${cu ? op('cu', esc(ptGoi(o)) + ', sinh ' + o.y + ', ' + o.g) : ''}${L.map(p => op(p.id, (p.id === 'toi' ? 'Bạn' : esc(p.ten)) + ' (' + htTen(p.y) + ')')).join('')}${X.map(r => op(r.id, esc(r.ten) + ' (thiếu năm sinh)')).join('')}${op('moi', '+ Nhập người mới')}</select>
<div id="${k}M"${v === 'moi' ? '' : ' hidden'}><label for="${k}T">Tên</label><input id="${k}T" maxlength="100" autocomplete="off"></div><div id="${k}S"${v === 'moi' ? '' : ' hidden'}><div class="hai"><div><label for="${k}N">Ngày sinh</label><input id="${k}N" inputmode="text" maxlength="10" autocomplete="off" placeholder="15/8/1990"></div><div><label for="${k}L">Theo lịch</label><select id="${k}L"><option>Dương</option><option>Âm</option></select></div></div></div>
<div id="${k}G"${v === 'moi' ? '' : ' hidden'}><div class="hai"><div><label for="${k}g">Giới tính</label><select id="${k}g"><option value="">Chọn</option><option>Nam</option><option>Nữ</option></select></div><div><label for="${k}O">Giờ sinh, nếu biết</label><input id="${k}O" type="time"></div></div><p class="hint" id="${k}H">${PT_GHI}</p></div><label class="nsc" id="${k}C"${v === 'moi' ? '' : ' hidden'}><input type="checkbox" id="${k}c" checked><span>Lưu vào Người quen</span></label>`;
}
const PT_GHI = 'Chỉ nhớ năm thì ghi 1990, tính là năm âm lịch. Khi đó app dùng ở đây, không lưu vào Người quen.';
function ptHien(k) {
  const v = $(k + 'i').value, moi = v === 'moi', r = D.ng.find(r => r.id === v), thieu = ptThieu().includes(r), p = vlNguoi().find(p => p.id === v), can = moi || thieu || !!p && !p.gioi, s = r && docSinh(r.sinh);
  [['M', moi], ['S', moi || thieu], ['G', can], ['C', moi]].forEach(([x, b]) => $(k + x).hidden = !b);
  $(k + 'N').value = thieu && s ? s.d + '/' + s.m + '/' : ''; $(k + 'L').value = r && r.lich === 'Âm' ? 'Âm' : 'Dương'; $(k + 'g').value = p && p.gioi || (r && /^N/.test(r.gioi) ? r.gioi : ''); $(k + 'O').value = r && r.gs || '';
  $(k + 'H').textContent = moi ? PT_GHI : 'Thông tin thêm ở đây được ghi luôn vào Người quen.';
}
/* Đọc các ô: { o } là người, null nếu để trống; { loi, c } là lỗi và ô cần sửa. luu() ghi vào Người quen, chỉ gọi khi cả form đã đúng */
function ptDocNguoi(k, cu) {
  const v = $(k + 'i').value, khong = () => {}; if (!v) return { o: null, luu: khong }; if (v === 'cu') return { o: cu, luu: khong };
  const moi = v === 'moi', r = D.ng.find(r => r.id === v), g = $(k + 'g').value, gs = $(k + 'O').value, loi = (loi, c) => ({ loi, c: k + c });
  if (!moi && $(k + 'G').hidden) return { o: cu && cu.id === v ? ptMoi(cu) : ptTu(v), luu: khong };
  let sinh = '', lich = 'Dương', y = 0; const ten = moi ? $(k + 'T').value.trim() : '';
  if (moi && !ten) return loi('Hãy nhập tên.', 'T');
  if (!$(k + 'S').hidden) {
    sinh = $(k + 'N').value.trim(); lich = $(k + 'L').value; const s = docSinh(sinh), nay = toLunar(T()).y;
    if (moi && /^\d{4}$/.test(sinh)) { y = +sinh; sinh = ''; if (y < 1901 || y > nay) return loi('Năm sinh từ 1901 tới ' + nay + '.', 'N'); }
    else { if (!s || !s.y) return loi('Ngày sinh ghi dạng 15/8/1990.', 'N'); if (s.y < 1901 || s.d > (lich === 'Âm' ? 30 : last(s.y, s.m))) return loi('Ngày sinh chưa đúng.', 'N'); const d = lich === 'Âm' ? fromLunar(s.d, s.m, s.y) : iso(s.y, s.m, s.d); if (!d || d > T()) return loi('Ngày sinh chưa đúng.', 'N'); y = toLunar(d).y; }
  }
  if (!g) return loi('Hãy chọn giới tính.', 'g');
  if (!moi) return { o: { id: v, ten: r.ten, y: y || ptTu(v).y, g }, luu() { Object.assign(r, { gioi: g }, gs ? { gs } : {}, sinh ? { sinh, lich } : {}); } };
  const s = sinh && docSinh(sinh), ngay = s ? lich === 'Âm' ? fromLunar(s.d, s.m, s.y) : iso(s.y, s.m, s.d) : '', co = ngay && vlNguoi().find(p => nsGiong(p, { ten, sinh: ngay })), o = { id: co ? co.id : '', ten: co && co.id === 'toi' ? '' : ten, y, g, ...(ngay && !co ? { sinh: ngay, gio: gs } : {}) };
  return { o, luu() { if (co || !sinh || !$(k + 'c').checked) return; const id = rid(); D.ng.push({ id, ten, nhom: '', sinh, lich, gioi: g, gs, noi: 'Chưa rõ', dt: '', nhac: '', qua: '', lienlac: 'Không nhắc', gap: '', ghichu: '' }); o.id = id; delete o.sinh; delete o.gio; } };
}
/* Người đã chọn mà sửa ở Người quen thì nhà và phòng dùng thông tin mới */
function ptMoi(o) { const p = o && o.id && vlNguoi().find(p => p.id === o.id); return p ? { ...o, ten: p.id === 'toi' ? '' : p.ten, y: p.y, g: p.gioi || o.g } : o; }
function ptFormNguoi(k) { const D1 = k === 'phD'; hop(D1 ? 'Người ở cùng' : 'Xem cho ai', `<form id="ptC" novalidate data-k="${k}">${ptNguoi('pc', S[k] || (D1 ? null : ptMinh()), 'Chọn người')}<p class="er" id="er" role="alert"></p><button class="btn main full">Xem</button>${D1 && S.phD ? '<button type="button" class="btn full" data-pt="boD">Bỏ chọn</button>' : ''}</form>`); }
const ptMinh = () => ptTu('toi') || { id: '', y: 0, g: 'Nam' };

/* ================= Bản mệnh ================= */
const PT_NEN = [['Cửa nhà nhìn ra', ['Sinh khí', 'Diên niên', 'Thiên y']], ['Đầu giường quay về', ['Thiên y', 'Diên niên', 'Phục vị']], ['Ngồi làm việc nhìn về', ['Sinh khí', 'Phục vị', 'Diên niên']], ['Lưng người nấu quay về', ['Thiên y', 'Sinh khí', 'Diên niên']], ['Bàn thờ nhìn ra', ['Phục vị', 'Thiên y', 'Diên niên']]];
const ptMauHanh = h => `<span class="gh">${MM[h].map(([n, x]) => `<span class="mau"><i style="background:${x}"></i>${n}</span>`).join('')}</span>`;
function ptMau(o) {
  const q = ptQ(o), p = vlNguoi().find(p => p.id === o.id && p.y === o.y) || (o.sinh ? o : null), R = [['Theo năm sinh (nạp âm)', htHanh(o.y), htMenh(o.y) + '. Cách phổ biến nhất trên báo.'], ['Theo cung phi', q[2], 'Cung ' + q[0] + '. Cách của phái Bát trạch.']];
  if (p) { const h = p, t = tinhNs({ ten: p.ten, sinh: p.sinh, gio: p.gio || '', noi: p.noi || '', gioi: o.g }).tru; R.push(['Theo tứ trụ', HANH[t.bu], `Hành nên thêm theo ngày${h.gio ? ' giờ' : ''} sinh.${h.gio ? '' : ' Chưa có giờ sinh nên kém chắc.'}`]); }
  const lech = new Set(R.map(x => x[1])).size > 1;
  return `<h2>Màu và chất liệu</h2><div class="card">${R.map(([t, h, l]) => `<div class="pt-mau"><p><b>${t}: ${h}</b><span class="s">${l}</span></p>${ptMauHanh(h)}<p class="s">Chất liệu: ${PT_VAT[h][0]}. ${PT_VAT[h][3]}. Số: ${PT_VAT[h][2]}.</p><p class="s">Hành sinh ra ${h} là ${ME[h]} (${MM[ME[h]].map(x => x[0].toLowerCase()).join(', ')}), cũng dùng được.</p></div>`).join('')}</div><p class="hint">${lech ? 'Các cách cho kết quả khác nhau vì mỗi phái dựa vào một dữ kiện. ' : 'Các cách đang cho cùng một hành. '}Có chuyên gia coi tứ trụ sát hơn vì xét cả ngày và giờ sinh. Chọn màu bạn thấy dễ chịu trong các màu này là đủ.</p>`;
}
function ptHaiNguoi(o) {
  const b = S.phD, q = ptQ(o), r = b && ptQ(b), A = b && HUONG8.map((t, h) => [t, ptDu(q, h)[0], ptDu(r, h)[0]]).sort((x, y) => PT_DG[y[1]] + PT_DG[y[2]] - PT_DG[x[1]] - PT_DG[x[2]]), cung1 = b && ptDong(q) === ptDong(r);
  return `<h2>Hướng cho hai người</h2><section class="card pad"><div class="pt-h"><div>${b ? `<span class="t">${esc(ptGoi(b))}</span><span class="s">${htTen(b.y)}, ${b.g}</span>` : '<span class="s">So tám hướng của hai người ở cùng nhà.</span>'}</div><button class="btn" data-pt="nguoi:phD">${b ? 'Đổi' : 'Chọn người'}</button></div>${b ? `<p>${cung1 ? 'Hai người cùng nhóm, có chung bốn hướng tốt.' : 'Hai người khác nhóm nên không có hướng nào tốt cho cả hai. Cách hay dùng là cửa chính theo chủ nhà, còn giường và bàn làm việc theo từng người.'}</p><table><thead><tr><th>Hướng</th><th>${esc(ptGoi(o))}</th><th>${esc(ptGoi(b))}</th></tr></thead>${A.map(x => `<tr><td>${x[0]}</td>${[x[1], x[2]].map(s => `<td class="pt-${PT_DG[s] > 0 ? 'ok' : 'no'}">${s}</td>`).join('')}</tr>`).join('')}</table>` : ''}</section>`;
}
const PTM = {
  ban() {
    if (!S.phC || !S.phC.y) S.phC = ptMinh();
    const o = S.phC; if (!o.y) return trong('Cần ngày sinh và giới tính để tính. Nhập thông tin của bạn một lần, hoặc chọn người khác.') + '<button class="btn main full" data-act="hs">Nhập thông tin của tôi</button><button class="btn full" data-pt="nguoi:phC">Chọn hoặc nhập người khác</button>';
    const q = ptQ(o), dong = ptDong(q), T4 = ptTot(q), X4 = ['Họa hại', 'Lục sát', 'Ngũ quỷ', 'Tuyệt mệnh'].map(s => [s, HUONG8.findIndex((_, h) => ptDu(q, h)[0] === s)]), huong = s => HUONG8[HUONG8.findIndex((_, h) => ptDu(q, h)[0] === s)];
    const hang = ([s, h]) => `<div class="row"><span class="op"><span class="t">${HUONG8[h]}: ${s}</span><span class="s">${ptHoa(PT_DU[s][0])}. Hợp: ${ptThuong(PT_DU[s][1])}.</span></span><span class="when">${ptSoDo(h * 45 - 22.5)}<br>tới ${ptSoDo(h * 45 + 22.5)}</span></div>`;
    return `<div class="card"><div class="row"><span class="op"><span class="t">${esc(o.id === 'toi' ? D.hs.ten || 'Bạn' : o.ten || 'Năm sinh ' + o.y)}</span><span class="s">${htTen(o.y)}, ${o.g}</span></span><button class="btn" data-pt="nguoi:phC">Đổi người</button></div></div>
<div class="doi"><div>${kqTo('Cung phi', q[0], `${dong ? 'Đông' : 'Tây'} tứ mệnh, hành ${q[2]}`, [['Mệnh năm sinh', htHanh(o.y)], ['Hợp nhà thuộc', dong ? 'Đông tứ trạch' : 'Tây tứ trạch']])}
<section class="card pad">${ptTron(q)}<p class="hint">Xanh là hướng tốt, đỏ là hướng nên tránh. Vành ngoài là 24 sơn, mỗi sơn 15 độ. Bắc ở phía trên.</p></section>
<h2>Nên quay về đâu</h2><div class="card">${PT_NEN.map(([t, L]) => `<div class="row"><span class="op"><span class="t">${t}</span><span class="s">Tốt nhất: ${huong(L[0])}. Sau đó: ${huong(L[1])}, ${huong(L[2])}</span></span></div>`).join('')}</div><p class="hint">Với giường, sách ghi lệch nhau: nơi tính theo đầu giường, nơi tính theo phía chân. App dùng đầu giường.</p></div>
<div><h2>Bốn hướng tốt</h2>${the(T4.map(hang).join(''))}<section class="card pad vl-ct"><details><summary>Bốn hướng nên tránh</summary>${X4.map(hang).join('')}</details></section>${ptHaiNguoi(o)}${ptMau(o)}</div></div>` + ptCach('ban');
  },

  /* ================= Nhà ================= */
  nha() {
    const N = ptNha(); if (!N) return trong('Ghi hướng nhà và năm vào ở một lần. App sẽ lập tinh bàn, xem từng phòng và chỉ ra chỗ nên chỉnh trước.') + '<button class="btn main full" data-pt="nha:">Thêm nhà</button><button class="btn full" data-seg="phM:kim">Đo hướng bằng la bàn</button>' + ptCach('nha');
    S.phN = N.id;
    return `<div class="card"><div class="row"><span class="op">${D.nha.length > 1 ? `<select id="phN" aria-label="Chọn nhà">${D.nha.map(r => `<option value="${r.id}"${r.id === N.id ? ' selected' : ''}>${esc(r.ten)}</option>`).join('')}</select>` : `<span class="t">${esc(N.ten)}</span><span class="s">${N.kieu === 'cc' ? 'Chung cư' : 'Nhà đất'}, hướng ${ptSoDo(N.do)}${N.ud ? ' (ước lượng)' : ''}</span>`}</span><button class="btn" data-pt="nha:${N.id}">Sửa</button></div></div>` + `<div class="pt-seg">${seg('phT', [['tq', 'Tổng quan'], ['phong', 'Phòng'], ['ban', 'Tinh bàn'], ['kt', 'Kiểm tra']])}</div>` + PTN[S.phT](N) + ptCach('nha');
  },

  /* ================= Theo năm ================= */
  nam() {
    const nay = ptNamNay(); if (!S.phY) S.phY = ptTiet(nay + 1, 0) <= cong(T(), 45) ? nay + 1 : nay;
    const y = S.phY, P = ptPham(y), A = ptBay(ptSaoNam(y), true), lucN = ptLuc(T()), t = S.phTh >= 0 ? S.phTh : lucN.nam === y ? lucN.t : 0, M = ptBay(ptSaoThang(y, t), true), van = ptVan(y), N = ptNha(), h0 = N ? ptHuongDo(+N.do) : 0, tu = k => ptTiet(y, k), den = k => cong(k < 11 ? ptTiet(y, k + 1) : ptTiet(y + 1, 0), -1);
    const phong = c => N ? N.p.filter(r => r.c === c).map(r => ptNhaTen(r.l)) : [], dauM = c => [c === P.tt && 'Thái tuế', c === P.tp && 'Tuế phá', c === P.ts && 'Tam sát'].filter(Boolean), c0 = S.phO >= 0 ? S.phO : P.ngu, l0 = ptCung(c0), a0 = A[l0];
    const ky = [[P.ngu, 'Ngũ Hoàng', 'Chỗ cần để yên nhất trong năm. Tránh đục tường, đào đất, sửa lớn.'], [P.tt, 'Thái tuế', `Quanh ${P.ttDo}°. Dân gian tránh động thổ ở phía này, và tránh ngồi đối mặt với nó.`], [P.tp, 'Tuế phá', `Quanh ${P.tpDo}°, đối diện Thái tuế. Cũng tránh động thổ.`], [P.ts, 'Tam sát', 'Tránh ngồi quay lưng về phía này, tránh động thổ.'], [P.nhi, 'Nhị Hắc', 'Sao bệnh phù. Giữ thoáng, khô, sạch, nhất là phòng người lớn tuổi.']];
    const thuan = [van, ptSo9(van + 1), 8, 4].filter((s, i, a) => a.indexOf(s) === i).map(s => [ptKhu(A.indexOf(s)), s]), nang = Array.from({ length: 12 }, (_, k) => { const m = ptBay(ptSaoThang(y, k), true); return [k, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(l => [2, 5].includes(m[l]) && [2, 5].includes(A[l])).map(ptKhu)]; }).filter(x => x[1].length);
    return `<div class="seg">${[nay, nay + 1].map(n => `<button data-pt="nam:${n}" class="${n === y ? 'on' : ''}" aria-pressed="${n === y}">${htTen(n)} ${n}</button>`).join('')}</div><p class="loi">Từ ${dmy(tu(0))} tới ${dmy(den(11))}. Phong thủy đổi năm ở Lập xuân, không phải ở Tết.</p>
<div class="doi"><div><section class="card pad">${N ? `<p class="pt-tt">Mặt tiền ${esc(N.ten)}, nhìn ra ${HUONG8[h0]}</p>` : '<p class="pt-tt">Bắc ở trên</p>'}${ptLuoi(h0, c => { const l = ptCung(c), a = A[l], k = a === 5 || a === 2 ? 'no' : ptKhi(a, van)[0] > 0 || a === 4 || a === 8 ? 'ok' : ''; return ptO(c, k, `<small>${c === 8 ? 'Giữa' : HUONG8[c]}</small><b>${a}</b>`, `<small>tháng: sao ${M[l]}</small>${dauM(c).map(s => `<em>${s}</em>`).join('')}`); })}<label for="phTh">Sao tháng</label><select id="phTh">${Array.from({ length: 12 }, (_, k) => `<option value="${k}"${k === t ? ' selected' : ''}>${dmy(tu(k))} tới ${dmy(den(k))}</option>`).join('')}</select></section>
<section class="card pad"><h2 class="xt">${ptKhuTen(c0)}: sao ${a0} ${PT_SAO[a0][0]}</h2><p>${ptHoa(ptKhi(a0, van)[0] > 0 ? PT_SAO[a0][1] : a0 === 4 || a0 === 8 ? PT_SAO[a0][1] : PT_SAO[a0][2])}.</p><p class="s"><b>Nên:</b> ${PT_SAO[a0][3]}</p><p class="s"><b>Lưu ý:</b> ${PT_SAO[a0][4]}</p>${phong(c0).length ? `<p class="s"><b>Nhà bạn:</b> ${phong(c0).join(', ')}.</p>` : ''}</section></div>
<div><h2>Chỗ nên để yên</h2>${the(ky.map(([c, t, l]) => `<div class="row"><span class="op"><span class="t">${t}: ${ptThuong(ptKhuTen(c)) === 'giữa nhà' ? 'giữa nhà' : HUONG8[c]}</span><span class="s">${l}${phong(c).length ? ' Nhà bạn: ' + phong(c).join(', ').toLowerCase() + '.' : ''}</span></span></div>`).join(''))}
<h2>Chỗ nên dùng nhiều</h2>${the(thuan.map(([c, s]) => `<div class="row"><span class="op"><span class="t">${ptKhuTen(c)}: ${PT_SAO[s][0]}</span><span class="s">${ptHoa(PT_SAO[s][1])}. ${PT_SAO[s][3]}</span></span></div>`).join(''))}
${nang.length ? `<section class="card pad vl-ct"><details><summary>Tháng sao 2, 5 chồng nhau</summary>${nang.map(([k, C]) => `<p class="s"><b>${dmy(tu(k))} tới ${dmy(den(k))}:</b> ${C.map(ptKhuTen).join(', ')}</p>`).join('')}<p class="s">Nếu định khoan đục ở các khu này, nên chọn tháng khác.</p></details></section>` : ''}
<h2>Tuổi với năm ${htTen(y)}</h2>${vlNguoi().length ? the(vlNguoi().map(p => { const R = ptTuoiNam(p.c, y); return `<div class="row"><span class="op"><span class="t">${p.id === 'toi' ? 'Bạn' : esc(p.ten)}, tuổi ${CHI[p.c]}</span><span class="s">${R.length ? R.map(r => r[0] + ': ' + r[1]).join('. ') + '.' : 'Không phạm, không hợp đặc biệt.'}</span></span>${R.length ? ptTag(R.some(r => r[2] === 'no') ? 'no' : 'ok', R.some(r => r[2] === 'no') ? 'Dè chừng' : 'Thuận') : ''}</div>`; }).join('')) : trong('Chưa có ai có năm sinh.')}</div></div>` + ptCach('nam');
  },

  /* ================= Thước Lỗ Ban ================= */
  lo() {
    const R = PT_THUOC[S.phK], HAY = [69, 72, 81, 82, 88, 89, 106, 108, 126, 133, 147, 153, 156, 162, 176, 190, 212, 217, 232, 236, 255].filter(x => ptLo('rong', x).tot);
    return `<div class="seg">${Object.keys(PT_THUOC).map(k => `<button data-pt="thuoc:${k}" class="${k === S.phK ? 'on' : ''}" aria-pressed="${k === S.phK}">${{ rong: 'Cửa', dac: 'Bếp, tủ', tho: 'Bàn thờ' }[k]}</button>`).join('')}</div>
<div class="doi"><div><section class="card pad"><p class="xt"><b>Thước ${R.ten}</b></p><p class="s">${R.dung}. ${R.do}</p><label for="phSo">Kích thước, tính bằng cm</label><input id="phSo" type="text" inputmode="text" autocomplete="off" maxlength="80" value="${esc(S.phSo)}" placeholder="Ví dụ 81; 212"><p class="hint">Nhập nhiều số thì cách nhau bằng dấu chấm phẩy.</p></section><div id="phLo">${ptLoKq()}</div></div>
<div>${S.phK === 'rong' ? `<h2>Cỡ lọt lòng hay gặp, đều ở cung tốt</h2><div class="chips">${HAY.map(x => `<button data-pt="so:${x}">${x}</button>`).join('')}</div>` : ''}<h2>Các cung của thước</h2><div class="card">${R.L.map((c, i) => `<div class="row"><span class="op"><span class="t">${c[0]}</span><span class="s">${ptHoa(c[3])}${c[2].length ? '. Gồm: ' + c[2].join(', ').toLowerCase() : ''}</span></span>${ptTag(c[1] ? 'ok' : 'no', c[1] ? 'Tốt' : 'Xấu')}</div>`).join('')}</div></div></div>` + ptCach('lo');
  },

  /* ================= La bàn ================= */
  kim() {
    const L = S.phDo, tb = ptTb(L), x = tb && ptSon(tb.d), q = ptMinh().y ? ptQ(ptMinh()) : null, u = tb && q && ptDu(q, x.h);
    return `<div class="doi"><div><section class="card pad pt-kim"><b id="ptSo">–</b><span id="ptTen" class="s">Chưa bật la bàn</span><div class="pt-xoay"><i></i><div id="ptDia">${ptTron(null)}</div></div><p id="ptLoi" class="s" role="status"></p><div class="hai"><button class="btn${ptKim.bat ? '' : ' main'}" data-pt="bat">${ptKim.bat ? 'Tắt la bàn' : 'Bật la bàn'}</button><button class="btn${ptKim.bat ? ' main' : ''}" data-pt="chot">Chốt số này</button></div></section>
<section class="card pad"><label for="phTay" style="margin-top:0">Hoặc nhập số đo bằng la bàn khác, tính bằng độ</label><div class="hai"><input id="phTay" type="text" inputmode="decimal" autocomplete="off" maxlength="6" placeholder="Ví dụ 178" value="${esc(S.phTay)}"><button class="btn" data-pt="tay">Thêm số đo</button></div></section></div>
<div>${tb ? kqTo('Hướng trung bình của ' + L.length + ' lần đo', ptSoDo(tb.d), `${HUONG8[x.h]}, sơn ${x.ten}`, [['Tọa', PT_SON[(x.s + 12) % 24]], ['Với bạn', u ? u[0] : 'Chưa có năm sinh']]) + `<section class="card pad"><div class="chips">${L.map((d, i) => `<button data-pt="boDo:${i}" aria-label="Bỏ số đo ${ptSoDo(d)}">${ptSoDo(d)} ×</button>`).join('')}</div>${tb.xa > 4 ? `<p class="er">Các lần đo lệch nhau tới ${nf(tb.xa, 1)} độ. Có thể gần sắt thép hoặc đồ điện, nên đổi chỗ và đo lại.</p>` : L.length < 3 ? '<p class="s">Nên đo ít nhất ba lần ở ba chỗ khác nhau.</p>' : '<p class="s">Các lần đo khá khớp nhau.</p>'}${ptCanhBao(x)}</section><button class="btn main full" data-pt="dungDo">${ptNha() ? 'Dùng cho ' + esc(ptNha().ten) : 'Thêm nhà với hướng này'}</button>` : ''}
<h2>Cách đo cho đúng</h2><section class="card pad"><ol class="vk-b"><li>Đứng ở giữa cửa chính, lưng vào trong, mặt nhìn thẳng ra ngoài. Chung cư thường đo ở ban công hoặc mặt thoáng lớn nhất.</li><li>Cầm điện thoại nằm ngang, cạnh trên chỉ ra ngoài, vuông góc với mặt cửa.</li><li>Tháo ốp có nam châm. Đứng xa cửa sắt, ô tô, tủ điện.</li><li>Đo ở ba chỗ: ngay cửa, lùi vào một mét, bước ra ngoài một mét.</li><li>Điện thoại báo lệch thì vẽ số 8 trong không khí vài lần rồi đo lại.</li></ol><p class="s">La bàn điện thoại có thể lệch vài độ. Trước khi xây nhà nên đo lại bằng la bàn chuyên dụng.</p></section></div></div>` + ptCach('kim');
  }
};
const ptCanhBao = H => H.ranh === 2 ? `<p class="er">Chỉ cách ranh giữa hai hướng ${HUONG8[H.h]} và ${HUONG8[Math.floor(H.ke / 3)]} ${nf(7.5 - Math.abs(H.lech), 1)} độ. Lệch chút là đổi cả kết quả, sách gọi là đại không vong. Nên đo lại thật kỹ.</p>` : H.ranh ? `<p class="s">Sát ranh giữa sơn ${H.ten} và ${PT_SON[H.ke]}, sách gọi là tiểu không vong. Nên đo lại cho chắc.</p>` : H.kiem ? `<p class="s">Lệch tim sơn ${H.ten} ${nf(Math.abs(H.lech), 1)} độ về phía ${PT_SON[H.ke]}, gọi là kiêm hướng. Tinh bàn phải dùng sao thay.</p>` : '';

/* ---- Các mục của một nhà ---- */
const PTN = {
  tq(N) {
    const H = ptSon(+N.do), q = ptQ(N.chu), u = ptDu(q, H.h), toa = mod(H.h + 4, 8), dongT = [0, 2, 3, 4].includes(toa), hop = dongT === ptDong(q), B = N.nam && ptBan(ptVan(+N.nam), +N.do), V = ptViec(N);
    return `<div class="doi"><div>${kqTo('Nhà nhìn ra', HUONG8[H.h], `Tọa ${PT_SON[(H.s + 12) % 24]} hướng ${H.ten}, ${ptSoDo(+N.do)}`, [['Với chủ nhà', u[0]], [dongT ? 'Đông tứ trạch' : 'Tây tứ trạch', hop ? 'Hợp nhóm chủ nhà' : 'Khác nhóm chủ nhà'], ...(B ? [['Vận của nhà', B.van + ' (' + ptVanNam(B.van) + ')'], ['Cách cục', PT_CACH[B.cach][0]]] : [])])}
${N.ud ? '<p class="hint">Hướng đang là ước lượng, nên kết quả tám hướng dùng được, còn tinh bàn chưa chắc. Đo lại ở mục La bàn.</p>' : H.ranh || H.kiem ? `<section class="card pad">${ptCanhBao(H)}</section>` : ''}
<section class="card pad"><p class="pt-tt">Mặt tiền</p>${ptLuoi(H.h, c => { const d = c < 8 && ptDu(q, c), P = N.p.filter(r => r.c === c); return `<button data-pt="khu:${c}" class="${d ? d[1] ? 'ok' : 'no' : ''}"><small>${c === 8 ? 'Giữa nhà' : HUONG8[c]}</small>${P.length ? P.map(r => `<b class="pt-p">${ptNhaTen(r.l)}</b>`).join('') : '<b class="pt-p pt-0">+</b>'}<small>${d ? d[0] : ''}</small></button>`; })}<p class="pt-tt">Lưng nhà</p><p class="hint">Xanh, đỏ là khu tốt, khu nên tránh theo tuổi chủ nhà. Chạm một khu để thêm phòng.</p></section></div>
<div><h2>Nên làm trước</h2>${V.length ? the(V.slice(0, 6).map(([t, l, k]) => `<div class="row"><span class="op"><span class="t">${t}</span><span class="s">${l}</span></span>${ptTag(k === 't' ? '' : 'goi', k === 't' ? 'Thực tế' : 'Phong thủy')}</div>`).join('')) : trong(N.p.length ? 'Chưa thấy chỗ nào cần chỉnh gấp.' : 'Thêm vài phòng hoặc làm phần Kiểm tra, app sẽ xếp việc nên làm trước ở đây.')}
<h2>Hướng nhà với chủ nhà</h2><section class="card pad"><p class="xt">${HUONG8[H.h]} là hướng <b>${u[0]}</b> của ${esc(ptCua(N.chu))}: ${PT_DU[u[0]][0]}.</p>${u[1] ? '' : `<p class="s">Hướng nhà không hợp thì chưa cần đổi nhà. Cách hay dùng: đặt giường, bàn làm việc và hướng bếp về ${ptTot(q).slice(0, 3).map(x => HUONG8[x[1]]).join(', ')}, và giữ lối vào sáng, thoáng.</p>`}${B ? `<p class="s"><b>${PT_CACH[B.cach][0]}.</b> ${PT_CACH[B.cach][1]}</p>` : '<p class="s">Thêm năm vào ở để lập tinh bàn.</p>'}</section>${N.ghichu ? `<h2>Ghi chú</h2><section class="card pad haidong">${esc(N.ghichu)}</section>` : ''}<button class="btn full" data-pt="chepNha">Chép bản tóm tắt</button></div></div>`;
  },
  phong(N) {
    const van = ptVanNay(), co = new Set(N.p.map(r => r.l)), thieu = Object.keys(PT_PHONG).filter(l => !co.has(l) && l !== 'cua'), MUC = [['no', 'Nên xem lại'], ['', 'Tạm được'], ['ok', 'Hợp']];
    return `<div class="doi"><div>${N.p.length ? the(N.p.map(r => { const x = ptXet(ptSoN(N), r, van, r.ai); return `<button class="row nutd" data-pt="xemP:${r.id}"><span class="op"><span class="t">${ptNhaTen(r.l)}${r.ai ? ' của ' + esc(ptCua(r.ai)) : ''}</span><span class="s">${ptKhuTen(r.c)}${r.h >= 0 && PT_PHONG[r.l].h ? ', ' + ptThuong(PT_PHONG[r.l].h) + ' ' + HUONG8[r.h] : ''}</span></span>${ptTag(...MUC[x.muc])}</button>`; }).join('')) : trong('Chưa có phòng nào. Thêm cửa chính, bếp, phòng ngủ trước vì ba chỗ này sách coi trọng nhất.')}<button class="btn main full" data-pt="phong:">Thêm phòng hoặc món đồ</button><p class="hint">Chạm một dòng để xem vì sao. Mức hợp do app cộng từ các lý do, sách không cho điểm.</p></div>
<div>${thieu.length ? `<h2>Nếu sắp xếp mới</h2>${the(thieu.map(l => { const G = ptGoiY(ptSoN(N), l, van); return `<div class="row"><span class="op"><span class="t">${ptNhaTen(l)}</span><span class="s">${G.length ? 'Nên đặt ở ' + G.map(x => HUONG8[x[0]]).join(', ') : 'Không có khu nào trội hẳn, chọn theo công năng.'}</span></span></div>`; }).join(''))}<p class="hint">Tính theo tuổi chủ nhà${N.nam ? ' và tinh bàn' : ''}. Mặt bằng thật, ánh sáng, đường ống vẫn nên xét trước.</p>` : ''}</div></div>`;
  },
  ban(N) {
    if (!N.nam) return trong('Cần năm vào ở, hoặc năm sửa lớn gần nhất, để biết nhà thuộc vận nào.') + `<button class="btn main full" data-pt="nha:${N.id}">Thêm năm</button>`;
    const B = ptBan(ptVan(+N.nam), +N.do), van = ptVanNay(), c = S.phO >= 0 ? S.phO : B.H.h, l = ptCung(c), s = B.S[l], w = B.W[l], a = ptKhi(s, van), b = ptKhi(w, van), cap = PT_CAP[Math.min(s, w) + '' + Math.max(s, w)], thuan = a[0] + b[0] > 0 && a[0] > -2 && b[0] > -2, can = ptCan(s, w), P = N.p.filter(r => r.c === c).map(r => ptNhaTen(r.l)), chu = k => k > 0 ? 'ok' : k < 0 ? 'no' : '';
    return `<div class="doi"><div><section class="card pad"><p class="pt-tt">Mặt tiền, nhìn ra ${HUONG8[B.H.h]}</p>${ptLuoi(B.H.h, i => { const k = ptCung(i), x = ptKhi(B.S[k], van)[0], y = ptKhi(B.W[k], van)[0]; return ptO(i, 'pt-b', `<small>${i === 8 ? 'Giữa' : HUONG8[i]}</small><span class="pt-2"><b class="${chu(x)}">${B.S[k]}</b><b class="${chu(y)}">${B.W[k]}</b></span>`, `<small>vận tinh ${B.V[k]}</small>`); })}<p class="pt-tt">Lưng nhà</p><p class="hint">Số bên trái là sơn tinh, lo sức khỏe và người ở. Số bên phải là hướng tinh, lo tiền bạc và đi lại. Xanh là đang vượng hoặc sắp vượng trong vận ${van}, đỏ là suy.</p></section></div>
<div><section class="card pad"><h2 class="xt">${ptKhuTen(c)}: ${s} và ${w}${cap[0] ? ', ' + cap[0] : ''}</h2><p class="s"><b>Sơn tinh ${s} ${PT_SAO[s][0]}:</b> ${a[1]}, ${PT_SAO[s][a[0] > 0 ? 1 : 2]}.</p><p class="s"><b>Hướng tinh ${w} ${PT_SAO[w][0]}:</b> ${b[1]}, ${PT_SAO[w][b[0] > 0 ? 1 : 2]}.</p><p><b>Hai sao đi cùng:</b> ${thuan ? cap[1] : cap[2]}.</p>${can ? `<p class="s"><b>Cân lại:</b> thêm chút hành ${can} (${PT_VAT[can][0]}).</p>` : ''}<p class="s"><b>Dùng khu này:</b> ${b[0] > 0 && a[0] > 0 ? 'hợp cả cửa, phòng khách lẫn phòng ngủ.' : b[0] > 0 ? 'hợp cửa, phòng khách, bàn làm việc; nên thoáng, có người đi lại.' : a[0] > 0 ? 'hợp phòng ngủ; nên yên tĩnh, có tường hoặc tủ cao.' : 'hợp kho, chỗ giặt, nhà vệ sinh; nếu là phòng ở thì giữ sạch và sáng.'}</p>${P.length ? `<p class="s"><b>Đang là:</b> ${P.join(', ').toLowerCase()}.</p>` : ''}</section>
<h2>Cách cục</h2>${the([PT_CACH[B.cach], ...B.G.map(k => PT_CUC[k])].map(x => `<div class="row"><span class="op"><span class="t">${x[0]}</span><span class="s">${x[1]}</span></span>${x[2] ? ptTag(ptDau(x[2]), x[2] > 0 ? 'Tốt' : 'Kém') : ''}</div>`).join(''))}${B.van !== van ? `<p class="hint">Nhà thuộc vận ${B.van} (${ptVanNam(B.van)}), nay đã sang vận ${van}. Cách cục trên mạnh nhất trong vận ${B.van}; hiện nên xem khí từng khu.</p>` : ''}${ptCanhBao(B.H)}<section class="card pad vl-ct"><details><summary>Nhà cũ, khi nào tính vận mới</summary><p class="s">Các trang ghi khác nhau. Nơi lấy năm xây xong, nơi lấy năm dọn vào ở, nơi đổi vận khi sửa lớn như thay mái, thay cửa chính hoặc bỏ trống lâu. App dùng năm bạn nhập, nên có thể đổi năm để so hai trường hợp.</p></details></section></div></div>`;
  },
  kt(N) {
    const A = PT_KT.flatMap(x => x[1]), d = A.filter(x => N.kt[x[0]] === 'd').length, c = A.filter(x => N.kt[x[0]] === 'c').length;
    return `<p class="loi">${d + c ? `Đã xem ${d + c}/${A.length} điều, ${c ? c + ' điều chưa đạt.' : 'chưa có điều nào phải sửa.'}` : `${A.length} điều, đi một vòng quanh nhà và đánh dấu.`}</p><div class="bar"><i style="width:${100 * (d + c) / A.length}%"></i></div>${PT_KT.map(([t, L], g) => { const x = L.filter(q => N.kt[q[0]]).length, y = L.filter(q => N.kt[q[0]] === 'c').length, mo = S.phG === g; return `<section class="card pt-g"><button class="row nutd" data-pt="nhom:${g}" aria-expanded="${mo}"><span class="op"><span class="t">${t}</span><span class="s">Đã xem ${x}/${L.length}${y ? ', ' + y + ' chưa đạt' : ''}</span></span>${ic(mo ? 'x' : 'right')}</button>${mo ? `<div class="pt-kt">${L.map(([m, n, v, s, k]) => `<div class="pt-d"><p><b>${n}</b><span class="s">${v} ${k === 'q' ? '<i>Quan niệm, không có lý do thực tế rõ.</i>' : ''}</span></p>${N.kt[m] === 'c' ? `<p class="pt-sua">${s}</p>` : ''}<div class="pt-n"><button data-pt="kt:${m}:d" class="${N.kt[m] === 'd' ? 'ok' : ''}" aria-pressed="${N.kt[m] === 'd'}">Đạt</button><button data-pt="kt:${m}:c" class="${N.kt[m] === 'c' ? 'no' : ''}" aria-pressed="${N.kt[m] === 'c'}">Chưa</button></div></div>`).join('')}</div>` : ''}</section>`; }).join('')}`;
  }
};
const ptGon = o => o && { id: o.id, ten: o.ten || '', y: o.y, g: o.g };
const ptSoN = N => ({ ...N, do: +N.do, nam: +N.nam || 0 });
/* Việc nên làm trước: điều thực tế chưa đạt, chỗ kiêng của năm trùng phòng hay dùng, rồi phòng chưa hợp */
function ptViec(N) {
  const van = ptVanNay(), y = ptNamNay(), L = [], KT = PT_KT.flatMap(x => x[1]).filter(x => N.kt[x[0]] === 'c');
  KT.filter(x => x[4] === 't').forEach(x => L.push([x[3].split('.')[0], 'Vì chưa đạt: ' + ptThuong(x[1]) + '.', 't']));
  const P = ptPham(y), ng = N.p.filter(r => r.c === P.ngu && !['wc', 'kho'].includes(r.l)); if (ng.length) L.push([`Không đục phá ở ${ptKhuTen(P.ngu)} tới ${dmy(cong(ptTiet(y + 1, 0), -1))}`, `Ngũ Hoàng năm nay nằm ở ${ng.map(r => ptNhaTen(r.l).toLowerCase()).join(', ')}.`, 'q']);
  N.p.map(r => [r, ptXet(ptSoN(N), r, van, r.ai)]).filter(x => x[1].muc === 0).sort((a, b) => a[1].d - b[1].d).forEach(([r, x]) => { const P = PT_PHONG[r.l], h = x.L.find(z => z[1] === 'Hướng' && z[0] < 0), q = ptQ(r.ai || N.chu); L.push([h && r.l !== 'cua' ? `Xoay ${r.l === 'ngu' ? 'giường' : P.ten.toLowerCase()}${r.ai ? ' của ' + esc(ptCua(r.ai)) : ''}: ${ptThuong(P.h)} ${ptHoac(ptTot(q).slice(0, 3).map(t => HUONG8[t[1]]))}` : `Xem lại ${P.ten.toLowerCase()} ở ${ptKhuTen(r.c)}`, (h || x.L.find(z => z[0] < 0) || ['', '', ''])[2], 'q']); });
  KT.filter(x => x[4] === 'q').forEach(x => L.push([x[3].split('.')[0], 'Vì chưa đạt: ' + ptThuong(x[1]) + '.', 'q']));
  return L;
}
/* ---- Lỗ Ban ---- */
function ptLoKq() {
  const A = S.phSo.split(/[;\n]|,\s+/).map(s => so(s, 1)).filter(x => x > 0 && x <= 2000).slice(0, 6), k = S.phK; if (!A.length) return trong('Nhập số từ 0,1 tới 2.000 cm.');
  return A.map(x => { const r = ptLo(k, x), n = r.R.L.length, G = ptLoKhoang(k, Math.max(.1, x - 25), x + 25), duoi = G.filter(g => g[1] < x).pop(), tren = G.find(g => g[0] > x), khac = Object.keys(PT_THUOC).filter(z => z !== k).map(z => [PT_THUOC[z].ten, ptLo(z, x)]);
    return `<section class="card pad pt-lo"><div class="pt-h"><b>${nf(x, 1)} cm</b>${ptTag(r.tot ? 'ok' : 'no', r.tot ? 'Cung tốt' : 'Cung xấu')}</div><p>${r.cung[0]}: ${r.cung[3]}${r.j >= 0 ? `. Cung nhỏ: ${r.cung[2][r.j].toLowerCase()}` : ''}.</p><div class="pt-t" style="--n:${n}" role="img" aria-label="Vị trí trên thước">${r.R.L.map((c, i) => `<i class="${c[1] ? 'ok' : 'no'}${i === r.i ? ' on' : ''}"></i>`).join('')}<b style="left:${(100 * r.v / r.R.dai).toFixed(1)}%"></b></div>${r.tot ? '' : `<p class="s">Số tốt gần nhất: ${[duoi && nf(duoi[1], 1) + ' (' + duoi[2] + ')', tren && nf(tren[0], 1) + ' (' + tren[2] + ')'].filter(Boolean).join(' hoặc ')} cm.</p>`}<p class="s">Khoảng tốt quanh đây: ${G.map(g => nf(g[0], 1) + '–' + nf(g[1], 1)).join('; ')} cm.</p><p class="s">Trên hai thước kia: ${khac.map(([t, z]) => `${t} là ${z.cung[0]} (${z.tot ? 'tốt' : 'xấu'})`).join(', ')}.</p></section>`; }).join('');
}
/* ---- La bàn của điện thoại ---- */
const ptKim = { bat: false, d: null, muon: 0 };
function ptTb(L) { if (!L.length) return null; const r = PI / 180, x = L.reduce((s, d) => s + Math.cos(d * r), 0), y = L.reduce((s, d) => s + Math.sin(d * r), 0), d = mod(Math.atan2(y, x) / r, 360), lech = L.map(z => mod(z - d + 180, 360) - 180); return { d: Math.round(d * 10) / 10 % 360, xa: Math.max(...lech) - Math.min(...lech) }; }
function ptNghe(e) {
  if (!$('ptDia')) return ptTat();
  let d = null; if (typeof e.webkitCompassHeading === 'number' && !(e.webkitCompassAccuracy < 0)) d = e.webkitCompassHeading; else if (e.absolute && e.alpha !== null) d = 360 - e.alpha; if (d === null) return;
  d = mod(d + ((screen.orientation && screen.orientation.angle) || 0), 360); ptKim.d = d; const H = ptSon(d);
  $('ptSo').textContent = Math.round(d) % 360 + '°'; $('ptTen').textContent = HUONG8[H.h] + ', sơn ' + H.ten; $('ptDia').style.transform = `rotate(${-d}deg)`;
  const ng = e.beta !== null && Math.max(Math.abs(e.beta), Math.abs(e.gamma)) > 20; $('ptLoi').textContent = ng ? 'Giữ điện thoại nằm ngang hơn.' : e.webkitCompassAccuracy > 15 ? 'La bàn đang kém chính xác, vẽ số 8 vài lần.' : '';
}
function ptTat() { ['deviceorientation', 'deviceorientationabsolute'].forEach(k => removeEventListener(k, ptNghe)); clearTimeout(ptKim.muon); ptKim.bat = false; ptKim.d = null; }

const ptCach = k => { const C = {
  ban: 'Cung phi tính theo năm âm lịch và giới tính, tám hướng theo phái Bát trạch. Có phái đổi năm ở Lập xuân, nên người sinh từ Tết tới Lập xuân, hoặc ngược lại, có thể ra cung khác.',
  nha: 'Khu và hướng xét theo Bát trạch với tuổi chủ nhà hoặc người dùng phòng. Tinh bàn theo huyền không phi tinh, phái Thẩm thị; lệch tim sơn quá 4,5 độ thì dùng sao thay, có nơi lấy 3 độ. Hướng bếp tính theo lưng người nấu. Chung cư lấy hướng ban công hay cửa căn hộ, hoặc cửa tòa nhà, hiện chưa thống nhất.',
  nam: 'Sao năm và sao tháng đổi theo tiết khí. Thái tuế, Tuế phá, Tam sát tính theo con giáp của năm. Tam sát có nguồn tính rộng ra hai bên thêm 15 tới 30 độ.',
  lo: 'Ba thước 52,2, 42,9 và 38,8 cm là ba loại đang lưu hành ở Việt Nam. Tên cung nhỏ mỗi nơi in hơi khác nhau. Độ rộng đủ đi lại và quy chuẩn xây dựng quan trọng hơn cung đẹp.',
  kim: 'Lấy trung bình các lần đo theo vòng tròn 360 độ. La bàn chỉ Bắc từ, bản đồ chỉ Bắc thật, hai số có thể chênh nhau một chút.' };
return `<section class="card pad vl-ct pt-c"><details><summary>Cách tính và độ tin cậy</summary><p class="s">${C[k]}</p>${'ban nha nam'.includes(k) ? '<p class="s">Hai phái Bát trạch và phi tinh có lúc nói ngược nhau. App ghi riêng từng phái để bạn tự cân.</p>' : ''}<p class="s">Một bài tổng quan năm 2023 xem 36 nghiên cứu và chưa kết luận được phong thủy có tác động lên con người: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10558748/" target="_blank" rel="noopener">PMC10558748</a>. Những điều gắn nhãn Thực tế có lý do riêng về gió, ánh sáng, an toàn.</p></details></section>`; };

U.ph = () => { if (ptKim.bat && S.phM !== 'kim') ptTat(); S.phC = ptMoi(S.phC); S.phD = ptMoi(S.phD); D.nha.forEach(N => { N.chu = ptMoi(N.chu); N.p.forEach(r => r.ai = ptMoi(r.ai)); }); return `<div class="chips pt-m0" role="group" aria-label="Mục phong thủy">${PT_MUC.map(([k, t]) => `<button data-seg="phM:${k}" class="${S.phM === k ? 'on' : ''}" aria-pressed="${S.phM === k}">${t}</button>`).join('')}</div>` + PTM[S.phM]() + TK; };

/* ---- Hộp thoại ---- */
function ptFormNha(id, moi) {
  const N = D.nha.find(r => r.id === id) || { id: '', ten: D.nha.length ? '' : 'Nhà đang ở', kieu: 'dat', do: '', ud: '', nam: '', chu: S.phC && S.phC.y ? S.phC : ptMinh(), ghichu: '' }, d = moi ?? N.do;
  hop(id ? 'Sửa nhà' : 'Thêm nhà', `<form id="ptF" novalidate data-id="${id || ''}"><label for="pnT">Tên nhà *</label><input id="pnT" maxlength="60" autocomplete="off" value="${esc(N.ten)}"><label for="pnK">Loại nhà</label><select id="pnK"><option value="dat">Nhà đất</option><option value="cc"${N.kieu === 'cc' ? ' selected' : ''}>Chung cư</option></select>
<label for="pnD">Hướng nhà, tính bằng độ (0 tới 360) *</label><input id="pnD" type="text" inputmode="decimal" maxlength="6" autocomplete="off" placeholder="Ví dụ 178" value="${d === '' ? '' : nf(+d, 1)}"><input type="hidden" id="pnU" value="${moi === undefined ? N.ud || '' : ''}"><p class="hint">Đo theo hướng nhìn từ trong nhà ra. Chung cư thường lấy mặt ban công. Chưa có la bàn thì chọn hướng gần đúng:</p><div class="chips" id="pnH">${HUONG8.map((t, h) => `<button type="button" data-pt="gan:${h}">${t}</button>`).join('')}</div>
<label for="pnN">Năm vào ở, hoặc năm sửa lớn gần nhất</label><input id="pnN" type="number" inputmode="numeric" min="1864" max="2099" placeholder="Để trống nếu chưa rõ" value="${N.nam}"><p class="hint">Vào ở từ tháng 1 tới trước Lập xuân (khoảng 4/2) thì ghi năm trước.</p>${ptNguoi('pu', N.chu.y ? N.chu : null, 'Chủ nhà')}
<label for="pnC">Ghi chú</label><textarea id="pnC" maxlength="2000">${esc(N.ghichu || '')}</textarea><p class="er" id="er" role="alert"></p><button class="btn main full">Lưu</button>${id ? '<button type="button" class="btn del full" data-pt="xoaN">Xóa nhà này</button>' : ''}</form>`);
}
function ptFormPhong(id, c) {
  const N = ptNha(), r = N.p.find(x => x.id === id) || { l: ['cua', 'bep', 'ngu', 'lam', 'khach', 'tho', 'wc'].find(l => !N.p.some(x => x.l === l)) || 'ngu', c: c ?? '', h: -1, ai: null };
  hop(id ? 'Sửa phòng' : 'Thêm phòng hoặc món đồ', `<form id="ptP" novalidate data-id="${id || ''}"><label for="ppL">Phòng hoặc món đồ</label><select id="ppL">${Object.keys(PT_PHONG).map(l => `<option value="${l}"${l === r.l ? ' selected' : ''}>${ptNhaTen(l)}</option>`).join('')}</select><label for="ppC">Nằm ở khu nào của nhà *</label><select id="ppC"><option value="">Chọn khu</option>${[...HUONG8.keys(), 8].map(i => `<option value="${i}"${i === r.c ? ' selected' : ''}>${ptKhuTen(i)}</option>`).join('')}</select><p class="hint">Đứng giữa nhà, chỉ la bàn về phía phòng đó là ra khu.</p>
<div id="ppHo"><label for="ppH" id="ppHn">Hướng</label><select id="ppH"><option value="-1">Chưa rõ</option>${HUONG8.map((t, i) => `<option value="${i}"${i === r.h ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div id="ppAo">${ptNguoi('pa', r.ai, 'Người dùng', 'Tính theo chủ nhà')}</div><p class="er" id="er" role="alert"></p><button class="btn main full">Lưu</button>${id ? '<button type="button" class="btn del full" data-pt="xoaP">Xóa</button>' : ''}</form>`);
  ptLoai();
}
function ptLoai() { const P = PT_PHONG[$('ppL').value], cua = $('ppL').value === 'cua'; $('ppHo').hidden = !P.h; $('ppHn').textContent = P.h || 'Hướng'; $('ppAo').hidden = !P.ai; if (cua && $('ppH').value === '-1') $('ppH').value = ptHuongDo(+ptNha().do); }
function ptXemPhong(id) {
  const N = ptNha(), r = N.p.find(x => x.id === id); if (!r) return; const van = ptVanNay(), x = ptXet(ptSoN(N), r, van, r.ai), P = PT_PHONG[r.l], tong = k => x.L.filter(z => k.includes(z[1])).reduce((s, z) => s + z[0], 0), bt = tong(['Khu', 'Hướng']), fs = tong(['Phi tinh']), G = ptGoiY(ptSoN(N), r.l, van, r.ai).filter(g => g[0] !== r.c && g[1].d > ptXet(ptSoN(N), { ...r, h: -1 }, van, r.ai).d), q = ptQ(r.ai || N.chu);
  hop(P.ten + ', ' + ptKhuTen(r.c), `<p>${ptTag(...[['no', 'Nên xem lại'], ['', 'Tạm được'], ['ok', 'Hợp']][x.muc])}</p>${x.L.length ? the(x.L.map(([d, k, s]) => `<div class="row"><span class="op"><span class="t">${k}</span><span class="s">${esc(s)}</span></span>${ptTag(ptDau(d), d > 0 ? 'Thuận' : d < 0 ? 'Nghịch' : 'Vừa')}</div>`).join('')) : trong('Thêm năm vào ở để xét thêm theo tinh bàn.')}
${bt * fs < 0 ? `<p class="hint">Ở đây hai phái nói ngược nhau: Bát trạch coi là ${bt > 0 ? 'tốt' : 'kém'}, phi tinh coi là ${fs > 0 ? 'tốt' : 'kém'}. Không có cách nào chứng minh bên nào đúng.</p>` : ''}${P.h && r.l !== 'cua' ? `<h2>Hướng nên quay</h2><p>${P.h} ${ptTot(q).slice(0, 3).map(t => HUONG8[t[1]] + ' (' + t[0].toLowerCase() + ')').join(', ')}.</p>` : ''}${G.length ? `<h2>Khu hợp hơn</h2><p>${G.map(g => HUONG8[g[0]]).join(', ')}. Chỉ nên nghĩ tới khi sắp xếp lại hoặc sửa nhà.</p>` : ''}<button class="btn full" data-pt="phong:${id}">Sửa</button>`);
}
const ptDoi = (f, c) => { const N = ptNha(), g = luiLai(); f(N); luu(); if ($('dlg').open) $('dlg').close(); ve(1); if (c) bao(c, g); };
const PTA = {
  o(c) { S.phO = S.phO === +c ? -1 : +c; ve(1); }, nguoi(k) { ptFormNguoi(k); }, boD() { S.phD = null; $('dlg').close(); ve(1); }, nam(y) { Object.assign(S, { phY: +y, phTh: -1, phO: -1 }); ve(1); },
  thuoc(k) { S.phK = k; ve(1); }, so(x) { S.phSo = x; ve(1); $('phLo').scrollIntoView({ block: 'nearest' }); },
  nha(id) { ptFormNha(id); }, phong(id) { ptFormPhong(id); }, khu(c) { const N = ptNha(), P = N.p.filter(r => r.c === +c); P.length === 1 ? ptXemPhong(P[0].id) : P.length ? hop(ptKhuTen(+c), the(P.map(r => `<button class="row nutd" data-pt="xemP:${r.id}"><span class="op"><span class="t">${ptNhaTen(r.l)}</span></span></button>`).join('')) + `<button class="btn full" data-pt="themO:${c}">Thêm vào khu này</button>`) : ptFormPhong('', +c); }, themO(c) { ptFormPhong('', +c); }, xemP(id) { ptXemPhong(id); },
  nhom(g) { S.phG = S.phG === +g ? -1 : +g; ve(1); },
  kt(m, v) { const N = ptNha(); N.kt = { ...N.kt }; if (N.kt[m] === v) delete N.kt[m]; else N.kt[m] = v; luu(); ve(1); },
  xoaN() { const id = $('ptF').dataset.id, g = luiLai(); D.nha = D.nha.filter(r => r.id !== id); S.phN = ''; luu(); $('dlg').close(); ve(1); bao('Đã xóa nhà.', g); }, xoaP() { const id = $('ptP').dataset.id; ptDoi(N => N.p = N.p.filter(r => r.id !== id), 'Đã xóa.'); },
  gan(h) { $('pnD').value = h * 45; $('pnU').value = '1'; $('pnH').querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === +h)); },
  chepNha() {
    const N = ptNha(), H = ptSon(+N.do), q = ptQ(N.chu), B = N.nam && ptBan(ptVan(+N.nam), +N.do), van = ptVanNay(), M = ['nên xem lại', 'tạm được', 'hợp'];
    chep([`${N.ten}: tọa ${PT_SON[(H.s + 12) % 24]} hướng ${H.ten}, ${ptSoDo(+N.do)} (${HUONG8[H.h]})`, `Chủ nhà ${htTen(N.chu.y)}, cung ${q[0]}; hướng nhà là ${ptDu(q, H.h)[0]}`, ...(B ? [`Vận ${B.van}, ${PT_CACH[B.cach][0].toLowerCase()}`] : []), ...N.p.map(r => { const x = ptXet(ptSoN(N), r, van, r.ai); return `- ${ptNhaTen(r.l)}, ${ptKhuTen(r.c)}: ${M[x.muc]}. ${x.L.map(z => z[2]).join(' ')}`; }), ...(ptViec(N).length ? ['Nên làm trước:', ...ptViec(N).slice(0, 6).map(v => '- ' + v[0])] : [])].join('\n'));
  },
  async bat() {
    if (ptKim.bat) { ptTat(); return ve(1); }
    const E = window.DeviceOrientationEvent; if (!E) return bao('Máy này không có la bàn. Hãy nhập số đo bằng tay.');
    try { if (E.requestPermission && await E.requestPermission() !== 'granted') return bao('Chưa được phép dùng cảm biến. Hãy nhập số đo bằng tay.'); } catch (e) { return bao('Trình duyệt không cho dùng la bàn ở đây. Hãy nhập số đo bằng tay.'); }
    ptKim.bat = true; ve(1); addEventListener('ontouchstart' in window && 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation', ptNghe);
    ptKim.muon = setTimeout(() => { if (ptKim.bat && ptKim.d === null) { ptTat(); if (S.tab === 'ich' && S.ich === 'ph' && S.phM === 'kim') ve(1); bao('Không nhận được số đo từ la bàn. Hãy nhập bằng tay.'); } }, 4000);
  },
  chot() { if (ptKim.d === null) return bao('La bàn chưa có số. Bật la bàn hoặc nhập tay.'); S.phDo = [...S.phDo, Math.round(ptKim.d * 10) / 10 % 360].slice(-9); ve(1); },
  tay() { const d = so($('phTay').value, 1); if (!$('phTay').value.trim() || !(d >= 0 && d <= 360)) return bao('Nhập số từ 0 tới 360.'); S.phDo = [...S.phDo, d % 360].slice(-9); S.phTay = ''; ve(1); },
  boDo(i) { S.phDo = S.phDo.filter((_, j) => j !== +i); ve(1); }, dungDo() { const N = ptNha(); S.phM = 'nha'; ve(); ptFormNha(N ? N.id : '', ptTb(S.phDo).d); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-pt]'); if (!b) return; const [k, ...x] = b.dataset.pt.split(':'); PTA[k](...x); });
document.addEventListener('input', e => { if (e.target.id === 'phSo') { S.phSo = e.target.value; $('phLo').innerHTML = ptLoKq(); } if (e.target.id === 'phTay') S.phTay = e.target.value; if (e.target.id === 'pnD') { $('pnU').value = ''; $('pnH').querySelectorAll('.on').forEach(b => b.classList.remove('on')); } });
document.addEventListener('change', e => {
  const x = e.target;
  if (x.dataset.ptn) return ptHien(x.dataset.ptn);
  if (x.id === 'ppL') return ptLoai(); if (x.id === 'phN') { S.phN = x.value; S.phO = -1; } else if (x.id === 'phTh') S.phTh = +x.value; else return; ve(1);
});
document.addEventListener('submit', e => {
  const i = e.target.id, loi = (c, o) => { $('er').textContent = c; $(o).focus(); }; if (!['ptF', 'ptP', 'ptC'].includes(i)) return; const id = e.target.dataset.id;
  if (i === 'ptC') { const k = e.target.dataset.k, C = ptDocNguoi('pc', S[k]); if (C.loi) return loi(C.loi, C.c); if (!C.o) return loi('Hãy chọn một người.', 'pci'); const n = D.ng.length; C.luu(); luu(); S[k] = C.o; $('dlg').close(); ve(1); return D.ng.length > n ? bao('Đã thêm ' + C.o.ten + ' vào Người quen.') : undefined; }
  if (i === 'ptF') {
    const ten = $('pnT').value.trim(), d = so($('pnD').value, 1), nam = $('pnN').value.trim(), cu = D.nha.find(r => r.id === id), C = ptDocNguoi('pu', cu ? cu.chu : S.phC); if (!ten) return loi('Hãy đặt tên cho nhà.', 'pnT'); if (!$('pnD').value.trim() || !(d >= 0 && d <= 360)) return loi('Hướng nhà là số từ 0 tới 360.', 'pnD'); if (nam && !(+nam >= 1864 && +nam <= 2099)) return loi('Năm từ 1864 tới 2099.', 'pnN'); if (C.loi) return loi(C.loi, C.c); if (!C.o) return loi('Hãy chọn hoặc nhập chủ nhà.', 'pui');
    C.luu(); const o = { id: id || rid(), p: [], kt: {}, ...cu, ten, kieu: $('pnK').value, do: String(d % 360), ud: $('pnU').value, nam, chu: ptGon(C.o), ghichu: $('pnC').value.trim() }; if (cu) D.nha = D.nha.map(r => r.id === id ? o : r); else D.nha.push(o);
    luu(); Object.assign(S, { phN: o.id, phM: 'nha', phO: -1 }); $('dlg').close(); ve(1); return bao(cu ? 'Đã lưu.' : 'Đã thêm nhà. Tiếp theo hãy thêm các phòng.');
  }
  const c = $('ppC').value, l = $('ppL').value, P = PT_PHONG[l]; if (c === '') return loi('Hãy chọn khu.', 'ppC'); const cu = id && ptNha().p.find(r => r.id === id), A = P.ai ? ptDocNguoi('pa', cu && cu.ai) : { o: null, luu() {} }; if (A.loi) return loi(A.loi, A.c); A.luu();
  const o = { id: id || rid(), l, c: +c, h: P.h ? +$('ppH').value : -1, ai: ptGon(A.o) }; ptDoi(N => N.p = id ? N.p.map(r => r.id === id ? o : r) : [...N.p, o]); bao('Đã lưu.');
});
