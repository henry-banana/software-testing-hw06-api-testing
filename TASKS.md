# Checklist HW06 trước PDF

Ngày 30/11/2026. Đối chiếu với đề HW06 PDF mục 5 đến 15 và quy định chung môn học.

## Phạm vi và chuẩn bị

- [x] Chọn cho bài cá nhân bộ ba Pool A POST /api/login, Pool B POST /api/checkout, Pool C PUT /api/admin/orders/:id/status.
- [x] So đặc tả eShop với repo mẫu và HW04/HW05. [Nguồn](REFERENCES.md)
- [x] Ghim commit team de0f48f5b40939692e7029943295d44788f617ea, xác định tracker tkob-team/eshop-sut và repo công khai bài nộp.
- [x] Dựng backend ở loopback với SQLite tạm, seed theo case, dependency lockfiles, Postman Collection v2.1 và Newman. [Runbook](docs/test-workflow.md)
- [ ] Đối chiếu tổ hợp ba API với các bạn trong nhóm và thực hiện peer review theo quy định chung.
- [ ] Xác minh deadline, điều kiện nộp và giới hạn upload ở Moodle.
- [ ] Xác nhận oracle C15 về quyền hủy order ở trạng thái shipping.

## Pipeline theo API

| Bước | Pool A | Pool B | Pool C |
| --- | --- | --- | --- |
| AI generate | 35 | 35 | 35 |
| Draft audit kỹ thuật | 35 | 35 | 35 |
| Sinh viên review từng ca | Chờ | Chờ | Chờ |
| Sinh viên tự thêm | 0/5 | 0/5 | 0/5 |
| Newman thực thi trên SUT gốc | 35 | 35 | 34 |
| Pass / fail / blocked | 32 / 3 / 0 | 34 / 1 / 0 | 33 / 1 / 1 |
| Hồ sơ bug | HW06-A01 | HW06-B01 | HW06-C01 |

- [x] Lưu catalog, ID, expected, nhãn và lý do draft; workbook có ô dành cho human audit. [Workbook](test-cases/23120262_HW06_Test_Cases.xlsx)
- [x] Chạy hai lượt SUT gốc, reference local và data-driven. Lưu HTML, JUnit, JSON và log. [Kết quả](results/README.md)
- [x] Kiểm header X-Student-Id trong log pre-request, request chính và toàn bộ request backend quan sát. [Ảnh Playwright](evidence/postman/pre-request-console.png)
- [x] Ghi bug, ảnh local, link issue và ảnh trang issue. [Báo cáo lỗi](bugs/bug-reports.md)
- [ ] Sinh viên ghi quyết định VALID, INVALID hoặc INCOMPLETE cho mọi ca AI và lý do. [Chỗ review](ai-audit/student-review.md)
- [ ] Sinh viên tự thêm tối thiểu năm ca mỗi API, giải thích lý do AI bỏ sót. Sau đó cập nhật collection, chạy lại và đưa 15 ca vào mọi bảng tổng kết tương ứng.
- [x] Đối chiếu qua code review phòng thủ cho SEC-01 và các truy vấn chính liên quan SEC-05. Ghi riêng khoảng trống coverage. [Báo cáo chính](23120262_Report.md)
- [ ] Xác nhận đầy đủ kiểm soát role (SEC-03) và quy tắc backend tự tính tổng (FR-08). Runtime hiện dùng quyền hợp lệ, kiểm auth thiếu/sai và tổng tiền của giỏ fixture hợp lệ.
- [ ] Postman Desktop Console/Workspace có thể bổ sung bằng chứng trực tiếp. Mock Server và Monitor tùy môi trường. Evidence hiện chụp console Newman và backend thật.

## CI, audit và generator

- [x] GitHub Actions có hai commit và hai run thực tế, xanh 104/104 và đỏ fail đúng A01. [Báo cáo CI/CD](reports/ci-cd-report.md)
- [x] Có Markdown chính theo format HW cũ, AI Audit, AI Log theo phiên và AI Critique dự thảo. [Báo cáo](23120262_Report.md)
- [x] Có pseudocode đề xuất, Agent Skill và worked example. [Generator](docs/generator/pseudocode.md)
- [ ] Sinh viên quyết định thiết kế và tự vẽ sơ đồ generator, cập nhật pseudocode theo quyết định nếu cần.
- [ ] Sinh viên hoàn thiện hoặc duyệt AI Critique 200 đến 300 từ theo trải nghiệm thật. Xác nhận khai báo AI và biểu mẫu/chữ ký nếu Moodle yêu cầu.
- [ ] Demo YouTube của Agent Skill và OpenAPI là phần mở rộng theo đề.

## Mốc sau review

- [ ] Chốt điểm tự đánh giá dựa trên hiện vật cuối.
- [ ] Xuất PDF từ báo cáo chính, AI Audit và AI Critique, rồi kiểm chữ tiếng Việt, bảng, ảnh và links.
- [ ] Kiểm Git log, danh sách tệp, kích thước và tạo ZIP tên 23120262_HW06_AI_API_<điểm-3-chữ-số>.zip.
- [ ] Nộp Moodle, xác nhận trạng thái và chuẩn bị vấn đáp 5 đến 7 phút nếu được chọn.
