# Kết quả API Testing

| Run | Expected | Pass | Fail | Bằng chứng |
| --- | ---: | ---: | ---: | --- |
| SUT gốc | 120 | 108 | 12 | [HTML](upstream/newman.html), [JSON](upstream/summary.json), [console](upstream/newman-console.log), [backend](upstream/backend.log) |
| SUT gốc chạy lại | 120 | 108 | 12 | [HTML](upstream-recheck/newman.html), [JSON](upstream-recheck/summary.json) |
| Reference local | 120 | 120 | 0 | [HTML](reference/newman.html), [JSON](reference/summary.json) |
| Data-driven | 3 | 3 | 0 | [HTML](data/newman.html), [JSON](data/summary.json), [iteration data](../data/login-iterations.json) |

Case ID fail trong hai lần chạy SUT gốc gồm `A31`, `A32`, `A33`, `A-H01`, `B34`, `B-H01`, `B-H02`, `B-H03`, `B-H04`, `C24`, `C-H01` và `C-H02`. Số request quan sát ở backend là 280 trong mỗi full run (gồm request chính, setup và readiness), tất cả đều mang `X-Student-Id: 23120262`. Workbook đếm theo Case ID duy nhất.

[Hai lượt GitHub Actions](../reports/ci-cd-report.md) có JSON tải từ artifact tại `ci-green` và `ci-red`.
