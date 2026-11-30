# HW06 AI Log

Công cụ đối thoại là OpenAI Codex trong ứng dụng Codex Desktop. Mốc giờ theo nhật ký phiên, UTC+07:00. Output ghi tóm tắt và liên kết hiện vật.

## Tương tác 01, 30/11/2026 12:37:52

**Prompt thực tế**

```text
[@mattpocock-skills](plugin://mattpocock-skills@mattpocock) Xem yêu cầu bài tập [hw06](hw06/) và lên list toàn bộ cần làm và setup cái [software-testing-hw06-api-testing](hw06/software-testing-hw06-api-testing/) . Có thể tham khảo từ những hw cũ và những conversation cũ để nắm quy trình thực hiện.
Chỗ đặt issues là ở [https://github.com/tkob-team/eshop-sut](https://github.com/tkob-team/eshop-sut).

Tìm những repo bài tập tương tự trên github để tham khảo trước nữa.

Giờ liệt kê chi tiết vậy cần làm đi.
```

**Output** Đối chiếu đề PDF, đặc tả, HW cũ và repo mẫu. Đề xuất login, checkout và admin order status, ghi checklist, README và tài liệu tham khảo. [Checklist](../TASKS.md), [nguồn](../REFERENCES.md)

## Tương tác 02, 30/11/2026 12:44:30

**Prompt thực tế**

```text
Ok làm hết toàn bộ yêu cầu cho đến 100/100 luôn đi, dừng ở việc chưa xuất pdf để t check thôi. evidence vẫn dùng playwright như những hw khác. Format repo như những hw cũ, có thể check ở D:\Workspace\Study\courses-fit-hcmus\2026-2027\csc13003-testing
```

**Output** Codex phân tích contract, FR, SEC và partitions, tạo 105 ứng viên theo từng Pool, lập draft audit, viết collection và fixture, chạy Newman, kiểm SQLite, tạo workbook, chạy GitHub Actions và chụp bằng chứng bằng Playwright. Issue #316 được tạo và hai issue đã có được bổ sung bằng chứng. [Catalog](../data/cases/), [Newman](../results/README.md), [Workbook](../test-cases/23120262_HW06_Test_Cases.xlsx), [CI](../reports/ci-cd-report.md), [bug report](../bugs/bug-reports.md)

## Tương tác 03, 30/11/2026 12:48:31

**Prompt thực tế qua câu trả lời trong ứng dụng**

```text
Bộ 3 cái đó là của t đúng không, mấy người kia không được đụng phải kh
```

**Output** Codex xác nhận bộ ba đang dùng cho bài cá nhân và giải thích yêu cầu đề về trùng tổ hợp ba API. Việc đối chiếu với lựa chọn của các bạn khác chưa có dữ liệu. [Phạm vi](../README.md)

## Các bước trong lượt triển khai

| Bước | Đầu ra và xử lý |
| --- | --- |
| Chốt nguồn | So FR-02, FR-08, FR-10, FR-12 và FR-18 với API spec, tách oracle rõ khỏi điểm cần xác nhận. |
| Sinh ca | Pool A dùng phân vùng credential và trạng thái khóa. Pool B dùng giỏ, địa chỉ và postcondition. Pool C dùng ma trận trạng thái và phân vùng path/body. Ba commit generate lưu trong Git log. |
| Rà kỹ thuật | Ghi nhãn và lý do riêng cho 105 ca. C15 còn thiếu oracle. Cột sinh viên giữ chỗ cho quyết định audit thật. |
| Kiểm script | Lượt thử đầu lộ lỗi top-level await trong Newman. Sau đó đổi sang IIFE và wrapper callback. Kiểm đếm chuyển sang request chính và assertion events theo case ID. |
| Chạy và kiểm lại | SUT gốc 104 ca, 99 pass, 5 fail ở hai lượt chạy. Reference 104 pass. Data-driven 3 pass. CI đỏ có đúng A01 fail chủ đích. |
| Ghi hồ sơ | Tách nội dung AI soạn, raw output do công cụ sinh và phần sinh viên xác nhận. |
