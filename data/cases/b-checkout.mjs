const addresses = [
  ['Địa chỉ ASCII', '12 Le Loi, Quan 1'],
  ['Địa chỉ tiếng Việt', '12 Lê Lợi, Quận 1'],
  ['Địa chỉ có số nhà lẻ', '12A Lê Lợi'],
  ['Địa chỉ có hẻm', '12/3 Lê Lợi'],
  ['Địa chỉ có tầng và căn hộ', 'Tầng 5, căn hộ B-12'],
  ['Địa chỉ có nhiều thành phần', '12 Lê Lợi, Phường Bến Nghé, Quận 1, TP.HCM'],
  ['Địa chỉ có ký tự ghép Unicode', '12 Le\u0302 Lo\u031b\u0323i'],
  ['Địa chỉ có dấu nháy trong tên đường', '15 Đường D’Artagnan'],
  ['Địa chỉ có dấu gạch ngang', 'Căn A-10, Block B'],
  ['Địa chỉ có ký hiệu căn hộ', 'Block 3 #10, Đường Số 2'],
  ['Địa chỉ quốc tế viết Latin', '21 Baker Street, London'],
  ['Địa chỉ quốc tế nhiều bảng chữ', '東京都新宿区 1-2-3'],
  ['Địa chỉ chỉ gồm tên điểm nhận và số', 'Kho 5'],
  ['Địa chỉ dài nhiều thành phần', 'Số 154, ngõ 7, đường Hoa Mai, tòa A, tầng 10, phường Trung Tâm, quận Bắc, Thành phố Hồ Chí Minh'],
  ['Số nhà có khoảng trắng nội bộ', '12 B Đường Số 3'],
];

const carts = [
  ['Một sản phẩm giá thấp', [[0, 1]]],
  ['Một sản phẩm giá cao', [[2, 1]]],
  ['Số lượng hai của một sản phẩm', [[0, 2]]],
  ['Số lượng năm của một sản phẩm', [[1, 5]]],
  ['Hai SKU, mỗi SKU một đơn vị', [[0, 1], [1, 1]]],
  ['Hai SKU có số lượng khác nhau', [[0, 3], [1, 1]]],
  ['Ba SKU, mỗi SKU một đơn vị', [[0, 1], [1, 1], [2, 1]]],
  ['Ba SKU có số lượng khác nhau', [[0, 1], [1, 2], [2, 3]]],
  ['Hai dòng giỏ cùng SKU', [[1, 1], [1, 2]]],
  ['Thứ tự SKU trong giỏ đảo ngược', [[2, 1], [1, 1], [0, 1]]],
  ['Giỏ hỗn hợp gồm SKU thứ tư', [[0, 1], [3, 2]]],
  ['Một SKU khác danh mục đầu tiên', [[3, 1]]],
];

const candidates = [
  ...addresses.map(([title, address]) => ({ title, address, cart: [[1, 1]], check: 'checkout' })),
  ...carts.map(([title, cart]) => ({ title, cart, check: 'checkout-total' })),
  { title: 'Checkout thiếu Authorization', auth: 'none', check: 'auth-reject' },
  { title: 'Checkout gửi Bearer rỗng', auth: 'empty', check: 'auth-reject' },
  { title: 'Checkout gửi token không hợp lệ', auth: 'invalid', check: 'auth-reject' },
  { title: 'Checkout mang credential thông thường', cart: [[0, 1]], check: 'checkout-authenticated' },
  { title: 'Lịch sử có đúng một order sau checkout', cart: [[2, 2]], check: 'checkout-added' },
  { title: 'Phản hồi checkout có orderId JSON', cart: [[2, 1], [3, 1]], check: 'checkout-schema' },
  { title: 'Giỏ hàng rỗng sau checkout thành công', cart: [[0, 1], [2, 1]], check: 'checkout-clear', defect: 'HW06-B01' },
  { title: 'Mỗi đơn liên kết đúng tài khoản đặt hàng', cart: [[1, 2], [3, 1]], check: 'checkout-owner' },
];

const expectedByCheck = {
  checkout: '2xx, order mới pending, giữ đúng địa chỉ từ request',
  'checkout-total': '2xx, order pending và tổng của các SKU theo giá fixture',
  'auth-reject': '401 hoặc 403 và không tạo đơn',
  'checkout-authenticated': 'Bearer hợp lệ, checkout tạo đơn pending',
  'checkout-added': 'Lịch sử của tài khoản fixture tăng đúng một đơn',
  'checkout-schema': '2xx JSON có orderId nguyên dương',
  'checkout-clear': 'Sau checkout thành công, GET giỏ hàng trả mảng rỗng',
  'checkout-owner': 'Order mới xuất hiện trong lịch sử của tài khoản fixture đã đặt',
};

export const checkoutCases = candidates.map((test, index) => ({
  id: 'B' + String(index + 1).padStart(2, '0'),
  pool: 'B',
  requirement: test.check === 'auth-reject' ? 'FR-08, SEC-02' : 'FR-08, FR-10',
  expected: expectedByCheck[test.check],
  ...test,
}));
