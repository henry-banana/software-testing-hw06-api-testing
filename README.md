# CSC13003 HW06 API Testing

Bài cá nhân của Tống Dương Thái Hòa, MSSV 23120262. Newman kiểm eShop trên backend Node.js và SQLite tại commit de0f48f5b40939692e7029943295d44788f617ea. Bản này dành cho vòng rà soát trước PDF.

## Báo cáo và cách chạy

| Mục | Tệp |
| --- | --- |
| Tổng hợp | [Báo cáo chính](23120262_Report.md), [checklist](TASKS.md), [nguồn tham khảo](REFERENCES.md) |
| Thiết kế và chạy test | [Workbook](test-cases/23120262_HW06_Test_Cases.xlsx), [runbook](docs/test-workflow.md), [collection](postman/hw06-eshop.postman_collection.json), [data-driven](postman/hw06-login-data.postman_collection.json) |
| Kết quả | [Newman và các lượt chạy](results/README.md), [Playwright evidence](evidence/README.md), [CI/CD](reports/ci-cd-report.md) |
| Bug | [Ba hồ sơ lỗi](bugs/bug-reports.md), [Issue tracker](https://github.com/tkob-team/eshop-sut/issues) |
| AI | [Audit](ai-audit/AI-Audit-Report.md), [AI Log](ai-audit/AI-LOG.md), [AI Critique dự thảo](ai-audit/AI-Critique.md), [human review](ai-audit/student-review.md) |
| Thiết kế generator | [Pseudocode](docs/generator/pseudocode.md), [Agent Skill](.agents/skills/api-test-generator/SKILL.md) |
| Git | [Commit log](git-commit-log.txt), [repo public](https://github.com/henry-banana/software-testing-hw06-api-testing) |

## Tóm tắt trên SUT gốc

| Pool | API | AI sinh | SV thêm | Executed | Pass | Fail | Blocked |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| A | POST /api/login | 35 | 0 | 35 | 32 | 3 | 0 |
| B | POST /api/checkout | 35 | 0 | 35 | 34 | 1 | 0 |
| C | PUT /api/admin/orders/:id/status | 35 | 0 | 34 | 33 | 1 | 1 |
| Tổng | 3 API | 105 | 0 | 104 | 99 | 5 | 1 |

Ba nhóm lỗi đã xác minh trong hai lượt SUT gốc. Một issue mới (#316), hai issue đã có được bổ sung bằng chứng (#280 và #219). Mọi request backend quan sát đều có X-Student-Id: 23120262. Reference trên CI đạt 104/104 và commit demo đỏ fail đúng A01.

## Tự đánh giá

| Tiêu chí | Điểm tối đa | Tự đánh giá |
| --- | ---: | --- |
| API 1, full pipeline | 30 | Chờ human audit và ca sinh viên |
| API 2, full pipeline | 30 | Chờ human audit và ca sinh viên |
| API 3, full pipeline | 30 | Chờ human audit, ca sinh viên và oracle C15 |
| Thiết kế AI-driven API test generator | 10 | Chờ sơ đồ tự vẽ và thiết kế cuối |
| Tổng | 100 | Chờ sinh viên chốt |

Repo chứa báo cáo nguồn, workbook và evidence để review. PDF và ZIP cuối được thực hiện sau vòng review.
