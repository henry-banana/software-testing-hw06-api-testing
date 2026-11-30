# Thành phần sinh viên thực hiện

## Human audit

Mở file theo Pool trong [case-review](case-review/) và workbook. Mỗi ca cần một quyết định VALID, INVALID hoặc INCOMPLETE. Ghi lý do khi giữ, sửa hoặc loại. Cột dự thảo giải thích phần rà của Codex.

## Ca kiểm thử tự bổ sung

Mỗi Pool cần tối thiểu năm ca do sinh viên tự đề xuất sau khi đọc 35 ca AI. Mỗi ca điền ID, partition hoặc transition, precondition, dữ liệu, expected theo FR/SEC, lý do AI bỏ sót và cách thu kết quả. Ghi nguồn tác giả trước khi nối thêm vào collection và chạy lại để cập nhật workbook, báo cáo và CI.

| Pool | ID dành sẵn | Kịch bản và lý do AI bỏ sót |
| --- | --- | --- |
| A | A-H01 đến A-H05 | |
| B | B-H01 đến B-H05 | |
| C | C-H01 đến C-H05 | |

## Sơ đồ generator

Sinh viên chốt các quyết định thiết kế và tự vẽ sơ đồ PNG hoặc Mermaid theo đề. Lưu cùng [pseudocode](../docs/generator/pseudocode.md) để đối chiếu hai phần. Ghi ngày và công cụ tự vẽ.

## Xác nhận cuối

- Kiểm tra đối chiếu bộ ba API với các bạn trong nhóm.
- Duyệt AI Critique và khai báo theo mẫu áp dụng trên Moodle.
- Bổ sung ảnh Postman Console nếu muốn đối chiếu trực tiếp từ app với dòng pre-request của Newman đã chụp.
- Ghi lại deadline Moodle và xác nhận nội dung trước PDF.
