# Nhật ký sử dụng AI trong HW06 API Testing

Nhật ký ghi lại mười một lượt làm việc với OpenAI Codex và Antigravity trong quá trình thực hiện HW06. Thời điểm là mốc bắt đầu lượt theo giờ Việt Nam (UTC+07:00). Các yêu cầu được diễn đạt lại từ lời nhắc thực tế. Kết quả được tóm tắt và liên kết trực tiếp đến hiện vật của HW06.

## Lượt 01. Khảo sát đề bài, chọn bộ ba API và chuẩn bị cấu trúc bài làm

**Thời điểm** `2026-11-30T12:37:52+07:00`

**Công cụ** OpenAI Codex

### Yêu cầu

Đọc đề HW06, đối chiếu quy định chung của môn học và các repo tham khảo trên GitHub, chọn ba API không trùng lặp từ Pool A, Pool B, Pool C và chuẩn bị cấu trúc thư mục bài làm.

### Kết quả

Codex phân rã các tiêu chí chấm điểm của HW06, chốt bộ ba `POST /api/login` (Pool A), `POST /api/checkout` (Pool B), `PUT /api/admin/orders/:id/status` (Pool C) trên phiên bản SUT `de0f48f5b40939692e7029943295d44788f617ea`, và thiết lập `TASKS.md`, `REFERENCES.md`, `README.md`. [Phạm vi bài làm](../README.md), [nguồn tham khảo](../REFERENCES.md)

## Lượt 02. Phân tích đặc tả và sinh 105 test case ban đầu

**Thời điểm** `2026-11-30T12:46:00+07:00`

**Công cụ** OpenAI Codex

### Yêu cầu

Cung cấp `api_specification.md` và SRS của EShop theo từng bước để AI phân tích phân vùng miền giá trị, ma trận chuyển trạng thái và sinh tối thiểu 35 ca kiểm thử cho mỗi API.

### Kết quả

Codex tách tham số và ràng buộc của từng API để sinh 105 ứng viên (35 ca Pool A dựa trên phân vùng email/password và bộ đếm khóa; 35 ca Pool B dựa trên địa chỉ, tổ hợp giỏ hàng và kiểm tra quyền xác thực; 35 ca Pool C gồm ma trận 25 cặp chuyển trạng thái và 10 ca biên/enum/auth). [Catalog Pool A](../data/cases/a-login.mjs), [Pool B](../data/cases/b-checkout.mjs), [Pool C](../data/cases/c-admin-order.mjs)

## Lượt 03. Rà soát kỹ thuật và gắn nhãn audit cho 105 ca AI sinh

**Thời điểm** `2026-11-30T12:52:49+07:00`

**Công cụ** OpenAI Codex

### Yêu cầu

Đối chiếu từng ca AI sinh với API spec và SRS để gắn nhãn `VALID`, `INVALID` hoặc `INCOMPLETE`, làm rõ nguồn expected result và các giả định fixture.

### Kết quả

Codex lập bảng audit kỹ thuật cho 105 ca, tách rõ các ca có quy tắc HTML5 thuộc phía UI (`A16`–`A18`), các ca chưa có giới hạn độ dài trong spec (`A09`, `B14`) và đánh dấu `C15` (`shipping → canceled`) là điểm có xung đột câu chữ giữa sơ đồ và ghi chú SRS. [Quy tắc audit](../data/cases/audit.mjs), [bảng Pool A](case-review/pool-a.md), [Pool B](case-review/pool-b.md), [Pool C](case-review/pool-c.md)

## Lượt 04. Xây dựng Postman Collection, runner cô lập và sửa lỗi Newman sandbox

**Thời điểm** `2026-11-30T12:58:42+07:00`

**Công cụ** OpenAI Codex

### Yêu cầu

Đóng gói test suite thành Postman Collection v2.1 kèm pre-request script chèn `X-Student-Id: 23120262`, dữ liệu data-driven và runner Newman tự động khởi tạo backend SQLite trên loopback.

### Kết quả

Codex phát hiện và sửa hai lỗi kỹ thuật khi chạy thực tế trên Newman sandbox: thay `top-level await` bằng hàm bất đồng bộ bọc IIFE và tách việc đếm HTTP request phụ của script khởi tạo ra khỏi bảng tổng hợp theo Case ID. [Trình tạo collection](../scripts/build-collection.mjs), [runner Newman](../scripts/run-suite.mjs)

## Lượt 05. Chạy thực nghiệm, thiết lập GitHub Actions và thu bằng chứng Playwright

**Thời điểm** `2026-11-30T13:06:59+07:00`

**Công cụ** OpenAI Codex

### Yêu cầu

Chạy Newman trên SUT gốc, bản reference và bộ data-driven; thiết lập pipeline GitHub Actions có một lượt xanh và một lượt đỏ fail chủ đích; chụp bằng chứng giao diện bằng Playwright.

### Kết quả

Hoàn tất các lượt chạy đầu tiên trên 104 ca (ghi nhận 3 nhóm lỗi `HW06-A01`, `HW06-B01`, `HW06-C01`), dựng workflow GitHub Actions lưu đủ artifact và thu ảnh log pre-request, HTML report và CI bằng Playwright. [Workflow CI](../.github/workflows/api-tests.yml), [chỉ mục bằng chứng](../evidence/README.md)

## Lượt 06. Thiết kế AI-driven API Test Generator và lập hồ sơ lỗi đợt đầu

**Thời điểm** `2026-11-30T13:16:54+07:00`

**Công cụ** OpenAI Codex

### Yêu cầu

Thiết kế kiến trúc AI-driven API test generator dưới dạng Agent Skill kèm pseudocode và ví dụ minh họa trên `POST /api/login`; ghi nhận các lỗi đã phát hiện lên GitHub Issues.

### Kết quả

Codex hoàn thiện Agent Skill, pseudocode, worked example cho `POST /api/login` và cập nhật bằng chứng cho các issue `#280`, `#316`, `#219` trên `tkob-team/eshop-sut`. [Agent Skill](../.agents/skills/api-test-generator/SKILL.md), [pseudocode](../docs/generator/pseudocode.md), [worked example](../docs/generator/worked-example.md)

## Lượt 07. Kiểm tra hiện trạng, đối chiếu mã nguồn backend và chốt kế hoạch mở rộng

**Thời điểm** `2026-12-08T16:31:59+07:00`

**Công cụ** Antigravity

### Yêu cầu

Kiểm tra toàn bộ hiện trạng `hw06`, đối chiếu mã nguồn backend tại commit ghim `de0f48f5`, xác định các khoảng trống so với yêu cầu đề và chuẩn bị kế hoạch hoàn thiện phần mở rộng cùng hồ sơ AI.

### Kết quả

Đối chiếu trực tiếp mã nguồn `backend/server.js` chỉ ra 4 lỗ hổng bảo mật và nghiệp vụ chưa được 105 ca AI bao phủ: lộ trường `password` và `reset_token` khi login (`SEC-01`), tin `total_amount` từ client và cho checkout khi giỏ rỗng hoặc thiếu địa chỉ (`FR-08`), và thiếu kiểm tra `role === 'admin'` ở API quản trị đơn hàng (`SEC-03`). [Đặc tả SUT](../../eshop-sut/README.md)

## Lượt 08. Chốt oracle C15, bổ sung 15 ca mở rộng và chạy lại toàn bộ Newman

**Thời điểm** `2026-12-08T16:40:00+07:00`

**Công cụ** Antigravity

### Yêu cầu

Chốt oracle cho `C15` theo sơ đồ FR-10, bổ sung 15 test case mở rộng (`A-H01..05`, `B-H01..05`, `C-H01..05`), cập nhật harness, baseline reference và chạy lại đủ 4 chế độ Newman.

### Kết quả

Tổng bộ test tăng lên 120 ca thực thi (35 ca AI + 5 ca mở rộng mỗi Pool). Hai lượt chạy `upstream` và `upstream-recheck` đều đạt 108 pass và 12 fail với 280 HTTP requests đều mang `X-Student-Id: 23120262`; lượt `reference` đạt 120/120 pass và `data` đạt 3/3 pass. [Kết quả thực thi](../results/README.md), [collection chính](../postman/hw06-eshop.postman_collection.json)

## Lượt 09. Tạo lại workbook, chụp bằng chứng mới, mở 5 GitHub Issues và chạy lại CI

**Thời điểm** `2026-12-08T16:46:00+07:00`

**Công cụ** Antigravity

### Yêu cầu

Cập nhật Excel workbook cho 120 ca bằng Python `openpyxl`, chụp ảnh bằng chứng mới cho 8 nhóm lỗi, mở GitHub Issues cho các lỗi mới phát hiện trên `tkob-team/eshop-sut` và chạy lại CI xanh/đỏ.

### Kết quả

Tạo mới workbook 120 ca với công thức tổng hợp tự động, chụp đủ ảnh Playwright cho 8 nhóm lỗi, tạo 5 issue `#335`–`#339` kèm ảnh chụp kiểm chứng hiển thị, và xác nhận 2 lượt CI mới (run xanh 120/120 và run đỏ fail đúng `A01`). [Workbook](../test-cases/23120262_HW06_Test_Cases.xlsx), [báo cáo lỗi](../bugs/bug-reports.md), [báo cáo CI/CD](../reports/ci-cd-report.md)

## Lượt 10. Viết lại bộ hồ sơ AI Audit và đồng bộ toàn bộ tài liệu HW06

**Thời điểm** `2026-12-08T16:50:00+07:00`

**Công cụ** Antigravity

### Yêu cầu

Viết lại toàn bộ tài liệu trong `ai-audit/` theo chuẩn cấu trúc của HW05 nhưng áp dụng đúng bối cảnh HW06, hoàn thiện AI Critique 200–300 từ, bổ sung các biểu mẫu AI-03/04/05 và chuẩn hóa toàn bộ tài liệu báo cáo về trạng thái hoàn thiện.

### Kết quả

Hoàn thiện `AI-LOG.md`, `AI-Audit-Report.md`, `AI-Critique.md` và ba biểu mẫu khai báo/suy ngẫm/kiểm quyền riêng tư; đồng bộ `23120262_Report.md`, `README.md`, `TASKS.md` và chạy `npm run check` cùng `preflight.py` kiểm chứng toàn bộ liên kết, số liệu và độ dài văn bản. [AI Audit Report](AI-Audit-Report.md), [AI Critique](AI-Critique.md), [báo cáo chính](../23120262_Report.md)

## Lượt 11. Thiết kế sơ đồ kiến trúc AI-driven API Test Generator bằng Archify

**Thời điểm** `2026-12-08T17:21:53+07:00`

**Công cụ** Antigravity (kèm kỹ năng Archify)

### Yêu cầu

Sử dụng bộ công cụ tạo sơ đồ kiến trúc để dựng sơ đồ luồng xử lý của AI-driven API Test Generator khớp với pseudocode và quy trình thực tế của HW06, xuất bản HTML tương tác, ảnh PNG độ phân giải cao và tệp nguồn Mermaid.

### Kết quả

Hoàn thiện đặc tả workflow 4 swimlane, kiểm định đạt 9/9 tiêu chí showcase và vượt qua `visual-check` trên bốn kích thước màn hình desktop (`1440×900` đến `2048×1320`, light/dark) không tràn khung hình; xuất ảnh PNG `2x` và mã Mermaid gắn vào báo cáo chính và tài liệu generator. [Sơ đồ PNG](../docs/generator/api-test-generator-diagram.png), [HTML tương tác](../docs/generator/api-test-generator-diagram.html), [Mermaid](../docs/generator/diagram.mmd)
