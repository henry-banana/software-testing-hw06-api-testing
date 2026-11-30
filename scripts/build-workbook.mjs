import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cases, loginEmail } from '../data/cases/index.mjs';
import { technicalReview } from '../data/cases/audit.mjs';

const previewDirectory = process.argv[2];
if (!previewDirectory) throw new Error('Pass the temporary directory linked to the bundled node_modules.');
const loader = createRequire(join(previewDirectory, 'workbook-loader.cjs'));
const { SpreadsheetFile, Workbook } = await import(pathToFileURL(loader.resolve('@oai/artifact-tool')).href);
const report = JSON.parse(await readFile('results/upstream/summary.json', 'utf8'));
const actuals = new Map(report.rows.map((row) => [row.id, row]));
const book = Workbook.create();
const summary = book.worksheets.add('Summary');
const sheet = book.worksheets.add('Test Cases');
for (const tab of [summary, sheet]) tab.showGridLines = false;

const stages = new Set(['PASS', 'FAIL', 'BLOCKED']);
const fmt = (value) => JSON.stringify(value);
function input(test) {
  const parts = [];
  if (test.pool === 'A') {
    if (Object.hasOwn(test, 'emailInput')) parts.push('email=' + fmt(test.emailInput));
    if (Object.hasOwn(test, 'passwordInput')) parts.push('password=' + fmt(test.passwordInput));
    if (test.local || test.domain) parts.push('fixture email: ' + loginEmail(test));
    if (test.passwordSuffix) parts.push('fixture có hậu tố theo ca');
    if (test.attempts !== undefined) parts.push('attempts=' + test.attempts);
    if (test.lockOffset) parts.push('lock offset=' + test.lockOffset + ' s');
  }
  if (test.pool === 'B') {
    if (test.address) parts.push(test.address);
    if (test.cart) parts.push('SKU index, quantity ' + fmt(test.cart));
  }
  if (test.pool === 'C') {
    parts.push('from=' + test.from, 'to=' + (Object.hasOwn(test, 'to') ? fmt(test.to) : 'missing'));
    if (test.orderInput) parts.push('path id=' + test.orderInput);
  }
  if (test.auth) parts.push('auth=' + test.auth);
  return parts.join(' | ') || 'Tài khoản fixture hợp lệ';
}

const rows = cases.map((test) => {
  const result = actuals.get(test.id);
  if (!test.blocked && !result) throw new Error('Missing execution for ' + test.id);
  const review = technicalReview(test);
  const failures = result ? [...result.checks, ...result.stateChecks].filter((check) => !check.pass) : [];
  const actual = test.blocked
    ? 'Chờ xác nhận FR-10 về shipping → canceled.'
    : failures.length
      ? failures.map((check) => check.label + ': ' + check.actual).join('\n')
      : 'Đạt các assertion theo ca.';
  return [
    test.id, test.pool, 'AI', test.title, input(test), test.requirement, test.expected,
    review.label, review.reason, '', result?.http ?? null,
    test.blocked ? 'BLOCKED' : result.pass ? 'PASS' : 'FAIL',
    actual, test.defect ?? '',
  ];
});
for (const pool of ['A', 'B', 'C']) {
  for (let index = 1; index <= 5; index += 1) {
    rows.push([pool + '-H0' + index, pool, 'Student pending', '', '', '', '', '', '', '', null, '', '', '']);
  }
}
const header = ['Case ID', 'Pool', 'Nguồn', 'Tình huống', 'Input / Fixture', 'Yêu cầu', 'Expected',
  'Audit dự thảo', 'Lý do dự thảo', 'Human audit', 'HTTP', 'Run', 'Actual', 'Bug'];

sheet.getRange('A2').values = [['Nguồn case: data/cases. Nguồn run: results/upstream/summary.json. Ô vàng dành cho sinh viên.']];
sheet.getRange('A3:N3').values = [header];
sheet.getRange('A4:N' + (rows.length + 3)).values = rows;

const widths = [12, 8, 17, 38, 42, 18, 46, 17, 52, 18, 10, 12, 65, 15];
for (let index = 0; index < widths.length; index += 1) {
  const col = String.fromCharCode(65 + index);
  sheet.getRange(col + ':' + col).format.columnWidth = widths[index];
}
const dataRange = sheet.getRange('A3:N' + (rows.length + 3));
dataRange.format.font = { name: 'Arial', size: 10, color: '#233142' };
dataRange.format.verticalAlignment = 'center';
sheet.getRange('D4:J' + (rows.length + 3)).format.wrapText = true;
sheet.getRange('M4:M' + (rows.length + 3)).format.wrapText = true;
sheet.getRange('A4:N' + (rows.length + 3)).format.rowHeight = 37;
sheet.getRange('K4:K' + (rows.length + 3)).setNumberFormat('0');
sheet.getRange('J4:J' + (rows.length + 3)).format.fill = '#fff4d6';
sheet.getRange('D' + (cases.length + 4) + ':J' + (rows.length + 3)).format.fill = '#fff4d6';
for (const [index, row] of rows.entries()) {
  if (row[11] === 'FAIL' || row[11] === 'BLOCKED') {
    sheet.getRange('L' + (index + 4)).format.fill = row[11] === 'FAIL' ? '#fce5e7' : '#fff1ce';
    sheet.getRange('A' + (index + 4) + ':N' + (index + 4)).format.rowHeight = 72;
  }
}
sheet.freezePanes.freezeRows(3);

function titleAndHeader(tab, title, headerRange) {
  tab.getRange('A1').values = [[title]];
  tab.getRange('A1').format.font = { name: 'Arial', size: 15, bold: true, color: '#20364c' };
  tab.getRange('A1').format.rowHeight = 27;
  const range = tab.getRange(headerRange);
  range.format.fill = '#263d56';
  range.format.font = { name: 'Arial', size: 10, bold: true, color: '#ffffff' };
  range.format.horizontalAlignment = 'center';
  range.format.verticalAlignment = 'center';
  range.format.rowHeight = 24;
}
titleAndHeader(sheet, 'HW06 Test Cases', 'A3:N3');

titleAndHeader(summary, 'HW06 API Testing', 'A5:H5');
summary.getRange('A2').values = [['MSSV 23120262 | SUT gốc | Newman và SQLite assertions']];
summary.getRange('A3').values = [['Commit ' + report.sutSha + ' | ' + report.baseUrl]];
summary.getRange('A5:H5').values = [['Pool', 'AI sinh', 'Ca SV', 'Đã chạy', 'Pass', 'Fail', 'Blocked', 'Human audit']];
summary.getRange('A6:A9').values = [['A'], ['B'], ['C'], ['Tổng']];
summary.getRange('A:A').format.columnWidth = 14;
summary.getRange('B:H').format.columnWidth = 15;
summary.getRange('A6:H9').format.font = { name: 'Arial', size: 11, color: '#233142' };
summary.getRange('A6:H9').format.rowHeight = 22;
summary.getRange('A9:H9').format.fill = '#e6eef7';
summary.getRange('A9:H9').format.font = { name: 'Arial', size: 11, bold: true, color: '#233142' };
summary.getRange('A11').values = [['3 lỗi nghiệp vụ đã tái xác minh. Số đếm theo ID ca kiểm thử.']];
summary.getRange('A12').values = [['Để tính ca SV, điền Source là Student và ghi tình huống tại tab Test Cases.']];
summary.getRange('A13').values = [['Human audit đếm các quyết định đã điền. 15 dòng dành sẵn hiện chờ sinh viên.']];
const limit = rows.length + 3;
const column = (name) => "'Test Cases'!$" + name + '$4:$' + name + '$' + limit;
for (let r = 6; r <= 8; r += 1) {
  const group = column('B') + ',A' + r;
  const count = (name, value) => '=COUNTIFS(' + group + ',' + column(name) + ',"' + value + '")';
  summary.getRange('B' + r + ':H' + r).formulas = [[
    count('C', 'AI'),
    '=COUNTIFS(' + group + ',' + column('C') + ',"Student",' + column('D') + ',"?*")',
    '=E' + r + '+F' + r, count('L', 'PASS'), count('L', 'FAIL'), count('L', 'BLOCKED'),
    count('J', 'VALID') + '+' + count('J', 'INVALID').slice(1) + '+' + count('J', 'INCOMPLETE').slice(1),
  ]];
}
summary.getRange('B9:H9').formulas = [['B','C','D','E','F','G','H'].map((col) => '=SUM(' + col + '6:' + col + '8)')];
summary.getRange('B6:H9').setNumberFormat('0');
book.recalculate();

const totals = summary.getRange('B9:H9').values[0];
const expected = [cases.length, 0, report.counts.executed, report.counts.passed, report.counts.failed, report.counts.blocked, 0];
if (String(totals) !== String(expected)) throw new Error('Summary formula check failed: ' + JSON.stringify(totals));
if (rows.filter((row) => stages.has(row[11])).length !== report.counts.executed + report.counts.blocked) {
  throw new Error('Workbook rows do not reconcile with Newman.');
}
console.log('Workbook totals:', totals);
console.log((await book.inspect({
  kind: 'match', searchTerm: '#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#SPILL!|#CALC!',
  options: { useRegex: true, maxResults: 12 },
})).ndjson);
for (const [sheetName, range, filename] of [
  ['Summary', 'A1:H14', 'summary.png'],
  ['Test Cases', 'A1:J11', 'test-cases.png'],
]) {
  const image = await book.render({sheetName, range, scale: 1, format: 'png'});
  await writeFile(join(previewDirectory, filename), new Uint8Array(await image.arrayBuffer()));
}
await mkdir('test-cases', { recursive: true });
const workbook = await SpreadsheetFile.exportXlsx(book);
await workbook.save('test-cases/23120262_HW06_Test_Cases.xlsx');
