/* Phong thủy, phần chữ. Viết lại ngắn gọn từ các bài của KTS Phạm Cương (Ashui), Nguyễn Mạnh Linh (VnExpress), Hoàng Trà (Báo Đầu tư)
   và các trang về huyền không phi tinh. Điều sách gắn với bệnh tật, tai họa được nói nhẹ lại, vì chưa có bằng chứng. */
const PT_DU = {   // lời ngắn, nên dùng cho
  'Sinh khí': ['hướng mạnh nhất trong nhóm tốt, sách gắn với tài lộc và sức sống', 'Cửa chính, bàn làm việc, phòng khách'],
  'Thiên y': ['hướng tốt, sách gắn với sức khỏe và người giúp đỡ', 'Giường ngủ, hướng bếp, phòng người lớn tuổi'],
  'Diên niên': ['hướng tốt, sách gắn với tình cảm, hòa thuận, sự bền lâu', 'Phòng ngủ vợ chồng, bàn ăn, phòng khách'],
  'Phục vị': ['hướng tốt vừa, sách gắn với sự yên ổn', 'Bàn thờ, bàn học, chỗ ngồi yên tĩnh'],
  'Họa hại': ['hướng xấu nhẹ, sách gắn với lời qua tiếng lại, hao lặt vặt', 'Kho, nhà vệ sinh, cầu thang'],
  'Lục sát': ['hướng xấu vừa, sách gắn với rắc rối trong quan hệ', 'Kho, nhà vệ sinh, chỗ giặt'],
  'Ngũ quỷ': ['hướng xấu, sách gắn với nóng nảy và mất mát bất ngờ', 'Nhà vệ sinh, chỗ đặt bếp, kho'],
  'Tuyệt mệnh': ['hướng xấu nhất, sách khuyên tránh cho cửa và giường', 'Nhà vệ sinh, kho, chỗ để xe']
};
/* bt: muốn cung tốt hay xấu của bát trạch; sao: xét sơn tinh, hướng tinh, hay cách riêng; h: cách hiểu chữ hướng của món này */
const PT_PHONG = {
  cua: { ten: 'Cửa chính', bt: 'tot', sao: 'huong', h: 'Cửa nhìn ra' },
  khach: { ten: 'Phòng khách', bt: 'tot', sao: 'huong' },
  bep: { ten: 'Bếp', bt: 'xau', sao: 'lua', h: 'Lưng người nấu quay về' },
  ngu: { ten: 'Phòng ngủ', bt: 'tot', sao: 'son', h: 'Đầu giường quay về', ai: 'Người ngủ' },
  lam: { ten: 'Bàn làm việc', bt: 'tot', sao: 'huong', h: 'Mặt người ngồi nhìn về', ai: 'Người ngồi' },
  tho: { ten: 'Bàn thờ', bt: 'tot', sao: 'son', h: 'Bàn thờ nhìn ra' },
  wc: { ten: 'Nhà vệ sinh', bt: 'xau', sao: 'xau' },
  thang: { ten: 'Cầu thang', bt: '', sao: 'huong' },
  nuoc: { ten: 'Bể cá, bể nước', bt: '', sao: 'huong' },
  kho: { ten: 'Kho, chỗ giặt', bt: 'xau', sao: 'xau' }
};
/* Chín sao: tên, khi vượng, khi suy, việc nên làm ở nơi sao tới trong năm, việc nên tránh */
const PT_SAO = ['',
  ['Nhất Bạch', 'quan hệ rộng, học hành, công danh', 'dễ buồn phiền, việc trôi nổi', 'Hợp bàn học, chỗ tiếp khách. Giữ sáng và sạch.', 'Đừng để bừa bộn hoặc ẩm mốc.'],
  ['Nhị Hắc', 'nhà đất, của cải tích lũy', 'sao bệnh phù, dễ mệt mỏi', 'Giữ thoáng, khô, sạch. Dùng màu trắng, xám, đồ kim loại.', 'Hạn chế làm phòng ngủ cho người già, người đang ốm. Tránh màu đỏ, nến.'],
  ['Tam Bích', 'khởi sự nhanh, tiếng nói mạnh', 'dễ cãi vã, rắc rối giấy tờ', 'Dùng ánh sáng ấm, chút màu đỏ hoặc cam để làm vơi.', 'Tránh đặt loa, tivi ồn, cây lớn hoặc nhiều nước.'],
  ['Tứ Lục', 'học hành, viết lách, tiếng tốt', 'dễ phân tâm, chuyện tình cảm rối', 'Hợp bàn học, nơi đọc và viết. Thêm cây xanh nhỏ.', 'Đừng để thành chỗ chất đồ.'],
  ['Ngũ Hoàng', 'chỉ tốt trong vận 5', 'sao nặng nhất, cần để yên', 'Giữ yên, sạch, ít đi lại. Dùng đồ kim loại, màu trắng, xám.', 'Tránh đục phá, khoan tường, sửa lớn, đốt lửa.'],
  ['Lục Bạch', 'uy tín, người trên giúp, kỷ luật', 'dễ cô đơn, cứng nhắc', 'Hợp phòng làm việc, chỗ họp.', 'Tránh lửa lớn và quá nhiều màu đỏ.'],
  ['Thất Xích', 'ăn nói, buôn bán, giải trí', 'dễ lời qua tiếng lại, mất đồ', 'Kiểm tra khóa cửa. Dùng màu xanh dương, đen để làm vơi.', 'Tránh để dao kéo lộ ra ngoài, đồ quý gần cửa.'],
  ['Bát Bạch', 'nhà đất, tiền bền, việc chắc', 'chậm, ngại đổi mới', 'Hợp cửa vào, phòng khách, chỗ làm việc. Nên có người đi lại.', 'Đừng để làm kho hoặc bỏ tối.'],
  ['Cửu Tử', 'tin vui, danh tiếng, cưới hỏi', 'dễ nóng vội, lo chuyện lửa điện', 'Mở cửa, bật đèn, tụ họp ở đây. Thêm cây xanh.', 'Kiểm tra dây điện, đừng để nến cháy không người trông.']
];
/* Cặp hai sao (số nhỏ trước): tên gọi, khi hợp thời, khi lỡ thời. Rút gọn và nói nhẹ lại từ hai bảng trên mạng, các bảng này có chỗ lệch nhau;
   chưa đối chiếu với sách in. */
const PT_CAP = {
  11: ['', 'quan hệ tốt, học hành thuận', 'dễ buồn, thiếu điểm tựa'], 12: ['', 'chăm lo tốt cho gia đình', 'trong nhà dễ căng, người mệt'], 13: ['', 'có tiếng nhờ dám khởi sự', 'dễ tranh cãi, hao tiền'], 14: ['Nhất tứ đồng cung', 'học hành, thi cử, viết lách', 'dễ sa đà chuyện tình cảm'], 15: ['', 'ít khi tốt', 'mệt mỏi, việc đình trệ'], 16: ['', 'công danh có người nâng', 'dễ nghĩ nhiều, cô đơn'], 17: ['', 'giao thiệp rộng, có duyên', 'ham vui, tốn kém'], 18: ['', 'việc xa nhà thuận', 'người trẻ khó gần nhà'], 19: ['', 'lửa nước cân nhau, có tiếng tốt', 'lúc nóng lúc lạnh, khó quyết'],
  22: ['', 'nhà đất tích lũy', 'dễ mệt, cần thoáng khí'], 23: ['Đấu ngưu sát', 'được về nhà đất', 'cãi vã, kiện tụng'], 24: ['', 'ít khi tốt', 'người trong nhà khó thuận nhau'], 25: ['Nhị ngũ giao gia', 'không có lúc tốt rõ', 'cặp nặng nhất, nên để yên'], 26: ['', 'tiền của đều, vợ chồng giúp nhau', 'lo nhiều, chi li'], 27: ['', 'có tiền vào, tin vui', 'lời qua tiếng lại, đề phòng lửa'], 28: ['Cộng thành 10', 'nhà đất, việc bền', 'vất vả, ít người giúp'], 29: ['', 'có của, có tin vui', 'chậm hiểu nhau, dễ mỏi mắt'],
  33: ['', 'nổi tiếng nhanh', 'nóng tính, dễ va chạm'], 34: ['', 'con cái thuận, có danh', 'rối chuyện tình cảm, mất đồ'], 35: ['', 'ít khi tốt', 'tranh chấp tiền bạc'], 36: ['', 'quyền và việc cùng lên', 'dễ xây xát, rắc rối giấy tờ'], 37: ['', 'mạnh việc kỷ luật, thi hành', 'mất đồ, tranh chấp'], 38: ['', 'học hành khá', 'trẻ nhỏ cần để ý hơn'], 39: ['', 'sáng dạ, thi cử tốt', 'thông minh mà nóng nảy'],
  44: ['', 'học giỏi, người quý mến', 'hay đổi ý, đi lại nhiều'], 45: ['', 'ít khi tốt', 'hao tiền, sa đà'], 46: ['', 'hợp tác trước khó sau dễ', 'khó chiều nhau, nhiều việc'], 47: ['', 'phụ nữ giỏi giang', 'phụ nữ trong nhà khó hợp nhau'], 48: ['', 'có đất, có vườn', 'người trẻ dễ nản'], 49: ['', 'danh tiếng, thi cử', 'ham vui, tốn kém'],
  55: ['Hai sao Ngũ Hoàng', 'chỉ tốt trong vận 5', 'rất nặng, không đục phá'], 56: ['', 'quyền lớn khi đúng vận', 'đau đầu vì giấy tờ'], 57: ['', 'ít khi tốt', 'giữ miệng, ăn uống cẩn thận'], 58: ['', 'nhà đất', 'người trẻ dễ mệt'], 59: ['', 'ít khi tốt', 'đề phòng lửa, quyết định nóng vội'],
  66: ['', 'uy tín, kỷ luật', 'cứng nhắc, ít vui'], 67: ['Giao kiếm sát', 'hợp nghề võ, luật, kỹ thuật', 'tranh giành, kiện cáo'], 68: ['', 'tiền và danh đều tốt', 'vất vả mà chậm'], 69: ['Hỏa thiêu thiên môn', 'có danh, có quyền', 'lớn nhỏ trong nhà khó nghe nhau'],
  77: ['', 'buôn bán, ăn nói', 'mất đồ, lời qua tiếng lại'], 78: ['', 'tiền tốt, người trẻ hợp nhau', 'dễ tính toán với nhau'], 79: ['', 'vui vẻ, nghệ thuật, cưới hỏi', 'đề phòng chập điện, lửa'],
  88: ['', 'nhà đất, tiền bền', 'chậm chạp, ngại đổi'], 89: ['', 'cưới hỏi, tin vui, nhà đất', 'nóng vội chuyện tiền'], 99: ['', 'danh tiếng, tin vui', 'nóng nảy, mỏi mắt']
};
const PT_CACH = {
  vuong: ['Vượng sơn vượng hướng', 'Sao lo cho người ở về phía lưng nhà, sao tài lộc ra mặt tiền. Cách tốt nhất khi lưng nhà có chỗ tựa và mặt tiền thoáng.', 2],
  dao: ['Thượng sơn hạ thủy', 'Hai sao mạnh nằm ngược chỗ. Cách kém nhất, trừ khi phía sau nhà thoáng hoặc có nước và phía trước có chỗ cao.', -2],
  huong: ['Song tinh đáo hướng', 'Hai sao mạnh cùng ra mặt tiền, lợi về tiền bạc. Hợp khi trước nhà có khoảng trống, xa hơn có nhà cao hoặc cây.', 1],
  toa: ['Song tinh đáo tọa', 'Hai sao mạnh cùng nằm sau lưng nhà, lợi về người. Hợp khi sau nhà có sân hoặc khoảng sáng rồi mới tới chỗ tựa.', 1],
  '': ['Không thuộc bốn cách', 'Nhà kiêm hướng phải dùng sao thay nên không rơi vào bốn cách quen thuộc. Xét theo từng khu bên dưới.', 0]
};
const PT_CUC = {
  thapS: ['Sơn tinh hợp thập', 'Sơn tinh và vận tinh cộng lại bằng 10 ở mọi cung. Sách coi là tốt cho người ở.', 1], thapH: ['Hướng tinh hợp thập', 'Hướng tinh và vận tinh cộng lại bằng 10 ở mọi cung. Sách coi là tốt cho tiền bạc.', 1],
  phumau: ['Phụ mẫu tam ban quái', 'Mỗi cung đều đủ bộ 1-4-7, 2-5-8 hoặc 3-6-9. Cách hiếm, sách coi là tốt.', 1], lienchau: ['Liên châu tam ban quái', 'Mỗi cung có ba số liền nhau. Cách hiếm, làm nhẹ bớt chỗ xấu.', 1],
  phucS: ['Phục ngâm sơn tinh', 'Sơn tinh trùng số gốc của mọi cung. Sách cho là trì trệ về người.', -1], phucH: ['Phục ngâm hướng tinh', 'Hướng tinh trùng số gốc của mọi cung. Sách cho là trì trệ về tiền.', -1],
  phanS: ['Phản ngâm sơn tinh', 'Sơn tinh ngược hẳn số gốc của mọi cung. Sách cho là nhiều xáo trộn về người.', -1], phanH: ['Phản ngâm hướng tinh', 'Hướng tinh ngược hẳn số gốc của mọi cung. Sách cho là nhiều xáo trộn về tiền.', -1]
};
/* Ngũ hành vào đồ vật: chất liệu, hình dáng, số theo Hà đồ, cách dễ áp dụng */
const PT_VAT = {
  Mộc: ['gỗ, tre, vải, giấy', 'cao, thẳng', '3, 8', 'Thêm cây dễ sống, kệ gỗ, rèm vải'],
  Hỏa: ['đèn, đồ điện', 'nhọn, tam giác', '2, 7', 'Thêm đèn ánh sáng ấm, tranh màu nóng'],
  Thổ: ['gốm, sứ, đá, gạch', 'vuông, thấp', '5, 0', 'Thêm chậu gốm, thảm màu đất'],
  Kim: ['thép, đồng, nhôm', 'tròn, cong', '4, 9', 'Thêm đồ kim loại, tường trắng, đồ gọn'],
  Thủy: ['kính, gương', 'uốn lượn', '1, 6', 'Thêm màu xanh đậm, kính, bể cá nhỏ']
};
/* Kiểm tra từng chỗ trong nhà. [mã, điều nên có, vì sao, cách sửa, t: có lý do thực tế | q: quan niệm] */
const PT_KT = [
  ['Cửa chính', [
    ['c1', 'Lối vào sáng, thoáng, không chất giày dép, đồ cũ', 'Dễ đi, đỡ vấp. Sách gọi là chỗ nhận khí vào nhà.', 'Dọn lối đi, thêm đèn và tủ giày có cửa.', 't'],
    ['c2', 'Cửa chính không nhìn thẳng ra cửa sau hoặc cửa sổ lớn', 'Gió lùa thẳng, dễ sập cửa. Sách gọi là khí vào rồi đi ngay.', 'Đặt tủ, bình phong hoặc rèm ở giữa.', 't'],
    ['c3', 'Mở cửa không thấy ngay bếp nấu', 'Gió làm tạt lửa. Người xưa coi là hao tài.', 'Che bằng vách ngăn, quầy hoặc đảo bếp.', 't'],
    ['c4', 'Mở cửa không thấy ngay nhà vệ sinh', 'Mùi và sự riêng tư.', 'Luôn đóng cửa nhà vệ sinh, thêm rèm hoặc vách.', 't'],
    ['c5', 'Không có đường đâm thẳng vào cửa', 'Bụi, đèn xe chiếu vào và rủi ro tai nạn.', 'Trồng cây, dựng tường thấp hoặc đặt lệch cổng.', 't'],
    ['c6', 'Không có góc tường nhọn của nhà khác chĩa vào cửa', 'Quan niệm về góc nhọn.', 'Trồng cây hoặc treo rèm che tầm nhìn.', 'q']]],
  ['Bếp', [
    ['b1', 'Bếp nấu không sát hoặc đối diện ngay chậu rửa', 'Nước bắn vào dầu nóng, thiếu chỗ đặt đồ. Sách gọi là nước lửa xung nhau.', 'Chừa một khoảng mặt bàn ở giữa.', 't'],
    ['b2', 'Không có cửa sổ mở ngay sau bếp nấu', 'Gió làm tắt hoặc tạt lửa gas.', 'Đổi chỗ bếp, hoặc đóng ô cửa đó khi nấu.', 't'],
    ['b3', 'Bếp không áp lưng, không đối diện, không nằm dưới nhà vệ sinh', 'Vệ sinh và chống thấm. Sách cũng kiêng.', 'Chống thấm kỹ, đổi vị trí khi sửa nhà.', 't'],
    ['b4', 'Phía trên bếp nấu không có xà ngang', 'Quan niệm về sức ép từ trên xuống.', 'Đóng trần phẳng che xà.', 'q'],
    ['b5', 'Có máy hút mùi hoặc ô thoáng, dao kéo cất gọn', 'Bớt khói, tránh đứt tay.', 'Thêm hút mùi, ngăn đựng dao.', 't']]],
  ['Phòng ngủ', [
    ['n1', 'Đầu giường tựa vào tường chắc', 'Tạo cảm giác yên tâm khi nằm.', 'Kê lại hoặc thêm tấm đầu giường cao.', 't'],
    ['n2', 'Nằm trên giường nhìn thấy cửa phòng, nhưng giường không thẳng hàng với cửa', 'Biết ai vào, đỡ gió và ánh sáng chiếu thẳng.', 'Kê chéo góc với cửa, hoặc thêm bình phong.', 't'],
    ['n3', 'Đầu giường không nằm dưới cửa sổ', 'Gió lạnh, tiếng ồn, mưa hắt.', 'Đổi chỗ, hoặc dùng rèm dày.', 't'],
    ['n4', 'Gương không chiếu thẳng vào giường', 'Dễ giật mình ban đêm. Sách kiêng khá nặng.', 'Xoay gương hoặc che ban đêm.', 't'],
    ['n5', 'Điều hòa, quạt không thổi thẳng vào người nằm', 'Gió lạnh thổi thẳng dễ khô họng.', 'Đổi hướng gió hoặc dời giường.', 't'],
    ['n6', 'Không có xà ngang ngay trên giường', 'Quan niệm về sức ép từ trên xuống.', 'Dời giường, hoặc đóng trần phẳng.', 'q'],
    ['n7', 'Đầu giường không áp tường nhà vệ sinh hoặc bếp', 'Tiếng nước, hơi ẩm, hơi nóng truyền qua tường.', 'Đổi vách, hoặc kê cách tường.', 't'],
    ['n8', 'Gầm giường sạch, không chất đồ', 'Giảm bụi và nấm mốc.', 'Dọn trống, hoặc dùng hộp kín.', 't']]],
  ['Bàn làm việc', [
    ['l1', 'Sau lưng có tường hoặc tủ chắc', 'Bớt bị phân tâm vì người đi lại phía sau.', 'Xoay bàn, hoặc đặt tủ sách phía sau.', 't'],
    ['l2', 'Ngồi nhìn thấy cửa, nhưng không đối thẳng với cửa', 'Thấy người vào mà không bị lối đi làm phiền.', 'Kê chéo góc với cửa.', 't'],
    ['l3', 'Không ngồi dưới xà ngang', 'Quan niệm về sức ép từ trên xuống.', 'Dời bàn.', 'q'],
    ['l4', 'Không nhìn vào hoặc tựa vào nhà vệ sinh', 'Mùi, tiếng ồn.', 'Đổi vị trí hoặc thêm vách.', 't']]],
  ['Bàn thờ', [
    ['t1', 'Đặt nơi sạch, yên tĩnh, tựa tường chắc', 'Giữ sự trang nghiêm, tránh rơi đổ.', 'Dời khỏi lối đi.', 't'],
    ['t2', 'Không áp tường, không đối diện, không nằm trên hoặc dưới nhà vệ sinh', 'Điều kiêng chung ở nhiều nhà Việt.', 'Chuyển sang tường khác, hoặc làm thêm vách đệm.', 'q'],
    ['t3', 'Không áp tường bếp nấu', 'Nóng, khói dầu. Sách cũng kiêng.', 'Chuyển sang tường khác.', 't'],
    ['t4', 'Không có quạt, cửa sổ thổi thẳng vào hương và nến', 'Tro bay, dễ cháy.', 'Đổi hướng gió, dùng đèn điện thay nến.', 't'],
    ['t5', 'Rèm, giấy, đồ dễ cháy ở xa bàn thờ', 'Phòng cháy.', 'Dời đồ dễ cháy, lắp tấm chống ám khói.', 't']]],
  ['Vệ sinh, cầu thang, giữa nhà', [
    ['v1', 'Nhà vệ sinh có quạt hút hoặc ô thoáng, khô ráo', 'Chống ẩm mốc và mùi.', 'Lắp quạt hút, sửa chỗ rò.', 't'],
    ['v2', 'Giữa nhà không phải nhà vệ sinh hoặc bếp', 'Sách coi giữa nhà là chỗ cần thoáng.', 'Giữ thật sạch và thoáng, đổi khi sửa lớn.', 'q'],
    ['v3', 'Cầu thang không lao thẳng ra cửa chính', 'Trẻ nhỏ chạy xuống dễ lao ra ngoài. Sách gọi là khí chảy ra cửa.', 'Thêm vách thấp hoặc đổi hướng bậc cuối.', 't'],
    ['v4', 'Không có vòi rò, bóng đèn hỏng, cửa kẹt để lâu', 'Tốn nước, tốn điện, kém an toàn.', 'Lập danh sách và sửa dần.', 't']]]
];
/* Ba loại thước Lỗ Ban: dai là độ dài một vòng (cm); mỗi cung: tên, tốt, cung nhỏ, lời. Tên cung nhỏ mỗi nơi in hơi khác nhau. */
const PT_THUOC = {
  rong: { ten: '52,2 cm', dai: 52.2, dung: 'Khoảng trống: lòng cửa, cửa sổ, ô thoáng, giếng trời', do: 'Đo lọt lòng khung cửa, không tính khung và cánh.', L: [
    ['Quý nhân', 1, ['Quyền lộc', 'Trung tín', 'Tác quan', 'Phát đạt', 'Thông minh'], 'có người giúp, nhà thuận'], ['Hiểm họa', 0, ['Tán thành', 'Thời nhân', 'Thất hiếu', 'Tai họa', 'Trường bệnh'], 'hao hụt, lo lắng'], ['Thiên tai', 0, ['Hoàn tử', 'Quan tài', 'Thân bệnh', 'Thất tài', 'Cô quả'], 'mệt mỏi, mất mát'], ['Thiên tài', 1, ['Thi thơ', 'Văn học', 'Thanh quý', 'Tác lộc', 'Thiên lộc'], 'học hành và lộc'], ['Nhân lộc', 1, ['Tử tôn', 'Phú quý', 'Tấn bửu', 'Thập thiện', 'Văn chương'], 'nghề giỏi, con cháu hiền'], ['Cô độc', 0, ['Bạc nghịch', 'Vô vọng', 'Ly tán', 'Tửu thực', 'Dâm dục'], 'chia cách'], ['Thiên tặc', 0, ['Phòng bệnh', 'Chiêu ôn', 'Ôn tai', 'Ngục tù', 'Quan tài'], 'rủi ro bất ngờ'], ['Tể tướng', 1, ['Đại tài', 'Thi thơ', 'Hoạnh tài', 'Hiếu tử', 'Quý nhân'], 'công danh và tài lộc']] },
  dac: { ten: '42,9 cm', dai: 42.9, dung: 'Khối đặc: bếp, bệ, bậc, giường, tủ, bàn', do: 'Đo phủ bì, tức cả phần ngoài cùng của món đồ.', L: [
    ['Tài', 1, ['Tài đức', 'Bảo khố', 'Lục hợp', 'Nghênh phúc'], 'tiền của'], ['Bệnh', 0, ['Thoát tài', 'Công sự', 'Lao chấp', 'Cô quả'], 'mệt mỏi'], ['Ly', 0, ['Trưởng khố', 'Kiếp tài', 'Quan quỷ', 'Thất thoát'], 'xa cách'], ['Nghĩa', 1, ['Thêm đinh', 'Ích lợi', 'Quý tử', 'Đại cát'], 'điều hay lẽ phải'], ['Quan', 1, ['Thuận khoa', 'Hoạnh tài', 'Tiến ích', 'Phú quý'], 'công danh'], ['Kiếp (Nạn)', 0, ['Tử biệt', 'Thoái khẩu', 'Ly hương', 'Tài thất'], 'hao hụt'], ['Hại', 0, ['Tai chí', 'Tử tuyệt', 'Bệnh lâm', 'Khẩu thiệt'], 'thiệt hại'], ['Bản (Mạng)', 1, ['Tài chí', 'Đăng khoa', 'Tiến bảo', 'Hưng vượng'], 'gốc vững']] },
  tho: { ten: '38,8 cm', dai: 38.8, dung: 'Đồ thờ: bàn thờ, tủ thờ; và phần mộ', do: 'Đo phủ bì mặt bàn thờ và chiều cao tính từ nền.', L: [
    ['Đinh', 1, [], 'con cháu'], ['Hại', 0, [], 'thiệt hại'], ['Vượng', 1, [], 'hưng thịnh'], ['Khổ', 0, [], 'vất vả'], ['Nghĩa', 1, [], 'điều hay lẽ phải'], ['Quan', 1, [], 'công danh'], ['Tử', 0, [], 'cung nên tránh nhất'], ['Hưng', 1, [], 'đi lên'], ['Thất', 0, [], 'mất mát'], ['Tài', 1, [], 'tiền của']] }
};
