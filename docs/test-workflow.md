# Cài đặt và chạy HW06

## Môi trường

- Node.js 24.16.0, Newman 6.2.3 và Newman HTML Extra 1.23.1.
- Runner sao chép hai tệp backend từ checkout SUT đã ghim, giới hạn bind ở loopback và ghi header MSSV lúc nhận request. SQLite được khởi tạo mới trong thư mục tạm khi server boot.
- Mỗi case dùng tài khoản hoặc đơn fixture độc lập. Giá và SKU lấy từ catalog đã seed. Dữ liệu fixture là tổng hợp. Credential được tạo ngẫu nhiên mỗi run.

[Commit SUT](https://github.com/tkob-team/eshop-sut/tree/de0f48f5b40939692e7029943295d44788f617ea)

## Chạy trên Windows

Chạy từ root repo bài nộp. Lệnh cài sqlite3 thủ công cần khi npm chặn lifecycle script hoặc thiếu binding.

```powershell
$sut = 'D:/Cache/Temp/hw06-eshop-sut'
git clone --no-checkout https://github.com/tkob-team/eshop-sut.git $sut
git -C $sut checkout --detach de0f48f5b40939692e7029943295d44788f617ea
npm --prefix (Join-Path $sut 'backend') ci
npm --prefix (Join-Path $sut 'backend/node_modules/sqlite3') run install
npm ci
npm run check
$env:HW06_TEMP = 'D:/Cache/Temp'
node scripts/run-suite.mjs --sut $sut --mode upstream --out results/local/upstream
node scripts/run-suite.mjs --sut $sut --mode reference --out results/local/reference
node scripts/run-suite.mjs --sut $sut --mode data --out results/local/data
```

| Mode | Mục đích |
| --- | --- |
| upstream | Đối chiếu hành vi SUT gốc |
| reference | CI chạy cùng bộ 120 ca với các bản vá nghiệp vụ và bảo mật trong bản sao tạm |
| data | Một request login lặp theo ba dòng JSON, đếm riêng với 120 ca |

Runner thoát khác 0 nếu API assertion, SQLite assertion, header hoặc kiểm đếm sai. Trên mốc hiện tại, `upstream` thoát 1 vì 12 ca fail thuộc 8 nhóm lỗi đã xác minh. HTML ẩn request/response body và header. JSON lưu Case ID, HTTP status, expected, kết quả assertion và header MSSV. JUnit phản ánh assertion trong collection. Các assertion đọc SQLite xuất hiện trong JSON của runner.

## Postman Collection Runner

Giữ server ở terminal riêng và lấy đường dẫn private environment runner in ra.

```powershell
node scripts/run-suite.mjs --sut $sut --mode upstream --serve
```

1. Import [collection chính](../postman/hw06-eshop.postman_collection.json) hoặc [collection data-driven](../postman/hw06-login-data.postman_collection.json) vào Postman.
2. Import private environment được runner tạo, chọn environment đó và mở Console. Với mode data-driven, chọn [data file](../data/login-iterations.json) trong Collection Runner.
3. Gửi mục A01 hoặc chạy data-driven collection. Ghi dòng HW06 PRE, header trên request và hostname. Dừng runner bằng Ctrl+C. Giữ private environment trong runtime tạm.
4. Tạo runtime mới khi chạy lại full collection để reset trạng thái.

Các tính năng đã thực thi bằng Newman gồm collection v2.1, folder theo Pool, environment và variables, script pre-request/post-response, JSON schema assertions, request hỗ trợ từ script, data-driven iteration, JUnit và HTML. Desktop Workspace, Monitor và Mock Server chưa có bằng chứng vận hành. Monitor cloud cần môi trường phù hợp với SUT.
