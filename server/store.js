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

export function write(name, data) {
  const previous = queues.get(name) || Promise.resolve();
  const next = previous.then(async () => {
    const target = fileFor(name);
    const temp = `${target}.${process.pid}.tmp`;
    await fs.writeFile(temp, JSON.stringify(data, null, 2));
    await fs.rename(temp, target);
  });
  queues.set(name, next.catch(() => {}));
  return next;
}

export async function update(name, fallback, mutate) {
  const data = await read(name, fallback);
  const result = await mutate(data);
  await write(name, data);
  return result;
}
