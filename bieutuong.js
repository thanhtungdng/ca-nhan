/* Biểu tượng hai lớp: phần nền nhạt (class n) và nét vẽ, cùng một sắc. Sắc lấy từ lớp h-… trong app.css */
const vong=(x,y,r,c='')=>`<circle ${c} cx="${x}" cy="${y}" r="${r}"/>`,net=(d,c='')=>`<path ${c} d="${d}"/>`,NEN='class="n"';
const hinh=(nen,d)=>nen+d;
const ICH={
tt:['Thời tiết','lam',hinh(net('M7 19a4 4 0 0 1 .3-8 5.500 5.500 0 0 1 10.500 1.500A3.300 3.300 0 0 1 17.500 19z',NEN),net('M7 19a4 4 0 0 1 .3-8 5.500 5.500 0 0 1 10.500 1.500A3.300 3.300 0 0 1 17.500 19z')+net('M14.500 4.500V3M19 6.500l1-1M20.500 11H22'))],
hg:['Hẹn giờ','cam',hinh(vong(12,13.5,7.5,NEN),vong(12,13.5,7.5)+net('M12 9.500v4l2.500 1.500M9.500 3h5M12 3v3')),'Tập trung và nghỉ'],
bmi:['Chỉ số BMI','ngoc',hinh('<rect class="n" x="4" y="4" width="16" height="16" rx="4.500"/>','<rect x="4" y="4" width="16" height="16" rx="4.500"/>'+net('M7.500 11.500a5 5 0 0 1 9 0zM12 11.500l1.500-2.500')),'Cân nặng, chiều cao'],
tien:['Tiền tệ','luc',hinh(vong(9,9.5,5.5,NEN),vong(9,9.5,5.5)+net('M16.200 9.700a5.500 5.500 0 1 1-6.800 7.200M9 7v5M7.500 8.300h2.300M15 13.500v3.500')),'Đổi theo tỷ giá'],
dv:['Đơn vị','cham',hinh(net('M3.500 15.500l12-12 5 5-12 12z',NEN),net('M3.500 15.500l12-12 5 5-12 12zM7 12l2 2M10 9l2.500 2.500M13 6l2 2')),'Dài, nặng, diện tích'],
vay:['Lãi vay','do',hinh(net('M5 10.500L12 4.500l7 6V20H5z',NEN),net('M3 12l9-8 9 8M5 10.500V20h14v-9.500M14.500 11.500l-5 5')+vong(10,12,.6)+vong(14,16,.6)),'Trả góp từng tháng'],
gui:['Lãi tiết kiệm','luc',hinh(net('M4 10v7c0 1.700 2.700 3 6 3s6-1.300 6-3v-7z',NEN),'<ellipse cx="10" cy="10" rx="6" ry="2.700"/>'+net('M4 10v7c0 1.700 2.700 3 6 3s6-1.300 6-3v-7M4 13.500c0 1.700 2.700 3 6 3s6-1.300 6-3M19.500 10V3.500M17 6l2.500-2.500L22 6')),'Gửi ngân hàng'],
vn:['Lịch vạn niên','do',hinh('<rect class="n" x="3.500" y="5" width="17" height="15.500" rx="3.500"/>','<rect x="3.500" y="5" width="17" height="15.500" rx="3.500"/>'+net('M3.500 9.500h17M8 3v4M16 3v4M14.500 16.500a3 3 0 1 1-2.500-4.300 2.500 2.500 0 0 0 2.500 4.300z')),'Ngày tốt xấu'],
ts:['Thần số học','tim',hinh(vong(12,12,8.5,NEN),vong(12,12,8.5)+vong(12,10,2.4)+net('M14.400 10c0 3-1 5-3 6.500')),'Con số chủ đạo'],
ph:['Phong thủy','ngoc',hinh(net('M8.500 3.500h7l5 5v7l-5 5h-7l-5-5v-7z',NEN),net('M8.500 3.500h7l5 5v7l-5 5h-7l-5-5v-7zM12 7l2 5-2 5-2-5z')),'Hướng và mệnh'],
ns:['Phân tích ngày sinh','tim',hinh(net('M12 3.500a8.500 8.500 0 0 1 0 17 4.250 4.250 0 0 1 0-8.500 4.250 4.250 0 0 0 0-8.500z',NEN),vong(12,12,8.5)+net('M12 3.500a4.250 4.250 0 0 1 0 8.500 4.250 4.250 0 0 0 0 8.500')+vong(12,7.8,.7)+vong(12,16.2,.7)),'Tứ trụ, ngũ hành, cung hoàng đạo'],
tq:['Thói quen','luc',hinh(net('M12 21V11M12 14C7 14 5 11 5 7c4 0 7 2 7 7z',NEN),net('M12 21v-9M12 14.500C7.500 14.500 5 12 5 7.500c4.500 0 7 2.500 7 7zM12 11.500c0-4 2.500-6.500 7-6.500 0 4.500-2.500 6.500-7 6.500M8 21h8'))],
gc:['Ghi chú','vang',hinh(net('M5 4h14v11l-5 5H5z',NEN),net('M6.500 4h11A1.500 1.500 0 0 1 19 5.500V15l-5 5H6.500A1.500 1.500 0 0 1 5 18.500v-13A1.500 1.500 0 0 1 6.500 4zM19 15h-3.500a1.500 1.500 0 0 0-1.500 1.500V20M8.500 8.500h7M8.500 12h4'))],
ng:['Người quen','hong',hinh(vong(9,8.5,3.5,NEN)+net('M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6z',NEN),vong(9,8.5,3.5)+net('M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6zM15.500 5.200a3.500 3.500 0 0 1 0 6.600M18 14.500c2.300.8 3.500 2.600 3.500 5.500'))],
mc:['Mẫu chép','cham',hinh('<rect class="n" x="8" y="8" width="12" height="13" rx="3"/>','<rect x="8" y="8" width="12" height="13" rx="3"/>'+net('M16 8V6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h1M11.500 12.500h5M11.500 16h3'))],
mu:['Mượn đồ','cam',hinh(net('M4 9l8-4 8 4v8l-8 4-8-4z',NEN),net('M4 8.500L12 4.500l8 4v8L12 20.500l-8-4zM4 8.500l8 4 8-4M12 12.500v8M8 6.500l8 4'))],
nk:['Ngăn khóa','lam',hinh('<rect class="n" x="4.500" y="10.500" width="15" height="10" rx="3"/>','<rect x="4.500" y="10.500" width="15" height="10" rx="3"/>'+net('M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2.500'))]};

/* Chủ đề kế hoạch: tên, sắc, hình, từ gợi ý. Chưa chọn thì đoán theo tên kế hoạch, gõ có dấu hay không đều nhận */
const CD={
sk:['Sức khỏe','hong',hinh(net('M12 20C5 15.500 3 12 3 8.700A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 1.700C21 12 19 15.500 12 20z',NEN),net('M12 20C5 15.500 3 12 3 8.700A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 1.700C21 12 19 15.500 12 20zM6.500 12H9l1.500-2.500 2.500 4.500 1.500-2h3')),'suc khoe|giam can|tang can|kham|ngu som|bo thuoc|thien|chua benh|an kieng'],
tt:['Thể thao','cam',hinh('<rect class="n" x="5" y="6.500" width="3.500" height="11" rx="1.500"/><rect class="n" x="15.500" y="6.500" width="3.500" height="11" rx="1.500"/>','<rect x="5" y="6.500" width="3.500" height="11" rx="1.500"/><rect x="15.500" y="6.500" width="3.500" height="11" rx="1.500"/>'+net('M8.500 12h7M2.500 9.500v5M21.500 9.500v5')),'chay|km|gym|tap|boi|yoga|dap xe|the thao|da bong|cau long|leo nui|marathon'],
ht:['Học tập','cham',hinh(net('M2 9.500L12 5l10 4.500L12 14z',NEN),net('M2 9.500L12 5l10 4.500L12 14zM6 11.500V16c1.500 1.700 3.500 2.500 6 2.500s4.500-.8 6-2.500v-4.500M22 9.500V15')),'hoc|tieng anh|ielts|toeic|khoa hoc|chung chi|on thi|bang lai'],
ds:['Đọc sách','vang',hinh(net('M12 7C10 5.500 7 5 3 5v13c4 0 7 .5 9 2z',NEN),net('M12 7C10 5.500 7 5 3 5v13c4 0 7 .5 9 2 2-1.500 5-2 9-2V5c-4 0-7 .5-9 2zM12 7v13')),'doc|sach|cuon'],
cv:['Công việc','lam',hinh('<rect class="n" x="3" y="7.500" width="18" height="12.500" rx="3"/>','<rect x="3" y="7.500" width="18" height="12.500" rx="3"/>'+net('M8.500 7.500V6A2 2 0 0 1 10.500 4h3a2 2 0 0 1 2 2v1.500M3 12.500c5.500 2.500 12.500 2.500 18 0M12 13v2.500')),'cong viec|du an|khach hang|bao cao|viec lam|kinh doanh|mo quan|cong ty|website'],
tc:['Tài chính','luc',hinh(net('M4 20v-5h4v5zM10 20v-9h4v9zM16 20V8h4v12z',NEN),net('M4 20v-5h4v5M10 20v-9h4v9M16 20V8h4v12M3 20h18M4 10l5-4.500 3 2L18 3M14.500 3H18v3.500')),'tiet kiem|tai chinh|dau tu|tra no|quy|trieu|vay|thu nhap'],
dl:['Du lịch','ngoc',hinh(net('M2.500 19l6.500-11 4 6.500 2-3 6.500 7.500z',NEN),net('M2.500 19l6.500-11 4 6.500 2-3 6.500 7.500z')+vong(17.5,6.5,2)),'du lich|di choi|chuyen di|phuot|visa|ho chieu|nghi mat|da lat|da nang|phu quoc|sapa|nhat ban|han quoc|thai lan|bien'],
nc:['Nhà cửa','do',hinh(net('M5 10v10h14V10l-7-6z',NEN),net('M3 11.500L12 4l9 7.500M5 10v10h14V10M10 20v-5.500h4V20')),'nha|sua nha|xay|noi that|can ho|phong|vuon|chuyen nha'],
gd:['Gia đình','hong',hinh(vong(8,7.5,3,NEN)+vong(16.5,9,2.3,NEN)+net('M2.500 19c0-4 2-6 5.500-6s5.500 2 5.500 6z',NEN),vong(8,7.5,3)+vong(16.5,9,2.3)+net('M2.500 19c0-4 2-6 5.500-6s5.500 2 5.500 6zM15 13.700c4-.7 6.500 1.300 6.500 5.300H17')),'gia dinh|bo me|ong ba'],
xe:['Xe cộ','cham',hinh(net('M3 16.500v-4l2.500-1 2-5h9l2 5 2.500 1v4z',NEN),net('M3 16.500v-4l2.500-1 2-5h9l2 5 2.500 1v4zM5.500 11.500h13')+vong(7.5,17,1.8)+vong(16.5,17,1.8)),'xe|o to|xe may|dang kiem|lai xe'],
ms:['Mua sắm','tim',hinh(net('M5 8h14l1 12.500H4z',NEN),net('M5 8h14l1 12.500H4zM8.500 11V7.500a3.500 3.500 0 0 1 7 0V11')),'mua|sam|laptop|dien thoai|may tinh|may anh'],
an:['Nấu ăn','cam',hinh(net('M5 11h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z',NEN),net('M3 11h18M5 11v6a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-6M9 8c-1-1 1-2 0-3.500M13 8c-1-1 1-2 0-3.500')),'nau|nau an|lam banh|mon an'],
st:['Sở thích','vang',hinh(net('M4 8h3.500L9 5.500h6L16.500 8H20v11.500H4z',NEN),net('M5.500 8h2L9 5.500h6L16.500 8h2A1.500 1.500 0 0 1 20 9.500V18a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18V9.500A1.500 1.500 0 0 1 5.500 8z')+vong(12,13.5,3)),'chup|anh|dan|guitar|piano|nhac|viet|blog|trong cay|video'],
kn:['Sự kiện','do',hinh('<rect class="n" x="4" y="11.500" width="16" height="9" rx="1.500"/>','<rect x="3" y="7.500" width="18" height="4" rx="1.300"/>'+net('M4.500 11.500V19a1.500 1.500 0 0 0 1.500 1.500h12a1.500 1.500 0 0 0 1.500-1.500v-7.500M12 7.500v13M12 7.500C8 7.500 7 6 7.500 4.700 8.500 3 11 3.500 12 7.500zM12 7.500c4 0 5-1.500 4.500-2.800C15.500 3 13 3.500 12 7.500z')),'cuoi|dam cuoi|sinh nhat|to chuc|tiec|tet|ky niem'],
kh:['Khác','cham',hinh(net('M5.500 4.500H18l-3 4 3 4H5.500z',NEN),net('M5.500 21V4.500H18l-3 4 3 4H5.500')),'']};
const cdDoan=ten=>{const t=' '+bo(ten).replace(/[^a-z0-9]+/g,' ')+' ';return Object.keys(CD).find(k=>CD[k][3]&&CD[k][3].split('|').some(w=>t.includes(' '+w+' ')))||'kh'},cdCua=k=>CD[k.bt]?k.bt:cdDoan(k.ten);
const veBt=(x,c='oi')=>`<span class="${c} h-${x[1]}"><svg viewBox="0 0 24 24" aria-hidden="true">${x[2]}</svg></span>`;
/* Biểu tượng trang Cài đặt */
const CDI={gg:['','lam',hinh(net('M7 19a4.500 4.500 0 0 1-.5-9 6 6 0 0 1 11.500 1.300A3.900 3.900 0 0 1 17.500 19z',NEN),net('M7 19a4.500 4.500 0 0 1-.5-9 6 6 0 0 1 11.500 1.300A3.900 3.900 0 0 1 17.500 19zM9.500 14l2 2 3.500-3.500'))],lich:['','do',ICH.vn[2]],hs:['','cham',hinh(vong(12,8,4,NEN)+net('M4.500 20.500c0-4.500 3-6.500 7.500-6.500s7.500 2 7.500 6.500z',NEN),vong(12,8,4)+net('M4.500 20.500c0-4.500 3-6.500 7.500-6.500s7.500 2 7.500 6.500z'))],pin:['','vang',ICH.nk[2]],gd:['','hong',CD.nc[2]],
ct:['','luc',hinh('<rect class="n" x="3" y="6" width="18" height="14" rx="3"/>','<rect x="3" y="6" width="18" height="14" rx="3"/>'+net('M3 10h18M15 15h3'))],
rac:['','lam',hinh(net('M6 7.500h12l-1 13H7z',NEN),net('M4 7.500h16M6 7.500l1 13h10l1-13M9 7.500V4h6v3.500M10 11.500v5M14 11.500v5'))],
luu:['','ngoc',hinh(net('M4 14h16v6.500H4z',NEN),net('M4 15v3.500a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V15M12 3.500V15M7.500 11l4.500 4.500 4.500-4.500'))],
nap:['','ngoc',hinh(net('M4 14h16v6.500H4z',NEN),net('M4 15v3.500a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V15M12 15.500V4M7.500 8.500L12 4l4.500 4.500'))],
may:['','cham',hinh('<rect class="n" x="7" y="3" width="10" height="18" rx="2.500"/>','<rect x="7" y="3" width="10" height="18" rx="2.500"/>'+net('M11 18h2'))],
ngat:['','do',hinh(vong(12,13,7.5,NEN),net('M12 3.500V12M7.500 7a7.500 7.500 0 1 0 9 0'))]};
