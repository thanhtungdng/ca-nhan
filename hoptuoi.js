/* Xem hợp tuổi và chọn người xông đất. Tuổi tính theo năm âm lịch.
   Quan hệ can, chi, ngũ hành, cung phi là quy tắc chung của các trang xem tuổi. Thang 10 điểm và các mức là do app tự đặt, không phải sách cổ.
   S.htM: hai | xong. S.htA, S.htB, S.htC: { id, y: năm sinh âm, g: giới tính }. S.htV: cuoi | lam | ban. S.htN: năm xông đất (âm). */
const HT_KHAC = { Kim: 'Mộc', Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim' };
const HT_TAM = ['Thân, Tý, Thìn', 'Tỵ, Dậu, Sửu', 'Dần, Ngọ, Tuất', 'Hợi, Mão, Mùi'];   // theo chi % 4
const HT_HINH = [[2, 5], [5, 8], [2, 8], [1, 10], [7, 10], [1, 7], [0, 3]], HT_PHA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]];
const htMenh = y => NA[Math.floor(mod(y - 4, 60) / 2)], htHanh = y => htMenh(y).split(' ').pop(), htTen = y => CAN[canN(y)] + ' ' + CHI[chiN(y)], htCanH = y => HANH[canN(y) >> 1];
const htCo = (L, a, b) => L.some(([x, y]) => x === a && y === b || x === b && y === a);
const htSinh = (a, b) => ME[b] === a;   // a sinh b
/* Mỗi hàm trả về [0..1, tên quan hệ, lời] */
function htChi(a, b) {
  const x = CHI[a], y = CHI[b], k = mod(a - b, 12), hinh = htCo(HT_HINH, a, b), pha = htCo(HT_PHA, a, b), them = [hinh && 'tương hình', pha && 'tương phá'].filter(Boolean).join(', ');
  if (k === 6) return [0, 'Lục xung', `${x} và ${y} đối nhau trên vòng 12 con giáp, dễ trái ý.`];
  if (mod(a + b, 12) === 1) return [them ? .8 : 1, 'Lục hợp', `${x} và ${y} là một cặp lục hợp, dễ hiểu nhau.${them ? ' Cặp này cũng có ' + them + ', nên trừ nhẹ.' : ''}`];
  if (k && k % 4 === 0) return [1, 'Tam hợp', `${x} và ${y} cùng bộ ${HT_TAM[a % 4]}, hợp sức làm việc.`];
  if (mod(a + b, 12) === 7) return [.15, 'Lục hại', `${x} và ${y} thuộc cặp lục hại, dễ phiền lòng vì chuyện nhỏ.${hinh ? ' Cặp này cũng tương hình.' : ''}`];
  if (!k) return [4, 6, 9, 11].includes(a) ? [.5, 'Cùng tuổi, tự hình', `Hai người cùng tuổi ${x}. ${x} thuộc nhóm tự hình: giống nhau quá nên dễ cùng nóng.`] : [.7, 'Cùng tuổi', `Hai người cùng tuổi ${x}, dễ đồng cảm.`];
  if (hinh) return [.2, 'Tương hình', `${x} và ${y} thuộc nhóm tương hình, dễ va chạm.${pha ? ' Cặp này cũng tương phá.' : ''}`];
  if (pha) return [.3, 'Tương phá', `${x} và ${y} thuộc cặp tương phá, việc chung dễ dở dang.`];
  return [.55, 'Bình thường', `${x} và ${y} không hợp cũng không xung.${k % 3 === 0 ? ' Cùng bộ tứ hành xung nhưng không đối đỉnh, nên app không tính là xung.' : ''}`];
}
function htMenhQ(a, b) {
  const x = htHanh(a), y = htHanh(b);
  if (x === y) return [.65, 'Cùng mệnh ' + x, `Hai mệnh ${x} ngang nhau, gọi là tỷ hòa.`];
  const [s, t] = htSinh(x, y) ? [x, y] : htSinh(y, x) ? [y, x] : []; if (s) return [1, 'Tương sinh', `${s} sinh ${t}, một bên nâng đỡ bên kia.`];
  const [u, v] = HT_KHAC[x] === y ? [x, y] : [y, x], c = HANH.find(h => htSinh(u, h) && htSinh(h, v)); return [.1, 'Tương khắc', `${u} khắc ${v}. Theo ngũ hành, ${c} đứng giữa làm cầu nối: ${u} sinh ${c}, ${c} sinh ${v}.`];
}
function htCan(a, b) {
  const i = canN(a), j = canN(b), x = CAN[i], y = CAN[j], p = htCanH(a), q = htCanH(b), k = Math.abs(i - j);
  if (k === 5) return [1, 'Thiên can hợp', `${x} và ${y} là một trong năm cặp can hợp.`];
  if (k === 6) return [0, 'Thiên can xung', `${x} và ${y} là cặp can xung.`];
  if (i === j) return [.6, 'Cùng can', `Cùng can ${x}, ngang nhau.`]; if (p === q) return [.6, 'Cùng hành', `${x} và ${y} cùng hành ${p}.`];
  const s = htSinh(p, q) ? [x, y] : htSinh(q, p) ? [y, x] : 0; if (s) return [.8, 'Can tương sinh', `${s[0]} sinh ${s[1]}.`];
  return [.25, 'Can tương khắc', HT_KHAC[p] === q ? `${x} khắc ${y}.` : `${y} khắc ${x}.`];
}
function htCung(a, b) {
  const p = cung(a.y, a.g === 'Nam'), q = cung(b.y, b.g === 'Nam'), d = DU[p[1] ^ q[1]], L = { 'Sinh khí': 1, 'Thiên y': 1, 'Diên niên': 1, 'Phục vị': .75, 'Họa hại': .25, 'Lục sát': .25, 'Ngũ quỷ': .1, 'Tuyệt mệnh': 0 };
  return [L[d[0]], d[0], `Cung ${p[0]} gặp cung ${q[0]} ra ${d[0]}, ${d[1] ? 'thuộc nhóm tốt' : 'thuộc nhóm xấu'} trong bát trạch.`];
}
const HT_MUC = d => d >= 7 ? ['Hợp', 'ok'] : d >= 4.5 ? ['Tương đối', ''] : ['Kém hợp', 'no'];
function htXet(a, b, v) {   // a, b: { y, g }. Trả về điểm trên 10 và từng mục [tên, được, tối đa, quan hệ, lời]
  const M = [['Địa chi', 3, htChi(chiN(a.y), chiN(b.y))], ['Mệnh nạp âm', 3, htMenhQ(a.y, b.y)], ['Thiên can', 2, htCan(a.y, b.y)], ...(v === 'cuoi' ? [['Cung phi', 2, htCung(a, b)]] : [])].map(([t, m, r]) => [t, r[0] * m, m, r[1], r[2]]);
  return { d: Math.round(M.reduce((s, x) => s + x[1], 0) / M.reduce((s, x) => s + x[2], 0) * 100) / 10, M };
}
/* Xông đất: khách với gia chủ (chi 3, mệnh 2, can 1,5) và khách với năm (chi 1,5, mệnh 1, can 1). Loại tuổi xung chi gia chủ, xung hoặc trùng chi năm */
function htXong(chu, k, nam) {
  const M = [['Chi với gia chủ', 3, htChi(chiN(k), chiN(chu))], ['Mệnh với gia chủ', 2, htMenhQ(k, chu)], ['Can với gia chủ', 1.5, htCan(k, chu)], ['Chi với năm', 1.5, htChi(chiN(k), chiN(nam))], ['Mệnh với năm', 1, htMenhQ(k, nam)], ['Can với năm', 1, htCan(k, nam)]].map(([t, m, r]) => [t, r[0] * m, m, r[1], r[2]]);
  const xung = (a, b) => mod(chiN(a) - chiN(b), 12) === 6, loai = xung(k, chu) ? 'xung tuổi gia chủ' : xung(k, nam) ? 'xung với năm' : chiN(k) === chiN(nam) ? 'trùng con giáp của năm, dân gian gọi là năm tuổi' : '';
  return { d: Math.round(M.reduce((s, x) => s + x[1], 0) * 10) / 10, M, loai, tt: hanTuoi(k, nam).tt };
}
/* ---- Màn hình ---- */
const HT_V = { cuoi: 'Vợ chồng', lam: 'Làm ăn', ban: 'Người thân, bạn' };
Object.assign(S, { htM: 'hai', htV: 'cuoi', htA: null, htB: null, htC: null, htN: 0, htDu: 8 });
const htGioi = id => id === 'toi' ? D.hs.gioi : (D.nsx.find(r => r.id === id) || {}).gioi;
const htMan = (id, g = 'Nam') => { const p = vlNguoi().find(p => p.id === id); return p ? { id, y: p.y, g: htGioi(id) || g } : null; };
const htGoi = o => { const p = vlNguoi().find(p => p.id === o.id); return p && p.y === o.y ? p.id === 'toi' ? 'Bạn' : p.ten : htTen(o.y); };
function htDau() { if (!S.htA) S.htA = htMan('toi') || { id: '', y: 1990, g: 'Nam' }; if (!S.htC) S.htC = htMan('toi') || { id: '', y: 1990, g: 'Nam' }; if (!S.htB) { const g = S.htA.g === 'Nam' ? 'Nữ' : 'Nam'; S.htB = { id: '', y: 0, g }; } if (!S.htN) { const l = toLunar(T()); S.htN = l.m === 1 && l.d <= 3 ? l.y : l.y + 1; } }
function htChon(k, nhan, gioi) {
  const o = S[k], L = vlNguoi();
  return `<div class="ht-c"><h2 class="xt">${nhan}</h2>${L.length ? `<label for="${k}i">Chọn người</label><select id="${k}i" data-hti="${k}"><option value="">Nhập năm sinh</option>${L.map(p => `<option value="${p.id}"${p.id === o.id ? ' selected' : ''}>${p.id === 'toi' ? 'Bạn' : esc(p.ten)} (${htTen(p.y)})</option>`).join('')}</select>` : ''}
<div class="o2"><div><label for="${k}y">Năm sinh âm lịch</label><input id="${k}y" data-hty="${k}" type="number" inputmode="numeric" min="1901" max="2099" placeholder="Ví dụ 1992" value="${o.y || ''}"></div>${gioi ? `<div><label for="${k}g">Giới tính</label><select id="${k}g" data-htg="${k}">${['Nam', 'Nữ'].map(g => `<option${g === o.g ? ' selected' : ''}>${g}</option>`).join('')}</select></div>` : ''}</div><p class="s ht-t">${o.y ? `${htTen(o.y)}, mệnh ${htHanh(o.y)} (${htMenh(o.y)})${gioi ? ', cung ' + cung(o.y, o.g === 'Nam')[0] : ''}` : '&nbsp;'}</p></div>`;
}
const htNho = s => s.charAt(0).toLowerCase() + s.slice(1), htSo = (a, m) => nf(a, 1) + '/' + nf(m, 1), htDongM = M => M.map(([t, d, m, q, l]) => `<div class="row ht-m"><span class="op"><span class="t">${t}: ${htNho(q)}</span><span class="s">${l}</span></span><span class="tag ${d / m >= .7 ? 'ok' : d / m < .35 ? 'no' : ''}">${htSo(d, m)}</span></div>`).join('');
const htLoi = (r, v) => { const tot = r.M.filter(x => x[1] / x[2] >= .7).map(x => x[0].toLowerCase()), xau = r.M.filter(x => x[1] / x[2] < .35).map(x => x[0].toLowerCase()); return [tot.length ? 'Thuận về ' + tot.join(', ') + '.' : '', xau.length ? 'Vướng ở ' + xau.join(', ') + '.' : 'Không có mục nào khắc hoặc xung.', v === 'cuoi' ? 'Hợp hay không còn ở cách sống với nhau, tuổi chỉ là một cách nhìn.' : v === 'lam' ? 'Chuyện làm ăn thì năng lực, giấy tờ rõ ràng quan trọng hơn tuổi.' : ''].filter(Boolean).join(' '); };
const htNamY = () => '<p class="hint">Sinh tháng 1 hoặc đầu tháng 2 dương lịch, trước Tết, thì lấy năm trước.</p>';
const HTM = {
  hai() {
    const a = S.htA, b = S.htB, v = S.htV, co = a.y && b.y, r = co && htXet(a, b, v), y = a.y;
    const N = y ? Array.from({ length: 31 }, (_, i) => y - 15 + i).filter(n => n >= 1901 && n <= toLunar(T()).y).map(n => [n, htXet(a, { y: n, g: a.g === 'Nam' ? 'Nữ' : 'Nam' }, v).d]).filter(x => x[1] >= 7).sort((p, q) => q[1] - p[1] || Math.abs(p[0] - y) - Math.abs(q[0] - y)) : [];
    return `<div class="chips ht-v" role="group" aria-label="Xem để làm gì">${Object.keys(HT_V).map(k => `<button data-ht="v:${k}" class="${k === v ? 'on' : ''}" aria-pressed="${k === v}">${HT_V[k]}</button>`).join('')}</div><div class="doi"><div><section class="card pad">${htChon('htA', 'Người thứ nhất', v === 'cuoi')}<hr>${htChon('htB', 'Người thứ hai', v === 'cuoi')}</section>${htNamY()}</div>
<div>${r ? kqTo(`${esc(htGoi(a))} và ${esc(htGoi(b))}`, `${nf(r.d, 1)}/10`, HT_MUC(r.d)[0]) + `<p class="ht-l">${htLoi(r, v)}</p>` + the(htDongM(r.M)) + `<div class="hai"><button class="btn" data-ht="chep">Chép kết quả</button><button class="btn" data-ht="ngay:${v === 'lam' ? 'ky' : v === 'cuoi' ? 'cuoi' : ''}">${v === 'ban' ? 'Mở Lịch vạn niên' : 'Chọn ngày tốt'}</button></div>` : trong('Chọn hoặc nhập năm sinh người thứ hai để xem.')}
<section class="card pad vl-ct ht-d">${N.length ? `<details><summary>Các tuổi hợp với ${a.id === 'toi' ? 'bạn' : esc(htGoi(a))}</summary><p class="s">${v === 'cuoi' ? 'Tính cho ' + (a.g === 'Nam' ? 'nữ' : 'nam') + ', hơn' : 'Hơn'} kém tới 15 tuổi, từ 7 điểm trở lên.</p>${N.slice(0, 12).map(([n, d]) => `<button class="row nutd" data-ht="b:${n}"><span class="op"><span class="t">${n}, ${htTen(n)}</span><span class="s">Mệnh ${htHanh(n)}, ${n === y ? 'bằng tuổi' : (n < y ? 'hơn ' : 'kém ') + Math.abs(n - y) + ' tuổi'}</span></span><span class="tag ok">${nf(d, 1)}</span></button>`).join('')}</details>` : ''}${htCach()}</section></div></div>`;
  },
  xong() {
    const c = S.htC, n = S.htN, t = toLunar(T()), m1 = fromLunar(1, 1, n), dau = `<section class="card pad">${htChon('htC', 'Gia chủ', false)}<label for="htN">Tết năm</label><select id="htN">${[...new Set([t.m === 1 ? t.y : 0, t.y + 1, t.y + 2])].filter(Boolean).map(y => `<option value="${y}"${y === n ? ' selected' : ''}>${htTen(y)} ${y}, mùng một là ${dmy(fromLunar(1, 1, y))}</option>`).join('')}</select></section>`;
    if (!c.y) return dau + trong('Nhập năm sinh của gia chủ để xem.');
    const L = Array.from({ length: 62 }, (_, i) => n - 76 + i).map(k => [k, htXong(c.y, k, n)]).filter(x => !x[1].loai).sort((a, b) => b[1].d - a[1].d || b[0] - a[0]), tot = L.filter(x => x[1].d >= 6.5), P = vlNguoi().filter(p => p.id !== S.htC.id).map(p => [p, htXong(c.y, p.y, n)]).sort((a, b) => !!a[1].loai - !!b[1].loai || b[1].d - a[1].d);
    const G = gioNgay(m1), h = huongNgay(m1), x = (r) => r.loai ? '<span class="tag no">Nên tránh</span>' : `<span class="tag ${r.d >= 6.5 ? 'ok' : r.d < 4.5 ? 'no' : ''}">${nf(r.d, 1)}</span>`, xau = [[mod(chiN(c.y) + 6, 12), 'xung tuổi gia chủ'], [mod(chiN(n) + 6, 12), 'xung với năm'], [chiN(n), 'trùng con giáp của năm']];
    return `<div class="doi"><div>${dau}${htNamY()}<h2>Mùng một Tết ${htTen(n)}</h2><section class="card pad ht-tet"><p><b>Giờ hoàng đạo</b>${G.filter(g => g.tot).map(g => `${g.c} (${g.gio.replace(' đến ', '–')})`).join(', ')}</p><p><b>Hướng xuất hành</b>Hỷ thần ${HUONG8[h.hy]}, Tài thần ${HUONG8[h.tai]}${h.hac === null ? '' : ', tránh Hạc thần ' + HUONG8[h.hac] + ([h.hy, h.tai].includes(h.hac) ? ' (trùng hướng tốt ở trên)' : '')}</p><p><b>Tuổi nên tránh mời</b>${xau.map(([i, l]) => `${CHI[i]} (${l})`).filter((s, i, a) => a.indexOf(s) === i).join(', ')}</p></section></div>
<div><h2>Người quen của bạn</h2>${P.length ? the(P.slice(0, 8).map(([p, r]) => `<button class="row nutd" data-ht="ly:${p.y}"><span class="op"><span class="t">${p.id === 'toi' ? 'Bạn' : esc(p.ten)}</span><span class="s">${htTen(p.y)} ${p.y}, mệnh ${htHanh(p.y)}${r.loai ? ', ' + r.loai : ''}</span></span>${x(r)}</button>`).join('')) : trong('Chưa có ai khác có năm sinh. Thêm năm sinh ở Sổ tay, mục Người quen, thì tên sẽ hiện ở đây.')}
<h2>Năm sinh hợp nhất</h2>${the((tot.length > 3 ? tot : L).slice(0, S.htDu).map(([k, r]) => `<button class="row nutd" data-ht="ly:${k}"><span class="op"><span class="t">${k}, ${htTen(k)}</span><span class="s">${[...r.M].sort((a, b) => b[1] - a[1]).slice(0, 2).map(q => q[0] + ': ' + htNho(q[3])).join('; ')}${r.tt ? '. Đang năm tam tai' : ''}</span></span>${x(r)}</button>`).join('')) + ((tot.length > 3 ? tot : L).length > S.htDu ? '<button class="btn full" data-ht="du">Xem thêm</button>' : '')}<p class="hint">Chạm một dòng để xem vì sao. Tính cho người từ 16 tới 77 tuổi mụ.</p>
<section class="card pad vl-ct ht-d"><details><summary>Phong tục xông đất</summary><p class="s">Người đầu tiên bước vào nhà sau giao thừa là người xông đất. Nhiều nhà nhờ trước người vui vẻ, hiền lành, gia đình thuận hòa, làm ăn yên ổn; nhiều người coi điều này hơn cả chuyện tuổi. Người đang có tang thường tự tránh.</p><p class="s">Khách tới thường mang chút quà, lì xì và chúc Tết, ở chơi khoảng 5 tới 10 phút. Nếu không nhờ ai, người trong nhà hợp tuổi có thể ra ngoài trước giao thừa rồi vào lại.</p></details>${htCach(1)}</section></div></div>`;
  }
};
const htCach = x => `<details><summary>Cách tính</summary>${x ? '<p class="s">Khách so với gia chủ: con giáp 3 điểm, mệnh 2, can 1,5. Khách so với năm: con giáp 1,5, mệnh 1, can 1. Cộng lại là 10. Bỏ hẳn tuổi xung gia chủ, xung năm và trùng con giáp của năm.</p>' : '<p class="s">Con giáp 3 điểm, mệnh nạp âm 3, thiên can 2, cung phi 2, cộng lại là 10. Cung phi chỉ tính khi xem vợ chồng, hai mục đích còn lại quy về thang 10. Từ 7 là hợp, từ 4,5 là tương đối, dưới đó là kém hợp.</p>'}<p class="s">Điểm và mức là app tự đặt để dễ so sánh, không phải sách cổ. Trang khác chia điểm khác nên số có thể lệch, nhưng quan hệ hợp, xung, sinh, khắc thì giống nhau.</p><p class="s">Tứ hành xung: trong mỗi bộ bốn con giáp, chỉ hai con đối nhau mới xung trực tiếp, ví dụ Tỵ với Hợi, Dần với Thân. App không tính các trường hợp ngoại lệ như "khắc mà lại tốt" của vài nạp âm vì các nguồn ghi không thống nhất.</p></details>`;
U.ht = () => { htDau(); return seg('htM', [['hai', 'Hai người'], ['xong', 'Xông đất']]) + HTM[S.htM]() + TK; };
const HTA = {
  v(x) { S.htV = x; ve(1); }, b(n) { S.htB = { ...S.htB, id: '', y: +n, g: S.htA.g === 'Nam' ? 'Nữ' : 'Nam' }; ve(); }, du() { S.htDu += 10; ve(1); },
  ngay(v) { Object.assign(S, { tab: 'ich', ich: 'vn', vn: T(), vlG: -1, vlM: v ? 'chon' : 'ngay', ...(v ? { vlV: v, vlDu: 8, vlN: [S.htA.id, S.htB.id].filter(Boolean) } : {}) }); ve(); },
  ly(y) { const r = htXong(S.htC.y, +y, S.htN); hop(`${y}, ${htTen(+y)}`, `<p>Xông đất năm ${htTen(S.htN)} cho gia chủ ${htTen(S.htC.y)}: <b>${nf(r.d, 1)}/10</b>.${r.loai ? ' Nên tránh vì ' + r.loai + '.' : ''}${r.tt ? ' Tuổi này đang trong ba năm tam tai, có nhà kiêng.' : ''}</p>` + the(htDongM(r.M))); },
  chep() { const a = S.htA, b = S.htB, r = htXet(a, b, S.htV); chep([`${htGoi(a)} (${htTen(a.y)} ${a.y}) và ${htGoi(b)} (${htTen(b.y)} ${b.y}), ${HT_V[S.htV].toLowerCase()}: ${nf(r.d, 1)}/10, ${HT_MUC(r.d)[0].toLowerCase()}`, ...r.M.map(m => `- ${m[0]}: ${htNho(m[3])}, ${htSo(m[1], m[2])}. ${m[4]}`)].join('\n')); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-ht]'); if (!b) return; const [k, x] = b.dataset.ht.split(':'); HTA[k](x); });
document.addEventListener('change', e => {
  const x = e.target, d = x.dataset;
  if (d.hti) S[d.hti] = x.value ? htMan(x.value, S[d.hti].g) : { ...S[d.hti], id: '', y: 0 };
  else if (d.hty) { const n = Math.round(+x.value); if (x.value && !(n >= 1901 && n <= 2099)) { bao('Năm sinh từ 1901 tới 2099.'); return ve(1); } S[d.hty] = { ...S[d.hty], id: '', y: n || 0 }; }
  else if (d.htg) S[d.htg] = { ...S[d.htg], g: x.value }; else if (x.id === 'htN') S.htN = +x.value; else return;
  S.htDu = 8; ve(1);
});
