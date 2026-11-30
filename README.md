# CSC13003 HW06 API Testing

Bài tập cá nhân kiểm thử ba API của eShop. Repo này lưu test cases, Postman collection, script chạy, báo cáo và bằng chứng của HW06.

- [Checklist triển khai và ma trận deliverable](TASKS.md)
- [Nguồn tham khảo GitHub và Postman](REFERENCES.md)
- Repo nhận báo cáo lỗi đã xác minh. [tkob-team/eshop-sut Issues](https://github.com/tkob-team/eshop-sut/issues)
- Repo nộp bài công khai. [henry-banana/software-testing-hw06-api-testing](https://github.com/henry-banana/software-testing-hw06-api-testing)

## Phạm vi đề xuất

| Pool | API | Yêu cầu chính |
| --- | --- | --- |
| A | `POST /api/login` | FR-02, đăng nhập và khóa tài khoản |
| B | `POST /api/checkout` | FR-08, tạo đơn `pending` theo FR-10 |
| C | `PUT /api/admin/orders/:id/status` | FR-18, state machine FR-10, quyền admin FR-12 |

Xác nhận bộ ba với nhóm trước khi sinh test cases chính thức. SUT đề xuất cho cả local và CI là [tkob-team/eshop-sut tại `de0f48f5`](https://github.com/tkob-team/eshop-sut/tree/de0f48f5b40939692e7029943295d44788f617ea).

## Tóm tắt kiểm thử

| Chỉ số | Giá trị hiện tại |
| --- | --- |
| API | 3 đề xuất, chờ chốt |
| Ca do AI sinh | Chưa sinh, mục tiêu ít nhất 35/API |
| Ca do sinh viên bổ sung | Chưa viết, tối thiểu 5/API |
| Executed, passed, failed | Chưa chạy |
| Bug xác nhận | Chưa có số liệu |

## Tự đánh giá

| Tiêu chí | Điểm tối đa | Tự đánh giá |
| --- | ---: | --- |
| API 1, full pipeline | 30 | Chưa chấm |
| API 2, full pipeline | 30 | Chưa chấm |
| API 3, full pipeline | 30 | Chưa chấm |
| Thiết kế AI-driven API test generator | 10 | Chưa chấm |
| Tổng | 100 | Chưa chấm |
