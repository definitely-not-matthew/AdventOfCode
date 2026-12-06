import { formatSolution, separator } from '@/utils/string-formatter';
import { solve as solve01 } from './day01';
import { solve as solve02 } from './day02';
import { solve as solve03 } from './day03';
import { solve as solve04 } from './day04';
import { DaySolution } from '@/types/solution';
import { Logger } from '@/utils/logger';

type SolutionFunc = (logger: Logger) => DaySolution;
type SolutionFuncDebug = { solutionFunc: SolutionFunc; disabled?: boolean };

const debugMode = false;

const solutions: SolutionFuncDebug[] = [
	{
		solutionFunc: solve01,
		disabled: false,
	},
	{
		solutionFunc: solve02,
		disabled: false,
	},
	{
		solutionFunc: solve03,
		disabled: false,
	},
	{
		solutionFunc: solve04,
		disabled: false,
	},
];

function invokeSolutions(
	solutionFunctions: SolutionFuncDebug[],
	logger: Logger,
) {
	const filteredSolutions = solutionFunctions.filter((fn) => !fn.disabled);

	return filteredSolutions.map((fn) => fn.solutionFunc(logger));
}

function printSolutions(solutions: DaySolution[]) {
	console.log(separator());
	console.log('Advent Of Code 2027 Solutions');

	solutions.forEach((sln) => {
		const formattedSln = formatSolution(sln);
		console.log(formattedSln.header);
		formattedSln.parts.forEach((part) => console.log(part));
	});

	console.log(separator());
}

//Run the solutions

const solutionResults = invokeSolutions(solutions, new Logger(debugMode));

printSolutions(solutionResults);
