/* Màn hình Lịch vạn niên. Tính ở vannien.js.
   S.vn: ngày đang xem. S.vlM: ngay | thang | chon | doi. S.vlV: việc đang chọn. S.vlH: tìm trong bao nhiêu ngày. S.vlN: id người cần tránh xung. S.vlG: giờ đang mở. */
const VL_A = '1900-02-01', VL_B = '2099-11-01', vlKep = d => d < VL_A ? VL_A : d > VL_B ? VL_B : d;
const vlChuong = h => { const b = leNhac().includes(h[0]); return `<button class="ib vl-ch${b ? ' on' : ''}" data-vl="nhacle:${h[0]}" aria-pressed="${b}" aria-label="Nhắc ${h[1]} hằng năm">${vlBt(b)}</button>`; };
const vlBt = b => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4"${b ? ' fill="currentColor"' : ''}/>${b ? '' : '<path d="M4 4l16 16"/>'}</svg>`;
/* Dòng lễ dùng chung cho màn Lịch của app */
const leDong = d => { const L = leNgay(d).map(r => r[1]); if (nghiLe(d)) L.push('Nghỉ lễ'); return L.length ? `<p class="vl-ky">${L.join(' · ')}</p>` : ''; };
Object.assign(S, { vlM: 'ngay', vlV: 'cuoi', vlH: 90, vlN: null, vlCT: false, vlDu: 8, vlG: -1, vlD: '', vlL: null });
function vlNguoi() {   // mình, người quen có năm sinh, người đã xem ở Phân tích ngày sinh; trùng tên và ngày sinh thì lấy một
  const L = [...(D.hs.sinh ? [{ id: 'toi', ten: D.hs.ten || 'Bạn', sinh: D.hs.sinh }] : []), ...nsQuen(), ...D.nsx.map(r => ({ id: r.id, ten: r.ten || dmy(r.sinh), sinh: r.sinh }))], co = new Set();
  return L.filter(p => { const k = bo(p.ten).trim() + p.sinh; if (co.has(k)) return false; co.add(k); return true; }).map(p => { const y = toLunar(p.sinh).y; return { ...p, y, c: chiN(y) }; });
}
const vlToi = () => vlNguoi().filter(p => p.id === 'toi').map(p => ({ ...p, ten: 'bạn' }));
const vlChon = () => { const L = vlNguoi(), c = S.vlN || ['toi']; return L.filter(p => c.includes(p.id)).map(p => p.id === 'toi' ? { ...p, ten: 'bạn' } : p); };
const vlTag = m => `<span class="tag ${MUC_L[m]}">${MUC[m]}</span>`;
const vlAm = l => `${l.d} tháng ${l.m}${l.leap ? ' nhuận' : ''}`;
const vlLy = L => L.map(([p, t, s]) => `<div class="row vl-ly"><span class="vl-p ${p > 0 ? 'ok' : 'no'}">${p > 0 ? '+' + p : '−' + -p}</span><span class="op"><span class="t">${esc(t)}</span><span class="s">${esc(s)}</span></span></div>`).join('');

const VLM = {
  ngay() {
    const d = S.vn, toi = vlToi(), r = xetNgay(d, '', toi), x = r.x, p = pt(d), le = leNgay(d).map(r => r[1]), cn = thu(d) === THU[0] || nghiLe(d), G = gioNgay(d), h = huongNgay(d), nay = d === T();
    const gNay = nay ? Math.floor(((new Date()).getHours() + 1) / 2) % 12 : -1, g = G[S.vlG >= 0 ? S.vlG : nay ? gNay : G.findIndex(o => o.tot)];
    const V = VK.map(v => [v, xetNgay(d, v, toi).muc]), nhom = (ten, f, l) => { const L = V.filter(o => f(o[1])); return L.length ? `<div class="vl-nh"><b class="${l}">${ten}</b><div class="chips">${L.map(([v]) => `<button data-vl="ly:${v}">${VIEC[v][0]}</button>`).join('')}</div></div>` : ''; };
    const cong2 = r.ly.filter(l => l[0] > 0).slice(0, 4).map(l => l[1]), tru = r.ly.filter(l => l[0] < 0).slice(0, 4).map(l => l[1]);
    const A = ca(moc(d, d, 1), ngoaiGd(d, d)), xung = mod(x.c + 6, 12), N = vlNguoi(), ai = c => N.filter(q => q.c === c).map(q => esc(q.id === 'toi' ? 'bạn' : q.ten)), hop1 = [(x.c + 4) % 12, (x.c + 8) % 12, mod(1 - x.c, 12)], nx = ai(xung), nh = hop1.flatMap(ai);
    return `<div class="doi vl-doi"><div>
<section class="vl-to" id="vlTo"><div class="vl-dau"><button data-vl="ngay:-1" aria-label="Ngày trước">${ic('left')}</button><button class="vl-th" data-vl="m:thang">Tháng ${p[1]}, ${p[0]}</button><button data-vl="ngay:1" aria-label="Ngày sau">${ic('right')}</button></div>
<div class="vl-so${cn ? ' cn' : ''}"><span>${thu(d)}${nay ? ', hôm nay' : ''}</span><b>${p[2]}</b>${le.length || nghiLe(d) ? `<em>${[...le, ...(nghiLe(d) ? ['Nghỉ lễ'] : [])].join(' · ')}</em>` : ''}</div>
<div class="vl-am">${trang(x.l.d)}<span><b>${vlAm(x.l)} âm lịch</b><span>${[ramMung(x.l), 'năm ' + x.na].filter(Boolean).join(', ')}</span></span></div>
<div class="vl-cc"><span>Ngày<b>${x.cc}</b></span><span>Tháng<b>${x.th}</b></span><span>Tiết khí<b>${x.tiet}</b></span></div></section>
<div class="hai vl-nut">${nay ? '<button class="btn" data-vl="m:thang">Xem cả tháng</button>' : '<button class="btn" data-vl="d:' + T() + '">Về hôm nay</button>'}<button class="btn" data-vl="m:chon">Tìm ngày tốt</button></div>
<section class="card pad vl-kl"><div class="vl-muc"><b>${r.muc === 0 ? 'Ngày nên tránh việc lớn' : r.muc === 1 ? 'Ngày bình thường' : r.muc === 2 ? 'Ngày tốt' : 'Ngày rất tốt'}</b></div>
<p><i class="ok">Thuận</i>${cong2.join(', ') || 'không có gì nổi bật'}</p><p><i class="no">Vướng</i>${tru.map(esc).join(', ') || 'không vướng gì'}</p>
${nhom('Hợp', m => m > 1, 'ok')}${nhom('Làm được, không nổi bật', m => m === 1, '')}${nhom('Nên tránh', m => m === 0, 'no')}<p class="s vl-nhac">Chạm vào từng việc để xem lý do.</p></section></div>
<div><h2>Giờ trong ngày</h2><section class="card pad"><div class="vl-gio">${G.map(o => `<button data-vl="gio:${o.i}" class="${o.tot ? 'tot' : ''}${o.i === g.i ? ' on' : ''}${o.i === gNay ? ' nay' : ''}" aria-pressed="${o.i === g.i}" aria-label="Giờ ${o.c}, ${o.gio}, ${o.tot ? 'hoàng đạo' : 'hắc đạo'}"><b>${o.c}</b>${mod(o.i * 2 - 1, 24)}–${o.i * 2 + 1}h</button>`).join('')}</div>
<div class="vl-g1" aria-live="polite"><b>Giờ ${g.can} ${g.c}, ${g.gio}${g.i === gNay ? ' (lúc này)' : ''}</b><span>${g.tot ? 'Hoàng đạo' : 'Hắc đạo'} ${g.sao}. Xung tuổi ${g.xung}.</span><span>Xuất hành: ${g.lt[0]}, ${g.lt[2]}.</span></div><p class="s vl-nhac">Ô xanh là giờ hoàng đạo. Chạm một ô để xem chi tiết.</p></section>
<h2>Hướng và tuổi</h2><section class="card pad vl-hg">${vlKim(h)}<div><p><b>Hỷ thần: ${HUONG8[h.hy]}</b><span class="s">Hướng cầu niềm vui</span></p><p><b>Tài thần: ${HUONG8[h.tai]}</b><span class="s">Hướng cầu tài lộc</span></p><p><b>Hạc thần: ${h.hac === null ? 'không có' : HUONG8[h.hac]}</b><span class="s">${h.hac === null ? 'Hôm nay không phải tránh hướng nào' : 'Hướng nên tránh' + ([h.hy, h.tai].includes(h.hac) ? ', trùng với hướng tốt ở trên' : '')}</span></p></div>
<dl><dt>Tuổi xung</dt><dd>${CHI[xung]}${nx.length ? `<span class="s"> gồm ${nx.join(', ')}</span>` : ''}</dd><dt>Tuổi hợp</dt><dd>${hop1.map(c => CHI[c]).join(', ')}${nh.length ? `<span class="s"> gồm ${nh.join(', ')}</span>` : ''}</dd></dl></section>
<h2>Của bạn trong ngày</h2>${A.length ? the(A.map(o => dong(o, 1)).join('')) : trong('Chưa có gì trong ngày này.')}<div class="hai vl-nut"><button class="btn" data-vl="them:viec">Thêm việc</button><button class="btn" data-vl="them:sk">Thêm sự kiện</button></div>
<div class="card pad vl-ct"><details><summary>Lý do đầy đủ (${r.ly.length})</summary>${vlLy(r.ly)}</details><details><summary>Thông số của ngày</summary><dl><dt>Nạp âm</dt><dd>${NA[Math.floor(x.g / 2)]}</dd><dt>Hoàng đạo</dt><dd>${x.hd ? 'Ngày hoàng đạo' : 'Ngày hắc đạo'} ${x.sao}</dd><dt>Trực</dt><dd>${x.truc}: hợp ${TRUC_V[x.tr][3]}; kiêng ${TRUC_V[x.tr][4]}</dd><dt>Sao trong 28 tú</dt><dd>${TU28[x.tu][1]}, ${LOAI_TU[TU28[x.tu][2]]}</dd><dt>Sao tốt</dt><dd>${x.tot.map(s => s[0]).join(', ') || 'Không có'}</dd><dt>Sao xấu</dt><dd>${x.xau.map(s => s[0]).join(', ') || 'Không có'}</dd></dl></details>${vlCach()}</div></div></div>`;
  },
  thang() {
    const [y, m] = pt(S.vn), d1 = iso(y, m, 1), n = last(y, m), toi = vlToi(), L = Array.from({ length: n }, (_, i) => iso(y, m, i + 1)), R = L.map(d => xetNgay(d, '', toi)), H = L.map(leNgay), co = new Set(ca(moc(d1, L[n - 1], 1), ngoaiGd(d1, L[n - 1])).map(o => o.d)), k = S.vn, r = R[pt(k)[2] - 1];
    const LE1 = L.flatMap((d, i) => H[i].map(h => [d, h, R[i].x.l])), MOC = L.flatMap((d, i) => [ramMung(R[i].x.l), R[i].x.tiet1 && R[i].x.tiet1 !== 'Thanh minh' ? R[i].x.tiet1 : ''].filter(Boolean).map(t => [d, t])), KY1 = NGHI.filter(q => q[0] <= L[n - 1] && q[1] >= d1 && q[0] !== q[1]);
    return `<div class="doi vl-rong"><div><div class="card vl-kh"><div class="vl-chon"><button class="ib" data-vl="thang:-1" aria-label="Tháng trước">${ic('left')}</button><span><select id="vlTh" aria-label="Tháng">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}"${i + 1 === m ? ' selected' : ''}>Tháng ${i + 1}</option>`).join('')}</select><select id="vlNa" aria-label="Năm">${Array.from({ length: 200 }, (_, i) => `<option${i + 1900 === y ? ' selected' : ''}>${i + 1900}</option>`).join('')}</select></span><button class="ib" data-vl="thang:1" aria-label="Tháng sau">${ic('right')}</button></div>
<div class="vl-cal">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => `<span class="${t === 'CN' ? 'cn' : ''}">${t}</span>`).join('')}${'<i></i>'.repeat(mod(dn(d1) + 3, 7))}${L.map((d, i) => { const q = R[i], l = q.x.l, ng = nghiLe(d), cn = ng || thu(d) === THU[0], h = H[i], chu = (h.find(z => z[3] === 'n' && z[2]) || h.find(z => z[2]) || [, , ng ? l.m === 1 && l.d < 10 && !l.leap ? 'Mùng ' + l.d : 'Nghỉ' : ''])[2]; return `<button data-vl="o:${d}" class="${ng ? 'nghi' : ''}${cn ? ' cn' : ''}${d === k ? ' sel' : ''}${d === T() ? ' now' : ''}${co.has(d) ? ' has' : ''}" aria-pressed="${d === k}" aria-label="${[thu(d) + ' ' + dmy(d), vlAm(l) + ' âm', MUC[q.muc].toLowerCase(), ...h.map(z => z[1]), ng && 'ngày nghỉ', co.has(d) && 'có mốc của bạn'].filter(Boolean).join(', ')}"><b>${i + 1}</b><small class="${q.muc > 1 ? 'tot' : q.muc ? '' : 'xau'}${l.d === 1 ? ' m1' : ''}">${l.d === 1 ? l.d + '/' + l.m + (l.leap ? 'n' : '') : l.d}</small>${chu ? `<em>${chu}</em>` : ''}</button>`; }).join('')}</div>
<div class="chu vl-chu"><span><i class="tot"></i>Ngày tốt</span><span><i class="xau"></i>Nên tránh</span><span><i class="nghi"></i>Nghỉ lễ</span><span><i class="has"></i>Mốc của bạn</span></div></div>${k.slice(0, 7) === T().slice(0, 7) ? '' : `<button class="btn full" data-vl="o:${T()}">Về tháng này</button>`}</div>
<div><button class="card vl-tt" data-vl="d:${k}"><span class="op"><span class="t">${thu(k)}, ${dmy(k)}</span><span class="s">${[...leNgay(k).map(h => h[1]), vlAm(r.x.l) + ' âm', 'trực ' + r.x.truc].join(', ')}</span></span>${vlTag(r.muc)}${ic('right')}</button>
<h2>Ngày lễ trong tháng</h2>${KY1.map(q => `<p class="vl-ky"><b>Nghỉ ${LE.find(h => h[0] === q[2])[1]}</b> từ ${dmy(q[0]).slice(0, 5)} đến ${dmy(q[1]).slice(0, 5)}, ${dn(q[1]) - dn(q[0]) + 1} ngày</p>`).join('')}${LE1.length ? the(LE1.map(([d, h, l]) => `<div class="row"><button class="vl-le" data-vl="d:${d}">${oNgay(d)}<span class="op"><span class="t">${h[1]}</span><span class="s">${thu(d)}, ${l.d}/${l.m} âm${h[3] === 'n' ? ', nghỉ' : ''}</span></span></button>${vlChuong(h)}</div>`).join('')) : trong('Tháng này không có ngày lễ.')}
<button class="btn full" data-vl="dsle">Chọn ngày lễ được nhắc</button>
<h2>Rằm, mùng một, tiết khí</h2><div class="card vl-moc">${MOC.map(([d, t]) => `<button data-vl="d:${d}"><b>${dmy(d).slice(0, 5)}</b>${t}</button>`).join('')}</div></div></div>`;
  },
  chon() {
    const v = S.vlV, N = vlNguoi(), c = vlChon(), id = c.map(p => p.id), t = T(), L = [];
    for (let i = 0; i <= S.vlH; i++) { const d = cong(t, i); if (d > VL_B) break; if (S.vlCT && ![0, 6].includes(THU.indexOf(thu(d)))) continue; const r = xetNgay(d, v, c); if (r.muc > 1) L.push([d, r]); }
    L.sort((a, b) => b[1].muc - a[1].muc || b[1].diem - a[1].diem || (a[0] < b[0] ? -1 : 1));
    const nam = [...new Set([toLunar(t).y, toLunar(cong(t, S.vlH)).y])], han = ['cuoi', 'dt'].includes(v) ? c.flatMap(p => nam.map(y => { const h = hanTuoi(p.y, y), q = [h.kl && 'kim lâu (' + h.kl + ')', v === 'dt' && h.ho && 'hoang ốc (' + h.ho.toLowerCase() + ')', h.tt && 'tam tai'].filter(Boolean); return [p, y, h.t, q]; })) : [];
    return `<div class="doi"><div><h2>Việc cần chọn ngày</h2><div class="chips vl-v">${VK.map(k => `<button data-vl="v:${k}" class="${k === v ? 'on' : ''}" aria-pressed="${k === v}">${VIEC[k][0]}</button>`).join('')}</div>
<label for="vlH">Trong khoảng</label><select id="vlH">${[[30, '30 ngày tới'], [90, '3 tháng tới'], [180, '6 tháng tới'], [365, '1 năm tới']].map(([a, b]) => `<option value="${a}"${a === S.vlH ? ' selected' : ''}>${b}</option>`).join('')}</select>
${N.length ? `<div class="lb">Tránh ngày xung tuổi của</div><div class="chips">${N.map(p => `<button data-vl="ng:${p.id}" class="${id.includes(p.id) ? 'on' : ''}" aria-pressed="${id.includes(p.id)}">${p.id === 'toi' ? 'Bạn' : esc(p.ten)} (${CHI[p.c]})</button>`).join('')}</div>` : '<button class="btn full" data-act="hs">Nhập ngày sinh để tránh xung tuổi</button>'}
<label class="nsc"><input type="checkbox" id="vlCT"${S.vlCT ? ' checked' : ''}>Chỉ lấy thứ bảy và chủ nhật</label>
${han.length ? `<h2>Xét tuổi theo năm</h2>${the(han.map(([p, y, a, q]) => `<div class="row"><span class="op"><span class="t">${p.id === 'toi' ? 'Bạn' : esc(p.ten)}, năm ${CAN[canN(y)]} ${CHI[chiN(y)]} (${y})</span><span class="s">Tuổi mụ ${a}. ${q.length ? 'Phạm ' + q.join(', ') + '.' : 'Không phạm.'}</span></span><span class="tag ${q.length ? 'no' : 'ok'}">${q.length ? 'Vướng' : 'Được'}</span></div>`).join(''))}<p class="hint">${v === 'dt' ? 'Dân gian xét kim lâu, hoang ốc, tam tai của người đứng ra làm nhà.' : 'Dân gian thường xét kim lâu theo tuổi cô dâu.'}</p>` : ''}</div>
<div><h2>${L.length ? L.length + ' ngày hợp để ' + VIEC[v][1] : 'Chưa tìm thấy ngày hợp'}</h2>${L.length ? the(L.slice(0, S.vlDu).map(([d, r]) => `<button class="row nutd vl-kq" data-vl="d:${d}">${oNgay(d)}<span class="op"><span class="t">${thu(d)}, ${dmy(d)}</span><span class="s">${r.x.l.d}/${r.x.l.m} âm, ${rel(d).toLowerCase()}</span><span class="s">${r.ly.filter(l => l[0] > 0).slice(0, 3).map(l => l[1]).join(', ')}</span></span>${vlTag(r.muc)}</button>`).join('')) + (L.length > S.vlDu ? `<button class="btn full" data-vl="du">Xem thêm ${Math.min(12, L.length - S.vlDu)} ngày</button>` : '') : trong('Thử tìm trong khoảng dài hơn, hoặc bỏ bớt điều kiện.')}<p class="hint">Xếp từ hợp nhất. Đã bỏ ngày kiêng, ngày trực kiêng việc này và ngày xung tuổi người được chọn.</p><div class="card pad vl-ct">${vlCach()}</div></div></div>`;
  },
  doi() {
    const d = S.vlD || S.vn, l = toLunar(d), a = S.vlL || (S.vlL = [l.d, l.m, l.y, l.leap]), nh = thangNhuan(a[2]); if (a[3] && nh !== a[1]) a[3] = false;
    const k = amSangDuong(a[0], a[1], a[2], a[3]), sau = []; let y = Math.max(a[2] + 1, toLunar(T()).y); for (; sau.length < 5 && y < 2099; y++) { const e = fromLunar(a[0], a[1], y); if (e >= T()) sau.push([e, toLunar(e)]); }
    return `<div class="doi"><div><h2>Dương sang âm</h2><section class="card pad"><label for="vlD" class="vl-l0">Ngày dương lịch</label><input id="vlD" type="date" min="${VL_A}" max="${VL_B}" value="${d}"><div class="vl-ra">${trang(l.d)}<span><b>${vlAm(l)} âm lịch</b><span class="s">${thu(d)}, năm ${CAN[canN(l.y)]} ${CHI[chiN(l.y)]}, ngày ${ngay(d).cc}</span></span></div><button class="btn full" data-vl="d:${d}">Xem ngày này</button></section></div>
<div><h2>Âm sang dương</h2><section class="card pad"><div class="vl-ba"><div><label for="vlAn" class="vl-l0">Ngày</label><select id="vlAn">${Array.from({ length: 30 }, (_, i) => `<option${i + 1 === a[0] ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></div><div><label for="vlAt" class="vl-l0">Tháng</label><select id="vlAt">${Array.from({ length: 12 }, (_, i) => i + 1).flatMap(m => [[m, m === a[1] && !a[3], m], ...(m === nh ? [[m + 'n', m === a[1] && a[3], m + ' nhuận']] : [])]).map(([v, s, t]) => `<option value="${v}"${s ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div><label for="vlAy" class="vl-l0">Năm</label><input id="vlAy" type="number" inputmode="numeric" min="1901" max="2098" value="${a[2]}"></div></div>
<div class="vl-ra">${k.d ? `<span><b>${thu(k.d)}, ${dmy(k.d)}</b><span class="s">Năm ${CAN[canN(a[2])]} ${CHI[chiN(a[2])]}, ${rel(k.d).toLowerCase()}</span></span>` : `<span><b>Không có ngày này</b><span class="s">Tháng ${a[1]}${a[3] ? ' nhuận' : ''} năm ${a[2]} chỉ có ${k.dai} ngày.</span></span>`}</div>${k.d ? `<button class="btn full" data-vl="d:${k.d}">Xem ngày này</button>` : ''}</section>
${sau.length ? `<h2>Ngày ${a[0]}/${a[1]} âm các năm tới</h2>${the(sau.map(([e, q]) => `<button class="row nutd" data-vl="d:${e}">${oNgay(e)}<span class="op"><span class="t">${thu(e)}, ${dmy(e)}</span><span class="s">Năm ${CAN[canN(q.y)]} ${CHI[chiN(q.y)]}${q.d !== a[0] ? ', tháng thiếu nên lấy ngày ' + q.d : ''}</span></span><span class="when">${rel(e)}</span></button>`).join(''))}<button class="btn full" data-vl="nam:${sau[0][0]}">Nhắc ngày này hằng năm</button><p class="hint">Hợp để ghi ngày giỗ hoặc sinh nhật âm lịch.</p>` : ''}</div></div>`;
  }
};
const vlKim = h => { const g = i => (i * 45 - 90) * PI / 180, o = [[h.hy, 'ok', 'Hỷ'], [h.tai, 'ok', 'Tài'], ...(h.hac === null ? [] : [[h.hac, 'no', 'Hạc']])]; return `<svg viewBox="-80 -80 160 160" role="img" aria-label="La bàn: Hỷ thần ${HUONG8[h.hy]}, Tài thần ${HUONG8[h.tai]}${h.hac === null ? '' : ', Hạc thần ' + HUONG8[h.hac]}"><circle r="50"/>${HUONG8.map((t, i) => { const q = o.filter(z => z[0] === i), x = Math.cos(g(i)), y = Math.sin(g(i)); return (q.length ? `<path class="${q[0][1]}" d="M0 0L${(50 * Math.cos(g(i - .5))).toFixed(1)} ${(50 * Math.sin(g(i - .5))).toFixed(1)}A50 50 0 0 1 ${(50 * Math.cos(g(i + .5))).toFixed(1)} ${(50 * Math.sin(g(i + .5))).toFixed(1)}Z"/><text class="${q[0][1]}" x="${(33 * x).toFixed(1)}" y="${(33 * y + (q.length > 1 ? -3 : 4)).toFixed(1)}">${q.map((z, j) => j ? `<tspan x="${(33 * x).toFixed(1)}" dy="14">${z[2]}</tspan>` : z[2]).join('')}</text>` : '') + `<text x="${(66 * x).toFixed(1)}" y="${(66 * y + 5).toFixed(1)}">${['B', 'ĐB', 'Đ', 'ĐN', 'N', 'TN', 'T', 'TB'][i]}</text>`; }).join('')}</svg>`; };
const vlCach = () => `<details><summary>Cách tính và nguồn</summary><p class="s">Âm lịch theo thuật toán Hồ Ngọc Đức, giờ Việt Nam. Hoàng đạo và các sao theo tháng âm lịch. Trực và Thiên xá theo tiết khí.</p><p class="s">Các sao lấy từ bảng có ít nhất hai nguồn khớp nhau, gồm bài chú giải cách xem ngày của Phan Kế Bính và lịch Việt hiện hành. Sao chỉ có một nguồn thì không đưa vào.</p><p class="s">Điểm cộng trừ và bốn mức đánh giá do app tự đặt để gộp các yếu tố, không có trong sách cổ. Có khi hai quy tắc trái nhau, ví dụ Thiên hỷ hợp cưới hỏi và Cô thần kiêng cưới hỏi luôn rơi cùng ngày.</p><p class="s">Kỳ nghỉ năm 2027 theo thông báo của Bộ Nội vụ và Bộ luật Lao động sửa đổi, áp dụng cho người nghỉ thứ bảy, chủ nhật. Năm chưa công bố lịch nghỉ thì app chỉ tô đúng ngày lễ, chưa tính nghỉ bù.</p></details>`;
U.vn = () => '<div class="vl-seg">' + seg('vlM', [['ngay', 'Ngày'], ['thang', 'Tháng'], ['chon', 'Chọn ngày'], ['doi', 'Đổi lịch']]) + '</div>' + VLM[S.vlM]() + TK;

function vlLyViec(v) {
  const r = xetNgay(S.vn, v, vlToi());
  hop(VIEC[v][0], `<div class="vl-hd">${vlTag(r.muc)}<span class="s">${thu(S.vn)}, ${dmy(S.vn)}</span></div>${r.chan.length ? `<p>Xếp vào nên tránh vì ${esc(r.chan.join(', '))}.</p>` : ''}${the(vlLy(r.ly))}<button class="btn main full" data-vl="tim:${v}">Tìm ngày khác để ${VIEC[v][1]}</button>`);
}
/* Bảng chọn ngày lễ được nhắc: bấm là lưu ngay */
function vlKe(r) {   // lần tới của một ngày lễ
  for (let i = 0, d = T(); i < 400; i++, d = cong(d, 1)) if (leNgay(d).includes(r)) return d; return '';
}
function vlDsLe() {
  const c = leNhac(), noi = LS.get('key') && NOI_L();
  hop('Nhắc ngày lễ hằng năm', `<p class="hint">${noi ? 'Báo ra điện thoại lúc 20:00 hôm trước và 7:00 đúng ngày, năm nào cũng lặp lại.' : 'Đang chỉ hiện trong app. Nối lịch nhắc trong Cài đặt để có báo ra điện thoại.'}</p>` + ['n', 'p', 'k'].map(g => { const L = LE.filter(r => r[3] === g).map(r => [r, vlKe(r)]).sort((a, b) => a[1] < b[1] ? -1 : 1), het = L.every(([r]) => c.includes(r[0])); return `<h2>${LE_NHOM[g]}<button class="link" data-vl="nhom:${g}">${het ? 'Tắt hết' : 'Bật hết'}</button></h2>` + the(L.map(([r, d]) => `<label class="row vl-nl"><span class="op"><span class="t">${r[1]}</span><span class="s">${d ? thu(d) + ', ' + dmy(d) + (r[4].startsWith('a:') ? ', ' + r[4].slice(2).replace('-', '/') + ' âm' : '') : ''}</span></span><input type="checkbox" data-le="${r[0]}"${c.includes(r[0]) ? ' checked' : ''}></label>`).join('')); }).join(''));
}
function vlDatLe(ds) { const x = LE.map(r => r[0]).filter(i => ds.includes(i)); D.hs = { ...D.hs, le: x.join(',') || 'tat' }; luu(); }
const VLA = {
  le(d) { if ($('dlg').open) $('dlg').close(); Object.assign(S, { tab: 'ich', ich: 'vn', st: '', vn: vlKep(d), vlM: 'ngay', vlG: -1 }); ve(); },
  nhacle(i) { const c = leNhac(), b = c.includes(i), ten = LE.find(r => r[0] === i)[1]; vlDatLe(b ? c.filter(x => x !== i) : [...c, i]); ve(1); bao(b ? 'Đã tắt nhắc ' + ten + '.' : 'Sẽ nhắc ' + ten + ' hằng năm.'); },
  dsle: vlDsLe, nhom(g) { const L = LE.filter(r => r[3] === g).map(r => r[0]), c = leNhac(), het = L.every(i => c.includes(i)); vlDatLe(het ? c.filter(i => !L.includes(i)) : [...c, ...L]); const t = $('dlg').scrollTop; vlDsLe(); $('dlg').scrollTop = t; ve(1); },
  m(x) { S.vlM = x; if (x === 'chon') S.vlDu = 8; ve(); },
  d(x) { S.vn = vlKep(x); S.vlG = -1; S.vlM = 'ngay'; ve(); }, o(x) { S.vn = vlKep(x); ve(1); },
  ngay(x) { S.vn = vlKep(cong(S.vn, +x)); S.vlG = -1; ve(1); }, thang(x) { S.vn = vlKep(addM(S.vn, +x)); ve(1); },
  gio(x) { S.vlG = +x; ve(1); }, ly: vlLyViec, tim(x) { S.vlV = x; S.vlM = 'chon'; S.vlDu = 8; $('dlg').close(); ve(); },
  v(x) { S.vlV = x; S.vlDu = 8; ve(1); }, du() { S.vlDu += 12; ve(1); },
  ng(x) { const c = new Set(vlChon().map(p => p.id)); c.has(x) ? c.delete(x) : c.add(x); S.vlN = [...c]; S.vlDu = 8; ve(1); },
  them(x) { form(x, { lap: 'Không', [x === 'sk' ? 'ngay' : 'han']: S.vn }, 1); }, nam(x) { form('sk', { ngay: x, lap: 'Hằng năm (âm)' }, 1); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-vl]'); if (!b) return; const [k, ...r] = b.dataset.vl.split(':'); VLA[k](r.join(':')); });
document.addEventListener('change', e => {
  const x = e.target, so = () => { const n = Math.round(+x.value); return n >= +x.min && n <= +x.max ? n : 0; };
  if (x.dataset.le) { const c = leNhac(); vlDatLe(x.checked ? [...c, x.dataset.le] : c.filter(i => i !== x.dataset.le)); return ve(1); }
  if (x.id === 'vlTh') S.vn = vlKep(iso(pt(S.vn)[0], +x.value, Math.min(pt(S.vn)[2], last(pt(S.vn)[0], +x.value))));
  else if (x.id === 'vlNa') { const p = pt(S.vn); S.vn = vlKep(iso(+x.value, p[1], Math.min(p[2], last(+x.value, p[1])))); }
  else if (x.id === 'vlH') { S.vlH = +x.value; S.vlDu = 8; } else if (x.id === 'vlCT') { S.vlCT = x.checked; S.vlDu = 8; }
  else if (x.id === 'vlD') { if (x.value >= VL_A && x.value <= VL_B) S.vlD = x.value; }
  else if (x.id === 'vlAn') S.vlL[0] = +x.value; else if (x.id === 'vlAt') { S.vlL[1] = parseInt(x.value, 10); S.vlL[3] = /n$/.test(x.value); }
  else if (x.id === 'vlAy') { const n = so(); if (n) S.vlL[2] = n; else bao('Năm từ 1901 tới 2098.'); } else return;
  ve(1);
});
/* Vuốt ngang trên tờ lịch để sang ngày khác */
let vlX = null; document.addEventListener('touchstart', e => { const t = e.touches[0]; vlX = e.target.closest('#vlTo') && e.touches.length === 1 ? [t.clientX, t.clientY] : null; }, { passive: true });
document.addEventListener('touchend', e => { if (!vlX) return; const t = e.changedTouches[0], a = t.clientX - vlX[0], b = t.clientY - vlX[1]; vlX = null; if (Math.abs(a) > 48 && Math.abs(a) > 2 * Math.abs(b)) VLA.ngay(a < 0 ? 1 : -1); }, { passive: true });
