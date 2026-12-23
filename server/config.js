import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const ROOT = path.resolve(here, '..');
export const DATA_DIR = process.env.DATA_DIR || path.join(here, 'data');
export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(here, 'uploads');
export const DIST_DIR = path.join(ROOT, 'dist');
export const PORT = Number(process.env.PORT) || 8787;
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'kashi-admin';
export const MAX_UPLOAD_MB = Number(process.env.MAX_UPLOAD_MB) || 200;

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

function loadSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  const file = path.join(DATA_DIR, '.secret');
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  const secret = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(file, secret, { mode: 0o600 });
  return secret;
}

export const SESSION_SECRET = loadSecret();
export const usingDefaultPassword = !process.env.ADMIN_PASSWORD;
