# Chỉ mục evidence

Ảnh chụp bằng Playwright Chromium trên Windows. Các trang evidence local đọc trực tiếp từ log và JSON đã chạy. Ảnh GitHub được chụp sau khi kiểm tra attachment thực sự tải tại mỗi issue hoặc comment.

| Nhóm | Ảnh và nguồn |
| --- | --- |
| Header MSSV | [Ảnh pre-request console và backend](postman/pre-request-console.png), [console Newman](../results/upstream/newman-console.log), [backend log](../results/upstream/backend.log) |
| Newman HTML | [Ảnh dashboard](postman/newman-upstream.png), [HTML gốc](../results/upstream/newman.html), [JSON](../results/upstream/summary.json) |
| CI/CD | [Run xanh](ci/green.png), [run đỏ](ci/red.png), [báo cáo CI](../reports/ci-cd-report.md) |
| Bug và GitHub Issues | [Tám hồ sơ lỗi, ảnh local và ảnh issue](../bugs/bug-reports.md) |

Ảnh pre-request ghi nhận dòng console thật của Newman và header backend nhận. Newman report ẩn nội dung header và body để tệp công khai chỉ giữ thông tin cần chấm. Trang HTML nguồn của bằng chứng local được tạo trực tiếp từ dữ liệu `results/upstream/summary.json`.
