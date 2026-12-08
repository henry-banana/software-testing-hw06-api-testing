# Báo cáo lỗi HW06

SUT gốc `de0f48f5b40939692e7029943295d44788f617ea`, backend loopback `http://127.0.0.1:3000`, SQLite tạm và tài khoản fixture độc lập. Hai lượt chạy độc lập (`upstream` và `upstream-recheck`) đều trả về cùng 12 case ID fail (`A31`, `A32`, `A33`, `A-H01`, `B34`, `B-H01`, `B-H02`, `B-H03`, `B-H04`, `C24`, `C-H01`, `C-H02`). Tám nhóm lỗi dưới đây đều có hồ sơ và ảnh xác minh trên `tkob-team/eshop-sut`.

| ID | FR / SEC | Case ID | Expected | Actual | GitHub và ảnh |
| --- | --- | --- | --- | --- | --- |
| HW06-A01 | FR-02 | A31, A32, A33 | Tăng 1 cho mỗi lần sai, bắt đầu khóa ở lần thứ 3 trong 30 giây | Counter tăng +2 mỗi lần sai (2/3/4), khóa sớm ở lần thứ 2 và thời hạn đo ~180 giây | [#280, bổ sung HW06](https://github.com/tkob-team/eshop-sut/issues/280#issuecomment-7270344879), [ảnh lỗi](../evidence/bugs/HW06-A01.png), [ảnh issue](../evidence/github-issues/issue-HW06-A01.png) |
| HW06-A02 | FR-02, SEC-01 | A-H01 | Object `user` trong response login không trả `password` hoặc `reset_token` | API trả nguyên bản ghi bảng `users` kèm `password` plaintext và `reset_token` | [#335, issue mới](https://github.com/tkob-team/eshop-sut/issues/335), [ảnh lỗi](../evidence/bugs/HW06-A02.png), [ảnh issue](../evidence/github-issues/issue-HW06-A02.png) |
| HW06-B01 | FR-08 | B34 | Giỏ hàng trống sau khi checkout thành công | Checkout trả HTTP 200, đơn được tạo nhưng `GET /api/cart` vẫn còn 2 sản phẩm | [#316, issue mới](https://github.com/tkob-team/eshop-sut/issues/316), [ảnh lỗi](../evidence/bugs/HW06-B01.png), [ảnh issue](../evidence/github-issues/issue-HW06-B01.png) |
| HW06-B02 | FR-08 | B-H01, B-H02 | Backend tự tính tổng tiền từ giỏ hàng, bỏ qua `total_amount` client gửi | API lưu thẳng `total_amount` giả mạo (`1` ở B-H01, `-50000` ở B-H02) vào bảng `orders` | [#336, issue mới](https://github.com/tkob-team/eshop-sut/issues/336), [ảnh lỗi](../evidence/bugs/HW06-B02.png), [ảnh issue](../evidence/github-issues/issue-HW06-B02.png) |
| HW06-B03 | FR-08 | B-H03 | Từ chối HTTP 4xx khi giỏ hàng rỗng và không tạo đơn hàng | API trả HTTP 200 `Checkout successful` và tạo đơn hàng rỗng trong SQLite | [#337, issue mới](https://github.com/tkob-team/eshop-sut/issues/337), [ảnh lỗi](../evidence/bugs/HW06-B03.png), [ảnh issue](../evidence/github-issues/issue-HW06-B03.png) |
| HW06-B04 | FR-08 | B-H04 | Từ chối HTTP 4xx khi `shipping_address` là chuỗi rỗng | API trả HTTP 200 và lưu đơn hàng có `shipping_address` rỗng vào SQLite | [#338, issue mới](https://github.com/tkob-team/eshop-sut/issues/338), [ảnh lỗi](../evidence/bugs/HW06-B04.png), [ảnh issue](../evidence/github-issues/issue-HW06-B04.png) |
| HW06-C01 | FR-10, FR-18 | C24 | Đơn `canceled` là trạng thái kết thúc, từ chối chuyển sang `delivered` | API trả HTTP 200 và cập nhật trạng thái đơn trong SQLite thành `delivered` | [#219, tái xác minh qua API](https://github.com/tkob-team/eshop-sut/issues/219#issuecomment-7270345300), [ảnh lỗi](../evidence/bugs/HW06-C01.png), [ảnh issue](../evidence/github-issues/issue-HW06-C01.png) |
| HW06-C02 | FR-12, SEC-03 | C-H01, C-H02 | Tài khoản `role = 'user'` gọi API admin phải nhận HTTP 403 Forbidden | API thiếu kiểm tra `req.user.role === 'admin'`, trả HTTP 200 và sửa trạng thái đơn trong SQLite | [#339, issue mới](https://github.com/tkob-team/eshop-sut/issues/339), [ảnh lỗi](../evidence/bugs/HW06-C02.png), [ảnh issue](../evidence/github-issues/issue-HW06-C02.png) |

## Điều kiện kiểm chứng

- **Pool A (`A31`–`A33`, `A-H01`)**: dùng tài khoản tổng hợp độc lập, kiểm chứng cả JSON response và trạng thái `login_attempts`, `locked_until` trong SQLite sau khi gọi `POST /api/login`.
- **Pool B (`B34`, `B-H01`–`B-H04`)**: dùng giỏ hàng seed theo catalog thực của SUT, kiểm chứng `GET /api/orders/my-orders`, `GET /api/cart` và truy vấn trực tiếp bảng `orders` trong SQLite.
- **Pool C (`C24`, `C-H01`, `C-H02`)**: dùng đơn hàng fixture khởi tạo độc lập cho từng ca, đối chiếu HTTP status, response JSON và giá trị `status` lưu trong bảng `orders` của SQLite.
- **Ca `C15` (`shipping → canceled`)**: được đối chiếu theo sơ đồ chuyển trạng thái FR-10 (chỉ cho phép chuyển `shipping → delivered`), chạy trực tiếp trên SUT gốc và pass với HTTP 400.

[Dữ liệu run đầu](../results/upstream/summary.json), [dữ liệu chạy lại](../results/upstream-recheck/summary.json)
