# Cá Nhân

App cá nhân cho một người dùng: nhắc việc, sinh nhật, sự kiện, kế hoạch, sổ tay và tiện ích.

Repo này chỉ có code, không chứa dữ liệu, mã bí mật hay link kết nối. Dữ liệu nằm trên máy và trong Google Sheet riêng của người dùng.

## Cài phần Google (một lần)

1. Mở https://script.google.com, tạo dự án mới, đặt tên Cá Nhân.
2. Xóa code có sẵn, dán toàn bộ `google/Code.gs`, bấm Lưu.
3. Chọn hàm `caiDat`, bấm Chạy, rồi cho phép truy cập Sheet, Lịch và tải tỷ giá.
4. Mở Nhật ký thực thi, chép **Mã bí mật**. Không gửi mã này cho ai.
5. Triển khai → Triển khai mới → Ứng dụng web. Thực thi bằng: **Tôi**. Người có quyền truy cập: **Bất kỳ ai**. Chép link kết thúc bằng `/exec`.
6. Trong app: Cài đặt → Nối Google, nhập link và mã.
7. Máy thứ hai: ở máy đầu bấm **Chép mã kết nối cho máy khác**, dán vào ô đầu tiên trên máy kia.

Khi `Code.gs` đổi: dán lại, Lưu, rồi Triển khai → Quản lý các tùy chọn triển khai → Sửa → Phiên bản mới. Link giữ nguyên.

Lộ mã thì chạy hàm `doiMaBiMat` và nhập mã mới trên từng máy.
