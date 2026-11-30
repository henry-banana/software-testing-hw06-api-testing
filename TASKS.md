# Checklist triển khai HW06

Đối chiếu đề HW06 bản PDF, mục 5 đến 15, quy định chung của môn và đặc tả eShop. Ngày rà soát 30/11/2026. Checklist và cấu trúc tệp dưới đây dùng để triển khai. Các ô đã đánh dấu là phần đã xác minh ở bước chuẩn bị.

## 0. Chốt phạm vi và nguồn yêu cầu

- [x] Kiểm tra repo bài nộp đã có Git, remote và nhánh `main`. `henry-banana/software-testing-hw06-api-testing` đang công khai.
- [x] Xác minh `tkob-team/eshop-sut` mở GitHub Issues. Truy vấn `HW06` tại thời điểm rà soát chưa trả về issue. Tìm lại theo endpoint và triệu chứng khi có phát hiện.
- [x] Xác định đề gốc trỏ `ttbhanh/eshop-sut`. Clone local `../eshop-sut` có remote `henry-banana/eshop-sut` và HEAD `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Commit team `de0f48f5b40939692e7029943295d44788f617ea` có cùng blob cho `README.md`, `api_specification.md`, `backend/server.js`, `database.js`, `database.sqlite`, `package.json` và `package-lock.json`. Chọn commit team làm mốc đề xuất để local, CI và issue cùng một nguồn.
- [x] Tìm repo tham khảo và đối chiếu workflow cũ. [Nguồn tham khảo](REFERENCES.md)
- [ ] Xem lại slide API Testing, deadline và cấu hình upload trên Moodle. Đề dành 10 giờ, deadline lấy ở trang nộp. Quy định chung ghi tối đa 20 tệp, 20 MB mỗi tệp. Xác minh thiết lập áp dụng cho HW06.
- [ ] Xác nhận với nhóm bộ ba method/path được chọn. Ghi tên người xác nhận và phạm vi vào báo cáo. Chuẩn bị peer review theo quy định chung.
- [ ] Lập bảng nguồn `API spec / FR / SEC / điều chưa rõ`. Dùng `api_specification.md` cho method, path và contract đã ghi. Dùng README của SUT cho business rules. Ghi rõ schema, status code hoặc quy tắc chưa được định nghĩa và cách xác nhận. Giải quyết điểm chưa rõ trước khi chấm fail dựa trên chúng.

| API đề xuất | Phân tích cần có trước khi sinh ca |
| --- | --- |
| A, `POST /api/login` | `email`, `password`, nhóm dữ liệu hợp lệ, thiếu, rỗng và sai kiểu, schema `token/user`, chuỗi đăng nhập sai liên tiếp, mốc khóa từ lần 3 và thời hạn 30 giây theo FR-02. Phân biệt quy tắc UI với quy tắc backend. |
| B, `POST /api/checkout` | `total_amount`, `shipping_address`, JWT, giỏ hàng và điều kiện tạo đơn. API spec minh họa body có `total_amount`, FR-08 yêu cầu backend tự tính tổng từ giỏ hàng. Xác nhận tổng tiền, order `pending` và việc xóa giỏ sau thành công. |
| C, `PUT /api/admin/orders/:id/status` | `id`, `status`, JWT, quyền admin, tồn tại fixture, schema phản hồi và trạng thái sau update. Lập ma trận trạng thái hợp lệ và không hợp lệ theo FR-10/FR-18. Ghi rõ điểm cần xác nhận về `shipping` và quyền hủy giữa phần mô tả và sơ đồ. |

API hỗ trợ dùng để chuẩn bị hoặc kiểm tra trạng thái có thể gồm login, cart và order reads. Chỉ ba endpoint trong bảng được tính vào rubric. Kiểm tra SEC-01 đến SEC-07 và đánh dấu `Applicable`, `Supporting evidence` hoặc `N/A` kèm lý do. Ví dụ SEC-02/03 dùng để xác minh contract xác thực và phân quyền, SEC-01/05 cần bằng chứng phù hợp ở tầng lưu trữ hoặc code review, SEC-04/06/07 liên quan đến UI, profile hoặc reset password.

## 1. Cài môi trường và tạo smoke run

- [ ] Chọn một phiên bản Node dùng được với `sqlite3` của SUT và ghi lại version Node/npm cho local và Actions. Máy hiện có Node `v24.16.0` và npm `12.0.2`. Xác minh bằng `npm ci` và smoke trước khi ghim version.
- [ ] Tạo checkout SUT riêng tại commit đã chốt. Dùng bản sao SQLite riêng cho từng run hoặc nhóm test cần isolation. Xác minh cách khởi tạo fixture và reset trước khi chạy lặp. Database nằm cạnh `database.js`, vì vậy chạy backend trong checkout riêng để kiểm soát dữ liệu.
- [ ] Từ `backend/`, cài bằng `npm ci`, xác nhận fixture/seed, chạy `node server.js` và kiểm tra endpoint đọc `GET /api/categories` trên port `3000`. Gửi `X-Student-Id` cho request readiness. Ghi mốc commit, runtime, base URL, dữ liệu seed và log readiness. API lab chỉ cần backend.
- [ ] Tạo `package.json` và lockfile cho Newman và HTML reporter dạng local dependency. Thêm scripts chạy smoke và full suite. Tạo Postman Collection v2.1 JSON, environment mẫu có `baseUrl` và `studentId`, data file JSON/CSV và fixture tổng hợp. Giữ token và credential riêng ngoài các tệp public.
- [ ] Gắn `X-Student-Id: 23120262` bằng collection-level pre-request script. Kiểm cả request setup, cleanup và request phụ do script gọi nếu có. Lấy ảnh Postman Console thật cho request đã gửi, với header và hostname nhìn được. Che token và thông tin riêng trong ảnh công khai.
- [ ] Chạy smoke một lượt với Postman và một lượt với Newman. Kiểm report HTML, JSON hoặc JUnit, exit code và log. Ghi cách chạy lại từ fresh checkout trong README.

## 2. Chạy đủ pipeline cho từng API

Lặp trình tự này cho A, B và C. Mục tiêu 35 ca AI cho mỗi API là 105 ca AI toàn bài. Mức tối thiểu cho phần sinh viên tự bổ sung là 15 ca toàn bài. Các con số thực tế lấy từ workbook và kết quả chạy.

| Bước | Pool A | Pool B | Pool C | Điều kiện hoàn thành |
| --- | --- | --- | --- | --- |
| Generate | [ ] | [ ] | [ ] | Đưa spec cho AI theo từng bước. Trích contract, lập partition/boundary, đưa trạng thái và yêu cầu bảo mật liên quan, rồi sinh schema checks. Lưu bản nguyên gốc, case ID, prompt và output. Mục tiêu ít nhất 35 ca riêng biệt/API. |
| Human audit | [ ] | [ ] | [ ] | Sinh viên gắn `VALID`, `INVALID` hoặc `INCOMPLETE` và lý do cho từng ca AI. Sửa oracle, precondition, dữ liệu và assertion. Giữ dấu vết ca bị loại, ca trùng và ca thay thế. |
| Human extension | [ ] | [ ] | [ ] | Sinh viên tự thêm ít nhất 5 ca/API sau khi rà coverage, giải thích vì sao AI bỏ sót từng ca hoặc nhóm ca. Giữ nguồn tác giả và ID rõ ràng. |
| Implement and execute | [ ] | [ ] | [ ] | Map case ID vào request/data/assertion. Dựng fixture xác định được, kiểm status, schema, business rule và trạng thái sau request theo contract. Chạy thật, xuất HTML và raw output. |
| Verify and report bugs | [ ] | [ ] | [ ] | Chạy lại các ca fail khi cần, đối chiếu spec và phân loại khác biệt giữa bug SUT, lỗi test, môi trường hoặc spec chưa rõ. Lưu bằng chứng và đối chiếu issue. |

- [ ] Tạo Excel có bảng test cases và summary. Mỗi ca có tối thiểu ID, API, nguồn, FR/SEC, partition hoặc transition, fixture, input, expected, kết quả audit, lý do/chỉnh sửa, actual, trạng thái và evidence/issue. Lưu bản AI gốc theo ID. Đưa số liệu tóm tắt vào Markdown.
- [ ] Với login, dùng tài khoản fixture độc lập cho các nhóm lockout và dùng thời gian đo được. Với checkout, dùng giỏ riêng cho từng ca thay đổi dữ liệu. Với admin status, dùng order fixture độc lập/mỗi trạng thái để ca trước không làm đổi điều kiện của ca sau.
- [ ] Ưu tiên Workspace, Collection, folder theo Pool, environment, variables, pre-request/post-response scripts, Collection Runner với data file và Newman `--iteration-data`. Ghi feature đã sử dụng cùng bằng chứng. Mock Examples/Mock Server có thể dùng để kiểm hợp đồng mẫu. Monitor chỉ đưa vào nếu môi trường hỗ trợ và có endpoint phù hợp. Kết quả kiểm SUT lấy từ Newman chạy backend thật.
- [ ] Hạch toán riêng `AI generated`, `student added`, `executed`, `passed`, `failed`, `blocked/not run` và bug duy nhất. Một test case có thể dùng nhiều HTTP request hoặc assertion. Dùng case ID để quy đổi, tránh cộng các request setup/cleanup vào tổng ca.
- [ ] Commit riêng cho từng bước theo đề. Tối thiểu có mốc generate, audit, extend và execute cho mỗi API, cộng mốc bug/report khi có bằng chứng. Tạo `git-commit-log.txt` với SHA, ngày, nội dung commit và cập nhật khi chốt bản nộp.

## 3. Báo cáo bug và bằng chứng

- [ ] Với lỗi đã xác minh, lưu hồ sơ Markdown có case ID, FR/SEC, SUT SHA, môi trường, fixture, expected/actual, bằng chứng và ảnh thật. Kiểm duplicate theo endpoint/triệu chứng, đối chiếu mốc commit của issue hiện có.
- [ ] Ghi issue đúng repo [tkob-team/eshop-sut](https://github.com/tkob-team/eshop-sut/issues), đính kèm ảnh cho từng issue, lưu link và ảnh trang issue hiển thị attachment vào báo cáo. Nếu dùng issue có sẵn, ghi rõ kết quả tái xác minh và xác nhận cách ghi nhận theo yêu cầu môn. Bug count lấy từ lỗi duy nhất đã xác minh.

## 4. CI/CD và hai commit minh chứng

- [ ] Tạo `.github/workflows/api-tests.yml` tại repo bài nộp. Checkout SUT theo full SHA, cài dependency bằng lockfile, dựng seed độc lập, chờ backend ready, chạy Newman với môi trường CI. Lưu Newman HTML, JUnit/JSON và backend log kể cả lúc fail. Giữ exit code đỏ nếu Newman fail.
- [ ] Lưu hai commit và hai Actions run thật. Run xanh phải chứng minh toàn bộ API test cases thuộc suite được công bố pass. Run đỏ thay đổi có kiểm soát đúng một assertion trên nhánh minh chứng và cho thấy chính ca đó fail. Kiểm raw report để loại lỗi readiness hoặc lỗi runner. Khôi phục assertion chuẩn sau demo.
- [ ] Nếu SUT đã ghim có bug thật, giữ lần chạy fail và ca bug trong báo cáo. Để có run full-suite xanh, cần baseline đã sửa với commit khác, ghi rõ hai mốc SUT và xác minh lại toàn suite. Khi chưa đạt điều kiện đó, ghi mục toàn suite xanh là chưa đạt.
- [ ] Viết báo cáo CI/CD ngắn có sơ đồ hoặc mô tả pipeline, cấu hình, test counts, SHA, link commit và Actions run, ảnh mỗi run và đường dẫn artifacts.

## 5. Thiết kế generator và AI Audit

- [ ] Sinh viên quyết định thiết kế và tự vẽ sơ đồ generator. Sơ đồ thể hiện đầu vào đặc tả, các bước tạo candidate theo kỹ thuật, traceability, bước human review, kết quả test cases và cách xử lý spec thiếu. Nộp PNG hoặc Mermaid do sinh viên tự làm và pseudocode `.md` hoặc `.py`. Phần thiết kế thuộc rubric 10 điểm.
- [ ] Nếu triển khai thêm, đóng gói thành Agent Skill tái sử dụng, minh họa sinh test cho một API, lưu link demo YouTube. OpenAPI conversion cũng là phần tùy chọn. Audit bản OpenAPI nếu dùng AI sinh.
- [ ] Lưu AI Log từ giai đoạn chuẩn bị, gồm công cụ, ngày giờ, prompt, output cho từng tương tác và link artifact liên quan. Viết AI Audit Report và declaration bắt buộc, đính kèm vào main report. Đối chiếu AI templates và yêu cầu Moodle để chốt biểu mẫu/chữ ký áp dụng.
- [ ] Sinh viên viết và xác nhận AI Critique 200 đến 300 từ về lỗi/thiếu sót thực tế, nguyên nhân và nguyên tắc cộng tác rút ra. Liên hệ bằng chứng với G9.2 Apply, G9.3 Analyse, G9.4 Collaborate và G9.5 Create.

## 6. Ma trận tệp nộp và kiểm tra cuối

| Deliverable bắt buộc | Đường dẫn dự kiến trong repo/ZIP |
| --- | --- |
| Main report Markdown/PDF, API testing, AI Audit appendix, public repo link và Postman features | `reports/main-report.md`, `reports/main-report.pdf` |
| Excel test cases và test summary | `test-cases/hw06-test-cases.xlsx` |
| Postman collection, environment mẫu, test data, Newman HTML và bằng chứng chạy | `postman/`, `results/`, `evidence/postman/` |
| Workflow và báo cáo CI/CD có hai run thật, ảnh, link và SHA | `.github/workflows/api-tests.yml`, `reports/ci-cd-report.md`, `evidence/ci/` |
| Bug report, ảnh lỗi, link issue và ảnh trang GitHub | `bugs/bug-report.md`, `evidence/github-issues/` |
| Sơ đồ tự vẽ và pseudocode | `generator/design.png` hoặc `generator/design.mmd`, `generator/pseudocode.md` |
| AI Audit Report và AI Critique bản Markdown/PDF | `ai-audit/AI-Audit-Report.md`, `ai-audit/AI-Audit-Report.pdf`, `ai-audit/AI-Critique.md`, `ai-audit/AI-Critique.pdf` |
| Log commit, bảng tự chấm và tổng kết số ca/bug | `git-commit-log.txt`, `README.md` |

- [ ] Sau human review, đối chiếu toàn bộ số liệu giữa Workbook, Newman, README và main report. Chấm theo rubric 30 + 30 + 30 + 10 từ bằng chứng thực tế.
- [ ] Xuất PDF, mở lại để kiểm tiếng Việt, bảng, ảnh, link và AI Audit appendix. Kiểm public repo có collections, scripts, reports, Git log và link bằng chứng đúng. Kiểm nội dung công khai trước khi push.
- [ ] Tạo ZIP trong thư mục `hw06` theo tên `23120262_HW06_AI_API_<SelfAssessedGrade>.zip`, với điểm ba chữ số từ `000` đến `100`. Kiểm manifest, mở thử ZIP, kiểm dung lượng và đảm bảo có tệp cần thiết ngay trong gói. Đối chiếu Moodle trước khi nộp và lưu xác nhận sau nộp.
- [ ] Chuẩn bị vấn đáp 5 đến 7 phút nếu được chọn. Chọn một ví dụ cho audit, ca tự thêm, bug thật hoặc lý do loại ca fail, hai CI run và thiết kế generator.
