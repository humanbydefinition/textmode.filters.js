import { defineBuiltinFilter } from '../definition.js';
import pixelateSource from './pixelate.frag';

/**
 * Configuration options for the `'pixelate'` filter.
 *
 * Reduces image resolution to create a mosaic/pixelated effect
 * reminiscent of retro video games or censored content.
 *
 * @example
 * {@includeCode ../../../examples/Distortion/pixelate/sketch.js}
 *
 * @category Distortion filters
 */
export interface PixelateOptions {
	/**
	 * Size of each pixel block in pixels.
	 *
	 * Larger values create bigger, more visible pixels.
	 *
	 * Minimum value: `1.0`
	 *
	 * @default 4.0
	 */
	pixelSize?: number;
}

export const pixelateFilter = defineBuiltinFilter<PixelateOptions>({
	id: 'pixelate',
	shader: pixelateSource,
	primary: 'pixelSize',
	uniforms: {
		u_pixelSize: ['pixelSize', 4],
	},
});
