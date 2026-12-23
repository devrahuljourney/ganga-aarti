import { Router } from 'express';
import { checkPassword, issueToken, requireAdmin } from '../auth.js';
import { rateLimit } from '../rateLimit.js';

export const authRouter = Router();

authRouter.post('/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 10 }), (req, res) => {
  if (!checkPassword(req.body?.password || '')) return res.status(401).json({ error: 'wrong_password' });
  res.json(issueToken());
});

authRouter.get('/me', requireAdmin, (req, res) => res.json({ ok: true }));
