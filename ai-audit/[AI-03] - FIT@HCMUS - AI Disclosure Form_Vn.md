**Khoa Công nghệ Thông tin (FIT) – Trường Đại học Khoa học Tự nhiên (HCMUS)**

**CS423 / CSC15003 – Kiểm chứng Phần mềm (AI-augmented · 2026)**

**CHÍNH SÁCH AI · BIỂU MẪU — 2026 v1.0**

# Biểu mẫu Khai báo Sử dụng AI

*Đính kèm cho mọi bài tập có dùng AI ở bất kỳ mức nào.*

*Tài liệu được biên soạn lại từ Med Kharbach, PhD (2026) — Mẫu Chính sách Sử dụng AI cho Giáo dục Đại học. Giấy phép CC BY-NC-SA 4.0. Phiên bản này được FIT@HCMUS điều chỉnh cho môn CS423 / CSC15003 Kiểm chứng Phần mềm.*

## 1. Thông tin Môn học & Sinh viên

| Mục               | Giá trị                                |
|-------------------|----------------------------------------|
| Môn học:          | CS423 / CSC13003 – Kiểm chứng Phần mềm |
| Mã bài tập:       | HW06-AI |
| Tên bài tập:      | API Testing |
| Cấp độ AI (1–5):  | Cấp 4 theo thỏa thuận sử dụng AI của môn |
| Ngày:             | 08/12/2026 |
| Họ tên sinh viên: | Tống Dương Thái Hòa |
| MSSV:             | 23120262 |

## 2. Câu hỏi Khai báo

### 1. Công cụ AI đã dùng:

*Liệt kê mọi công cụ AI dùng cho bài tập này (ví dụ AI Tool (e.g., ChatGPT, Claude, Gemini), ChatGPT, GitHub Copilot, Cursor, Gemini).*

OpenAI Codex và Antigravity hỗ trợ đọc đặc tả API, thiết kế phân vùng/ma trận trạng thái, sinh test case ban đầu, viết Postman Collection v2.1 và runner Newman, cấu hình GitHub Actions, dựng sơ đồ kiến trúc bằng Archify và biên tập hồ sơ. Newman chạy bộ test API và xuất HTML/JUnit/JSON; Playwright chụp ảnh log console, báo cáo, sơ đồ và GitHub Issues; Python `openpyxl` tạo workbook. [AI Audit Report](AI-Audit-Report.md)

### 2. Giai đoạn nào của bài tập có dùng AI:

*Tick tất cả: [ ] brainstorm [ ] outline [ ] viết nháp [ ] phản hồi [ ] sửa chữa [ ] code [ ] phân tích dữ liệu [ ] thiết kế đồ hoạ [ ] khác (ghi rõ).*

[x] brainstorm [x] outline [x] viết nháp [x] phản hồi [x] sửa chữa [x] code [x] phân tích dữ liệu [x] thiết kế đồ hoạ [x] khác. AI hỗ trợ điều phối thực thi Newman CLI, GitHub Actions, kịch bản chụp bằng chứng Playwright và dựng sơ đồ kiến trúc generator qua đặc tả JSON của Archify.

### 3. Prompt / nhiệm vụ chính cho AI:

*Dán nguyên văn 2–3 prompt quan trọng nhất. Để xem đầy đủ, đính kèm Phụ lục A (prompt_log.md).*

Trích các yêu cầu trọng tâm trong quá trình phối hợp thực hiện HW06:

> Xem yêu cầu bài tập hw06, đối chiếu quy định chung và lên danh sách công việc cho repo bài làm, chọn bộ ba API không trùng lặp trên EShop.

> Làm hết toàn bộ yêu cầu theo quy trình từng bước, dùng Playwright để thu bằng chứng như các HW trước.

> Kiểm tra lại toàn bộ hiện trạng hw06, bổ sung các ca kiểm thử mở rộng còn thiếu, mở issues lên tkob-team/eshop-sut và viết lại hồ sơ AI Log/Audit theo chuẩn của các HW trước.

Nhật ký ghi đầy đủ mười một lượt làm việc kèm thời điểm và liên kết hiện vật tại [AI Log](AI-LOG.md).

### 4. Phần cụ thể AI đóng góp:

*Càng cụ thể càng tốt. Ví dụ: 'AI sinh TC01–TC15 ở Mục 3.2; tôi viết lại TC04 và TC11; AI KHÔNG đóng góp vào Mục 1, 2, 4, hoặc AI Critique.'*

AI sinh 105 ứng viên ban đầu (`A01`–`A35`, `B01`–`B35`, `C01`–`C35`), viết script tạo Postman Collection, runner cô lập kết hợp kiểm tra SQLite, workflow GitHub Actions, script xuất workbook, dựng sơ đồ luồng generator bằng Archify và soạn thảo các tài liệu báo cáo. Tác giả trực tiếp quyết định bộ ba API, rà soát lại các nhãn audit và chốt oracle `C15`, bổ sung 15 ca kiểm thử mở rộng (`A-H01`–`A-H05`, `B-H01`–`B-H05`, `C-H01`–`C-H05`), kiểm chứng mã nguồn backend phát hiện các lỗ hổng bảo mật (`SEC-01`, `SEC-03`, `FR-08`) và phê duyệt cấu trúc sơ đồ generator. [Bảng đóng góp](AI-Audit-Report.md#tương-tác-và-sản-phẩm)

### 5. Cách tôi rà soát / chỉnh sửa / xác minh đầu ra AI:

*Mô tả phương pháp xác minh (chạy test, kiểm tra spec, hỏi TA, tra RFC, đối chiếu ISTQB syllabus, v.v.).*

Mọi test case và script đều được đối chiếu trực tiếp với `api_specification.md`, SRS của EShop (`FR-02`, `FR-08`, `FR-10`, `FR-12`, `FR-18`, `SEC-01`–`SEC-05`) và mã nguồn `backend/server.js` tại commit ghim `de0f48f5`. Toàn bộ 120 ca được thực thi hai lượt độc lập trên SUT gốc (`upstream` và `upstream-recheck`), đối chứng trên bản vá `reference` (120/120 pass), chạy lặp data-driven (3/3 pass) và kiểm tra chéo trên GitHub Actions (xanh/đỏ). Script `preflight.py` và `check-artifacts.mjs` xác minh tính khớp nhau của số liệu, header `X-Student-Id: 23120262`, ảnh Playwright và liên kết nội bộ. [Báo cáo chính](../23120262_Report.md), [sai lệch đã sửa](AI-Audit-Report.md#sai-lệch-đã-phát-hiện-và-cách-sửa)

### 6. Trích dẫn (nếu môn yêu cầu):

*Môn Kiểm chứng Phần mềm dùng phong cách IEEE. Ví dụ: Anthropic. (2026). AI Tool (e.g., ChatGPT, Claude, Gemini) \[Large language model\]. https://claude.ai*

[1] OpenAI, Codex [AI coding agent], phiên làm việc ngày 30/11/2026. [Nhật ký sử dụng AI](AI-LOG.md)

[2] Google DeepMind, Antigravity [AI coding agent], phiên làm việc ngày 08/12/2026. [Nhật ký sử dụng AI](AI-LOG.md)

## 3. Cam đoan Trung thực

*Bằng việc ký tên dưới đây, tôi cam đoan thông tin khai báo ở trên là chính xác và đầy đủ. Tôi hiểu rằng việc không khai báo hoặc khai báo sai lệch về việc dùng AI sẽ bị coi là vi phạm liêm chính học thuật và có thể dẫn đến điểm 0 cho bài tập cùng việc bị chuyển lên hội đồng kỷ luật.*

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
