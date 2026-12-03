import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, scrypt as scryptCallback } from 'node:crypto';
import { promisify } from 'node:util';

process.env.DATABASE_URL = 'postgresql://tester:tester@127.0.0.1:5432/josephine_test';
process.env.APP_ORIGIN = 'http://localhost:3000';
process.env.NODE_ENV = 'test';

let handler; let setPrismaForTests;
const scrypt = promisify(scryptCallback);
before(async () => {
  ({ default: handler, setPrismaForTests } = await import('../api/[...path].js'));
});

function response() {
  return {
    headers: {}, statusCode: 200, body: null,
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; },
  };
}

async function call(path, { method = 'GET', body, headers = {} } = {}) {
  const res = response();
  await handler({ method, body, query: { path }, headers }, res);
  return res;
}

function clientDb(extra = {}) {
  return {
    session: { findUnique: async () => ({ id: 'session-a', userId: 'client-a', expiresAt: new Date(Date.now() + 60_000), user: { id: 'client-a', email: 'a@example.test', name: 'Client A', role: 'CLIENT', disabled: false, mustChangePassword: false, passwordHash: '' } }) },
    ...extra,
  };
}

const clientCookie = { cookie: `josephine_session=${'a'.repeat(64)}` };

test('unauthenticated dashboard requests and forged owner headers are rejected', async () => {
  setPrismaForTests(clientDb());
  const anonymous = await call('dashboard');
  const forged = await call('dashboard', { headers: { 'x-user-role': 'OWNER', 'x-user-id': 'owner-id' } });
  assert.equal(anonymous.statusCode, 401);
  assert.equal(forged.statusCode, 401);
});

test('expired sessions are rejected', async () => {
  setPrismaForTests({ session: { findUnique: async () => ({ id: 'expired', expiresAt: new Date(Date.now() - 1), user: { id: 'client-a', disabled: false } }) } });
  const res = await call('dashboard', { headers: clientCookie });
  assert.equal(res.statusCode, 401);
});

test('successful sign-in sets a secure HttpOnly session cookie and returns no token', async () => {
  const salt = randomBytes(16).toString('hex');
  const passwordHash = `${salt}:${Buffer.from(await scrypt('correct horse battery staple', salt, 64)).toString('hex')}`;
  let savedSession;
  setPrismaForTests({
    $queryRaw: async () => [{ count: 1, blockedUntil: null }],
    user: { findUnique: async () => ({ id: 'owner', email: 'owner@example.test', name: 'Owner', role: 'OWNER', disabled: false, mustChangePassword: false, passwordHash }) },
    session: { create: async ({ data }) => { savedSession = data; } },
  });
  process.env.NODE_ENV = 'production';
  const res = await call('login', { method: 'POST', headers: { origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { email: 'owner@example.test', password: 'correct horse battery staple' } });
  process.env.NODE_ENV = 'test';
  assert.equal(res.statusCode, 200);
  assert.match(res.headers['Set-Cookie'], /HttpOnly; SameSite=Lax/);
  assert.match(res.headers['Set-Cookie'], /; Secure/);
  assert.ok(savedSession.tokenHash);
  assert.equal(Object.hasOwn(res.body, 'token'), false);
});

test('client dashboard query is always scoped to the authenticated client id', async () => {
  let query;
  setPrismaForTests(clientDb({
    project: { findMany: async (args) => { query = args; return []; } },
    message: { findMany: async () => [] },
  }));
  const res = await call('dashboard', { headers: clientCookie });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(query.where, { clientId: 'client-a' });
});

test('client cannot access another client project message thread', async () => {
  let messageCreated = false;
  setPrismaForTests(clientDb({
    project: { findUnique: async () => ({ id: 'project-b', clientId: 'client-b' }) },
    message: { create: async () => { messageCreated = true; } },
  }));
  const res = await call(['projects', 'project-b', 'messages'], { method: 'POST', headers: { ...clientCookie, origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { body: 'Please share an update' } });
  assert.equal(res.statusCode, 404);
  assert.equal(messageCreated, false);
});

test('client cannot create a new client or elevate their role', async () => {
  setPrismaForTests(clientDb());
  const res = await call('clients', { method: 'POST', headers: { ...clientCookie, origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { name: 'Attacker', email: 'attacker@example.test', role: 'OWNER' } });
  assert.equal(res.statusCode, 403);
});

test('owner client creation ignores submitted owner role and internal ids', async () => {
  let created;
  setPrismaForTests({
    session: { findUnique: async () => ({ id: 'session-owner', userId: 'owner', expiresAt: new Date(Date.now() + 60_000), user: { id: 'owner', email: 'owner@example.test', name: 'Owner', role: 'OWNER', disabled: false, mustChangePassword: false } }) },
    user: { findUnique: async () => null, create: async ({ data }) => { created = data; return { id: 'new-client', email: data.email, name: data.name, role: data.role, mustChangePassword: true }; } },
  });
  const res = await call('clients', { method: 'POST', headers: { ...clientCookie, origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { name: 'Client Person', email: 'client@example.test', role: 'OWNER', id: 'owner', clientId: 'other-client' } });
  assert.equal(res.statusCode, 201);
  assert.equal(created.role, 'CLIENT');
  assert.equal(created.id, undefined);
  assert.equal(created.clientId, undefined);
  assert.equal(Object.hasOwn(res.body.client, 'passwordHash'), false);
});

test('login rejects SQL injection input before any database lookup', async () => {
  let userLookup = false;
  setPrismaForTests({ user: { findUnique: async () => { userLookup = true; } } });
  const res = await call('login', { method: 'POST', headers: { origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { email: "' OR 1=1 --", password: 'anything' } });
  assert.equal(res.statusCode, 400);
  assert.equal(userLookup, false);
});

test('cross-origin writes are rejected', async () => {
  setPrismaForTests({});
  const res = await call('login', { method: 'POST', headers: { origin: 'https://attacker.example', 'content-type': 'application/json' }, body: { email: 'client@example.test', password: 'guess' } });
  assert.equal(res.statusCode, 403);
});

test('repeated login guesses are rate limited', async () => {
  const counts = new Map();
  setPrismaForTests({
    $queryRaw: async (_strings, key) => {
      const count = (counts.get(key) || 0) + 1;
      counts.set(key, count);
      return [{ count, blockedUntil: count > 8 ? new Date(Date.now() + 60_000) : null }];
    },
    user: { findUnique: async () => null },
  });
  const request = () => call('login', { method: 'POST', headers: { origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { email: 'guess@example.test', password: 'bad-password' } });
  for (let attempt = 1; attempt <= 8; attempt += 1) assert.equal((await request()).statusCode, 401);
  assert.equal((await request()).statusCode, 429);
});

test('client cannot create payment records with mass-assigned ownership fields', async () => {
  setPrismaForTests(clientDb());
  const res = await call('payments', { method: 'POST', headers: { ...clientCookie, origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { projectId: 'project-b', title: 'Injected', amount: 1, status: 'PAID', clientId: 'client-a', role: 'OWNER' } });
  assert.equal(res.statusCode, 403);
});

test('client supplied message markup remains text content rather than HTML', async () => {
  const payload = '<img src=x onerror=alert(1)>';
  setPrismaForTests(clientDb({
    project: { findUnique: async () => ({ id: 'project-a', clientId: 'client-a' }) },
    message: { create: async ({ data }) => ({ id: 'message-a', ...data, createdAt: new Date(), sender: { name: 'Client A', role: 'CLIENT' }, project: { id: 'project-a', title: 'Project A' } }) },
  }));
  const res = await call('projects/project-a/messages', { method: 'POST', headers: { ...clientCookie, origin: process.env.APP_ORIGIN, 'content-type': 'application/json' }, body: { body: payload } });
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.message.body, payload);
  assert.equal(res.body.message.body.includes('<script'), false);
});
