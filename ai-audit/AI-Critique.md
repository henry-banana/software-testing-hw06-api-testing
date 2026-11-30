# AI Critique HW06

Bản nháp do Codex soạn từ bằng chứng của lượt triển khai, chờ sinh viên viết lại hoặc duyệt bằng lời của mình.

Khi thiết kế ca kiểm thử, Codex dễ biến một ví dụ trong đặc tả thành quy tắc bắt buộc. Chẳng hạn, ví dụ checkout có total_amount trong request, còn FR-08 yêu cầu backend tự tính tổng từ giỏ. Nếu chỉ kiểm tổng tiền trùng với giá trị đã gửi, kết quả pass chưa cho biết phép tính được thực hiện ở backend. Với login, quy tắc type=email dành cho giao diện cũng chưa đủ để kết luận API phải trả đúng 400 đối với mọi email sai format. Vì vậy cần ghi rõ nguồn của expected result và giới hạn của từng ca.

Hai sai sót kỹ thuật xuất hiện khi bắt đầu chạy Newman. Cú pháp await cấp ngoài cùng không tương thích với sandbox. Sau khi sửa script, báo cáo tổng hợp vẫn đếm trùng các request do script tạo ra. Cần đối chiếu các sự kiện request chính và assertion theo case ID trước khi kết luận. Kết quả cuối có 104 ca thực thi và 247 request quan sát tại backend. Sự khác biệt này giải thích vì sao không thể lấy trực tiếp số request hay số assertion làm số ca.

Một nguyên tắc rút ra là yêu cầu AI trình bày rõ hợp đồng, fixture và cách quan sát trạng thái trước khi sinh thêm ca. Các điểm chưa rõ cần đánh dấu để con người quyết định. Bằng chứng thực thi và lý do audit phải đủ chi tiết để người khác kiểm tra lại kết luận.
