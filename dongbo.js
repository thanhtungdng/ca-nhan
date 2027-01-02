/* Lưu trên máy, đồng bộ với Google của người dùng, mã hóa Ngăn khóa */
const LS={get:k=>{try{return localStorage.getItem('tk_'+k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem('tk_'+k,v);return true}catch(e){return false}},del:k=>{try{localStorage.removeItem('tk_'+k)}catch(e){}},js:(k,d)=>{try{return JSON.parse(LS.get(k))??d}catch(e){return d}}};
const LO=['viec','sk','ng','kp','bc','gc','nk','tq','mc','mu','pts','cn','nsx','cau','dem','gio','que','nha'];
const rongD=()=>({...Object.fromEntries(LO.map(l=>[l,[]])),hs:{ten:'',sinh:'',gioi:'Nam'},khoa:null,tv:{},noi:'hcm',vt:null});
let D={...rongD(),...LS.js('d',{})};
/* B: bản đã biết của từng mục (id -> [loại, chữ, lúc sửa]). Q: chờ gửi. BAN: số bản đã nhận từ Google. */
let B=LS.js('b',{}),Q=LS.js('q',{}),BAN=+LS.get('ban')||0,sCuoi=0;
/* Bản app cũ nhận mục nsx, cau từ máy khác thì chỉ giữ ở B: đưa lại vào D, nếu không lần lưu sau sẽ hiểu nhầm là đã xóa */
for(const i in B)if(['nsx','cau','dem','gio','que','nha'].includes(B[i][0])&&!D[B[i][0]].some(r=>r.id===i))try{D[B[i][0]].push(JSON.parse(B[i][1]))}catch(e){}
const muc=d=>{const o={};LO.forEach(l=>d[l].forEach(r=>o[r.id]=[l,JSON.stringify(r)]));if(d.hs.ten||d.hs.sinh||d.hs.le||d.hs.tom||d.hs.dc)o.hs=['x',JSON.stringify(d.hs)];if(d.khoa)o.khoa=['x',JSON.stringify(d.khoa)];return o};
/* Hai tab cùng máy: VER đổi mỗi lần ghi. Thấy tab kia đã ghi thì đọc lại từ máy rồi đặt các thay đổi của tab này lên trên. */
let VER=LS.get('ver');
function napMoi(){const v=LS.get('ver');if(v===VER)return false;const n=muc(D),doi=[];for(const i in n)if(!B[i]||B[i][1]!==n[i][1])doi.push([i,...n[i]]);for(const i in B)if(!n[i])doi.push([i,B[i][0],null]);
const{tv,noi,vt}=D;D={...rongD(),...LS.js('d',{}),tv,noi,vt};B=LS.js('b',{});Q=LS.js('q',{});BAN=+LS.get('ban')||0;VER=v;doi.forEach(([i,l,j])=>dat1(i,l,j&&JSON.parse(j)));return true}
const luc=cu=>sCuoi=Math.max(Date.now(),sCuoi+1,(cu||0)+1);
const cat=()=>{const ok=[['d',D],['b',B],['q',Q],['ban',BAN]].map(([k,v])=>LS.set(k,JSON.stringify(v))).every(Boolean);LS.set('ver',rid());VER=LS.get('ver');if(!ok)bao('Máy hết chỗ lưu. Thay đổi vừa rồi có thể mất khi đóng app.')};
function luu(){napMoi();const n=muc(D);
for(const i in n)if(!B[i]||B[i][1]!==n[i][1]){const s=luc(B[i]&&B[i][2]);const g=n[i][0]==='tq'?Q[i]&&!Q[i].x?Q[i].goc:B[i]&&B[i][1]:0;B[i]=[...n[i],s];Q[i]={id:i,l:n[i][0],j:n[i][1],s,...(g?{goc:g}:{})}}
for(const i in B)if(!n[i]&&(B[i][0]==='x'||D[B[i][0]])){Q[i]={id:i,l:B[i][0],j:B[i][1],s:luc(B[i][2]),x:1};delete B[i]}
cat();hen(1200)}
function dat1(id,l,o){if(l==='x'){if(id==='hs')D.hs=o||rongD().hs;if(id==='khoa')D.khoa=o;return}if(!D[l])return;const i=D[l].findIndex(r=>r.id===id);if(!o)i>=0&&D[l].splice(i,1);else if(i>=0)D[l][i]=o;else D[l].push(o)}
/* Hoàn tác: chỉ trả lại đúng những mục vừa bị đổi, không đụng tới thứ mới nhận từ máy khác */
const luiLai=()=>{const a=muc(D),f=()=>{for(const i of new Set([...Object.keys(a),...Object.keys(f.sau)]))if((a[i]||[])[1]!==(f.sau[i]||[])[1])dat1(i,(a[i]||f.sau[i])[0],a[i]?JSON.parse(a[i][1]):null);luu();ve(1)};return f};

const NOI_G=()=>({url:LS.get('url'),key:LS.get('key')}),NOI_L=()=>LS.get('key2')?{url:LS.get('url2'),key:LS.get('key2')}:null,EXEC=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;
let dangGui=false,lanNua=false,henT,thua=0;const TT={loi:LS.get('key')?'':'',luc:+LS.get('luc')||0};
async function goi(o,n=NOI_G(),cho=60000){const c=new AbortController(),t=setTimeout(()=>c.abort(),cho);try{const r=await fetch(n.url,{method:'POST',redirect:'follow',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:n.key,...o})});const s=await r.text();let j;try{j=JSON.parse(s)}catch(e){throw Error('Link không trả về dữ liệu. Kiểm tra lại phần Triển khai: quyền truy cập phải là Bất kỳ ai.')}if(!j.ok){const e=Error(j.loi||'Google báo lỗi.');e.sai=j.sai;throw e}return j}catch(e){if(e.name==='AbortError')throw Error('Google trả lời quá chậm.');if(e instanceof TypeError)throw Error(navigator.onLine===false?'Đang mất mạng.':'Không gọi được Google.');throw e}finally{clearTimeout(t)}}
const DAI=45000,guiDuoc=()=>Object.values(Q).filter(k=>k.j.length<=DAI),quaDai=()=>Object.values(Q).filter(k=>k.j.length>DAI).length;   // phần Google từ chối cả lượt nếu có một mục quá dài
/* Thói quen sửa ở hai máy: gộp phần tích thêm và bỏ tích của máy này vào bản trên Google */
function gopTq(k){const q=Q[k.id],g=JSON.parse(q.goc),m=JSON.parse(q.j),r=JSON.parse(k.j),x=new Set(r.ng);m.ng.forEach(d=>g.ng.includes(d)||x.add(d));g.ng.forEach(d=>m.ng.includes(d)||x.delete(d));const o={...r,...Object.fromEntries(['ten','gio','ngl'].filter(f=>m[f]!==g[f]).map(f=>[f,m[f]])),ng:[...x].sort()},j=JSON.stringify(o);
dat1(k.id,'tq',o);if(j===k.j){B[k.id]=[k.l,k.j,k.s];delete Q[k.id]}else{const s=luc(Math.max(k.s,q.s));B[k.id]=['tq',j,s];Q[k.id]={id:k.id,l:'tq',j,s,goc:k.j}}}
const hen=ms=>{clearTimeout(henT);henT=setTimeout(dongBo,ms)};
async function dongBo(){if(!LS.get('key'))return false;if(document.readyState==='loading'){hen(50);return false}   // chờ các file sau tải xong, vì phần nhận bản sao Notion nằm ở notion.js
if(dangGui){lanNua=true;return false}dangGui=true;lanNua=false;let doi=false,ok=false;const ma=LS.get('key');
try{for(let v=0;v<20;v++){napMoi();const xem=!v&&Object.values(Q).some(k=>k.goc),g=xem?[]:guiDuoc().slice(0,200),r=await goi({a:'dongbo',tu:BAN,ds:g.map(({goc,...k})=>k)});if(LS.get('key')!==ma)return false;if(napMoi())doi=true;   // có thói quen chờ gửi: xem bản trên Google trước rồi mới gửi
if(r.truoc<BAN){BAN=0;for(const i in B)Q[i]??={id:i,l:B[i][0],j:B[i][1],s:B[i][2]};ntGuiLai();cat();continue}   // Sheet mới hoặc bị xóa bớt: gửi lại toàn bộ
g.forEach(k=>{if(Q[k.id]&&Q[k.id].s===k.s)delete Q[k.id]});
r.ds.forEach(k=>{if(k.l==='nt')return ntNhan(k);if(k.l==='tq'&&!k.x&&Q[k.id]&&Q[k.id].goc&&!Q[k.id].x){if(k.j!==Q[k.id].j){gopTq(k);doi=true}return}if(Q[k.id]&&Q[k.id].s>k.s&&k.id!=='khoa')return;const cu=B[k.id];if(k.x?!cu:cu&&cu[1]===k.j){if(cu)cu[2]=k.s;return}let o=null;if(!k.x)try{o=JSON.parse(k.j)}catch(e){return}
if(k.x)delete B[k.id];else B[k.id]=[k.l,k.j,k.s];dat1(k.id,k.l,o);delete Q[k.id];doi=true});
BAN=r.ban;cat();if(!guiDuoc().length)break}
TT.loi='';TT.luc=Date.now();LS.set('luc',TT.luc);thua=0;ok=true}
catch(e){TT.loi=e.message;TT.sai=e.sai;if(!e.sai)hen(Math.min(15000*2**thua++,600000))}
finally{dangGui=false}
if(doi){boHoanTac();await moLaiNgan()}veLai(doi);if(ok){if(lanNua)hen(300);else{guiLich();donRac();ntGui()}}return ok}

/* Danh sách nhắc gửi sang Google Calendar: 180 ngày tới, không bao giờ có Ngăn khóa */
/* GOM: việc hôm đó và việc quá hạn vào một lời nhắc 7:00, ghi trước 7 ngày. Việc đã gom thì bỏ lần báo riêng lúc 7:00 */
function nhacDs(){const a=T(),b=cong(a,180),b30=cong(a,30),gom=D.hs.tom!=='tat',b7=cong(a,7),R={},DEU=new Set(),them=(t,r,d,ten,g,p)=>{g=g||'07:00';if(d<a||d>b||new Date(d+'T'+g+':00+07:00')<=Date.now())return;const [h,m]=g.split(':').map(Number);p=['ll','tq','kl','tom'].includes(t)?p:phutNhac(r,g,p);if(gom&&!p&&!r.nhac&&g==='07:00'&&!r.gio&&d<b7&&['viec','bc','mu','kp'].includes(t))p=[660];if(['tq','kl'].includes(t)||r.lap==='Hằng ngày')DEU.add(t+':'+r.id+':'+d);R[t+':'+r.id+':'+d]={k:t+':'+r.id+':'+d,d,g,ten,p:p||[0,h*60+m+240]}};   // h*60+m+240: 20 giờ tối hôm trước
D.viec.forEach(r=>{if(r.han&&!r.xong)kyViec(r,a,r.lap==='Hằng ngày'?b30:b,60).forEach(d=>them('viec',r,d,r.ten,r.gio,r.gio?[0]:0))});
D.sk.forEach(r=>{const[h,m]=(r.gio||'0:0').split(':').map(Number);cacKy(r.ngay,r.lap,a,r.lap==='Hằng ngày'?b30:b,60).forEach(d=>them('sk',r,d,r.ten,r.gio,r.gio?[30,h*60+m+240]:0))});
bcCon().forEach(r=>{const k=D.kp.find(k=>k.id===r.kp);if(r.han)them('bc',r,r.han,r.ten+(k?' ('+k.ten+')':''),r.gio)});
D.kp.forEach(r=>{if(r.xong)return;if(r.den)them('kp',r,r.den,'Ngày đích: '+r.ten,r.gio);
const c=kpHetBuoc(r)?[]:nglCo('kp',r.ngl);for(let d=a;c.length&&d<=b30&&(!r.den||d<r.den||d===r.den&&!nhacCo('kp',r.nhac,r.gio).includes('0'));d=cong(d,1))if(c.includes(mod(dn(d)+4,7)))them('kl',r,d,r.ten,r.gio,[0])});
D.tq.forEach(r=>{const c=nglCo('tq',r.ngl);if(r.gio)for(let d=a;d<=b30;d=cong(d,1))if(c.includes(mod(dn(d)+4,7))&&!r.ng.includes(d))them('tq',r,d,r.ten,r.gio,[0])});
D.ng.forEach(r=>snTrong(r,a,b).forEach(x=>them('ng',r,x.d,'Sinh nhật '+r.ten+(x.tuoi?' ('+x.tuoi+' tuổi)':''),'',[0,660,4320])));
D.mu.forEach(r=>{if(r.tra&&!r.xong)them('mu',r,r.tra,(r.kieu==='Cho mượn'?r.ai+' trả ':'Trả '+r.ai+': ')+r.ten)});
D.ng.forEach(r=>{const d=hanLL(r);if(d)them('ll',r,d,'Hỏi thăm '+r.ten,'',[0])});
mocLe(a,b).forEach(o=>them('le',o,o.d,o.ten+(o.s.startsWith('Nghỉ tới')?' ('+o.s.toLowerCase()+')':'')));
if(gom){const V=[...D.viec,...bcCon(),...D.kp,...D.mu.map(r=>({...r,han:r.tra}))].map(r=>({r,h:r.han||r.den})).filter(o=>o.h&&!o.r.xong&&!(o.r.lap==='Hằng ngày'&&o.r.gio)),ke=(L,n,c)=>L.slice(0,n).map(o=>o.r.ten.length>c?o.r.ten.slice(0,c-1).trim()+'…':o.r.ten).join(', ')+(L.length>n?' và '+(L.length-n)+' mục khác':'');   // phần Google cắt ở 200 ký tự nên tên dài thì kể ít mục hơn, không để mất số việc quá hạn
for(let d=a;d<b7;d=cong(d,1)){const H=V.filter(o=>o.h===d||d>o.h&&KY[o.r.lap]&&kyViec(o.r,d,d).length),Q0=V.filter(o=>o.h<d&&!H.includes(o));if(H.length||Q0.length)them('tom',{id:'gom'},d,[[3,40],[2,40],[2,30],[1,40]].map(([n,c])=>[H.length?'Hôm nay '+H.length+' việc: '+ke(H,n,c):'',Q0.length?'Quá hạn '+Q0.length+': '+ke(Q0,n,c):''].filter(Boolean).join('. ')).find(s=>s.length<=200),'07:00',[0])}}
/* Nhắc lặp dày (thói quen, kế hoạch, việc và sự kiện hằng ngày) chỉ ghi trước 30 ngày và có phần riêng, để không đẩy mất sinh nhật hay hạn ở xa. Phần Google nhận tối đa 400 */
const L=Object.values(R).sort((x,y)=>x.d+x.g<y.d+y.g?-1:1),deu=n=>DEU.has(n.k),X=L.filter(n=>!deu(n)).slice(0,300);return[...X,...L.filter(deu).slice(0,Math.min(180,400-X.length))]}
/* Mốc nhắc riêng của mục: '' là theo mặc định, 'tat' là không báo, còn lại là danh sách mã trong NHAC */
const phutNhac=(r,g,md)=>{if(!r.nhac)return md;const[h,m]=(g||'07:00').split(':').map(Number),P={0:0,'30p':30,toi:h*60+m+240,3:4320,7:10080};return r.nhac==='tat'?[]:r.nhac.split(',').map(k=>P[k]).filter(x=>x!==undefined)};
let dangLich=false;
async function guiLich(){if(dangLich||!LS.get('key')||!NOI_L())return;const ds=nhacDs(),s=JSON.stringify(ds);if(s===LS.get('lich'))return;dangLich=true;
try{const r=await goi({a:'lich',ds},NOI_L(),280000);if(!r.con)LS.set('lich',s);else setTimeout(guiLich,20000);LS.set('soNhac',ds.length);TT.lich=''}catch(e){TT.lich=e.message;TT.lichSai=e.sai}finally{dangLich=false}veLai()}

/* ---- Ngăn khóa: khóa ngẫu nhiên mã hóa nội dung, mật khẩu chỉ dùng để mở khóa đó. Bản rõ chỉ nằm trong bộ nhớ khi đang mở ---- */
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),raB=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),en=s=>new TextEncoder().encode(s),nn=n=>crypto.getRandomValues(new Uint8Array(n));
let KK=null,NK=[];const VONG=600000;
const tuMk=async(mk,k)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:raB(k.muoi),iterations:k.vong},await crypto.subtle.importKey('raw',en(mk.normalize('NFC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const boc=async(tho,mk,id)=>{const k={id,muoi:b64(nn(16)),vong:VONG,iv:b64(nn(12))};k.ct=b64(await crypto.subtle.encrypt({name:'AES-GCM',iv:raB(k.iv),additionalData:en('khoa'+id)},await tuMk(mk,k),tho));return k};
const moBoc=async(mk,k)=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:raB(k.iv),additionalData:en('khoa'+k.id)},await tuMk(mk,k),raB(k.ct)));
const nhapKhoa=tho=>crypto.subtle.importKey('raw',tho,'AES-GCM',false,['encrypt','decrypt']);
async function taoNgan(mk){const tho=nn(32),k=await boc(tho,mk,rid());D.khoa=k;luu();if(LS.get('key')&&!await dongBo2()){D.khoa=null;delete B.khoa;delete Q.khoa;cat();throw Error('Chưa gửi được lên Google nên chưa tạo ngăn. '+TT.loi)}if(!D.khoa||D.khoa.id!==k.id)throw Error('Ngăn đã được tạo ở máy khác. Hãy nhập mật khẩu của ngăn đó.');KK=await nhapKhoa(tho);tho.fill(0);S.khoa=false;NK=[];chamNgan()}
const dongBo2=async()=>{for(let i=0;dangGui&&i<100;i++)await new Promise(r=>setTimeout(r,300));return dongBo()};
async function moNgan(mk){const tho=await moBoc(mk,D.khoa);KK=await nhapKhoa(tho);tho.fill(0);S.khoa=false;await moLaiNgan();chamNgan()}
async function doiMk(cu,moi){const tho=await moBoc(cu,D.khoa),k=await boc(tho,moi,D.khoa.id);tho.fill(0);D.khoa=k;luu()}
async function moLaiNgan(){if(!KK)return;if(!D.khoa)return dongNgan();const L=await Promise.all(D.nk.map(async r=>{try{return{id:r.id,...JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raB(r.iv),additionalData:en(r.id)},KK,raB(r.ct))))}}catch(e){return{id:r.id,ten:'Không mở được mục này',nd:'',hu:1}}}));if(KK)NK=L}
async function ghiNgan(id,o){const i=id||rid(),iv=nn(12),K0=KK,r={id:i,iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:en(i)},KK,en(JSON.stringify(o))))};if(JSON.stringify(r).length>DAI)throw Error('Nội dung quá dài, không lưu lên Google được. Hãy chia thành hai mục.');if(KK!==K0)throw Error('Ngăn vừa khóa lại, chưa lưu được.');dat1(i,'nk',r);luu();await moLaiNgan()}
let khoaT;function dongNgan(){KK=null;NK=[];S.khoa=true;S.mo={};clearTimeout(khoaT)}
const chamNgan=()=>{clearTimeout(khoaT);if(KK)khoaT=setTimeout(()=>{const f=$('dlg');if(f.open&&sua&&sua.t==='nk')f.close();dongNgan();ve(1)},3*60000)};

/* Ngăn tạo riêng ở máy chưa nối, hoặc nằm trong file sao lưu của ngăn khác: cất nguyên bản mã hóa, chờ người dùng nhập mật khẩu cũ để chuyển sang ngăn đang dùng */
const nganCu=()=>LS.js('nganCu',[]);
const catNganCu=(khoa,nk)=>nk.length?LS.set('nganCu',JSON.stringify([...nganCu().filter(x=>x.khoa.id!==khoa.id),{khoa,nk}])):true;
async function chuyenNganCu(mk){if(!KK)throw Error('Mở ngăn đang dùng trước đã.');const[x,...con]=nganCu(),tho=await moBoc(mk,x.khoa),K=await nhapKhoa(tho);tho.fill(0);const L=[];
for(const r of x.nk)L.push(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raB(r.iv),additionalData:en(r.id)},K,raB(r.ct)))));
for(const o of L)await ghiNgan('',o);LS.set('nganCu',JSON.stringify(con));return L.length}

/* ---- Thùng rác: mục đã xóa còn trong Sheet 30 ngày rồi tự xóa hẳn nội dung ---- */
const layRac=async()=>(await goi({a:'dongbo',tu:0,ds:[]})).ds.filter(k=>k.x&&k.j!=='{}');
async function xoaHan(L){for(let i=0;i<L.length;i+=200)await goi({a:'dongbo',tu:1e15,ds:L.slice(i,i+200).map(k=>({id:k.id,l:k.l,j:'{}',s:k.s+1,x:1}))})}   // chỉ hơn 1 mili giây: nếu máy khác vừa lấy lại mục này thì bản lấy lại vẫn thắng
let dangDon=false;async function donRac(){if(dangDon||Date.now()-(+LS.get('don')||0)<864e5)return;dangDon=true;try{const L=(await layRac()).filter(k=>Date.now()-k.s>30*864e5);if(L.length)await xoaHan(L);LS.set('don',Date.now())}catch(e){}finally{dangDon=false}}
function layLai(L){L.forEach(k=>{sCuoi=Math.max(sCuoi,k.s);dat1(k.id,k.l,JSON.parse(k.j))});luu()}

/* ---- PIN mở app: chỉ chặn người cầm máy, dữ liệu trên máy không được mã hóa bằng PIN ---- */
const pinBam=async(p,m)=>b64(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:raB(m),iterations:200000},await crypto.subtle.importKey('raw',en(p),'PBKDF2',false,['deriveBits']),256));
const datPin=async p=>{const m=b64(nn(16));if(!LS.set('pin',JSON.stringify({m,h:await pinBam(p,m)})))throw Error('Máy không lưu được PIN.')};
async function thuPin(p){const s=LS.js('pinSai',{n:0,den:0}),k=LS.js('pin');if(!k)return;if(s.den>Date.now())throw Error('Sai nhiều lần. Thử lại sau '+Math.ceil((s.den-Date.now())/1000)+' giây.');
if(await pinBam(p,k.m)===k.h)return LS.del('pinSai');s.n++;if(s.n>=5)s.den=Date.now()+Math.min(30000*2**(s.n-5),900000);LS.set('pinSai',JSON.stringify(s));throw Error(s.den>Date.now()?'PIN sai. Chờ '+Math.round((s.den-Date.now())/1000)+' giây rồi thử lại.':'PIN chưa đúng.')}
