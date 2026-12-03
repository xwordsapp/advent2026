import fs from 'node:fs';
import path from 'node:path';

const file = fs.readFileSync(path.join(__dirname, "data.txt"), "utf-8");
const rows = file.split('\n').filter(x => x.trim() !== '');

const map = rows.map(row => row.split(''));
const dimensions = [rows[0].length, rows.length];

console.log(dimensions);

let squareCount = 0;

function isSquare(x: number, y: number, size: number) {
  return map[y][x] === '#' && map[y][x + size - 1] === '#' && map[y + size - 1][x] === '#' && map[y + size - 1][x + size - 1] === '#';
}

// optimisation: find # characters first and iterate size from there?
for (let size = 2; size <= rows.length; size++) {
  for (let x = 0; x <= dimensions[0] - size; x++) {
    for (let y = 0; y <= dimensions[1] - size; y++) {
      if (isSquare(x, y, size)) {
        squareCount++;
      }
    }
  }
}

console.log(squareCount);
