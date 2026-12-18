# Nội dung điền vào cửa hàng

Chép nguyên văn từng khối. `<TÊN-MIỀN>` là địa chỉ HTTPS thật của web Laravel.

## Dùng chung

| Mục | Giá trị |
| --- | --- |
| Mã ứng dụng (cả hai bên) | `vn.com.thibanglai.ami` |
| Ngôn ngữ chính | Tiếng Việt |
| Danh mục | Giáo dục (Education) |
| Giá | Miễn phí, không có mua trong ứng dụng, không quảng cáo |
| Chính sách bảo mật | `https://<TÊN-MIỀN>/chinh-sach-bao-mat` |
| Trang xóa tài khoản | `https://<TÊN-MIỀN>/xoa-tai-khoan` |
| Trang hỗ trợ | `https://<TÊN-MIỀN>/lien-he` |

## Google Play

**Tên ứng dụng** (tối đa 30)

```text gp-ten
AMI đi thi bằng lái
```

**Mô tả ngắn** (tối đa 80)

```text gp-ngan
Ôn 600 câu lý thuyết, thi thử và đặt lịch tập lái xe cùng AMI.
```

**Mô tả đầy đủ** (tối đa 4000)

```text gp-day-du
AMI đi thi bằng lái giúp bạn ôn lý thuyết và theo dõi việc học lái xe ngay trên điện thoại.

DÙNG NGAY, KHÔNG CẦN TÀI KHOẢN
• Ôn câu hỏi lý thuyết theo hạng bằng, có đáp án sau mỗi câu
• Thi thử có tính giờ, chấm điểm và xem lại câu sai
• 60 câu điểm liệt, mẹo ghi nhớ
• Tra cứu trường đào tạo, lịch thi và khóa học
• Gửi yêu cầu tư vấn cho AMI

DÀNH CHO HỌC VIÊN ĐÃ GHI DANH
• Chọn ngày, giờ, giáo viên và đặt lịch tập xe
• Xem kết quả từng buổi và tiến độ khóa học
• Theo dõi học phí, lịch thi, giấy tờ hồ sơ
• Đánh giá giáo viên sau buổi học

DÀNH CHO GIÁO VIÊN
• Khai ca dạy, xác nhận học viên đặt lịch
• Ghi kết quả buổi dạy, xem tiến độ học viên
• Đề xuất kỳ sát hạch và xếp học viên dự thi

Tài khoản học viên do AMI cấp khi ghi danh. Giáo viên tự đăng ký và được trường hoặc AMI duyệt.

MIỄN TRỪ TRÁCH NHIỆM
Ứng dụng do đơn vị tư nhân phát triển, không đại diện cho cơ quan nhà nước và không phải ứng dụng của Cục Cảnh sát giao thông. Kết quả thi thử chỉ để luyện tập, không thay thế kỳ sát hạch chính thức.
Nguồn thông tin: Cổng thông tin Cục Cảnh sát giao thông https://www.csgt.vn và Cổng thông tin văn bản Chính phủ https://vanban.chinhphu.vn
```

Hình: `anh/google-play/` gồm `icon-512.png`, `anh-bia-1024x500.png` và 6 ảnh chụp màn hình.

## App Store

**Name** (tối đa 30)

```text as-ten
AMI đi thi bằng lái
```

**Subtitle** (tối đa 30)

```text as-phu-de
Ôn 600 câu và đặt lịch tập xe
```

**Promotional Text** (tối đa 170)

```text as-quang-ba
Ôn lý thuyết, thi thử có tính giờ và xem 60 câu điểm liệt mà không cần tài khoản. Học viên AMI đặt lịch tập xe và theo dõi tiến độ ngay trong ứng dụng.
```

**Keywords** (tối đa 100, ngăn bằng dấu phẩy)

```text as-tu-khoa
gplx,600 câu,thi thử,lý thuyết lái xe,điểm liệt,sa hình,ô tô,xe máy,học lái xe,biển báo,hạng B,A1
```

**Description**: dùng lại "Mô tả đầy đủ" của Google Play.

**Copyright**

```text as-ban-quyen
2026 Công ty TNHH MTV ĐẠI LONG - AMI
```

Hình trong `anh/app-store/` (icon đã nằm trong bản build, không phải tải riêng):

| Chỗ tải trong App Store Connect | File | Bắt buộc |
| --- | --- | --- |
| iPhone with Dynamic Island (medium display) | 6 ảnh 1206 × 2622 trong `iphone-1206x2622/` | Có, ít nhất 1 ảnh |
| iPhone with Dynamic Island (large display) | 6 ảnh 1320 × 2868 | Nên có |
| iPad 13-inch display | 5 ảnh 2064 × 2752 trong `ipad-2064x2752/` | Không, vì app chỉ khai chạy trên iPhone |
| Header and Search Results → Product page header | `header-3840x1646.png` | Không |
| Header and Search Results → Search results | `search-results-3840x2560.png` | Không |

Ảnh iPad chỉ bắt buộc khi đổi `ios.supportsTablet` trong `app.json` thành `true`. Từ tháng 4/2027, app build bằng SDK iOS 27.1 trở lên phải có thêm ảnh iPhone Duo.

**App Review Information → Notes** (điền tài khoản thử vào ô Sign-in; không ghi mật khẩu trong file này)

```text as-ghi-chu
The app is for driving-school students and instructors in Vietnam. Most study features (question practice, mock exams, school list, exam schedule) work without signing in.

Two demo accounts are provided. On the sign-in screen, first choose the role:
- Học viên (Student): phone number and password in the Sign-in fields above.
- Giáo viên (Instructor): phone number and password written below.

Student accounts are created by our staff when a person enrolls in a real-world driving course. Instructors can register inside the app and must be approved by their school.

Account deletion: open the menu, choose "Hồ sơ cá nhân" (Profile), scroll to the end and tap "Xóa tài khoản" (Delete account). It takes effect immediately.

The app has no in-app purchases. Tuition shown in the app is for in-person driving lessons consumed outside the app (guideline 3.1.3(e)). It is paid by bank transfer or at our office; the app only displays the status.

The app is a private product and does not represent any government agency.

Instructor demo account: [SỐ ĐIỆN THOẠI] / [MẬT KHẨU]
```
