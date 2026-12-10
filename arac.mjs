import { createReadStream } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

async function scan(root, folder = root, result = new Map()) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const file = join(folder, entry.name);
    if (entry.isDirectory()) await scan(root, file, result);
    if (entry.isFile()) {
      const hash = createHash('sha256');
      for await (const chunk of createReadStream(file)) hash.update(chunk);
      result.set(relative(root, file), hash.digest('hex'));
    }
  }
  return result;
}

const [source, backup] = process.argv.slice(2);
if (!source || !backup) throw new Error('Kullanım: node arac.mjs <kaynak> <yedek>');
const [expected, actual] = await Promise.all([scan(source), scan(backup)]);
const result = {
  eksik: [...expected.keys()].filter(path => !actual.has(path)),
  fazla: [...actual.keys()].filter(path => !expected.has(path)),
  farkli: [...expected.keys()].filter(path => actual.has(path) && expected.get(path) !== actual.get(path))
};
console.log(JSON.stringify(result, null, 2));
if (Object.values(result).some(paths => paths.length)) process.exitCode = 1;
