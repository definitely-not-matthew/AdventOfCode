import { formatSolution, separator } from '@/utils/string-formatter';
import { solve as solve01 } from './day01';
import { DaySolution } from '@/types/solution';
import { Logger } from '@/utils/logger';

type SolutionFunc = (logger: Logger) => DaySolution;
type SolutionFuncDebug = { solutionFunc: SolutionFunc; disabled?: boolean };

const debugMode = true;

const solutions: SolutionFuncDebug[] = [
	{
		solutionFunc: solve01,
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
