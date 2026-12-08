import { mkdir, writeFile } from 'node:fs/promises';
import { aiCases, studentCases } from '../data/cases/index.mjs';
import { technicalReview } from '../data/cases/audit.mjs';

const directory = 'ai-audit/case-review';
const cell = (value) => String(value).replace(/\|/g, '\\|').replace(/[\r\n]+/g, ' ');
await mkdir(directory, { recursive: true });
for (const pool of ['A', 'B', 'C']) {
  const lines = [
    '# Kết quả Audit Test Case Pool ' + pool,
    '',
    'Tổng hợp đánh giá từng ca AI sinh (35 ca) và 5 ca mở rộng do tác giả bổ sung dựa trên đặc tả API và SRS EShop.',
    '',
    '## 1. Đánh giá 35 ca AI sinh',
    '',
    '| ID | Tình huống | Nhãn Audit | Lý do và cách xử lý |',
    '| --- | --- | --- | --- |',
  ];
  for (const test of aiCases.filter((row) => row.pool === pool)) {
    const { label, reason } = technicalReview(test);
    lines.push('| ' + [test.id, test.title, label, reason].map(cell).join(' | ') + ' |');
  }
  lines.push(
    '',
    '## 2. Năm ca mở rộng bổ sung',
    '',
    '| ID | Tình huống | Yêu cầu | Kỳ vọng | Lý do AI bỏ sót |',
    '| --- | --- | --- | --- | --- |',
  );
  for (const test of studentCases.filter((row) => row.pool === pool)) {
    lines.push('| ' + [test.id, test.title, test.requirement, test.expected, test.missedReason].map(cell).join(' | ') + ' |');
  }
  await writeFile(directory + '/pool-' + pool.toLowerCase() + '.md', lines.join('\n') + '\n');
}
