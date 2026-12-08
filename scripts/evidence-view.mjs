import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const output = process.argv[2];
if (!output) throw new Error('Pass a temporary output directory.');
const root = 'results/upstream';
const run = JSON.parse(await readFile(join(root, 'summary.json'), 'utf8'));
const consoleLog = await readFile(join(root, 'newman-console.log'), 'utf8');
const escape = (value) => String(value ?? '(rỗng)').replace(/[&<>"']/g, (character) =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character]);
const layout = (title, body) => [
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>' + escape(title) + '</title>',
  '<style>body{font:20px/1.55 system-ui,sans-serif;background:#edf2f7;color:#16273d;margin:0}',
  'main{max-width:1050px;margin:42px auto;background:white;padding:32px 42px;border:1px solid #b9c5d0;border-radius:10px}',
  'h1{font-size:30px;line-height:1.18;margin:12px 0}h2{font-size:20px;margin:24px 0 4px}',
  'p{margin:6px 0}code,pre{font:15px/1.55 Consolas,monospace;background:#edf2f7;padding:3px 6px}',
  'pre{padding:16px;white-space:pre-wrap} .meta{font-size:15px;color:#425870}.bad{color:#942837}ul{margin:5px 0}</style>',
  '<main><p class="meta">CSC13003 HW06 | MSSV ' + escape(run.studentId) + ' | SUT gốc | ' + escape(run.startedAt) + '</p>',
  '<h1>' + escape(title) + '</h1><p class="meta">Commit ' + escape(run.sutSha) + ' | ' + escape(run.baseUrl) + '</p>',
  body, '</main></html>',
].join('\n');

await mkdir(output, { recursive: true });
for (const [defect, title] of Object.entries({
  'HW06-A01': 'FR-02: Sai bộ đếm và thời hạn khóa',
  'HW06-A02': 'FR-02 / SEC-01: Response login lộ mật khẩu plaintext và reset_token',
  'HW06-B01': 'FR-08: Checkout thành công vẫn còn giỏ hàng',
  'HW06-B02': 'FR-08: Checkout chấp nhận total_amount giả mạo từ client',
  'HW06-B03': 'FR-08: Checkout cho phép tạo đơn khi giỏ hàng rỗng',
  'HW06-B04': 'FR-08: Checkout chấp nhận shipping_address chuỗi rỗng',
  'HW06-C01': 'FR-10: Đơn đã hủy chuyển sang đã giao',
  'HW06-C02': 'FR-12 / SEC-03: User thường cập nhật được trạng thái đơn hàng admin',
})) {
  const rows = run.rows.filter((row) => row.defect === defect);
  if (!rows.length || rows.every((row) => row.pass)) throw new Error('Missing observed failure: ' + defect);
  const body = rows.map((row) => {
    const response = run.requests.find((request) => request.item.startsWith(row.id + ' '));
    const failures = [...row.checks, ...row.stateChecks].filter((check) => !check.pass);
    return '<section><h2 class="bad">' + escape(row.title) + ' | FAIL</h2><p><code>' +
      escape(response.method + ' ' + response.url + ' | HTTP ' + row.http) + '</code></p><p>Kỳ vọng: ' +
      escape(row.expected) + '</p><ul>' + failures.map((failure) => '<li>' + escape(failure.label) + ' = ' +
      escape(failure.actual) + '</li>').join('') + '</ul></section>';
  }).join('');
  await writeFile(join(output, defect + '.html'), layout(title,
    body + '<p class="meta">Nguồn: results/upstream/summary.json. Trang đọc kết quả từ lần chạy đã ghi.</p>'));
}

const lines = consoleLog.split(/\r?\n/).filter((line) => line.startsWith('HW06 PRE '));
const sample = [...new Map(lines.map((line) => [line.split(' ').slice(2, 4).join(' '), line])).values()]
  .filter((line) => !line.includes('{{')).slice(0, 5);
const wire = run.wireRequests.filter(({path}) => path === '/api/checkout' || path.endsWith('/status')).slice(0, 3);
const stats = run.counts;
const consoleBody = '<h2>Console từ pre-request script của Newman</h2><pre>' + escape(sample.join('\n')) +
  '</pre><h2>Backend quan sát header trên request thật</h2><pre>' + escape(wire.map(JSON.stringify).join('\n')) +
  '</pre><p class="meta">Nguồn: results/upstream/newman-console.log và results/upstream/summary.json.</p>' +
  '<p>' + stats.wireRequests + ' HTTP requests quan sát tại backend, ' + stats.wrongHeader + ' thiếu hoặc sai MSSV.</p>';
await writeFile(join(output, 'pre-request-console.html'), layout('Bằng chứng X-Student-Id', consoleBody));
