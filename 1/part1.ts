import fs from 'node:fs';
import path from 'path';

const file = fs.readFileSync(path.join(__dirname, "data.txt"), "utf-8");
const numbers = file.split('\n').filter(x => x.trim() !== '').map(x => Number(x));

const counts: Map<number, number> = new Map();

for (const x of numbers) {
  const currentCount = counts.get(x);
  if (!currentCount) {
    counts.set(x, 1);
    continue;
  }
  counts.set(x, currentCount + 1);
}

const answer = counts.entries().toArray().sort(([, a], [, b]) => {
  if (a > b) return 1;
  if (a < b) return -1;
  return 0;
}).reverse().slice(0, 3).map(x => x[0]).reduce((a, b) => a * b, 1);

console.log(answer);
