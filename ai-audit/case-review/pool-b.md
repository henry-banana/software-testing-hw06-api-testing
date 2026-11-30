# Audit kỹ thuật dự thảo Pool B

Codex đề xuất nhãn và lý do dựa trên đặc tả. Cột Human review để sinh viên tự quyết định VALID, INVALID hoặc INCOMPLETE và ghi lý do nếu sửa.

| ID | Tình huống | Nhãn dự thảo | Lý do hoặc cách xử lý | Human review |
| --- | --- | --- | --- | --- |
| B01 | Địa chỉ ASCII | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B02 | Địa chỉ tiếng Việt | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B03 | Địa chỉ có số nhà lẻ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B04 | Địa chỉ có hẻm | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B05 | Địa chỉ có tầng và căn hộ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B06 | Địa chỉ có nhiều thành phần | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B07 | Địa chỉ có ký tự ghép Unicode | VALID | Yêu cầu bảo toàn đúng chuỗi JSON/SQLite. Không tự áp đặt chuẩn NFC/NFD. | |
| B08 | Địa chỉ có dấu nháy trong tên đường | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B09 | Địa chỉ có dấu gạch ngang | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B10 | Địa chỉ có ký hiệu căn hộ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B11 | Địa chỉ quốc tế viết Latin | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B12 | Địa chỉ quốc tế nhiều bảng chữ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B13 | Địa chỉ chỉ gồm tên điểm nhận và số | INCOMPLETE | Đặc tả không quy định địa chỉ tối thiểu. Đây là ca bảo toàn địa chỉ giả lập, chưa phải kiểm validator địa chỉ. | |
| B14 | Địa chỉ dài nhiều thành phần | INCOMPLETE | Đặc tả không có ngưỡng dài. Chỉ kiểm địa chỉ dài thông thường được giữ nguyên. | |
| B15 | Số nhà có khoảng trắng nội bộ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. | |
| B16 | Một sản phẩm giá thấp | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B17 | Một sản phẩm giá cao | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B18 | Số lượng hai của một sản phẩm | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B19 | Số lượng năm của một sản phẩm | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B20 | Hai SKU, mỗi SKU một đơn vị | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B21 | Hai SKU có số lượng khác nhau | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B22 | Ba SKU, mỗi SKU một đơn vị | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B23 | Ba SKU có số lượng khác nhau | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B24 | Hai dòng giỏ cùng SKU | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B25 | Thứ tự SKU trong giỏ đảo ngược | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B26 | Giỏ hỗn hợp gồm SKU thứ tư | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B27 | Một SKU khác danh mục đầu tiên | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. | |
| B28 | Checkout thiếu Authorization | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. | |
| B29 | Checkout gửi Bearer rỗng | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. | |
| B30 | Checkout gửi token không hợp lệ | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. | |
| B31 | Checkout mang credential thông thường | VALID | Dùng credential của đúng một user fixture và kiểm order mới. | |
| B32 | Lịch sử có đúng một order sau checkout | VALID | Tài khoản chưa có đơn. Đếm đúng một order theo GET lịch sử của chính fixture. | |
| B33 | Phản hồi checkout có orderId JSON | INCOMPLETE | Đặc tả không mô tả toàn bộ response checkout. orderId nguyên dương là oracle kỹ thuật từ luồng quan sát đã ghi. | |
| B34 | Giỏ hàng rỗng sau checkout thành công | VALID | FR-08 yêu cầu xóa giỏ sau thành công. GET giỏ với cùng fixture xác định kết quả. | |
| B35 | Mỗi đơn liên kết đúng tài khoản đặt hàng | VALID | Xác minh order trong lịch sử của tài khoản đã đặt bằng orderId nhận từ response. | |
