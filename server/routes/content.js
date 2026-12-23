import { Router } from 'express';
import { requireAdmin } from '../auth.js';
import { read, write } from '../store.js';
import { defaults, deepMerge, isPlainObject } from '../../src/data/defaults.js';

export const contentRouter = Router();

contentRouter.get('/', async (req, res) => {
  const saved = await read('content', {});
  res.set('Cache-Control', 'no-cache');
  res.json(deepMerge(defaults, saved));
});

contentRouter.put('/', requireAdmin, async (req, res) => {
  if (!isPlainObject(req.body)) return res.status(400).json({ error: 'invalid_content' });
  await write('content', req.body);
  res.json(deepMerge(defaults, req.body));
});

contentRouter.delete('/', requireAdmin, async (req, res) => {
  await write('content', {});
  res.json(defaults);
});
