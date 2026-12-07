import { DaySolution, Solution } from '@/types/solution';
import { readInput } from '@/utils/file-reader';
import { Logger } from '@/utils/logger';

export function solve(logger: Logger): DaySolution {
	const input = readInput(__dirname, false);
	const lines = input.split('\n');

	logger.log(`Day 04 Lines:`);
	lines.forEach((ln) => logger.log(ln));

	return {
		dayNumber: 4,
		solutions: [part1(lines, logger), part2(lines, logger)],
	};
}

type Instruction = 'r' | 'o' | 'y' | 'g' | 'b' | 'v' | '?';

function part1(lines: string[], logger: Logger): Solution {
	let total = 0;

	lines.forEach((ln) => {
		for (let i = 1; i <= ln.length; i++) {
			if (isValid(ln, i)) {
				total += i;
				break;
			}
		}
	});

	return {
		solutionPart: '01',
		answer: String(total),
	};
}

function isValid(barcode: string, length: number) {
	const instructions = new Array<string | null>(length).fill(null);

	for (let i = 0; i < barcode.length; i++) {
		const char = barcode[i];
		if (char === '?') continue;
		const mdl = i % length;
		if (!instructions[mdl]) {
			instructions[mdl] = char;
		} else if (char !== instructions[mdl]) {
			return false;
		}
	}

	return true;
}

function part2(lines: string[], logger: Logger): Solution {
	const bigBarcode = lines.join('');
	for (let i = 1; i < bigBarcode.length; i++) {
		if (isValid(bigBarcode, i)) {
			return {
				solutionPart: '02',
				answer: String(i),
			};
		}
	}
	return {
		solutionPart: '02',
		answer: 'not completed',
	};
}
