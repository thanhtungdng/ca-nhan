/* Đọc thông tin từ app Gia Đình và Chi Tiêu. Chỉ gọi lệnh đọc, không ghi gì sang hai app đó.
   Mã của từng app và bản rút gọn chỉ nằm trên máy này: không lên Google Sheet của Góc Riêng, không vào file sao lưu. */
const NGUON={
gd:{ten:'Gia Đình',cfg:'../gia-dinh/config.js',may:'gd_key',lay:'Sinh nhật, giỗ, sự kiện, việc có hạn, lịch tiêm, khám và giấy tờ sắp hết hạn.'},
ct:{ten:'Chi Tiêu',cfg:'../chi-tieu/config.js',may:'apiKey',lay:'Khoản cố định chưa trả và thẻ cần trả của sổ Gia đình. Không lấy sổ Cá nhân.'}};
const ngMa=k=>LS.get('ngMa_'+k),ngD=k=>ngMa(k)?LS.js('ngD_'+k,null):null,ngTT={gd:{},ct:{}},NGAYV=/^\d{4}-\d\d-\d\d$/;
/* Link lấy từ file cấu hình công khai của từng app, nên app đó đổi link thì ở đây tự theo */
async function ngUrl(k){let s='';try{const r=await fetch(new URL(NGUON[k].cfg,location.href),{cache:'no-cache'});if(r.ok)s=await r.text()}catch(e){}
const m=/^\s*apiUrl:\s*'([^']+)'/m.exec(s);if(!m||!EXEC.test(m[1]))throw Error(navigator.onLine===false?'Đang mất mạng.':'Chưa đọc được địa chỉ của app '+NGUON[k].ten+'.');return m[1]}
async function ngGoi(url,o){const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
try{const r=await fetch(url,{method:'POST',redirect:'follow',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)});if(!r.ok)throw Error('Google trả lỗi '+r.status+'.');let j;try{j=JSON.parse(await r.text())}catch(e){if(e.name==='AbortError')throw e;throw Error('Google trả về nội dung lạ.')}
if(!j||!j.ok){const e=Error(j&&/[à-ỹđ]/i.test(j.error||'')?j.error:'Google đang trục trặc.');e.sai=!!(j&&j.auth);throw e}return j.data||{}}
catch(e){if(e.name==='AbortError')throw Error('Google trả lời quá chậm.');if(e instanceof TypeError)throw Error(navigator.onLine===false?'Đang mất mạng.':'Không gọi được Google.');throw e}finally{clearTimeout(t)}}

/* Chỉ giữ các cột cần để tính ngày. Hồ sơ sức khỏe, ghi chú, ảnh, tài khoản trong câu trả lời bị bỏ ngay */
const GD_COT={tv:['ten','sinh'],sk:['ten','loai','lap','ngay','am','ai'],kh:['ten','loai','han','gio','trangthai','ai'],gp:['ten','goi','tg','gio'],ti:['hen','trangthai','ai'],dk:['gan','cach','hen','ai'],gt:['ten','loai','het','bao']};
const GD_CAN={tv:r=>r.sinh,sk:r=>r.ngay||r.am,kh:r=>r.han&&r.trangthai!=='Xong',gp:r=>r.gio,ti:r=>r.hen&&(r.trangthai==='Chưa tiêm'||r.trangthai==='Hoãn'),dk:r=>r.hen||r.gan,gt:r=>r.het};
const NGDOC={
async gd(url,key){const d=await ngGoi(url,{key,action:'all',items:[]}),o={};if(!Array.isArray(d.tv))throw Error('App Gia Đình trả về dữ liệu lạ.');
for(const t in GD_COT)o[t]=(Array.isArray(d[t])?d[t]:[]).filter(GD_CAN[t]).map(r=>{const x={id:String(r.id)};GD_COT[t].forEach(c=>{if(r[c]!==undefined&&r[c]!==null&&r[c]!=='')x[c]=String(r[c])});return x});return o},
/* init: khoản cố định; summary: thẻ. Đây là đúng hai lệnh app Chi Tiêu tự gọi mỗi lần mở */
async ct(url,key){const i=await ngGoi(url,{key,action:'init',args:{}}),s=await ngGoi(url,{key,action:'summary',args:{}});if(!Array.isArray(i.fixed)&&!i.year)throw Error('App Chi Tiêu trả về dữ liệu lạ.');
return{nam:+i.year,moi:i.opened&&i.opened.n?{n:+i.opened.n,nam:+i.opened.year,luc:Date.now()}:0,
cd:(i.fixed||[]).filter(x=>!x.old&&!x.paid&&(+x.year===+i.year||+x.year===+i.year-1&&+x.m===12)).map(x=>({ten:String(x.desc||''),y:+x.year,m:+x.m,tien:+x.amount||0,truoc:+x.last||0})),
the:(s.cards||[]).filter(c=>!c.error&&c.due&&c.due.left>0&&NGAYV.test(c.due.iso)).map(c=>({ten:String(c.label||c.code||''),tien:+c.due.left,han:c.due.iso}))}}};

const ngDang={};
/* Nhiều nơi gọi cùng lúc thì dùng chung một lượt. Mã đổi hoặc bị ngắt giữa chừng thì bỏ kết quả về muộn */
function ngTai(k){return ngDang[k]??=(async()=>{const ma=ngMa(k);try{if(!ma)return false;const d=await NGDOC[k](await ngUrl(k),ma);if(ngMa(k)!==ma)return false;ngGhi(k,d);return true}
catch(e){if(ngMa(k)===ma)ngTT[k]={loi:e.message,sai:e.sai};return false}finally{delete ngDang[k];veLai()}})()}
/* Sang năm mới Chi Tiêu không còn nói khoản tháng 12 đã trả hay chưa, nên giữ lại khoản chưa trả thấy ở lần đọc trước, tới hết tháng 1 hoặc khi người dùng bấm bỏ */
const ctTon=(c,d)=>!c||d.nam-c.nam>1||d.nam<c.nam?[]:(d.nam===c.nam?c.ton||[]:[...c.cd.filter(x=>x.m===12&&(x.y||c.nam)===c.nam)]).map(x=>({...x,y:d.nam-1})).filter(x=>!d.cd.some(z=>z.y===x.y&&z.m===12&&z.ten===x.ten));
function ngGhi(k,d){const cu=ngD(k);if(k==='ct')d.ton=ctTon(cu&&cu.d,d);if(k==='ct'&&!d.moi&&cu&&cu.d.moi&&cu.d.nam===d.nam)d.moi=cu.d.moi;if(!LS.set('ngD_'+k,JSON.stringify({luc:Date.now(),d})))throw Error('Máy hết chỗ lưu.');ngTT[k]={}}
/* Mở app, quay lại app: đọc lại nếu bản đang có đã quá 15 phút. Sai mã thì thôi tự gọi, chờ người dùng nhập lại */
const ngTuDong=()=>{if(document.visibilityState==='visible')for(const k in NGUON)if(ngMa(k)&&!ngTT[k].sai&&Date.now()-((ngD(k)||{}).luc||0)>9e5)ngTai(k)};

/* ---- Mốc của Gia Đình trong khoảng [a, b]. Cách tính ngày theo đúng app Gia Đình; lịch khám và việc sức khỏe chỉ ghi tên ngắn như lịch nhắc của app đó ---- */
const ngAm=s=>{const m=/^\s*(\d{1,2})\s*[\/.-]\s*(\d{1,2})\s*$/.exec(s||'');return m&&+m[1]>=1&&+m[1]<=30&&+m[2]>=1&&+m[2]<=12?[+m[1],+m[2]]:null};
const ngGio=s=>{const g=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(String(s||'').trim());return g&&+g[1]<24&&+g[2]<60?z2(+g[1])+':'+g[2]:''};
function ngAmThang(r,a,b){const N=[...new Set(String(r.am||'').split(/[,;\s]+/).filter(Boolean).map(Number))],R=[];if(!N.length||!N.every(x=>x>=1&&x<=30&&x%1===0))return R;
for(let s=dn(a)-toLunar(a).d+1;s<=dn(b);){const l=toLunar(fromDn(s)),dai=toLunar(fromDn(s+29)).d===1?29:30;
N.forEach(x=>{const ram=r.loai==='Rằm, mùng 1'&&(x===1||x===15);R.push({d:fromDn(s+Math.min(x,dai)-1),ten:ram?(x===1?'Mùng một':'Rằm')+' tháng '+l.m+(l.leap?' nhuận':'')+' âm lịch':r.ten,am:Math.min(x,dai)+'/'+l.m+(l.leap?' nhuận':'')+' âm lịch'})});s+=dai}return R}
function ngoaiGd(a,b){const X=ngD('gd');if(!X)return[];const D0=X.d,R=[],t=T(),ya=pt(a)[0],yb=pt(b)[0];
const add=(l,r,d,ten,s,gio,treo)=>{if(NGAYV.test(d)&&d>=a&&d<=b&&(d>=t||treo))R.push({d,t:'gd',r:{id:l+'_'+r.id,gio:gio||''},ten,s:['Gia Đình',...s].filter(Boolean).join(' · ')})};
const nam=(l,r,g,ten,s)=>{const q=pt(g);for(let y=Math.max(ya,q[0]);y<=yb;y++)add(l,r,iso(y,q[1],Math.min(q[2],last(y,q[1]))),ten,s(y-q[0]))};
const amNam=(l,r,m,ten,s)=>{for(let y=ya-1;y<=yb;y++)add(l,r,fromLunar(m[0],m[1],y),ten,[m[0]+'/'+m[1]+' âm lịch',...s])};
D0.tv.forEach(r=>{if(!NGAYV.test(r.sinh))return;const q=pt(r.sinh);for(let y=Math.max(ya,q[0]+1);y<=yb;y++)add('tv',r,iso(y,q[1],Math.min(q[2],last(y,q[1]))),'Sinh nhật '+r.ten,['Tròn '+(y-q[0])+' tuổi'])});
D0.sk.forEach(r=>{const kin=r.loai==='Lịch khám',ten=kin?'Lịch khám'+(r.ai?': '+r.ai:''):r.ten,s=kin?[]:[r.loai,r.ai];
if(r.lap==='Hằng tháng (âm lịch)')return ngAmThang(r,a,b).forEach(x=>add('sk',r,x.d,kin?ten:x.ten,x.ten===r.ten?[x.am]:[]));
if(r.lap==='Hằng năm (âm lịch)'){const m=ngAm(r.am);return m&&amNam('sk',r,m,ten,s)}
if(!NGAYV.test(r.ngay))return;if(r.lap==='Hằng năm')return nam('sk',r,r.ngay,ten,()=>s);
if(r.lap==='Hằng tháng'){const p=pt(r.ngay),q=pt(a);for(let i=Math.max(0,(q[0]-p[0])*12+q[1]-p[1]-1),d;(d=addM(r.ngay,i))<=b;i++)add('sk',r,d,ten,s);return}
add('sk',r,r.ngay,ten,s)});
D0.gp.forEach(r=>{const m=ngAm(r.gio);if(m)amNam('gp',r,m,'Giỗ '+(r.ten||r.goi||r.tg||'chưa rõ tên'),[])});
D0.kh.forEach(r=>{const g=ngGio(r.gio),kin=r.loai==='Sức khỏe';add('kh',r,r.han,kin?'Việc sức khỏe'+(r.ai?': '+r.ai:''):r.ten,[g,kin?'':r.ai],g,1)});
const co=new Set();D0.ti.forEach(r=>{const k=r.ai+r.hen;if(!co.has(k)){co.add(k);add('ti',r,r.hen,'Tiêm chủng: '+r.ai,[],'',1)}});   // một đợt nhiều mũi chỉ là một dòng
D0.dk.forEach(r=>{const h=r.hen&&(!r.gan||r.hen>r.gan)?r.hen:NGAYV.test(r.gan)&&+r.cach?addM(r.gan,+r.cach):'';if(h)add('dk',r,h,'Lịch khám: '+r.ai,['Khám định kỳ'],'',1)});
D0.gt.forEach(r=>add('gt',r,r.het,'Hết hạn: '+r.ten,[r.loai]));
return R.sort((x,y)=>x.d+(x.r.gio||'99')<y.d+(y.r.gio||'99')?-1:1)}

/* ---- Khoản cần trả của Chi Tiêu: thẻ có ngày hạn đứng trước, rồi khoản cố định từ đầu năm tới tháng này ---- */
function ngoaiCt(){const X=ngD('ct');if(!X)return[];const[y,m]=pt(T()),d=X.d;
return[...d.the.map(x=>({ten:x.ten,tien:x.tien,han:x.han,s:'Chi Tiêu · Thẻ'})).sort((p,q)=>p.han<q.han?-1:1),
...[...d.cd.map(x=>({...x,y:x.y||d.nam})),...(d.ton||[]).map(x=>({...x,ton:1}))].filter(x=>x.y===y&&x.m<=m||x.y===y-1&&x.m===12&&m===1).sort((p,q)=>p.y*12+p.m-q.y*12-q.m).map(x=>({ten:x.ten,tien:x.tien,han:'',bo:x.ton?x.ten:'',s:['Chi Tiêu','Tháng '+x.m+(x.y===y?'':'/'+x.y),x.ton?'cuối năm chưa thấy trả':'',x.tien?'':'Chưa nhập số'+(x.truoc?', tháng trước '+nf(x.truoc)+' đ':'')].filter(Boolean).join(' · ')}))]}
const ngoaiLoi=()=>Object.keys(NGUON).filter(k=>ngMa(k)&&ngTT[k].loi).map(k=>NGUON[k].ten+': '+ngTT[k].loi+(ngD(k)?' Đang hiện số lúc '+gioPhut(ngD(k).luc)+'.':''));

/* ---- Mục trong Cài đặt ---- */
const ngTom=k=>{const x=ngD(k);if(ngTT[k].loi)return ngTT[k].loi+(x?' Đang dùng số lúc '+gioPhut(x.luc)+'.':'');if(!x)return'Chưa đọc lần nào.';
if(k==='gd')return'Có '+ngoaiGd(T(),cong(T(),30)).length+' mốc trong 30 ngày tới. Đọc lúc '+gioPhut(x.luc)+'.';
const L=ngoaiCt(),n=L.filter(o=>o.han).length;return'Có '+n+' thẻ và '+(L.length-n)+' khoản cố định cần trả. Đọc lúc '+gioPhut(x.luc)+'.'+(x.d.moi&&Date.now()-x.d.moi.luc<12096e5?' Chi Tiêu vừa tạo sẵn '+x.d.moi.n+' khoản cố định và dự chi năm '+x.d.moi.nam+'.':'')};
const ngMuc=()=>Object.keys(NGUON).map(k=>`<div class="mh2">${dongCd(ngMa(k)?ngTT[k].sai?'ngNoi_'+k:'ngXem_'+k:'ngNoi_'+k,CDI[k],NGUON[k].ten,ngMa(k)?ngTom(k):'Bấm để nối, chỉ đọc','','nua')}${ngMa(k)&&!ngTT[k].sai?`<button class="ib" data-act="ngDoc_${k}" aria-label="Đọc lại ${NGUON[k].ten}">${ic('lap')}</button>`:''}</div>`).join('');
/* Mở bằng trình duyệt thường thì ba app chung chỗ lưu, nên lấy sẵn được mã đang dùng ở app kia. App trên màn hình chính iPhone có chỗ lưu riêng, phải nhập tay */
function ngNoi(k){let san='';try{san=localStorage.getItem(NGUON[k].may)||''}catch(e){}
hop('Nối '+NGUON[k].ten,`<form id="ngF" data-k="${k}"><p class="s">${NGUON[k].lay} Chỉ đọc, không sửa gì bên app ${NGUON[k].ten}.</p><label for="ngK">Mã bạn dùng để vào app ${NGUON[k].ten}</label><input id="ngK" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(san)}"><p class="er" id="er" role="alert"></p><button class="btn main full">Nối</button></form><p class="hint">Mã chỉ lưu trên máy này. Ai mở được app này trên máy bạn sẽ thấy các thông tin trên, nên đặt PIN ở Cài đặt.</p>`);$('ngK').focus()}
async function ngLuu(f){const k=f.dataset.k,go=$('ngK').value.trim(),ma=k==='ct'?go.toLowerCase():go,b=f.querySelector('button');if(!ma)return $('er').textContent='Chưa nhập mã.';if(b.disabled)return;b.disabled=true;b.textContent='Đang kiểm tra…';$('er').textContent='';
try{const d=await NGDOC[k](await ngUrl(k),ma);LS.del('ngD_'+k);if(!LS.set('ngMa_'+k,ma))throw Error('Máy hết chỗ lưu.');try{ngGhi(k,d)}catch(e){LS.del('ngMa_'+k);throw e}veLai();if(f.isConnected)HD.cd();bao('Đã nối '+NGUON[k].ten+'.')}
catch(e){if(f.isConnected){$('er').textContent=e.message;b.disabled=false;b.textContent='Nối'}else bao('Chưa nối được '+NGUON[k].ten+'. '+e.message)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ctbo]');if(!b)return;const x=ngD('ct');x.d.ton=(x.d.ton||[]).filter(o=>o.ten!==b.dataset.ctbo);LS.set('ngD_ct',JSON.stringify(x));ve(1);bao('Đã bỏ khỏi Cần trả. Bên Chi Tiêu không đổi.')});
const HDN={};for(const k in NGUON){HDN['ngNoi_'+k]=()=>ngNoi(k);
HDN['ngDoc_'+k]=()=>{bao('Đang đọc '+NGUON[k].ten+'…');ngTai(k).then(o=>{bao(o?'Đã đọc '+NGUON[k].ten+'.':ngTT[k].loi||'Chưa đọc được.');if(S.tab==='cd')veLai()})};
HDN['ngXem_'+k]=()=>hop(NGUON[k].ten,`<p>${esc(ngTom(k))}</p><p class="s">${NGUON[k].lay} Chỉ đọc, không sửa gì bên app ${NGUON[k].ten}.</p><button class="btn full" data-act="ngNoi_${k}">Nhập mã khác</button><button class="btn del full" data-act="ngNgat_${k}">Ngắt ${NGUON[k].ten}</button><p class="hint">Ngắt thì thông tin của app này không hiện ở đây nữa. App ${NGUON[k].ten} không bị ảnh hưởng.</p>`);
HDN['ngNgat_'+k]=()=>{LS.del('ngMa_'+k);LS.del('ngD_'+k);ngTT[k]={};ve(1);HD.cd();bao('Đã ngắt '+NGUON[k].ten+'.')}}
document.addEventListener('submit',e=>{if(e.target.id==='ngF')ngLuu(e.target)});
document.addEventListener('visibilitychange',ngTuDong);addEventListener('load',ngTuDong);
