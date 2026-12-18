# Đưa app lên Google Play và App Store

Làm từ trên xuống. Phần A chặn mọi bước sau.

## A. Việc chỉ AMI làm được

- [ ] **Máy chủ và tên miền HTTPS.** Ngày 16/12/2026 tên miền `amidithibanglai.vn` chưa tồn tại trên DNS. Cần tên miền thật, chứng chỉ HTTPS và Laravel bản mới nhất (`migrate --force`, cron chạy `schedule:run`). Email `hotro@amidithibanglai.vn` cũng phải nhận được thư vì nó nằm trên trang xóa tài khoản.
- [ ] **Google Play Console** (25 USD, một lần). Nên đăng ký loại *Tổ chức*, cần mã D-U-N-S. Tài khoản cá nhân tạo sau 13/11/2023 phải thử nghiệm kín với ít nhất 12 người trong 14 ngày liên tục rồi mới được phát hành.
- [ ] **Apple Developer Program** (99 USD mỗi năm), loại *Organization*, cũng cần D-U-N-S.
- [ ] **Tài khoản Expo** (expo.dev) để build trên máy chủ của Expo. Không cần máy Mac.
- [ ] **Chốt mã ứng dụng `vn.com.thibanglai.ami`.** Đã tải bản đầu tiên lên thì không đổi được nữa.
- [ ] **Duyệt nội dung pháp lý**: trang `/chinh-sach-bao-mat`, `/xoa-tai-khoan` (có cam kết xử lý trong 30 ngày) và [khai-bao-du-lieu.md](khai-bao-du-lieu.md).
- [ ] **Tạo hai tài khoản thử trên máy chủ thật** cho người duyệt, trong trang admin: một học viên đã ghi danh, một giáo viên đã duyệt, có sẵn vài ca dạy để đặt. Không chạy `AppDemoSeeder` trên máy chủ thật.

## B. Nội dung cần sửa trước khi gửi duyệt

Người duyệt thường từ chối app có nội dung tạm hoặc nút chưa hoạt động.

- [ ] Giá khóa học đang ghi "(giá minh họa)".
- [ ] Nút "Báo cáo xe" ở trang giáo viên chỉ báo "chưa được hỗ trợ".
- [ ] Video "Sắp ra mắt" ở trang chủ: nhập mã YouTube hoặc ẩn trong admin.
- [ ] Số liệu trang chủ "180.000+ học viên", "68%", "63 sân tập": phải chứng minh được. Danh sách trường hiện chỉ có 2 trường.
- [ ] Nhãn "Bộ 600 câu hỏi – Cục CSGT" dễ bị hiểu là app của cơ quan nhà nước. Nên thêm dòng miễn trừ trong app hoặc đổi nhãn.
- [ ] Hotline `0987.666.666` và địa chỉ văn phòng: xác nhận là số và địa chỉ thật.

## C. Cài đặt một lần

Điền tên miền vào `eas.json`, mục `build.base.env.EXPO_PUBLIC_API_URL`, ví dụ `https://tenmien.vn` (không có dấu `/` cuối). Sau đó, trong thư mục `app-mobile`:

```powershell
npm install -g eas-cli
```

```powershell
eas login
```

```powershell
$env:EAS_NO_VCS="1"; eas init
```

`eas init` tự thêm mã dự án vào `app.json`. Kiểm tra máy chủ đã sẵn sàng:

```powershell
npm run release:check
```

## D. Thử trên máy thật

```powershell
npm run release:preview
```

Lệnh trả về đường dẫn tải APK cho điện thoại Android. Thử đủ: ôn tập, thi thử, đăng nhập hai vai trò, đặt lịch, tải giấy tờ, gọi điện, mở bản đồ, đổi mật khẩu, xóa tài khoản (dùng tài khoản thử).

## E. Google Play

```powershell
npm run release:android
```

1. Khi được hỏi khóa ký, chọn để EAS tạo và giữ. **Tải một bản sao lưu** bằng `eas credentials`.
2. Play Console → Create app. Tên, ngôn ngữ và mô tả lấy ở [noi-dung-cua-hang.md](noi-dung-cua-hang.md), hình ở `anh/google-play/`.
3. App content: trả lời theo [khai-bao-du-lieu.md](khai-bao-du-lieu.md).
4. Testing → Internal testing → tải file `.aab` của EAS lên bằng tay. Lần đầu phải làm tay.
5. Cài từ kênh thử, kiểm tra rồi chuyển sang Closed testing (nếu là tài khoản cá nhân) hoặc Production.

Các lần sau có thể dùng `eas submit -p android --profile production` (bản tải lên ở kênh nội bộ, dạng nháp).

## F. App Store

```powershell
npm run release:ios
```

1. Đăng nhập Apple ID khi EAS hỏi; EAS tự tạo chứng chỉ và mã ứng dụng.
2. App Store Connect → My Apps → New App, chọn mã `vn.com.thibanglai.ami`.
3. Tải bản build lên:

```powershell
eas submit -p ios --profile production
```

4. Cài qua TestFlight trên iPhone thật và thử như mục D.
5. Điền nội dung, hình ở `anh/app-store/`, App Privacy, tài khoản thử, rồi Submit for Review.

## G. Các lần cập nhật

Tăng `version` trong `app.json`. Số build do EAS tự tăng. Muốn buộc người dùng cập nhật, đổi "App: phiên bản thấp nhất được dùng" trong admin **sau khi** bản mới đã có trên cả hai cửa hàng.

## Về ảnh chụp màn hình

Ảnh trong `anh/` chụp từ bản web của chính app, đúng kích thước yêu cầu; bốn màn học viên dùng dữ liệu mẫu. Nên chụp lại trên máy thật nếu giao diện đổi. Ảnh "6-truong-thi" có tên trường thật: cần trường đồng ý, nếu không thì bỏ ảnh này. Ảnh 1 đến 5 chụp ngày 18/12/2026; ảnh 6 chụp ngày 16/12/2026 và không có bản iPad vì danh sách trường đang có trường thử. Khi chụp lại thì làm lại mọi khổ, ảnh header, ảnh search results và ảnh bìa Google Play.

## Nguồn quy định (đọc ngày 16/12/2026)

- [Google Play: yêu cầu API 36](https://developer.android.com/google/play/requirements/target-sdk), app đang dùng 36
- [Google Play: xóa tài khoản](https://support.google.com/googleplay/android-developer/answer/13327111)
- [Google Play: 12 người thử nghiệm](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Google Play: hình ảnh](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Apple: yêu cầu SDK iOS 26](https://developer.apple.com/news/upcoming-requirements/), ảnh build Expo 55 dùng [Xcode 26.2](https://docs.expo.dev/build-reference/infrastructure.md)
- [Apple: quy định duyệt app](https://developer.apple.com/app-store/review/guidelines/)
- [Apple: kích thước ảnh](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications) và [ảnh header, search results](https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications) (đọc ngày 18/12/2026)
