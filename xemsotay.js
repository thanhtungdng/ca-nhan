/* Tab Sổ tay: ghi chú trên cùng, các sổ khác, phần từ Notion, rồi những gì cần để ý. Ô dùng chung kiểu với tab Tiện ích. Nạp sau xemnotion.js */
const tichDem = r => { const L = String(r.nd || '').split('\n').map(d => DONG.exec(d)).filter(Boolean); return L.length ? [L.filter(m => m[2] !== ' ').length, L.length] : null; };
/* Một dòng xem trước: bỏ ô tích, ưu tiên mục chưa xong */
const gcTom = r => { const D1 = String(r.nd || '').split('\n').filter(d => d.trim()), T1 = D1.map(d => DONG.exec(d)), c = T1.filter(m => m && m[2] === ' ').map(m => m[3]); return c.length ? 'Còn: ' + c.join(', ') : D1.map((d, i) => T1[i] ? T1[i][3] : d).join(' '); };
const gcDong = r => { const k = tichDem(r); return `<button class="gd" data-mo="gc:${r.id}"><span class="gt"><b>${r.ghim ? ic('ghim') : ''}${esc(r.ten)}</b>${r.nhan ? `<small>${esc(r.nhan)}</small>` : ''}</span><span class="gs"><span>${esc(gcTom(r)) || 'Chưa có nội dung'}</span>${k ? `<em aria-label="Xong ${k[0]} trên ${k[1]}">${k[0]}/${k[1]}</em>` : ''}</span></button>`; };
const snGan = () => { const t = T(); return D.ng.map(r => ({ r, s: snTrong(r, t, cong(t, 390))[0] })).filter(x => x.s).sort((a, b) => a.s.d < b.s.d ? -1 : 1)[0]; };
/* Trạng thái từng mục: [chữ, có cần để ý không] */
const ttMuc = k => {
  if (k === 'ng') return [D.ng.length ? tomTat('ng') : 'Chưa có ai'];
  if (k === 'mu') return [tomTat('mu'), D.mu.some(r => !r.xong && r.tra && r.tra < T())];
  if (k === 'tq') { const L = tqNay(), t = T(); return [!D.tq.length ? 'Chưa có thói quen' : L.length ? 'Hôm nay ' + L.filter(h => h.ng.includes(t)).length + '/' + L.length : 'Hôm nay không hẹn']; }
  if (k === 'tuan') return ['Xong ' + tuanSo(tuanDau(T())).X.length + ' việc'];
  return [tomTat(k)];
};
const TUAN = ['Tổng kết tuần', 'do', CDI.lich[2]], mucI = k => k === 'tuan' ? TUAN : ICH[k], mucNut = k => k === 'tuan' ? 'data-act="tuan"' : `data-go="${k}"`;
const oMuc = (nut, i, s, x) => `<button ${nut}>${veBt(i)}<span><b>${i[0]}</b><span class="s${x ? ' late' : ''}">${esc(s)}</span></span></button>`;
const mucO = k => { const [s, x] = ttMuc(k); return oMuc(mucNut(k), mucI(k), s, x); };
const notionKhoi = () => `<h2>Từ Notion<button class="link" data-nt="cd">${ntCo() ? 'Cài đặt' : 'Nối'}</button></h2>` + (ntCo() ? `<div class="cc">${NTS.map(k => oMuc(`data-nt="mo:${k}"`, ICH[k], ntDem(k))).join('')}</div>` + (!ntKey() || Object.keys(NTC).some(l => D[l].some(x => x.id.startsWith('ntc'))) ? '' : '<button class="link" data-nt="chuyen">Chuyển việc và sinh nhật vào app</button>') : trong('Xem kho đọc, tủ sách, nơi đã đi và bài hay ngay trong app.'));
const gcTrong = '<div class="card vang0"><span>Chưa có ghi chú nào.</span><button class="link" data-them="gc">Viết ghi chú</button></div>';
/* Ngoài Sổ tay ghi chú chỉ hiện tiêu đề, bấm vào mới mở nội dung */
const gcTen = r => `<button data-mo="gc:${r.id}"><b>${r.ghim ? ic('ghim') : ''}${esc(r.ten)}</b>${r.nhan ? `<small>${esc(r.nhan)}</small>` : ''}</button>`;
V.so = () => {
  if (S.st) return SO[S.st]();
  const G = xepGc(), n = G.length, x = snGan(), t = T(), Y = [...D.mu.filter(r => !r.xong && r.tra && r.tra < t).map(r => dong({ d: r.tra, t: 'mu', r, ten: (r.kieu === 'Cho mượn' ? r.ai + ' trả ' : 'Trả ' + r.ai + ': ') + r.ten, s: 'Mượn đồ' }, 1)), ...(x && x.s.d <= cong(t, 14) ? [dong({ d: x.s.d, t: 'ng', r: x.r, ten: 'Sinh nhật ' + x.r.ten, s: dmy(x.s.d).slice(0, 5) + ', ' + rel(x.s.d).toLowerCase() }, 1)] : [])];
  return `<div class="so2"><h2>Ghi chú${n ? `<button class="link" data-go="gc">Tất cả ${n}</button>` : ''}</h2>${n ? `<div class="card gct">${G.slice(0, 4).map(gcTen).join('')}</div>` : gcTrong}<h2>Sổ khác</h2><div class="cc ba0">${['ng', 'mu', 'mc', 'nk', 'tq', 'tuan'].map(mucO).join('')}</div>${notionKhoi()}${Y.length ? `<h2>Cần để ý</h2><div class="yy">${the(Y.join(''))}</div>` : ''}</div>`;
};
/* Trang Ghi chú: nhãn nằm một hàng, dòng gọn như ngoài Sổ tay */
SO.gc = () => { const N = [...new Set(D.gc.map(g => g.nhan).filter(Boolean))], A = xepGc().filter(g => !S.nhan || g.nhan === S.nhan); return (N.length ? `<div class="chips nsm gcn"><button data-nhan="" class="${S.nhan ? '' : 'on'}" aria-pressed="${!S.nhan}">Tất cả ${D.gc.length}</button>${N.map(n => `<button data-nhan="${esc(n)}" class="${S.nhan === n ? 'on' : ''}" aria-pressed="${S.nhan === n}">${esc(n)} ${D.gc.filter(g => g.nhan === n).length}</button>`).join('')}</div>` : '') + (A.length ? `<div class="card gds">${A.map(gcDong).join('')}</div>` : trong('Chưa có ghi chú.')) + '<button class="btn main full" data-them="gc">Thêm ghi chú</button>'; };
/* Mẫu chép: mỗi mẫu một dòng, nút Chép nhỏ bên phải */
SO.mc = () => (D.mc.length ? the(D.mc.map(r => `<div class="row"><button class="op" data-mo="mc:${r.id}"><span class="t">${esc(r.ten)}</span><span class="s haidong">${esc(dien(r.nd))}</span></button><button class="btn nutc" data-chep="mc:${r.id}" aria-label="Chép: ${esc(r.ten)}">Chép</button></div>`).join('')) : trong('Chưa có mẫu nào.')) + '<button class="btn main full" data-them="mc">Thêm mẫu</button><p class="hint">Ghi {ngày} hoặc {giờ} trong mẫu thì lúc chép app tự điền ngày, giờ hiện tại. Mật khẩu và số giấy tờ thì để ở Ngăn khóa.</p>';
