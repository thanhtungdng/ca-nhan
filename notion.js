/* Đọc nội dung từ Notion: chỉ gọi lệnh đọc, không ghi gì sang Notion.
   Mã kết nối chỉ nằm trên máy này: không lên Google Sheet, không vào file sao lưu.
   Bản sao phần chữ nằm trong IndexedDB và đi theo đồng bộ có sẵn lên Google Sheet (loại 'nt'), nên máy chưa nhập mã vẫn xem được.
   Bảng và trang được tìm theo tên, vì repo này công khai nên không ghi địa chỉ trang nào vào đây. */
const NTV = 1;   // đổi cách lọc chữ thì tăng số này, app sẽ lấy lại nội dung các bài
const NTB = { doc: 'My Links', sach: 'Reading', khoa: 'My Course', di: 'Check-in Foreign', noi: 'Check-in Domestic' };
const NTC = { viec: 'Todo list', ng: 'Upcoming events', kp: 'New Ideas' };
const NTP = { k: 'Kỹ năng', g: 'Bài học gia đình' };
const ntTen0 = s => String(s ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim(), ntSo = s => ntTen0(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd');
const ntKey = () => LS.get('ntMa'), ntTT = { loi: '', sai: false, buoc: '' };
const nid = s => String(s || '').replace(/-/g, '').toLowerCase(), ntId = s => nid(s).slice(-14);

/* ---- Kho trên máy: id -> {o: nội dung, s: lúc sửa, g: còn chờ gửi lên Google} ---- */
let NR = {}, ntDb = null, NTDL = { doc: [], sach: [], khoa: [], di: [], noi: [], bai: [] };
const ntMo = () => ntDb ??= new Promise((ok, hong) => { const r = indexedDB.open('goc-rieng', 1); r.onupgradeneeded = () => r.result.createObjectStore('kho'); r.onsuccess = () => ok(r.result); r.onerror = () => hong(r.error); });
const ntGop = R => { for (const i in R) if (!NR[i] || R[i].s > NR[i].s) NR[i] = R[i]; };
async function ntLuu() {   // gộp với bản tab khác vừa ghi rồi mới ghi
  ntDung();
  try { const db = await ntMo(); await new Promise((ok, hong) => { const t = db.transaction('kho', 'readwrite'), k = t.objectStore('kho'), g = k.get('nt'); g.onsuccess = () => { ntGop(g.result || {}); k.put(NR, 'nt'); }; t.oncomplete = ok; t.onerror = t.onabort = () => hong(t.error); }); ntDung(); }
  catch (e) { ntTT.loi = 'Máy không lưu được bản sao Notion.'; }
}
const ntDat = (id, o) => { const c = NR[id]; if (c && JSON.stringify(c.o) === JSON.stringify(o)) return; NR[id] = { o, s: Math.max(Date.now(), c ? c.s + 1 : 0), g: 1 }; };
const ntLuc = s => { const m = /^\s*(\d{1,2})\s*\/\s*(\d{4})\s*$/.exec(s || ''); return m ? m[2] + z2(+m[1]) : ''; };
function ntDung() {
  const L = { doc: [], sach: [], khoa: [], di: [], noi: [], bai: [] }, P = {};
  for (const i in NR) { const o = NR[i].o; if (o.k === 'ph') (P[o.cha] ??= [])[o.i] = o.nd; else if (L[o.k]) L[o.k].push(o); }
  const stt = (a, b) => a.stt - b.stt;
  L.doc.sort((a, b) => a.ngay < b.ngay ? 1 : -1); L.sach.sort(stt); L.khoa.sort(stt); L.noi.sort(stt); L.bai.sort(stt); L.di.sort((a, b) => ntLuc(a.luc) < ntLuc(b.luc) ? 1 : -1);
  L.bai = L.bai.map(o => ({ ...o, nd: o.nd + (P[o.id] || []).slice(0, o.n || 0).join('') }));
  NTDL = L;
}
const ntSan = ntMo().then(db => new Promise((ok, hong) => { const g = db.transaction('kho').objectStore('kho').get('nt'); g.onsuccess = () => ok(g.result || {}); g.onerror = () => hong(g.error); })).then(ntGop).catch(() => {}).then(() => {
  let co = false; for (const i in B) if (B[i][0] === 'nt') { ntNhan({ id: i, j: B[i][1], s: B[i][2] }); delete B[i]; co = true; }   // bản app cũ cất nhầm vào chỗ chung
  if (co) cat(); ntDung(); veLai();
});

/* ---- Bản sao trên Google Sheet ---- */
let ntH; const ntHen = () => { clearTimeout(ntH); ntH = setTimeout(async () => { await ntSan; await ntLuu(); veLai(); }, 300); };
function ntNhan(k) { if (k.x) return; const c = NR[k.id]; if (c && c.s >= k.s) return; try { NR[k.id] = { o: JSON.parse(k.j), s: k.s, g: 0 }; } catch (e) { return; } ntHen(); }
const ntGuiLai = () => { for (const i in NR) NR[i].g = 1; };
let ntDangGui = false;
async function ntGui() {
  const url = LS.get('url'), ma = LS.get('key'); if (!ma || ntDangGui) return; ntDangGui = true;
  try {
    await ntSan; if (LS.get('ntUrl') !== url) { ntGuiLai(); LS.set('ntUrl', url); }
    for (;;) {
      const ds = []; let n = 0;
      for (const i in NR) { const r = NR[i]; if (!r.g) continue; const j = JSON.stringify(r.o); if (ds.length === 100 || n + j.length > 6e5) break; n += j.length; ds.push({ id: i, l: 'nt', j, s: r.s }); }
      if (!ds.length) break;
      const r = await goi({ a: 'dongbo', tu: 1e15, ds }); if (LS.get('key') !== ma || LS.get('url') !== url) return;
      ds.forEach(k => { if (NR[k.id].s === k.s) NR[k.id].g = 0; }); r.ds.forEach(k => k.l === 'nt' && ntNhan(k)); await ntLuu();
    }
    ntTT.gui = '';
  } catch (e) { ntTT.gui = e.message; } finally { ntDangGui = false; }
}

/* ---- Gọi Notion: tối đa khoảng 3 lượt một giây theo giới hạn của họ ---- */
let ntLuot = Promise.resolve();
const ntCho = ms => new Promise(r => setTimeout(r, ms));
async function ntGoi(ma, duong, than) {
  const t = ntLuot; let xong; ntLuot = new Promise(r => xong = r); await t; setTimeout(xong, 340);
  for (let lan = 0; ; lan++) {
    const c = new AbortController(), h = setTimeout(() => c.abort(), 40000); let r, j;
    try { r = await fetch('https://api.notion.com/v1/' + duong, { method: than ? 'POST' : 'GET', signal: c.signal, referrerPolicy: 'no-referrer', cache: 'no-store', headers: { Authorization: 'Bearer ' + ma, 'Notion-Version': '2026-03-11', ...(than ? { 'Content-Type': 'application/json' } : {}) }, ...(than ? { body: JSON.stringify(than) } : {}) }); j = await r.json().catch(() => null); }
    catch (e) { throw Error(e.name === 'AbortError' ? 'Notion trả lời quá chậm.' : navigator.onLine === false ? 'Đang mất mạng.' : 'Không gọi được Notion.'); } finally { clearTimeout(h); }
    if (r.ok && j) return j;
    if ((r.status === 429 || r.status >= 500) && lan < 3) { await ntCho(Math.min(30, +r.headers.get('Retry-After') || 2 ** lan) * 1000); continue; }
    const e = Error(r.status === 401 ? 'Mã Notion không đúng hoặc đã bị hủy.' : r.status === 403 ? 'Kết nối Notion chưa có quyền đọc nội dung.' : r.status === 404 ? 'Kết nối Notion không còn thấy trang này.' : 'Notion báo lỗi ' + r.status + '.'); e.sai = r.status === 401; e.ma = r.status; throw e;
  }
}
async function ntHet(ma, duong, than) { const L = []; let c; do { const r = await ntGoi(ma, duong, { page_size: 100, ...than, ...(c ? { start_cursor: c } : {}) }); L.push(...r.results); c = r.has_more ? r.next_cursor : null; } while (c); return L; }

/* Giá trị một cột, đưa hết về chữ. Tên cột bên Notion có chỗ thừa khoảng trắng nên so theo tên đã gọn */
function ntCot(p, ten) {
  const k = Object.keys(p.properties || {}).find(x => ntSo(x) === ntSo(ten)), v = k && p.properties[k]; if (!v) return ''; const x = v[v.type];
  if (x === null || x === undefined) return '';
  return v.type === 'title' || v.type === 'rich_text' ? x.map(t => t.plain_text).join('').trim() : v.type === 'select' || v.type === 'status' ? x.name : v.type === 'multi_select' ? x.map(t => t.name).join(', ') : v.type === 'date' ? x.start.slice(0, 10) : v.type === 'checkbox' ? (x ? '1' : '') : String(x);
}
const ntTieu = p => { for (const k in p.properties || {}) if (p.properties[k].type === 'title') return ntTen0(p.properties[k].title.map(t => t.plain_text).join('')); return ''; };
const ntSaoSo = s => (s.match(/⭐/g) || []).length, ntWeb = u => /^https?:\/\//i.test(u) ? u : '';
const NUOC = { thailand: 'Thái Lan', china: 'Trung Quốc', cambodia: 'Campuchia', korea: 'Hàn Quốc', 'south korea': 'Hàn Quốc', taiwan: 'Đài Loan', japan: 'Nhật Bản', laos: 'Lào', france: 'Pháp', germany: 'Đức', italy: 'Ý', australia: 'Úc', usa: 'Mỹ', 'united states': 'Mỹ', uk: 'Anh', 'united kingdom': 'Anh', russia: 'Nga', india: 'Ấn Độ' };
const NTDOC = {
  doc: p => ({ ten: ntTieu(p), url: ntWeb(ntCot(p, 'URL')), ngay: iso(...(d => [d.getFullYear(), d.getMonth() + 1, d.getDate()])(new Date(p.created_time))) }),
  sach: (p, i) => ({ ten: ntTieu(p), ai: ntCot(p, 'Author'), tt: { Ongoing: 'd', Done: 'x', Pending: 't' }[ntCot(p, 'Status')] || 'm', sao: ntSaoSo(ntCot(p, 'Scored')), stt: i }),
  khoa: (p, i) => ({ ten: ntTieu(p), ai: ntCot(p, 'Lecturers'), tt: { Ongoing: 'd', Done: 'x' }[ntCot(p, 'Status')] || 'm', sao: 0, stt: i }),
  di: p => ({ ten: NUOC[ntTieu(p).toLowerCase()] || ntTieu(p), tp: ntCot(p, 'City'), luc: ntCot(p, 'Time').replace(/^(\d)\//, '0$1/'), sao: ntSaoSo(ntCot(p, 'Score')) }),
  noi: (p, i) => ({ ten: ntTieu(p), mien: ntCot(p, 'Miền') || 'Chưa xếp miền', di: !!ntCot(p, 'Check in'), kn: ntCot(p, 'Đặc trưng, kỷ niệm đáng nhớ'), stt: +ntCot(p, 'STT1') || 1000 + i })
};

/* ---- Lọc chữ của bài: bỏ thẻ và định dạng, chỉ còn đoạn văn, '## ' là đề mục, '- ' là gạch đầu dòng ---- */
function ntGon(md) {
  const tep = (u, cap) => { cap = cap.replace(/<[^>]*>/g, '').trim(); if (cap) return cap; try { const x = new URL(u); return x.searchParams.get('name') || decodeURIComponent(x.pathname.split('/').pop()); } catch (e) { return 'không rõ tên'; } };
  const nguon = a => (/(?:source|src|url)="([^"]*)"/.exec(a) || [])[1] || '', ngoai = u => /^https?:/.test(u) && !/[?&]X-Amz-|\/\/[^/]*notion[^/]*\//i.test(u);
  let anh = 0; const the = (ten, thay) => { s = s.replace(RegExp('(?<!\\\\)<(' + ten + ')\\b((?:"[^"]*"|[^">])*?)(?:/>|>([\\s\\S]*?)</\\1>)', 'g'), (_, t, a, nd) => '\n' + thay(t, a, (nd || '').trim()) + '\n'); };
  let s = String(md || '').replace(/\r/g, '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  s = s.replace(/^\s*```[^\n]*$/gm, '').replace(/!\[((?:\\.|[^\]\\])*)\]\([^)\n]*\)/g, (_, c) => { anh++; return '\n' + c + '\n'; });
  the('image', (t, a, nd) => { anh++; return nd; });
  the('file|pdf|audio', (t, a, nd) => 'Tệp: ' + tep(nguon(a), nd));
  the('video|embed|bookmark|unknown', (t, a, nd) => { const u = nguon(a); return ngoai(u) ? (nd ? nd + ' ' : '') + u : t === 'video' ? 'Video: ' + tep(u, nd) : nd; });
  the('page|database', (t, a, nd) => nd ? (t === 'page' ? 'Trang con: ' : 'Bảng: ') + nd : '');
  the('h[1-6]', (t, a, nd) => nd ? '## ' + nd.replace(/\n+/g, ' ') : ''); the('li', (t, a, nd) => nd ? '- ' + nd : ''); the('todo', (t, a, nd) => '- ' + (/checked="true"/.test(a) ? '✓ ' : '') + nd);
  s = s.replace(/<(?:mention-)?date\b[^>]*start="(\d{4})-(\d\d)-(\d\d)[^>]*\/?>/g, '$3/$2/$1').replace(/<br\s*\/?>/g, '\n').replace(/<\/td>\s*<td[^>]*>/g, ' | ').replace(/<\/(tr|summary|p|callout|toggle|details)>/g, '\n');
  s = s.replace(/(?<!\\)<\/?[a-z][\w-]*(?:"[^"]*"|[^">])*>/g, '').replace(/\s*\{(?:color|toggle)="[^"]*"[^}]*\}/g, '');
  s = s.replace(/\[((?:\\.|[^\]\\\n])+)\]\((<[^>\n]*>|[^)\s]*)\)/g, (_, t, u) => { u = u.replace(/^<|>$/g, ''); return ngoai(u) && !t.includes(u) ? t + ' (' + u + ')' : t; });
  s = s.replace(/(?<!\\)(\*\*|~~|__)(?=\S)([\s\S]*?\S)(?<!\\)\1/g, '$2').replace(/(?<![\\*\w])\*(?=[^\s*])([^*\n]*[^\s*\\])\*(?![*\w])/g, '$1').replace(/(?<!\\)`([^`\n]+)`/g, '$1');
  const D1 = []; for (let d of s.split('\n')) {
    d = d.trim(); if (/^(-{3,}|\*{3,}|\|?[\s:|-]+\|[\s:|-]*)$/.test(d)) continue;
    d = d.replace(/^(>\s*)+/, '').replace(/^#{1,6}\s+/, '## ').replace(/^[*+-]\s+\[x\]\s*/i, '- ✓ ').replace(/^[*+-]\s+(\[ \]\s*)?/, '- ').replace(/^\|(.*)\|$/, (_, x) => x.split(/(?<!\\)\|/).map(y => y.trim()).filter(Boolean).join(' | '));
    d = d.replace(/\\([\\*_~`$[\]<>{}|^#+.!()-])/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/[ \t\u00a0]+/g, ' ').trim();
    if (d && !/^(-|##|\d+\.)$/.test(d)) D1.push(d);
  }
  return { nd: D1.join('\n'), anh };
}

/* ---- Lấy toàn bộ ---- */
async function ntTim(ma) {   // tìm bảng và trang theo tên, nhớ lại địa chỉ trên máy này
  const cu = LS.js('ntNg', {}), N = {}, S0 = await ntHet(ma, 'search', { filter: { property: 'object', value: 'data_source' } });
  for (const [k, ten] of Object.entries({ ...NTB, ...NTC })) N[k] = [...new Set([...(cu[k] || []), ...S0.filter(d => ntSo((d.title || []).map(t => t.plain_text).join('')) === ntSo(ten) && !d.in_trash).map(d => d.id)])];
  for (const k in NTP) { const P = await ntHet(ma, 'search', { query: NTP[k], filter: { property: 'object', value: 'page' } }); N['p' + k] = [...new Set([...(cu['p' + k] || []), ...P.filter(p => ntSo(ntTieu(p)) === ntSo(NTP[k]) && !p.in_trash && !/data_source|database/.test((p.parent || {}).type)).map(p => p.id)])]; }
  return N;
}
const ntQuen = (k, id) => { const N = LS.js('ntNg', {}); N[k] = (N[k] || []).filter(x => x !== id); LS.set('ntNg', JSON.stringify(N)); };
function ntAp(k, L, giu) {   // giu: chưa chắc danh sách đủ, không đánh dấu xóa
  const co = new Set(L.map(([id, o]) => (ntDat(id, o), id)));
  if (L.length && !giu) for (const i in NR) { const o = NR[i].o; if (o.k === k && !o.xoa && !co.has(i)) ntDat(i, { ...o, xoa: T() }); }
}
async function ntBang(ma, k, N) {
  const R = []; let du = true;
  for (const id of N[k]) try { R.push(...await ntHet(ma, 'data_sources/' + id + '/query', {})); } catch (e) { if (e.ma !== 404) throw e; du = false; ntQuen(k, id); }
  R.sort((a, b) => a.created_time < b.created_time ? -1 : a.created_time > b.created_time ? 1 : a.id < b.id ? -1 : 1);
  if (R.length) ntAp(k, R.filter(p => !p.in_trash).map((p, i) => ['nt' + ntId(p.id), { k, id: nid(p.id), ...NTDOC[k](p, i) }]).filter(([, o]) => o.ten), !du);
}
const NTDAI = 20000;   // một ô của Google Sheet chứa tối đa 50.000 chữ, chia nhỏ để không bao giờ chạm
async function ntBai(ma, N, het) {
  const L = []; let du = true;
  for (const nhom in NTP) for (const id of N['p' + nhom]) try {
    const r = await ntGoi(ma, 'pages/' + id + '/markdown?markdown_version=v2'); if (r.truncated) du = false;
    for (const m of r.markdown.matchAll(/<page\b[^>]*url="[^"]*?([0-9a-f]{8}-?(?:[0-9a-f]{4}-?){3}[0-9a-f]{12})[^"]*"[^>]*?(?:\/>|>([\s\S]*?)<\/page>)/g)) L.push({ id: nid(m[1]), nhom, ten: ntGon(m[2] || '').nd.replace(/\n/g, ' ') });
  } catch (e) { if (e.ma !== 404) throw e; du = false; ntQuen('p' + nhom, id); }
  let i = 0;
  for (const b of L) {
    i++; const k = 'nt' + ntId(b.id), cu = NR[k] && NR[k].o, chung = { k: 'bai', id: b.id, nhom: b.nhom, stt: i, ten: b.ten || 'Trang chưa đặt tên' };
    if (cu && cu.v === NTV && !het) { const { xoa, ...c } = cu; ntDat(k, { ...c, ...chung }); continue; }
    ntTT.buoc = 'Đang đọc bài ' + i + '/' + L.length; ntVe();
    try {
      const p = await ntGoi(ma, 'pages/' + b.id); if (cu && cu.v === NTV && cu.sua === p.last_edited_time) { const { xoa, ...c } = cu; ntDat(k, { ...c, ...chung }); continue; }
      const r = await ntGoi(ma, 'pages/' + b.id + '/markdown?markdown_version=v2'), g = ntGon(r.markdown), P = []; if (r.truncated || (r.unknown_block_ids || []).length) g.nd += '\nMột phần của bài này app chưa đọc được, mở bên Notion để xem đủ.';
      for (let j = 0; j < g.nd.length; j += NTDAI) P.push(g.nd.slice(j, j + NTDAI));
      P.slice(1).forEach((nd, j) => ntDat(k + '_' + (j + 1), { k: 'ph', cha: b.id, i: j, nd }));
      ntDat(k, { ...chung, sua: p.last_edited_time, v: NTV, anh: g.anh, nd: P[0] || '', n: Math.max(0, P.length - 1) });
      if (i % 5 === 0) await ntLuu();
    } catch (e) { if (e.ma !== 404 && e.ma !== 400) throw e; du = false; }
  }
  if (L.length && du) { const co = new Set(L.map(b => b.id)); for (const x in NR) { const o = NR[x].o; if (o.k === 'bai' && !o.xoa && !co.has(o.id)) ntDat(x, { ...o, xoa: T() }); } }
}
let ntDang = null; const ntVe = () => { const e = $('ntTr'); if (e) e.textContent = ntTom(); };
const ntThieu = () => { const N = LS.js('ntNg', null); return N ? [...Object.entries(NTB).filter(([k]) => !(N[k] || []).length).map(x => x[1]), ...Object.entries(NTP).filter(([k]) => !(N['p' + k] || []).length).map(x => x[1])] : []; };
/* het: xem lại từng bài. Bình thường chỉ xem lại từng bài mỗi 6 giờ, còn các bảng thì mỗi lần mở app nếu bản đang có đã quá 15 phút */
function ntTai(het) {
  return ntDang ??= (async () => {
    const ma = ntKey(), con = () => { if (ntKey() !== ma) throw Object.assign(Error('Đã ngắt.'), { ngat: 1 }); };
    try {
      if (!ma) return false; await ntSan; ntTT.buoc = 'Đang tìm các bảng'; ntVe();
      const N = await ntTim(ma); con(); LS.set('ntNg', JSON.stringify(N)); het ||= Date.now() - (+LS.get('ntKi') || 0) > 216e5; const L = []; ntTT.loi = '';
      for (const k in NTB) { ntTT.buoc = 'Đang đọc ' + NTB[k]; ntVe(); try { await ntBang(ma, k, N); } catch (e) { if (e.sai) throw e; L.push(NTB[k] + ': ' + e.message); } con(); }
      await ntLuu();
      await ntBai(ma, N, het); con(); await ntLuu(); if (L.length) throw Error(L[0]);
      if (het) LS.set('ntKi', Date.now()); LS.set('ntLuc', Date.now()); ntTT.sai = false; return true;
    } catch (e) { await ntLuu(); if (!e.ngat) { ntTT.loi = e.message; ntTT.sai = !!e.sai; } return false; }
    finally { ntDang = null; ntTT.buoc = ''; veLai(); if ($('ntTr')) ntCd(); ntGui(); }
  })();
}
const ntTuDong = () => { if (document.visibilityState === 'visible' && ntKey() && !ntTT.sai && Date.now() - (+LS.get('ntLuc') || 0) > 9e5) ntTai(); };
document.addEventListener('visibilitychange', ntTuDong); addEventListener('load', ntTuDong);
async function ntNoi(ma) {   // thử mã trước khi lưu
  const N = await ntTim(ma); if (![...Object.keys(NTB), 'pk', 'pg'].some(k => N[k].length)) throw Error('Mã đúng, nhưng kết nối chưa được chọn trang nào. Làm lại bước 3 rồi thử lại sau khoảng một phút.');
  if (!LS.set('ntMa', ma)) throw Error('Máy hết chỗ lưu.'); LS.set('ntNg', JSON.stringify(N)); LS.del('ntLuc'); ntTT.loi = ''; ntTT.sai = false; ntTai(1);
}
const ntNgat = () => { ['ntMa', 'ntNg', 'ntLuc', 'ntKi'].forEach(LS.del); ntTT.loi = ''; ntTT.sai = false; };

/* ---- Danh sách để chuyển một lần: đọc lúc mở, không lưu bản sao ---- */
async function ntDsChuyen() {
  const ma = ntKey(), N = await ntTim(ma), lay = async (k, than) => { const L = []; for (const id of N[k]) L.push(...await ntHet(ma, 'data_sources/' + id + '/query', than)); return N[k].length ? L.filter(p => !p.in_trash && ntTieu(p)) : null; };
  const viec = await lay('viec', { filter: { property: 'Done', checkbox: { equals: false } } }), ng = await lay('ng', { filter: { property: 'Tags', select: { equals: 'Bạn' } } }), kp = await lay('kp', {}), m = p => 'ntc' + ntId(p.id);
  return [
    ['viec', 'Việc chưa xong', 'Vào Tất cả việc, có nhắc nếu có hạn.', viec && viec.filter(p => !['Done', 'Skipping'].includes(ntCot(p, 'Status'))).map(p => ({ id: m(p), ten: ntTieu(p), han: ntCot(p, 'Date'), lap: 'Không', ghichu: ntCot(p, 'Note') }))],
    ['ng', 'Sinh nhật nhóm Bạn', 'Vào Người quen. Chỉ lấy nhóm Bạn, không lấy người nhà.', ng && ng.filter(p => ntCot(p, 'DOB')).map(p => { const d = ntCot(p, 'DOB').split('-').map(Number); return { id: m(p), ten: ntTieu(p), nhom: 'Bạn', sinh: d[2] + '/' + d[1] + '/' + d[0], lich: 'Dương', ghichu: ntCot(p, 'Note') }; })],
    ['kp', 'Ý tưởng', 'Vào Kế hoạch.', kp && kp.filter(p => ntCot(p, 'Status') !== 'Done').map(p => ({ id: m(p), ten: ntTieu(p), vi: ntCot(p, 'Note') }))]];
}
