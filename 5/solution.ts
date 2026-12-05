import fs from "node:fs";
import path from "node:path";

const input = fs.readFileSync(path.join(import.meta.dirname, "data.txt"), "utf-8").trim();

interface Button {
  type: string;
}

interface ButtonAppend extends Button {
  type: "append";
  value: number;
}

interface ButtonMult extends Button {
  type: "mult";
  value: number;
}

interface ButtonDivide extends Button {
  type: "divide";
  value: number;
}

interface ButtonReplace extends Button {
  type: "replace";
  target: number;
  value: number;
}

interface ButtonOct extends Button {
  type: "oct";
}

interface ButtonBksp extends Button {
  type: "bksp";
}

type AnyButton = ButtonAppend | ButtonMult | ButtonDivide | ButtonReplace | ButtonOct | ButtonBksp;

function parseButton(buttonText: string): AnyButton {
  const inner = buttonText.slice(1, buttonText.length - 1);
  if (inner === "oct") {
    return { type: "oct" };
  }
  if (inner === "bksp") {
    return { type: "bksp" };
  }
  if (inner.startsWith("*")) {
    return { type: "mult", value: Number(inner.replace("*", "")) };
  }
  if (inner.startsWith("/")) {
    return { type: "divide", value: Number(inner.replace("/", "")) };
  }
  if (inner.match("\-\>")) {
    return { type: "replace", target: Number(inner.slice(0, 1)), value: Number(inner.slice(3, 4)) };
  }
  if (inner.match("\\d")) {
    return { type: "append", value: Number(inner) };
  }
  throw new Error("unable to parse button: " + buttonText);
}

function applyButton(button: AnyButton, value: number): number {
  switch (button.type) {
    case "append": {
      value = Number(value.toString() + button.value.toString());
      break;
    }
    case "mult": {
      value *= button.value;
      break;
    }
    case "replace": {
      value = Number(value.toString().replaceAll(button.target.toString(), button.value.toString()));
      break;
    }
    case "divide": {
      value = Math.floor(value / button.value);
      break;
    }
    case "oct": {
      value = Number(value.toString(8));
      break;
    }
    case "bksp": {
      value = Number(value.toString().slice(0, value.toString().length - 1));
      break;
    }
    default: {
      throw new Error("Unrecognized button value");
    }
  }

  return value;
}

function part1(input: string) {
  const buttons = input.split(" ").map(parseButton);
  let value = 0;
  const reachableNumbers = new Set<number>();
  reachableNumbers.add(value);
  for (let i = 0; i < buttons.length; i++) {
    value = applyButton(buttons[i], value);
    reachableNumbers.add(value);
    for (let j = 0; j < buttons.length; j++) {
      const innerValue = applyButton(buttons[j], value);
      reachableNumbers.add(innerValue);
      for (let k = 0; k < buttons.length; k++) {
        const finalValue = applyButton(buttons[k], innerValue);
        reachableNumbers.add(finalValue);
      }
    }
    value = 0;
  }

  return reachableNumbers.values().reduce((a, b) => a + b, 0);
}

function part2(input: string) {
  const buttons = input.split(" ").map(parseButton);
  let value = 0;
  const reachableNumbers = new Set<number>();
  const unsearchedValues = new Set<number>();

  reachableNumbers.add(value);
  unsearchedValues.add(value);

  while (true) {
    if (unsearchedValues.size === 0) {
      break;
    }
    let value = unsearchedValues.values().toArray()[0];
    const newValues = buttons
      .map((button) => applyButton(button, value))
      .filter((x) => x.toString().length <= 4)
      .filter((x) => !reachableNumbers.has(x));
    newValues.forEach((newValue) => {
      unsearchedValues.add(newValue);
      reachableNumbers.add(newValue);
    });
    unsearchedValues.delete(value);
  }

  return reachableNumbers.values().reduce((a, b) => a + b, 0);
}

console.log("part 1:", part1(input));
console.log("part 2:", part2(input));
