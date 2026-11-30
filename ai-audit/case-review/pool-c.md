# Audit kỹ thuật dự thảo Pool C

Codex đề xuất nhãn và lý do dựa trên đặc tả. Cột Human review để sinh viên tự quyết định VALID, INVALID hoặc INCOMPLETE và ghi lý do nếu sửa.

| ID | Tình huống | Nhãn dự thảo | Lý do hoặc cách xử lý | Human review |
| --- | --- | --- | --- | --- |
| C01 | pending → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C02 | pending → confirmed | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. | |
| C03 | pending → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C04 | pending → delivered | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C05 | pending → canceled | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. | |
| C06 | confirmed → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C07 | confirmed → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C08 | confirmed → shipping | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. | |
| C09 | confirmed → delivered | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C10 | confirmed → canceled | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. | |
| C11 | shipping → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C12 | shipping → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C13 | shipping → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C14 | shipping → delivered | VALID | Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request. | |
| C15 | shipping → canceled | INCOMPLETE | Sơ đồ và ghi chú về admin hủy khi shipping chưa cho expected rõ ràng. Giữ ca trong audit và chờ xác nhận. | |
| C16 | delivered → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C17 | delivered → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C18 | delivered → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C19 | delivered → delivered | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C20 | delivered → canceled | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C21 | canceled → pending | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C22 | canceled → confirmed | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C23 | canceled → shipping | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C24 | canceled → delivered | VALID | FR-10 đặt canceled là trạng thái kết thúc. Kiểm cả phản hồi và trạng thái persisted. | |
| C25 | canceled → canceled | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C26 | Status không thuộc enum | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C27 | Status sai kiểu chữ | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C28 | Status chuỗi rỗng | VALID | Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái. | |
| C29 | Status null | INCOMPLETE | Ca null kiểm enum. Đặc tả chưa quy định một mã lỗi riêng cho null. | |
| C30 | Status kiểu số | INCOMPLETE | Dùng phân vùng sai kiểu số. Mã lỗi cụ thể với status sai kiểu chưa được quy định. | |
| C31 | Status vắng mặt | INCOMPLETE | Dùng object rỗng cho field thiếu. Tránh gửi body không phải JSON rồi nhầm sang kiểm parser. | |
| C32 | Order ID không tồn tại | INCOMPLETE | Mã 404 được dùng cho fixture đối chiếu theo hành vi API hiện có. Đặc tả không liệt kê response error. | |
| C33 | Order ID không phải số | INCOMPLETE | Không giả định 400 cho path ID sai định dạng khi contract chưa nêu. | |
| C34 | Request admin thiếu Authorization | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. | |
| C35 | Request admin có bearer không hợp lệ | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. | |
