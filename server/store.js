import fs from 'node:fs/promises';
import path from 'node:path';
import { DATA_DIR } from './config.js';

const queues = new Map();

const fileFor = name => path.join(DATA_DIR, `${name}.json`);

export async function read(name, fallback) {
  try {
    return JSON.parse(await fs.readFile(fileFor(name), 'utf8'));
  } catch {
    return fallback;
  }
}

async function persist(name, data) {
  const target = fileFor(name);
  const temp = `${target}.${process.pid}.${Date.now()}.tmp`;
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(temp, JSON.stringify(data, null, 2));
  await fs.rename(temp, target);
}

function enqueue(name, task) {
  const previous = queues.get(name) || Promise.resolve();
  const next = previous.then(task);
  queues.set(name, next.catch(() => {}));
  return next;
}

export function write(name, data) {
  return enqueue(name, () => persist(name, data));
}

export function update(name, fallback, mutate) {
  return enqueue(name, async () => {
    const data = await read(name, fallback);
    const result = await mutate(data);
    await persist(name, data);
    return result;
  });
}
