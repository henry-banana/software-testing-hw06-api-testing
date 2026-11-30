# Kết quả API Testing

| Run | Expected | Pass | Fail | Bằng chứng |
| --- | ---: | ---: | ---: | --- |
| SUT gốc | 104 | 99 | 5 | [HTML](upstream/newman.html), [JSON](upstream/summary.json), [console](upstream/newman-console.log), [backend](upstream/backend.log) |
| SUT gốc chạy lại | 104 | 99 | 5 | [HTML](upstream-recheck/newman.html), [JSON](upstream-recheck/summary.json) |
| Reference local | 104 | 104 | 0 | [HTML](reference/newman.html), [JSON](reference/summary.json) |
| Data-driven | 3 | 3 | 0 | [HTML](data/newman.html), [JSON](data/summary.json), [iteration data](../data/login-iterations.json) |

Case ID fail trong hai lần chạy SUT gốc gồm A31, A32, A33, B34 và C24. C15 là BLOCKED trước khi chạy. Số request quan sát ở backend là 247 trong mỗi full run, gồm request chính, setup, postcondition và readiness. Workbook đếm theo case ID.

[Hai lượt GitHub Actions](../reports/ci-cd-report.md) có thêm JSON tải từ artifact tại ci-green và ci-red.
