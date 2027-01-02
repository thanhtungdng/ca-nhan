/* Gieo quẻ Kinh Dịch. Lời 64 quẻ ở duque.js.
   Một lần gieo là chuỗi sáu số từ hào dưới lên: 6 lão âm (động), 7 thiếu dương, 8 thiếu âm, 9 lão dương (động).
   S.gqM: gieo | so | tra. S.gqV: các hào đã gieo. S.gqX: id quẻ đang mở trong sổ. S.gqN: số quẻ đang tra. Lần gieo dở giữ ở máy (tk_gq) để app tải lại không mất. */
const GQ_DUNG = [['Kiến quần long vô thủ, cát.', 'Thấy đàn rồng không con nào làm đầu, tốt.', 'Mạnh đã đủ thì đừng tranh đứng đầu. Chuyển từ cứng sang mềm là tốt.'], ['Lợi vĩnh trinh.', 'Có lợi khi giữ bền điều chính đáng.', 'Mềm đã đủ thì cần thêm sự kiên định. Giữ đúng hướng tới cùng.']];
const GQ_LOAI = { 6: ['Lão âm', 'âm, động'], 7: ['Thiếu dương', 'dương'], 8: ['Thiếu âm', 'âm'], 9: ['Lão dương', 'dương, động'] };
const GQ_HAO = ['Hào 1', 'Hào 2', 'Hào 3', 'Hào 4', 'Hào 5', 'Hào 6'];
const gqTim = b => QUE64.findIndex(q => q[2] === b);
const gqQuai = b => ({ '111': 'Càn, trời', '110': 'Đoài, đầm', '101': 'Ly, lửa', '100': 'Chấn, sấm', '011': 'Tốn, gió', '010': 'Khảm, nước', '001': 'Cấn, núi', '000': 'Khôn, đất' })[b];
function gqTinh(v) {   // v: chuỗi sáu số
  const c = [...v].map(x => x % 2).join(''), b = [...v].map(x => x === '9' ? 0 : x === '6' ? 1 : x % 2).join(''), dong = [...v].flatMap((x, i) => x === '6' || x === '9' ? [i] : []);
  return { v, dong, chu: gqTim(c), bien: gqTim(b), ho: gqTim(c.slice(1, 4) + c.slice(2, 5)) };
}
/* Nên đọc phần nào, theo quy tắc của Chu Hy. Trả về câu chỉ dẫn và các đoạn: [quẻ, hào] ; hào -1 là quẻ từ, 6 là dụng cửu hoặc dụng lục */
function gqDoc(r) {
  const n = r.dong.length, yen = [0, 1, 2, 3, 4, 5].filter(i => !r.dong.includes(i));
  if (!n) return ['Không có hào động: đọc quẻ từ của quẻ chủ.', [[r.chu, -1]]];
  if (n === 1) return ['Một hào động: đọc hào động của quẻ chủ.', [[r.chu, r.dong[0]]]];
  if (n === 2) return ['Hai hào động: đọc cả hai, hào trên là chính.', [[r.chu, r.dong[1]], [r.chu, r.dong[0]]]];
  if (n === 3) return ['Ba hào động: đọc quẻ từ của quẻ chủ và quẻ biến.', [[r.chu, -1], [r.bien, -1]]];
  if (n === 4) return ['Bốn hào động: đọc hai hào không động trong quẻ biến, hào dưới là chính.', [[r.bien, yen[0]], [r.bien, yen[1]]]];
  if (n === 5) return ['Năm hào động: đọc hào không động trong quẻ biến.', [[r.bien, yen[0]]]];
  return r.chu < 2 ? ['Sáu hào động ở quẻ ' + QUE64[r.chu][0] + ': đọc lời ' + (r.chu ? 'dụng lục' : 'dụng cửu') + '.', [[r.chu, 6]]] : ['Sáu hào đều động: đọc quẻ từ của quẻ biến.', [[r.bien, -1]]];
}
const gqHinh = (b, dong = [], nho = 0) => `<svg class="gq-h${nho ? ' gq-n' : ''}" viewBox="0 0 64 60" aria-hidden="true">${[...b].map((x, i) => { const y = 52 - i * 10, k = dong.includes(i) ? ' class="d"' : ''; return (x === '1' ? `<path${k} d="M6 ${y}h44"/>` : `<path${k} d="M6 ${y}h18M32 ${y}h18"/>`) + (k ? `<circle cx="58" cy="${y}" r="2.6"/>` : ''); }).join('')}</svg>`;
const gqDoan = ([q, h]) => { const Q = QUE64[q], d = h === 6 ? GQ_DUNG[q] : h < 0 ? [Q[4], Q[5], Q[7]] : Q[10][h]; return `<div class="gq-d"><b>${Q[0]}, ${h === 6 ? (q ? 'dụng lục' : 'dụng cửu') : h < 0 ? 'quẻ từ' : 'hào ' + (h + 1)}</b><i>${d[0]}</i><p>${d[1]}</p><p class="gq-y">${d[2]}</p></div>`; };
const gqDay = (q, dong = []) => { const Q = QUE64[q]; return `<section class="card pad gq-q"><p><b>Quẻ từ</b><i>${Q[4]}</i>${Q[5]}</p><p><b>Hình tượng</b>${Q[6]}</p><p><b>Lời giải</b>${Q[7]}</p><p><b>Công việc</b>${Q[8]}</p><p><b>Tình cảm, gia đình</b>${Q[9]}</p></section>` +
  `<section class="card pad vl-ct"><details${dong.length ? ' open' : ''}><summary>Lời sáu hào</summary>${Q[10].map((h, i) => [h, i]).reverse().map(([h, i]) => `<div class="gq-d${dong.includes(i) ? ' on' : ''}"><b>${GQ_HAO[i]}${dong.includes(i) ? ', động' : ''}</b><i>${h[0]}</i><p>${h[1]}</p><p class="gq-y">${h[2]}</p></div>`).join('')}${q < 2 ? gqDoan([q, 6]) : ''}</details></section>`; };
const gqTomTat = (r, cau, ngay) => { const [ch, L] = gqDoc(r), q = QUE64; return [cau && 'Việc hỏi: ' + cau, 'Ngày gieo: ' + dmy(ngay), 'Quẻ chủ: ' + q[r.chu][0] + ' (' + q[r.chu][3] + ')', r.dong.length ? 'Hào động: ' + r.dong.map(i => i + 1).join(', ') : 'Không có hào động', r.dong.length && 'Quẻ biến: ' + q[r.bien][0] + ' (' + q[r.bien][3] + ')', '', ch, ...L.map(([a, h]) => { const d = h === 6 ? GQ_DUNG[a] : h < 0 ? [q[a][4], q[a][5], q[a][7]] : q[a][10][h]; return q[a][0] + (h < 0 ? '' : h < 6 ? ', hào ' + (h + 1) : '') + ': ' + d[1] + ' ' + d[2]; })].filter(x => x !== false && x !== '' && x !== undefined || x === '').join('\n').replace(/^\n/, ''); };
Object.assign(S, { gqM: 'gieo', gqV: '', gqCau: '', gqKieu: 'may', gqX: '', gqN: -1, gqXu: null, gqTim: '' });
{ const o = LS.js('gq'); if (o && /^[6-9]{1,6}$/.test(o.v)) { S.gqV = o.v; S.gqCau = String(o.cau || ''); S.gqKieu = o.k === 'tay' ? 'tay' : 'may'; } }
const gqNho = () => S.gqV ? LS.set('gq', JSON.stringify({ v: S.gqV, cau: S.gqCau, k: S.gqKieu })) : LS.del('gq');
/* Ba đồng xu: mặt dương tính 3, mặt âm tính 2 */
const gqTung = () => { const r = crypto.getRandomValues(new Uint8Array(3)); return [...r].map(x => x & 1 ? 3 : 2); };
const gqXuH = (m, i) => `<span class="gq-xu${m === 3 ? ' d' : m ? ' a' : ''}" style="--i:${i}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><rect x="21" y="21" width="18" height="18" rx="2"/>${m === 3 ? '<path d="M24 12h12M24 48h12"/>' : m ? '<path d="M23 12h5M32 12h5M23 48h5M32 48h5"/>' : ''}</svg><small>${m ? m === 3 ? 'Dương' : 'Âm' : ''}</small></span>`;
const gqKetQua = (r, cau, ngay, luuRoi) => {
  const C0 = QUE64[r.chu], B0 = QUE64[r.bien], [ch, L] = gqDoc(r), dong = r.dong.length, cot1 = (ten, q, b, d) => `<div>${gqHinh(b, d)}<span>${ten}</span><b>${q[0]}</b><em>${q[3]}</em></div>`;
  return `<div class="doi"><div><section class="gq-to">${cau ? `<p>${esc(cau)}</p>` : ''}<div class="gq-hai">${cot1('Quẻ chủ', C0, C0[2], r.dong)}${dong ? cot1('Quẻ biến', B0, B0[2]) : ''}</div><small>${thu(ngay)}, ${dmy(ngay)}. ${dong ? 'Hào động: ' + r.dong.map(i => i + 1).join(', ') + '.' : 'Không có hào động.'}</small></section>
<h2>Nên đọc trước</h2><section class="card pad gq-doc"><p class="s">${ch}</p>${L.map(gqDoan).join('')}</section>${luuRoi || ''}</div>
<div><h2>Quẻ chủ: ${C0[0]}</h2><p class="hint gq-hd">Tình thế hiện tại. Trên là ${gqQuai(C0[2].slice(3))}; dưới là ${gqQuai(C0[2].slice(0, 3))}.</p>${gqDay(r.chu, r.dong)}
<section class="card pad vl-ct">${dong ? `<details><summary>Quẻ biến: ${B0[0]}</summary><p class="s">Hướng việc có thể chuyển tới.</p><div class="gq-d"><b>${B0[3]}</b><i>${B0[4]}</i><p>${B0[5]}</p><p class="gq-y">${B0[7]}</p></div><button class="btn full" data-gq="mo:${r.bien}">Xem đủ quẻ ${B0[0]}</button></details>` : ''}<details><summary>Quẻ hỗ: ${QUE64[r.ho][0]}</summary><p class="s">Ghép từ các hào 2, 3, 4 và 3, 4, 5, cho thấy điều nằm bên trong việc.</p><div class="gq-d"><b>${QUE64[r.ho][3]}</b><p>${QUE64[r.ho][5]}</p><p class="gq-y">${QUE64[r.ho][7]}</p></div></details>${gqCach()}</section></div></div>`;
};
const gqCach = () => `<details><summary>Các chữ hay gặp</summary><dl><dt>Hanh</dt><dd>Thông suốt, việc trôi</dd><dt>Lợi trinh</dt><dd>Có lợi khi giữ điều chính đáng và bền lòng</dd><dt>Cát</dt><dd>Tốt</dd><dt>Hung</dt><dd>Xấu, nên dừng</dd><dt>Hối</dt><dd>Có điều phải tiếc, sửa thì qua</dd><dt>Lận</dt><dd>Vướng, đáng ngại, dễ xấu dần</dd><dt>Lệ</dt><dd>Nguy, cần cẩn thận</dd><dt>Vô cữu</dt><dd>Không lỗi</dd><dt>Phu</dt><dd>Lòng tin, thành thật</dd></dl></details><details><summary>Cách gieo và cách đọc</summary><p class="s">Tung ba đồng xu sáu lần, mỗi lần được một hào, xếp từ dưới lên. Mặt dương tính 3, mặt âm tính 2. Tổng 6 là lão âm, 7 là thiếu dương, 8 là thiếu âm, 9 là lão dương. Lão âm và lão dương là hào động, đổi sang mặt kia để ra quẻ biến. App tung bằng bộ tạo số ngẫu nhiên của máy, mỗi mặt một nửa cơ hội như xu thật.</p><p class="s">Chọn phần để đọc theo quy tắc của Chu Hy trong Dịch học khải mông. Các phái khác có thể đọc khác, ví dụ lục hào nạp giáp dùng ngày tháng gieo; app không làm cách đó.</p><p class="s">Nguyên văn chữ Hán lấy từ bộ dữ liệu wengua (giấy phép CC BY-SA 4.0). Lời dịch và lời giải do app soạn ngắn gọn, không trích từ bản dịch nào, nên có chỗ khác với sách bạn đọc.</p></details>`;
const gqTK = '<p class="hint">Gieo quẻ là tín ngưỡng, kết quả là ngẫu nhiên. Hợp để nghĩ lại một việc từ góc khác. Đừng dùng để quyết định việc sức khỏe, pháp lý hay tiền bạc lớn.</p>';
const gqDong = (b, t, s, a, phai = '') => `<button class="row nutd" data-gq="${a}">${gqHinh(b, [], 1)}<span class="op"><span class="t">${t}</span><span class="s">${s}</span></span>${phai}</button>`;
function gqLoc() {
  const k = bo(S.gqTim).trim().split(/\s+/).filter(Boolean), L = QUE64.map((q, i) => [q, i]).filter(([q, i]) => k.every(x => bo((i + 1) + ' ' + q[0] + ' ' + q[3]).includes(x)));
  return L.length ? the(L.map(([q, i]) => gqDong(q[2], (i + 1) + '. ' + q[0], q[3], 'mo:' + i)).join('')) : trong('Không có quẻ nào khớp.');
}
const GQM = {
  gieo() {
    const n = S.gqV.length, may = S.gqKieu === 'may';
    if (n === 6) return gqKetQua(gqTinh(S.gqV), S.gqCau, T(), `<button class="btn main full" data-gq="luu">Lưu vào sổ quẻ</button><div class="hai" style="margin-top:8px"><button class="btn" data-gq="chep">Chép kết quả</button><button class="btn" data-gq="lai">Gieo quẻ khác</button></div>`);
    const hang = Array.from({ length: 6 }, (_, j) => { const i = 5 - j, v = S.gqV[i]; return `<div class="gq-hg${i === n ? ' on' : ''}"><span>${GQ_HAO[i]}</span>${v ? `<svg viewBox="0 0 100 12" aria-hidden="true"><path${v === '6' || v === '9' ? ' class="d"' : ''} d="${v % 2 ? 'M2 6h96' : 'M2 6h40M58 6h40'}"/></svg><em>${GQ_LOAI[v][0]}</em>` : '<svg viewBox="0 0 100 12" aria-hidden="true"><path class="o" d="M2 6h96"/></svg><em></em>'}</div>`; }).join('');
    return `<div class="doi"><div><section class="card pad"><label for="gqCau" class="vl-l0">Việc muốn hỏi, có thể để trống</label><textarea id="gqCau" maxlength="300" rows="2" placeholder="Ví dụ: Nên làm gì để việc này suôn sẻ?">${esc(S.gqCau)}</textarea><p class="s gq-nhac">Hỏi một việc cụ thể. Mỗi việc chỉ gieo một lần.</p></section>
${n ? '' : `<div class="seg" role="group" aria-label="Cách gieo"><button data-gq="k:may" class="${may ? 'on' : ''}" aria-pressed="${may}">App tung xu</button><button data-gq="k:tay" class="${may ? '' : 'on'}" aria-pressed="${!may}">Tôi tự tung xu</button></div>`}
${may ? `<section class="card pad gq-ban"><div class="gq-xus" aria-hidden="true">${(S.gqXu || [0, 0, 0]).map(gqXuH).join('')}</div><p role="status">${S.gqXu && n ? `${GQ_HAO[n - 1]}: ${GQ_LOAI[S.gqV[n - 1]][0].toLowerCase()} (${GQ_LOAI[S.gqV[n - 1]][1]})` : n ? 'Đang gieo dở, tiếp tục từ hào ' + (n + 1) + '.' : 'Nghĩ về việc muốn hỏi, rồi bấm gieo.'}</p><button class="btn main full" data-gq="tung">Gieo ${GQ_HAO[n].toLowerCase()}</button><button class="btn full" data-gq="het">${n ? 'Gieo nốt các hào còn lại' : 'Gieo cả sáu hào'}</button></section>`
    : `<section class="card pad gq-ban"><p>Chọn trước một mặt xu là dương, mặt kia là âm, giữ nguyên cả sáu lần. Tung ba đồng xu rồi bấm số mặt dương của <b>${GQ_HAO[n].toLowerCase()}</b>.</p><div class="gq-4">${[[0, 6], [1, 7], [2, 8], [3, 9]].map(([a, v]) => `<button data-gq="tay:${v}"><b>${a}</b><span>mặt dương</span><small>${GQ_LOAI[v][0]}</small></button>`).join('')}</div></section>`}
${n ? `<div class="hai"><button class="btn" data-gq="lui">Bỏ hào vừa rồi</button><button class="btn" data-gq="lai">Làm lại từ đầu</button></div>` : ''}</div>
<div><section class="card pad gq-hgs" role="img" aria-label="Đã gieo ${n} trên 6 hào">${hang}</section><section class="card pad vl-ct">${gqCach()}</section></div></div>`;
  },
  so() {
    const r = S.gqX && D.que.find(x => x.id === S.gqX);
    if (r) return `<button class="link gq-ve" data-gq="ds">${ic('left')}Sổ quẻ</button>` + gqKetQua(gqTinh(r.so), r.ten, r.ngay, `<section class="card pad"><label for="gqGhi" class="vl-l0">Ghi chú, ví dụ sau này việc ra sao</label><textarea id="gqGhi" maxlength="3000" rows="3">${esc(r.ghichu || '')}</textarea></section><div class="hai"><button class="btn" data-gq="chep">Chép kết quả</button><button class="btn del" data-gq="xoa">Xóa khỏi sổ</button></div>`);
    const L = D.que.slice().reverse().sort((a, b) => a.ngay < b.ngay ? 1 : a.ngay > b.ngay ? -1 : 0);
    return L.length ? the(L.map(r => { const q = gqTinh(r.so); return gqDong(QUE64[q.chu][2], esc(r.ten || 'Không ghi việc hỏi'), QUE64[q.chu][0] + (q.dong.length ? ' sang ' + QUE64[q.bien][0] : '') + (r.ghichu ? '. ' + esc(r.ghichu.slice(0, 60)) : ''), 'xem:' + r.id, `<span class="when">${dmy(r.ngay)}</span>`); }).join('')) : trong('Sổ đang trống. Gieo xong bấm Lưu vào sổ quẻ để sau này xem lại.');
  },
  tra() {
    if (S.gqN >= 0) { const i = S.gqN, q = QUE64[i]; return `<button class="link gq-ve" data-gq="ds">${ic('left')}Cả 64 quẻ</button><div class="doi"><div><section class="gq-to"><div class="gq-hai"><div>${gqHinh(q[2])}<span>Quẻ số ${i + 1}</span><b>${q[0]}</b><em>${q[3]}</em></div></div><small>Trên là ${gqQuai(q[2].slice(3))}; dưới là ${gqQuai(q[2].slice(0, 3))}.</small></section><div class="hai">${i ? `<button class="btn" data-gq="mo:${i - 1}">Quẻ trước</button>` : '<span></span>'}${i < 63 ? `<button class="btn" data-gq="mo:${i + 1}">Quẻ sau</button>` : ''}</div></div><div class="gq-tra">${gqDay(i)}</div></div>`; }
    return `<input id="gqTim" type="search" placeholder="Tìm theo số, tên hoặc ý, ví dụ Thái" aria-label="Tìm quẻ" autocomplete="off" value="${esc(S.gqTim)}"><div id="gqDs" class="gq-ds">${gqLoc()}</div>`;
  }
};
U.gq = () => seg('gqM', [['gieo', 'Gieo quẻ'], ['so', 'Sổ quẻ'], ['tra', '64 quẻ']]) + GQM[S.gqM]() + gqTK;
const gqThem = v => { S.gqV += v; gqNho(); };
const GQA = {
  k(x) { S.gqKieu = x; ve(1); },
  tung() { S.gqXu = gqTung(); gqThem(S.gqXu.reduce((a, b) => a + b)); const het = S.gqV.length === 6; ve(!het); },
  het() { while (S.gqV.length < 6) { S.gqXu = gqTung(); gqThem(S.gqXu.reduce((a, b) => a + b)); } ve(); },
  tay(v) { gqThem(v); ve(S.gqV.length < 6); },
  lui() { S.gqV = S.gqV.slice(0, -1); S.gqXu = null; gqNho(); ve(1); },
  lai() { S.gqV = ''; S.gqCau = ''; S.gqXu = null; gqNho(); ve(); },
  luu() { const f = luiLai(), r = { id: rid(), ten: S.gqCau.trim(), so: S.gqV, ngay: T(), ghichu: '' }; D.que.push(r); luu(); Object.assign(S, { gqV: '', gqCau: '', gqXu: null, gqM: 'so', gqX: r.id }); gqNho(); ve(); bao('Đã lưu vào sổ quẻ.', f); },
  chep() { const r = S.gqM === 'so' && D.que.find(x => x.id === S.gqX); chep(r ? gqTomTat(gqTinh(r.so), r.ten, r.ngay) : gqTomTat(gqTinh(S.gqV), S.gqCau.trim(), T())); },
  xoa() { const f = luiLai(); D.que = D.que.filter(r => r.id !== S.gqX); S.gqX = ''; luu(); ve(); bao('Đã xóa khỏi sổ.', f); },
  xem(i) { S.gqX = i; ve(); }, mo(i) { S.gqN = +i; S.gqM = 'tra'; ve(); }, ds() { S.gqX = ''; S.gqN = -1; ve(); }
};
function moQue(id) { if ($('dlg').open) $('dlg').close(); Object.assign(S, { tab: 'ich', ich: 'gq', st: '', gqM: 'so', gqX: id }); ve(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-gq]'); if (!b) return; const [k, x] = b.dataset.gq.split(':'); GQA[k](x); });
document.addEventListener('input', e => { const x = e.target; if (x.id === 'gqCau') { S.gqCau = x.value; gqNho(); } else if (x.id === 'gqTim') { S.gqTim = x.value; $('gqDs').innerHTML = gqLoc(); } });
document.addEventListener('change', e => { if (e.target.id !== 'gqGhi') return; const r = D.que.find(x => x.id === S.gqX); if (!r || r.ghichu === e.target.value.trim()) return; r.ghichu = e.target.value.trim(); luu(); bao('Đã lưu ghi chú.'); });
