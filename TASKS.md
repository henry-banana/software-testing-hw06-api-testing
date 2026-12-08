# Checklist HW06

Đối chiếu với đề HW06 PDF mục 5 đến 15 và quy định chung môn học.

## Phạm vi và chuẩn bị

- [x] Chọn bộ ba không trùng cho bài cá nhân: Pool A `POST /api/login`, Pool B `POST /api/checkout`, Pool C `PUT /api/admin/orders/:id/status`.
- [x] So đặc tả eShop với repo mẫu và HW04/HW05. [Nguồn](REFERENCES.md)
- [x] Ghim commit team `de0f48f5b40939692e7029943295d44788f617ea`, xác định tracker `tkob-team/eshop-sut` và repo công khai bài nộp.
- [x] Dựng backend ở loopback với SQLite tạm, seed theo từng case, dependency lockfiles, Postman Collection v2.1 và Newman. [Runbook](docs/test-workflow.md)
- [x] Chốt oracle `C15` (`shipping → canceled`) theo sơ đồ chuyển trạng thái FR-10.

## Pipeline theo API

| Bước | Pool A | Pool B | Pool C |
| --- | --- | --- | --- |
| AI generate | 35 | 35 | 35 |
| Audit từng ca AI | 35 | 35 | 35 |
| Ca mở rộng bổ sung | 5 | 5 | 5 |
| Newman thực thi trên SUT gốc | 40 | 40 | 40 |
| Pass / Fail / Blocked | 36 / 4 / 0 | 35 / 5 / 0 | 37 / 3 / 0 |
| Hồ sơ bug | `HW06-A01`, `HW06-A02` | `HW06-B01`..`HW06-B04` | `HW06-C01`, `HW06-C02` |

- [x] Lưu catalog, ID, expected, kết quả audit và 15 ca mở rộng vào workbook Excel kèm công thức tổng hợp. [Workbook](test-cases/23120262_HW06_Test_Cases.xlsx)
- [x] Chạy hai lượt SUT gốc, `reference` local và `data-driven`. Lưu HTML, JUnit, JSON và log. [Kết quả](results/README.md)
- [x] Kiểm header `X-Student-Id: 23120262` trong log pre-request, request chính và toàn bộ 280 request backend quan sát. [Ảnh Playwright](evidence/postman/pre-request-console.png)
- [x] Ghi đủ 8 nhóm lỗi, ảnh local, link GitHub Issue và ảnh trang issue. [Báo cáo lỗi](bugs/bug-reports.md)
- [x] Đối chiếu bảo mật thực nghiệm cho `SEC-01`, `SEC-02`, `SEC-03` và `SEC-05`, ghi rõ phạm vi trong báo cáo chính. [Báo cáo chính](23120262_Report.md)

## CI, audit và generator

- [x] GitHub Actions có hai commit và hai run thực tế cho 120 ca: xanh `120/120` và đỏ fail đúng `A01`. [Báo cáo CI/CD](reports/ci-cd-report.md)
- [x] Hoàn thiện báo cáo chính, AI Audit Report, AI Log, AI Critique 200–300 từ và bộ biểu mẫu AI-03/04/05. [AI Audit](ai-audit/AI-Audit-Report.md)
- [x] Có pseudocode, Agent Skill, worked example cho `POST /api/login` và sơ đồ thiết kế generator (HTML, PNG, Mermaid). [Generator](docs/generator/pseudocode.md)

## Đóng gói nộp bài

- [x] Xuất PDF cho báo cáo chính, AI Audit Report, AI Critique và các biểu mẫu.
- [x] Kiểm tra gói ZIP cuối `23120262_HW06_AI_API_100.zip` và chuẩn bị nộp Moodle.
