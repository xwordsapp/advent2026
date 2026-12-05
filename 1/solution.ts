import fs from "node:fs";
import path from "node:path";

const file = fs.readFileSync(path.join(import.meta.dirname, "data.txt"), "utf-8");
const numbers = file
  .split("\n")
  .filter((x) => x.trim() !== "")
  .map((x) => Number(x));

const counts = numbers.reduce((a, b) => {
  const currentCount = a.get(b);
  if (!currentCount) {
    return a.set(b, 1);
  }
  return a.set(b, currentCount + 1);
}, new Map<number, number>());

function answer(part: 1 | 2) {
  const sortedEntries = counts
    .entries()
    .toArray()
    .sort(([, a], [, b]) => {
      if (a < b) return 1;
      if (a > b) return -1;
      return 0;
    });
  if (part === 2) sortedEntries.reverse();
  return sortedEntries
    .slice(0, 3)
    .map((x) => x[0])
    .reduce((a, b) => a * b, 1);
}

console.log("part 1:", answer(1));
console.log("part 2:", answer(2));
