# AI Audit Report - HW06 API Testing

| Mục | Thông tin |
| --- | --- |
| Môn | CSC13003 Kiểm chứng Phần mềm |
| Bài tập | HW06-AI API Testing |
| Tác giả bài làm | Tống Dương Thái Hòa, 23120262 |
| Thời gian thực hiện | 30/11/2026 và 08/12/2026, UTC+07:00 |
| SUT đã kiểm | EShop, commit `de0f48f5b40939692e7029943295d44788f617ea` |
| Cấp độ AI | Cấp 4, AI hỗ trợ sản xuất theo thỏa thuận sử dụng AI của môn |

## Khai báo sử dụng AI

> I use AI tools for the following tasks.

OpenAI Codex và Antigravity hỗ trợ đọc đặc tả API và SRS, thiết kế phân vùng và ma trận chuyển trạng thái, sinh 105 test case ban đầu, hỗ trợ rà soát kỹ thuật, xây dựng Postman Collection v2.1 và runner Newman, cấu hình GitHub Actions, tổng hợp báo cáo lỗi, tạo workbook và soạn tài liệu AI Audit. Tác giả trực tiếp quyết định bộ ba API (`POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`), kiểm tra mã nguồn backend, chốt oracle `C15`, bổ sung 15 test case mở rộng về bảo mật/biên nghiệp vụ (`A-H01`..`C-H05`), đối chiếu bằng chứng Playwright và xác nhận 8 GitHub Issues. Đề HW06 yêu cầu các năng lực Bloom-AI G9.2 (Apply), G9.3 (Analyse), G9.4 (Collaborate) và G9.5 (Create). [Nhật ký lời nhắc và đầu ra](AI-LOG.md)

## Tương tác và sản phẩm

AI Log ghi lại mười một lượt làm việc theo trình tự thời gian (giờ Việt Nam UTC+07:00) cùng công cụ, yêu cầu và kết quả gắn liên kết đến hiện vật cụ thể trong repository.

| Đầu ra | Nguồn tạo | Căn cứ |
| --- | --- | --- |
| 105 ca AI sinh và bảng audit kỹ thuật | Codex sinh theo từng bước từ spec và SRS; rà soát đối chiếu quy tắc | [Catalog](../data/cases/), [bảng audit](case-review/pool-a.md) |
| 15 ca mở rộng (`A-H01`..`C-H05`) | Tác giả thiết kế bổ sung sau khi kiểm mã nguồn và lỗ hổng AI bỏ sót | [Pool A](case-review/pool-a.md), [Pool B](case-review/pool-b.md), [Pool C](case-review/pool-c.md) |
| Postman Collection, data-driven và runner | Xây dựng Collection v2.1, pre-request header `X-Student-Id` và SQLite assertions | [Collection](../postman/hw06-eshop.postman_collection.json), [runner](../scripts/run-suite.mjs) |
| Kết quả chạy Newman và Excel Workbook | Thực thi thực tế trên SUT gốc (120 ca), reference (120 ca) và data-driven (3 ca) | [Kết quả chạy](../results/README.md), [Workbook](../test-cases/23120262_HW06_Test_Cases.xlsx) |
| Bằng chứng Playwright và GitHub Issues | Ảnh log pre-request, HTML report, 8 nhóm lỗi và 8 trang issue trên `tkob-team/eshop-sut` | [Chỉ mục evidence](../evidence/README.md), [báo cáo lỗi](../bugs/bug-reports.md) |
| Pipeline CI/CD xanh/đỏ | GitHub Actions chạy `reference` (120/120 pass) và nhánh demo đỏ (`A01` fail) | [Workflow](../.github/workflows/api-tests.yml), [báo cáo CI/CD](../reports/ci-cd-report.md) |
| Thiết kế Generator và Agent Skill | Kiến trúc AI-driven API test generator, sơ đồ Archify (HTML, PNG, Mermaid), pseudocode và worked example cho login | [Agent Skill](../.agents/skills/api-test-generator/SKILL.md), [sơ đồ PNG](../docs/generator/api-test-generator-diagram.png), [pseudocode](../docs/generator/pseudocode.md) |
| Hồ sơ AI Audit | Tổng hợp log, critique, các sai lệch đã sửa và ba biểu mẫu FIT@HCMUS | [AI Log](AI-LOG.md), [AI Critique](AI-Critique.md), [Git log](../git-commit-log.txt) |

## Sai lệch đã phát hiện và cách sửa

| Đầu ra hoặc giả định ban đầu | Bằng chứng và kết quả sửa |
| --- | --- |
| Coi `total_amount` trong request mẫu spec checkout là nguồn sự thật | FR-08 yêu cầu backend tự tính lại tổng tiền từ giỏ hàng. Đã bổ sung `B-H01`, `B-H02` gửi `total_amount` giả mạo (`1` và `-50000`) và phát hiện lỗi `HW06-B02`. [Báo cáo lỗi](../bugs/bug-reports.md) |
| Gán HTTP 400 cho mọi email sai format HTML5 ở backend login | Quy tắc `type="email"` trong FR-02 thuộc giao diện web; ở backend chỉ kiểm việc từ chối credential không khớp và bảo vệ chống SQLi (`A-H02`, `A-H03`). [Audit Pool A](case-review/pool-a.md) |
| Dùng `top-level await` trong script Postman/Newman | Lượt chạy thử đầu lỗi sandbox; đã bọc bằng hàm IIFE bất đồng bộ và kiểm chứng lại trên Newman 6.2.3. [Trình tạo collection](../scripts/build-collection.mjs) |
| Đếm nhầm tổng số request phụ làm số test case | Pre-request/post-response tạo thêm request setup và đọc DB (280 wire requests cho 120 ca). Runner đã lọc theo request chính và Case ID duy nhất. [Runner](../scripts/run-suite.mjs) |
| Treo `C15` (`shipping → canceled`) ở trạng thái `BLOCKED` | Đối chiếu sơ đồ trạng thái FR-10 cho thấy chỉ `pending` và `confirmed` được chuyển sang `canceled`; bỏ `blocked` và ghi rõ nhận định mâu thuẫn SRS. [Audit Pool C](case-review/pool-c.md) |
| Bộ 105 ca AI bỏ sót kiểm tra rò rỉ dữ liệu nhạy cảm và phân quyền admin | Kiểm tra `server.js` và bổ sung `A-H01`, `B-H03`, `B-H04`, `C-H01`, `C-H02`, phát hiện thêm các lỗi `HW06-A02`, `HW06-B03`, `HW06-B04`, `HW06-C02`. [Báo cáo chính](../23120262_Report.md) |

## Dữ liệu và khả năng truy vết

Mọi tài khoản, mật khẩu và địa chỉ dùng trong test đều là dữ liệu tổng hợp sinh ngẫu nhiên mỗi phiên chạy trên `127.0.0.1:3000`. Newman HTML tắt body và header nhạy cảm (`skipSensitiveData: true`), trong khi JSON tóm tắt và log backend lưu đầy đủ kết quả assertion theo Case ID và xác nhận 100% request mang header `X-Student-Id: 23120262`. Script kiểm tra tự động xác nhận tính khớp nhau giữa catalog, collection, workbook, 6 tập kết quả và toàn bộ liên kết Markdown. [Preflight](../scripts/preflight.py), [kiểm tra artifact](../scripts/check-artifacts.mjs)

## Phụ lục

- [AI Log](AI-LOG.md)
- [AI Critique](AI-Critique.md)
- [AI-03 - Khai báo sử dụng AI](<[AI-03] - FIT@HCMUS - AI Disclosure Form_Vn.md>)
- [AI-04 - Bài suy ngẫm về sử dụng AI](<[AI-04] - FIT@HCMUS - AI Reflective Statement_Vn.md>)
- [AI-05 - Bảng kiểm quyền riêng tư](<[AI-05] - FIT@HCMUS - AI Privacy Checklist_Vn.md>)
