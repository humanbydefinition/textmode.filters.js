import { defineBuiltinFilter } from '../definition.js';
import grayscaleSource from './grayscale.frag';

/**
 * Options for the built-in grayscale effect.
 *
 * @category Color adjustment filters
 */
export interface GrayscaleOptions {
	/**
	 * Grayscale blend amount, from `0` (original color) to `1` (fully grayscale).
	 */
	amount?: number;
}

export const grayscaleFilter = defineBuiltinFilter<GrayscaleOptions>({
	id: 'grayscale',
	shader: grayscaleSource,
	primary: 'amount',
	uniforms: {
		u_amount: ['amount', 1],
	},
});
