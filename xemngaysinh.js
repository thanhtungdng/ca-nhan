/* Phân tích ngày sinh, phần màn hình. Số liệu từ ngaysinh.js, chữ từ loigiai.js.
   S.nsAi: 'nhap' (nhập thông tin) hoặc 'xem' (danh sách đã xem: hồ sơ của mình D.hs đứng đầu, rồi D.nsx).
   S.nsH: người đang mở. S.nsX: 'toi', id trong D.nsx, hoặc trống nếu chưa lưu. */
const NS_MUC = [['tq', 'Tổng quan'], ['ts', 'Thần số'], ['tt', 'Tứ trụ'], ['cs', 'Cung sao'], ['ph', 'Phong thủy'], ['vt', 'Vận trình']];
const NS_MON = ['Thần số', 'Tứ trụ', 'Cung sao'];
const hoaDau = s => s[0].toUpperCase() + s.slice(1), thuongDau = s => s[0].toLowerCase() + s.slice(1);
const cc = ([c, b]) => CAN[c] + ' ' + CHI[b], amDuong = c => c % 2 ? 'Âm' : 'Dương', tenChu = c => CAN[c] + ' ' + HANH[c >> 1];
const nguon = s => `<span class="s ngn">${s}</span>`, doan = (t, s) => `<div class="row doan"><span class="op"><span>${t}</span>${s ? nguon(s) : ''}</span></div>`;
const phan = (x, k = 1) => nf(x, k);

const nsHoSo = () => S.nsX === 'toi' ? D.hs.sinh ? D.hs : null : S.nsH;
function nsVe(ai) { Object.assign(S, { nsAi: ai, nsH: null, nsX: '', nsSua: false, nsTim: '' }); ve(); }
const nsNho = new Map();
function nsTinh(h) { const k = JSON.stringify([h.sinh, h.gio, h.gioi, h.ten, h.noi]); let r = nsNho.get(k); if (!r) { r = tinhNs(h); r.g = ghep(r); if (nsNho.size > 500) nsNho.clear(); nsNho.set(k, r); } return r; }

/* ---- Ghép thành lời ---- */
function nsLoi(r) {
  const h = r.h, ts = r.ts, c = r.tru.chu, mon = v => NS_MON.filter((_, i) => v(i)).join(', ');
  const xep = r.g.slice().sort((a, b) => b.cung - a.cung || Math.abs(b.x) - Math.abs(a.x)), ro = xep.filter(a => a.ro);
  const theo = a => mon(i => a.ben ? a.v[i] >= NGUONG : a.v[i] <= -NGUONG), nguoc = a => mon(i => a.ben ? a.v[i] <= -NGUONG : a.v[i] >= NGUONG);
  const tua = ro.length > 1 ? ro.slice(0, 2).map(a => G_TRUC[a.i][a.ben][0]).join(' và ') : ro.length ? G_TRUC[ro[0].i][ro[0].ben][0] + ', còn lại khá cân bằng' : 'nhiều mặt, không nghiêng hẳn về bên nào';
  const nSo = 'Số chủ đạo ' + ts.cd, nCan = 'Nhật chủ ' + tenChu(c), nCung = 'Mặt Trời ' + CUNG_HD[r.cung], nHanh = 'Hành trội ' + HANH[r.tru.troi];
  const nay = T(), tuoi = Math.max(0, Math.floor(months(h.sinh, nay) / 12)), y = pt(nay)[0], iD = ts.dinh.findIndex(d => d.den === null || tuoi <= d.den), dinh = ts.dinh[iD], sau = ts.dinh[iD + 1];
  const nw = new Date(), tuoiLe = (dn(nay) - dn(h.sinh)) / 365.25, iV = r.van.L.findIndex(v => tuoiLe >= v.tu && tuoiLe < v.tu + 10), van = r.van.L[iV], vanSau = r.van.L[iV + 1];
  return { xep, ro, theo, nguoc, tua: hoaDau(tua), tuoi, y, iD, dinh, sau, van, vanSau, iV,
    manh: [...ro.map(a => [G_TRUC[a.i][a.ben][1], theo(a)]), [G_SO[ts.cd][1], nSo], [G_CAN[c][1], nCan], [G_CUNG[r.cung][1], nCung]],
    yeu: [...ro.map(a => [G_TRUC[a.i][a.ben][2], theo(a)]), [G_SO[ts.cd][2], nSo], [G_CAN[c][2], nCan], [G_CUNG[r.cung][2], nCung]],
    trai: r.g.filter(a => !a.ro && a.v.some(v => v >= NGUONG) && a.v.some(v => v <= -NGUONG)),
    viec: [[hoaDau(G_SO[ts.cd][3]) + '.', nSo], ['Ngành thường gắn với hành ' + HANH[r.tru.troi] + ': ' + G_HANH[r.tru.troi][3] + '.', nHanh], ...(ro.length ? [['Môi trường nên có: ' + ro.slice(0, 3).map(a => G_TRUC[a.i][a.ben][3]).join('; ') + '.', 'Ghép ba môn']] : [])],
    yeuThuong: [[G_SO[ts.cd][4], nSo], [G_CUNG[r.cung][3], nCung], ...(r.trang !== null ? [['Trong lòng: ' + G_TO[Math.floor(r.trang / 30) % 4] + '.', 'Mặt Trăng ' + CUNG_HD[Math.floor(r.trang / 30)]]] : [])],
    tap: [...ro.slice(0, 2).map(a => [G_TRUC[a.i][a.ben][4], 'Cân lại nét ' + G_TRUC[a.i][a.ben][0]]), [G_SO[ts.cd][5], nSo], [hoaDau(G_HANH[r.tru.bu][2]) + '.', 'Thêm hành ' + HANH[r.tru.bu]]] };
}
/* Từng năm: năm cá nhân ghép với can chi của năm */
function nsNam(r, y) {
  const n = namCn(r.h.sinh, y), can = canN(y), chi = chiN(y), q = quanHe(can >> 1, r.tru.hc), tuoi = chiN(r.l.y);
  return { y, n, cc: cc([can, chi]), q, luu: chi === tuoi ? 'Năm tuổi' : (chi + 6) % 12 === tuoi ? 'Năm xung tuổi' : '' };
}
const nsTomTat = (r, L) => [(r.h.ten ? r.h.ten + ', ' : '') + dmy(r.h.sinh) + (r.h.gio ? ' ' + r.h.gio : ''), 'Nét chính: ' + thuongDau(L.tua) + '.', 'Số chủ đạo ' + r.ts.cd + ', nhật chủ ' + tenChu(r.tru.chu) + ', cung ' + CUNG_HD[r.cung] + ', mệnh ' + r.na + '.', '', 'Thế mạnh:', ...L.manh.map(x => '- ' + x[0]), '', 'Cần để ý:', ...L.yeu.map(x => '- ' + x[0]), '', 'Nên tập:', ...L.tap.map(x => '- ' + x[0]), '', 'Tham khảo theo tín ngưỡng, chưa có bằng chứng khoa học.'].join('\n');

/* ---- Các mục ---- */
const NS = {
  tq(r) {
    const L = nsLoi(r), t = r.tru, N = nsNam(r, L.y);
    return `${kqTo('Nét chính', L.tua, L.ro.length ? 'Có từ hai trong ba môn trở lên cùng cho kết quả này' : 'Ba môn cho kết quả trái nhau hoặc đều ở mức vừa', [['Số chủ đạo', r.ts.cd + ', ' + thuongDau(G_SO[r.ts.cd][0])], ['Nhật chủ', tenChu(t.chu) + ', ' + G_CAN[t.chu][0]], ['Cung hoàng đạo', CUNG_HD[r.cung] + ', nhóm ' + NGUYEN_TO[r.cung % 4]], ['Mệnh năm sinh', r.menh + ', ' + r.na]])}
<div class="doi"><div><h2>Năm trục tính cách</h2><section class="card pad"><div class="chu">${NS_MON.map((m, i) => `<span><i class="cham m${i}"></i>${m}</span>`).join('')}</div>${r.g.map(a => `<div class="truc" role="img" aria-label="${TRUC5[a.i].join(' tới ')}: ${a.ro ? 'nghiêng về ' + TRUC5[a.i][a.ben] : 'chưa rõ'}, ${NS_MON.map((m, i) => m + ' ' + phan(a.v[i])).join(', ')}"><span class="${a.ro && !a.ben ? 'on' : ''}">${TRUC5[a.i][0]}</span><span class="${a.ro && a.ben ? 'on' : ''}">${TRUC5[a.i][1]}</span><div>${a.v.map((v, i) => `<i class="cham m${i}" style="left:${50 + v * 23}%"></i>`).join('')}<b style="left:${50 + a.x * 23}%"></b></div><em class="s">${a.ro ? a.cung + ' trên 3 môn nghiêng về ' + TRUC5[a.i][a.ben].toLowerCase() + (a.trai ? ', ' + L.nguoc(a) + ' ngược lại' : '') : L.trai.includes(a) ? 'Các môn trái nhau' : 'Chưa nghiêng rõ'}</em></div>`).join('')}<p class="hint">Vạch đậm là trung bình của ba môn.</p></section>
${L.trai.length ? `<h2>Chỗ các môn trái nhau</h2>${the(L.trai.map(a => doan(G_TRAI[a.i], NS_MON.map((m, i) => a.v[i] >= NGUONG ? m + ': ' + TRUC5[a.i][1].toLowerCase() : a.v[i] <= -NGUONG ? m + ': ' + TRUC5[a.i][0].toLowerCase() : '').filter(Boolean).join(', '))).join(''))}` : ''}
<h2>Xu hướng phát triển</h2>${the(doan(`Bạn đang ở chặng ${L.iD + 1} trên 4${L.dinh.den === null ? '' : ', tới ' + L.dinh.den + ' tuổi'}: ${G_DINH[L.dinh.so]}. Bài học của chặng: ${G_THACH[L.dinh.thach]}.`.replace(/^Bạn/, S.nsX === 'toi' ? 'Bạn' : 'Người này'), 'Đỉnh số ' + L.dinh.so + ', thử thách số ' + L.dinh.thach) + (L.van ? doan(`Vận mười năm ${L.van.namTu} đến ${L.van.namDen} nhấn vào ${G_THAP[L.van.q][1]}.`, 'Đại vận ' + cc([L.van.can, L.van.chi]) + ', nhóm ' + G_THAP[L.van.q][0]) : '') + doan(`Năm ${L.y}: ${G_NAM[N.n][1]}; đồng thời nổi lên chuyện ${G_THAP[N.q][1]}.`, 'Năm cá nhân số ' + N.n + ', năm ' + N.cc) + (L.sau ? doan(`Từ ${L.sau.tu} tuổi trọng tâm chuyển sang ${G_DINH[L.sau.so]}.`, 'Đỉnh kế tiếp số ' + L.sau.so) : ''))}<button class="btn full" data-nsm="vt">Xem từng chặng và 5 năm tới</button></div>
<div><h2>Thế mạnh</h2>${the(L.manh.map(x => doan(...x)).join(''))}<h2>Cần để ý</h2>${the(L.yeu.map(x => doan(...x)).join(''))}<h2>Công việc hợp</h2>${the(L.viec.map(x => doan(...x)).join(''))}<h2>Quan hệ</h2>${the(L.yeuThuong.map(x => doan(...x)).join(''))}<h2>Nên tập</h2>${the(L.tap.map(x => doan(...x)).join(''))}<button class="btn full" data-act="nsChep">Chép bản tóm tắt</button></div></div>
<details><summary>Ghép ba môn như thế nào, tin được tới đâu</summary><p class="s">Mỗi yếu tố (số, can, hành, cung) được app cho điểm từ -2 tới 2 trên từng trục, dựa vào mô tả phổ biến của môn đó. Thần số, tứ trụ và cung sao góp ngang nhau. Bảng điểm này do app tự đặt, không môn nào có sẵn cách ghép chung.</p><p class="s">Thử với 3.000 ngày sinh ngẫu nhiên, khoảng một phần ba cũng có ít nhất một trục được cả ba môn cùng nghiêng về. Vì vậy ba môn trùng nhau là chuyện thường gặp do ngẫu nhiên, không phải bằng chứng là đúng.</p><p class="s">Các câu mô tả tính cách chung chung cũng dễ thấy đúng với bất kỳ ai. Hãy dùng như câu hỏi để tự nhìn lại, không dùng để quyết định công việc, tiền bạc, sức khỏe hay chọn người.</p></details>`;
  },
  ts(r) {
    const s = r.ts, X = [['Ngày sinh', s.ngay, 'riêng ngày ' + pt(r.h.sinh)[2]], ['Thái độ', s.thaiDo, 'ngày cộng tháng'], ...(s.ten ? [['Sứ mệnh', s.ten.all, 'mọi chữ trong tên'], ['Linh hồn', s.ten.ng, 'các nguyên âm'], ['Nhân cách', s.ten.pa, 'các phụ âm'], ['Trưởng thành', s.truong, 'chủ đạo cộng sứ mệnh']] : [])], G = G_SO[s.cd];
    return `<div class="doi"><div>${kqTo('Số chủ đạo', s.cd, G[0])}${s.cd !== s.cd2 ? `<p class="hint">Cách cộng riêng ngày, tháng, năm ra số ${s.cd2} (${G_SO[s.cd2][0].toLowerCase()}). Hai trường phái khác nhau ở chỗ này.</p>` : ''}${the([['Mạnh', G[1]], ['Coi chừng', G[2]], ['Công việc', hoaDau(G[3]) + '.'], ['Quan hệ', G[4]], ['Nên tập', G[5]]].map(x => doan(x[1], x[0])).join(''))}<h2>Các số khác</h2><div class="nums">${X.map(x => `<div><strong>${x[0]}</strong><b>${x[1] || '–'}</b><span class="s">${x[1] ? G_SO[x[1]][0] : 'Không có'}</span><span class="s nho">Từ ${x[2]}</span></div>`).join('')}</div>${s.ten ? '' : '<p class="hint">Thêm họ tên để có số sứ mệnh, linh hồn, nhân cách và trưởng thành.</p>'}</div>
<div><h2>Biểu đồ ngày sinh</h2><div class="card pad"><div class="ba3">${[3, 6, 9, 2, 5, 8, 1, 4, 7].map(n => `<span class="${s.dem[n] ? 'on' : ''}" aria-label="Số ${n}: ${s.dem[n]} lần">${s.dem[n] ? String(n).repeat(Math.min(s.dem[n], 4)) : n}</span>`).join('')}</div></div>${s.mui.length || s.trong.length ? the(s.mui.map(m => doan(`<b>Đủ ${[...m].join(', ')}: ${G_MUI[m][0].toLowerCase()}.</b> ${hoaDau(G_MUI[m][1])}.`)).join('') + s.trong.map(m => doan(`<b>Trống ${[...m].join(', ')}: ${G_MUI[m][0].toLowerCase()}.</b> ${hoaDau(G_MUI[m][2])}.`)).join('')) : trong('Không có hàng nào đủ cả ba số hay trống cả ba số.')}
<h2>Năm cá nhân</h2><div class="card nam">${[-1, 0, 1, 2, 3].map(i => `<div class="${i ? '' : 'on'}"><span class="s">${pt(T())[0] + i}</span><b>${namCn(r.h.sinh, pt(T())[0] + i)}</b></div>`).join('')}</div></div></div>
<details><summary>Cách tính</summary><p class="s">Theo bảng Pythagoras, bỏ dấu tiếng Việt, Đ tính như D. Số chủ đạo cộng mọi chữ số của ngày sinh dương lịch, giữ 11, 22, 33. Biểu đồ đếm số lần mỗi chữ số có trong ngày sinh, bỏ số 0.</p></details>`;
  },
  tt(r) {
    const t = r.tru, ten = ['Năm', 'Tháng', 'Ngày', 'Giờ'], mau = ['#2f9e57', '#d5322b', '#b07908', '#7d8794', '#2766c9'], n = t.tru.length;
    return `<div class="doi"><div>${kqTo('Nhật chủ, tượng trưng cho bản thân', tenChu(t.chu), amDuong(t.chu) + ' ' + HANH[t.hc] + ', ví như ' + G_CAN[t.chu][0], [['Thế', 'Thân ' + t.the], ['Nên thêm hành', HANH[t.bu]]])}
<h2>${n === 4 ? 'Bốn trụ' : 'Ba trụ'}</h2><div class="tru" style="--n:${n}">${t.tru.map(([c, b], i) => `<div class="${i === 2 ? 'on' : ''}"><span class="s">${ten[i]}</span><b style="--h:${mau[c >> 1]}">${CAN[c]}</b><b style="--h:${mau[CHI_HANH[b]]}">${CHI[b]}</b><span class="s">${i === 2 ? 'Bản thân' : thapThan(c, t.chu)}</span></div>`).join('')}</div>${n === 3 ? '<p class="hint">Chưa có giờ sinh nên thiếu trụ giờ, tỷ lệ ngũ hành và thế vượng nhược chỉ là tạm tính.</p>' : ''}
${the(doan(G_CAN[t.chu][1], 'Mạnh') + doan(G_CAN[t.chu][2], 'Coi chừng'))}</div>
<div><h2>Ngũ hành</h2><section class="card pad">${t.diem.map((x, i) => `<div class="hanh"><span>${HANH[i]}</span><span class="bar"><i style="width:${100 * x / Math.max(...t.diem)}%;background:${mau[i]}"></i></span><b>${phan(100 * x / t.tong, 0)}%</b></div>`).join('')}</section>${the(doan(`Trội ${HANH[t.troi]}: ${G_HANH[t.troi][0]}.`) + t.thieu.map(i => doan(`Không có ${HANH[i]}: ${G_HANH[i][1]}.`)).join('') + doan(`Nên thêm ${HANH[t.bu]}: ${G_HANH[t.bu][2]}.`, t.the === 'vượng' ? 'Thân vượng thì thêm hành làm vơi bớt' : t.the === 'nhược' ? 'Thân nhược thì thêm hành bồi đắp' : 'Thân cân bằng thì thêm hành đang ít nhất'))}
<h2>Âm dương</h2><section class="card pad"><div class="ad"><i style="flex:${t.duong}"></i><i style="flex:${t.tong - t.duong}"></i></div><div class="chu"><span>Dương ${t.duong}</span><span>Âm ${t.tong - t.duong}</span></div><p class="s">${t.duong * 2 > t.tong + 2 ? 'Nghiêng về dương: hướng ra ngoài, thích hành động. Nên có lúc tĩnh.' : t.duong * 2 < t.tong - 2 ? 'Nghiêng về âm: hướng vào trong, bền và kín. Nên có lúc bước ra.' : 'Âm dương khá cân bằng.'}</p></section></div></div>
<details><summary>Cách tính</summary><p class="s">Năm đổi ở Lập xuân, tháng đổi ở 12 tiết, ngày đổi lúc 23 giờ. Mỗi can và mỗi chi tính 1 điểm, điểm của chi chia cho các can ẩn (60, 30, 10 phần trăm nếu có ba can). Thân vượng khi phần cùng hành và phần sinh ra Nhật chủ từ 50% trở lên, nhược khi từ 40% trở xuống, chi tháng tính gấp đôi. Thầy xem lá số còn xét hợp, xung, mùa sinh nên có thể kết luận khác.</p></details>`;
  },
  cs(r) {
    const c = r.cung, G = G_CUNG[c], o = (t, k, m) => k === null ? '' : `<div class="row"><span class="day kh">${G_CUNG[Math.floor(k / 30)][0]}&#xFE0E;</span><span class="op"><span class="t">${t} ${CUNG_HD[Math.floor(k / 30)]}</span><span class="s">${m(Math.floor(k / 30))}</span></span></div>`;
    return `<div class="doi"><div>${kqTo('Cung Mặt Trời', G[0] + '&#xFE0E; ' + CUNG_HD[c], 'Ở ' + Math.floor(r.K % 30) + ' độ của cung', [['Nguyên tố', NGUYEN_TO[c % 4]], ['Tính chất', TINH_CHAT[c % 3]], ['Sao chủ quản', SAO_CQ[c]], ['Cung đối diện', CUNG_HD[(c + 6) % 12]]])}
${the(doan(G[1], 'Mạnh') + doan(G[2], 'Coi chừng') + doan(G[3], 'Quan hệ') + doan(`Nhóm ${NGUYEN_TO[c % 4]} ${G_TO[c % 4]}. Tính chất ${TINH_CHAT[c % 3].toLowerCase()} nên ${G_TINH[c % 3]}.`, 'Nguyên tố và tính chất'))}</div>
<div><h2>Ba điểm chính</h2>${the(o('Mặt Trời', r.K, i => 'Cái tôi: ' + G_TO[i % 4]) + o('Mặt Trăng', r.trang, i => 'Cảm xúc: ' + G_TO[i % 4]) + o('Cung mọc', r.moc, i => 'Ấn tượng đầu tiên: ' + G_TO[i % 4]))}${r.trang === null || r.moc === null ? `<p class="hint">${r.gio === null ? 'Cần giờ sinh' + (r.h.noi ? '' : ' và nơi sinh') : 'Cần nơi sinh'} để có ${r.trang === null ? 'Mặt Trăng và cung mọc' : 'cung mọc'}.</p>` : ''}<h2>Hợp để làm việc chung</h2>${the(doan(`${[4, 8].map(k => CUNG_HD[(c + k) % 12]).join(', ')}: cùng nhóm ${NGUYEN_TO[c % 4]}, dễ hiểu nhau.`) + doan(`${[2, 10].map(k => CUNG_HD[(c + k) % 12]).join(', ')}: nhóm bổ trợ, dễ phối hợp.`) + doan(`${[3, 9].map(k => CUNG_HD[(c + k) % 12]).join(', ')}: hay khác cách làm, cần nói rõ kỳ vọng.`))}</div></div>
<details><summary>Cách tính</summary><p class="s">Theo hoàng đạo nhiệt đới của chiêm tinh phương Tây: tính vị trí thật của Mặt Trời và Mặt Trăng lúc sinh, không tra bảng ngày, nên người sinh ngày giáp ranh vẫn ra đúng cung. Cung mọc tính từ giờ và nơi sinh, giờ sinh lệch 4 phút thì cung mọc lệch khoảng 1 độ.</p></details>`;
  },
  ph(r) {
    const y = r.l.y, c = chiN(y), q = r.que, dong = [1, 3, 4, 9].map(k => QUE[k][0]).includes(q[0]), H = HUONG.map(([b, t]) => [t, ...DU[b ^ q[1]]]), hv = ['Sinh khí', 'Thiên y', 'Diên niên', 'Phục vị'], y2 = { 'Sinh khí': 'tài lộc, công việc', 'Thiên y': 'sức khỏe', 'Diên niên': 'quan hệ, gia đạo', 'Phục vị': 'bình ổn' }, khac = HANH[r.tru.bu] !== r.menh && HANH[r.tru.bu] !== ME[r.menh];
    const mau = L => `<span class="gh">${L.map(([n, x]) => `<span class="mau"><i style="background:${x}"></i>${n}</span>`).join('')}</span>`;
    return `<div class="doi"><div>${kqTo('Mệnh năm sinh', r.menh, r.na + ', tuổi ' + CAN[canN(y)] + ' ' + CHI[c], [['Cung', q[0] + ' (' + q[2] + ')'], ['Nhóm', (dong ? 'Đông' : 'Tây') + ' tứ mệnh']])}<div class="card"><dl><dt>Màu mệnh</dt><dd>${mau([...MM[r.menh], ...MM[ME[r.menh]]])}</dd><dt>Màu tứ trụ</dt><dd>${mau(MM[HANH[r.tru.bu]])}</dd><dt>Tuổi hợp</dt><dd>${CHI[(c + 4) % 12]}, ${CHI[(c + 8) % 12]} (tam hợp), ${CHI[mod(1 - c, 12)]} (lục hợp)</dd><dt>Tuổi xung</dt><dd>${CHI[(c + 6) % 12]}</dd></dl></div>${khac ? '<p class="hint">Hai dòng màu khác nhau vì một cách xét mệnh năm sinh, một cách xét hành còn yếu trong bốn trụ. Không có cách nào được coi là chuẩn chung.</p>' : ''}</div>
<div><h2>Hướng tốt</h2>${the(hv.map(n => `<div class="row"><span class="op"><span class="t">${H.find(x => x[1] === n)[0]}</span><span class="s">${n}: ${y2[n]}</span></span></div>`).join(''))}<h2>Hướng nên tránh</h2>${the(H.filter(x => !x[2]).map(x => `<div class="row"><span class="op"><span class="t">${x[0]}</span><span class="s">${x[1]}</span></span></div>`).join(''))}</div></div>
<details><summary>Cách tính</summary><p class="s">Mệnh theo nạp âm của năm sinh âm lịch, đổi năm vào Tết. Cung và tám hướng theo phái Bát trạch, dùng năm âm lịch và giới tính.</p></details>`;
  },
  vt(r) {
    const L = nsLoi(r), h = r.h, ys = pt(h.sinh)[0];
    return `<div class="doi"><div><h2>5 năm tới</h2>${the([0, 1, 2, 3, 4].map(i => { const n = nsNam(r, L.y + i); return `<div class="row"><span class="day"><b>${n.n}</b><span>${n.y}</span></span><span class="op"><span class="t">${G_NAM[n.n][0]}${n.luu ? ` <span class="tag">${n.luu}</span>` : ''}</span><span class="s">${hoaDau(G_NAM[n.n][1])}. Năm ${n.cc} thuộc nhóm ${G_THAP[n.q][0]}: ${G_THAP[n.q][1]}.</span></span></div>`; }).join(''))}<p class="hint">Số lớn là năm cá nhân. Năm tuổi và năm xung tuổi là cách gọi dân gian, thường được khuyên làm việc cẩn thận hơn.</p>
<h2>Bốn đỉnh cuộc đời</h2>${the(r.ts.dinh.map((d, i) => `<div class="row${i === L.iD ? ' nay' : ''}"><span class="day"><b>${d.so}</b><span>Đỉnh ${i + 1}</span></span><span class="op"><span class="t">${d.den === null ? 'Từ ' + d.tu + ' tuổi' : d.tu ? d.tu + ' đến ' + d.den + ' tuổi' : 'Tới ' + d.den + ' tuổi'}${i === L.iD ? ' <span class="tag ok">Hiện tại</span>' : ''}</span><span class="s">${hoaDau(G_DINH[d.so])}. Bài học: ${G_THACH[d.thach]}.</span></span></div>`).join(''))}</div>
<div><h2>Đại vận mười năm</h2>${the(r.van.L.map((v, i) => `<div class="row${i === L.iV ? ' nay' : ''}"><span class="day dv"><b>${CAN[v.can]}</b><span>${CHI[v.chi]}</span></span><span class="op"><span class="t">${v.namTu} đến ${v.namDen}${i === L.iV ? ' <span class="tag ok">Hiện tại</span>' : ''}</span><span class="s">Từ khoảng ${Math.floor(v.tu)} tuổi. Nhóm ${G_THAP[v.q][0]}: ${G_THAP[v.q][1]}.</span></span></div>`).join(''))}${r.gio === null ? '<p class="hint">Chưa có giờ sinh nên mốc bắt đầu đại vận có thể lệch vài tháng.</p>' : ''}</div></div>
<details><summary>Cách tính</summary><p class="s">Đỉnh thứ nhất kéo dài tới tuổi 36 trừ số chủ đạo (số 11 tính là 2, 22 là 4, 33 là 6), hai đỉnh sau mỗi đỉnh 9 năm. Đại vận đi thuận với nam sinh năm can dương và nữ sinh năm can âm, còn lại đi nghịch. Tuổi bắt đầu bằng số ngày từ lúc sinh tới tiết gần nhất theo chiều đó chia cho 3. Đây là chủ đề nên lưu tâm, không phải dự báo sự việc.</p></details>`;
  }
};
const nsNoi = v => `<option value="">Chưa rõ</option>` + Object.entries(NOI).map(([k, a]) => `<option value="${k}"${k === v ? ' selected' : ''}>${a[0]}</option>`).join('');
const nsGt = v => ['Nam', 'Nữ'].map(g => `<option${g === v ? ' selected' : ''}>${g}</option>`).join('');
/* Người quen có đủ ngày, tháng, năm sinh; sinh nhật âm lịch được đổi sang dương */
const nsQuen = () => D.ng.map(p => { const s = docSinh(p.sinh); return s && s.y >= 1901 ? { id: p.id, ten: p.ten, sinh: p.lich === 'Âm' ? fromLunar(s.d, s.m, s.y) : iso(s.y, s.m, s.d), gioi: /^(Nam|Nữ)$/.test(p.gioi) ? p.gioi : '', gio: p.gs || '', noi: Object.keys(NOI).find(k => NOI[k][0] === p.noi) || '' } : null; }).filter(p => p && p.sinh <= T());
/* Giờ và nơi sinh là phần thêm, gập lại để ô chính chỉ còn tên và ngày sinh. Dùng chung với hộp Tên và ngày sinh */
const nsThem = (k, h) => `<details class="nst"${h.gio || h.noi ? ' open' : ''}><summary>Thêm giờ và nơi sinh, nếu biết</summary><div class="hai"><div><label for="${k}O">Giờ sinh</label><input id="${k}O" type="time" value="${esc(h.gio || '')}"></div><div><label for="${k}N">Nơi sinh</label><select id="${k}N">${nsNoi(h.noi)}</select></div></div><p class="hint">Giờ sinh cho thêm trụ giờ và Mặt Trăng. Có cả nơi sinh thì thêm cung mọc.</p></details>`;
const nsForm = (h = {}) => { const Q = nsQuen(); return `<form id="nsF" class="card pad" novalidate>${Q.length ? `<label for="nsQ">Lấy từ người quen</label><select id="nsQ"><option value="">Tự nhập</option>${Q.map(p => `<option value="${p.id}">${esc(p.ten)}, ${dmy(p.sinh)}</option>`).join('')}</select>` : ''}<label for="nsT">Họ tên đầy đủ</label><input id="nsT" maxlength="100" autocomplete="off" value="${esc(h.ten || '')}"><label for="nsS">Ngày sinh dương lịch</label><input id="nsS" type="date" min="1901-01-01" max="${T()}" value="${h.sinh || ''}"><label for="nsG">Giới tính, dùng cho cung phong thủy và đại vận</label><select id="nsG">${nsGt(h.gioi)}</select>${nsThem('ns', h)}${S.nsX ? '' : '<label class="nsc"><input type="checkbox" id="nsC" checked><span>Lưu vào danh sách</span></label>'}<p class="er" id="nsE" role="alert"></p><button class="btn main full">${S.nsX ? 'Lưu và phân tích' : 'Phân tích'}</button>${S.nsX ? '<button type="button" class="btn del full" data-act="nsXoa">Xóa khỏi danh sách</button>' : ''}</form>`; };

/* ---- Danh sách người đã xem. Chỉ lưu thông tin đã nhập, kết quả tính lại mỗi lần mở nên năm hiện tại luôn đúng ---- */
const nsGiong = (a, b) => a.sinh === b.sinh && bo(a.ten).trim() === bo(b.ten).trim();
function luuNsx(h) {
  const r = D.nsx.find(r => r.id === S.nsX) || D.nsx.find(r => nsGiong(r, h)), o = { ten: h.ten, sinh: h.sinh, gio: h.gio, gioi: h.gioi, noi: h.noi, luc: Date.now() };
  if (r) Object.assign(r, o); else D.nsx.push({ id: rid(), ...o });
  luu(); return (r || D.nsx[D.nsx.length - 1]).id;
}
function moNsx(id) { const r = id === 'toi' ? D.hs : D.nsx.find(r => r.id === id); if (!r) return; Object.assign(S, { tab: 'ich', ich: 'ns', st: '', nsAi: 'xem', nsX: id, nsH: r, nsSua: false, nsMuc: 'tq' }); if ($('dlg').open) $('dlg').close(); ve(); }
function nsHang() {
  const k = bo(S.nsTim).trim().split(/\s+/).filter(Boolean), co = r => k.every(x => bo(r.ten + ' ' + dmy(r.sinh)).includes(x)), L = [...(D.hs.sinh ? [{ ...D.hs, id: 'toi' }] : []), ...D.nsx.slice().sort((a, b) => b.luc - a.luc)].filter(co);
  const chua = D.hs.sinh || k.length ? '' : `<button class="row nutd" data-act="hs"><span class="day kh">${ic('plus')}</span><span class="op"><span class="t">Thêm thông tin của tôi</span><span class="s">Luôn nằm đầu danh sách</span></span></button>`;
  return L.length || chua ? the(chua + L.map(h => { const r = nsTinh(h); return `<button class="row nutd" data-mo="nsx:${h.id}"><span class="day kh">${G_CUNG[r.cung][0]}&#xFE0E;</span><span class="op"><span class="t">${esc(h.ten || 'Chưa có tên')}${h.id === 'toi' ? ' <span class="tag">Tôi</span>' : ''}</span><span class="s">${dmy(h.sinh)}, ${tuoiNs(h)}</span><span class="s">${nsLoi(r).tua}</span></span><span class="when">Số ${r.ts.cd}<br>${tenChu(r.tru.chu)}</span></button>`; }).join('')) : trong('Không thấy ai khớp.');
}
const tuoiNs = h => Math.max(0, Math.floor(months(h.sinh, T()) / 12)) + ' tuổi';
const nsDanhSach = () => `<p class="hint nsm0">${D.nsx.length + (D.hs.sinh ? 1 : 0)} người</p>${D.nsx.length > 5 ? `<input id="nsTim" type="search" placeholder="Tìm tên hoặc ngày sinh" aria-label="Tìm trong danh sách" autocomplete="off" value="${esc(S.nsTim)}" style="margin-bottom:12px">` : ''}<div id="nsL">${nsHang()}</div>`;

function manNs() {
  const h = nsHoSo(), toi = S.nsX === 'toi', dau = seg('nsAi', [['nhap', 'Nhập thông tin'], ['xem', 'Đã xem']]);
  if (!h && S.nsAi === 'xem') return dau + nsDanhSach();
  if (!h || S.nsSua) return dau + nsForm(h || {}) + '<p class="hint">Danh sách nằm trên máy này và trong Google Sheet của bạn nếu đã nối Google. Không lưu thì thông tin mất khi đóng app.</p>';
  const r = nsTinh(h), phu = [dmy(h.sinh) + (h.gio ? ' lúc ' + h.gio : ''), h.gioi, h.noi && NOI[h.noi] ? NOI[h.noi][0] : ''].filter(Boolean).join(', ');
  return dau + `<div class="nsv2"><button class="link nsv" data-act="nsDs">Về danh sách</button>${S.nsX ? '' : '<button class="link" data-act="nsLuu">Lưu vào danh sách</button>'}</div>` + `<div class="card"><div class="row"><span class="op"><span class="t">${esc(h.ten || 'Chưa có tên')}</span><span class="s">${esc(phu)}</span><span class="s">${r.l.d}/${r.l.m}${r.l.leap ? ' nhuận' : ''} âm lịch, năm ${CAN[canN(r.l.y)]} ${CHI[chiN(r.l.y)]}</span></span><button class="btn" data-act="${toi ? 'hs' : 'nsSua'}">Đổi</button></div></div>${r.nhac.map(n => `<p class="hint nsn">${esc(n)}</p>`).join('')}${toi && !h.gio ? '<p class="hint">Thêm giờ và nơi sinh ở nút Đổi để có trụ giờ, Mặt Trăng và cung mọc.</p>' : ''}
<div class="chips nsm" role="group" aria-label="Các phần phân tích">${NS_MUC.map(([k, t]) => `<button data-nsm="${k}" class="${S.nsMuc === k ? 'on' : ''}" aria-pressed="${S.nsMuc === k}">${t}</button>`).join('')}</div>${NS[S.nsMuc](r)}${TK}`;
}
function ghiNs() {
  const h = { ten: $('nsT').value.trim(), sinh: $('nsS').value, gio: $('nsO').value, gioi: $('nsG').value, noi: $('nsN').value };
  if (!/^\d{4}-\d\d-\d\d$/.test(h.sinh) || h.sinh < '1901-01-01' || h.sinh > T()) { $('nsE').textContent = 'Cần ngày sinh từ 1901 tới hôm nay.'; return $('nsS').focus(); }
  if (!S.nsX && D.hs.sinh && nsGiong(D.hs, h)) {   // nhập lại đúng mình: mở hồ sơ của mình, thêm giờ và nơi sinh nếu vừa nhập, không tạo dòng thứ hai
    if ((h.gio && h.gio !== D.hs.gio) || (h.noi && h.noi !== D.hs.noi)) { D.hs = { ...D.hs, ...(h.gio ? { gio: h.gio } : {}), ...(h.noi ? { noi: h.noi } : {}) }; luu(); }
    document.activeElement.blur(); moNsx('toi'); return bao('Đây là thông tin của bạn, có sẵn ở đầu danh sách.');
  }
  const sua = !!S.nsX, luu1 = sua || $('nsC').checked, co = !sua && luu1 && D.nsx.some(r => nsGiong(r, h));
  if (luu1) { S.nsX = luuNsx(h); S.nsAi = 'xem'; }
  S.nsH = h; S.nsSua = false; S.nsMuc = 'tq'; document.activeElement.blur(); ve();
  if (luu1) bao(sua ? 'Đã lưu.' : co ? 'Người này đã có trong danh sách, đã cập nhật.' : 'Đã lưu vào danh sách.');
}
