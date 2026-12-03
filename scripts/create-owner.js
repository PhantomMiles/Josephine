import 'dotenv/config';
import { scrypt as scryptCallback, randomBytes } from 'node:crypto';
import { Buffer } from 'node:buffer';
import process from 'node:process';
import { promisify } from 'node:util';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.ts';

const scrypt = promisify(scryptCallback);
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME?.trim() || 'Josephine Elonye';
if (!process.env.DATABASE_URL || !email || !password || password.length < 16) {
  console.error('Set DATABASE_URL, ADMIN_EMAIL, and an ADMIN_PASSWORD of at least 16 characters in your local environment.');
  process.exit(1);
}
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
try {
  if (await prisma.user.findFirst({ where: { role: 'OWNER' } })) throw new Error('An owner account already exists. Refusing to create another.');
  if (await prisma.user.findUnique({ where: { email } })) throw new Error('That email is already registered.');
  const salt = randomBytes(16).toString('hex');
  const derived = Buffer.from(await scrypt(password, salt, 64)).toString('hex');
  await prisma.user.create({ data: { name, email, role: 'OWNER', passwordHash: `${salt}:${derived}` } });
  console.log(`Owner account created for ${email}. Remove ADMIN_PASSWORD from the environment now.`);
} finally {
  await prisma.$disconnect();
}
