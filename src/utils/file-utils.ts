import { readFileSync } from "node:fs";
import { join } from "node:path";

export function readInput(
  directory: string,
  example = false
): string {
  return readFileSync(
    join(directory, example ? "example.txt" : "input.txt"),
    "utf-8"
  ).trimEnd();
}
