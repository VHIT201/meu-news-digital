# Tài liệu Test Cases cho chức năng Điền Form

Tài liệu này mô tả các kịch bản kiểm thử (test cases) cho hai chức năng điền form chính trong hệ thống: **Form Đăng Ký Tư Vấn** và **Form Đăng Nhập Admin**.

---

## 1. Form Đăng Ký Tư Vấn (Registration Form)
**Đường dẫn:** `/registration`

### 1.1. Kiểm thử Ràng buộc & Validation (Field Validation)

| ID | Trường dữ liệu | Hành động | Kết quả mong đợi |
|---|---|---|---|
| REG_01 | Tên doanh nghiệp | Để trống | Hiển thị lỗi: "Vui lòng nhập tên công ty/doanh nghiệp" |
| REG_02 | Tên doanh nghiệp | Nhập > 200 ký tự | Form ngăn chặn hoặc báo lỗi vượt quá số ký tự cho phép |
| REG_03 | Mã số thuế | Để trống | Hợp lệ (trường không bắt buộc) |
| REG_04 | Địa chỉ doanh nghiệp | Để trống | Hiển thị lỗi: "Vui lòng nhập địa chỉ doanh nghiệp" |
| REG_05 | Lĩnh vực hoạt động | Để trống | Hiển thị lỗi: "Vui lòng nhập lĩnh vực hoạt động" |
| REG_06 | Họ tên người liên hệ | Để trống | Hiển thị lỗi: "Vui lòng nhập họ tên người liên hệ" |
| REG_07 | Chức vụ | Để trống | Hiển thị lỗi: "Vui lòng nhập chức vụ" |
| REG_08 | Số điện thoại | Để trống | Hiển thị lỗi: "Vui lòng nhập số điện thoại" |
| REG_09 | Email | Để trống | Hiển thị lỗi: "Email không hợp lệ" |
| REG_10 | Email | Nhập sai định dạng (vd: test@abc) | Hiển thị lỗi: "Email không hợp lệ" |
| REG_11 | Mục tiêu triển khai | Không chọn mục nào | Hiển thị lỗi: "Vui lòng chọn ít nhất 1 mục tiêu" |
| REG_12 | Tính năng quan tâm | Không chọn mục nào | Hiển thị lỗi: "Vui lòng chọn ít nhất 1 tính năng" |
| REG_13 | Cam kết bảo mật | Không tích chọn | Hiển thị lỗi: "Bạn cần đồng ý với điều khoản này" |

### 1.2. Kiểm thử Chức năng (Functional Testing)

| ID | Kịch bản | Hành động | Kết quả mong đợi |
|---|---|---|---|
| REG_FUNC_01 | Gửi form thành công | Điền đầy đủ và đúng tất cả các trường bắt buộc và nhấn "Gửi yêu cầu tư vấn" | 1. Hiển thị trạng thái "Đang gửi yêu cầu..." <br> 2. Hiển thị màn hình thông báo "Đăng Ký Thành Công!" <br> 3. Hiển thị Toast thông báo thành công. |
| REG_FUNC_02 | Gửi thêm yêu cầu | Sau khi đăng ký thành công, nhấn "Đăng ký thêm" | Form được reset về trạng thái trống ban đầu để người dùng nhập lại. |
| REG_FUNC_03 | Quay về trang chủ | Sau khi đăng ký thành công, nhấn "Về trang chủ" | Chuyển hướng người dùng về trang `/`. |
| REG_FUNC_04 | Kiểm tra Loading state | Nhấn nút Submit | Nút Submit hiển thị icon loading và text "Đang gửi yêu cầu..." trong khi chờ xử lý. |

---

## 2. Form Đăng Nhập Admin (Login Form)
**Đường dẫn:** `/login`

### 2.1. Kiểm thử Ràng buộc & Validation

| ID | Trường dữ liệu | Hành động | Kết quả mong đợi |
|---|---|---|---|
| LOG_01 | Email | Để trống | Trình duyệt báo lỗi trường bắt buộc (HTML5 validation) |
| LOG_02 | Email | Nhập sai định dạng | Trình duyệt báo lỗi hoặc form không cho phép submit |
| LOG_03 | Mật khẩu | Để trống | Trình duyệt báo lỗi trường bắt buộc |

### 2.2. Kiểm thử Chức năng (Functional Testing)

| ID | Kịch bản | Hành động | Kết quả mong đợi |
|---|---|---|---|
| LOG_FUNC_01 | Đăng nhập thành công | Nhập đúng Email và Mật khẩu admin | 1. Hiển thị Toast "Đăng nhập thành công" <br> 2. Chuyển hướng về trang `/admin/tickets`. <br> 3. Lưu Access Token vào Cookie. |
| LOG_FUNC_02 | Đăng nhập sai mật khẩu | Nhập đúng Email nhưng sai Mật khẩu | Hiển thị Toast thông báo lỗi: "Email hoặc mật khẩu không chính xác" (hoặc lỗi từ server). |
| LOG_FUNC_03 | Tài khoản không tồn tại | Nhập Email chưa đăng ký | Hiển thị Toast thông báo lỗi tương ứng. |
| LOG_FUNC_04 | Kiểm tra Loading state | Nhấn nút "Đăng nhập" | Nút hiển thị icon loading và vô hiệu hóa click trong khi chờ API phản hồi. |

---

## 3. Kiểm thử Giao diện & Trải nghiệm (UI/UX Testing)

| ID | Kịch bản | Kết quả mong đợi |
|---|---|---|
| UI_01 | Kiểm tra Responsive | Form hiển thị tốt trên Mobile, Tablet và Desktop (không bị vỡ layout). |
| UI_02 | Kiểm tra Tab order | Người dùng có thể dùng phím `Tab` để di chuyển qua các field theo thứ tự logic. |
| UI_03 | Hiển thị thông báo lỗi | Các thông báo lỗi phải hiển thị ngay dưới field tương ứng với màu đỏ dễ nhận biết. |
| UI_04 | Focus state | Các input field thay đổi màu viền (vd: sang màu vàng/xanh) khi được focus. |
