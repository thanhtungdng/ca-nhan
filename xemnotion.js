/* Phần xem nội dung lấy từ Notion: chỉ đọc, bốn trang trong Sổ tay, tìm chung, và màn chuyển một lần. NTDL (notion.js) là bản sao đang có trên máy. */
P.mo = '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>';
Object.assign(ICH, {
  n_doc: ['Kho đọc', 'lam', hinh(net('M6 3.500h12V20.500l-6-4-6 4z', NEN), net('M6 3.500h12V20.500l-6-4-6 4zM9.500 8h5M9.500 11.500h3'))],
  n_sach: ['Tủ sách', 'cam', hinh('<rect class="n" x="4" y="4" width="5" height="16" rx="1.500"/>', '<rect x="4" y="4" width="5" height="16" rx="1.500"/><rect x="9" y="7" width="4.500" height="13" rx="1.500"/>' + net('M15 8.500l3.500-1 3 11.500-3.500 1zM4 8h5'))],
  n_noi: ['Nơi đã đi', 'ngoc', hinh(net('M12 21c4.500-4.500 7-8 7-11a7 7 0 0 0-14 0c0 3 2.500 6.500 7 11z', NEN), net('M12 21c4.500-4.500 7-8 7-11a7 7 0 0 0-14 0c0 3 2.500 6.500 7 11z') + vong(12, 10, 2.5))],
  n_bai: ['Bài hay', 'tim', hinh('<rect class="n" x="4.500" y="3.500" width="15" height="17" rx="3"/>', '<rect x="4.500" y="3.500" width="15" height="17" rx="3"/>' + net('M8 8h8M8 12h8M8 16h5'))],
  n_not: ['Notion', 'cham', hinh('<rect class="n" x="4" y="4" width="16" height="16" rx="3"/>', '<rect x="4" y="4" width="16" height="16" rx="3"/>' + net('M9 16V8.500l6 7V8'))]
});
const NTDU = 40;
Object.assign(S, { ntDu: NTDU, ntTim: '', ntSach: 'sach', ntTt: '', ntNoi: 'trong', ntBai: 'k' });
const NTS = ['n_doc', 'n_sach', 'n_noi', 'n_bai'], ntCo = () => !!ntKey() || Object.keys(NR).length > 0, ntXoa = r => r.xoa ? 'Đã xóa ở Notion ' + dmy(r.xoa) : '', NTTT = { d: 'Đang đọc', m: 'Muốn đọc', x: 'Đã xong', t: 'Tạm dừng' }, NTKH = { d: 'Đang học', m: 'Định học', x: 'Đã xong' };
const ntTinh = () => NTDL.noi.filter(x => !x.xoa);
const ntSao = n => n ? `<span class="nt-sao" role="img" aria-label="${n} trên 5 sao">${'★'.repeat(n)}</span>` : '';
const ntNguon = u => { try { const h = new URL(u).hostname.replace(/^www\./, ''); return h === 'mail.google.com' ? 'Thư Gmail' : h; } catch (e) { return ''; } };
const ntDem = k => k === 'n_doc' ? NTDL.doc.length + ' bài' : k === 'n_sach' ? NTDL.sach.length + ' cuốn, ' + NTDL.khoa.length + ' khóa học' : k === 'n_noi' ? ntTinh().filter(x => x.di).length + '/' + ntTinh().length + ' tỉnh thành' : NTDL.bai.length + ' bài';
const ntChan = '<p class="hint">Lấy từ Notion, chỉ để xem. Muốn sửa thì sửa bên Notion, lần mở app sau sẽ tự cập nhật.</p>', ntRong = () => trong(ntDang ? 'Đang lấy từ Notion, chờ một chút.' : 'Chưa có gì. Kiểm tra kết nối đã được chọn trang này chưa.');
const ntO = (id, cho) => `<input id="${id}" type="search" value="${esc(S.ntTim)}" placeholder="${cho}" aria-label="${cho}" autocomplete="off">`;
const ntHop = (r, ...a) => { const k = bo(S.ntTim).trim().split(/\s+/).filter(Boolean), c = bo(a.map(x => r[x]).join(' ')); return k.every(x => c.includes(x)); };

/* ---- Bốn trang ---- */
const ntDocDong = r => `<a class="row nt-a" href="${esc(r.url || ntLink(r.id))}" target="_blank" rel="noopener noreferrer"><span class="op"><span class="t">${esc(r.ten)}</span><span class="s">${esc([ntNguon(r.url) || 'Trang Notion', 'lưu ' + dmy(r.ngay), ntXoa(r)].filter(Boolean).join(', '))}</span></span>${ic('mo')}</a>`;
const ntThem = (L, f) => f(L.slice(0, S.ntDu)) + (L.length > S.ntDu ? `<p class="hint" role="status">Đang hiện ${S.ntDu} trên ${L.length} bài</p><button class="btn full" data-nt="them">Xem thêm</button>` : '');
const ntDocDs = () => { if (!NTDL.doc.length) return ntRong(); const L = NTDL.doc.filter(r => ntHop(r, 'ten', 'url')); if (!L.length) return trong('Không thấy bài nào khớp.'); return ntThem(L, L => [...new Set(L.map(r => r.ngay.slice(0, 4)))].map(y => `<h2>${y}</h2>` + the(L.filter(r => r.ngay.startsWith(y)).map(ntDocDong).join(''))).join('')); };
const ntBaiDs = () => { if (!NTDL.bai.length) return ntRong(); const L = NTDL.bai.filter(r => (S.ntTim ? 1 : r.nhom === S.ntBai) && ntHop(r, 'ten', 'nd')); return L.length ? ntThem(L, L => the(L.map(r => `<button class="row nt-b" data-nt="bai:${r.id}"><span class="op"><span class="t">${esc(r.ten)}</span><span class="s haidong">${esc([ntXoa(r), r.nd ? r.nd.slice(0, 300).replace(/^(##|-) /gm, '').replace(/\n/g, ' ') : r.anh ? 'Bài chỉ có ảnh' : 'Bài trống'].filter(Boolean).join('. '))}</span></span>${ic('right')}</button>`).join(''))) : trong('Không thấy bài nào khớp.'); };
SO.n_doc = () => ntO('ntQ', 'Tìm trong kho đọc') + `<div id="ntL">${ntDocDs()}</div>` + ntChan;
SO.n_bai = () => seg('ntBai', [['k', 'Kỹ năng'], ['g', 'Bài học gia đình']]) + ntO('ntQ', 'Tìm trong bài hay') + `<div id="ntL" class="nt-l">${ntBaiDs()}</div>` + ntChan;
SO.n_sach = () => {
  const K = S.ntSach === 'khoa', G = K ? NTKH : NTTT, A = K ? NTDL.khoa : NTDL.sach, L = Object.keys(G).filter(t => !S.ntTt || t === S.ntTt).map(t => [t, A.filter(r => r.tt === t)]).filter(x => x[1].length);
  return seg('ntSach', [['sach', 'Sách (' + NTDL.sach.length + ')'], ['khoa', 'Khóa học (' + NTDL.khoa.length + ')']]) + `<div class="chips"><button data-nt="tt:" class="${S.ntTt ? '' : 'on'}" aria-pressed="${!S.ntTt}">Tất cả</button>${Object.keys(G).map(t => `<button data-nt="tt:${t}" class="${S.ntTt === t ? 'on' : ''}" aria-pressed="${S.ntTt === t}">${G[t]}</button>`).join('')}</div>` +
    (L.length ? L.map(([t, R]) => `<h2>${G[t]}<span class="s">${R.length}</span></h2>` + the(R.map(r => `<div class="row"><span class="op"><span class="t">${esc(r.ten)}</span>${r.ai || r.xoa ? `<span class="s">${esc([r.ai, ntXoa(r)].filter(Boolean).join(', '))}</span>` : ''}</span>${ntSao(r.sao)}</div>`).join(''))).join('') : A.length ? trong('Chưa có mục nào.') : ntRong()) + ntChan;
};
SO.n_noi = () => {
  if (S.ntNoi === 'ngoai') return seg('ntNoi', [['trong', 'Trong nước'], ['ngoai', 'Nước ngoài']]) + (NTDL.di.length ? the(NTDL.di.map(r => `<div class="row"><span class="op"><span class="t">${esc(r.ten)}</span><span class="s">${esc([r.tp, ntXoa(r)].filter(Boolean).join('. '))}</span></span><span class="when">${esc(r.luc)}<br>${ntSao(r.sao)}</span></div>`).join('')) : ntRong()) + ntChan;
  const A = ntTinh(), n = A.filter(x => x.di).length, c = A.filter(x => !x.di), X = NTDL.noi.filter(x => x.xoa); if (!A.length) return seg('ntNoi', [['trong', 'Trong nước'], ['ngoai', 'Nước ngoài']]) + ntRong() + ntChan;
  return seg('ntNoi', [['trong', 'Trong nước'], ['ngoai', 'Nước ngoài']]) + `<section class="dam"><span class="dn">Tỉnh thành đã đi</span><b class="dl">${n} trên ${A.length}</b><div class="nt-thanh"><i style="width:${100 * n / A.length}%"></i></div><p>${c.length ? 'Còn: ' + c.map(x => esc(x.ten)).join(', ') + '.' : 'Đã đi hết.'}</p></section>` +
    [...new Set(['Miền Bắc', 'Miền Trung', 'Miền Nam', ...A.map(x => x.mien)])].map(m => { const L = A.filter(x => x.mien === m), k = L.filter(x => x.kn); if (!L.length) return ''; return `<h2>${esc(m)}<span class="s">${L.filter(x => x.di).length}/${L.length}</span></h2><div class="card pad"><div class="nt-tinh">${L.map(x => `<span class="${x.di ? 'on' : ''}">${x.di ? ic('dau') : ''}${esc(x.ten)}${x.di ? '' : '<span class="an"> (chưa đi)</span>'}</span>`).join('')}</div>${k.length ? `<details><summary>Kỷ niệm ở ${k.length} tỉnh</summary>${k.map(x => `<p class="nt-kn"><b>${esc(x.ten)}</b><span class="s">${esc(x.kn)}</span></p>`).join('')}</details>` : ''}</div>`; }).join('') + (X.length ? `<p class="hint">Đã xóa ở Notion: ${X.map(x => esc(x.ten + (x.kn ? ' (' + x.kn + ')' : ''))).join(', ')}.</p>` : '') + (A.length === 63 ? '<p class="hint">Danh sách theo 63 tỉnh thành cũ, đúng như bảng bên Notion.</p>' : '') + ntChan;
};
const ntDuong = d => esc(d).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
const ntThan = s => s.split('\n').map(d => d.startsWith('## ') ? `<h3>${ntDuong(d.slice(3))}</h3>` : /^- /.test(d) ? `<p class="nt-g">${ntDuong(d.slice(2))}</p>` : `<p>${ntDuong(d)}</p>`).join('');
const ntLink = id => `https://app.notion.com/p/${id}`;
function ntMoBai(id) { const r = NTDL.bai.find(x => x.id === id); if (!r) return; hop(NTP[r.nhom], `<h2 class="xt">${esc(r.ten)}</h2>${r.xoa ? `<p class="s">${ntXoa(r)}. Đây là bản cuối app còn giữ.</p>` : ''}<div class="card pad nt-nd">${r.nd ? ntThan(r.nd) : '<p>Bài này không có chữ.</p>'}</div>${r.anh ? `<p class="hint">Bài có ${r.anh} ảnh. App không chép ảnh, mở bên Notion để xem.</p>` : ''}${r.xoa ? '' : `<a class="btn full" href="${ntLink(r.id)}" target="_blank" rel="noopener noreferrer">Mở bài ở Notion</a>`}`); }

/* ---- Chuyển một lần: chọn mục, mục đã có thì không chuyển lại ---- */
let NTCH = [];
async function ntChuyen() {
  hop('Chuyển từ Notion vào app', '<div id="ntCd"><p class="s">Đang đọc danh sách từ Notion…</p></div>');
  let L; try { L = await ntDsChuyen(); } catch (e) { if ($('ntCd')) $('ntCd').innerHTML = `<p class="er" role="alert">${esc(e.message)}</p><button class="btn full" data-nt="chuyen">Thử lại</button>`; return; }
  if (!$('ntCd')) return; NTCH = L;
  $('ntCd').innerHTML = `<form id="ntC"><p class="s">Chỉ chuyển một lần. Sau đó bạn sửa ngay trong app, bên Notion không đổi theo.</p>${L.map(([l, ten, s, R]) => `<h2>${ten}</h2><p class="hint nt-h">${s}</p>${!R ? trong('Kết nối chưa được chọn bảng ' + NTC[l] + '. Thêm bảng này ở mục Content access của kết nối rồi mở lại.') : !R.length ? trong('Không có mục nào.') : `<div class="card">${R.map((r, i) => { const co = D[l].some(x => x.id === r.id), qua = r.han && r.han < T(); return `<label class="row nt-ch"><input type="checkbox" name="${l}:${i}"${co ? ' disabled checked' : qua ? '' : ' checked'}><span class="op"><span class="t">${esc(r.ten)}</span><span class="s">${co ? 'Đã có trong app' : r.han ? 'Hạn ' + dmy(r.han) + (qua ? ', đã qua' : '') : esc(r.sinh ? 'Sinh nhật ' + r.sinh : r.vi || (l === 'viec' ? 'Chưa có hạn' : ''))}</span></span></label>`; }).join('')}</div>`}`).join('')}<p class="hint">Việc đã qua hạn để sẵn không chọn.</p><button class="btn main full" id="ntCn"></button></form>`;
  ntDemC();
}
const ntChon = () => [...$('ntC').querySelectorAll('input:checked:not(:disabled)')];
function ntDemC() { const n = ntChon().length; $('ntCn').textContent = n ? 'Chuyển ' + n + ' mục' : 'Chưa chọn mục nào'; $('ntCn').disabled = !n; }
function ntLam() {
  const L = ntChon(); if (!L.length) return; const f = luiLai();
  L.forEach(x => { const [l, i] = x.name.split(':'), r = NTCH.find(c => c[0] === l)[3][i]; if (!D[l].some(x => x.id === r.id)) D[l].push({ ...r }); });
  luu(); $('dlg').close(); ve(1); bao('Đã chuyển ' + L.length + ' mục.', f);
}

/* ---- Cài đặt và cách nối ---- */
const ntTom = () => ntTT.buoc ? ntTT.buoc + '…' : ntTT.loi ? ntTT.loi + (+LS.get('ntLuc') ? ' Đang dùng bản lúc ' + gioPhut(+LS.get('ntLuc')) + '.' : '') : ntKey() ? (+LS.get('ntLuc') ? 'Cập nhật lúc ' + gioPhut(+LS.get('ntLuc')) + '.' : 'Chưa lấy lần nào.') : ntCo() ? 'Đang xem bản sao từ Google Sheet.' : 'Bấm để nối, chỉ đọc';
const ntCach = `<ol class="nt-b1"><li>Trên máy tính, mở <a href="https://app.notion.com/developers/connections" target="_blank" rel="noopener noreferrer">trang kết nối của Notion</a>, bấm <b>New connection</b>, đặt tên, chọn <b>API token</b> rồi bấm <b>Create connection</b>.</li><li>Ở thẻ <b>Configuration</b>, chỉ để quyền <b>Read content</b>, tắt các quyền còn lại.</li><li>Ở thẻ <b>Content access</b>, bấm <b>Edit access</b> rồi chọn: ${[...Object.values(NTB), ...Object.values(NTP)].join(', ')}. Muốn chuyển việc và sinh nhật thì chọn thêm ${Object.values(NTC).join(', ')}.</li><li>Quay lại <b>Configuration</b>, chép <b>API token</b> rồi dán vào ô dưới.</li></ol>`;
const ntForm = () => `${ntCach}<form id="ntF"><label for="ntK">Mã kết nối Notion</label><input id="ntK" type="password" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="er" id="er" role="alert"></p><button class="btn main full">Nối</button></form><p class="hint">Mã chỉ lưu trên máy này. Phần chữ lấy về được chép thêm vào Google Sheet riêng của bạn, nên máy khác không cần nhập mã vẫn xem được.</p>`;
function ntCd() {
  const h = ntThieu(), dem = `Bản sao có ${NTDL.doc.length} bài lưu, ${NTDL.sach.length} cuốn sách, ${NTDL.khoa.length} khóa học, ${NTDL.noi.length} tỉnh thành, ${NTDL.di.length} chuyến nước ngoài và ${NTDL.bai.length} bài hay.`;
  hop('Notion', ntKey() ? `<p id="ntTr" role="status">${esc(ntTom())}</p><p>${dem}</p>${h.length ? `<p class="loi">Kết nối chưa thấy: ${h.join(', ')}. Thêm ở thẻ Content access của kết nối.</p>` : ''}${ntTT.gui ? `<p class="s">Chưa chép được lên Google Sheet: ${esc(ntTT.gui)}</p>` : ''}<p class="s">Chỉ đọc, không sửa gì bên Notion. Trang bị xóa ở Notion thì app vẫn giữ bản cuối và ghi rõ là đã xóa. Ảnh và tệp đính kèm không được chép.</p><button class="btn main full" data-nt="lay">Cập nhật ngay</button><button class="btn full" data-nt="chuyen">Chuyển việc, sinh nhật, ý tưởng</button><button class="btn full" data-nt="form">Nhập mã khác</button><button class="btn del full" data-nt="ngat">Ngắt Notion</button><p class="hint">Ngắt thì xóa mã khỏi máy này, bản sao đã lấy vẫn còn.</p>` : ntCo() ? `<p>${dem}</p><p class="s">Máy này đang xem bản sao từ Google Sheet. Nhập mã thì máy này tự lấy phần mới.</p>${ntForm()}` : `<p class="s">Xem nội dung Notion ngay trong app, chỉ đọc.</p>${ntForm()}`);
}
async function ntNop(f) {
  const ma = $('ntK').value.trim(), b = f.querySelector('button'); if (b.disabled) return; if (!/^[\x21-\x7e]{20,}$/.test(ma)) { $('er').textContent = 'Mã chưa đúng dạng. Chép lại toàn bộ API token.'; return; }
  b.disabled = true; b.textContent = 'Đang kiểm tra…'; $('er').textContent = '';
  try { await ntNoi(ma); ve(1); if (f.isConnected) ntCd(); bao('Đã nối Notion. Lần đầu lấy hết mất khoảng một phút.'); } catch (e) { if (f.isConnected) { $('er').textContent = e.message; b.disabled = false; b.textContent = 'Nối'; } else bao('Chưa nối được Notion. ' + e.message); }
}
const ntDongCd = () => `<div class="mh2"><button class="mh" data-nt="cd">${oI('n_not')}<span class="mt"><b>Notion</b><span class="s">${esc(ntTom())}</span></span>${ic('right')}</button></div>`;
const ntCdCu = V.cd; V.cd = () => ntCdCu().replace('<h2>Lấy từ app khác</h2><div class="card mhs">', m => m + ntDongCd());

/* ---- Khối trong Sổ tay, và tìm chung ---- */
const ntSoCu = V.so;
V.so = () => { const h = ntSoCu(); if (S.st) return h;
  const k = `<h2>Từ Notion<button class="link" data-nt="cd">${ntCo() ? 'Cài đặt' : 'Nối'}</button></h2>` + (ntCo() ? `<div class="phan nt-phan">${NTS.map(x => `<button data-nt="mo:${x}" class="h-${ICH[x][1]}">${oI(x)}<span><b>${ICH[x][0]}</b><span class="s">${ntDem(x)}</span></span></button>`).join('')}</div>` + (!ntKey() || Object.keys(NTC).some(l => D[l].some(x => x.id.startsWith('ntc'))) ? '' : `<div class="card pad nt-moi"><b>Chuyển việc và sinh nhật vào app</b><p class="s">Để app nhắc được. Bạn xem và chọn từng mục trước khi chuyển.</p><button class="btn full" data-nt="chuyen">Xem danh sách</button></div>`) : trong('Chưa nối Notion.'));
  const i = h.indexOf('<h2>Ghi chú mới nhất'); return i < 0 ? h + k : h.slice(0, i) + k + h.slice(i); };
const ntTimCu = timKq;
timKq = function () { ntTimCu(); const cu = S.ntTim; S.ntTim = $('q').value; if (!ntCo() || !S.ntTim.trim()) { S.ntTim = cu; return; }
  const R = [...NTDL.bai.filter(r => ntHop(r, 'ten', 'nd')).map(r => [`<button class="op" data-nt="bai:${r.id}">`, '</button>', r.ten, 'Bài hay']), ...NTDL.doc.filter(r => ntHop(r, 'ten')).map(r => [`<a class="op nt-a" href="${esc(r.url || ntLink(r.id))}" target="_blank" rel="noopener noreferrer">`, '</a>', r.ten, 'Kho đọc']), ...[...NTDL.sach, ...NTDL.khoa].filter(r => ntHop(r, 'ten', 'ai')).map(r => ['<button class="op" data-nt="mo:n_sach">', '</button>', r.ten, 'Tủ sách']), ...NTDL.noi.filter(r => ntHop(r, 'ten', 'kn')).map(r => ['<button class="op" data-nt="mo:n_noi">', '</button>', r.ten + (r.kn ? ': ' + r.kn : r.di ? '' : ', chưa đi'), 'Nơi đã đi']), ...NTDL.di.filter(r => ntHop(r, 'ten', 'tp')).map(r => ['<button class="op" data-nt="mo:n_noi:ngoai">', '</button>', r.ten + ', ' + r.luc, 'Nơi đã đi'])]; S.ntTim = cu;
  if (!R.length) return; const kq = $('kq'), tr = [...kq.querySelectorAll('.card.pad.s')].find(x => x.textContent.startsWith('Không thấy gì')); if (tr) tr.remove();
  kq.insertAdjacentHTML('beforeend', `<h2>Trong Notion<span class="s">${R.length}</span></h2>` + the(R.slice(0, 30).map(([a, b, t, l]) => `<div class="row">${a}<span class="t">${esc(t)}</span>${b}<span class="when">${l}</span></div>`).join('')) + (R.length > 30 ? '<p class="hint">Chỉ hiện 30 kết quả đầu. Gõ thêm chữ để thu hẹp.</p>' : '')); };

const NTA = {
  mo(k, x) { if ($('dlg').open) $('dlg').close(); S.ntTim = ''; S.ntDu = NTDU; S.ntTt = ''; S.tab = 'so'; S.ich = ''; S.st = k; if (k === 'n_noi') S.ntNoi = x || 'trong'; ve(); },
  them() { const n = S.ntDu; S.ntDu += NTDU; $('ntL').innerHTML = S.st === 'n_doc' ? ntDocDs() : ntBaiDs(); $('ntL').querySelectorAll('.nt-a,.nt-b')[n]?.focus({ preventScroll: true }); },
  tt(t) { S.ntTt = t; ve(1); }, bai: ntMoBai, chuyen: ntChuyen, cd: ntCd, form() { hop('Notion', ntForm()); },
  lay() { if (ntDang) return bao('Đang lấy từ Notion.'); ntTai(1).then(o => { bao(o ? 'Đã cập nhật từ Notion.' : ntTT.loi || 'Chưa cập nhật được.'); if ($('ntTr')) ntCd(); }); ntVe(); },
  ngat() { ntNgat(); $('dlg').close(); ve(1); bao('Đã ngắt Notion. Bản sao vẫn còn trong app.'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-nt]'); if (b) { const [a, ...x] = b.dataset.nt.split(':'); NTA[a](...x); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-seg^="ntSach"],[data-seg^="ntBai"]'); if (b) { S.ntTt = ''; S.ntDu = NTDU; } }, true);
document.addEventListener('input', e => { if (e.target.id === 'ntQ') { S.ntTim = e.target.value; S.ntDu = NTDU; $('ntL').innerHTML = S.st === 'n_doc' ? ntDocDs() : ntBaiDs(); } });
document.addEventListener('change', e => { if (e.target.closest('#ntC')) ntDemC(); });
document.addEventListener('submit', e => { if (e.target.id === 'ntC') ntLam(); if (e.target.id === 'ntF') ntNop(e.target); });
/* Xóa dữ liệu khỏi máy thì xóa cả bản sao Notion */
const ntNgat2 = HD.ngat2; HD.ngat2 = async () => { try { const db = await ntMo(); await new Promise(ok => { const t = db.transaction('kho', 'readwrite'); t.objectStore('kho').clear(); t.oncomplete = t.onerror = t.onabort = ok; }); } catch (e) { } ntNgat2(); };
