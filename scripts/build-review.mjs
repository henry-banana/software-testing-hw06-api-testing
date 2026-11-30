import { mkdir, writeFile } from 'node:fs/promises';
import { cases } from '../data/cases/index.mjs';
import { technicalReview } from '../data/cases/audit.mjs';

const directory = 'ai-audit/case-review';
const cell = (value) => String(value).replace(/\|/g, '\\|').replace(/[\r\n]+/g, ' ');
await mkdir(directory, { recursive: true });
for (const pool of ['A', 'B', 'C']) {
  const lines = [
    '# Audit kỹ thuật dự thảo Pool ' + pool,
    '',
    'Codex đề xuất nhãn và lý do dựa trên đặc tả. Cột Human review để sinh viên tự quyết định VALID, INVALID hoặc INCOMPLETE và ghi lý do nếu sửa.',
    '',
    '| ID | Tình huống | Nhãn dự thảo | Lý do hoặc cách xử lý | Human review |',
    '| --- | --- | --- | --- | --- |',
  ];
  for (const test of cases.filter((row) => row.pool === pool)) {
    const { label, reason } = technicalReview(test);
    lines.push('| ' + [test.id, test.title, label, reason, ''].map(cell).join(' | ') + '|');
  }
  await writeFile(directory + '/pool-' + pool.toLowerCase() + '.md', lines.join('\n') + '\n');
}
