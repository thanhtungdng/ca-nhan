# Góc Riêng

App cá nhân cho một người dùng: nhắc việc, sinh nhật, sự kiện, kế hoạch, sổ tay và tiện ích.

Repo này chỉ có code, không chứa dữ liệu, mã bí mật hay link kết nối. Dữ liệu nằm trên máy và trong Google Sheet riêng của người dùng.

## Cài phần Google

Hai phần tách riêng để phần dữ liệu chỉ xin quyền với đúng một file Sheet.

**Phần 1, Dữ liệu (bắt buộc để đồng bộ):** tạo một Google Sheet mới, mở Tiện ích mở rộng → Apps Script ngay trong file đó, dán `google/1-DuLieu.gs`.

**Phần 2, Lịch nhắc:** tạo dự án ở https://script.google.com/create, dán `google/2-LichNhac.gs`. Vào Cài đặt dự án, bật hiện tệp kê khai `appsscript.json`, rồi dán `google/2-appsscript.json` vào tệp đó.

Với mỗi phần: Lưu, chạy hàm `caiDat`, cho phép, chép **Mã bí mật** trong Nhật ký thực thi. Sau đó Triển khai → Triển khai mới → Ứng dụng web, thực thi bằng **Tôi**, quyền truy cập **Bất kỳ ai**, chép link `/exec`. Nhập link và mã vào app: phần 1 ở **Nối Google**, phần 2 ở **Nối lịch nhắc**.

Máy thứ hai: ở máy đầu bấm **Chép mã kết nối cho máy khác**, dán vào ô đầu tiên trên máy kia.

Khi code đổi: dán lại, Lưu, rồi Triển khai → Quản lý các tùy chọn triển khai → Sửa → Phiên bản mới. Link giữ nguyên.

Lộ mã thì chạy hàm `doiMaBiMat` của phần đó và nhập mã mới trên từng máy.

Tỷ giá Vietcombank và giá xăng Petrolimex (chép từ webgia.com) do GitHub Actions lấy vài lần mỗi ngày, ghi vào nhánh `ty-gia`.

Mức thuế, giảm trừ, lương cơ sở, lương tối thiểu vùng nằm trong `LUAT` ở `xemtienich.js`, có văn bản mới thì sửa ở đó.

## Lấy từ app Gia Đình và Chi Tiêu

Ở Cài đặt, bấm **Nối** rồi nhập mã đang dùng để vào từng app. Góc Riêng chỉ gọi lệnh đọc có sẵn (`all` của Gia Đình; `init`, `summary` của Chi Tiêu), không phải sửa Apps Script. Mã và bản rút gọn chỉ nằm trên máy, không vào Google Sheet hay file sao lưu. Code ở `nguon.js`.

## Lấy từ Notion

Một chiều, chỉ đọc. Ở Cài đặt, bấm **Notion** rồi làm theo các bước để tạo kết nối chỉ có quyền Read content và dán API token. Trình duyệt gọi thẳng `api.notion.com`, không qua Apps Script. App tìm bảng và trang theo tên ghi ở đầu `notion.js`; đổi tên bên Notion thì sửa ở đó. Không ghi địa chỉ trang, nội dung hay mã Notion vào repo.

Mã chỉ nằm trên máy. Bản sao phần chữ (không có ảnh, tệp) nằm trong IndexedDB và trong Google Sheet với loại `nt`, không vào file sao lưu. Trang bị xóa bên Notion thì giữ bản cuối và ghi ngày xóa.

## Ngày lễ

Danh sách ngày lễ (`LE`) và kỳ nghỉ đã công bố (`NGHI`) nằm trong `vannien.js`. Mỗi năm, khi có thông báo lịch nghỉ, thêm một nhóm vào `NGHI`. Năm chưa có thì app chỉ tô đúng ngày lễ, chưa tính nghỉ bù.
