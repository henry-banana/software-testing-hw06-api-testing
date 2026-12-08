import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { activeCases, adminEmail, baseUrl, defaultAddress, displayName, loginEmail, memberEmail, studentId } from '../data/cases/index.mjs';
import { a01ExpectedStatus } from '../data/ci-controls.mjs';

const schema = 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json';
const endpoint = {
  A: '/api/login',
  B: '/api/checkout',
  C: '/api/admin/orders/{{orderId}}/status',
};
const groups = { A: 'Pool A - Login', B: 'Pool B - Checkout', C: 'Pool C - Admin order status' };

const headerScript = [
  'const student = pm.environment.get("studentId");',
  'if (!student) throw new Error("Configure studentId before running this collection.");',
  'const url = pm.variables.replaceIn(pm.request.url.toString());',
  'if (!url.startsWith("http://127.0.0.1:3000/")) throw new Error("Run this assignment on the isolated loopback SUT.");',
  'pm.request.headers.upsert({key: "X-Student-Id", value: student});',
  'console.log("HW06 PRE " + pm.request.method + " " + url + " X-Student-Id: " + student);',
];

const prelude = [
  'const base = pm.environment.get("baseUrl");',
  'const fixture = JSON.parse(pm.environment.get("labFixture") || "{}");',
  'if (!fixture.password) throw new Error("Start the isolated fixture runner and import the private environment.");',
  'const extraHeaders = {"X-Student-Id": pm.environment.get("studentId"), "Content-Type": "application/json"};',
  'async function call(method, path, payload, token) {',
  '  const header = {...extraHeaders};',
  '  if (token) header.Authorization = "Bearer " + token;',
  '  const request = {url: base + path, method, header};',
  '  if (payload !== undefined) request.body = {mode: "raw", raw: JSON.stringify(payload)};',
  '  const res = await new Promise((resolve, reject) => pm.sendRequest(request, (err, value) => err ? reject(err) : resolve(value)));',
  '  if (res.code !== 200) throw new Error("Fixture request " + method + " " + path + " returned " + res.code);',
  '  return res.json();',
  '}',
  'function setAuth(value) {',
  '  pm.request.headers.remove("Authorization");',
  '  if (value) pm.request.headers.add({key: "Authorization", value});',
  '}',
  'function setBody(value) { pm.variables.set("caseBody", JSON.stringify(value)); }',
];

function preRequest(test) {
  const metadata = {
    id: test.id,
    email: test.pool === 'A' ? loginEmail(test) : memberEmail(test.id),
    address: test.address ?? defaultAddress,
    pool: test.pool,
    otherMemberEmail: memberEmail('B01'),
    ...(test.cart ? { cart: test.cart } : {}),
    ...(Object.hasOwn(test, 'overrideTotal') ? { overrideTotal: test.overrideTotal } : {}),
    ...(test.orderInput ? { orderInput: test.orderInput } : {}),
    ...(Object.hasOwn(test, 'to') ? { to: test.to } : {}),
    ...(Object.hasOwn(test, 'emailInput') ? { emailInput: test.emailInput } : {}),
    ...(Object.hasOwn(test, 'passwordInput') ? { passwordInput: test.passwordInput } : {}),
    ...(test.passwordSuffix ? { passwordSuffix: test.passwordSuffix } : {}),
    ...(test.auth ? { auth: test.auth } : {}),
  };
  return [
    ...prelude,
    'const test = ' + JSON.stringify(metadata) + ';',
    'if (test.pool === "A") {',
    '  const body = {email: test.email, password: fixture.password + (test.passwordSuffix || "")};',
    '  if (Object.hasOwn(test, "emailInput")) body.email = test.emailInput;',
    '  if (Object.hasOwn(test, "passwordInput")) body.password = test.passwordInput;',
    '  if (body.email === "missing") delete body.email;',
    '  if (body.password === "missing") delete body.password;',
    '  if (body.password === "wrong") body.password = fixture.password + "-wrong";',
    '  setBody(body);',
    '} else {',
    '  if (test.pool === "C") {',
    '    pm.variables.set("orderId", encodeURIComponent(String(test.orderInput || fixture.orderIds[test.id])));',
    '    setBody(Object.hasOwn(test, "to") ? {status: test.to} : {});',
    '  }',
    '  if (["none", "empty", "invalid"].includes(test.auth)) {',
    '    setAuth({none: "", empty: "Bearer", invalid: "Bearer invalid-test-token"}[test.auth]);',
    '    if (test.pool === "B") setBody({total_amount: 0, shipping_address: test.address});',
    '  } else {',
    '    const account = test.auth === "member" ? test.email : test.auth === "other-member" ? test.otherMemberEmail : test.pool === "C" ? ' + JSON.stringify(adminEmail) + ' : test.email;',
    '    const auth = await call("POST", "/api/login", {email: account, password: fixture.password});',
    '    setAuth("Bearer " + auth.token);',
    '    if (test.pool === "B") {',
    '      pm.variables.set("memberToken", auth.token);',
    '      let total = 0;',
    '      for (const [index, quantity] of test.cart) {',
    '        const {id, name, price} = fixture.products[index];',
    '        await call("POST", "/api/cart", {id, name, price, quantity}, auth.token);',
    '        total += price * quantity;',
    '      }',
    '      pm.variables.set("expectedTotal", total);',
    '      setBody({total_amount: Object.hasOwn(test, "overrideTotal") ? test.overrideTotal : total, shipping_address: test.address});',
    '    }',
    '  }',
    '}',
  ];
}

const signInSchema = {
  type: 'object',
  required: ['token', 'user'],
  properties: {
    token: { type: 'string', minLength: 1 },
    user: { type: 'object', required: ['id', 'name', 'email'], properties: {
      id: { type: 'integer', minimum: 1 },
      name: { type: 'string' },
      email: { type: 'string' },
    } },
  },
};
const orderSchema = {
  type: 'object', required: ['orderId'],
  properties: { orderId: { type: 'integer', minimum: 1 } },
};
const errorSchema = {
  type: 'object', required: ['error'],
  properties: { error: { type: 'string', minLength: 1 } },
};

function validateResponse(test) {
  const id = JSON.stringify(test.id);
  const tests = [
    'const check = (name, fn) => pm.test(' + id + ' + " " + name, fn);',
    'check("Content-Type JSON", () => pm.expect(pm.response.headers.get("Content-Type")).to.match(/^application\\/json\\b/i));',
  ];
  const status = {
    login: 'pm.expect(pm.response.code).to.equal(' + (test.id === 'A01' ? a01ExpectedStatus : 200) + ')',
    'login-no-secret': 'pm.expect(pm.response.code).to.equal(200)',
    'login-jwt': 'pm.expect(pm.response.code).to.equal(200)',
    locked: 'pm.expect(pm.response.code).to.equal(403)',
    reject: 'pm.expect(pm.response.code).to.be.within(400, 499)',
    'checkout-reject': 'pm.expect(pm.response.code).to.be.within(400, 499)',
    'auth-reject': 'pm.expect([401, 403]).to.include(pm.response.code)',
    'role-reject': 'pm.expect(pm.response.code).to.equal(403)',
    'transition-reject': 'pm.expect(pm.response.code).to.be.within(400, 499)',
    'order-missing': 'pm.expect(pm.response.code).to.equal(404)',
  };
  const positiveChecks = new Set([
    'login', 'login-no-secret', 'login-jwt',
    'checkout', 'checkout-total', 'checkout-authenticated', 'checkout-added',
    'checkout-schema', 'checkout-clear', 'checkout-owner', 'transition',
  ]);
  const rejected = !positiveChecks.has(test.check);
  tests.push('check("HTTP status", () => ' + (status[test.check] ?? 'pm.expect(pm.response.code).to.be.within(200, 299)') + ');');
  const contract = rejected
    ? errorSchema
    : test.pool === 'A' ? signInSchema : test.pool === 'B' ? orderSchema : {
      type: 'object', required: ['message'], properties: { message: { type: 'string', minLength: 1 } },
    };
  tests.push('check("Response schema", () => pm.response.to.have.jsonSchema(' + JSON.stringify(contract) + '));');
  if (['login', 'login-no-secret', 'login-jwt'].includes(test.check)) {
    tests.push('check("Account matches fixture", () => { const user = pm.response.json().user; pm.expect(user.email).to.equal(' +
      JSON.stringify(loginEmail(test)) + '); pm.expect(user.name).to.equal(' + JSON.stringify(displayName(test)) + '); });');
  }
  if (test.check === 'login-no-secret') {
    tests.push(
      'check("No sensitive user fields exposed", () => { const user = pm.response.json().user; pm.expect(user).to.not.have.property("password"); pm.expect(user).to.not.have.property("reset_token"); });',
    );
  }
  if (test.check === 'login-jwt') {
    tests.push(
      'check("JWT 3-part format and claims", () => {',
      '  const data = pm.response.json();',
      '  const parts = data.token.split(".");',
      '  pm.expect(parts).to.have.lengthOf(3);',
      '  const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");',
      '  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);',
      '  const payload = JSON.parse(atob(padded));',
      '  pm.expect(payload.id).to.equal(data.user.id);',
      '  pm.expect(payload.role).to.equal("user");',
      '});',
    );
  }
  if (test.generic) {
    tests.push('check("Generic credential error", () => pm.expect(pm.response.json().error).to.equal("Invalid email or password"));');
  }
  if (test.pool === 'B' && !rejected) {
    tests.push(...prelude.slice(0, 13));
    tests.push(
      'const orderId = pm.response.json().orderId;',
      'const token = pm.variables.get("memberToken");',
      'const history = await call("GET", "/api/orders/my-orders", undefined, token);',
      'check("Order persists for member, pending", () => {',
      '  const order = history.find((row) => row.id === orderId);',
      '  pm.expect(Boolean(order)).to.equal(true);',
      '  pm.expect(order.status).to.equal("pending");',
      '  pm.expect(order.total_amount).to.equal(Number(pm.variables.get("expectedTotal")));',
      '  pm.expect(order.shipping_address).to.equal(' + JSON.stringify(test.address ?? defaultAddress) + ');',
      '});',
    );
    if (test.check === 'checkout-added') {
      tests.push('check("Exactly one order", () => pm.expect(history).to.have.lengthOf(1));');
    }
    if (test.check === 'checkout-clear') {
      tests.push(
        'const remaining = await call("GET", "/api/cart", undefined, token);',
        'check("Cart emptied", () => pm.expect(remaining).to.have.lengthOf(0));',
      );
    }
  }
  return tests;
}

const event = (listen, exec) => ({ listen, script: { type: 'text/javascript', exec } });
const asyncScript = (lines) => [
  '(async () => {',
  ...lines.map((line) => '  ' + line),
  '})().catch((error) => pm.test("Harness script completed", () => { throw error; }));',
];
const rawHeader = [{ key: 'Content-Type', value: 'application/json' }];
const assignment = {
  info: { name: 'CSC13003 HW06 eShop', schema, description: 'Generated from data/cases. Use the isolated fixture runner.' },
  event: [event('prerequest', headerScript)],
  item: Object.entries(groups).map(([pool, name]) => ({
    name,
    item: activeCases.filter((test) => test.pool === pool).map((test) => ({
      name: test.id + ' ' + test.title,
      request: {
        description: test.requirement + ' | ' + test.expected,
        method: pool === 'C' ? 'PUT' : 'POST',
        header: rawHeader,
        url: '{{baseUrl}}' + endpoint[pool],
        body: { mode: 'raw', raw: '{{caseBody}}', options: { raw: { language: 'json' } } },
      },
      event: [event('prerequest', asyncScript(preRequest(test))), event('test', asyncScript(validateResponse(test)))],
    })),
  })),
};

const dataRun = {
  info: { name: 'CSC13003 HW06 Data-driven login', schema },
  event: [event('prerequest', headerScript)],
  item: [{
    name: 'DATA login',
    request: { method: 'POST', header: rawHeader, url: '{{baseUrl}}/api/login', body: { mode: 'raw', raw: '{{caseBody}}', options: {raw:{language:'json'}} } },
    event: [
      event('prerequest', [
        'const fixture = JSON.parse(pm.environment.get("labFixture") || "{}");',
        'const password = fixture.password + (pm.iterationData.get("valid") ? "" : "-wrong");',
        'pm.variables.set("caseBody", JSON.stringify({email: pm.iterationData.get("email"), password}));',
      ]),
      event('test', [
        'const expected = pm.iterationData.get("status");',
        'pm.test("DATA " + pm.iterationData.get("id") + " HTTP " + expected, () => pm.expect(pm.response.code).to.equal(expected));',
      ]),
    ],
  }],
};

const makeVariable = (key, value) => ({ key, value, enabled: true });
const data = [
  { id: 'D01', email: 'hw06-a01@example.test', valid: true, status: 200 },
  { id: 'D02', email: 'tag+a02@example.test', valid: true, status: 200 },
  { id: 'D03', email: 'unregistered-data@example.test', valid: false, status: 401 },
];

const outputs = {
  'postman/hw06-eshop.postman_collection.json': assignment,
  'postman/hw06-login-data.postman_collection.json': dataRun,
  'postman/local.postman_environment.json': {
    name: 'HW06 Local', _postman_variable_scope: 'environment',
    values: [makeVariable('baseUrl', baseUrl), makeVariable('studentId', studentId), makeVariable('labFixture', '')],
  },
  'data/login-iterations.json': data,
};
await mkdir('postman', { recursive: true });
for (const [file, value] of Object.entries(outputs)) {
  const content = JSON.stringify(value, null, 2) + '\n';
  if (process.argv.includes('--check')) {
    if ((await readFile(file, 'utf8')) !== content) throw new Error(file + ' must be rebuilt with npm run build.');
  } else {
    await writeFile(file, content);
  }
}
