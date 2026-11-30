# Báo cáo lỗi HW06

SUT gốc de0f48f5b40939692e7029943295d44788f617ea, backend loopback, SQLite và tài khoản fixture độc lập. Hai lượt chạy trả cùng năm case ID fail. Ba nhóm lỗi dưới đây đều có evidence trên tkob-team/eshop-sut.

| ID | FR | Case ID | Expected | Actual | GitHub và ảnh |
| --- | --- | --- | --- | --- | --- |
| HW06-A01 | FR-02 | A31, A32, A33 | Tăng một cho mỗi lần sai, bắt đầu khóa ở lần thứ ba trong 30 giây | Sau kỳ vọng 1/2/3, counter lần lượt là 2/3/4. Lần thứ hai đã ghi mốc khóa. A33 đo xấp xỉ 180 giây. | [#280, bổ sung HW06](https://github.com/tkob-team/eshop-sut/issues/280#issuecomment-7270344879), [ảnh lỗi](../evidence/bugs/HW06-A01.png), [ảnh issue](../evidence/github-issues/issue-HW06-A01.png) |
| HW06-B01 | FR-08 | B34 | Giỏ trống sau checkout thành công | Checkout HTTP 200, lịch sử có đơn mới. GET giỏ trả hai dòng sản phẩm fixture. | [#316, issue mới](https://github.com/tkob-team/eshop-sut/issues/316), [ảnh lỗi](../evidence/bugs/HW06-B01.png), [ảnh issue](../evidence/github-issues/issue-HW06-B01.png) |
| HW06-C01 | FR-10, FR-18 | C24 | Đơn canceled giữ nguyên, API từ chối chuyển trạng thái | API trả HTTP 200 và order đổi thành delivered trong SQLite. | [#219, tái xác minh qua API](https://github.com/tkob-team/eshop-sut/issues/219#issuecomment-7270345300), [ảnh lỗi](../evidence/bugs/HW06-C01.png), [ảnh issue](../evidence/github-issues/issue-HW06-C01.png) |

## Điều kiện kiểm

- A31 đến A33 dùng ba tài khoản tổng hợp riêng, gieo lần lượt 0, 1 và 2 lần sai trước đó. Sau một lần đăng nhập sai theo fixture, đọc counter và thời điểm khóa từ SQLite. Gộp vào #280 theo cùng FR-02.
- B34 dùng một user có hai SKU hợp lệ, checkout với địa chỉ tổng hợp, đọc lịch sử và giỏ của cùng user. Giỏ còn dữ liệu có thể khiến người dùng hiểu nhầm rằng checkout chưa hoàn tất.
- C24 dùng order fixture đã canceled và credential admin của runtime cô lập. Đối chiếu HTTP, schema và trạng thái SQLite sau thao tác cập nhật. Gộp vào #219 vì triệu chứng nghiệp vụ đã có issue.
- C15 chưa kết luận là bug vì oracle shipping sang canceled còn mâu thuẫn trong yêu cầu.

[Dữ liệu run đầu](../results/upstream/summary.json), [dữ liệu chạy lại](../results/upstream-recheck/summary.json)
