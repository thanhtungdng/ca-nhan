/* Màn hình Văn khấn. Lời văn ở vankhan.js.
   S.vkB: id bài đang mở, trống là danh sách. S.vkD: ngày cúng đang chọn. S.vkG: id người trong D.gio. S.vkM: bai | le | lam.
   D.gio: ngày giỗ (đồng bộ). D.hs.dc, hok, cms: địa chỉ, họ gia tiên, cha mẹ đã mất (c, m, cm). Ô điền riêng từng lễ và lễ vật đã tích giữ trên máy (tk_vkf, tk_vkl). */
Object.assign(S, { vkB: '', vkD: '', vkG: '', vkM: 'bai' });
const vkBai = id => VKH.find(b => b.id === id), vkHo = () => D.hs.hok || (D.hs.ten || '').trim().split(/\s+/)[0] || '';
const VK_O = { lydo: ['Khởi công việc gì', 'Ví dụ: xây nhà mới', 'xây dựng ngôi nhà mới'], hieu: ['Mở gì, tên gì', 'Ví dụ: cửa hàng Bình An', ''], xe: ['Loại xe, biển số', 'Ví dụ: Honda Vision, biển số …', ''], dcm: ['Địa chỉ nhà mới', 'Số nhà, đường, phường xã, tỉnh thành', ''] };
const VK_HOI = { dt: 'lydo', kt: 'hieu', xe: 'xe', nt: 'dcm' };
/* ---- Ngày ---- */
function vkMat(r) { const s = docSinh(r.mat); return s && s.d < 31 ? s : null; }
function vkGio(r, tu) {   // kỳ giỗ kế tiếp từ ngày tu: ngày và lần thứ mấy; tháng thiếu thì lấy ngày cuối tháng
  const s = vkMat(r); if (!s) return null; let y = toLunar(tu).y - 1, d = ''; for (let i = 0; i < 4 && !(d >= tu); i++) { y++; d = fromLunar(s.d, s.m, y); }
  return { d, lan: s.y ? y - s.y : 0, y };
}
const vkLoaiGio = n => n === 1 ? 'gio-1' : n === 2 ? 'gio-2' : 'gio-t';
const VK_AM = { ot: [23, 12], 'm1-tl': [1, 1], 'm1-gt': [1, 1], hv: [3, 1], rg: [15, 1], hta: [3, 3], dn: [5, 5], 'vl-tl': [15, 7], 'vl-gt': [15, 7], 'vl-cs': [15, 7], ttu: [15, 8] };
function vkNgay(id, t = T()) {   // ngày cúng gần nhất kể từ t
  const y = toLunar(t).y, a = VK_AM[id], tim = f => { for (let i = 0, d = t; i < 400; i++, d = cong(d, 1)) if (f(d)) return d; return t; };
  if (a) { const d = fromLunar(a[0], a[1], y); return d >= t ? d : fromLunar(a[0], a[1], y + 1); }
  if (['tn', 'gt-nt', 'gt-tn'].includes(id)) return cong(fromLunar(1, 1, y + 1), -1);
  if (id.startsWith('mr')) return tim(d => [1, 15].includes(toLunar(d).d));
  if (id.startsWith('tm')) return tim(d => tietMoi(d) === 'Thanh minh');
  if (id.startsWith('gio')) { const r = D.gio.find(r => r.id === S.vkG), g = r && vkGio(r, t); return g ? id === 'gio-tl' && g.d > t ? cong(g.d, -1) : g.d : t; }
  return t;
}
/* ---- Điền chữ ---- */
function vkDien() {
  const d = S.vkD || T(), l = toLunar(d), F = LS.js('vkf', {}), r = D.gio.find(r => r.id === S.vkG), s = r && vkMat(r), nam = y => CAN[canN(y)] + ' ' + CHI[chiN(y)], c = D.hs.cms || '';
  const cu = l.m === 1 && l.d === 1 ? l.y - 1 : l.y, x = r && Object.values(XUNG).find(x => x[0] === r.xung), g = r && vkGio(r, d);
  return { ten: D.hs.ten, dc: D.hs.dc, ho: vkHo(), ngay: ngayChu(l), nam: nam(l.y), hk: hkNam(l.y), hkcu: hkNam(cu), hkmoi: hkNam(cu + 1), namcu: nam(cu), nammoi: nam(cu + 1),
    khao: 'các cụ Tổ khảo, Tổ tỷ' + (c.includes('c') ? ', Hiển khảo' : '') + (c.includes('m') ? ', Hiển tỷ' : ''), nguoi: r ? [x && x[1], r.ten].filter(Boolean).join(' ') : '', namat: s ? `${s.d} tháng ${THC[s.m]}${s.y ? ' năm ' + nam(s.y) : ''}` : '', mo: r && r.mo, honay: g && g.d === d ? 'Hôm nay' : 'Ngày mai',
    lydo: F.lydo || VK_O.lydo[2], hieu: F.hieu, xe: F.xe, dcm: F.dcm };
}
const VK_THIEU = { ten: 'họ tên', dc: 'địa chỉ', ho: 'họ', nguoi: 'người mất', namat: 'ngày mất', mo: 'nơi đặt mộ', hieu: 'cửa hàng', xe: 'loại xe, biển số', dcm: 'địa chỉ nhà mới' };
function vkChu(b, html) {
  const v = vkDien(), day = s => { const t = s.replace(/^[!-]/, '').replace('(3 lần)', '(3\u00a0lần)'); if (!html) return t.replace(/\{(\w+)\}/g, (_, k) => v[k] || '…………'); const h = esc(t).replace(/\{(\w+)\}/g, (_, k) => v[k] ? `<b>${esc(v[k])}</b>` : `<mark>${VK_THIEU[k]}</mark>`).replace(/\n/g, '<br>'); return s[0] === '!' ? `<p class="vk-ni">${h}</p>` : s[0] === '-' ? `<p class="vk-ky">${h}</p>` : `<p>${h}</p>`; };
  return b.bai.map(day).join(html ? '' : '\n\n');
}
const vkCon = b => { const v = vkDien(), K = new Set(b.bai.join(' ').match(/\{(\w+)\}/g).map(x => x.slice(1, -1))); return [...K].filter(k => !v[k]).map(k => VK_THIEU[k]); };
/* ---- Danh sách ---- */
function vkSap() {   // các lễ trong 60 ngày tới, gộp bài cùng lễ
  const t = T(), R = [], them = (d, ten, b, g = '') => d && d >= t && dn(d) - dn(t) <= 60 && R.push({ d, ten, b, g });
  let a = vkNgay('mr-gt', t); for (let i = 0; i < 2; i++) { const l = toLunar(a); if (!(l.d === 1 && l.m === 1) && !(l.d === 15 && [1, 7, 8].includes(l.m))) them(a, `${l.d === 1 ? 'Mùng một' : 'Rằm'} tháng ${THC[l.m]}`, 'mr-tl'); a = vkNgay('mr-gt', cong(a, 1)); }
  [['ot', 'Ông Công ông Táo'], ['tn', 'Tất niên, giao thừa'], ['m1-tl', 'Mùng một Tết'], ['hv', 'Hóa vàng'], ['rg', 'Rằm tháng Giêng'], ['hta', 'Tết Hàn thực'], ['tm-tl', 'Thanh minh'], ['dn', 'Tết Đoan ngọ'], ['vl-tl', 'Rằm tháng Bảy'], ['ttu', 'Trung thu']].forEach(([b, n]) => them(vkNgay(b, t), n, b));
  D.gio.forEach(r => { const g = vkGio(r, t); if (g) them(g.d, 'Giỗ ' + r.ten, vkLoaiGio(g.lan), r.id); });
  return R.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
}
const vkTin = () => { const h = D.hs; return `<section class="card pad vk-tin"><div class="row"><span class="op"><span class="t">${esc(h.ten) || 'Chưa có họ tên'}</span><span class="s">${h.dc ? esc(h.dc) : 'Chưa có địa chỉ'}</span><span class="s">Gia tiên họ ${esc(vkHo()) || '…'}</span></span><button class="btn" data-vk="tin">${h.ten && h.dc ? 'Sửa' : 'Điền'}</button></div></section>`; };
const vkDs = () => {
  const L = vkSap();
  return `<div class="doi"><div><h2>Sắp tới</h2>${L.length ? the(L.slice(0, 6).map(r => `<button class="row nutd" data-vk="mo:${r.b}:${r.d}:${r.g}">${oNgay(r.d)}<span class="op"><span class="t">${esc(r.ten)}</span><span class="s">${thu(r.d)}, ${toLunar(r.d).d}/${toLunar(r.d).m} âm</span></span><span class="when">${rel(r.d)}</span></button>`).join('')) : trong('60 ngày tới chưa có lễ nào.')}
<h2>Điền sẵn vào bài khấn</h2>${vkTin()}<h2>Ngày giỗ</h2>${D.gio.length ? the(D.gio.map(r => { const g = vkGio(r, T()); return `<div class="row">${g ? oNgay(g.d) : '<span class="day">–</span>'}<button class="op" ${g ? `data-vk="mo:${vkLoaiGio(g.lan)}:${g.d}:${r.id}"` : `data-mo="gio:${r.id}"`}><span class="t">${esc(r.ten)}</span><span class="s">${esc([r.xung === 'Người khác' ? '' : r.xung, g && g.lan > 0 ? 'giỗ lần ' + g.lan : '', g ? rel(g.d).toLowerCase() : 'ngày mất chưa đúng'].filter(Boolean).join(', '))}</span></button><button class="link" data-mo="gio:${r.id}">Sửa</button></div>`; }).join('')) : ''}<button class="btn full" data-them="gio">Thêm ngày giỗ</button><p class="hint">Ghi một lần, tới ngày app chọn đúng bài giỗ đầu, giỗ hết hoặc giỗ thường và điền tên.</p></div>
<div>${Object.keys(VKH_NHOM).map(n => `<h2>${VKH_NHOM[n]}</h2>` + the(VKH.filter(b => b.nhom === n).map(b => `<button class="row nutd vk-d" data-vk="mo:${b.id}"><span class="op"><span class="t">${b.ten}</span></span>${ic('right')}</button>`).join(''))).join('')}</div></div>`;
};
/* ---- Một bài ---- */
function vkMot(b) {
  const d = S.vkD, l = toLunar(d), ck = VK_HOI[b.hoi], F = LS.js('vkf', {}), da = new Set((LS.js('vkl', {})[b.id + d]) || []), thieu = vkCon(b), phut = Math.max(1, Math.round(vkChu(b).split(/\s+/).length / 110));
  const nutNhac = b.hoi === 'gio' && S.vkG && !b.id.startsWith('tm') ? `<button class="btn full" data-vk="nhac">Nhắc ngày giỗ hằng năm</button>` : '';
  const bai = `<section class="card pad vk-bai">${vkChu(b, 1)}</section>`, le = the(b.le.map((x, i) => `<label class="row vk-le"><input type="checkbox" data-vkle="${i}"${da.has(i) ? ' checked' : ''}><span>${x}</span></label>`).join('')) + '<p class="hint">Lễ vật tùy vùng, tùy nhà. Thiếu vài thứ vẫn cúng được, các nguồn đều nhấn vào lòng thành.</p>', lam = `<section class="card pad"><ol class="vk-b">${b.buoc.map(x => `<li>${x}</li>`).join('')}</ol></section>`;
  return `<button class="link gq-ve" data-vk="ds">${ic('left')}Các bài khấn</button><div class="doi"><div><section class="card pad"><h2 class="xt">${b.ten}</h2><p class="vk-k"><b>Khi nào</b>${b.khi}</p><p class="vk-k"><b>Ở đâu</b>${b.noi}</p>
<label for="vkD">Ngày cúng</label><input id="vkD" type="date" min="${VL_A}" max="${VL_B}" value="${d}"><p class="s vk-am">${thu(d)}, ${ngayChu(l)}</p>
${b.hoi === 'gio' ? (D.gio.length ? `<label for="vkG">Người mất</label><select id="vkG"><option value="">Chọn người</option>${D.gio.map(r => `<option value="${r.id}"${r.id === S.vkG ? ' selected' : ''}>${esc(r.ten)}</option>`).join('')}</select>` : '<button class="btn full" data-them="gio">Thêm người mất để điền tên</button>') : ''}
${ck ? `<label for="vkO">${VK_O[ck][0]}</label><input id="vkO" data-k="${ck}" maxlength="200" autocomplete="off" placeholder="${VK_O[ck][1]}" value="${esc(F[ck] || '')}">` : ''}
${thieu.length ? `<p class="vk-th">Còn trống: ${thieu.join(', ')}.${thieu.some(x => ['họ tên', 'địa chỉ', 'họ'].includes(x)) ? ' <button class="link" data-vk="tin">Điền</button>' : ''}</p>` : ''}</section>
<button class="btn main full" data-vk="doc">Mở chữ to để đọc</button><div class="hai" style="margin-top:8px"><button class="btn" data-vk="chep">Chép bài khấn</button><button class="btn" data-vk="chepLe">Chép lễ vật</button></div>${nutNhac}${b.hh ? `<button class="btn full" data-vk="tot:${b.hh}">Tìm ngày tốt</button>` : ''}</div>
<div>${seg('vkM', [['bai', 'Bài khấn'], ['le', 'Lễ vật'], ['lam', 'Cách làm']])}${S.vkM === 'le' ? le : S.vkM === 'lam' ? lam : bai}<p class="hint">${S.vkM === 'bai' ? `Đọc chậm khoảng ${phut} phút. ` : ''}${b.luuy ? b.luuy + ' ' : ''}Tham khảo ${b.ng.map(i => VKH_NG[i]).join('; ')}. App soạn lại theo khung chung của các nguồn, không chép từng chữ; nhà có lời riêng thì cứ theo lời nhà mình.</p></div></div>`;
}
U.vk = () => { const b = vkBai(S.vkB); return b ? vkMot(b) : vkDs() + `<details><summary>Bài khấn lấy từ đâu</summary><p class="s">App soạn theo khung và lời chung của các bài đăng trên báo và trang tham khảo, nhiều nơi ghi là theo sách Văn khấn cổ truyền Việt Nam. App chưa đối chiếu với bản in. Nguồn từng bài ghi ở cuối bài.</p><p class="s">Tên 12 vị Hành khiển thay theo năm. Vài vị các nguồn ghi khác nhau: năm Sửu, năm Tỵ và năm Ngọ. App lấy cách ghi gặp nhiều hơn.</p></details>` + TK; };
/* ---- Đọc chữ to, giữ sáng màn hình ---- */
let vkKhoa = null, vkDoc0 = false;
async function vkSang() { try { if (vkDoc0 && !vkKhoa && navigator.wakeLock) { const k = await navigator.wakeLock.request('screen'); if (!vkDoc0) return k.release(); vkKhoa = k; k.addEventListener('release', () => { vkKhoa = null; }); } } catch (e) { /* máy không cho thì thôi */ } }
const vkTat = () => { vkDoc0 = false; if (vkKhoa) { vkKhoa.release(); vkKhoa = null; } };
$('dlg').addEventListener('close', vkTat);
document.addEventListener('visibilitychange', () => { if (!document.hidden) vkSang(); });
const vkCo = () => nhoHon(+LS.get('vkc') || 22, 16, 34);
function vkTinForm() {
  const h = D.hs; if (!h.ten || !h.sinh) return HD.hs();
  hop('Điền sẵn vào bài khấn', `<form id="vkF"><label for="vkT">Địa chỉ nhà</label><input id="vkT" maxlength="200" autocomplete="off" placeholder="Số nhà, đường, phường xã, tỉnh thành" value="${esc(h.dc || '')}"><label for="vkH">Họ của gia tiên</label><input id="vkH" maxlength="60" autocomplete="off" value="${esc(vkHo())}"><label for="vkC">Cha mẹ</label><select id="vkC">${[['', 'Còn sống, chỉ mời từ ông bà trở lên'], ['c', 'Cha đã mất'], ['m', 'Mẹ đã mất'], ['cm', 'Cha mẹ đã mất']].map(([a, t]) => `<option value="${a}"${a === (h.cms || '') ? ' selected' : ''}>${t}</option>`).join('')}</select><p class="hint">Người đã mất mới được mời trong bài khấn: cha xưng là Hiển khảo, mẹ là Hiển tỷ. Người khấn: ${esc(h.ten)}.</p><button class="btn main full">Lưu</button></form>`);
}
const VKA = {
  ds() { S.vkB = ''; ve(); }, tin: vkTinForm,
  mo(x) { const [id, d, g] = x.split(':'); S.vkB = id; S.vkM = 'bai'; if (g) S.vkG = g; else if (vkBai(id).hoi === 'gio' && !D.gio.some(r => r.id === S.vkG)) S.vkG = D.gio.length === 1 ? D.gio[0].id : ''; S.vkD = d || vkNgay(id); ve(); },
  doc() { const b = vkBai(S.vkB); hop(b.ten, `<div class="vk-co"><button class="btn" data-vk="co:-2" aria-label="Chữ nhỏ hơn">A−</button><button class="btn" data-vk="co:2" aria-label="Chữ to hơn">A+</button></div><div class="vk-bai vk-to" id="vkTo">${vkChu(b, 1)}</div>`); $('vkTo').style.fontSize = vkCo() + 'px'; vkDoc0 = true; vkSang(); },
  co(n) { LS.set('vkc', nhoHon(vkCo() + +n, 16, 34)); $('vkTo').style.fontSize = vkCo() + 'px'; },
  chep() { chep(vkChu(vkBai(S.vkB)), 'Đã chép bài khấn.'); }, chepLe() { const b = vkBai(S.vkB); chep('Lễ vật: ' + b.ten + '\n' + b.le.map(x => '- ' + x).join('\n'), 'Đã chép lễ vật.'); },
  nhac() { const r = D.gio.find(r => r.id === S.vkG), g = vkGio(r, T()); if (!g) return bao('Ngày mất chưa đúng, hãy sửa trước.'); const ten = 'Giỗ ' + r.ten; if (D.sk.some(x => x.ten === ten)) return bao('Đã có ' + ten + ' trong Sự kiện.'); form('sk', { ten, ngay: g.d, lap: 'Hằng năm (âm)' }, 1); },
  tot(v) { Object.assign(S, { tab: 'ich', ich: 'vn', vlM: 'chon', vlV: v, vlDu: 8 }); ve(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-vk]'); if (!b) return; const s = b.dataset.vk, i = s.indexOf(':'); VKA[i < 0 ? s : s.slice(0, i)](i < 0 ? '' : s.slice(i + 1)); });
document.addEventListener('change', e => {
  const x = e.target;
  if (x.id === 'vkD') { if (x.value >= VL_A && x.value <= VL_B) S.vkD = x.value; ve(1); }
  else if (x.id === 'vkG') { S.vkG = x.value; if (x.value && S.vkB.startsWith('gio')) { const g = vkGio(D.gio.find(r => r.id === x.value), T()); if (g && S.vkB !== 'gio-tl') S.vkB = vkLoaiGio(g.lan); S.vkD = vkNgay(S.vkB); } ve(1); }
  else if (x.id === 'vkO') { LS.set('vkf', JSON.stringify({ ...LS.js('vkf', {}), [x.dataset.k]: x.value.trim() })); ve(1); }
  else if (x.dataset.vkle) { const o = LS.js('vkl', {}), k = S.vkB + S.vkD, c = new Set(o[k] || []); x.checked ? c.add(+x.dataset.vkle) : c.delete(+x.dataset.vkle); for (const i in o) if (i.slice(-10) < cong(T(), -30)) delete o[i]; o[k] = [...c]; LS.set('vkl', JSON.stringify(o)); }
});
document.addEventListener('submit', e => { if (e.target.id !== 'vkF') return; D.hs = { ...D.hs, dc: $('vkT').value.trim(), hok: $('vkH').value.trim(), cms: $('vkC').value }; luu(); $('dlg').close(); ve(1); bao('Đã lưu.'); });
