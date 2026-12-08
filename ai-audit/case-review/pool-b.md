# Kết quả Audit Test Case Pool B

Tổng hợp đánh giá từng ca AI sinh (35 ca) và 5 ca mở rộng do tác giả bổ sung dựa trên đặc tả API và SRS EShop.

## 1. Đánh giá 35 ca AI sinh

| ID | Tình huống | Nhãn Audit | Lý do và cách xử lý |
| --- | --- | --- | --- |
| B01 | Địa chỉ ASCII | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B02 | Địa chỉ tiếng Việt | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B03 | Địa chỉ có số nhà lẻ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B04 | Địa chỉ có hẻm | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B05 | Địa chỉ có tầng và căn hộ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B06 | Địa chỉ có nhiều thành phần | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B07 | Địa chỉ có ký tự ghép Unicode | VALID | Yêu cầu bảo toàn đúng chuỗi JSON/SQLite. Không tự áp đặt chuẩn NFC/NFD. |
| B08 | Địa chỉ có dấu nháy trong tên đường | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B09 | Địa chỉ có dấu gạch ngang | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B10 | Địa chỉ có ký hiệu căn hộ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B11 | Địa chỉ quốc tế viết Latin | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B12 | Địa chỉ quốc tế nhiều bảng chữ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B13 | Địa chỉ chỉ gồm tên điểm nhận và số | INCOMPLETE | Đặc tả không quy định địa chỉ tối thiểu. Đây là ca bảo toàn địa chỉ giả lập, chưa phải kiểm validator địa chỉ. |
| B14 | Địa chỉ dài nhiều thành phần | INCOMPLETE | Đặc tả không có ngưỡng dài. Chỉ kiểm địa chỉ dài thông thường được giữ nguyên. |
| B15 | Số nhà có khoảng trắng nội bộ | VALID | Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu. |
| B16 | Một sản phẩm giá thấp | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B17 | Một sản phẩm giá cao | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B18 | Số lượng hai của một sản phẩm | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B19 | Số lượng năm của một sản phẩm | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B20 | Hai SKU, mỗi SKU một đơn vị | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B21 | Hai SKU có số lượng khác nhau | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B22 | Ba SKU, mỗi SKU một đơn vị | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B23 | Ba SKU có số lượng khác nhau | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B24 | Hai dòng giỏ cùng SKU | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B25 | Thứ tự SKU trong giỏ đảo ngược | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B26 | Giỏ hỗn hợp gồm SKU thứ tư | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B27 | Một SKU khác danh mục đầu tiên | VALID | Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec. |
| B28 | Checkout thiếu Authorization | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. |
| B29 | Checkout gửi Bearer rỗng | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. |
| B30 | Checkout gửi token không hợp lệ | VALID | Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có. |
| B31 | Checkout mang credential thông thường | VALID | Dùng credential của đúng một user fixture và kiểm order mới. |
| B32 | Lịch sử có đúng một order sau checkout | VALID | Tài khoản chưa có đơn. Đếm đúng một order theo GET lịch sử của chính fixture. |
| B33 | Phản hồi checkout có orderId JSON | INCOMPLETE | Đặc tả không mô tả toàn bộ response checkout. orderId nguyên dương là oracle kỹ thuật từ luồng quan sát đã ghi. |
| B34 | Giỏ hàng rỗng sau checkout thành công | VALID | FR-08 yêu cầu xóa giỏ sau thành công. GET giỏ với cùng fixture xác định kết quả. |
| B35 | Mỗi đơn liên kết đúng tài khoản đặt hàng | VALID | Xác minh order trong lịch sử của tài khoản đã đặt bằng orderId nhận từ response. |

## 2. Năm ca mở rộng bổ sung

| ID | Tình huống | Yêu cầu | Kỳ vọng | Lý do AI bỏ sót |
| --- | --- | --- | --- | --- |
| B-H01 | Giả mạo total_amount = 1 nhỏ hơn giá trị giỏ hàng | FR-08 | Backend tự tính tổng từ giỏ hàng; đơn lưu giữ đúng tổng catalog thay vì 1 | AI bám theo request mẫu trong API spec nên luôn gửi total_amount khớp giỏ, bỏ sót kịch bản client sửa giá trái FR-08. |
| B-H02 | Giả mạo total_amount là số âm (-50000) | FR-08 | Backend không chấp nhận tổng âm từ client; đơn lưu phải khớp tổng giá trị giỏ | AI không tạo biên số âm cho total_amount khi kiểm tra ràng buộc backend tự tính tổng. |
| B-H03 | Checkout khi giỏ hàng rỗng | FR-08 | HTTP 400 error JSON và không tạo đơn mới trong SQLite | AI chỉ sinh các giỏ có từ 1 đến 3 SKU, bỏ qua tiền điều kiện giỏ hàng rỗng. |
| B-H04 | Checkout với shipping_address chuỗi rỗng | FR-08 | HTTP 400 error JSON và không tạo đơn mới trong SQLite | AI chỉ sinh 15 biến thể địa chỉ hợp lệ, thiếu biên rỗng cho shipping_address. |
| B-H05 | Payload SQL Injection trong shipping_address | FR-08, SEC-05 | HTTP 2xx, bảng orders an toàn và chuỗi địa chỉ lưu nguyên vẹn qua parameterized query | AI chưa bổ sung payload SQL injection cho trường chuỗi tự do shipping_address. |
