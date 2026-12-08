# Kết quả Audit Test Case Pool C

Tổng hợp đánh giá từng ca AI sinh (35 ca) và 5 ca mở rộng do tác giả bổ sung dựa trên đặc tả API và SRS EShop.

## 1. Đánh giá 35 ca AI sinh

| ID | Tình huống | Nhãn Audit | Lý do và cách xử lý |
| --- | --- | --- | --- |
| C01 | pending → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C02 | pending → confirmed | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. |
| C03 | pending → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C04 | pending → delivered | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C05 | pending → canceled | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. |
| C06 | confirmed → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C07 | confirmed → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C08 | confirmed → shipping | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. |
| C09 | confirmed → delivered | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C10 | confirmed → canceled | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. |
| C11 | shipping → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C12 | shipping → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C13 | shipping → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C14 | shipping → delivered | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. |
| C15 | shipping → canceled | INCOMPLETE | Sơ đồ trạng thái FR-10 chỉ cho phép hủy từ pending và confirmed; câu diễn giải dòng 161 ghi chung cho admin thao tác. Chốt đối chiếu theo sơ đồ trạng thái (từ chối 4xx khi chuyển từ shipping sang canceled) và ghi nhận điểm mâu thuẫn tài liệu. |
| C16 | delivered → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C17 | delivered → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C18 | delivered → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C19 | delivered → delivered | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C20 | delivered → canceled | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C21 | canceled → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C22 | canceled → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C23 | canceled → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C24 | canceled → delivered | VALID | FR-10 đặt canceled là trạng thái kết thúc. Kiểm cả phản hồi và trạng thái persisted. |
| C25 | canceled → canceled | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C26 | Status không thuộc enum | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C27 | Status sai kiểu chữ | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C28 | Status chuỗi rỗng | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. |
| C29 | Status null | INCOMPLETE | Ca null kiểm enum. Đặc tả chưa quy định một mã lỗi riêng cho null. |
| C30 | Status kiểu số | INCOMPLETE | Dùng phân vùng sai kiểu số. Mã lỗi cụ thể với status sai kiểu chưa được quy định. |
| C31 | Status vắng mặt | INCOMPLETE | Dùng object rỗng cho field thiếu. Tránh gửi body không phải JSON rồi nhầm sang kiểm parser. |
| C32 | Order ID không tồn tại | INCOMPLETE | Mã 404 được dùng cho fixture đối chiếu theo hành vi API hiện có. Đặc tả không liệt kê response error. |
| C33 | Order ID không phải số | INCOMPLETE | Không giả định 400 cho path ID sai định dạng khi contract chưa nêu. |
| C34 | Request admin thiếu Authorization | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. |
| C35 | Request admin có bearer không hợp lệ | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. |

## 2. Năm ca mở rộng bổ sung

| ID | Tình huống | Yêu cầu | Kỳ vọng | Lý do AI bỏ sót |
| --- | --- | --- | --- | --- |
| C-H01 | Tài khoản user thường gọi API admin xác nhận đơn hàng | FR-12, SEC-03 | HTTP 403 error JSON và trạng thái đơn trong SQLite giữ nguyên pending | AI chỉ kiểm tra thiếu/sai token (SEC-02) và luôn dùng tài khoản admin cho các ca có JWT, bỏ sót leo thang đặc quyền từ user thường (SEC-03). |
| C-H02 | Tài khoản user khác gọi API admin hủy đơn không thuộc sở hữu | FR-12, SEC-03 | HTTP 403 error JSON và trạng thái đơn giữ nguyên confirmed | AI không kiểm kịch bản kết hợp IDOR xuyên người dùng với leo thang quyền admin. |
| C-H03 | Request admin gửi header Bearer rỗng | FR-12, SEC-02 | 401 hoặc 403, trạng thái đơn giữ nguyên | AI đã sinh ca Bearer rỗng ở Pool B (B29) nhưng bỏ sót ở Pool C. |
| C-H04 | Order ID bằng 0 trên đường dẫn | FR-18 | 404, fixture gốc giữ nguyên | AI chỉ thử ID lớn 999999 và chuỗi chữ, bỏ qua giá trị biên 0. |
| C-H05 | Payload SQL Injection trong tham số đường dẫn order ID | FR-18, SEC-05 | HTTP 404, không thay đổi trạng thái đơn hàng nào | AI chưa kiểm tra SQL injection ở path parameter :id. |
