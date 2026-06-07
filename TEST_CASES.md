# Tài liệu Test Cases cho chức năng Điền Form

Tài liệu này mô tả chi tiết các kịch bản kiểm thử cho chức năng điền form (Đăng ký và Đăng nhập) theo định dạng yêu cầu.

## 1. Form Đăng Ký Tư Vấn (Registration Form) - /registration

| ID | Test scenario | Title Bug | Pre-Condition | Data test | Test step | Expected Result | Actual Result | Sta 1 | Sta 2 | Priority | Severity | DEV | FE/BE | Tester | Date logged | EST |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| REG_01 | Kiểm tra bỏ trống Tên doanh nghiệp | N/A | Truy cập trang /registration | Để trống trường "Tên doanh nghiệp" | 1. Để trống Tên doanh nghiệp. 2. Điền các trường khác hợp lệ. 3. Nhấn Gửi. | Hiển thị lỗi: "Vui lòng nhập tên công ty/doanh nghiệp" | | | | High | Major | | FE | | 22/05/2024 | 5m |
| REG_02 | Kiểm tra độ dài Tên doanh nghiệp tối đa | N/A | Truy cập trang /registration | Chuỗi > 200 ký tự | 1. Nhập > 200 ký tự vào Tên doanh nghiệp. 2. Nhấn Gửi. | Báo lỗi hoặc không cho phép nhập quá 200 ký tự | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| REG_03 | Kiểm tra định dạng Email không hợp lệ | N/A | Truy cập trang /registration | "test@abc" | 1. Nhập "test@abc" vào trường Email. 2. Nhấn Gửi. | Hiển thị lỗi: "Email không hợp lệ" | | | | High | Major | | FE | | 22/05/2024 | 5m |
| REG_04 | Kiểm tra bỏ trống Số điện thoại | N/A | Truy cập trang /registration | Để trống trường "Số điện thoại" | 1. Để trống SĐT. 2. Nhấn Gửi. | Hiển thị lỗi: "Vui lòng nhập số điện thoại" | | | | High | Major | | FE | | 22/05/2024 | 5m |
| REG_05 | Kiểm tra chưa chọn Mục tiêu triển khai | N/A | Truy cập trang /registration | Không chọn checkbox nào | 1. Không chọn checkbox trong phần Mục tiêu. 2. Nhấn Gửi. | Hiển thị lỗi: "Vui lòng chọn ít nhất 1 mục tiêu" | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |
| REG_06 | Kiểm tra chưa đồng ý Cam kết bảo mật | N/A | Truy cập trang /registration | Không tích chọn checkbox cam kết | 1. Để trống checkbox cam kết. 2. Nhấn Gửi. | Hiển thị lỗi: "Bạn cần đồng ý với điều khoản này" | | | | High | Major | | FE | | 22/05/2024 | 5m |
| REG_07 | Gửi form thành công | N/A | Truy cập trang /registration | Dữ liệu hợp lệ đầy đủ | 1. Điền đầy đủ thông tin hợp lệ. 2. Nhấn Gửi yêu cầu tư vấn. | 1. Hiển thị thông báo Đăng ký thành công. 2. Reset form hoặc chuyển trạng thái thành công. | | | | High | Block | | FE/BE | | 22/05/2024 | 10m |
| REG_08 | Kiểm tra chức năng "Đăng ký thêm" | N/A | Đã đăng ký thành công | Click nút "Đăng ký thêm" | 1. Sau khi thành công, click "Đăng ký thêm". | Form được làm trống hoàn toàn để nhập mới. | | | | Low | Minor | | FE | | 22/05/2024 | 5m |

## 2. Form Đăng Nhập Admin (Login Form) - /login

| ID | Test scenario | Title Bug | Pre-Condition | Data test | Test step | Expected Result | Actual Result | Sta 1 | Sta 2 | Priority | Severity | DEV | FE/BE | Tester | Date logged | EST |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| LOG_01 | Kiểm tra bỏ trống Email/Password | N/A | Truy cập trang /login | Để trống input | 1. Để trống Email/Mật khẩu. 2. Nhấn Đăng nhập. | Trình duyệt hoặc hệ thống báo lỗi trường bắt buộc. | | | | High | Major | | FE | | 22/05/2024 | 5m |
| LOG_02 | Đăng nhập với thông tin sai | N/A | Truy cập trang /login | "wrong@email.com", "123456" | 1. Nhập email/pass không tồn tại. 2. Nhấn Đăng nhập. | Hiển thị thông báo lỗi: "Email hoặc mật khẩu không chính xác" | | | | High | Major | | FE/BE | | 22/05/2024 | 5m |
| LOG_03 | Đăng nhập thành công | N/A | Truy cập trang /login | Tài khoản admin hợp lệ | 1. Nhập đúng Email và Mật khẩu. 2. Nhấn Đăng nhập. | 1. Chuyển hướng sang Dashboard (/admin/tickets). 2. Toast thông báo thành công. | | | | High | Block | | FE/BE | | 22/05/2024 | 10m |
| LOG_04 | Kiểm tra trạng thái Loading khi Login | N/A | Truy cập trang /login | Tài khoản hợp lệ | 1. Nhấn nút Đăng nhập. | Nút hiển thị icon xoay (loading) và không cho click liên tục. | | | | Medium | Minor | | FE | | 22/05/2024 | 5m |

## 3. Kiểm thử Giao diện & Trải nghiệm (UI/UX)

| ID | Test scenario | Title Bug | Pre-Condition | Data test | Test step | Expected Result | Actual Result | Sta 1 | Sta 2 | Priority | Severity | DEV | FE/BE | Tester | Date logged | EST |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| UI_01 | Kiểm tra Responsive Mobile | N/A | Mở trình duyệt trên thiết bị di động | N/A | 1. Truy cập /registration bằng điện thoại. | Layout tự động co giãn, chữ không bị tràn, nút bấm dễ thao tác. | | | | High | Minor | | FE | | 22/05/2024 | 10m |
| UI_02 | Kiểm tra Tab order | N/A | Trang form bất kỳ | N/A | 1. Dùng phím Tab để di chuyển qua các trường. | Con trỏ di chuyển tuần tự từ trên xuống dưới, trái sang phải. | | | | Low | Minor | | FE | | 22/05/2024 | 5m |
