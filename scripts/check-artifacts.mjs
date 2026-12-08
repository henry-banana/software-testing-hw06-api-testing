import { execFileSync } from 'node:child_process';
import { cases, activeCases, aiCases, studentCases } from '../data/cases/index.mjs';

execFileSync(process.execPath, ['scripts/build-collection.mjs', '--check'], { stdio: 'inherit' });
for (const pool of ['A', 'B', 'C']) {
  const aiRows = aiCases.filter((test) => test.pool === pool);
  const studentRows = studentCases.filter((test) => test.pool === pool);
  if (aiRows.length < 35) throw new Error('Pool ' + pool + ' requires a minimum of 35 AI candidates.');
  if (studentRows.length < 5) throw new Error('Pool ' + pool + ' requires a minimum of 5 extended cases.');
}
if (new Set(cases.map(({id}) => id)).size !== cases.length) throw new Error('Case IDs must be unique.');
if (activeCases.some((test) => !test.expected || !test.requirement)) throw new Error('A runnable case is missing traceability.');
console.log(aiCases.length + ' AI cases, ' + studentCases.length + ' extended cases, ' + activeCases.length + ' runnable cases.');
