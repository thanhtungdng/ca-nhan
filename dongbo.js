/* Lưu trên máy, đồng bộ với Google của người dùng, mã hóa Ngăn khóa */
const LS={get:k=>{try{return localStorage.getItem('tk_'+k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem('tk_'+k,v);return true}catch(e){return false}},del:k=>{try{localStorage.removeItem('tk_'+k)}catch(e){}},js:(k,d)=>{try{return JSON.parse(LS.get(k))??d}catch(e){return d}}};
const LO=['viec','sk','ng','kp','bc','gc','nk','tq','mc','mu','pts','cn'];
const rongD=()=>({...Object.fromEntries(LO.map(l=>[l,[]])),hs:{ten:'',sinh:'',gioi:'Nam'},khoa:null,tv:{},noi:'hcm',vt:null,lk:'nut'});
let D={...rongD(),...LS.js('d',{})};
/* B: bản đã biết của từng mục (id -> [loại, chữ, lúc sửa]). Q: chờ gửi. BAN: số bản đã nhận từ Google. */
let B=LS.js('b',{}),Q=LS.js('q',{}),BAN=+LS.get('ban')||0,sCuoi=0;
const muc=d=>{const o={};LO.forEach(l=>d[l].forEach(r=>o[r.id]=[l,JSON.stringify(r)]));if(d.hs.ten||d.hs.sinh)o.hs=['x',JSON.stringify(d.hs)];if(d.khoa)o.khoa=['x',JSON.stringify(d.khoa)];return o};
const luc=cu=>sCuoi=Math.max(Date.now(),sCuoi+1,(cu||0)+1);
const cat=()=>{const ok=[['d',D],['b',B],['q',Q],['ban',BAN]].map(([k,v])=>LS.set(k,JSON.stringify(v))).every(Boolean);if(!ok)bao('Máy hết chỗ lưu. Thay đổi vừa rồi có thể mất khi đóng app.')};
function luu(){const n=muc(D);
for(const i in n)if(!B[i]||B[i][1]!==n[i][1]){const s=luc(B[i]&&B[i][2]);B[i]=[...n[i],s];Q[i]={id:i,l:n[i][0],j:n[i][1],s}}
for(const i in B)if(!n[i]){Q[i]={id:i,l:B[i][0],j:B[i][1],s:luc(B[i][2]),x:1};delete B[i]}
cat();hen(1200)}
function dat1(id,l,o){if(l==='x'){if(id==='hs')D.hs=o||rongD().hs;if(id==='khoa')D.khoa=o;return}if(!D[l])return;const i=D[l].findIndex(r=>r.id===id);if(!o)i>=0&&D[l].splice(i,1);else if(i>=0)D[l][i]=o;else D[l].push(o)}
/* Hoàn tác: chỉ trả lại đúng những mục vừa bị đổi, không đụng tới thứ mới nhận từ máy khác */
const luiLai=()=>{const a=muc(D),f=()=>{for(const i of new Set([...Object.keys(a),...Object.keys(f.sau)]))if((a[i]||[])[1]!==(f.sau[i]||[])[1])dat1(i,(a[i]||f.sau[i])[0],a[i]?JSON.parse(a[i][1]):null);luu();ve(1)};return f};

const NOI_G=()=>({url:LS.get('url'),key:LS.get('key')}),NOI_L=()=>LS.get('key2')?{url:LS.get('url2'),key:LS.get('key2')}:null,EXEC=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;
let dangGui=false,lanNua=false,henT,thua=0;const TT={loi:LS.get('key')?'':'',luc:+LS.get('luc')||0};
async function goi(o,n=NOI_G(),cho=60000){const c=new AbortController(),t=setTimeout(()=>c.abort(),cho);try{const r=await fetch(n.url,{method:'POST',redirect:'follow',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:n.key,...o})});const s=await r.text();let j;try{j=JSON.parse(s)}catch(e){throw Error('Link không trả về dữ liệu. Kiểm tra lại phần Triển khai: quyền truy cập phải là Bất kỳ ai.')}if(!j.ok){const e=Error(j.loi||'Google báo lỗi.');e.sai=j.sai;throw e}return j}catch(e){if(e.name==='AbortError')throw Error('Google trả lời quá chậm.');if(e instanceof TypeError)throw Error(navigator.onLine===false?'Đang mất mạng.':'Không gọi được Google.');throw e}finally{clearTimeout(t)}}
const hen=ms=>{clearTimeout(henT);henT=setTimeout(dongBo,ms)};
async function dongBo(){if(!LS.get('key'))return false;if(dangGui){lanNua=true;return false}dangGui=true;lanNua=false;let doi=false,ok=false;const ma=LS.get('key');
try{for(let v=0;v<20;v++){const g=Object.values(Q).slice(0,200),r=await goi({a:'dongbo',tu:BAN,ds:g});if(LS.get('key')!==ma)return false;
if(r.truoc<BAN){BAN=0;for(const i in B)Q[i]??={id:i,l:B[i][0],j:B[i][1],s:B[i][2]};cat();continue}   // Sheet mới hoặc bị xóa bớt: gửi lại toàn bộ
g.forEach(k=>{if(Q[k.id]&&Q[k.id].s===k.s)delete Q[k.id]});
r.ds.forEach(k=>{if(Q[k.id]&&Q[k.id].s>k.s&&k.id!=='khoa')return;const cu=B[k.id];if(k.x?!cu:cu&&cu[1]===k.j){if(cu)cu[2]=k.s;return}let o=null;if(!k.x)try{o=JSON.parse(k.j)}catch(e){return}
if(k.x)delete B[k.id];else B[k.id]=[k.l,k.j,k.s];dat1(k.id,k.l,o);delete Q[k.id];doi=true});
BAN=r.ban;cat();if(!Object.keys(Q).length)break}
TT.loi='';TT.luc=Date.now();LS.set('luc',TT.luc);thua=0;ok=true}
catch(e){TT.loi=e.message;TT.sai=e.sai;if(!e.sai)hen(Math.min(15000*2**thua++,600000))}
finally{dangGui=false}
if(doi){boHoanTac();await moLaiNgan()}veLai(doi);if(ok){if(lanNua)hen(300);else guiLich()}return ok}

/* Danh sách nhắc gửi sang Google Calendar: 180 ngày tới, không bao giờ có Ngăn khóa */
function nhacDs(){const a=T(),b=cong(a,180),R={},them=(t,r,d,ten,g,p)=>{g=g||'07:00';if(d<a||d>b||new Date(d+'T'+g+':00+07:00')<=Date.now())return;const [h,m]=g.split(':').map(Number);R[t+':'+r.id+':'+d]={k:t+':'+r.id+':'+d,d,g,ten,p:p||[0,h*60+m+240]}};   // h*60+m+240: 20 giờ tối hôm trước
D.viec.forEach(r=>{let d=r.xong?'':r.han,n=0,i=0;while(d&&d<=b&&n<12&&i++<4000){if(d>=a)n++;them('viec',r,d,r.ten,r.gio,r.gio?[0]:0);d=r.lap&&r.lap!=='Không'?kyTiep(d,r.lap):''}});
D.sk.forEach(r=>{let d=r.ngay,n=0,i=0;while(d&&d<=b&&n<30&&i++<4000){if(d>=a)n++;const[h,m]=(r.gio||'0:0').split(':').map(Number);them('sk',r,d,r.ten,r.gio,r.gio?[30,h*60+m+240]:0);d=r.lap&&r.lap!=='Không'?kyTiep(d,r.lap):''}});
D.bc.forEach(r=>{const k=D.kp.find(k=>k.id===r.kp);if(r.han&&!r.xong)them('bc',r,r.han,r.ten+(k?' ('+k.ten+')':''))});
D.kp.forEach(r=>{if(r.den)them('kp',r,r.den,'Ngày đích: '+r.ten)});
D.ng.forEach(r=>snTrong(r,a,b).forEach(x=>them('ng',r,x.d,'Sinh nhật '+r.ten+(x.tuoi?' ('+x.tuoi+' tuổi)':''),'',[0,660,4320])));
D.mu.forEach(r=>{if(r.tra&&!r.xong)them('mu',r,r.tra,(r.kieu==='Cho mượn'?r.ai+' trả ':'Trả '+r.ai+': ')+r.ten)});
return Object.values(R).sort((x,y)=>x.d+x.g<y.d+y.g?-1:1).slice(0,300)}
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
async function ghiNgan(id,o){const i=id||rid(),iv=nn(12),r={id:i,iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:en(i)},KK,en(JSON.stringify(o))))};dat1(i,'nk',r);luu();await moLaiNgan()}
let khoaT;function dongNgan(){KK=null;NK=[];S.khoa=true;S.mo={};clearTimeout(khoaT)}
const chamNgan=()=>{clearTimeout(khoaT);if(KK)khoaT=setTimeout(()=>{const f=$('dlg');if(f.open&&sua&&sua.t==='nk')f.close();dongNgan();ve(1)},3*60000)};
