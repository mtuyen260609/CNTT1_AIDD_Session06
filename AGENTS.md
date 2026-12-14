# Quy ước dự án

1. **Màu thương hiệu:** Màu chủ đạo là đỏ `#b3121b`, áp dụng cho tên ứng dụng `Đặt phòng họp`, mục điều hướng đang chọn (chữ đỏ, gạch chân đỏ) và các nút chính (`Đặt phòng này`, `Đặt phòng`).
2. **Định dạng ngày:** Mọi ngày hiển thị cho người dùng viết dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); trong SQLite và payload API vẫn giữ chuỗi ISO `YYYY-MM-DD` (ví dụ `2026-12-14`).
3. **Danh sách dạng thẻ:** Danh sách trên màn `Phòng họp` và màn `Lịch của tôi` đều trình bày dạng lưới thẻ (card grid), không dùng thẻ bảng `<table>`.
4. **Thanh điều hướng:** Thanh đầu trang gồm tên ứng dụng `Đặt phòng họp` và ba mục chuyển màn theo đúng thứ tự `Đặt phòng`, `Phòng họp`, `Lịch của tôi`.
5. **Màn "Phòng họp" theo `docs/design/rooms.png`:** Có hiển thị/chọn ngày (mặc định `14/12/2026`), mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: <n> người`, các khung giờ đang được đặt trong ngày (`HH:MM–HH:MM đã đặt`, chỉ tính lịch chưa hủy) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` chuyển sang màn `Đặt phòng` có chọn sẵn phòng đó.
6. **Hủy mềm bằng trạng thái:** Hủy lịch không xóa dòng trong bảng `bookings`, mà đổi trạng thái thành đã hủy (`status = 'cancelled'`) để cuối tháng đếm được số lịch bị hủy; khung giờ của lịch đã hủy không còn chặn đặt mới.
7. **Màn "Lịch của tôi" theo `docs/design/my-bookings.png`:** Hiển thị cả lịch `Đã đặt` (nhãn xanh nhạt, có nút viền đỏ `Hủy lịch`) lẫn lịch `Đã hủy` (nhãn xám nhạt, ẩn nút `Hủy lịch`).
8. **Xác nhận trước khi hủy:** Bấm `Hủy lịch` phải hiện bước hỏi xác nhận (`Chắc chắn hủy` / `Giữ lại`) trước khi gửi yêu cầu hủy, không hủy ngay ở lần bấm đầu.
9. **Ngôn ngữ, phạm vi và dữ liệu:** Toàn bộ chữ và thông báo trên giao diện bằng tiếng Việt; không có tính năng thêm, sửa, xóa phòng họp; không làm màn đăng nhập (chỉ dùng người dùng thử `Nam`); không chép dữ liệu giả từ mockup (như `Ôn tập sprint`) vào mã nguồn hay cơ sở dữ liệu.
