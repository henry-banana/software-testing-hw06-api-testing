**Khoa Công nghệ Thông tin (FIT) – Trường Đại học Khoa học Tự nhiên (HCMUS)**

**CS423 / CSC15003 – Kiểm chứng Phần mềm (AI-augmented · 2026)**

**CHÍNH SÁCH AI · BIỂU MẪU — 2026 v1.0**

# Bài Suy ngẫm về Sử dụng AI

*Bắt buộc cho Project lớn, Seminar, Đồ án Tốt nghiệp. Áp dụng khi bài nộp ở Cấp độ AI 4 hoặc 5.*

*Tài liệu được biên soạn lại từ Med Kharbach, PhD (2026) — Mẫu Chính sách Sử dụng AI cho Giáo dục Đại học. Giấy phép CC BY-NC-SA 4.0. Phiên bản này được FIT@HCMUS điều chỉnh cho môn CS423 / CSC15003 Kiểm chứng Phần mềm.*

## 1. Thông tin Project & Tác giả

| Mục                            | Giá trị                                |
|--------------------------------|----------------------------------------|
| Môn học:                       | CS423 / CSC13003 – Kiểm chứng Phần mềm |
| Tên Project / Đồ án:           | HW06 API Testing |
| Thành viên nhóm (nếu là nhóm): | Bài cá nhân |
| Họ tên sinh viên:              | Tống Dương Thái Hòa |
| MSSV:                          | 23120262 |
| Ngày nộp:                      | 08/12/2026 |

## 2. Câu hỏi Suy ngẫm

### 1. AI đã hỗ trợ công việc của bạn như thế nào?

*Mô tả cụ thể AI đóng góp ở đâu trong project: thiết kế test, brainstorm scenario, sinh code, phân tích log, triage defect, viết tài liệu, chuẩn bị slide, v.v.*

AI hỗ trợ phân tích `api_specification.md` và SRS của EShop để lập bảng phân vùng đầu vào, ma trận chuyển trạng thái 25 cặp và sinh 105 test case ban đầu cho ba API (`POST /api/login`, `POST /api/checkout`, `PUT /api/admin/orders/:id/status`). AI cũng hỗ trợ xây dựng Postman Collection v2.1, viết runner kiểm tra trực tiếp SQLite, cấu hình GitHub Actions xanh/đỏ, chụp bằng chứng Playwright và tổng hợp dữ liệu sang workbook và báo cáo. [AI Log](AI-LOG.md), [báo cáo chính](../23120262_Report.md)

### 2. Bạn chấp nhận / từ chối / sửa gì từ đầu ra AI?

*Liệt kê đề xuất AI bạn dùng, đề xuất bạn loại bỏ, và cách bạn điều chỉnh cho phù hợp với spec, nguyên tắc ISTQB, hoặc phân tích của bạn.*

Cấu trúc collection cô lập theo từng fixture và kiểm tra chéo SQLite được giữ lại vì đảm bảo tính lặp lại và truy vết. Tuy nhiên, mình đã loại bỏ cách gán cứng HTTP 400 cho mọi email sai format HTML5 ở backend login (vì `type="email"` thuộc kiểm tra phía UI), chốt lại oracle `C15` theo đúng sơ đồ chuyển trạng thái FR-10 thay vì treo ở trạng thái blocked, sửa lỗi `top-level await` trên Newman sandbox và bổ sung 15 ca mở rộng để kiểm tra các lỗ hổng bảo mật/nghiệp vụ mà AI bỏ sót. [Audit Pool A](case-review/pool-a.md), [Audit Pool C](case-review/pool-c.md)

### 3. Bạn nhận ra lỗi / bias / giới hạn nào trong đầu ra AI?

*Ví dụ cụ thể: AI bịa hàm, sai boundary, miss security case, hiểu sai metric (p95 vs top 5%), bịa trích dẫn, v.v.*

AI có xu hướng tin vào ví dụ minh họa trong đặc tả thay vì quy tắc nghiệp vụ cốt lõi: ở `POST /api/checkout`, toàn bộ 35 ca AI sinh đều gửi `total_amount` khớp sẵn giỏ hàng nên bỏ lọt lỗi backend không tự tính tổng theo FR-08. Đồng thời, AI thiên về kiểm tra positive schema và thiếu JWT cơ bản mà bỏ sót lỗ hổng trả nguyên `password` plaintext trong `POST /api/login` (`SEC-01`), checkout với giỏ rỗng/địa chỉ rỗng, và lỗi leo thang đặc quyền khi user thường gọi được API admin (`SEC-03`). [AI Critique](AI-Critique.md), [báo cáo lỗi](../bugs/bug-reports.md)

### 4. Bạn xác minh thông tin / nguồn / claim của AI như thế nào?

*Mô tả phương pháp xác minh (chạy test, kiểm tra spec, tra RFC, hỏi TA, đối chiếu công cụ khác, thực thi trên SUT thật).*

Mọi nhận định được kiểm chứng bằng cách đọc trực tiếp `backend/server.js` tại commit ghim `de0f48f5`, thực thi hai lượt Newman độc lập trên SUT gốc (`upstream` và `upstream-recheck` đều cho 108 pass / 12 fail), xác minh bản vá đối chứng (`reference` 120/120 pass) và đối chiếu trên GitHub Actions. Toàn bộ request được kiểm tra qua log backend đảm bảo có `X-Student-Id: 23120262` và kiểm tra liên kết, công thức workbook qua `preflight.py`. [Kết quả chạy](../results/README.md), [preflight](../scripts/preflight.py)

### 5. Bạn học được điều gì qua project này mà nếu chỉ chấp nhận đầu ra AI thì sẽ không học được?

*Suy ngẫm về đóng góp trí tuệ của chính bạn. AI đã định hình (hay không) sự hiểu của bạn về testing như thế nào? Một nguyên tắc bạn sẽ giữ cho tương lai?*

Bài học lớn nhất là không thể đánh giá chất lượng một bộ test chỉ dựa vào số lượng ca hoặc tỷ lệ pass trên bề mặt response HTTP. Khi tự đọc lại đặc tả FR/SEC và mã nguồn để bổ sung 15 ca mở rộng, mình mới phát hiện thêm 5 lỗi bảo mật và nghiệp vụ nghiêm trọng mà bộ 105 ca của AI hoàn toàn bỏ qua. Nguyên tắc giữ lại cho các dự án sau là luôn kiểm tra bất biến trạng thái ở tầng dữ liệu, viết assertion phủ định cho các trường nhạy cảm và luôn tách biệt phần thiết kế kiểm thử bảo mật khỏi kịch bản mẫu của spec. [Báo cáo lỗi](../bugs/bug-reports.md), [GitHub Issues](https://github.com/tkob-team/eshop-sut/issues)

## 3. Các Cấp độ AI đã dùng

Đánh dấu mọi cấp độ đã áp dụng ở bất kỳ giai đoạn nào:

- [ ] Cấp 1 – Không AI

- [x] Cấp 2 – AI cho chuẩn bị

- [x] Cấp 3 – AI cho phản hồi / chỉnh sửa

- [x] Cấp 4 – AI hỗ trợ sản xuất

- [ ] Cấp 5 – AI là phương pháp cốt lõi

## 4. Chữ ký Tác giả

*Bằng việc ký dưới đây, tôi cam đoan bài suy ngẫm này trung thực và phản ánh chính xác cách AI được dùng trong project. Tôi chịu hoàn toàn trách nhiệm trí tuệ cho sản phẩm cuối.*

## Chữ ký

| Họ tên sinh viên (in hoa): | TỐNG DƯƠNG THÁI HÒA |
|----------------------------|----------------------------------------|
| MSSV:                      | 23120262 |
| Lớp / Khoá:                | Software Testing - CQ2023/3 |
| Môn học:                   | CS423 / CSC13003 – Kiểm chứng Phần mềm |
| Giảng viên:                | Lam Quang Vu, Tran Duy Hoang, Tran Thi Bich Hanh, Truong Phuoc Loc và Ho Tuan Thanh |
| Ngày:                      | 08/12/2026 |
| Chữ ký:                    | ![Chữ ký sinh viên][image1] |

## Tham khảo

- Kharbach, M. (2026). AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0.

- ISTQB Foundation Level Syllabus (latest version).

- Hardman, P. (2025). A Post-AI Learning Taxonomy.

- Fuster Rabella, M. (2025). OECD Education Working Paper No. 338.

- Perkins, M., Roe, J., & Furze, L. (2025). AI Assessment Scale.

- Anthropic (2025). Building reliable AI test agents — engineering blog.

- DeepEval & Promptfoo documentation — testing frameworks for LLM systems.

[image1]: signature.png
