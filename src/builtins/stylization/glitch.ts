import { defineBuiltinFilter } from '../definition.js';
import glitchSource from './glitch.frag';

/**
 * Configuration options for the `'glitch'` filter.
 *
 * Digital glitch effect with RGB channel separation, scanlines, and noise.
 * Creates a corrupted/broken digital signal aesthetic.
 *
 * @example
 * {@includeCode ../../../examples/Stylization/glitch/sketch.js}
 *
 * @category Stylization filters
 */
export interface GlitchOptions {
	/**
	 * Glitch intensity.
	 *
	 * - `0.0` = no glitch effect
	 * - `0.5` = subtle glitching
	 * - `1.0+` = intense, chaotic glitching
	 *
	 * @default 0.0
	 */
	amount?: number;
}

export const glitchFilter = defineBuiltinFilter<GlitchOptions>({
	id: 'glitch',
	shader: glitchSource,
	primary: 'amount',
	uniforms: {
		u_amount: ['amount', 0],
	},
});
