import { DaySolution, Solution } from '@/types/solution';
import { readInput } from '@/utils/file-reader';
import { Logger } from '@/utils/logger';

export function solve(logger: Logger): DaySolution {
	const input = readInput(__dirname, false);
	const lines = input.split('');

	logger.log(`Day 01 Lines: ${lines}`);

	return {
		dayNumber: 2,
		solutions: [part1(lines, logger), part2(lines, logger)],
	};
}

const indices: Record<string, number> = {
	r: 1,
	o: 2,
	y: 3,
	g: 4,
	b: 5,
	v: 6,
};

function getDistanceBetween(current: number, target: number): number {
	if (target > current) {
		return target - current;
	} else {
		const t = 6 - current;
		return t + target;
	}
}

function getFurthestKey(current: number): string {
	if (current === 1) {
		return 'v';
	} else {
		const idx = current - 1;
		return (
			(Object.keys(indices) as Array<string>).find(
				(key) => indices[key] === idx,
			) ?? 'r'
		);
	}
}

function part1(lines: string[], logger: Logger): Solution {
	// const withoutFirst = lines.slice(1);

	let currentPosPointer = 1;
	let total = 0;

	lines.forEach((ln) => {
		total += getDistanceBetween(currentPosPointer, indices[ln]);
		currentPosPointer = indices[ln];
		logger.log(
			'line:',
			ln,
			'total:',
			total,
			'currentPosPointer:',
			currentPosPointer,
		);
	});

	return {
		solutionPart: '01',
		answer: String(total),
	};
}

function part2(lines: string[], logger: Logger): Solution {
	const remaining = new Set(lines);
	const counts = lines.reduce<Record<string, number>>((acc, key) => {
		acc[key] = (acc[key] ?? 0) + 1;
		return acc;
	}, {});

	let currentPos = indices.r;
	let total = 0;

	while (remaining.size > 0) {
		const nextKey = getFurthestKey(currentPos);
		const nextPos = indices[nextKey];

		if (remaining.has(nextKey)) {
			total += getDistanceBetween(currentPos, nextPos);
			remaining.delete(nextKey);
		}

		currentPos = nextPos;
	}

	for (const count of Object.values(counts)) {
		total += 6 * (count - 1);
	}

	return {
		solutionPart: '02',
		answer: String(total),
	};
}
