import { defineBuiltinFilter } from '../definition.js';
import sepiaSource from './sepia.frag';

/**
 * Options for the built-in sepia effect.
 *
 * @category Color adjustment filters
 */
export interface SepiaOptions {
	/**
	 * Sepia blend amount, from `0` (original color) to `1` (full sepia).
	 */
	amount?: number;
}

export const sepiaFilter = defineBuiltinFilter<SepiaOptions>({
	id: 'sepia',
	shader: sepiaSource,
	primary: 'amount',
	uniforms: {
		u_amount: ['amount', 1],
	},
});
