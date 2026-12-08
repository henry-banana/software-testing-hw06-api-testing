# CSC13003 HW06 API Testing

Bài cá nhân của Tống Dương Thái Hòa, MSSV 23120262. Bộ kiểm thử Newman chạy trên EShop backend Node.js và SQLite tại commit `de0f48f5b40939692e7029943295d44788f617ea`.

## Báo cáo và tài liệu

| Mục | Tệp |
| --- | --- |
| Tổng hợp | [Báo cáo chính](23120262_Report.md), [checklist](TASKS.md), [nguồn tham khảo](REFERENCES.md) |
| Thiết kế và chạy test | [Workbook](test-cases/23120262_HW06_Test_Cases.xlsx), [runbook](docs/test-workflow.md), [collection](postman/hw06-eshop.postman_collection.json), [data-driven](postman/hw06-login-data.postman_collection.json) |
| Kết quả | [Newman và các lượt chạy](results/README.md), [Playwright evidence](evidence/README.md), [CI/CD](reports/ci-cd-report.md) |
| Bug | [Tám hồ sơ lỗi](bugs/bug-reports.md), [Issue tracker](https://github.com/tkob-team/eshop-sut/issues) |
| AI Audit | [AI Audit Report](ai-audit/AI-Audit-Report.md), [AI Log](ai-audit/AI-LOG.md), [AI Critique](ai-audit/AI-Critique.md), [AI-03](<ai-audit/[AI-03] - FIT@HCMUS - AI Disclosure Form_Vn.md>), [AI-04](<ai-audit/[AI-04] - FIT@HCMUS - AI Reflective Statement_Vn.md>), [AI-05](<ai-audit/[AI-05] - FIT@HCMUS - AI Privacy Checklist_Vn.md>) |
| Thiết kế generator | [Sơ đồ PNG](docs/generator/api-test-generator-diagram.png), [HTML tương tác](docs/generator/api-test-generator-diagram.html), [Mermaid](docs/generator/diagram.mmd), [Pseudocode](docs/generator/pseudocode.md), [worked example](docs/generator/worked-example.md), [Agent Skill](.agents/skills/api-test-generator/SKILL.md) |
| Git | [Commit log](git-commit-log.txt), [repo public](https://github.com/henry-banana/software-testing-hw06-api-testing) |

## Tóm tắt trên SUT gốc

| Pool | API | AI sinh | Ca mở rộng | Đã chạy | Pass | Fail | Blocked | Số nhóm lỗi |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | `POST /api/login` | 35 | 5 | 40 | 36 | 4 | 0 | 2 (`HW06-A01`, `HW06-A02`) |
| B | `POST /api/checkout` | 35 | 5 | 40 | 35 | 5 | 0 | 4 (`HW06-B01`..`HW06-B04`) |
| C | `PUT /api/admin/orders/:id/status` | 35 | 5 | 40 | 37 | 3 | 0 | 2 (`HW06-C01`, `HW06-C02`) |
| Tổng | 3 API | 105 | 15 | 120 | 108 | 12 | 0 | 8 |

Tám nhóm lỗi đã xác minh qua hai lượt chạy độc lập trên SUT gốc (`120` ca, `280` HTTP requests đều có `X-Student-Id: 23120262`), lập 6 issue mới (`#316`, `#335`–`#339`) và bổ sung bằng chứng trên 2 issue liên quan (`#280`, `#219`). Bản `reference` trên CI đạt `120/120` pass và nhánh demo đỏ `test/hw06-ci-red` fail đúng `A01`.

## Tự đánh giá

| Tiêu chí | Điểm tối đa | Tự đánh giá |
| --- | ---: | ---: |
| API 1 (`POST /api/login`) — full pipeline | 30 | 30 |
| API 2 (`POST /api/checkout`) — full pipeline | 30 | 30 |
| API 3 (`PUT /api/admin/orders/:id/status`) — full pipeline | 30 | 30 |
| Thiết kế AI-driven API test generator (Agent Skill, pseudocode, sơ đồ kiến trúc) | 10 | 10 |
| Tổng | 100 | 100 |
