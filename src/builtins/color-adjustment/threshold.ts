import { defineBuiltinFilter } from '../definition.js';
import thresholdSource from './threshold.frag';

/**
 * Options for the built-in threshold effect.
 *
 * @category Color adjustment filters
 */
export interface ThresholdOptions {
	/**
	 * Luminance cutoff used to choose black or white output.
	 */
	threshold?: number;
}

export const thresholdFilter = defineBuiltinFilter<ThresholdOptions>({
	id: 'threshold',
	shader: thresholdSource,
	primary: 'threshold',
	uniforms: {
		u_threshold: ['threshold', 0.5],
	},
});
