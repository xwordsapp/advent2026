import fs from "node:fs";
import path from "node:path";

const file = fs.readFileSync(path.join(import.meta.dirname, "data.txt"), "utf-8");
const rows = file.split("\n").filter((x) => x.trim() !== "");

const map = rows.map((row) => row.split(""));

function isSquare(map: string[][], x: number, y: number, size: number) {
  try {
    return (
      map[y][x] === "#" &&
      map[y][x + size - 1] === "#" &&
      map[y + size - 1][x] === "#" &&
      map[y + size - 1][x + size - 1] === "#"
    );
  } catch {}
}

function countRotatedSquares(map: string[][], x: number, y: number, size: number) {
  let squares = 0;
  if (map[y]?.[x] !== "#") return 0;
  if (isSquare(map, x, y, size)) squares++;
  for (let rotation = 1; rotation < size; rotation++) {
    try {
      if (
        map[y][x] === "#" &&
        map[y + rotation][x + size - rotation] === "#" &&
        map[y + size][x + size - 2 * rotation] === "#" &&
        map[y + size - rotation][x - rotation] === "#"
      ) {
        squares++;
      }
    } catch {}
  }
  return squares;
}

function part1(map: string[][]) {
  const dimensions = [rows[0].length, rows.length];
  let squareCount = 0;
  for (let size = 2; size <= rows.length; size++) {
    for (let x = 0; x <= dimensions[0] - size; x++) {
      for (let y = 0; y <= dimensions[1] - size; y++) {
        if (isSquare(map, x, y, size)) {
          squareCount++;
        }
      }
    }
  }
  return squareCount;
}

function part2(map: string[][]) {
  const dimensions = [rows[0].length, rows.length];
  let squareCount = 0;
  for (let size = 2; size <= rows.length; size++) {
    for (let x = 0; x <= dimensions[0]; x++) {
      for (let y = 0; y <= dimensions[1]; y++) {
        squareCount += countRotatedSquares(map, x, y, size);
      }
    }
  }
  return squareCount;
}

console.log("part1:", part1(map));
console.log("part2:", part2(map));
