import { spawn, execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { parseArgs } from 'node:util';
import newman from 'newman';
import { activeCases, baseUrl, cases, studentId, sutSha } from '../data/cases/index.mjs';
import { seed, verifyState } from './fixtures.mjs';
import { fixReference } from './reference-fixes.mjs';

const { values } = parseArgs({
  options: {
    sut: { type: 'string', default: process.env.HW06_SUT ?? 'sut-source' },
    mode: { type: 'string', default: 'upstream' },
    out: { type: 'string', default: 'results/local' },
    serve: { type: 'boolean', default: false },
  },
});
const mode = values.mode;
if (!['upstream', 'reference', 'data'].includes(mode)) throw new Error('Use --mode upstream, reference, or data.');
const source = resolve(values.sut);
const head = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (head !== sutSha) throw new Error('Checkout the pinned SUT commit ' + sutSha);
const sourceChanges = execFileSync('git', ['-C', source, 'diff', 'HEAD', '--name-only', '--', 'backend/server.js', 'backend/database.js'], { encoding: 'utf8' }).trim();
if (sourceChanges) throw new Error('The SUT server/database source files must match the pinned commit.');
const output = resolve(values.out);
const temp = resolve(process.env.HW06_TEMP ?? tmpdir());
await mkdir(temp, { recursive: true });
await mkdir(output, { recursive: true });

const safeHeaders = { 'X-Student-Id': studentId };
const wireMarker = 'HW06 WIRE ';
async function requireAvailablePort() {
  const socket = createServer();
  await new Promise((resolveCheck, rejectCheck) => {
    socket.once('error', rejectCheck);
    socket.listen(3000, '127.0.0.1', () => socket.close(resolveCheck));
  });
}

async function ready(server) {
  for (let index = 0; index < 80; index += 1) {
    if (server.exitCode !== null) throw new Error('Backend exited before readiness.');
    try {
      const response = await fetch(baseUrl + '/api/categories', { headers: safeHeaders, signal: AbortSignal.timeout(500) });
      if (response.ok && (await response.json()).length > 0) return;
    } catch {
      // Retry while the isolated database opens.
    }
    await delay(200);
  }
  throw new Error('Backend never became ready.');
}

await requireAvailablePort();
const work = await mkdtemp(join(temp, 'hw06-run-'));
let server;
let stopped;
let serverLog = '';
let requestLog = [];
const responseByCase = new Map();
const checksByCase = new Map();
const startedAt = new Date().toISOString();

function primary(id, method, url) {
  if (id?.startsWith('A')) return method === 'POST' && url === baseUrl + '/api/login';
  if (id?.startsWith('B')) return method === 'POST' && url === baseUrl + '/api/checkout';
  if (id?.startsWith('C')) return method === 'PUT' && url.endsWith('/status');
  return mode === 'data';
}
try {
  const backend = join(source, 'backend');
  await cp(join(backend, 'database.js'), join(work, 'database.js'));
  await symlink(join(backend, 'node_modules'), join(work, 'node_modules'), 'junction');
  let serverCode = (await readFile(join(backend, 'server.js'), 'utf8')).replace(/\r\n/g, '\n');
  if (mode === 'reference') serverCode = fixReference(serverCode);
  const listener = 'app.listen(PORT, () => {';
  if (serverCode.split(listener).length !== 2) throw new Error('Cannot constrain the backend listener.');
  const firstRoute = 'app.post("/api/register", (req, res) => {';
  if (serverCode.split(firstRoute).length !== 2) throw new Error('Cannot instrument the backend request header.');
  const observe = [
    'app.use((req, res, next) => {',
    '  console.log("HW06 WIRE " + JSON.stringify({method: req.method, path: req.path, studentId: req.get("X-Student-Id") ?? null}));',
    '  next();',
    '});',
    '',
    firstRoute,
  ].join('\n');
  await writeFile(join(work, 'server.js'), serverCode
    .replace(listener, 'app.listen(PORT, "127.0.0.1", () => {')
    .replace(firstRoute, observe));

  const databasePath = join(work, 'database.sqlite');
  server = spawn(process.execPath, ['server.js'], { cwd: work, stdio: ['ignore', 'pipe', 'pipe'] });
  stopped = new Promise((resolveStop) => server.once('close', resolveStop));
  server.stdout.on('data', (chunk) => { serverLog += chunk.toString(); });
  server.stderr.on('data', (chunk) => { serverLog += chunk.toString(); });
  await ready(server);
  const fixture = seed(databasePath);

  const environment = {
    name: 'HW06 Local private',
    _postman_variable_scope: 'environment',
    values: Object.entries({ baseUrl, studentId, labFixture: JSON.stringify(fixture) })
      .map(([key, value]) => ({key, value, enabled: true})),
  };
  if (values.serve) {
    const environmentPath = join(work, 'hw06.private.postman_environment.json');
    await writeFile(environmentPath, JSON.stringify(environment, null, 2));
    console.log('Isolated backend ready. Import this temporary environment into Postman:');
    console.log(environmentPath);
    await new Promise((resolveSignal) => process.once('SIGINT', resolveSignal));
  } else {
    const collection = mode === 'data'
      ? 'postman/hw06-login-data.postman_collection.json'
      : 'postman/hw06-eshop.postman_collection.json';
    const iterationData = mode === 'data' ? 'data/login-iterations.json' : undefined;
    const summary = await new Promise((resolveRun, rejectRun) => {
      const run = newman.run({
        collection, iterationData, environment,
        reporters: ['htmlextra', 'junit'],
        reporter: {
          htmlextra: { export: join(output, 'newman.html'), skipSensitiveData: true, title: 'CSC13003 HW06 eShop API Tests' },
          junit: { export: join(output, 'newman.xml') },
        },
        timeoutRequest: 5000, timeoutScript: 15000, timeout: 180000,
        ignoreRedirects: true,
      }, (error, result) => error ? rejectRun(error) : resolveRun(result));
      run.on('console', (error, args) => {
        const line = args?.messages?.join(' ') ?? '';
        if (!error && line.startsWith('HW06 PRE ')) {
          console.log(line);
        }
      });
      run.on('assertion', (error, args) => {
        const label = args?.assertion ?? '';
        const id = label.match(/^(?:DATA )?([ABCD](?:-H)?\d{2})(?= )/)?.[1];
        if (!id) return;
        const checks = checksByCase.get(id) ?? [];
        checks.push({
          label,
          pass: !error && !args.error && !args.skipped,
          actual: error?.message ?? args.error?.message ?? null,
        });
        checksByCase.set(id, checks);
      });
      run.on('request', (error, args) => {
        const url = args?.request?.url?.toString() ?? '';
        if (!url || !args?.request) return;
        const entry = {
          item: args.item?.name ?? '',
          method: args.request.method,
          url,
          studentId: args.request.headers.get('X-Student-Id') ?? null,
          status: args.response?.code ?? null,
          timestamp: Date.now(),
          transportError: Boolean(error),
        };
        requestLog.push(entry);
        const id = mode === 'data'
          ? 'D' + String((args.cursor?.iteration ?? 0) + 1).padStart(2, '0')
          : entry.item.match(/^[ABC](?:-H)?\d{2}(?= )/)?.[0];
        if (id && primary(id, entry.method, url)) responseByCase.set(id, entry);
      });
    });

    const state = mode === 'data' ? new Map() : verifyState(databasePath, responseByCase, fixture);
    const rows = [...responseByCase].map(([id, response]) => {
      const test = activeCases.find((candidate) => candidate.id === id);
      const checks = checksByCase.get(id) ?? [];
      const stateChecks = state.get(id) ?? [];
      const pass = response.status !== null && checks.length > 0 && [...checks, ...stateChecks].every((check) => check.pass);
      return {
        id, pool: test?.pool ?? 'Data', title: response.item,
        http: response.status, expected: test?.expected ?? null,
        defect: test?.defect ?? null, checks, stateChecks, pass,
      };
    });
    const total = mode === 'data' ? 3 : activeCases.length;
    const failed = rows.filter((row) => !row.pass);
    const wireRequests = serverLog.split(/\r?\n/)
      .filter((line) => line.startsWith(wireMarker))
      .map((line) => JSON.parse(line.slice(wireMarker.length)));
    const wrongHeader = wireRequests.filter((entry) => entry.studentId !== studentId);
    const networkErrors = requestLog.filter((entry) => entry.transportError);
    const result = {
      studentId, mode, baseUrl, sutSha: head, node: process.version, startedAt,
      finishedAt: new Date().toISOString(),
      counts: {
        expected: total, executed: rows.length, passed: rows.length - failed.length, failed: failed.length,
        blocked: mode === 'data' ? 0 : cases.length - activeCases.length,
        newmanFailures: summary.run.failures.length,
        wrongHeader: wrongHeader.length, networkErrors: networkErrors.length,
        wireRequests: wireRequests.length,
      },
      requests: requestLog,
      wireRequests,
      rows,
      runnerFailures: summary.run.failures.map(({error, at, source}) => ({
        reason: error?.message ?? null, location: at ?? null, item: source?.name ?? null,
      })),
    };
    const failedIds = failed.map(({id}) => id);
    await writeFile(join(output, 'summary.json'), JSON.stringify(result, null, 2) + '\n');
    console.log(JSON.stringify({ mode, ...result.counts, failedIds }));
    if (failed.length || wrongHeader.length || wireRequests.length < total + 1 || networkErrors.length ||
        summary.run.failures.length || rows.length !== total || new Set(rows.map(({id}) => id)).size !== total) {
      process.exitCode = 1;
    }
  }
} finally {
  if (server && server.exitCode === null) server.kill();
  if (stopped) await stopped;
  await writeFile(join(output, 'backend.log'), serverLog);
  await rm(work, { recursive: true, force: true });
}
