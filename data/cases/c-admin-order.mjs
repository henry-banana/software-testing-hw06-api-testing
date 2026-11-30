const statuses = ['pending', 'confirmed', 'shipping', 'delivered', 'canceled'];
const transitions = {
  pending: ['confirmed', 'canceled'],
  confirmed: ['shipping', 'canceled'],
  shipping: ['delivered'],
  delivered: [],
  canceled: [],
};

const matrix = statuses.flatMap((from) => statuses.map((to) => ({
  title: from + ' → ' + to,
  from,
  to,
  check: transitions[from].includes(to) ? 'transition' : 'transition-reject',
  ...(from === 'shipping' && to === 'canceled' ? { blocked: true } : {}),
  ...(from === 'canceled' && to === 'delivered' ? { defect: 'HW06-C01' } : {}),
})));

const partitions = [
  { title: 'Status không thuộc enum', from: 'pending', to: 'queued', check: 'transition-reject' },
  { title: 'Status sai kiểu chữ', from: 'pending', to: 'CONFIRMED', check: 'transition-reject' },
  { title: 'Status chuỗi rỗng', from: 'pending', to: '', check: 'transition-reject' },
  { title: 'Status null', from: 'pending', to: null, check: 'transition-reject' },
  { title: 'Status kiểu số', from: 'pending', to: 1, check: 'transition-reject' },
  { title: 'Status vắng mặt', from: 'pending', check: 'transition-reject' },
  { title: 'Order ID không tồn tại', from: 'pending', to: 'confirmed', orderInput: '999999', check: 'order-missing' },
  { title: 'Order ID không phải số', from: 'pending', to: 'confirmed', orderInput: 'unknown-order', check: 'order-missing' },
  { title: 'Request admin thiếu Authorization', from: 'pending', to: 'confirmed', auth: 'none', check: 'auth-reject' },
  { title: 'Request admin có bearer không hợp lệ', from: 'pending', to: 'confirmed', auth: 'invalid', check: 'auth-reject' },
];

const expectedByCheck = {
  transition: '2xx JSON, order lưu trạng thái đích',
  'transition-reject': '4xx, trạng thái đơn giữ nguyên',
  'order-missing': '404, fixture gốc giữ nguyên',
  'auth-reject': '401 hoặc 403, trạng thái đơn giữ nguyên',
};

export const orderCases = [...matrix, ...partitions].map((test, index) => ({
  id: 'C' + String(index + 1).padStart(2, '0'),
  pool: 'C',
  requirement: test.check === 'auth-reject' ? 'FR-12, SEC-02' : 'FR-10, FR-18',
  expected: test.blocked ? 'Cần xác nhận FR-10 về quyền hủy khi shipping' : expectedByCheck[test.check],
  ...test,
}));
