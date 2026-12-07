import { DaySolution, Solution } from "@/types/solution";
import { readInput } from "@/utils/file-utils";

const directory = __dirname;

export function solve(): DaySolution {
  const inputText = readInput(directory, true);

  const lines = inputText.split("\n");

  console.log(inputText);
  return {
    dayNumber: 1,
    solutions: [partOne(lines), partTwo()],
  };
}

export function partOne(lines: string[]): Solution {
  const lock = createLock();
  lines.forEach((line) => setLockPosition(line, lock));
  return {
    solutionPart: "01",
    answer: lock.amountOfTimesAtZero.toString(),
  };
}

export function partTwo(): Solution {
  return {
    solutionPart: "02",
    answer: "TBD",
  };
}

function createLock(): Lock {
  return new Lock();
}

function setLockPosition(line: string, lock: Lock) {
  const direction = line.slice(0, 1);
  const amount = parseInt(line.slice(1), 10);
  if (direction === "L") {
    lock.moveLock(-amount);
  } else if (direction === "R") {
    lock.moveLock(amount);
  }
  return lock;
}

class Lock {
  lockPosition: number = 50;
  amountOfTimesAtZero: number = 0;

  countOnlyAtZero: boolean = false;

  constructor(countOnlyAtZero: boolean) {
    this.countOnlyAtZero = countOnlyAtZero;
  }

  moveLock(amount: number) {
    const startsAtZero = this.lockPosition === 0;
    const iterationsOverZero = 0;
    const tempLockPosition = this.lockPosition;
    let tempVal = tempLockPosition + amount;

    if (tempVal < 0) {
      tempVal = 100 + tempVal;
    } else if (tempVal >= 100) {
      tempVal = tempVal - 100;
    }

    this.lockPosition = tempVal;

    if (this.lockPosition === 0) {
      this.amountOfTimesAtZero += 1;
    }
  }
}
