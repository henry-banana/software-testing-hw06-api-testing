# Báo cáo CI/CD HW06

Workflow checkout hai repo, tải Node theo `.node-version`, cài dependency từ lockfile, kiểm tra collection khớp catalog, khởi động eShop trong runtime cô lập, chờ endpoint `/api/categories` sẵn sàng rồi chạy Newman. Job lưu HTML, JUnit, JSON và log backend kể cả khi fail. Quyền Actions dùng `contents: read`. [Workflow](../.github/workflows/api-tests.yml)

Push lên `main` chạy mode `reference`. Mode `upstream` chạy qua `workflow_dispatch`. Reference giữ nguyên toàn bộ 120 case ID và oracle, áp dụng các bản vá nghiệp vụ và bảo mật trên bản sao tạm của server trong runtime CI. [Mã thay đổi reference](../scripts/reference-fixes.mjs)

| Run | Commit | Kết quả đã đối chiếu | Evidence |
| --- | --- | --- | --- |
| Xanh, reference | [ce31ffb](https://github.com/henry-banana/software-testing-hw06-api-testing/commit/ce31ffb969c4133464fabafc5b9f4153ff044154) | 120 ca, 120 pass, 0 fail | [Actions](https://github.com/henry-banana/software-testing-hw06-api-testing/actions/runs/48032840984), [ảnh](../evidence/ci/green.png), [JSON tải về](../results/ci-green/summary.json) |
| Đỏ, reference và oracle minh chứng | [5fe5004](https://github.com/henry-banana/software-testing-hw06-api-testing/commit/5fe5004857c78338c9059c66e26dccb0027733e8) | 120 ca, 119 pass, 1 fail A01 | [Actions](https://github.com/henry-banana/software-testing-hw06-api-testing/actions/runs/48032953115), [ảnh](../evidence/ci/red.png), [JSON tải về](../results/ci-red/summary.json) |

Run đỏ đổi riêng expected status của `A01` từ HTTP 200 sang 201 trong `data/ci-controls.mjs`, trong khi actual từ backend vẫn là 200. Commit này nằm ở nhánh `test/hw06-ci-red`; nhánh `main` giữ oracle 200. Cả hai run đều ghi nhận đủ 280 HTTP request trên backend với 0 request sai hoặc thiếu `X-Student-Id`.

[Newman trên SUT gốc](../results/upstream/summary.json) thực thi đủ 120 ca (105 ca AI + 15 ca mở rộng), ghi nhận 108 pass và 12 fail thuộc 8 nhóm lỗi thực tế trên SUT.
