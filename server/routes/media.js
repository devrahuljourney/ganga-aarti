import { Router } from 'express';
import multer from 'multer';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { requireAdmin } from '../auth.js';
import { MAX_UPLOAD_MB, UPLOAD_DIR } from '../config.js';

const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;
const VIDEO = /\.(mp4|webm|mov|m4v)$/i;

const kindOf = name => (IMAGE.test(name) ? 'image' : VIDEO.test(name) ? 'video' : 'file');

const slug = name =>
  path.basename(name, path.extname(name)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'media';

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, done) => {
    const ext = path.extname(file.originalname).toLowerCase();
    done(null, `${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}-${slug(file.originalname)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024, files: 20 },
  fileFilter: (req, file, done) => done(null, IMAGE.test(file.originalname) || VIDEO.test(file.originalname))
});

const describe = async name => {
  const stat = await fs.stat(path.join(UPLOAD_DIR, name));
  return { name, url: `/uploads/${name}`, type: kindOf(name), size: stat.size, createdAt: stat.mtimeMs };
};

export const mediaRouter = Router();

mediaRouter.use(requireAdmin);

mediaRouter.get('/', async (req, res) => {
  const names = (await fs.readdir(UPLOAD_DIR)).filter(name => kindOf(name) !== 'file');
  const items = await Promise.all(names.map(describe));
  res.json(items.sort((a, b) => b.createdAt - a.createdAt));
});

mediaRouter.post('/', upload.array('files'), async (req, res) => {
  const items = await Promise.all((req.files || []).map(file => describe(file.filename)));
  res.status(201).json(items);
});

mediaRouter.delete('/:name', async (req, res) => {
  const name = path.basename(req.params.name);
  await fs.rm(path.join(UPLOAD_DIR, name), { force: true });
  res.json({ ok: true });
});
