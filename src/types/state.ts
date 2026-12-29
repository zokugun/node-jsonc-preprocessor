import { asLookup } from '@zokugun/collection-utils';

export enum StateType {
	ELSE = 'else',
	ELSE_IF = 'else-if',
	IF = 'if',
	REWRITE = 'rewrite',
	ROOT = 'root',
}

export type State = {
	indent: string;
	rewrite: boolean;
	type: StateType;
	value: boolean;
};

export const UNCLOSED_STATES = asLookup<`${StateType}`>('else', 'else-if', 'if');
