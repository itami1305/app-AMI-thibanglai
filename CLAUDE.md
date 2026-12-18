# App AMI (Drive Master): quy ước và checklist

Một app React Native có hai chế độ **Học viên** và **Giáo viên**, dùng Expo SDK 55 + TypeScript + expo-router.
Dữ liệu và cấu hình lấy từ Laravel admin ở `../AMI-di-thi-bang-lai`.

## 1. Yêu cầu bắt buộc

1. **Checklist** (mục 7): làm xong và **test thành công** một tính năng nhỏ thì đổi `☐` thành `✔`. Khi mọi tính năng nhỏ đã `✔` thì tích tính năng lớn. Chưa test thì không tích; ghi rõ cách đã test hoặc phần còn thiếu.
2. **API / cấu hình**: app cần gì thì tự tạo API và màn cấu hình trong `../AMI-di-thi-bang-lai`. Phải đọc và theo `CLAUDE.md` của thư mục đó.
3. **Giao diện** tách component dùng chung, không viết một trang quá dài. File trong `src/app` chỉ ghép các khối và gọi dữ liệu, mục tiêu dưới 150 dòng. Khối lặp lại từ 2 lần thì đưa vào `src/components`.
   - **Modal** (bảng trượt, hộp xác nhận, popup): mỗi modal là một file riêng trong `src/components`, không viết nội dung modal thẳng trong file màn hình ở `src/app`, kể cả khi chỉ một màn dùng. Tìm modal sẵn có để dùng lại trước khi tạo mới. Khung chung duy nhất là `components/ui/sheet.tsx`, câu hỏi xác nhận thì gọi `components/ui/confirm-sheet.tsx` (được gọi thẳng trong màn); không import `Modal` của React Native ở nơi khác.
   - **Nút lưu / gửi của form** luôn cố định dưới đáy màn hoặc đáy bảng trượt: bọc nút bằng `components/ui/form-footer.tsx` (`<FormFooter errors={save.errors}>`), không đặt nút trong phần cuộn.
4. **Lỗi** chỉ đi qua `src/services/errors.ts`: hiển thị cho người dùng và ghi log. Không tự gọi `Alert`, không `console.log` lỗi, không nuốt lỗi bằng `catch {}` rỗng.
5. **Web Laravel local luôn ở cổng 8300**, khai trong `.env` của hai bên (`APP_URL`, `SERVER_PORT` phía Laravel; `EXPO_PUBLIC_API_URL` phía app). Không ghi cứng cổng trong code.
   - **Chỉ dùng 8300, kể cả khi test**, chạy thử hay chụp màn hình. Không mở Laravel ở cổng khác (8301, 8000...), không truyền `--port` khác, không ghi đè `SERVER_PORT` / `APP_URL` bằng biến môi trường hay script.
   - Không tạo file `.env*.local` hoặc cách nào khác để trỏ app sang cổng khác.
   - 8300 đang chạy thì dùng lại; chưa chạy thì mở đúng 8300. Cổng bị chương trình khác chiếm thì báo người dùng, không tự đổi cổng.
   - Cần database hoặc dữ liệu thử riêng thì **dừng lại hỏi người dùng trước**; không tự dựng server thứ hai, không tự ghi dữ liệu mẫu vào MySQL. Test tự động (`php artisan test`) không cần server nên vẫn chạy bình thường.
6. **API phải xử lý ngoại lệ** và trả đúng mẫu ở mục 4, qua controller chung `ApiController`.
7. **Giao diện đã chốt là `mau-1.html`** (bản chạy được: `http://localhost:8300/demo-app/mau-1.html`, CSS và JS ở `../AMI-di-thi-bang-lai/public/demo-app`). Không tự đổi bố cục, màu, chữ. Màn chưa có trong mẫu thì ghép từ component sẵn có.
8. **Tính năng tham khảo** `https://dungthu.trungtamsathach.vn/`: chỉ xem quy trình, **không copy UI, không sửa dữ liệu trên đó**. Tóm tắt ở `../AMI-di-thi-bang-lai/docs/luong-he-thong-protek.txt`.

## 2. Chạy dự án

```powershell
# Laravel: cần PHP 8.3 trở lên. PHP mặc định trên máy này là 8.0 nên phải gọi đúng đường dẫn.
cd ..\AMI-di-thi-bang-lai
D:\ChuongNV\Source\Xampp8.3.27\php\php.exe artisan migrate --force
D:\ChuongNV\Source\Xampp8.3.27\php\php.exe artisan serve --host=0.0.0.0    # cổng 8300 lấy từ SERVER_PORT trong .env

# App
cd ..\app-mobile
npm install
npm start          # quét QR bằng Expo Go / bấm a (Android) / w (web)
npm run check      # typecheck + lint + test, chạy trước khi tích checklist
```

**Dữ liệu mẫu để thử app:** đặt `APP_DEMO_PASSWORD` (từ 8 ký tự) trong `.env` của Laravel rồi chạy
`artisan db:seed --class=AppDemoSeeder --force`. Tài khoản mẫu: học viên `0900000001`, giáo viên dạy `0900000002`, giáo viên điều hành `0900000004`, mật khẩu là giá trị vừa đặt.
Không chạy trên máy chủ thật.

Lần đầu tải code về: sao chép `.env.example` thành `.env`. Bản web (`npm run web`) chỉ để phát triển; Laravel chỉ cho phép nguồn khai ở `APP_CORS_ORIGINS`.

`EXPO_PUBLIC_API_URL=http://localhost:8300` dùng được cho mọi nơi khi dev: `src/config/env.ts` tự đổi `localhost`
thành IP của máy chạy Metro khi app chạy trên điện thoại hoặc máy ảo. Laravel phải chạy với `--host=0.0.0.0`.

## 3. Cấu trúc

```text
src/
  app/            Màn hình theo expo-router: guest/, login, register, student/, teacher/
  components/ui/      Nút, thẻ, ô nhập, badge, thanh tiến độ, bảng trượt, icon... không biết nghiệp vụ
  components/layout/  Khung màn, header, thanh tab, trạng thái tải / lỗi / rỗng
  components/<nhóm>/  Khối nghiệp vụ: auth, guest, student, teacher
  services/       errors (lỗi + log), api (HTTP), storage, auth
  api/            Hàm gọi endpoint và kiểu dữ liệu, chia theo nhóm
  hooks/          useApi (tải dữ liệu), useAction (gửi dữ liệu)
  theme/          Màu, cỡ chữ, hàm rs() quy đổi từ bản thiết kế 390px
  utils/          Định dạng ngày, tiền, kiểm tra dữ liệu nhập
```

- Kích thước lấy từ mẫu: `1rem = 10` đơn vị, viết `rs(16)` cho `1.6rem`.
- Khách: `guestTheme`, màu `#ad0909`, font Be Vietnam Pro, bố cục theo bản mobile của website chứ không theo `mau-1.html`.
- Học viên: màu `#ffb100`, font Inter. Giáo viên: màu `#c72628`, font Roboto. Lấy qua `useRoleTheme()`, không ghi mã màu trong màn hình.
- Mọi màn tải dữ liệu phải có đủ 4 trạng thái: đang tải, lỗi (có nút thử lại), rỗng, có dữ liệu. Dùng `<AsyncView>`.

## 4. API

Tiền tố `/v1/app`, xác thực bằng token cá nhân (Sanctum). **Không đưa `API_KEY` của `/v1/*` vào app**: khóa đó chỉ dành cho máy chủ.

```jsonc
// Thành công
{ "data": {}, "message": "Đã đặt lịch." /* hoặc null */, "meta": {} }
// Lỗi: HTTP status đúng nghĩa
{ "error": { "code": "session_full", "message": "Ca này đã đủ người.", "details": {}, "request_id": "01..." } }
```

- Controller kế thừa `App\Http\Controllers\Api\ApiController`; bọc thân hàm bằng `attempt()`, trả bằng `success()` / `created()` / `paginated()`.
- Lỗi nghiệp vụ: `throw new ApiException($status, 'ma_loi', 'Thông báo tiếng Việt')`. Lỗi lạ tự thành 500 và được ghi log kèm `request_id`.
- Mã dùng chung: `401 unauthenticated`, `403 forbidden` / `teacher_not_approved` / `account_locked`, `404 not_found`, `409` xung đột, `422 validation_failed`, `429 rate_limited`, `500 internal_error`, `503 database_unavailable`.
- Token học viên không gọi được API giáo viên và ngược lại. Mọi truy vấn lọc theo chủ tài khoản.
- Không trả đường dẫn ảnh tuyệt đối (máy ảo không hiểu `localhost`), trả đường dẫn tương đối.
- Thao tác tranh chấp (đặt chỗ, xác nhận) chạy trong transaction có khóa dòng.

## 5. Xử lý lỗi trong app

`src/services/errors.ts` là nơi duy nhất: đổi mọi lỗi về `AppError` (mã, thông báo tiếng Việt, `requestId`), hiện toast,
lưu hàng đợi trên máy và gửi lên `POST /v1/app/client-logs`. Admin xem ở **App di động → Nhật ký lỗi app**.

- Lỗi mạng, 5xx và lỗi JS: hiển thị và ghi log. Lỗi 4xx do người dùng (sai dữ liệu, hết chỗ): chỉ hiển thị.
- 401: xóa phiên, về màn đăng nhập.
- Không đưa mật khẩu, token, số điện thoại, CCCD vào log.

## 6. Quy tắc nghiệp vụ đang áp dụng

Nguồn: `../AMI-di-thi-bang-lai/docs/ke-hoach-trien-khai-nghiep-vu-ami.md`.

- **Khách** dùng API công khai `/v1/app/guest/*`, không cần token, không ghi database (trừ yêu cầu tư vấn, nguồn `app`). Đáp án chỉ trả sau khi chọn hoặc nộp bài.
- Học viên **không tự đăng ký**; admin tạo tài khoản từ hồ sơ. Giáo viên tự đăng ký, đăng nhập được ngay, **chưa duyệt thì không khai ca, không xem học viên**.
- Giáo viên có hai vai trò (`teachers.position`): **giáo viên dạy** và **giáo viên điều hành** của một trường. Tự đăng ký hoặc admin thêm đều là giáo viên dạy. Tài khoản điều hành **tự tạo theo trường** (`SchoolManagerAccounts`) khi admin thêm, duyệt, nhập Excel hoặc lưu trường đang hoạt động mà chưa có; số đăng nhập là số điện thoại trường, mật khẩu ngẫu nhiên chỉ hiện cho admin một lần.
- Giáo viên điều hành vẫn dạy được, và trong trường mình: sửa liên hệ, địa chỉ, cơ sở vật chất; tạo khóa; duyệt giáo viên dạy. Tên, loại, giấy phép trường chỉ admin sửa. Người admin đã từ chối thì điều hành không duyệt lại được. **Giáo viên dạy chỉ xem** thông tin trường mình (`GET /teacher/school`, `can_manage: false`), không sửa được.
- **Trang web cho giáo viên** `/giao-vien` (Laravel, `routes/teacher.php`) dùng chung tài khoản, mật khẩu và quyền với app: điều hành quản lý trường, khóa, giáo viên, học viên; giáo viên dạy chỉ xem. Nghiệp vụ của điều hành nằm ở `App\Services\App\SchoolManagement`, API và web cùng gọi; sửa ở đó, không viết riêng cho từng bên.
- Khóa đào tạo (`training_courses`) do giáo viên điều hành khai; admin chỉ **chọn** khóa khi ghi danh, theo đúng trường và hạng. Không ghi danh vào nơi chỉ sát hạch.
- Form khóa theo **Báo cáo đăng ký khóa đào tạo lái xe** (Mẫu số 01 Phụ lục III, Thông tư 14/2025/TT-BXD, sửa bởi 17/2026/TT-BXD, bản hợp nhất 27/VBHN-BXD). Danh sách hạng đào tạo khai tại `App\Enums\TrainingProgram`; khối lượng, số ngày tối đa, hạn gửi báo cáo nằm trong bộ quy định (xem dòng dưới), app lấy qua `programs` của `/teacher/school`. Mã khóa: 5 số mã cơ sở + K + 2 số năm + 4 số thứ tự (Phụ lục XXVII); khóa cũ giữ được mã cũ. Không ghi số ngày, số giờ trong app. Form còn có phần Kế hoạch đào tạo (Mẫu số 03: ngày kiểm tra, số giáo viên, số xe, giờ tối thiểu) và lịch hiện cho học viên; chỉ bắt buộc mã, tên, hạng, trạng thái, khai giảng, bế giảng, số học viên. Khóa nháp, đã kết thúc, đã hủy tự ngừng nhận học viên. Ngày chốt khóa không hiện cho học viên.
- **Quy định đào tạo** nằm trong bảng `training_rule_sets` theo ngày hiệu lực, sửa tại Admin → App học viên → Quy định đào tạo. Luật đổi thì **nhân bản bộ cũ, sửa, ban hành**; không sửa code hay migration cũ. Bộ đã ban hành bị khóa. Hồ sơ giữ **bản chụp định mức** (`enrollments.requirements`) theo ngày khai giảng của khóa, luật mới không đổi hồ sơ cũ; chuyển hàng loạt phải có lý do.
- Xét khối lượng chỉ ở `App\Services\App\TrainingVolume`: Đủ, Chờ đối chiếu (giáo viên ghi đủ nhưng chưa có số chính thức), Sắp đủ (từ 85%, theo chỉ tiêu thấp nhất), Chưa đủ. App vẽ theo danh sách `parts` máy chủ gửi, không viết riêng cho từng chỉ tiêu.
- **Các mốc khóa học** của học viên do `StudentProgress::milestones()` dựng từ lịch khóa giáo viên điều hành khai, định mức trong hồ sơ và kỳ thi; mốc chưa có dữ liệu thì không hiện. App chỉ vẽ danh sách nhận được.
- Chỉ tiêu của trường không được thấp hơn luật. Số chính thức phải kèm ngày đối chiếu và nguồn. "Ôn câu hỏi" không phải giờ lý thuyết.
- Chưa đủ khối lượng thì không xếp thi được (`app_exam_block_volume`, tắt thì chỉ cảnh báo); admin bỏ qua được nhưng phải ghi lý do. Buổi dạy quá 4 giờ, quá 10 giờ/ngày hoặc trên 80 km/h phải xác nhận lại mới lưu.
- **Việc cần làm** trên trang chủ giáo viên do `App\Services\App\TeacherTasks` tính từ dữ liệu hiện tại: mỗi việc có hướng dẫn và nút mở thẳng màn xử lý, xử lý xong thì tự mất. Thêm loại việc thì thêm ở đó, app không phải sửa.
- **Chương trình đào tạo tự chốt**: theo khóa, hoặc theo hạng khi hạng chỉ có một chương trình. Chỉ hạng B (tự động / cơ khí), C1 và nâng hạng mới phải chọn. Khóa được chọn hạng đào tạo thì học viên trong khóa còn thiếu được chốt theo.
- Ghi danh hoặc chuyển học viên vào trường thì giáo viên điều hành nhận thông báo. Điều hành chỉ **bổ sung** khóa, chương trình còn thiếu; đã đủ thì admin mới đổi được.
- Giáo viên xếp thẳng học viên vào ca (khỏi chờ đặt): giáo viên dạy thấy học viên cùng trường đúng hạng mình dạy (tên, hạng, khóa, giờ lý thuyết), điều hành thấy cả trường kèm số điện thoại. Một người vướng thì cả nhóm dừng, báo tên và lý do.
- Lớp lý thuyết tối đa 100 chỗ (loại khác 5), điểm danh một lần cho cả lớp, không ghi km, không trừ vào số buổi trong gói.
- Học viên chỉ đặt ca của giáo viên thuộc trường mình ghi danh, trong định mức buổi. Giáo viên xác nhận lượt đặt.
- Kết quả buổi dạy lưu thành từng bản, sửa phải có lý do, không ghi đè. Km/giờ giáo viên ghi **không phải** số DAT chính thức.
- Giáo viên không thấy tên người đánh giá. Chưa lập học phí hoặc còn nợ học phí thì không xếp được lịch thi.
- **Lập học phí** ngay khi tạo hồ sơ từ lead (hoặc nút "Lập học phí" cho hồ sơ chưa có), chỉ qua `App\Services\App\StudentTuition`: lấy giá gói đã bán hoặc giá thỏa thuận, giảm giá là khoản âm có lý do, tổng các đợt bằng số phải đóng. Chưa có khoản phải đóng là "Chưa lập học phí", không phải "Không nợ".

**Giá trị tạm, chờ AMI chốt** (đổi trong admin hoặc tại chỗ ghi chú, không phải quyết định cuối):

| Mục | Đang dùng |
| --- | --- |
| Lượt chờ xác nhận | Có giữ chỗ, không tự hết hạn |
| Hạn đánh giá buổi học | 7 ngày, mỗi buổi một lần |
| Thưởng đánh giá | Từ 4 sao, 20.000đ (cấu hình trong admin) |
| Kỳ thi do giáo viên tạo | Chờ admin duyệt |
| Phần trăm khóa học | Trung bình các chỉ tiêu có định mức, tính trên mức phải đạt |
| Số chỗ tối đa lớp lý thuyết | 100 (`TrainingType::maxSeats()`) |
| Tỷ lệ giờ cabin phải đạt | 100%, luật không nêu tỷ lệ |
| Bộ Thông tư 14/2025 (khóa trước 01/7/2026) | Số liệu từ bản đăng lại, cần đối chiếu bản gốc |

## 7. Checklist tính năng

Ký hiệu: `✔` đã làm và test thành công · `☐` chưa xong. Dòng `◐` là làm được một phần, ghi rõ phần thiếu.

**Cách đã test (16/12/2026):** API bằng PHPUnit (`tests/Feature/App`, 35 test đạt); app bằng `npm run check` (15 test) và thao tác thật trên bản web khổ 390×844 và 360×740 với Laravel chạy dữ liệu mẫu; bản Android và iOS đóng gói JS thành công (`expo export`). **Chưa chạy trên máy ảo hay điện thoại thật** nên các mục cần phần cứng để `◐`.

### ✔ Nền tảng
- ✔ Dự án Expo 55, TypeScript, expo-router, lint, test
- ✔ Theme theo `mau-1.html`, component dùng chung, 4 trạng thái tải dữ liệu
- ✔ Service lỗi chung: thông báo, hàng đợi, gửi log về admin, che dữ liệu nhạy cảm
- ✔ Mất mạng: báo lỗi, thử lại được, log gửi bù khi có mạng
- ✔ API controller chung, đúng mẫu thành công / lỗi, có `request_id`
- ✔ Chế độ bảo trì và phiên bản tối thiểu từ admin

### ◐ Khách (chưa đăng nhập)
Đã test 16/12/2026: API bằng PHPUnit (`tests/Feature/App/GuestTest.php`), `npm run check`, thao tác trên bản web khổ 390×844 và 360×740.
- ✔ Lần đầu mở app vào trang khách (`src/app/guest`); máy đã từng đăng nhập thì vào màn đăng nhập, có nút về trang chủ
- ✔ Giao diện theo bản mobile của website: thanh đầu, thanh đỏ dưới, menu có thêm "Đăng nhập"
- ✔ Trang chủ, khóa học và gói, lịch thi, trường thi theo tỉnh, mẹo thi, câu điểm liệt, liên hệ
- ✔ Ôn câu hỏi và thi thử theo hạng, không lưu trên máy chủ; thoát giữa chừng vào lại làm tiếp
- ◐ Gửi yêu cầu tư vấn: API đã test bằng PHPUnit, trên màn hình mới thử phần báo lỗi nhập, chưa bấm gửi thật
- ☐ Đăng ký trường đối tác: website có, app chưa làm

### ◐ Tài khoản
- ✔ Chọn vai trò, đăng nhập, đăng xuất, giữ phiên, hết phiên thì về đăng nhập
- ✔ Chặn màn sai vai trò hoặc chưa đăng nhập
- ✔ Giáo viên đăng ký, màn chờ duyệt, vào được sau khi duyệt
- ✔ Đổi mật khẩu; quên mật khẩu hướng dẫn gọi hotline
- ✔ Xóa tài khoản trong app (`DELETE /v1/app/me`) và link chính sách bảo mật, bắt buộc với hai cửa hàng. Test bằng PHPUnit (`AccountDeletionTest`), jest và bản web khổ 390×844 với API giả lập (16/12/2026)
- ✔ Banner màn đăng nhập đổi trong Admin → Website (`app_login_banner`); chưa tải được thì dùng ảnh có sẵn trong app. Test bằng PHPUnit và bản web khổ 390×844
- ◐ Vân tay / Face ID: đã viết, cần thử trên điện thoại thật
- ☐ Đăng nhập Apple / Google: cần tài khoản nhà phát triển và khóa OAuth; nút đang báo "chưa được hỗ trợ"

### ✔ Học viên: trang chủ và đặt lịch
- ✔ Trang chủ: tiến độ, buổi sắp tới, lối tắt
- ✔ Chọn ngày, giờ, xem giáo viên và xe, đặt lịch; chặn trùng giờ, hết chỗ, quá định mức
- ✔ Danh sách, chi tiết buổi học, hủy trong hạn
- ✔ Xem kết quả buổi, đánh giá giáo viên

### ✔ Học viên: ôn tập
- ✔ Ôn 600 câu: tất cả, chưa làm, câu sai, điểm liệt, theo chương
- ✔ Thi thử: đồng hồ, lưu bài khi thoát, làm tiếp, tự nộp khi hết giờ
- ✔ Chấm điểm trên máy chủ, xem lại bài, lịch sử
- ✔ Mẹo sa hình; video hiện "Sắp có" đến khi admin nhập mã YouTube

### ✔ Học viên: tiến độ và hồ sơ
- ✔ Tiến độ từng phần, các mốc, nhật ký DAT
- ✔ Khối lượng đào tạo theo danh sách máy chủ gửi, kèm mức phải đạt và phần còn thiếu. Test bằng PHPUnit (`TrainingRulesTest`), jest và bản web khổ 390×844 với API giả lập (17/12/2026)
- ✔ Hồ sơ, sửa liên hệ, tải và xem trạng thái giấy tờ
- ✔ Lịch thi và kết quả
- ✔ Học phí, đợt đóng, lịch sử, thông tin chuyển khoản

### ◐ Giáo viên
- ✔ Trang lịch dạy: số liệu, ca đang diễn ra, ca tiếp theo
- ✔ Ca dạy theo ngày, khai ca, chặn trùng giờ, hủy ca có lý do
- ✔ Xác nhận / từ chối lượt đặt, kết thúc ca
- ✔ Ghi kết quả, sửa có lý do, lịch sử ghi
- ✔ Việc cần làm kèm hướng dẫn và nút xử lý; xếp học viên vào ca; lớp lý thuyết và điểm danh cả lớp. Test bằng PHPUnit (`TeacherTasksTest`), jest và bản web khổ 390×844 với API giả lập (17/12/2026)
- ✔ Điều hành: thông báo khi có học viên mới, danh sách học viên của trường, bổ sung khóa và chương trình còn thiếu. Test như dòng trên; chưa thử bằng tài khoản thật
- ✔ Hỏi lại khi số giờ, km bất thường. Test bằng PHPUnit và bản web khổ 390×844 với API giả lập (17/12/2026)
- ✔ Danh sách, tìm kiếm, tiến độ học viên
- ✔ Đánh giá, thưởng, báo đánh giá không đúng
- ✔ Đề xuất kỳ sát hạch, xếp học viên (kiểm tra điều kiện)
- ✔ Hồ sơ, xe phụ trách
- ✔ Tab "Trường" thay "Cá Nhân" ở thanh dưới: giáo viên dạy chỉ xem, điều hành có thêm nút quản lý; hồ sơ cá nhân mở từ ảnh đại diện hoặc menu. Test bằng PHPUnit và bản web khổ 390×844 với API giả lập (16/12/2026)
- ◐ Điều hành trường: thông tin trường, khóa, duyệt giáo viên. API đã test bằng PHPUnit, app qua `npm run check`; form khóa (đủ trường theo Mẫu 01, 03) đã thao tác tạo và mở sửa trên bản web khổ 390×844 với API giả lập (16/12/2026); **chưa thử với tài khoản thật, các màn còn lại chưa thao tác**
- ◐ Trang web quản trị `/giao-vien`. Test bằng PHPUnit (`TeacherWebTest`) và xem trang kết xuất khổ 1280, 390 với dữ liệu giả (17/12/2026); **chưa đăng nhập thử bằng tài khoản thật**
- ☐ Báo cáo xe: trong mẫu chỉ là nút chờ, chưa có quy trình nghiệp vụ; nút đang báo "chưa được hỗ trợ"

### ◐ Thông báo
- ✔ Thông báo trong app, số chưa đọc, đánh dấu đã đọc, mở đúng màn
- ✔ Nhắc lịch tự động: lệnh `app:send-reminders`, cần bật scheduler của Laravel
- ☐ Thông báo đẩy khi app đóng: cần khóa FCM / APNs

### ✔ Admin Laravel (nhóm "App di động")
- ✔ Tài khoản app, ghi danh, giấy tờ, học phí của học viên
- ✔ Duyệt giáo viên, ca học, đánh giá, kỳ thi và kết quả
- ✔ Cấu hình app, nhật ký lỗi app
- ✔ Quy định đào tạo: nhân bản, sửa nháp, so sánh, ban hành, chuyển học viên, hồ sơ cần rà soát; bảng khối lượng trong hồ sơ. Test bằng PHPUnit và xem trang kết xuất khổ 1280, 390 (17/12/2026); chưa bấm thử bằng tài khoản admin thật

### ☐ Phát hành
- ◐ Icon và splash dùng `assets/150ppi/Asset1.png` (`icon.png`, `icon-adaptive.png`, `splash-logo.png`): cần build lại app để xem trên máy thật
- ✔ Trang web `/chinh-sach-bao-mat`, `/xoa-tai-khoan`: địa chỉ khai trong hồ sơ cửa hàng, không đổi. Test bằng PHPUnit và trình duyệt khổ 1280 và 390
- ◐ Bộ hồ sơ cửa hàng ở `store/` (bắt đầu từ `store/HUONG-DAN.md`), `eas.json`, lệnh `npm run release:*`: đã soạn, chờ tên miền, tài khoản cửa hàng và AMI duyệt nội dung
- ☐ Chạy thử trên máy Android và iPhone thật
- ☐ Máy chủ HTTPS công khai, đổi `EXPO_PUBLIC_API_URL`
- ☐ Đưa lên Google Play và App Store
