/* Phân tích ngày sinh, phần chữ. Lời giải viết lại từ mô tả phổ biến của từng môn, nói về khuynh hướng, không đoán sự việc. */

/* Số: tên gọi, mạnh, coi chừng, công việc, quan hệ, việc nên tập */
const G_SO = {
  1: ['Người mở đường', 'Tự chủ, dám bắt đầu việc chưa ai làm.', 'Dễ ôm việc một mình và nóng ruột khi người khác chậm.', 'việc được tự quyết: dẫn dắt nhóm nhỏ, mở dự án mới, kinh doanh riêng', 'Thương bằng hành động, cần khoảng riêng và được tin.', 'Hỏi ý kiến một người trước khi chốt việc lớn.'],
  2: ['Người kết nối', 'Biết nghe, tinh ý, làm dịu được căng thẳng.', 'Hay nhường phần mình rồi buồn trong lòng.', 'việc cần phối hợp: chăm sóc khách hàng, nhân sự, tư vấn, trợ lý', 'Quan tâm từ điều nhỏ, cần được ghi nhận bằng lời.', 'Nói ra điều mình muốn ngay lúc đó, một câu ngắn là đủ.'],
  3: ['Người truyền đạt', 'Nói và viết lôi cuốn, nhiều ý tưởng, đem lại không khí vui.', 'Mở nhiều việc cùng lúc, bỏ dở giữa chừng.', 'việc có trình bày: nội dung, thiết kế, bán hàng, đào tạo', 'Vui vẻ, cởi mở, cần người chịu nghe.', 'Mỗi tuần chọn một việc và làm tới khi xong.'],
  4: ['Người dựng nền', 'Chắc chắn, có thứ tự, giữ lời.', 'Cứng khi kế hoạch thay đổi, khó giao việc cho người khác.', 'việc cần chính xác: vận hành, kỹ thuật, tài chính, quản lý quy trình', 'Bền và đáng tin, hay thể hiện bằng việc làm hơn lời nói.', 'Chừa một phần trống trong mọi kế hoạch cho việc bất ngờ.'],
  5: ['Người khám phá', 'Thích nghi nhanh, ham học cái mới, giao thiệp rộng.', 'Chóng chán, dễ hứa nhiều hơn làm được.', 'việc thay đổi thường xuyên: thị trường, du lịch, truyền thông, dự án ngắn', 'Cần tự do trong gắn bó, ngại bị kiểm soát.', 'Giữ một nếp cố định mỗi ngày làm điểm tựa.'],
  6: ['Người chăm sóc', 'Có trách nhiệm, ấm áp, lo được cho cả nhóm.', 'Lo thay phần người khác, khó nhận giúp đỡ.', 'việc phục vụ con người: giáo dục, sức khỏe, dịch vụ, không gian sống', 'Coi gia đình là trung tâm, dễ kỳ vọng cao ở người thân.', 'Trước khi giúp, hỏi xem người kia có cần không.'],
  7: ['Người tìm hiểu', 'Phân tích sâu, độc lập trong suy nghĩ, không tin vội.', 'Giữ khoảng cách, nghĩ lâu mà chậm bước.', 'việc cần chiều sâu: nghiên cứu, dữ liệu, kỹ thuật, viết chuyên môn', 'Mở lòng chậm, cần thời gian ở một mình.', 'Chia sẻ suy nghĩ khi mới xong một nửa, đừng đợi hoàn chỉnh.'],
  8: ['Người điều hành', 'Tổ chức giỏi, nhìn ra nguồn lực, chịu được áp lực.', 'Đo mọi thứ bằng kết quả, dễ lấn át người khác.', 'việc có chỉ tiêu rõ: quản lý, tài chính, đầu tư, vận hành doanh nghiệp', 'Che chở, thực tế, cần nhớ dành thời gian chứ không chỉ tiền bạc.', 'Đặt giờ nghỉ vào lịch như một cuộc họp.'],
  9: ['Người vì cộng đồng', 'Rộng lượng, nhìn xa, dễ đồng cảm.', 'Khó dứt điều đã cũ, hay thất vọng vì kỳ vọng cao.', 'việc có ý nghĩa xã hội: giáo dục, nghệ thuật, tổ chức cộng đồng', 'Cho đi nhiều, cần người biết quan tâm ngược lại.', 'Mỗi tháng kết thúc hẳn một việc hoặc món đồ không còn dùng.'],
  11: ['Người truyền cảm hứng', 'Trực giác nhạy, gợi được động lực cho người khác.', 'Nhạy quá mức, tâm trạng lên xuống, tự gây áp lực.', 'việc chạm tới con người: đào tạo, sáng tạo, tư vấn, truyền thông', 'Cảm nhận nhanh điều người kia chưa nói, dễ mệt vì cảm xúc của họ.', 'Ghi trực giác ra giấy rồi kiểm lại bằng số liệu.'],
  22: ['Người dựng việc lớn', 'Biến ý tưởng lớn thành kế hoạch từng bước.', 'Đặt chuẩn quá cao, ngại bắt đầu khi chưa đủ.', 'việc quy mô và dài hơi: quản lý dự án, kiến trúc, hệ thống, tổ chức', 'Bền bỉ, đáng tựa vào, đôi khi quên nói lời mềm.', 'Chia việc lớn thành bước làm xong trong một tuần.'],
  33: ['Người nâng đỡ', 'Tận tâm, kiên nhẫn, biết dìu người khác lên.', 'Quên phần mình, nhận quá nhiều trách nhiệm.', 'việc dạy và chữa lành: giáo dục, chăm sóc, công tác cộng đồng', 'Bao dung, dễ thành chỗ dựa của cả nhà.', 'Giữ một buổi mỗi tuần chỉ dành cho mình.']
};
/* Mũi tên: tên, khi đủ, khi trống */
const G_MUI = {
  123: ['Kế hoạch', 'thích sắp xếp, nghĩ trước các bước', 'dễ làm theo hứng, nên viết kế hoạch ra giấy'],
  456: ['Ý chí', 'theo đuổi tới cùng điều đã chọn', 'dễ nản khi kỳ vọng không thành, nên đặt mốc nhỏ'],
  789: ['Hành động', 'nhiều năng lượng, thích bắt tay vào làm', 'dễ chần chừ, nên bắt đầu bằng việc 5 phút'],
  147: ['Thực tế', 'khéo tay, tin vào việc cụ thể', 'dễ bỏ qua chi tiết đời thường, nên có danh sách kiểm'],
  258: ['Cân bằng cảm xúc', 'hiểu cảm xúc của mình và người khác', 'nhạy cảm, dễ để bụng lời người khác'],
  369: ['Trí tuệ', 'nhớ tốt, học nhanh, thích phân tích', 'nên ghi chép thay vì tin vào trí nhớ'],
  159: ['Quyết tâm', 'kiên trì, khó bỏ cuộc', 'dễ trì hoãn, nên có hạn chót rõ'],
  357: ['Chiều sâu tinh thần', 'trầm tĩnh, hay tự nhìn lại', 'hay hoài nghi, cần thấy tận mắt mới tin']
};
/* Bốn đỉnh: chủ đề của từng chặng */
const G_DINH = { 1: 'tự lập, mở lối đi riêng', 2: 'hợp tác, xây quan hệ bền', 3: 'thể hiện mình, sáng tạo, mở rộng giao thiệp', 4: 'làm nền móng, tích lũy, kỷ luật', 5: 'thay đổi, dịch chuyển, thử điều mới', 6: 'gia đình, trách nhiệm, chăm lo người khác', 7: 'học sâu, nhìn lại, rèn chuyên môn', 8: 'sự nghiệp, tiền bạc, quản lý', 9: 'cho đi, khép lại điều cũ, việc có ý nghĩa', 11: 'trực giác, dẫn dắt tinh thần', 22: 'dựng công trình lớn, lâu dài' };
const G_THACH = ['không có bài học riêng nổi bật, dễ có nhiều lựa chọn cùng lúc', 'dám đứng riêng mà không cố chấp', 'bớt nhạy cảm trước lời người khác', 'tập trung, đừng phân tán sức', 'kiên nhẫn với việc lặp lại', 'tự do nhưng có giới hạn', 'đừng ôm hết trách nhiệm', 'mở lòng, bớt nghi ngờ', 'cân bằng giữa tiền bạc và đời sống'];
const G_NAM = { 1: ['Khởi đầu', 'gieo việc mới, chọn hướng cho 9 năm tới'], 2: ['Hợp tác', 'đi chậm, vun quan hệ, chờ việc chín'], 3: ['Thể hiện', 'giao tiếp, sáng tạo, gặp gỡ'], 4: ['Xây nền', 'làm chắc, sắp lại tiền bạc và nếp sống'], 5: ['Thay đổi', 'mở lòng với cơ hội mới, đừng khóa lịch quá chặt'], 6: ['Gia đình', 'chăm lo nhà cửa, người thân, trách nhiệm'], 7: ['Nhìn lại', 'học thêm, nghỉ ngơi, bớt mở rộng'], 8: ['Gặt hái', 'đẩy công việc, thương lượng, quản lý tiền'], 9: ['Khép lại', 'kết thúc việc cũ, dọn chỗ cho chu kỳ mới'] };

/* Nhật chủ (can của ngày sinh): hình ảnh, mạnh, coi chừng */
const G_CAN = [
  ['cây lớn', 'Thẳng thắn, có chí vươn lên, thích che chở người khác.', 'Khó uốn theo hoàn cảnh, ngại nhận mình sai.'],
  ['dây leo, hoa cỏ', 'Mềm mại, khéo léo, tìm được lối đi trong chỗ hẹp.', 'Dễ dựa vào người khác, hay đổi ý theo xung quanh.'],
  ['mặt trời', 'Nhiệt tình, rộng rãi, làm không khí ấm lên.', 'Nóng vội, chóng nguội khi hết hứng.'],
  ['ngọn đèn', 'Tinh tế, chu đáo, soi được điều người khác bỏ qua.', 'Nghĩ nhiều, dễ chạnh lòng.'],
  ['núi cao', 'Vững vàng, giữ chữ tín, chịu được sức nặng.', 'Chậm thay đổi, khó nói ra cảm xúc.'],
  ['đất vườn', 'Bao dung, chăm chỉ, nuôi được việc lâu dài.', 'Hay lo xa, nhận việc của người khác về mình.'],
  ['thép thô', 'Dứt khoát, trọng lẽ phải, làm tới nơi tới chốn.', 'Lời nói dễ sắc, thiếu kiên nhẫn với người chậm.'],
  ['trang sức', 'Tinh tế, có gu, đòi hỏi chất lượng.', 'Kỹ tính, dễ tổn thương vì lời chê.'],
  ['sông biển', 'Tháo vát, tầm nhìn rộng, xoay xở nhanh.', 'Khó ở yên, dễ dàn trải.'],
  ['mưa, sương', 'Trầm, trực giác tốt, thấm dần mà bền.', 'Kín đáo quá mức, hay do dự.']
];
/* Hành: khi trội, khi thiếu, cách thêm vào nếp sống, ngành nghề thường được gắn với hành */
const G_HANH = [
  ['ham phát triển, thích học và dạy lại', 'dễ thiếu định hướng dài hạn', 'học một kỹ năng mới, trồng cây, đi bộ nơi nhiều cây xanh', 'giáo dục, xuất bản, nông nghiệp, đồ gỗ'],
  ['nhiệt tình, nhanh, thích được nhìn nhận', 'dễ thiếu lửa để bắt đầu và thể hiện', 'vận động ra mồ hôi, tập nói trước đám đông, ra nắng sớm', 'công nghệ, truyền thông, ẩm thực, năng lượng'],
  ['chắc chắn, đáng tin, giỏi giữ gìn', 'dễ thiếu điểm tựa và sự ổn định', 'giữ giờ ăn ngủ đều, dọn nhà theo lịch, lập quỹ dự phòng', 'nhà đất, xây dựng, kho vận, quản lý tài sản'],
  ['dứt khoát, có nguyên tắc, làm việc gọn', 'dễ khó nói không và khó dứt điểm', 'đặt hạn chót, bỏ bớt đồ thừa, tập nói không', 'tài chính, cơ khí, luật, kiểm định'],
  ['linh hoạt, giỏi suy tính và giao tiếp', 'dễ cứng nhắc, ít chỗ cho nghỉ ngơi', 'đọc sách, bơi, viết nhật ký, ngủ đủ', 'thương mại, vận tải, du lịch, tư vấn']
];
/* Nhóm thập thần theo quan hệ với Nhật chủ: tên, chủ đề khi gặp ở năm hoặc đại vận */
const G_THAP = [['Tỷ Kiếp', 'bạn bè, đồng nghiệp, tự lực và cạnh tranh'], ['Thực Thương', 'thể hiện tài năng, sáng tạo, làm ra sản phẩm'], ['Tài', 'tiền bạc, cơ hội kinh doanh, quản lý nguồn lực'], ['Quan Sát', 'trách nhiệm, chức vụ, áp lực và khuôn phép'], ['Ấn', 'học hỏi, bằng cấp, người nâng đỡ, nghỉ ngơi']];

/* Cung hoàng đạo: ký hiệu, mạnh, coi chừng, quan hệ */
const G_CUNG = [
  ['♈', 'Dám làm trước, nói thẳng, phục hồi nhanh sau thất bại.', 'Nóng vội, bỏ cuộc khi việc kéo dài.', 'Chủ động, chân thành, cần người theo kịp nhịp.'],
  ['♉', 'Bền bỉ, thực tế, biết tận hưởng điều tốt.', 'Bướng, ngại thay đổi.', 'Chung thủy, cần sự an tâm.'],
  ['♊', 'Nhanh trí, ham hiểu biết, nói chuyện hay.', 'Phân tán, đổi ý nhiều.', 'Cần người trò chuyện được mỗi ngày.'],
  ['♋', 'Quan tâm sâu, nhớ lâu, bảo vệ người thân.', 'Dễ thu mình khi bị tổn thương.', 'Tình cảm, coi trọng mái nhà.'],
  ['♌', 'Tự tin, rộng rãi, biết khích lệ.', 'Cần được khen, khó nhận góp ý.', 'Nồng nhiệt, hào phóng, cần được trân trọng.'],
  ['♍', 'Tỉ mỉ, có ích, thấy được chỗ cần sửa.', 'Cầu toàn, hay tự trách.', 'Quan tâm qua việc làm cụ thể.'],
  ['♎', 'Công bằng, có gu, giỏi hòa giải.', 'Khó chọn, ngại va chạm.', 'Coi trọng sự ngang hàng và lịch thiệp.'],
  ['♏', 'Tập trung cao, quyết liệt, nhìn ra điều ẩn.', 'Đa nghi, giữ chuyện cũ lâu.', 'Gắn bó sâu, cần sự thành thật tuyệt đối.'],
  ['♐', 'Lạc quan, ham đi, nhìn bức tranh lớn.', 'Nói thẳng quá, ngại ràng buộc.', 'Cần bạn đồng hành cùng khám phá.'],
  ['♑', 'Kỷ luật, có trách nhiệm, đi đường dài.', 'Khắt khe với mình, quên nghỉ.', 'Nghiêm túc, chậm mà chắc.'],
  ['♒', 'Độc lập, có ý tưởng khác, nghĩ cho số đông.', 'Xa cách về cảm xúc.', 'Bắt đầu từ tình bạn, cần không gian riêng.'],
  ['♓', 'Giàu tưởng tượng, đồng cảm, mềm mại.', 'Dễ mơ hồ, hay trốn việc khó.', 'Dịu dàng, cho nhiều, cần ranh giới.']
];
const G_TO = ['làm trước nghĩ sau, cần mục tiêu gây hứng', 'tin vào thứ sờ thấy được, đi chậm và chắc', 'sống bằng ý tưởng và trò chuyện', 'cảm trước khi nghĩ, nhạy với không khí xung quanh'];
const G_TINH = ['giỏi mở đầu', 'giỏi giữ tới cùng', 'giỏi thích ứng'];

/* Năm trục, mỗi trục [bên âm, bên dương]: tính từ, thế mạnh, coi chừng, môi trường hợp, việc nên tập */
const G_TRUC = [
  [['trầm lắng', 'Làm việc sâu, nghe kỹ, ít nói mà chắc ý.', 'Người khác có thể không biết bạn đang nghĩ gì.', 'có thời gian yên tĩnh, nhóm nhỏ', 'Mỗi tuần chủ động bắt chuyện hoặc cập nhật với một người.'],
   ['cởi mở', 'Dễ kết nối, nạp năng lượng từ người khác.', 'Kín lịch gặp gỡ, thiếu lúc yên để nghĩ.', 'gặp nhiều người, làm theo nhóm', 'Chừa một buổi tối mỗi tuần không hẹn ai.']],
  [['ôn hòa', 'Biết nhường đúng lúc, giữ được hòa khí.', 'Tránh va chạm tới mức việc cần nói lại không nói.', 'hợp tác hơn là tranh đua', 'Tập nói lời từ chối trong một câu, không cần giải thích dài.'],
   ['quyết đoán', 'Chốt nhanh, dám chịu trách nhiệm.', 'Dễ quyết trước khi nghe đủ.', 'được trao quyền và tự quyết', 'Với việc lớn, để qua một đêm rồi mới chốt.']],
  [['thực tế', 'Nhìn việc theo cái làm được, giữ chân trên mặt đất.', 'Bỏ qua ý tưởng hay vì thấy chưa chắc.', 'kết quả đo được, quy trình rõ', 'Mỗi tháng thử một điều không cần có ích ngay.'],
   ['giàu ý tưởng', 'Nhìn ra khả năng mới, nối được những thứ xa nhau.', 'Nhiều ý mà ít cái tới đích.', 'có chỗ thử nghiệm và sáng tạo', 'Chọn một ý tưởng, viết ra bước đầu tiên và ngày làm.']],
  [['linh hoạt', 'Xoay xở tốt khi kế hoạch vỡ.', 'Thiếu nhịp đều, dễ để nước tới chân.', 'thay đổi thường xuyên, tự sắp giờ', 'Đặt một thói quen nhỏ cố định và theo dõi mỗi ngày.'],
   ['kỷ luật', 'Giữ nhịp đều, nói là làm.', 'Cứng khi có thay đổi, khó tha lỗi cho mình.', 'có mục tiêu dài hạn và tiêu chuẩn rõ', 'Chừa một khoảng trống trong tuần, không xếp việc.']],
  [['giàu cảm xúc', 'Hiểu người bằng cảm nhận, tạo được sự gần gũi.', 'Quyết định lúc đang vui hoặc buồn quá.', 'làm việc với con người', 'Khi cảm xúc mạnh, ghi lại và chờ 24 giờ rồi hãy quyết.'],
   ['lý trí', 'Phân tích rõ, ít bị cuốn theo đám đông.', 'Lời nói dễ khô, bỏ sót cảm xúc của người khác.', 'cần phân tích và lập luận', 'Hỏi "bạn thấy thế nào" trước khi đưa giải pháp.']]
];
const G_TRAI = ['Lúc cần đông người, lúc cần ở một mình. Hai nhu cầu này nên được xếp lịch riêng.', 'Khi thì nhường, khi thì rất quyết. Người xung quanh có thể thấy khó đoán, nên nói trước điều bạn không nhượng.', 'Có cả ý tưởng lẫn óc thực tế. Tách buổi nghĩ và buổi làm sẽ dễ hơn.', 'Vừa thích nếp đều vừa dễ chán nếp đều. Hợp với lịch cố định ít việc, phần còn lại để mở.', 'Đầu và lòng hay nói khác nhau. Việc quan trọng nên hỏi cả hai trước khi chốt.'];
