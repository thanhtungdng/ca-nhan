/* Màn hình Câu nói mỗi ngày. Câu đã lưu và câu tự thêm nằm ở D.cau: có q là câu lấy từ CAU, không có q là câu tự thêm */
Object.assign(S, { cauM: 'nay', cauCd: '', cauNg: '', cauTim: '', cauDu: 20, cauX: '', cauVao: '' });
P.tim2 = '<path d="M12 20C5.500 15.500 3.500 12.300 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 3.300-2 6.500-8.500 11z"/>';
P.gui = '<path d="M12 15V4M8 7.500L12 3.500l4 4M6 11H5v9.500h14V11h-1"/>';
const cauO = x => Array.isArray(x) ? { id: x[0], ng: x[1], cau: x[2], dich: x[3], ai: x[4], nguon: x[5], cd: x[6] } : x.q && cauTheo(x.q) ? cauO(cauTheo(x.q)) : { id: x.q || x.id, rieng: !x.q, ng: x.dich ? 'a' : 'v', cau: x.ten, dich: x.dich || '', ai: x.ai || '', nguon: x.nguon || '', cd: '' };
const cauTim = id => { const c = cauTheo(id) || D.cau.find(r => r.id === id || r.q === id); return c && cauO(c); };
const cauCo = id => D.cau.find(r => r.q === id);
const cauKieu = () => D.tv.cau || '';   // '' cả hai, 'v', 'a', 'luu' câu đã lưu, 'an' không hiện ở Sắp tới
const cauHom = d => { const k = cauKieu(); return k === 'luu' && D.cau.length ? cauO(D.cau[mod(dn(d), D.cau.length)]) : cauO(cauNgay(d, k)); };
const cauChu = c => { const L = esc(c.cau).split('\n').join('<br>'); return `<span class="cau-c${c.cau.length > 110 ? ' cau-d2' : ''}"${c.ng === 'a' && !c.rieng ? ' lang="en"' : ''}>${L}</span>${c.dich ? `<span class="cau-d">${esc(c.dich)}</span>` : ''}`; };
const cauTen = c => c.ai || 'Câu của bạn';
const cauLuuNut = (c, o = '') => { if (c.rieng) return ''; const b = !!cauCo(c.id); return `<button class="ib cau-l${b ? ' on' : ''}" data-cau="luu:${c.id}${o}" aria-pressed="${b}" aria-label="${b ? 'Bỏ lưu câu này' : 'Lưu câu này'}">${ic('tim2')}</button>`; };
const cauText = c => c.cau + (c.dich ? '\n' + c.dich : '') + '\n' + cauTen(c) + (c.nguon ? ', ' + c.nguon : '');
/* Thẻ ở Sắp tới, ngay dưới dải 7 ngày. Mỗi lần vào Sắp tới là câu kế tiếp, đi hết danh sách mới lặp lại.
   S.cauVao giữ mã câu đang hiện để vẽ lại màn hình không đổi câu; hàm ve xóa nó khi sang màn khác. Vị trí nhớ riêng từng máy ở tk_cauSo. */
/* Ước chiều cao chữ. Câu dài làm thẻ cao quá 240px ở điện thoại thì dời về cuối vòng, câu ngắn hiện trước */
const cauDong0 = (s, n) => s ? s.split('\n').reduce((a, x) => a + Math.ceil(x.length / n), 0) : 0;
const cauDai = c => cauDong0(c[2], c[2].length > 90 ? 42 : 36) * 25 + cauDong0(c[3], 46) * 23 + (c[3] ? 7 : 0) + cauDong0(c[5], 46) * 20 > 118, cauXepNho = {};
const cauXep = (g, v) => cauXepNho[g + v] ||= (L => [...L.filter(c => !cauDai(c)), ...L.filter(cauDai)])(vongCau(g, v));
function cauLan() {
  const c = S.cauVao && cauTim(S.cauVao); if (c) return c;
  const k = cauKieu(), rieng = k === 'luu' && D.cau.length, o = LS.js('cauSo', {}), m = rieng ? 'luu' : k === 'a' || k === 'v' ? k : 'hai', g = m === 'hai' ? '' : m;
  const n = rieng ? D.cau.length : vongCau(g, 0).length, i = Number.isInteger(o[m]) ? o[m] + 1 : Math.floor(Math.random() * n / 2);
  LS.set('cauSo', JSON.stringify({ ...o, [m]: i }));
  const q = cauO(rieng ? D.cau[i % n] : cauXep(g, Math.floor(i / n))[i % n]); S.cauVao = q.id; return q;
}
/* Thẻ Núi xa: chữ câu nói trên nền trời, tác giả và nguồn trên nền núi. Câu thơ, ca dao: --k là số chữ của dòng dài nhất, để app.css thu chữ vừa một dòng. */
const NUI = '<svg class="nui" viewBox="0 0 390 62" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38C30 28 48 12 74 10c24-2 38 18 66 20 30 2 44-28 76-30 34-2 52 30 84 32 32 2 54-18 90-14v44H0z"/><path d="M0 47c34-4 52-18 86-16 36 2 54 18 92 16 40-2 62-24 102-20 42 4 66 18 110 10v25H0z"/><path d="M0 45c46-8 76 4 120 6 54 2 84-12 136-10 50 2 88 10 134 4v17H0z"/></svg>';
const cauToi = () => {
  if (cauKieu() === 'an') return '';
  const c = cauLan(), L = c.cau.split('\n'), kieu = L.length > 1 ? ' cau-tho' : c.cau.length > 90 ? ' cau-x' : '';
  return `<section class="cau1${kieu}"${L.length > 1 ? ` style="--k:${Math.max(...L.map(x => x.length))}"` : ''} aria-label="Câu nói"><button class="cau-b" data-cau="xem:${c.id}">${cauChu(c)}</button>${NUI}<div class="cau-f"><button class="cau-n" data-cau="xem:${c.id}" tabindex="-1"><b>${esc(cauTen(c))}</b>${c.nguon ? `<span>${esc(c.nguon)}</span>` : ''}</button>${cauLuuNut(c)}</div></section>`;
};
const cauDong = c => `<div class="row cau-r"><button class="op" data-cau="xem:${c.id}">${cauChu(c)}<span class="s">${esc(cauTen(c))}</span></button>${cauLuuNut(c)}</div>`;
const cauLoc = () => { const k = bo(S.cauTim).split(/\s+/).filter(Boolean); return CAU.map(cauO).filter(c => (!S.cauCd || c.cd === S.cauCd) && (!S.cauNg || (S.cauNg === 'a') === (c.ng === 'a')) && (!k.length || (h => k.every(x => h.includes(x)))(bo([c.cau, c.dich, c.ai, c.nguon, CHU_DE[c.cd][0]].join(' '))))); };
const cauDs = () => { const L = cauLoc(); return `<p class="hint" role="status">${L.length} câu</p>${L.length ? the(L.slice(0, S.cauDu).map(cauDong).join('')) : trong('Không có câu nào khớp.')}${L.length > S.cauDu ? '<button class="btn full" data-cau="them:0">Xem thêm</button>' : ''}`; };
const cauCach = '<p class="hint">Câu tiếng Anh do app tự dịch sang tiếng Việt. Câu có tác giả đều ghi tác phẩm hoặc dịp nói. Câu nào chưa rõ tác phẩm gốc thì app ghi rõ.</p>';
const CAUV = {
  nay() {
    const t = T(), c = cauHom(t), k = cauKieu(), Q = [1, 2, 3, 4, 5, 6].map(i => [cong(t, -i), cauHom(cong(t, -i))]);
    return `<div class="doi"><div><section class="cau-to"><span class="dn">${thu(t)}, ${dmy(t)}</span>${cauChu(c)}<span class="cau-ai"><b>${esc(cauTen(c))}</b>${c.nguon ? `<span>${esc(c.nguon)}</span>` : ''}</span></section>
<div class="cau-nut">${c.rieng ? '' : `<button class="btn${cauCo(c.id) ? ' on' : ''}" data-cau="luu:${c.id}" aria-pressed="${!!cauCo(c.id)}">${ic('tim2')}${cauCo(c.id) ? 'Đã lưu' : 'Lưu'}</button>`}<button class="btn" data-cau="gui:${c.id}">${ic('gui')}Gửi</button><button class="btn" data-cau="nghi:${c.id}">${ic('but')}Ghi suy nghĩ</button></div>
<button class="btn full" data-cau="khac:">Xem một câu bất kỳ</button>
<label for="cauK">Câu hiện ở Sắp tới</label><select id="cauK">${[['', 'Cả tiếng Anh và tiếng Việt'], ['v', 'Chỉ tiếng Việt'], ['a', 'Chỉ tiếng Anh'], ['luu', 'Chỉ câu đã lưu'], ['an', 'Không hiện']].map(([a, b]) => `<option value="${a}"${a === k ? ' selected' : ''}>${b}</option>`).join('')}</select>${k === 'luu' && !D.cau.length ? '<p class="hint">Chưa lưu câu nào nên app vẫn lấy từ danh sách chung.</p>' : ''}</div>
<div><h2>Những ngày qua</h2>${the(Q.map(([d, q]) => `<div class="row cau-r">${oNgay(d)}<button class="op" data-cau="xem:${q.id}">${cauChu(q)}<span class="s">${esc(cauTen(q))}</span></button></div>`).join(''))}${cauCach}</div></div>`;
  },
  het() {
    return `<input id="cauQ" type="search" value="${esc(S.cauTim)}" placeholder="Tìm theo chữ, tác giả" aria-label="Tìm câu nói" autocomplete="off"><div class="chips cau-loc"><button data-cau="cd:" class="${S.cauCd ? '' : 'on'}" aria-pressed="${!S.cauCd}">Mọi chủ đề</button>${Object.keys(CHU_DE).map(k => `<button data-cau="cd:${k}" class="${S.cauCd === k ? 'on' : ''}" aria-pressed="${S.cauCd === k}">${CHU_DE[k][0]}</button>`).join('')}</div>${seg('cauNg', [['', 'Tất cả'], ['v', 'Tiếng Việt'], ['a', 'Tiếng Anh']])}<div id="cauL">${cauDs()}</div>`;
  },
  luu() {
    const L = D.cau.slice().reverse().map(cauO);
    return (L.length ? the(L.map(c => c.rieng ? `<div class="row cau-r"><button class="op" data-cau="xem:${c.id}">${cauChu(c)}<span class="s">${esc(cauTen(c))}</span></button></div>` : cauDong(c)).join('')) : trong('Chưa lưu câu nào. Bấm hình trái tim ở câu bạn thích, hoặc tự thêm câu của mình.')) + '<button class="btn main full" data-them="cau">Thêm câu của bạn</button>';
  }
};
U.cau = () => seg('cauM', [['nay', 'Hôm nay'], ['het', 'Tất cả'], ['luu', 'Đã lưu' + (D.cau.length ? ' (' + D.cau.length + ')' : '')]]) + CAUV[S.cauM]();
function moCau(id) {
  const c = cauTim(id); if (!c) return;
  hop(c.cd ? CHU_DE[c.cd][0] : 'Câu của bạn', `<div class="cau-to">${cauChu(c)}<span class="cau-ai"><b>${esc(cauTen(c))}</b>${c.nguon ? `<span>${esc(c.nguon)}</span>` : c.id === 'nh1' ? '<span>Chưa rõ tác phẩm gốc</span>' : ''}</span></div><div class="cau-nut">${c.rieng ? '' : `<button class="btn${cauCo(c.id) ? ' on' : ''}" data-cau="luu:${c.id}:h" aria-pressed="${!!cauCo(c.id)}">${ic('tim2')}${cauCo(c.id) ? 'Đã lưu' : 'Lưu'}</button>`}<button class="btn" data-cau="gui:${c.id}">${ic('gui')}Gửi</button><button class="btn" data-cau="nghi:${c.id}">${ic('but')}Ghi suy nghĩ</button></div>${c.rieng ? `<button class="btn full" data-cau="sua:${c.id}">Sửa</button>` : ''}<button class="btn full" data-cau="khac:${c.id}">Xem một câu khác</button>${S.tab === 'ich' && S.ich === 'cau' ? '' : '<button class="btn full" data-go="cau">Mở tiện ích Câu nói hay</button>'}`);
}
const CAUA = {
  xem: moCau,
  luu(id, h) { const r = cauCo(id), c = cauTim(id), f = luiLai(); if (r) D.cau = D.cau.filter(x => x !== r); else D.cau.push({ id: 'cau_' + id, q: id, ten: c.cau, dich: c.dich, ai: c.ai, nguon: c.nguon }); luu(); ve(1); if (h) { moCau(id); $('dlg').querySelector('[data-cau^="luu:"]')?.focus(); } else bao(r ? 'Đã bỏ lưu.' : 'Đã lưu câu này.', f); },
  gui(id) { const s = cauText(cauTim(id)); if (navigator.share) navigator.share({ text: s }).catch(e => { if (e.name !== 'AbortError') chep(s); }); else chep(s); },
  nghi(id) { const c = cauTim(id); form('gc', { ten: 'Suy nghĩ ngày ' + dmy(T()), nhan: 'Chiêm nghiệm', nd: cauText(c) + '\n\n' }, 1); const a = $('f_nd'); a.focus(); a.setSelectionRange(a.value.length, a.value.length); },
  khac(id) { const L = CAU.filter(c => c[0] !== id && c[0] !== cauHom(T()).id); moCau(L[Math.floor(Math.random() * L.length)][0]); },
  sua(id) { form('cau', D.cau.find(r => r.id === id)); },
  cd(k) { S.cauCd = k; S.cauDu = 20; ve(1); },
  them() { S.cauDu += 40; $('cauL').innerHTML = cauDs(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-cau]'); if (b) { const [a, i, h] = b.dataset.cau.split(':'); CAUA[a](i, h); } });
document.addEventListener('input', e => { if (e.target.id === 'cauQ') { S.cauTim = e.target.value; S.cauDu = 20; $('cauL').innerHTML = cauDs(); } });
document.addEventListener('change', e => { if (e.target.id === 'cauK') { D.tv.cau = e.target.value; S.cauVao = ''; luu(); ve(1); } });
/* Rời app từ 10 giây trở lên rồi quay lại thì tính là một lần vào */
let cauRoi = 0;
document.addEventListener('visibilitychange', () => { if (document.hidden) { cauRoi = Date.now(); return; } if (S.tab === 'toi' && cauRoi && Date.now() - cauRoi >= 1e4 && !$('dlg').open) { S.cauVao = ''; veLai(); } });
if (S.tab === 'toi') ve(1);   // app.js vẽ lần đầu trước khi file này nạp xong
