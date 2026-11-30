# Báo cáo CI/CD HW06

Workflow checkout hai repo, tải Node theo .node-version, cài dependency từ lockfile, kiểm collection khớp catalog, khởi động eShop trong runtime mới, chờ categories ready rồi chạy Newman. Job lưu HTML, JUnit, JSON và log backend kể cả khi fail. Quyền Actions dùng contents read. [Workflow](../.github/workflows/api-tests.yml)

Push chạy mode reference. Mode upstream chạy qua workflow_dispatch. Reference giữ nguyên case ID và oracle, áp dụng ba nhóm thay đổi nghiệp vụ trên bản sao server. [Mã thay đổi reference](../scripts/reference-fixes.mjs)

| Run | Commit | Kết quả đã đối chiếu | Evidence |
| --- | --- | --- | --- |
| Xanh, reference | [c3a1112](https://github.com/henry-banana/software-testing-hw06-api-testing/commit/c3a111285a7bd651d05dd2724f238d3320664cad) | 104 ca, 104 pass, 0 fail | [Actions](https://github.com/henry-banana/software-testing-hw06-api-testing/actions/runs/46363155847), [ảnh](../evidence/ci/green.png), [JSON tải về](../results/ci-green/summary.json) |
| Đỏ, reference và oracle minh chứng | [abe82be](https://github.com/henry-banana/software-testing-hw06-api-testing/commit/abe82be8d7d2b5fcbf6f5d6bba3ea8a5a1c081b5) | 104 ca, 103 pass, 1 fail A01 | [Actions](https://github.com/henry-banana/software-testing-hw06-api-testing/actions/runs/46363204425), [ảnh](../evidence/ci/red.png), [JSON tải về](../results/ci-red/summary.json) |

Run đỏ đổi riêng expected status của A01 từ HTTP 200 sang 201. Actual vẫn là 200. Commit này nằm ở nhánh test/hw06-ci-red. Nhánh main dùng oracle 200. Hai run quan sát đủ 247 request trên backend và 0 request sai hoặc thiếu MSSV. C15 đang BLOCKED do oracle chưa rõ, được giữ trong danh mục 105 ca AI. Ca sinh viên tự bổ sung sẽ cập nhật kết quả sau khi có nội dung.

[Newman trên SUT gốc](../results/upstream/summary.json) có 5 ca fail. Đây là kết quả dùng trong báo cáo chất lượng API.
