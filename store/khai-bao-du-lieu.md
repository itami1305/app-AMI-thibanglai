# Trả lời các bảng khai báo

Soạn theo code ngày 17/12/2026. Thêm tính năng thu thập dữ liệu mới thì phải sửa cả bảng này, trang chính sách bảo mật và khai báo trên cửa hàng.

## Google Play: Data safety

- Có thu thập dữ liệu: **Có**. Mã hóa khi truyền: **Có** (chỉ đúng khi máy chủ chạy HTTPS).
- Có cách yêu cầu xóa dữ liệu: **Có**, điền địa chỉ `/xoa-tai-khoan`.
- Tạo tài khoản bằng: **tên đăng nhập (số điện thoại) và mật khẩu**.
- Chia sẻ với bên thứ ba: ứng dụng không gửi dữ liệu cho mạng quảng cáo hay phân tích. Trường đào tạo và giáo viên có xem thông tin học viên; **người phụ trách pháp lý của AMI cần chốt** phần này là "chia sẻ" hay trường là đơn vị xử lý thay AMI.

| Loại dữ liệu | Nguồn trong app | Bắt buộc | Mục đích |
| --- | --- | --- | --- |
| Tên, số điện thoại | Đăng ký, yêu cầu tư vấn, hồ sơ | Có | Chức năng, quản lý tài khoản |
| Email, địa chỉ | Hồ sơ | Không | Chức năng |
| Mã người dùng | Tài khoản | Có | Chức năng, quản lý tài khoản |
| Thông tin cá nhân khác (ngày sinh, CCCD) | Hồ sơ học viên | Có | Chức năng |
| Thông tin tài chính khác (học phí, lịch sử đóng) | Màn học phí | Có | Chức năng |
| Thông tin sức khỏe (giấy khám sức khỏe) | Tải giấy tờ | Không | Chức năng |
| Ảnh; tệp và tài liệu | Tải giấy tờ | Không | Chức năng |
| Nội dung khác do người dùng tạo (đánh giá, ghi chú) | Đánh giá buổi học | Không | Chức năng |
| Hoạt động trong ứng dụng (kết quả ôn tập, thi thử) | Ôn tập | Không | Chức năng |
| Nhật ký sự cố, chẩn đoán | `client-logs` | Có | Phân tích lỗi |

Không thu thập: vị trí, danh bạ, tin nhắn, lịch, micro, mã quảng cáo.

## Google Play: các khai báo khác

| Mục | Trả lời |
| --- | --- |
| Ads | Không có quảng cáo |
| App access | Một phần cần đăng nhập: nhập tài khoản thử học viên và giáo viên |
| Target audience | Chọn 16-17 và 18 trở lên, không chọn nhóm trẻ em |
| Content rating (IARC) | Danh mục tham khảo/giáo dục; mọi câu về bạo lực, tình dục, chất cấm, cờ bạc: Không. Người dùng có trao đổi nội dung: Có (nhận xét buổi học gửi cho giáo viên, AMI kiểm duyệt) |
| Government apps | Không phải ứng dụng của cơ quan nhà nước |
| Financial features | Không có |
| Health apps | Không phải ứng dụng sức khỏe |
| Advertising ID | Không dùng |

## App Store: App Privacy

Chọn "Yes, we collect data". Mọi loại dưới đây: **Linked to the user: Yes; Used for tracking: No; mục đích: App Functionality**.

- Contact Info: Name, Email Address, Phone Number, Physical Address
- Health & Fitness: Health (giấy khám sức khỏe)
- Financial Info: Other Financial Info (tình trạng học phí)
- User Content: Photos or Videos, Other User Content
- Identifiers: User ID
- Usage Data: Product Interaction (kết quả ôn tập)
- Diagnostics: Crash Data, Other Diagnostic Data
- Other Data: Other Data Types (ngày sinh, CCCD)

## App Store: các khai báo khác

| Mục | Trả lời |
| --- | --- |
| Export compliance | Đã khai sẵn trong `app.json` (`usesNonExemptEncryption: false`): chỉ dùng HTTPS của hệ điều hành |
| Age rating | Trả lời "None/No" cho nội dung nhạy cảm. Có nội dung do người dùng tạo (nhận xét buổi học) |
| Content rights | Có nội dung của bên thứ ba (bộ câu hỏi, video YouTube): AMI cần chắc mình có quyền sử dụng |
| Thiết bị | Chỉ iPhone |
