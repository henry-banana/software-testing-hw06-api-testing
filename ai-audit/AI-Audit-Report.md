# AI Audit Report HW06 API Testing

| Mục | Thông tin |
| --- | --- |
| Bài làm | CSC13003 HW06 API Testing |
| Sinh viên | Tống Dương Thái Hòa, 23120262 |
| Ngày làm | 30/11/2026, UTC+07:00 |
| AI dùng | OpenAI Codex |
| Công cụ hỗ trợ | Newman, Postman Collection v2.1, Newman HTML Extra, Playwright, GitHub Actions, Excel workbook |
| Trạng thái | Bản chuẩn bị để sinh viên review |

> I use AI tools for the following tasks.

Codex hỗ trợ đọc yêu cầu, lập partitions và state table, sinh candidate, rà kỹ thuật, viết test runner, chạy công cụ, đối chiếu kết quả, tạo workbook, ghi báo cáo và chuẩn bị tài liệu generator. Sinh viên yêu cầu dùng Playwright, chọn mốc rà soát trước PDF và dùng bộ ba login, checkout, admin order status. [Prompt và output từng tương tác](AI-LOG.md)

| Đầu ra | Nguồn và trạng thái |
| --- | --- |
| 105 candidate và technical audit | Codex soạn từ đặc tả. Human audit từng ca chờ sinh viên. [Audit](case-review/) |
| 15 ca tự thêm theo yêu cầu | Chưa nhận nội dung sinh viên viết. [Chỗ bổ sung](student-review.md) |
| Newman HTML, JSON, JUnit và ảnh | Thu từ run thật trên SUT gốc và reference. Playwright chụp log và trang bằng chứng. [Kết quả](../results/README.md), [ảnh](../evidence/README.md) |
| CI và bug evidence | GitHub Actions chạy thật, báo cáo đối chiếu artifact. Issue #316 và hai comment có ảnh thật. [CI](../reports/ci-cd-report.md), [hồ sơ lỗi](../bugs/bug-reports.md) |
| Sơ đồ, pseudocode và critique | Pseudocode và critique là bản đề xuất do Codex soạn. Sơ đồ tự vẽ và quyết định cuối chờ sinh viên. [Generator](../docs/generator/pseudocode.md), [Critique](AI-Critique.md) |

## Kiểm soát chất lượng

- G9.2 Apply thể hiện ở lựa chọn partition và tạo request/script từ đặc tả. G9.3 Analyse thể hiện ở phân biệt runtime error, lỗi runner, sai business rule và spec chưa rõ.
- G9.4 Collaborate yêu cầu sinh viên duyệt từng ca, sửa expected và bổ sung ca do mình thiết kế. G9.5 Create yêu cầu sinh viên quyết định thiết kế generator và tự vẽ sơ đồ.
- Giữ lỗi fixture/script ra khỏi bug count. Ghim commit SUT và local hostname để chạy lại được. Credential fixture ngẫu nhiên chỉ ở runtime local. HTML ẩn header/body. Evidence công khai giữ MSSV và dữ liệu giả lập cần chấm.
- Điểm tự đánh giá, xác nhận mức dùng AI theo biểu mẫu và lời phản tư cá nhân do sinh viên duyệt trước khi xuất PDF.
