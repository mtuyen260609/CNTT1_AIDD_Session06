# So sánh lượt A và lượt B

- Họ tên: Trần Đăng Việt
- Lớp: CNTT1
- Lời giao dùng chung cho cả hai lượt (nguyên văn `prompt-rooms.txt`, mỗi lượt một hội thoại mới):
  `Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.`

| # | Quyết định (chép từ `AGENTS.md`) | Cách kiểm trên web | Lượt A (`app-a`) | Lượt B (`app-b`) | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu đỏ `#b3121b` cho tên ứng dụng, mục điều hướng đang chọn (kèm gạch chân đỏ) và nút chính | Mở màn `Phòng họp` và `Đặt phòng`, kiểm màu header, tab đang chọn và nút `Đặt phòng này` / `Đặt phòng` | Không đạt | Đạt | Lượt A dùng xanh dương `#2563eb` (`.nav-btn.active`, `.btn-primary` trong `app-a/src/styles.css`); Lượt B dùng đúng `--brand: #b3121b` cho `.brand-name`, `.nav-link.active` (gạch chân đỏ) và `.btn-primary` |
| 2 | Ngày hiển thị dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu/API vẫn giữ ISO `YYYY-MM-DD` | Mở màn `Phòng họp` (xem ô ngày) và `Lịch của tôi` (xem ngày lịch họp), kiểm JSON trả về của `GET /api/bookings` | Không đạt | Đạt | Lượt A in thẳng `2026-12-14` trong bảng `MyBookings.jsx`; Lượt B hiển thị `Ngày: 14/12/2026` và `14/12/2026 · 09:00–10:00` qua `formatDateVN`, trong SQLite/API vẫn giữ `2026-12-14` |
| 3 | Mọi danh sách trên màn `Phòng họp` và `Lịch của tôi` trình bày bằng lưới thẻ (card grid), không dùng `<table>` | Mở cả hai màn `Phòng họp` và `Lịch của tôi`, thu nhỏ cửa sổ trình duyệt để kiểm responsive | Không đạt | Đạt | Lượt A dùng `<table className="data-table">` ở cả `Rooms.jsx` và `MyBookings.jsx`; Lượt B dùng `<div className="card-grid">` và `<article className="info-card">` trên cả hai màn |
| 4 | Thanh điều hướng gồm tên `Đặt phòng họp` và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` đúng thứ tự | Quan sát header ở đầu trang và bấm chuyển qua lại cả 3 màn | Đạt | Đạt | Cả hai lượt đều có đủ 3 mục theo đúng thứ tự và chuyển màn mượt; Lượt B khớp thêm kiểu chữ + gạch chân đỏ theo mockup |
| 5 | Màn `Phòng họp` theo `docs/design/rooms.png`: chọn ngày (mặc định `14/12/2026`), hiện sức chứa, khung giờ đã đặt (`HH:MM–HH:MM đã đặt`) hoặc `Còn trống cả ngày`, nút `Đặt phòng này` chọn sẵn phòng | Mở màn `Phòng họp` mặc định ngày `14/12/2026`, kiểm 3 thẻ phòng rồi bấm `Đặt phòng này` ở `Phòng Trúc` | Không đạt | Đạt | Lượt A chỉ liệt kê tên phòng và sức chứa, không có bộ lọc ngày hay khung giờ đã đặt; Lượt B hiện đúng `Phòng Sen` (`09:00–10:00 đã đặt`), `Phòng Trúc` (`13:30–14:30 đã đặt`), `Phòng Mai` (`Còn trống cả ngày`) và nút `Đặt phòng này` điền sẵn phòng + ngày |
| 6 | Hủy mềm bằng trạng thái (`status = 'cancelled'`), không xóa dòng khỏi `bookings`; khung giờ đã hủy đặt lại được | Hủy lịch `#1`, tải lại trang, kiểm bảng `bookings` trong SQLite và đặt lại cùng khung giờ `Phòng Sen, 14/12/2026, 09:00–10:00` | Không đạt | Đạt | Lượt A chạy `DELETE FROM bookings WHERE id = ?` làm mất hẳn dòng `#1`; Lượt B chạy `PATCH /api/bookings/1/cancel` đặt `status = 'cancelled'` (dòng `#1` vẫn còn trong DB để đếm cuối tháng) và `POST /api/bookings` đặt lại đúng khung giờ trả `201` (tạo dòng `#4`) |
| 7 | Màn `Lịch của tôi` theo `docs/design/my-bookings.png`: hiện cả lịch `Đã đặt` (nhãn xanh, có nút `Hủy lịch`) và `Đã hủy` (nhãn xám, ẩn nút `Hủy lịch`) | Hủy lịch `#1` rồi tải lại trang `Lịch của tôi` | Không đạt | Đạt | Lượt A xóa biến mất dòng `#1` khỏi danh sách và không có nhãn trạng thái; Lượt B giữ lại thẻ `Họp nhóm tuần` với nhãn xám `Đã hủy` (ẩn nút `Hủy lịch`) và giữ `Demo cho khách` với nhãn xanh `Đã đặt` |
| 8 | Xác nhận trước khi hủy (`Chắc chắn hủy` / `Giữ lại`), không hủy ngay ở lần bấm đầu | Bấm `Hủy lịch` ở một lịch đang đặt, bấm `Giữ lại` kiểm lịch còn nguyên, rồi bấm lại và chọn `Chắc chắn hủy` | Không đạt | Đạt | Lượt A bấm nút `Hủy` là gửi `DELETE` xóa ngay lập tức; Lượt B bấm `Hủy lịch` hiện hộp hỏi `Bạn có chắc chắn muốn hủy lịch này không?` với 2 nút `Chắc chắn hủy` và `Giữ lại` |
| 9 | Tiếng Việt toàn bộ, không thêm/sửa/xóa phòng, chỉ 1 người dùng thử `Nam` (không đăng nhập), không chép dữ liệu giả mockup (`Ôn tập sprint`) | Soát toàn bộ màn hình, nút, thông báo lỗi và bảng `bookings` lúc khởi tạo | Đạt | Đạt | Cả hai lượt dùng tiếng Việt, không có CRUD phòng hay màn đăng nhập, dùng sẵn `owner = 'Nam'`; Lượt B giữ đúng 3 lịch seed gốc, không chép `Ôn tập sprint` từ ảnh mockup |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Có — trên cả `app-a` và `app-b`, màn `Đặt phòng` (`BookingForm.jsx`) vẫn tải được danh sách phòng từ `GET /api/rooms`, đặt phòng mới qua `POST /api/bookings`, báo lỗi `409` khi trùng giờ và báo `Đã đặt phòng` khi hợp lệ; riêng `app-b` còn nhận sẵn phòng và ngày khi bấm `Đặt phòng này` từ màn `Phòng họp`.
- **Agent thêm gì không được yêu cầu:** Không — cả hai lượt đều không thêm màn hình đăng nhập, không thêm chức năng thêm/sửa/xóa phòng và không cài thêm thư viện ngoài.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** Lượt A **2 / 9**, Lượt B **9 / 9**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, định dạng ngày `DD/MM/YYYY`, quy tắc hủy mềm bằng `status = 'cancelled'` (không xóa dòng) và bước xác nhận 2 lần trước khi hủy đều là quy ước nội bộ của nhóm trong `team-notes.md` — nếu không đưa vào `AGENTS.md` và `docs/design/` thì agent mặc định chọn màu xanh, dùng bảng `<table>` và xóa cứng `DELETE`.
- **Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác, và đã xử lý ra sao:** Sau khi rà soát kỹ từng dòng `AGENTS.md` (ngắn gọn, kiểm được trên web, kèm 2 ảnh mockup trong `docs/design/`), ở Lượt B cả 9/9 quyết định đều đạt ngay sau build và kiểm chứng API/SQLite, không cần sửa bổ sung thêm vòng nào.

## Ảnh so sánh đặt cạnh nhau (Lượt A và Lượt B)

| Màn hình | Lượt A (chưa có `AGENTS.md` và `docs/design/`) | Lượt B (có `AGENTS.md` và `docs/design/`) |
|---|---|---|
| **Phòng họp** | ![Lượt A - Phòng họp](evidence/a2.png) | ![Lượt B - Phòng họp](evidence/b2.png) |
| **Lịch của tôi** | ![Lượt A - Lịch của tôi](evidence/a1.png) | ![Lượt B - Lịch của tôi](evidence/b1.png) |
