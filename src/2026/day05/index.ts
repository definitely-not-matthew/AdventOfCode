import { DaySolution, Solution } from "@/types/solution";
import { readInput } from "@/utils/file-utils";

export function solve(): DaySolution {
  const directory = __dirname;
  const lines = readInput(directory, false).split("\n");

  return { dayNumber: 1, solutions: [part1(lines), part2(lines)] };
}

function part1(lines: string[]): Solution {
  const regex = /\[(.*?)\]/g;
  const instructions = [...lines[0].matchAll(regex)].map((match) => match[1]);

  results.clear();

  console.log(instructions);

  explore(0, instructions, 0);

  return {
    solutionPart: "1",
    answer: Array.from(results.values())
      .reduce((a, b) => a + b, 0)
      .toString(),
  };
}

function part2(lines: string[]): Solution {
  const regex = /\[(.*?)\]/g;
  const instructions = [...lines[0].matchAll(regex)].map((match) => match[1]);

  results.clear();

  explore(0, instructions, undefined);
  return {
    solutionPart: "2",
    answer: Array.from(results.values())
      .reduce((a, b) => a + b, 0)
      .toString(),
  };
}

const results = new Set<number>();

function explore(
  value: number,
  availableInstructions: string[],
  depth?: number,
) {
  if (results.has(value)) return;
  results.add(value);

  if (depth === 3) return;

  for (const instruction of availableInstructions) {
    const nextValue = applyInstruction(value, instruction);

    if (nextValue > 9999) continue;

    explore(
      nextValue,
      availableInstructions,
      depth !== undefined ? depth + 1 : undefined,
    );
  }
}

function applyInstruction(value: number, instruction: string): number {
  if (instruction === "(no buttons pushed)") return value;

  if (instruction.startsWith("*")) {
    if (!value) return 0;

    value *= parseInt(instruction.slice(1), 10);
  } else if (instruction.startsWith("/")) {
    if (!value) return 0;

    value = Math.floor(value / parseInt(instruction.slice(1), 10));
  } else if (instruction.includes("->")) {
    const [target, replacement] = instruction
      .split("->")
      .map((str) => parseInt(str, 10));
    const valueAsString = value.toString();
    value = parseInt(
      valueAsString.replaceAll(target.toString(), replacement.toString()),
      10,
    );
  } else if (instruction === "oct") {
    value = parseInt(value.toString(8));
  } else if (instruction === "bksp") {
    const valueAsString = value.toString();
    value = parseInt(valueAsString.slice(0, -1), 10) || 0;
  } else {
    value = parseInt(value.toString() + instruction.toString(), 10);
  }

  console.log(
    "Value after applying instruction:",
    value,
    "with instruction:",
    instruction,
  );
  return value;
}
