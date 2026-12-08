# Kết quả Audit Test Case Pool A

Tổng hợp đánh giá từng ca AI sinh (35 ca) và 5 ca mở rộng do tác giả bổ sung dựa trên đặc tả API và SRS EShop.

## 1. Đánh giá 35 ca AI sinh

| ID | Tình huống | Nhãn Audit | Lý do và cách xử lý |
| --- | --- | --- | --- |
| A01 | Tài khoản hợp lệ | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A02 | Email có plus tag | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A03 | Email có dấu chấm | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A04 | Email có dấu gạch | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A05 | Email có subdomain | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A06 | Password chứa Unicode | INCOMPLETE | Giới hạn độ phức tạp khi đăng ký chưa được dùng làm quy tắc login. Dùng mật khẩu đã gieo trong fixture và chỉ kiểm khớp chính xác. |
| A07 | Password có dấu cách giữa chuỗi | INCOMPLETE | Tách kiểm chuỗi đã lưu khỏi giả định API tự trim. Fixture giữ khoảng trắng giữa chuỗi. |
| A08 | Password có ký tự dấu câu | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A09 | Password dài hợp lệ | INCOMPLETE | Đề chưa nêu max length ở login. Ca này thử một giá trị dài đã gieo và không suy ra ngưỡng trên. |
| A10 | Không có email | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A11 | Email null | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A12 | Email rỗng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A13 | Email toàn khoảng trắng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A14 | Email kiểu số | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A15 | Email kiểu boolean | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A16 | Email thiếu @ | INCOMPLETE | Quy tắc type=email trong FR-02 thuộc UI. Với backend, ca này chỉ kiểm từ chối credential không khớp. |
| A17 | Email thiếu local-part | INCOMPLETE | Không gán HTTP 400 riêng cho format email. Chỉ yêu cầu từ chối đăng nhập. |
| A18 | Email thiếu domain | INCOMPLETE | Không gán HTTP 400 riêng cho format email. Chỉ yêu cầu từ chối đăng nhập. |
| A19 | Email hợp lệ chưa đăng ký | INCOMPLETE | Thông báo chung là FR-02. Câu trả lời cụ thể được dùng như điểm đối chiếu của fixture SUT đã ghim. |
| A20 | Không có password | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A21 | Password null | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A22 | Password rỗng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A23 | Password toàn khoảng trắng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A24 | Password kiểu số | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A25 | Password kiểu boolean | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A26 | Password đúng format nhưng sai | INCOMPLETE | So với ca email chưa đăng ký A19. Câu lỗi cụ thể không phải schema chuẩn có version. |
| A27 | Đăng nhập đúng sau một lần sai | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A28 | Đăng nhập đúng sau hai lần sai | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A29 | Đăng nhập trong thời gian khóa | INCOMPLETE | Tách trạng thái khóa khỏi ca tăng bộ đếm. Gieo mốc khóa ở tương lai và đối chiếu mã HTTP hiện hành. |
| A30 | Đăng nhập khi thời gian khóa đã qua | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A31 | Lần sai đầu tiên tăng đúng một | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A32 | Lần sai thứ hai chưa khóa | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. |
| A33 | Lần sai thứ ba bắt đầu khóa 30 giây | INCOMPLETE | Dùng thời gian server và chênh lệch quanh 30 giây. Kiểm SQLite ngay sau request thay vì ngủ và suy ra từ thời gian chạy. |
| A34 | Đăng nhập đúng đặt lại bộ đếm | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |
| A35 | Đăng nhập đúng tài khoản có tên tiếng Việt | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. |

## 2. Năm ca mở rộng bổ sung

| ID | Tình huống | Yêu cầu | Kỳ vọng | Lý do AI bỏ sót |
| --- | --- | --- | --- | --- |
| A-H01 | Response đăng nhập không lộ trường password và reset_token | FR-02, SEC-01 | HTTP 200, user JSON không chứa trường password hoặc reset_token | AI chỉ sinh JSON Schema kiểm tra các trường bắt buộc (id, name, email), thiếu assertion phủ định rò rỉ trường nhạy cảm (password, reset_token). |
| A-H02 | Payload SQL Injection ở trường email | FR-02, SEC-05 | HTTP 4xx, trả error JSON, không cấp JWT | AI chỉ phân vùng định dạng/kiểu email mà bỏ qua payload SQL injection chủ động. |
| A-H03 | Payload SQL Injection ở trường password với email hợp lệ | FR-02, SEC-05 | HTTP 4xx, trả error JSON, không bypass xác thực | AI chỉ dùng chuỗi sai thông thường cho password, chưa thử SQLi trên tài khoản tồn tại. |
| A-H04 | Sai mật khẩu khi tài khoản đang khóa không tăng thêm bộ đếm | FR-02 | HTTP 403, bộ đếm login_attempts trong SQLite giữ nguyên 3 | AI mới thử A29 với mật khẩu đúng lúc đang khóa, chưa kiểm bất biến trạng thái bộ đếm khi gửi mật khẩu sai trong thời gian khóa. |
| A-H05 | JWT trả về đúng cấu trúc 3 phần và khớp claims id, role | FR-02, SEC-02 | HTTP 200, JWT có 3 phần Base64URL, payload khớp user.id và role='user' | AI chỉ kiểm token là chuỗi không rỗng, chưa giải mã và xác minh claims phân quyền trong JWT. |
