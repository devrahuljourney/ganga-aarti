import crypto from 'node:crypto';
import { ADMIN_PASSWORD, SESSION_SECRET } from './config.js';

const TTL = 1000 * 60 * 60 * 24 * 7;

const sign = value => crypto.createHmac('sha256', SESSION_SECRET).update(value).digest('base64url');
const digest = value => crypto.createHash('sha256').update(String(value)).digest();

export function checkPassword(input) {
  return crypto.timingSafeEqual(digest(input), digest(ADMIN_PASSWORD));
}

export function issueToken() {
  const expires = String(Date.now() + TTL);
  return { token: `${expires}.${sign(expires)}`, expires: Number(expires) };
}

export function verifyToken(token = '') {
  const [expires, signature] = token.split('.');
  if (!expires || !signature) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return false;
  return Number(expires) > Date.now();
}

export function requireAdmin(req, res, next) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (verifyToken(token)) return next();
  res.status(401).json({ error: 'unauthorized' });
}
