import { DaySolution, Solution } from '@/types/solution';
import { readInput } from '@/utils/file-reader';
import { Logger } from '@/utils/logger';

export function solve(logger: Logger): DaySolution {
	const input = readInput(__dirname, false);
	const lines = input.split('\n');

	logger.log(`Day 01 Lines:`);
	lines.forEach((ln) => logger.log(ln));

	return {
		dayNumber: 3,
		solutions: [part1(lines, logger), part2(lines, logger)],
	};
}

type Marking = '.' | '#';

function part1(lines: string[], logger: Logger): Solution {
	const grid: Grid = new Grid();

	lines.forEach((ln) => grid.addRow(ln.split('').map((mk) => mk as Marking)));

	//^
	//|
	//Y
	//|
	//v

	//[  <- X ->   ]

	let treeCount = 0;
	let currentY = 0;

	while (currentY < grid.maxY()) {
		for (let x = 0; x < grid.maxX(); x++) {
			for (let gap = 1; gap <= grid.maxGap(); gap++) {
				if (grid.checkSquareValidity(currentY, x, gap)) {
					treeCount++;
				}
			}
		}
		currentY++;
	}

	return { solutionPart: '01', answer: String(treeCount) };
}

function part2(lines: string[], logger: Logger): Solution {
	const grid: Grid = new Grid();

	lines.forEach((ln) => grid.addRow(ln.split('').map((mk) => mk as Marking)));

	const points = grid.getAllTreesAsPoints();

	let currentIndex = 0;
	let totalTrees = 0;

	for (const currPoint of points) {
		// const currPoint = points[currentIndex];

		for (const tp of points) {
			if (currPoint === tp) continue;

			const dx = tp.x - currPoint.x;
			const dy = tp.y - currPoint.y;

			const perp = {
				x: -dy,
				y: dx,
			};

			const p3 = {
				y: currPoint.y + perp.y,
				x: currPoint.x + perp.x,
			};

			const p4 = {
				y: tp.y + perp.y,
				x: tp.x + perp.x,
			};

			if (grid.getAt(p3.y, p3.x) === '#' && grid.getAt(p4.y, p4.x) === '#') {
				totalTrees++;
			}
		}
		currentIndex++;
	}

	return { solutionPart: '02', answer: String(totalTrees / 4) };
}

class Grid {
	rows: Marking[][] = [];

	addRow(markings: Marking[]) {
		this.rows.push(markings);
	}

	maxY() {
		return this.rows.length;
	}

	maxX() {
		return this.rows[0].length;
	}

	maxGap() {
		return Math.min(this.maxY(), this.maxX()) - 1;
	}

	getAt(y: number, x: number) {
		return this.rows[y]?.[x];
	}

	checkSquareValidity(y: number, x: number, gap: number): boolean {
		const topLeft = this.rows[y][x];

		if (topLeft !== '#') return false;

		let topRight: Marking;
		let bottomLeft: Marking;
		let bottomRight: Marking;

		if (x + gap >= this.maxX()) {
			return false;
		} else {
			topRight = this.rows[y][x + gap];
		}

		if (y + gap >= this.maxY()) {
			return false;
		} else {
			bottomLeft = this.rows[y + gap][x];
		}

		bottomRight = this.rows[y + gap][x + gap];

		return topRight === '#' && bottomLeft === '#' && bottomRight === '#';
	}

	getAllTreesAsPoints(): { y: number; x: number }[] {
		const points: { y: number; x: number }[] = [];
		for (let y = 0; y < this.maxY(); y++) {
			for (let x = 0; x < this.maxX(); x++) {
				if (this.rows[y][x] === '#') {
					points.push({ y, x });
				}
			}
		}
		return points;
	}
}
