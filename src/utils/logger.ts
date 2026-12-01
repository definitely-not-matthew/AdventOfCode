import { inspect } from 'node:util';

export class Logger {
	isEnabled: boolean;

	constructor(isEnabled?: boolean) {
		this.isEnabled = isEnabled ?? false;
	}

	log(...messages: unknown[]): void {
		if (this.isEnabled) {
			console.debug(
				...messages.map((message) =>
					typeof message === 'string'
						? message
						: inspect(message, {
								depth: null,
								colors: true,
								compact: false,
							}),
				),
			);
		}
	}
}
