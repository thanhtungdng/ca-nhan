/* Phong thủy, phần tính. Hướng đánh số 0 tới 7 từ Bắc theo chiều kim đồng hồ (như HUONG, HUONG8); cung Lạc thư 1 tới 9, 5 là trung cung.
   Bát trạch: cung phi theo năm âm lịch. Huyền không phi tinh theo phái Thẩm thị, năm và vận đổi ở Lập xuân.
   02/01/2027: 216 tinh bàn (9 vận, 24 sơn) khớp @soul-atelier/xuankong và @nhatnguyet/fengshui; cung phi, du niên 1930-2029, sao năm 2010-2039
   và thước Lỗ Ban 0,1-300 cm khớp @nhatnguyet/fengshui. Thế quái (kiêm hướng) chỉ so một ví dụ trong bài viết. Khớp nghĩa là tính đúng theo sách, không phải là phong thủy đúng. */
const PT_LT = [1, 8, 3, 4, 9, 2, 7, 6], PT_TRUNG = 8;   // cung Lạc thư của từng hướng; khu số 8 là giữa nhà
const PT_SON = ['Nhâm', 'Tý', 'Quý', 'Sửu', 'Cấn', 'Dần', 'Giáp', 'Mão', 'Ất', 'Thìn', 'Tốn', 'Tỵ', 'Bính', 'Ngọ', 'Đinh', 'Mùi', 'Khôn', 'Thân', 'Canh', 'Dậu', 'Tân', 'Tuất', 'Càn', 'Hợi'];
/* Sao thay khi kiêm hướng (thế quái), xếp theo PT_SON: Tý Quý Giáp Thân 1; Nhâm Mão Ất Mùi Khôn 2; Tuất Càn Hợi Thìn Tốn Tỵ 6; Sửu Cấn Bính Dậu Tân 7; Dần Ngọ Đinh Canh 9 */
const PT_THE = [2, 1, 1, 7, 7, 9, 1, 2, 2, 6, 6, 6, 7, 9, 9, 2, 2, 1, 9, 7, 7, 6, 6, 6];
const PT_HS = ['', 'Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Hỏa'];
const ptSo9 = n => mod(n - 1, 9) + 1, ptCung = c => c === PT_TRUNG ? 5 : PT_LT[c], ptKhu = l => l === 5 ? PT_TRUNG : PT_LT.indexOf(l);
const ptVan = y => mod(Math.floor((y - 1864) / 20), 9) + 1;
const ptHuongDo = d => Math.floor(mod(d + 22.5, 360) / 45);
/* Một số đo la bàn: sơn, độ lệch khỏi tim sơn, có kiêm hướng không, có sát đường ranh không */
function ptSon(d) {
  const k = mod(d + 22.5, 360), s = Math.floor(k / 15), lech = k - s * 15 - 7.5, xa = 7.5 - Math.abs(lech), ke = mod(s + (lech < 0 ? -1 : 1), 24);
  return { s, ten: PT_SON[s], h: Math.floor(s / 3), p: s % 3, lech, kiem: Math.abs(lech) > 4.5, ke, ranh: xa < 1.5 ? Math.floor(ke / 3) !== Math.floor(s / 3) ? 2 : 1 : 0 };
}
/* Sao nhập giữa rồi bay theo thứ tự cung 5 6 7 8 9 1 2 3 4; trả về mảng theo cung Lạc thư */
const ptBay = (s, thuan) => { const r = [0]; for (let c = 1; c <= 9; c++) r[c] = ptSo9(s + (thuan ? 1 : -1) * (c - 5)); return r; };
const ptDuong = (l, p) => l % 2 ? p === 0 : p !== 0;   // bốn hướng chính: địa nguyên dương; bốn hướng góc: thiên, nhân nguyên dương
/* Lập tinh bàn: van là vận của nhà, d là độ hướng nhà */
function ptBan(van, d) {
  const H = ptSon(d), so = [], V = ptBay(van, true), bay1 = s => {
    const l = PT_LT[Math.floor(s / 3)], p = s % 3, n = V[l], thuan = n === 5 ? ptDuong(l, p) : ptDuong(n, p), g = H.kiem && n !== 5 ? PT_THE[ptKhu(n) * 3 + p] : n;
    so.push(g); return ptBay(g, thuan);
  };
  const toa = (H.s + 12) % 24, S0 = bay1(toa), W = bay1(H.s), lt = PT_LT[Math.floor(toa / 3)], lh = PT_LT[H.h], ss = S0[lt] === van, sh = S0[lh] === van, hs = W[lt] === van, hh = W[lh] === van;
  const cach = ss && hh ? 'vuong' : sh && hs ? 'dao' : sh && hh ? 'huong' : ss && hs ? 'toa' : '', moi = f => [1, 2, 3, 4, 5, 6, 7, 8, 9].every(f), G = [];
  if (moi(c => S0[c] + V[c] === 10)) G.push('thapS'); if (moi(c => W[c] + V[c] === 10)) G.push('thapH');
  const ba = c => [V[c], S0[c], W[c]], pm = c => new Set(ba(c)).size === 3 && new Set(ba(c).map(x => x % 3)).size === 1, lc = c => { const s = new Set(ba(c)); return s.size === 3 && [...s].some(x => s.has(ptSo9(x + 1)) && s.has(ptSo9(x + 2))); };
  if (moi(pm)) G.push('phumau'); else if (moi(lc)) G.push('lienchau');
  if (moi(c => S0[c] === c)) G.push('phucS'); if (moi(c => W[c] === c)) G.push('phucH'); if (moi(c => S0[c] + c === 10)) G.push('phanS'); if (moi(c => W[c] + c === 10)) G.push('phanH');
  return { van, H, toa, V, S: S0, W, lt, lh, cach, G };
}
/* Khí của sao trong vận đang chạy: 2 vượng, 1 sinh khí, 0 trung tính, -1 suy, -2 hung */
function ptKhi(s, van) {
  const k = mod(s - van, 9);
  if (!k) return [2, 'vượng']; if (s === 5) return [-2, 'hung']; if (k === 1) return [2, 'sinh khí'];
  if (s === 2) return [k === 2 ? 0 : -2, k === 2 ? 'đang lên, còn dè chừng' : 'bệnh phù']; if (k === 2) return [1, 'đang lên']; if (k === 8) return [s === 8 ? 1 : 0, 'vừa qua lúc vượng']; return s === 6 || s === 8 || s === 1 ? [0, 'suy nhẹ'] : [-1, 'suy'];
}
/* Cân hai sao: khắc nhau thì lấy hành đứng giữa; có sao Thổ xấu thì dùng Kim làm vơi */
function ptCan(a, b) { const x = PT_HS[a], y = PT_HS[b]; if (a === 5 || b === 5) return 'Kim'; if (HT_KHAC[x] === y || HT_KHAC[y] === x) { const [u, v] = HT_KHAC[x] === y ? [x, y] : [y, x]; return HANH.find(h => ME[h] === u && ME[v] === h); } return ''; }
const ptLam = h => HANH.find(k => ME[k] === h);   // hành mà h sinh ra, dùng để làm vơi h

/* ---- Năm và tháng theo tiết khí ---- */
const ptLuc = d => { const K = kinhNg(d), [y, m] = pt(d); return { nam: m <= 2 && K >= 270 && K < 315 ? y - 1 : y, t: Math.floor(mod(K - 315, 360) / 30) }; };
const ptNho = new Map();
function ptTiet(nam, t) {   // ngày bắt đầu tháng t (0 là tháng Dần) của năm phong thủy
  const k = nam * 12 + t; if (ptNho.has(k)) return ptNho.get(k);
  let d = cong(iso(nam, 2, 4), Math.round(t * 30.44) - 6); while (ptLuc(d).t !== t || ptLuc(d).nam !== nam) d = cong(d, 1);
  ptNho.set(k, d); return d;
}
const ptSaoNam = y => ptSo9(2027 - y), ptSaoThang = (y, t) => ptSo9([8, 5, 2][chiN(y) % 3] - t);
function ptPham(y) {   // hướng kiêng theo năm
  const c = chiN(y), h = k => ptHuongDo(k * 30);
  return { tt: h(c), ttDo: c * 30, tp: h((c + 6) % 12), tpDo: (c + 6) % 12 * 30, ts: [4, 2, 0, 6][c % 4], ngu: ptKhu(ptBay(ptSaoNam(y), true).indexOf(5)), nhi: ptKhu(ptBay(ptSaoNam(y), true).indexOf(2)) };
}
function ptTuoiNam(c, y) {   // con giáp c với Thái tuế năm y
  const n = chiN(y), co = L => htCo(L, c, n), hai = mod(c + n, 12) === 7;
  return [c === n && ['Trực Thái tuế', 'năm tuổi, dân gian khuyên làm việc chắc chắn, bớt mạo hiểm', 'no'], mod(c - n, 12) === 6 && ['Xung Thái tuế', 'năm dễ có thay đổi chỗ ở, công việc; nên chủ động chọn thay đổi', 'no'], (co(HT_HINH) || c === n && [4, 6, 9, 11].includes(c)) && ['Hình Thái tuế', 'chú ý giấy tờ, lời nói, tranh cãi', 'no'], hai && ['Hại Thái tuế', 'chọn kỹ người hợp tác, chuyện bảo lãnh, cho vay', 'no'], co(HT_PHA) && ['Phá Thái tuế', 'việc chung dễ dở dang, nên chia nhỏ và ghi rõ', 'no'], mod(c + n, 12) === 1 && ['Lục hợp Thái tuế', 'dễ có người hỗ trợ', 'ok'], c !== n && (c - n) % 4 === 0 && ['Tam hợp Thái tuế', 'thuận cho việc làm chung', 'ok']].filter(Boolean);
}

/* ---- Bát trạch ---- */
const PT_DG = { 'Sinh khí': 2, 'Thiên y': 2, 'Diên niên': 2, 'Phục vị': 1, 'Họa hại': -1, 'Lục sát': -1, 'Ngũ quỷ': -2, 'Tuyệt mệnh': -2 };
const ptDong = q => ['Khảm', 'Chấn', 'Tốn', 'Ly'].includes(q[0]), ptQ = o => cung(o.y, o.g === 'Nam'), ptDu = (q, h) => DU[HUONG[h][0] ^ q[1]];
const ptTot = q => ['Sinh khí', 'Thiên y', 'Diên niên', 'Phục vị'].map(s => [s, HUONG8.findIndex((_, h) => ptDu(q, h)[0] === s)]);

/* ---- Xét một phòng hoặc một món trong nhà ----
   N: { do, nam, chu }. r: { l: loại, c: khu 0..8, h: hướng quay hoặc -1, ai }. van: vận đang chạy.
   Mỗi lý do: [điểm, nhóm, câu]. Điểm là app tự đặt để xếp thứ tự, sách không cho điểm. */
function ptXet(N, r, van, nguoi) {
  const L = [], them = (d, k, s) => L.push([d, k, s]), q = ptQ(nguoi || N.chu), P = PT_PHONG[r.l], ten = nguoi && nguoi.ten ? nguoi.ten : 'chủ nhà';
  const giua = r.c === PT_TRUNG, u = giua ? null : ptDu(q, r.c);
  if (u) {
    const g = PT_DG[u[0]];
    if (P.bt === 'tot') them(g, 'Khu', `Nằm ở cung ${u[0]} của ${ten}, ${PT_DU[u[0]][0]}.`);
    else if (P.bt === 'xau') them(u[1] ? r.l === 'bep' ? 0 : -1 : 1, 'Khu', u[1] ? r.l === 'bep' ? `Nằm ở cung ${u[0]}, thuộc nhóm tốt. Sách cũ muốn bếp đặt ở cung xấu, nhưng có chuyên gia cho rằng bếp hiện đại đặt ở cung tốt cũng được.` : `Chiếm mất cung ${u[0]} là cung tốt của ${ten}.` : `Nằm ở cung ${u[0]}, dùng chỗ xấu cho ${P.ten.toLowerCase()} là đúng cách.`);
  } else if (['wc', 'bep', 'thang'].includes(r.l)) them(-2, 'Khu', `${P.ten} ở giữa nhà, chỗ sách khuyên để thoáng và sạch.`);
  if (r.h >= 0 && P.h) { const v = ptDu(q, r.h); them(PT_DG[v[0]], 'Hướng', `${P.h} ${HUONG8[r.h]}, là hướng ${v[0]} của ${ten}, ${PT_DU[v[0]][0]}.`); }
  if (r.l === 'bep' && r.c === 7) them(-1, 'Khu', 'Bếp ở Tây Bắc, cung Càn thuộc Kim, lửa khắc Kim. Sách gọi là lửa đốt cửa trời.');
  if (r.l === 'nuoc' && r.c === ptKhu(10 - van)) them(1, 'Vận', `${HUONG8[r.c]} là phương linh thần của vận ${van}, hợp đặt nước.`);
  if (r.l === 'nuoc' && r.c === ptKhu(van)) them(-2, 'Vận', `${HUONG8[r.c]} là phương chính thần của vận ${van}, nên khô ráo, không đặt nước.`);
  if (N.nam) {
    const B = ptBan(ptVan(N.nam), N.do), l = ptCung(r.c), s = B.S[l], w = B.W[l], x = P.sao === 'son' ? s : w, k = ptKhi(x, van), loai = P.sao === 'son' ? 'Sơn tinh' : 'Hướng tinh';
    if (P.sao === 'xau') them(k[0] > 1 ? -1 : k[0] < 0 ? 1 : 0, 'Phi tinh', `Hướng tinh ${w} đang ${k[1]}${k[0] > 1 ? ', để ' + P.ten.toLowerCase() + ' ở đây là bỏ phí chỗ tốt' : k[0] < 0 ? ', để ' + P.ten.toLowerCase() + ' ở đây là hợp' : ''}.`);
    else if (P.sao === 'lua') { const ky = [s, w].filter(z => z === 5 || z === 2 && ptKhi(2, van)[0] < 1); if (ky.length) them(-1, 'Phi tinh', `Có sao ${ky[0]} thuộc Thổ xấu, lửa bếp sinh Thổ nên làm sao này mạnh thêm.`); else if ([3, 4].includes(w) || [3, 4].includes(s)) them(1, 'Phi tinh', 'Có sao 3 hoặc 4 thuộc Mộc, Mộc sinh Hỏa nên hợp với bếp.'); else if (w === 6 || s === 6) them(-1, 'Phi tinh', 'Có sao 6 thuộc Kim, gặp lửa bếp là khắc.'); else them(0, 'Phi tinh', `Sơn tinh ${s}, hướng tinh ${w}, không kỵ bếp.`); }
    else them(k[0], 'Phi tinh', `${loai} ${x} đang ${k[1]}${P.sao === 'son' ? ', sơn tinh lo sức khỏe và người ở' : ', hướng tinh lo tài lộc và chuyện đi lại'}.`);
    if (r.l === 'lam' && [s, w].includes(1) && [s, w].includes(4)) them(1, 'Phi tinh', 'Cặp sao 1 và 4 đi cùng nhau, sách coi là chỗ học và viết tốt nhất.');
    if ([s, w].includes(5) && [s, w].includes(2) && P.sao !== 'xau') them(-1, 'Phi tinh', 'Cặp sao 2 và 5 đi cùng nhau, chỗ này nên yên tĩnh.');
  }
  const d = L.reduce((t, x) => t + x[0], 0);
  return { L, d, muc: d >= 2 ? 2 : d >= 0 ? 1 : 0, u };
}
/* Khu nên đặt từng loại phòng: thử cả tám khu, lấy ba khu cao điểm nhất */
const ptGoiY = (N, l, van, nguoi) => HUONG8.map((_, c) => [c, ptXet(N, { l, c, h: -1 }, van, nguoi)]).sort((a, b) => b[1].d - a[1].d).filter((x, i) => i < 3 && x[1].d > 0);

/* ---- Thước Lỗ Ban: x tính bằng cm ---- */
function ptLo(loai, x) { const R = PT_THUOC[loai], n = R.L.length, k = R.dai / n, v = mod(x + 1e-7, R.dai), i = Math.min(n - 1, Math.floor(v / k)), m = R.L[i][2].length; return { i, R, v, cung: R.L[i], tot: R.L[i][1], j: m ? Math.min(m - 1, Math.floor((v - i * k) / (k / m))) : -1 }; }
/* Các khoảng đẹp quanh x: [từ, đến, tên cung], làm tròn vào trong tới 1 mm */
function ptLoKhoang(loai, tu, den) { const R = PT_THUOC[loai], k = R.dai / R.L.length, O = []; for (let i = Math.floor(tu / k); i * k < den; i++) { const c = R.L[mod(i, R.L.length)]; if (!c[1]) continue; const a = Math.ceil(i * k * 10 - 1e-6) / 10, b = Math.floor((i + 1) * k * 10 - 1e-6) / 10; if (b >= tu) O.push([Math.max(a, .1), b, c[0]]); } return O; }

/* Kiểm một nhà lấy từ file sao lưu; hỏng phần chính thì bỏ cả mục, hỏng phòng nào bỏ phòng đó */
function ptSach(o) {
  const d = +o.do, nguoi = a => a && Number.isInteger(a.y) && a.y >= 1901 && a.y <= 2099 ? { id: /^[a-z0-9_]{0,20}$/i.test(a.id) ? a.id : '', ten: String(a.ten ?? '').slice(0, 100), y: a.y, g: a.g === 'Nữ' ? 'Nữ' : 'Nam' } : null, chu = nguoi(o.chu), id = s => /^[a-z0-9_]{2,20}$/i.test(s);
  if (!(d >= 0 && d < 360) || !chu) return null;
  return { id: o.id, ten: o.ten, kieu: o.kieu === 'cc' ? 'cc' : 'dat', do: String(d), ud: o.ud ? '1' : '', nam: +o.nam >= 1864 && +o.nam <= 2099 ? String(Math.round(+o.nam)) : '', chu, ghichu: String(o.ghichu ?? '').slice(0, 2000),
    p: (Array.isArray(o.p) ? o.p : []).filter(r => r && id(r.id) && Object.hasOwn(PT_PHONG, r.l) && Number.isInteger(r.c) && r.c >= 0 && r.c <= 8).slice(0, 60).map(r => ({ id: r.id, l: r.l, c: r.c, h: Number.isInteger(r.h) && r.h >= 0 && r.h < 8 ? r.h : -1, ai: nguoi(r.ai) })),
    kt: Object.fromEntries(PT_KT.flatMap(x => x[1]).map(x => x[0]).filter(m => o.kt && /^[dc]$/.test(o.kt[m])).map(m => [m, o.kt[m]])) };
}
