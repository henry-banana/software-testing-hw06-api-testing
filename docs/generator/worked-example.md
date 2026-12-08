# Worked example cho login

**Đầu vào** POST /api/login, API spec mục 1.2, FR-02. Tham số gồm email và password. FR-02 quy định bộ đếm tăng một, khóa sau ba lần sai liên tiếp và kéo dài 30 giây.

| Candidate | Cách tạo | Căn cứ |
| --- | --- | --- |
| A01 | Hai phân vùng hợp lệ, response có JWT và user | API spec mục 1.2 |
| A19 | Email hợp lệ chưa đăng ký, password có kiểu hợp lệ, thông báo lỗi chung | FR-02 |
| A32 | State có một lần sai, thực hiện một lần sai, xác minh counter bằng 2 và chưa khóa | FR-02 |
| A33 | State có hai lần sai, sau lần sai tiếp theo kiểm mốc khóa quanh 30 giây | FR-02 |

Bước audit kiểm tra phạm vi email format, thời điểm đọc đồng hồ server và cách chuẩn bị state độc lập. Newman kiểm status/schema. Trạng thái khóa dùng kiểm SQLite riêng. [Catalog A](../../data/cases/a-login.mjs), [audit A](../../ai-audit/case-review/pool-a.md)
