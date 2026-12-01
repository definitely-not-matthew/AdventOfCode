import { DaySolution, Solution } from '@/types/solution';
import { readInput } from '@/utils/file-reader';
import { Logger } from '@/utils/logger';
import { tryParseInt } from '@/utils/parsers';

export function solve(logger: Logger): DaySolution {
	const input = readInput(__dirname);
	const lines = input.split('\n');

	logger.log(`Day 01 Lines: ${lines}`);

	return {
		dayNumber: 1,
		solutions: [part1(lines, logger), part2(lines, logger)],
	};
}

export function part1(lines: string[], logger: Logger): Solution {
	const dict: Record<number, number> = {};
	for (const line of lines) {
		const n = tryParseInt(line);
		if (!n) continue;
		dict[n] = (dict[n] || 0) + 1;
	}

	logger.log(`part01 - dict:`, dict);

	const sorted = Object.keys(dict).sort(
		(a, b) => dict[parseInt(b)] - dict[parseInt(a)],
	);

	logger.log(`part01 - sorted: ${sorted}`);

	const sliced = sorted.slice(0, 3);

	logger.log(`part01 - sliced: ${sliced}`);

	let total = 1;

	for (const s of sliced) total *= parseInt(s);

	logger.log(`part01 - total: ${total}`);

	return {
		solutionPart: '01',
		answer: String(total),
	};
}

export function part2(lines: string[], logger: Logger): Solution {
	const dict: Record<number, number> = {};
	for (const line of lines) {
		const n = tryParseInt(line);
		if (!n) continue;
		dict[n] = (dict[n] || 0) + 1;
	}

	const sorted = Object.keys(dict).sort(
		(a, b) => dict[parseInt(b)] - dict[parseInt(a)],
	);

	const len = Object.keys(dict).length;

	const sliced = sorted.slice(len - 3, len);

	console.log(sliced);

	let total = 1;

	for (const s of sliced) total *= parseInt(s);

	return {
		solutionPart: '02',
		answer: String(total),
	};
}
