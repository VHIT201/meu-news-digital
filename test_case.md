# Tài liệu Test Cases tổng thể cho Trang Chủ (Homepage)

Tài liệu này bao gồm tất cả các kịch bản kiểm thử (Functional, UI/UX, SEO, Performance) cho toàn bộ Trang Chủ.

| ID | Test scenario | Title Bug | Pre-Condition | Data test | Test step | Expected Result | Actual Result | Sta 1 | Sta 2 | Priority | Severity | DEV | FE/BE | Tester | Date logged | EST |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **FUNCTIONAL** | | | | | | | | | | | | | | | | |
| HP_FUNC_01 | Kiểm tra form liên hệ thành công | N/A | Truy cập Homepage | "Nguyễn Văn A", "0912345678", "test@meu.com", "Yêu cầu tư vấn" | 1. Cuộn xuống phần Liên hệ. 2. Điền đầy đủ thông tin hợp lệ. 3. Nhấn "Gửi yêu cầu". | 1. Hiển thị trạng thái "Đang gửi...". 2. Hiển thị màn hình cảm ơn. 3. Gửi API thành công. | | | | High | Block | | FE/BE | | 22/05/2024 | 10m |
| HP_FUNC_02 | Kiểm tra form liên hệ thiếu trường bắt buộc | N/A | Truy cập Homepage | Để trống Họ tên hoặc SĐT | 1. Để trống trường bắt buộc. 2. Nhấn "Gửi yêu cầu". | Hiển thị Toast thông báo: "Vui lòng điền đầy đủ các trường bắt buộc (*)" | | | | High | Major | | FE | | 22/05/2024 | 5m |
| HP_FUNC_03 | Kiểm tra tính năng Xem chi tiết (Lightbox) | N/A | Cuộn đến phần "Hệ sinh thái" | N/A | 1. Click "Xem chi tiết" trên một hình ảnh hệ thống. | 1. Hiển thị Lightbox phóng to ảnh. 2. Background mờ đi. 3. Có nút X để đóng. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| HP_FUNC_04 | Kiểm tra link "Hồ sơ năng lực" | N/A | Cuộn đến phần "Về chúng tôi" | N/A | 1. Click vào nút "Hồ sơ năng lực". | Mở Tab mới dẫn đến file Google Drive chứa hồ sơ năng lực. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| HP_FUNC_05 | Kiểm tra Video iframe | N/A | Cuộn đến phần giới thiệu video | N/A | 1. Click nút Play trên video. | Video phát bình thường, âm thanh và hình ảnh rõ nét. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| HP_FUNC_06 | Kiểm tra Navigation Anchor links | N/A | Header hiển thị | N/A | 1. Click vào menu "Giải pháp" hoặc "Liên hệ". | Trang tự động cuộn (smooth scroll) đến đúng section tương ứng. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| **UI/UX** | | | | | | | | | | | | | | | | |
| HP_UI_01 | Kiểm tra Responsive Mobile | N/A | Mở trên trình duyệt điện thoại | N/A | 1. Kiểm tra layout các section. | 1. Menu chuyển sang dạng Mobile menu. 2. Các grid (3 cột) chuyển thành 1 cột. 3. Text không bị tràn. | | | | High | Major | | FE | | 22/05/2024 | 15m |
| HP_UI_02 | Kiểm tra Marquee Đối tác | N/A | Cuộn đến phần Đối tác | N/A | 1. Di chuột (Hover) vào dải logo đối tác. | 1. Dải logo tự động chạy vô hạn. 2. Khi hover, dải logo tạm dừng (pause). | | | | Low | Trivial | | FE | | 22/05/2024 | 5m |
| HP_UI_03 | Kiểm tra Hiệu ứng Animation | N/A | Tải trang lần đầu | N/A | 1. Cuộn trang từ trên xuống dưới. | Các section xuất hiện với hiệu ứng Fade-in/Slide-in mượt mà. | | | | Low | Trivial | | FE | | 22/05/2024 | 5m |
| HP_UI_04 | Kiểm tra Sticky Header | N/A | Homepage | N/A | 1. Cuộn trang xuống dưới. | Header giữ nguyên ở trên cùng (sticky) hoặc xuất hiện khi cuộn. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| **SEO & META** | | | | | | | | | | | | | | | | |
| HP_SEO_01 | Kiểm tra Metadata (Title/Description) | N/A | Trang chủ | N/A | 1. Xem mã nguồn (View Source) hoặc kiểm tra thẻ <head>. | Title và Description khớp với cấu hình trong `generateMetadata`. | | | | High | Minor | | FE | | 22/05/2024 | 5m |
| HP_SEO_02 | Kiểm tra Structured Data (JSON-LD) | N/A | Trang chủ | N/A | 1. Kiểm tra thẻ <script type="application/ld+json">. | Có chứa schema 'Organization' hợp lệ. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| **PERFORMANCE** | | | | | | | | | | | | | | | | |
| HP_PERF_01 | Kiểm tra Tốc độ tải trang (Lighthouse) | N/A | Môi trường production | N/A | 1. Chạy Google Lighthouse. | Điểm Performance > 80, SEO > 90. | | | | Medium | Major | | FE | | 22/05/2024 | 10m |
| HP_PERF_02 | Kiểm tra Tối ưu ảnh (Next/Image) | N/A | Homepage | N/A | 1. Kiểm tra định dạng ảnh khi tải. | Ảnh được phục vụ dưới dạng WebP hoặc AVIF qua Next/Image. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
