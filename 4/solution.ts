import assert from "node:assert";
import fs from 'node:fs';
import path from 'node:path';

const input = fs.readFileSync(path.join(__dirname, "data.txt"), "utf-8").trim();

const barcodes = input.split('\n');

const barcodeChars = ['r', 'o', 'y', 'b', 'g', 'v'] as const;
type BarcodeChar = typeof barcodeChars[number];

type Barcode = BarcodeChar[];
type DamagedBarcode = (BarcodeChar | '?')[];

function barcodeMatch(damagedBarcode: DamagedBarcode, barcode: Barcode) {
  let match = true;
  barcode.forEach((c, i) => {
    if (damagedBarcode[i] !== '?' && damagedBarcode[i] !== c) {
      match = false;
      return;
    }
  });
  return match;
}

function minInstructions(damagedBarcode: DamagedBarcode) {
  let minBarcode;
  for (let i = 1; i <= damagedBarcode.length; i++) {
    const slice = damagedBarcode.slice(0, i);

    let matching = true;
    for (let j = 0; j < damagedBarcode.length; j += slice.length) {
      for (let k = 0; k < slice.length; k++) {
        if (damagedBarcode[j + k] === undefined) continue;
        if (slice[k] === damagedBarcode[j + k] || damagedBarcode[j + k] === '?') {
          continue;
        }
        if (slice[k] === '?') {
          slice[k] = damagedBarcode[j + k]
          continue;
        }
        if (damagedBarcode[k + j] === '?') {
          console.log()
          continue;
        }
        matching = false;
        break;
      }
      if (matching === false) {
        break;
      }
    }
    if (matching === true) {
      minBarcode = slice;
      break;
    }
  }
  return minBarcode;
}

function getMinInstructions(inputBarcode: string): number {
  const damagedBarcode = inputBarcode.split('') as DamagedBarcode;
  const minInstructionsForInput = minInstructions(damagedBarcode);
  if (minInstructionsForInput === undefined) {
    throw new Error('Failed to find minimum instructions for input: ' + inputBarcode);
  }
  return minInstructionsForInput.length;
}

function part1(input: string): number {
  const barcodes = input.split('\n');

  return barcodes.reduce((sum, barcode) => {
    return sum + getMinInstructions(barcode);
  }, 0);
}

console.log('part1:', part1(input));
console.log('part2:', getMinInstructions(input.split('\n').join('')));
