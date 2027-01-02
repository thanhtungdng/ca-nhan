/* Luật chơi, bài cho người mới, hình cách đi và bài chiếu hết của mục Giải trí. Bốn trò đầu chép từ app Gia Đình.
   luat: [tiêu đề, các ý]. hoc: [tên bài, mục tiêu, các ý] */
window.BAICO = {
vua: {
  luat: [
    ['Mục tiêu',['Chiếu hết Vua đối phương: Vua đang bị tấn công mà không còn cách thoát.','Trắng đi trước. Mỗi lượt đi một quân. Đi vào ô có quân đối phương là ăn quân đó.']],
    ['Khi bị chiếu',['Có ba cách: Vua chạy sang ô an toàn, lấy quân khác che, hoặc ăn quân đang chiếu.','Không được đi nước làm Vua mình bị chiếu.']],
    ['Nước đặc biệt',['Nhập thành: Vua đi hai ô về phía Xe, Xe nhảy qua đứng cạnh Vua. Chỉ được khi cả hai chưa đi lần nào, ở giữa không có quân, Vua không đang bị chiếu và không đi qua ô bị chiếu. Trên app: bấm Vua rồi bấm ô cách hai ô.','Phong cấp: Tốt tới hàng cuối thì đổi thành Hậu, Xe, Tượng hoặc Mã.','Bắt Tốt qua đường: Tốt đối phương vừa đi hai ô và đứng cạnh Tốt của mình, thì mình được ăn chéo như thể nó mới đi một ô. Phải ăn ngay ở nước kế tiếp.']],
    ['Khi nào hòa',['Bên tới lượt không bị chiếu nhưng hết nước đi.','Một thế cờ lặp lại ba lần.','Mỗi bên đi 50 nước liền không ăn quân, không đi Tốt.','Hai bên không còn đủ quân để chiếu hết.']],
    ['Trò Đua tốt',['Chỉ có Tốt, chưa có Vua. Ai đưa được một Tốt tới hàng cuối trước, hoặc ăn hết Tốt bên kia, thì thắng.','Bí không đi được thì đếm Tốt, ai còn nhiều hơn thắng, bằng nhau thì hòa.','Ở trò này app chưa dùng luật bắt Tốt qua đường cho dễ nhớ.']]],
  hoc: [
    ['Cách đi và luật','Nhớ cách đi 6 loại quân và ba nước đặc biệt.',['Xem hình cách đi từng quân ở đầu trang này.','Đọc kỹ nhập thành, phong cấp và bắt Tốt qua đường. Người mới thường bỏ sót ba luật này.','Chơi vài ván Đua tốt để quen Tốt đi thẳng, ăn chéo.']],
    ['Đừng để mất quân','Tính lời lỗ trước khi ăn.',['Giá trị ước chừng: Tốt 1, Mã 3, Tượng 3, Xe 5, Hậu 9.','Trước mỗi nước, xem ô định tới có ai canh không, và quân vừa rời đi có đang giữ quân nào không.','Bật “Quân bị dọa” trong vài ván đầu, sau đó tắt để tự nhìn.']],
    ['Chiếu hết','Nhận ra các hình chiếu hết hay gặp.',['Hậu đứng sát Vua, có quân khác bảo vệ.','Xe hoặc Hậu chiếu ở hàng cuối khi Vua bị Tốt của mình chặn đường ra.','Giải các bài trong app, mỗi bài kiểm tra đủ: chạy, che, ăn.']],
    ['Đầu ván','Có thế vững sau khoảng 10 nước.',['Đưa Tốt trước Vua hoặc trước Hậu lên hai ô để chiếm giữa bàn.','Đưa Mã và Tượng ra, rồi nhập thành. Đừng đi một quân nhiều lần, đừng đưa Hậu ra quá sớm.','Cách dễ nhớ khi cầm Trắng: Tốt trước Vua lên hai ô, Mã cánh Vua ra phía giữa, Tượng cánh Vua ra nhắm vào ô Tốt sát bên Vua đen, rồi nhập thành.']],
    ['Đòn phối hợp','Thấy nước ăn được quân nhờ dọa hai chỗ.',['Đòn đôi: một quân dọa hai quân cùng lúc. Mã làm việc này rất hay.','Ghim: quân đối phương không dám đi vì sau lưng nó là Vua hoặc quân lớn hơn.','Xiên: chiếu Vua, Vua tránh đi thì ăn quân phía sau.']],
    ['Cuối ván','Biến ưu thế thành thắng.',['Cuối ván Vua là quân mạnh, đưa Vua ra giữa.','Muốn phong cấp thì cho Vua đi trước mở đường, Tốt theo sau.','Còn Vua và Hậu với Vua đơn: dồn Vua kia ra mép, đưa Vua mình tới gần. Cẩn thận đừng để đối phương hết nước đi, vì vậy là hòa.']]] },
tuong: {
  luat: [
    ['Mục tiêu',['Chiếu hết Tướng đối phương. Đỏ đi trước.','Quân đứng trên giao điểm, không đứng trong ô. Giữa bàn có sông, mỗi bên có một cung chín điểm.','Khác cờ vua: bên tới lượt mà hết nước đi thì thua, không phải hòa.']],
    ['Hai Tướng không nhìn mặt nhau',['Hai Tướng cùng một cột thì ở giữa phải có ít nhất một quân. Không được đi nước làm hai Tướng nhìn thẳng nhau.']],
    ['Vật cản',['Mã đi một bước thẳng rồi một bước chéo ra ngoài. Có quân đứng ngay sát ở bước thẳng thì Mã bị cản, không đi hướng đó được.','Tượng đi chéo đúng hai ô. Có quân ở giữa đường chéo thì bị cản. Tượng không qua sông.','Pháo đi như Xe, nhưng khi ăn phải nhảy qua đúng một quân, gọi là ngòi.']],
    ['Lặp lại và hòa',['Một thế lặp lại ba lần: bên nào chiếu liên tục suốt đoạn lặp thì bị xử thua, còn lại thì hòa.','Mỗi bên đi 60 nước liền không ăn quân, hoặc cả hai không còn quân tấn công, thì hòa.','Luật thi đấu còn cấm đuổi quân mãi và có nhiều trường hợp phức tạp hơn. App chưa xét phần này.']]],
  hoc: [
    ['Cách đi và luật','Nhớ cách đi 7 loại quân và các luật vật cản.',['Xem hình cách đi từng quân ở đầu trang này.','Chú ý bốn điều: Mã bị cản, Tượng bị cản, Pháo ăn phải có ngòi, hai Tướng không nhìn mặt nhau.','Chưa quen chữ Hán thì chọn “Chữ Việt” ở cuối phần Chơi.']],
    ['Giá trị quân','Tính lời lỗ trước khi đổi quân.',['Giá trị ước chừng: Xe 9, Pháo 4 rưỡi, Mã 4, Tượng 2, Sĩ 2, Tốt 1, Tốt qua sông 2.','Pháo mạnh khi bàn còn đông quân vì dễ có ngòi. Mã mạnh dần khi bàn thoáng.','Bật “Quân bị dọa” trong vài ván đầu.']],
    ['Các hình chiếu hết','Nhận ra cách phối hợp quân để bắt Tướng.',['Song Xa: hai Xe thay nhau chiếu trên hai đường liền nhau.','Pháo trùng: hai Pháo cùng một đường, Pháo trước làm ngòi cho Pháo sau.','Mã hậu Pháo: Mã khóa lối tránh của Tướng, Pháo đứng sau dùng Mã làm ngòi để chiếu.']],
    ['Ra quân','Có thế vững sau khoảng 8 nước.',['Cầm Đỏ: đưa một Pháo vào cột giữa nhắm Tốt đầu, đưa Mã ra, rồi đưa Xe ra cột thoáng.','Cầm Đen gặp Pháo đầu: đưa Mã lên giữ Tốt đầu. Hai Mã cùng giữ là thế Bình phong Mã.','Hai Xe nên ra sớm. Đừng đi Tốt nhiều ở đầu ván.']],
    ['Tấn công và giữ nhà','Biết lúc nào công, lúc nào thủ.',['Công cần ít nhất hai, ba quân phối hợp, một quân lẻ thường không đủ.','Giữ đủ Sĩ và Tượng khi đối phương còn Xe hoặc nhiều quân mạnh.','Tướng ở cột trống cũng là một quân chặn: Tướng bên kia không vào cột đó được.']],
    ['Cuối ván','Dùng ít quân mà vẫn thắng.',['Tốt qua sông rất quý, đừng cho xuống hàng cuối quá sớm vì Tốt không lùi được.','Đưa Tướng ra chiếm cột giữa để hỗ trợ.','Nhớ: đối phương hết nước đi là mình thắng, khác với cờ vua.']]] },
caro: {
  luat: [
    ['Cách chơi',['Hai người lần lượt đặt quân X và O vào ô trống. X đi trước.','Bàn 3 × 3: ba quân thẳng hàng là thắng.','Bàn 6 × 6: bốn quân thẳng hàng là thắng.','Bàn 10 × 10 và 15 × 15: năm quân thẳng hàng là thắng. Hàng có thể ngang, dọc hoặc chéo.','Kín bàn mà chưa ai thắng thì hòa.']],
    ['Luật chặn hai đầu',['Nhiều nơi chơi thêm luật này: đúng năm quân thẳng hàng nhưng bị đối phương chặn cả hai đầu thì chưa thắng.','Bàn 10 và 15 có nút bật luật này. Mép bàn không tính là bị chặn. Mỗi nhà chơi một khác, nên thống nhất trước khi chơi.']],
    ['Mẹo',['Hàng có ba quân, hai đầu trống (bàn chơi năm quân) là phải chặn ngay.','Nước hay là nước vừa chặn đối phương vừa nối hàng của mình.','Tạo hai hàng cùng lúc thì đối phương chỉ chặn được một.']]],
  hoc: [
    ['Bàn 3 × 3 không thua','Đi đúng thì không bao giờ thua.',['Đi trước: chọn góc hoặc ô giữa.','Đi sau: đối phương vào góc thì mình vào giữa, đối phương vào giữa thì mình vào góc.','Thứ tự nghĩ mỗi nước: thắng được không, phải chặn không, tạo được hai đường không.']],
    ['Ba trống và bốn','Biết lúc nào bắt buộc phải chặn.',['Ba quân liền, hai đầu trống: phải chặn ngay, trừ khi mình đang có bốn quân.','Bốn quân mà còn một đầu trống: đối phương buộc phải chặn. Đây là nước ép.','Bốn quân liền, hai đầu đều trống: không chặn kịp nữa.']],
    ['Nước đôi','Một nước tạo hai mối đe dọa.',['Đặt quân ở chỗ hai hàng của mình cắt nhau.','Kiểu mạnh là vừa thành bốn vừa thành ba trống: đối phương chặn bốn thì mình thành bốn trống hai đầu.','Dùng nước ép để kéo đối phương tới chỗ mình muốn, nhưng đừng ép khi chưa tính ra kết quả.']],
    ['Bàn lớn và luật chặn hai đầu','Vừa công vừa thủ trong ván dài.',['Mỗi nước nên vừa chặn vừa nối hàng của mình.','Bật luật chặn hai đầu: hàng năm bị kẹp hai đầu chưa thắng, nên phải tính cả hai đầu hàng.','Dùng Đi lại để thử hướng khác ở nước đã đi sai.']]] },
sudo: {
  luat: [
    ['Cách chơi',['Bàn 4 × 4 dùng số 1 đến 4, bàn 6 × 6 dùng số 1 đến 6, bàn 9 × 9 dùng số 1 đến 9.','Mỗi hàng ngang, mỗi cột dọc và mỗi khối viền đậm phải có đủ các số, không số nào lặp lại.','Mọi đề trong app chỉ có một lời giải và luôn giải được bằng suy luận, không phải đoán.']],
    ['Hai cách nghĩ đầu tiên',['Nhìn theo ô: hàng, cột và khối của ô này đã có những số nào? Còn thiếu đúng một số thì điền.','Nhìn theo số: trong khối này, số 5 còn đặt được vào đâu? Chỉ còn một chỗ thì điền.']],
    ['Nút trên bàn',['Bút chì: ghi nháp các số có thể đúng vào góc ô.','Gợi ý: bấm lần đầu app chỉ chỗ cần nhìn, bấm lần nữa mới điền giúp.','Báo sai: bật thì số sai hiện đỏ ngay, tắt thì app chỉ báo khi bị trùng.']]],
  hoc: [
    ['Quét theo số','Điền được ô chắc chắn mà không cần ghi nháp.',['Chọn một số đã xuất hiện nhiều, ví dụ số 5.','Trong từng khối chưa có số 5, bỏ các hàng và cột đã có số 5. Còn đúng một ô thì điền.','Làm lần lượt từ 1 đến 9, xong lại quay vòng.']],
    ['Nhìn theo ô','Tìm ô chỉ còn một khả năng.',['Chọn hàng, cột hoặc khối gần đầy, liệt kê số còn thiếu.','Với mỗi ô trống, loại các số đã có ở hai nhóm còn lại.','Bí thì bấm Gợi ý một lần: app chỉ chỗ cần nhìn, chưa điền.']],
    ['Cặp đôi và khối, hàng','Loại trừ bằng ghi nháp.',['Dùng Bút chì ghi các số có thể vào ô còn hai, ba khả năng.','Cặp đôi: hai ô cùng một hàng chỉ còn đúng hai số giống nhau, thì xóa hai số đó khỏi các ô khác của hàng. Cột và khối cũng vậy.','Khối và hàng: trong một khối, số 7 chỉ còn nằm trên một hàng, thì xóa số 7 khỏi phần còn lại của hàng đó.']]] },
covay: {
  luat: [
    ['Mục tiêu',['Vây được nhiều đất hơn đối phương. Đen đi trước, lần lượt mỗi bên đặt một quân lên giao điểm trống.','Quân đã đặt thì đứng yên, chỉ bị nhấc ra khi bị bắt.']],
    ['Khí và bắt quân',['Khí là các điểm trống nằm sát quân theo hàng ngang và hàng dọc. Các quân cùng màu đứng liền nhau là một nhóm, dùng chung khí.','Nhóm hết khí thì bị bắt, nhấc khỏi bàn.','Không được đặt quân vào chỗ làm nhóm của mình hết khí, trừ khi nước đó bắt được quân đối phương.']],
    ['Cấm lặp lại (ko)',['Không được đi nước làm bàn cờ trở lại đúng một thế đã có. Thường gặp khi hai bên bắt qua bắt lại một quân: phải đi chỗ khác một nước rồi mới được bắt lại.']],
    ['Kết thúc và tính điểm',['Thấy không còn gì để đi thì bấm Bỏ lượt. Hai bên bỏ lượt liền nhau là hết ván.','Điểm là số quân còn trên bàn cộng số điểm trống mình vây được. Trắng được cộng thêm 6,5 điểm ở bàn 9 và 7,5 điểm ở bàn 13, 19 vì đi sau.','Quân chết là quân nằm trong đất đối phương mà không sống nổi. App đoán sẵn quân chết, bạn bấm vào nhóm quân để sửa rồi mới chốt điểm.','App theo cách tính của luật Trung Quốc. Cách của Nhật đếm khác nhưng kết quả thường lệch không quá một điểm.']]],
  hoc: [
    ['Hai mắt thì sống','Biết nhóm nào an toàn, nhóm nào chết.',['Mắt là điểm trống được quân mình vây kín.','Nhóm có hai mắt riêng biệt thì không thể bị bắt, vì đối phương không lấp được cả hai cùng lúc.','Nhóm chỉ có một mắt và bị vây kín thì sẽ chết.']],
    ['Góc, cạnh, rồi giữa','Chọn chỗ đi đầu ván.',['Vây đất ở góc tốn ít quân nhất, rồi tới cạnh, giữa bàn tốn nhiều nhất.','Bàn 9 × 9: đi quanh hàng thứ ba hoặc ngay giữa bàn. Bàn 13 và 19: đi góc trước, ở hàng thứ ba hoặc thứ tư.']],
    ['Nối và cắt','Giữ quân mình liền nhau, tách quân đối phương.',['Nhóm lớn nhiều khí thì khó bị bắt, hai nhóm nhỏ rời nhau thì dễ bị ép.','Trước khi đi, nhìn xem nhóm nào của mình chỉ còn hai khí.','Quân chỉ còn một khí mà chạy không thoát thì bỏ, đừng cứu thêm.']],
    ['Lúc nào bỏ lượt','Biết ván đã xong.',['Khi mọi ranh giới đã kín, đi thêm vào đất mình chỉ làm mất công.','Đặt quân vào đất đối phương mà không tạo được hai mắt thì quân đó cũng chết.']]] }
};
/* Cách đi từng quân: quân, tên, ô đứng, quân địch để ăn, quân cản, lời tả. Cờ vua ô 0 = a8, cờ tướng điểm 0 = góc trên trái */
window.BAICO_QUAN = {
  vua: [
    [4,'Xe',35,[11],[38],'Đi thẳng ngang hoặc dọc, bao xa cũng được. Không nhảy qua quân khác.'],
    [3,'Tượng',35,[14],[53],'Đi chéo, bao xa cũng được. Suốt ván chỉ ở một màu ô.'],
    [5,'Hậu',35,[11],[38],'Đi như Xe cộng Tượng. Là quân mạnh nhất.'],
    [2,'Mã',35,[20],[34,36,43],'Đi hình chữ L: hai bước thẳng rồi một bước ngang. Là quân duy nhất nhảy qua được quân khác.'],
    [6,'Vua',35,[26],[],'Đi mọi hướng, mỗi lần một ô. Không được đi vào ô bị tấn công.'],
    [1,'Tốt',51,[42,44],[],'Đi thẳng một ô, lần đầu được đi hai ô. Ăn chéo một ô về phía trước. Không đi lùi.']],
  tuong: [
    [4,'Xe',49,[22],[46],'Đi thẳng ngang hoặc dọc, bao xa cũng được. Không nhảy qua quân khác.'],
    [2,'Mã',49,[30],[50],'Một bước thẳng rồi một bước chéo ra ngoài. Quân đứng sát bên phải làm Mã mất hai hướng bên đó.'],
    [5,'Pháo',58,[13],[31],'Đi như Xe. Khi ăn phải nhảy qua đúng một quân làm ngòi.'],
    [3,'Tượng',67,[],[57],'Đi chéo đúng hai ô, không qua sông. Có quân ở giữa đường chéo thì hướng đó bị cản.'],
    [7,'Sĩ',76,[],[],'Đi chéo một bước, không ra khỏi cung.'],
    [6,'Tướng',76,[],[],'Đi thẳng một bước, không ra khỏi cung. Không được đứng nhìn thẳng mặt Tướng bên kia.'],
    [1,'Tốt',40,[31],[],'Đi thẳng từng bước. Tốt này đã qua sông nên đi ngang được. Không đi lùi.']]
};
/* Chiếu hết trong một nước, bên Trắng hoặc Đỏ đi: thế cờ | nước đúng, bài nào cũng chỉ có một đáp án */
window.BAICO_BAI = {
  vua: '3Q4/8/2P5/8/k1K5/8/8/8|d8a8 2Q5/k2K4/4R3/8/8/7P/8/8|e6a6 Q7/7k/8/4K1Q1/8/8/6P1/8|a8g8 7Q/1k6/3K4/Q7/8/8/8/b7|h8a8 7k/4Q3/7P/3PK3/8/8/8/8|e7g7 8/7R/8/4KBk1/8/8/2P2P2/8|f2f4 8/8/k1K5/2BP4/1R6/8/5P2/8|b4a4 5k2/8/5K2/8/7R/8/PP3P2/8|h4h8 5Q2/k7/1RK5/8/3B4/P7/8/8|f8b8 8/8/8/p1Q5/8/5KPk/1P6/8|c5h5 8/8/8/8/7P/8/2P2KPk/4Q3|e1g1 8/8/5R2/6P1/kPK5/P7/6P1/8|f6a6 2k5/3R4/1PN5/8/4K3/8/P4P2/8|d7c7 8/1R1R4/8/4P3/6P1/1K5P/8/1k6|d7d1 5k2/8/5K2/8/8/2P3QP/PP6/8|g3b8 Q7/7k/5Q2/4K3/8/5p2/1P3P2/8|a8h8 2k5/8/3Q1R2/8/2B1K1P1/7P/5P2/8|c4a6 8/2R5/2Q5/k7/2p5/P1K5/2P2P2/8|c7a7 7R/k7/2Q5/3K4/7p/7P/2P3P1/8|h8a8 5R2/4K2k/8/2P2P2/3B4/7P/6P1/8|f8h8 2Q5/5k2/R7/4B1K1/5P2/7P/6P1/8|a6a7 8/3RB3/8/P3R3/k7/8/2P4P/1K6|d7d4 7Q/R4N2/P3k3/8/7p/4K3/7P/8|h8e5 1k6/R7/8/1PQ5/3K4/7P/1PP5/8|c5c7 2k5/7Q/p2K4/P7/6P1/8/1P3P2/8|h7c7 8/2p4R/2P5/8/3K4/6P1/3Q1PP1/k7|h7h1 8/8/8/2kNK3/P7/1R5P/1P3PP1/8|b3c3 6k1/8/8/7Q/3B4/3K4/2P2PPP/4R3|e1e8 8/R7/7k/4K3/P4P2/3B3P/1P4P1/8|a7h7 5k2/R7/p2R4/4Pp2/5P2/6KP/8/8|d6d8 3Q4/R7/6k1/1P2K3/p6P/P7/6P1/8|d8g5 7Q/R7/8/1P6/4K3/P6P/2R2P2/1k6|h8b2 2k5/8/1ppQ4/8/7P/K4PP1/2P1B3/7R|e2a6 4r3/8/3p4/3N3k/2P3R1/P2KBp2/1P3P1P/8|d5f6 6Q1/8/2P1p2k/4Pp2/1B1P1P2/3K4/1P2Q3/3b4|b4f8 8/p1p5/1b3B2/k7/8/1P1Q3p/1PP1KPPP/8|f6c3'.split(' '),
  tuong: '5k3/4P4/4P4/6c2/5N3/9/3p5/9/9/4K4|f6g8 5R3/3k5/2N6/9/9/9/9/r3B4/4A4/3AK4|f10d10 4kr3/3P2R2/9/9/9/9/9/B3BA3/5K3/3p5|g9e9 4k4/4a4/4R1N2/9/9/2B6/9/2r6/4A4/3K1A3|e8e9 3R5/9/5k3/4P2P1/9/9/9/4B4/4A4/4KAB2|d10f10 4R4/9/3k5/9/3N5/9/3N5/4B4/4A4/4KAB2|e10d10 1R7/3k5/4P4/c2P5/9/9/9/3AB3B/4A4/4K4|d7d8 5a3/4ak3/4N4/9/4N4/9/p8/3AB4/9/3AK4|e8g7 3k5/9/3P1R3/9/4N4/9/9/1r2B3B/4A4/3AK4|f8f10 9/9/b4k3/2N6/5r3/9/5R3/4B4/4A4/3AK1B2|f4f6 3k5/4P4/4R4/5P3/6b2/4C4/2r6/4B4/4A4/4K4|e8d8 5R3/9/3kr4/4N2P1/9/9/9/4B4/4A4/4KAB2|f10d10 3R5/3P5/4bk3/9/6b2/9/4C4/4B4/4A4/3AK4|d10f10 2b6/5k3/3R5/3N3r1/9/9/9/4B4/4A4/3AK1B2|d8f8 3k5/4P4/3PP4/6P2/4cN3/9/9/4B4/4A4/3K1A3|d8d9 5ab2/4a4/4k4/1N1N1R3/9/4C4/r8/3p5/9/4K4|d7c9 3aC2R1/9/5k3/4P4/9/9/2pr1p3/9/4A4/3AK4|h10f10 C3ka3/c2R5/9/9/4N4/5p3/9/4B4/4A1n2/2BK5|e6f8 5R3/9/3Nk4/8P/9/4C2n1/2P6/4B4/4A4/2BAK4|d8e6 2b2R3/3k5/8n/5N3/4N1b2/9/9/4B4/4A4/2B1KA3|e6c7 3ak4/4a4/9/3N5/5R3/5p3/5p3/4B4/4A1r2/2B1K4|d7c9 8R/5k3/3aP3b/5N3/9/9/3r5/4B4/4A4/2B1KA3|f7h8 3k2b2/5P3/3a5/2N1NP3/8c/9/4C4/4B3B/9/4K4|c7b9 3aka3/4c4/4R4/2NP5/4P3p/7C1/9/9/4K4/1r7|h5h10 2bk1a3/4a4/5N3/4R4/9/9/9/4B2C1/4Ac3/4KAB2|h3h10 3k1N3/9/b8/p8/5P2C/P3R4/8P/4B4/9/3AK1B2|i6i10 3a1k3/4a4/4RN3/9/9/9/P3N2p1/R3C4/4A4/2BAK4|e3f3 2b4C1/4a1n1c/3kb4/2N1P4/4P4/9/9/B3BA3/9/3AK4|e7d7 3ak4/2C1a4/N8/8p/P3R4/8P/4P4/9/4A1r2/2B1KA3|c9c10 1N1k2b2/4a4/9/C1P6/7r1/8P/P8/9/9/RNBAKA3|a7a10 4ka3/3ca4/9/3N1P3/3nN1C2/9/9/B6nB/4A4/4KA3|g6g10 4Ra3/2C1a4/4bk3/1PP3P2/9/5r3/4p1P2/4B4/4A4/2B1K4|g7g8 2bak1P2/4a4/9/P6Cp/3c5/4R4/8P/B3B4/9/3AKA3|h7h10 3ak1b2/2C1a4/4P4/2N6/4R4/4P4/6P2/4B4/3rA4/2BAK4|c9c10 3a1a3/2C3R2/3kb4/p3P1cN1/6b2/P8/9/4B4/4A4/2BAK4|e7d7 2bk1P3/2r6/3a5/p1N1p4/2P3p2/P4R3/9/4C4/9/2BAK1B2|f10e10'.split(' ')
};
