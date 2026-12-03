import { randomBytes, createHash, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { Buffer } from 'node:buffer';
import process from 'node:process';
import { promisify } from 'node:util';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.ts';

const scrypt = promisify(scryptCallback);
const poolAdapter = new PrismaPg({ connectionString: process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 5_000, idleTimeoutMillis: 10_000 });
let prisma = new PrismaClient({ adapter: poolAdapter });
const SESSION_COOKIE = 'josephine_session';
const SESSION_DAYS = 7;
const OWNER_ORIGIN = 'https://josephine-omega.vercel.app';
const DUMMY_PASSWORD_HASH = `${'0'.repeat(32)}:${'0'.repeat(128)}`;

const hash = (value) => createHash('sha256').update(value).digest('hex');
const json = (res, status, body) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, private');
  res.status(status).json(body);
};
const fail = (res, status, message) => json(res, status, { error: message });
const cookieValue = (req, name) => (req.headers.cookie || '').split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1);
const safeUser = ({ id, email, name, role, mustChangePassword }) => ({ id, email, name, role, mustChangePassword });

export function setPrismaForTests(testClient) { prisma = testClient; }

function allowedOrigins() {
  const values = [OWNER_ORIGIN, process.env.APP_ORIGIN];
  if (process.env.VERCEL_URL) values.push(`https://${process.env.VERCEL_URL}`);
  if (process.env.VERCEL_BRANCH_URL) values.push(`https://${process.env.VERCEL_BRANCH_URL}`);
  return new Set(values.filter(Boolean).map((value) => new URL(value).origin));
}

function validOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  try { return allowedOrigins().has(new URL(origin).origin); } catch { return false; }
}

function readBody(req) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) return null;
  if (Buffer.byteLength(JSON.stringify(req.body), 'utf8') > 16_384) return null;
  return req.body;
}

async function passwordHash(password, salt = randomBytes(16).toString('hex')) {
  const key = await scrypt(password, salt, 64);
  return `${salt}:${Buffer.from(key).toString('hex')}`;
}

async function passwordMatches(password, encoded) {
  const [salt, saved] = String(encoded || '').split(':');
  if (!salt || !/^[a-f0-9]{32}$/.test(salt) || !/^[a-f0-9]{128}$/.test(saved || '')) return false;
  const computed = Buffer.from(await scrypt(password, salt, 64));
  return timingSafeEqual(computed, Buffer.from(saved, 'hex'));
}

async function rateLimited(email, ip) {
  const now = new Date();
  const keys = [hash(`email:${email}`), hash(`ip:${ip}`)];
  const cutoff = new Date(now.getTime() - 15 * 60_000);
  const blockedUntil = new Date(now.getTime() + 15 * 60_000);
  for (const key of keys) {
    const rows = await prisma.$queryRaw`INSERT INTO "RateLimitBucket" ("key", "count", "windowStartedAt") VALUES (${key}, 1, ${now}) ON CONFLICT ("key") DO UPDATE SET "count" = CASE WHEN "RateLimitBucket"."windowStartedAt" <= ${cutoff} THEN 1 ELSE "RateLimitBucket"."count" + 1 END, "windowStartedAt" = CASE WHEN "RateLimitBucket"."windowStartedAt" <= ${cutoff} THEN ${now} ELSE "RateLimitBucket"."windowStartedAt" END, "blockedUntil" = CASE WHEN "RateLimitBucket"."blockedUntil" > ${now} OR (CASE WHEN "RateLimitBucket"."windowStartedAt" <= ${cutoff} THEN 1 ELSE "RateLimitBucket"."count" + 1 END) > 8 THEN ${blockedUntil} ELSE NULL END RETURNING "count", "blockedUntil"`;
    if (rows[0]?.blockedUntil && rows[0].blockedUntil > now) return true;
  }
  return false;
}

async function authenticate(req) {
  const token = cookieValue(req, SESSION_COOKIE);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await prisma.session.findUnique({ where: { tokenHash: hash(token) }, include: { user: true } });
  if (!session || session.expiresAt <= new Date() || session.user.disabled) return null;
  return { user: session.user, session };
}

function setSessionCookie(res, token, expiresAt) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Expires=${expiresAt.toUTCString()}${secure}`);
}

function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
}

function originOrFail(req, res) {
  if (!validOrigin(req)) { fail(res, 403, 'Request origin is not allowed.'); return false; }
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') { fail(res, 415, 'JSON content type required.'); return false; }
  return true;
}

async function handle(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Vary', 'Cookie');
  const routePath = Array.isArray(req.query.path) ? req.query.path.join('/') : (req.query.path || '');
  const route = `/api/${String(routePath).replace(/^\/+|\/+$/g, '')}`;

  if (route === '/api/login' && req.method === 'POST') {
    if (!originOrFail(req, res)) return;
    const body = readBody(req);
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length > 256 || password.length === 0) return fail(res, 400, 'Enter a valid email and password.');
    const forwarded = req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || 'unknown';
    const ip = String(forwarded).split(',')[0].trim().slice(0, 80);
    if (await rateLimited(email, ip)) return fail(res, 429, 'Too many sign-in attempts. Try again in 15 minutes.');
    const user = await prisma.user.findUnique({ where: { email } });
    const matches = await passwordMatches(password, user?.passwordHash || DUMMY_PASSWORD_HASH);
    if (!user || !matches || user.disabled) return fail(res, 401, 'Email or password is incorrect.');
    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
    await prisma.session.create({ data: { tokenHash: hash(token), userId: user.id, expiresAt } });
    setSessionCookie(res, token, expiresAt);
    return json(res, 200, { user: safeUser(user) });
  }

  if (route === '/api/logout' && req.method === 'POST') {
    if (!originOrFail(req, res)) return;
    const token = cookieValue(req, SESSION_COOKIE);
    if (token) await prisma.session.deleteMany({ where: { tokenHash: hash(token) } });
    clearSessionCookie(res);
    return json(res, 200, { ok: true });
  }

  if (route === '/api/inquiries' && req.method === 'POST') {
    if (!originOrFail(req, res)) return;
    const body = readBody(req);
    const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 100) : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : '';
    const title = typeof body?.title === 'string' ? body.title.trim().slice(0, 160) : '';
    const brief = typeof body?.brief === 'string' ? body.brief.trim() : '';
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || title.length < 3 || !brief || brief.length > 3000) return fail(res, 400, 'Please provide your name, email, project title, and a short brief.');
    const forwarded = req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || 'unknown';
    const ip = String(forwarded).split(',')[0].trim().slice(0, 80);
    if (await rateLimited(email, ip)) return fail(res, 429, 'Too many requests. Try again in 15 minutes.');
    const request = await prisma.jobRequest.create({ data: { name, email, title, brief } });
    return json(res, 201, { id: request.id, ok: true });
  }

  const auth = await authenticate(req);
  if (!auth) return fail(res, 401, 'Sign in to continue.');
  const { user } = auth;
  if (user.mustChangePassword && !['/api/password', '/api/session', '/api/dashboard', '/api/logout'].includes(route)) return fail(res, 403, 'Change your temporary password before continuing.');
  if (route === '/api/session' && req.method === 'GET') return json(res, 200, { user: safeUser(user) });

  if (req.method !== 'GET' && !originOrFail(req, res)) return;

  if (route === '/api/dashboard' && req.method === 'GET') {
    const projects = await prisma.project.findMany({ where: user.role === 'OWNER' ? {} : { clientId: user.id }, include: { client: { select: { id: true, name: true, email: true } }, payments: true }, orderBy: { updatedAt: 'desc' } });
    const projectIds = projects.map((project) => project.id);
    const payments = projects.flatMap((project) => project.payments.map((payment) => ({ ...payment, projectTitle: project.title, clientName: project.client.name })));
    const messages = await prisma.message.findMany({ where: { projectId: { in: projectIds } }, include: { sender: { select: { id: true, name: true, role: true } }, project: { select: { id: true, title: true } } }, orderBy: { createdAt: 'desc' }, take: 100 });
    const clients = user.role === 'OWNER' ? await prisma.user.findMany({ where: { role: 'CLIENT', disabled: false }, select: { id: true, name: true, email: true, createdAt: true }, orderBy: { createdAt: 'desc' } }) : [];
    const requests = user.role === 'OWNER' ? await prisma.jobRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }) : [];
    return json(res, 200, { user: safeUser(user), clients, projects, payments, messages, requests });
  }

  if (route === '/api/clients' && req.method === 'POST') {
    if (user.role !== 'OWNER') return fail(res, 403, 'Owner access required.');
    const body = readBody(req); const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 100) : ''; const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : '';
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 400, 'Enter a client name and valid email.');
    if (await prisma.user.findUnique({ where: { email } })) return fail(res, 409, 'That email already has an account.');
    const temporaryPassword = randomBytes(18).toString('base64url');
    const client = await prisma.user.create({ data: { name, email, passwordHash: await passwordHash(temporaryPassword), role: 'CLIENT', mustChangePassword: true } });
    return json(res, 201, { client: safeUser(client), temporaryPassword });
  }

  if (route === '/api/projects' && req.method === 'POST') {
    if (user.role !== 'OWNER') return fail(res, 403, 'Owner access required.');
    const body = readBody(req); const clientId = typeof body?.clientId === 'string' ? body.clientId : ''; const title = typeof body?.title === 'string' ? body.title.trim().slice(0, 160) : ''; const description = typeof body?.description === 'string' ? body.description.trim().slice(0, 2000) : '';
    const dueDate = body?.dueDate ? new Date(body.dueDate) : null;
    if (!clientId || title.length < 2 || (dueDate && Number.isNaN(dueDate.getTime()))) return fail(res, 400, 'Enter a project title, client and valid due date.');
    const client = await prisma.user.findFirst({ where: { id: clientId, role: 'CLIENT', disabled: false }, select: { id: true } });
    if (!client) return fail(res, 400, 'Choose an active client account.');
    const project = await prisma.project.create({ data: { clientId, title, description, dueDate, status: 'PLANNING' } });
    return json(res, 201, { project });
  }

  if (route === '/api/payments' && req.method === 'POST') {
    if (user.role !== 'OWNER') return fail(res, 403, 'Owner access required.');
    const body = readBody(req); const projectId = typeof body?.projectId === 'string' ? body.projectId : ''; const title = typeof body?.title === 'string' ? body.title.trim().slice(0, 160) : ''; const amount = Number(body?.amount); const dueDate = body?.dueDate ? new Date(body.dueDate) : null;
    if (!projectId || title.length < 2 || !Number.isSafeInteger(amount) || amount <= 0 || amount > 2_000_000_000 || (dueDate && Number.isNaN(dueDate.getTime()))) return fail(res, 400, 'Enter a description, valid amount and due date.');
    const project = await prisma.project.findUnique({ where: { id: projectId }, select: { id: true } });
    if (!project) return fail(res, 404, 'Project not found.');
    const payment = await prisma.payment.create({ data: { projectId, title, amount, dueDate } });
    return json(res, 201, { payment });
  }

  if (route.startsWith('/api/projects/') && route.endsWith('/messages') && req.method === 'POST') {
    const projectId = route.slice('/api/projects/'.length, -'/messages'.length);
    const project = await prisma.project.findUnique({ where: { id: projectId }, select: { id: true, clientId: true } });
    if (!project) return fail(res, 404, 'Project not found.');
    if (user.role !== 'OWNER' && project.clientId !== user.id) return fail(res, 404, 'Project not found.');
    const body = readBody(req); const message = typeof body?.body === 'string' ? body.body.trim() : '';
    if (!message || message.length > 5000) return fail(res, 400, 'Message must contain 1 to 5,000 characters.');
    const created = await prisma.message.create({ data: { projectId, senderId: user.id, body: message }, include: { sender: { select: { id: true, name: true, role: true } }, project: { select: { id: true, title: true } } } });
    return json(res, 201, { message: created });
  }

  if (route === '/api/password' && req.method === 'POST') {
    const body = readBody(req); const current = typeof body?.currentPassword === 'string' ? body.currentPassword : ''; const next = typeof body?.newPassword === 'string' ? body.newPassword : '';
    if (next.length < 12 || next.length > 256) return fail(res, 400, 'New password must be 12 to 256 characters.');
    if (!await passwordMatches(current, user.passwordHash)) return fail(res, 401, 'Current password is incorrect.');
    await prisma.$transaction([prisma.user.update({ where: { id: user.id }, data: { passwordHash: await passwordHash(next), mustChangePassword: false } }), prisma.session.deleteMany({ where: { userId: user.id, id: { not: auth.session.id } } })]);
    return json(res, 200, { ok: true });
  }

  if (route === '/api/projects' && req.method === 'PATCH') {
    if (user.role !== 'OWNER') return fail(res, 403, 'Owner access required.');
    const body = readBody(req); const id = typeof body?.id === 'string' ? body.id : ''; const status = ['PLANNING', 'IN_PROGRESS', 'REVIEW', 'DELIVERED', 'PAUSED'].includes(body?.status) ? body.status : null; const progress = Number(body?.progress);
    if (!id || !status || !Number.isInteger(progress) || progress < 0 || progress > 100) return fail(res, 400, 'Invalid project update.');
    const result = await prisma.project.updateMany({ where: { id }, data: { status, progress } });
    if (!result.count) return fail(res, 404, 'Project not found.');
    return json(res, 200, { ok: true });
  }

  if (route === '/api/payments' && req.method === 'PATCH') {
    if (user.role !== 'OWNER') return fail(res, 403, 'Owner access required.');
    const body = readBody(req); const id = typeof body?.id === 'string' ? body.id : ''; const status = ['DUE', 'PAID', 'OVERDUE'].includes(body?.status) ? body.status : null;
    if (!id || !status) return fail(res, 400, 'Invalid payment update.');
    const result = await prisma.payment.updateMany({ where: { id }, data: { status } });
    if (!result.count) return fail(res, 404, 'Payment not found.');
    return json(res, 200, { ok: true });
  }

  if (route === '/api/requests' && req.method === 'PATCH') {
    if (user.role !== 'OWNER') return fail(res, 403, 'Owner access required.');
    const body = readBody(req); const id = typeof body?.id === 'string' ? body.id : ''; const status = ['NEW', 'CONTACTED', 'ACCEPTED', 'DECLINED'].includes(body?.status) ? body.status : null;
    if (!id || !status) return fail(res, 400, 'Invalid request update.');
    const result = await prisma.jobRequest.updateMany({ where: { id }, data: { status } });
    if (!result.count) return fail(res, 404, 'Request not found.');
    return json(res, 200, { ok: true });
  }

  return fail(res, 404, 'Endpoint not found.');
}

export default async function handler(req, res) {
  try { await handle(req, res); }
  catch (error) {
    console.error('API request failed', error?.code || error?.name || 'unknown');
    if (!res.headersSent) fail(res, 500, 'The request could not be completed.');
  }
}
