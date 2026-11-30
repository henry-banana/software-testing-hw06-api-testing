# Audit kỹ thuật dự thảo Pool A

Codex đề xuất nhãn và lý do dựa trên đặc tả. Cột Human review để sinh viên tự quyết định VALID, INVALID hoặc INCOMPLETE và ghi lý do nếu sửa.

| ID | Tình huống | Nhãn dự thảo | Lý do hoặc cách xử lý | Human review |
| --- | --- | --- | --- | --- |
| A01 | Tài khoản hợp lệ | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A02 | Email có plus tag | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A03 | Email có dấu chấm | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A04 | Email có dấu gạch | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A05 | Email có subdomain | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A06 | Password chứa Unicode | INCOMPLETE | Giới hạn độ phức tạp khi đăng ký chưa được dùng làm quy tắc login. Dùng mật khẩu đã gieo trong fixture và chỉ kiểm khớp chính xác. | |
| A07 | Password có dấu cách giữa chuỗi | INCOMPLETE | Tách kiểm chuỗi đã lưu khỏi giả định API tự trim. Fixture giữ khoảng trắng giữa chuỗi. | |
| A08 | Password có ký tự dấu câu | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A09 | Password dài hợp lệ | INCOMPLETE | Đề chưa nêu max length ở login. Ca này thử một giá trị dài đã gieo và không suy ra ngưỡng trên. | |
| A10 | Không có email | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A11 | Email null | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A12 | Email rỗng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A13 | Email toàn khoảng trắng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A14 | Email kiểu số | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A15 | Email kiểu boolean | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A16 | Email thiếu @ | INCOMPLETE | Quy tắc type=email trong FR-02 thuộc UI. Với backend, ca này chỉ kiểm từ chối credential không khớp. | |
| A17 | Email thiếu local-part | INCOMPLETE | Không gán HTTP 400 riêng cho format email. Chỉ yêu cầu từ chối đăng nhập. | |
| A18 | Email thiếu domain | INCOMPLETE | Không gán HTTP 400 riêng cho format email. Chỉ yêu cầu từ chối đăng nhập. | |
| A19 | Email hợp lệ chưa đăng ký | INCOMPLETE | Thông báo chung là FR-02. Câu trả lời cụ thể được dùng như điểm đối chiếu của fixture SUT đã ghim. | |
| A20 | Không có password | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A21 | Password null | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A22 | Password rỗng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A23 | Password toàn khoảng trắng | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A24 | Password kiểu số | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A25 | Password kiểu boolean | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A26 | Password đúng format nhưng sai | INCOMPLETE | So với ca email chưa đăng ký A19. Câu lỗi cụ thể không phải schema chuẩn có version. | |
| A27 | Đăng nhập đúng sau một lần sai | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A28 | Đăng nhập đúng sau hai lần sai | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A29 | Đăng nhập trong thời gian khóa | INCOMPLETE | Tách trạng thái khóa khỏi ca tăng bộ đếm. Gieo mốc khóa ở tương lai và đối chiếu mã HTTP hiện hành. | |
| A30 | Đăng nhập khi thời gian khóa đã qua | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A31 | Lần sai đầu tiên tăng đúng một | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A32 | Lần sai thứ hai chưa khóa | VALID | Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định. | |
| A33 | Lần sai thứ ba bắt đầu khóa 30 giây | INCOMPLETE | Dùng thời gian server và chênh lệch quanh 30 giây. Kiểm SQLite ngay sau request thay vì ngủ và suy ra từ thời gian chạy. | |
| A34 | Đăng nhập đúng đặt lại bộ đếm | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
| A35 | Đăng nhập đúng tài khoản có tên tiếng Việt | VALID | Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên. | |
