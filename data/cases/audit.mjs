const overrides = {
  A06: ['INCOMPLETE', 'Giới hạn độ phức tạp khi đăng ký chưa được dùng làm quy tắc login. Dùng mật khẩu đã gieo trong fixture và chỉ kiểm khớp chính xác.'],
  A07: ['INCOMPLETE', 'Tách kiểm chuỗi đã lưu khỏi giả định API tự trim. Fixture giữ khoảng trắng giữa chuỗi.'],
  A09: ['INCOMPLETE', 'Đề chưa nêu max length ở login. Ca này thử một giá trị dài đã gieo và không suy ra ngưỡng trên.'],
  A16: ['INCOMPLETE', 'Quy tắc type=email trong FR-02 thuộc UI. Với backend, ca này chỉ kiểm từ chối credential không khớp.'],
  A17: ['INCOMPLETE', 'Không gán HTTP 400 riêng cho format email. Chỉ yêu cầu từ chối đăng nhập.'],
  A18: ['INCOMPLETE', 'Không gán HTTP 400 riêng cho format email. Chỉ yêu cầu từ chối đăng nhập.'],
  A19: ['INCOMPLETE', 'Thông báo chung là FR-02. Câu trả lời cụ thể được dùng như điểm đối chiếu của fixture SUT đã ghim.'],
  A26: ['INCOMPLETE', 'So với ca email chưa đăng ký A19. Câu lỗi cụ thể không phải schema chuẩn có version.'],
  A29: ['INCOMPLETE', 'Tách trạng thái khóa khỏi ca tăng bộ đếm. Gieo mốc khóa ở tương lai và đối chiếu mã HTTP hiện hành.'],
  A33: ['INCOMPLETE', 'Dùng thời gian server và chênh lệch quanh 30 giây. Kiểm SQLite ngay sau request thay vì ngủ và suy ra từ thời gian chạy.'],
  B07: ['VALID', 'Yêu cầu bảo toàn đúng chuỗi JSON/SQLite. Không tự áp đặt chuẩn NFC/NFD.'],
  B13: ['INCOMPLETE', 'Đặc tả không quy định địa chỉ tối thiểu. Đây là ca bảo toàn địa chỉ giả lập, chưa phải kiểm validator địa chỉ.'],
  B14: ['INCOMPLETE', 'Đặc tả không có ngưỡng dài. Chỉ kiểm địa chỉ dài thông thường được giữ nguyên.'],
  B33: ['INCOMPLETE', 'Đặc tả không mô tả toàn bộ response checkout. orderId nguyên dương là oracle kỹ thuật từ luồng quan sát đã ghi.'],
  B34: ['VALID', 'FR-08 yêu cầu xóa giỏ sau thành công. GET giỏ với cùng fixture xác định kết quả.'],
  C15: ['INCOMPLETE', 'Sơ đồ trạng thái FR-10 chỉ cho phép hủy từ pending và confirmed; câu diễn giải dòng 161 ghi chung cho admin thao tác. Chốt đối chiếu theo sơ đồ trạng thái (từ chối 4xx khi chuyển từ shipping sang canceled) và ghi nhận điểm mâu thuẫn tài liệu.'],
  C24: ['VALID', 'FR-10 đặt canceled là trạng thái kết thúc. Kiểm cả phản hồi và trạng thái persisted.'],
  C29: ['INCOMPLETE', 'Ca null kiểm enum. Đặc tả chưa quy định một mã lỗi riêng cho null.'],
  C30: ['INCOMPLETE', 'Dùng phân vùng sai kiểu số. Mã lỗi cụ thể với status sai kiểu chưa được quy định.'],
  C31: ['INCOMPLETE', 'Dùng object rỗng cho field thiếu. Tránh gửi body không phải JSON rồi nhầm sang kiểm parser.'],
  C32: ['INCOMPLETE', 'Mã 404 được dùng cho fixture đối chiếu theo hành vi API hiện có. Đặc tả không liệt kê response error.'],
  C33: ['INCOMPLETE', 'Không giả định 400 cho path ID sai định dạng khi contract chưa nêu.'],
};

const reviews = {
  login: ['VALID', 'Dùng tài khoản fixture độc lập. Kiểm status, token/user, đúng email và tên.'],
  reject: ['VALID', 'Chỉ yêu cầu 4xx và error JSON. Credential hợp lệ của ca khác được giữ cố định.'],
  locked: ['VALID', 'Kiểm trạng thái khóa bằng fixture chỉ thuộc ca này.'],
  checkout: ['VALID', 'Gửi giỏ hợp lệ và một địa chỉ fixture. Kiểm order mới, pending và giá trị lưu.'],
  'checkout-total': ['VALID', 'Tổng được tính từ giá fixture chuẩn và số lượng. Ca này dùng body hợp lệ theo ví dụ spec.'],
  'checkout-authenticated': ['VALID', 'Dùng credential của đúng một user fixture và kiểm order mới.'],
  'checkout-added': ['VALID', 'Tài khoản chưa có đơn. Đếm đúng một order theo GET lịch sử của chính fixture.'],
  'checkout-owner': ['VALID', 'Xác minh order trong lịch sử của tài khoản đã đặt bằng orderId nhận từ response.'],
  'auth-reject': ['VALID', 'Mỗi biến thể credential thiếu hoặc sai đều phải bị từ chối. Kiểm side effect trên fixture khi có.'],
  transition: ['VALID', 'Cạnh được phép theo FR-10. Trạng thái ban đầu gieo độc lập và đọc lại sau request.'],
  'transition-reject': ['VALID', 'Chuyển đổi trái FR-10 hoặc status không thuộc enum. Kiểm lỗi 4xx và không đổi trạng thái.'],
};

export function technicalReview(test) {
  const result = overrides[test.id] ?? reviews[test.check];
  if (!result) throw new Error('Missing audit for ' + test.id);
  return { label: result[0], reason: result[1] };
}
