import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import { activeCases, adminEmail, displayName, loginEmail, memberEmail } from '../data/cases/index.mjs';

export function seed(databasePath) {
  const database = new DatabaseSync(databasePath);
  const password = 'Hw06-' + randomBytes(15).toString('base64url') + '!Z';
  const orderIds = {};
  const addUser = database.prepare(
    'INSERT INTO users (name,email,password,role,login_attempts,locked_until) VALUES (?,?,?,?,?,?)',
  );
  const addOrder = database.prepare(
    'INSERT INTO orders (user_id,total_amount,status,shipping_address) VALUES (?,?,?,?)',
  );
  const products = database.prepare('SELECT id,name,price FROM products ORDER BY id LIMIT 4').all();
  if (products.length !== 4 || products.some(({ price }) => !Number.isInteger(price) || price <= 0)) {
    throw new Error('The reset database needs four predictable products.');
  }

  try {
    database.exec('BEGIN');
    addUser.run('HW06 admin fixture', adminEmail, password, 'admin', 0, null);
    for (const test of activeCases) {
      if (test.pool === 'A') {
        const lockUntil = test.lockOffset === undefined ? null : new Date(Date.now() + test.lockOffset * 1000).toISOString();
        addUser.run(displayName(test), loginEmail(test), password + (test.passwordSuffix ?? ''), 'user', test.attempts ?? 0, lockUntil);
      } else {
        const user = addUser.run(displayName(test), memberEmail(test.id), password, 'user', 0, null);
        if (test.pool === 'C') {
          const order = addOrder.run(user.lastInsertRowid, products[0].price, test.from, 'Fixture ' + test.id);
          orderIds[test.id] = order.lastInsertRowid;
        }
      }
    }
    database.exec('COMMIT');
    return { password, orderIds, products };
  } finally {
    database.close();
  }
}

export function verifyState(databasePath, testResults, fixtures) {
  const database = new DatabaseSync(databasePath, { readOnly: true });
  const getAccount = database.prepare('SELECT login_attempts, locked_until FROM users WHERE email=?');
  const getOrder = database.prepare('SELECT status FROM orders WHERE id=?');
  const countOrders = database.prepare('SELECT COUNT(*) AS count FROM orders INNER JOIN users ON users.id=orders.user_id WHERE users.email=?');
  const results = new Map();
  const expected = (label, wanted, observed) => ({ label, expected: wanted, actual: observed, pass: wanted === observed });

  try {
    for (const test of activeCases) {
      const requestResult = testResults.get(test.id);
      if (!requestResult) continue;
      const assertions = [];
      if (test.pool === 'A' && (test.expectedAttempts !== undefined || test.expectedLock)) {
        const row = getAccount.get(loginEmail(test));
        if (test.expectedAttempts !== undefined) {
          assertions.push(expected('Bộ đếm đăng nhập sau request', test.expectedAttempts, row?.login_attempts ?? null));
        }
        if (test.expectedLock === 'none') {
          assertions.push(expected('Thời điểm khóa', null, row?.locked_until ?? null));
        }
        if (test.expectedLock === '30s') {
          const seconds = row?.locked_until
            ? Math.round((Date.parse(row.locked_until) - requestResult.timestamp) / 1000)
            : null;
          assertions.push({
            label: 'Thời hạn khóa từ mốc response',
            expected: '29 đến 31 giây',
            actual: seconds === null ? null : seconds + ' giây',
            pass: seconds !== null && seconds >= 29 && seconds <= 31,
          });
        }
      } else if (test.pool === 'B' && (test.check === 'auth-reject' || test.check === 'checkout-reject')) {
        assertions.push(expected('Đơn mới trên tài khoản fixture', 0, countOrders.get(memberEmail(test.id)).count));
      } else if (test.pool === 'C') {
        const target = test.check === 'transition' ? test.to : test.from;
        assertions.push(expected('Trạng thái order trong SQLite', target, getOrder.get(fixtures.orderIds[test.id])?.status ?? null));
      }
      results.set(test.id, assertions);
    }
    return results;
  } finally {
    database.close();
  }
}
