import fs from "node:fs";
import path from "node:path";

const file = fs.readFileSync(path.join(import.meta.dirname, "data.txt"), "utf-8");
const input = file.split("").filter((x) => x.trim() !== "");

const map = "roygbv".split("");

function distance(position: number, targetIndex: number) {
  return (((targetIndex - position) % map.length) + map.length) % map.length || map.length;
}

let position = 0;
let totalDistance = 0;
for (const target of input) {
  const targetIndex = map.indexOf(target);
  totalDistance += distance(position, targetIndex);
  position = targetIndex;
}

console.log("part 1:", totalDistance);

function rankedMoves(index: number) {
  return map.toSorted((a, b) => {
    if (distance(index, map.indexOf(a)) < distance(index, map.indexOf(b))) return 1;
    if (distance(index, map.indexOf(a)) > distance(index, map.indexOf(b))) return -1;
    return 0;
  });
}

totalDistance = 0;
position = 0;
while (input.length !== 0) {
  const rank = rankedMoves(position);
  for (const target of rank) {
    const inputIndex = input.indexOf(target);
    if (inputIndex === -1) continue;
    input.splice(inputIndex, 1);
    const targetIndex = map.indexOf(target);
    totalDistance += distance(position, targetIndex);
    position = targetIndex;
    break;
  }
}

console.log("part 2:", totalDistance);
