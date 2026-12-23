import { Router } from 'express';
import crypto from 'node:crypto';
import { requireAdmin } from '../auth.js';
import { read, update } from '../store.js';
import { rateLimit } from '../rateLimit.js';

const STATUSES = ['new', 'called', 'booked', 'closed'];
const clean = (value, max = 200) => String(value ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);

function validate(body = {}) {
  const entry = {
    occasion: clean(body.occasion, 60),
    team: clean(body.team, 10),
    date: clean(body.date, 10),
    city: clean(body.city, 80),
    venue: clean(body.venue, 60),
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    message: clean(body.message, 1000),
    lang: body.lang === 'en' ? 'en' : 'hi'
  };
  const errors = [];
  if (!entry.name) errors.push('name');
  if (!entry.city) errors.push('city');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) errors.push('date');
  if (entry.phone.replace(/\D/g, '').length < 10) errors.push('phone');
  return { entry, errors };
}

export const enquiriesRouter = Router();

enquiriesRouter.post('/', rateLimit({ windowMs: 10 * 60 * 1000, max: 6 }), async (req, res) => {
  if (req.body?.website) return res.status(201).json({ ok: true, ref: `KJ-${1000 + Math.floor(Math.random() * 9000)}` });
  const { entry, errors } = validate(req.body);
  if (errors.length) return res.status(400).json({ error: 'invalid', fields: errors });
  const seq = await update('meta', {}, meta => {
    meta.enquirySeq = (Number(meta.enquirySeq) || 1040) + 1;
    return meta.enquirySeq;
  });
  const record = { id: crypto.randomUUID(), ref: `KJ-${seq}`, ...entry, status: 'new', note: '', createdAt: new Date().toISOString() };
  await update('enquiries', [], list => list.unshift(record));
  res.status(201).json({ ok: true, id: record.id, ref: record.ref });
});

enquiriesRouter.get('/', requireAdmin, async (req, res) => {
  res.json(await read('enquiries', []));
});

enquiriesRouter.patch('/:id', requireAdmin, async (req, res) => {
  const result = await update('enquiries', [], list => {
    const item = list.find(entry => entry.id === req.params.id);
    if (!item) return null;
    if (STATUSES.includes(req.body?.status)) item.status = req.body.status;
    if (typeof req.body?.note === 'string') item.note = clean(req.body.note, 1000);
    item.updatedAt = new Date().toISOString();
    return item;
  });
  if (!result) return res.status(404).json({ error: 'not_found' });
  res.json(result);
});

enquiriesRouter.delete('/:id', requireAdmin, async (req, res) => {
  await update('enquiries', [], list => {
    const index = list.findIndex(entry => entry.id === req.params.id);
    if (index > -1) list.splice(index, 1);
  });
  res.json({ ok: true });
});
