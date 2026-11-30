import { execFileSync } from 'node:child_process';
import { cases, activeCases } from '../data/cases/index.mjs';

execFileSync(process.execPath, ['scripts/build-collection.mjs', '--check'], { stdio: 'inherit' });
for (const pool of ['A', 'B', 'C']) {
  const rows = cases.filter((test) => test.pool === pool);
  if (rows.length < 35) throw new Error('Pool ' + pool + ' requires a minimum of 35 AI candidates.');
}
if (new Set(cases.map(({id}) => id)).size !== cases.length) throw new Error('Case IDs must be unique.');
if (activeCases.some((test) => !test.expected || !test.requirement)) throw new Error('A runnable case is missing traceability.');
console.log(cases.length + ' AI candidates and ' + activeCases.length + ' runnable cases.');
