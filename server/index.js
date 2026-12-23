import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { DIST_DIR, PORT, UPLOAD_DIR, usingDefaultPassword } from './config.js';
import { authRouter } from './routes/auth.js';
import { contentRouter } from './routes/content.js';
import { mediaRouter } from './routes/media.js';
import { enquiriesRouter } from './routes/enquiries.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '2mb' }));

app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true }));
app.use('/api/auth', authRouter);
app.use('/api/content', contentRouter);
app.use('/api/media', mediaRouter);
app.use('/api/enquiries', enquiriesRouter);
app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { maxAge: '1h' }));
  app.use((req, res, next) => (req.method === 'GET' ? res.sendFile(path.join(DIST_DIR, 'index.html')) : next()));
}

app.use((error, req, res, next) => {
  const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 413 ? 'file_too_large' : 'server_error' });
});

app.listen(PORT, () => {
  console.log(`Kashi Jyot server on http://localhost:${PORT}`);
  if (usingDefaultPassword) console.warn('ADMIN_PASSWORD is not set. Using the development password "kashi-admin".');
});
