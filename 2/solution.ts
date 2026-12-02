import fs from 'node:fs';
import path from 'node:path';

const file = fs.readFileSync(path.join(__dirname, "data.txt"), "utf-8");
const input = file.split('').filter(x => x.trim() !== '');

const map = 'roygbv'.split('');

let position = 0;
let totalDistance = 0;
for (const target of input) {
  const targetIndex = map.indexOf(target);
  const distance = ((((targetIndex - position) % map.length) + map.length) % map.length) || map.length;
  totalDistance += distance;
  position = targetIndex;
}

console.log('part 1:', totalDistance);
