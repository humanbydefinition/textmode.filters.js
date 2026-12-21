import type { BuiltinFilterDescriptor } from './definition.js';
import { brightnessFilter, type BrightnessOptions } from './color-adjustment/brightness.js';
import { contrastFilter, type ContrastOptions } from './color-adjustment/contrast.js';
import { grayscaleFilter, type GrayscaleOptions } from './color-adjustment/grayscale.js';
import { hueRotateFilter, type HueRotateOptions } from './color-adjustment/hueRotate.js';
import { invertFilter } from './color-adjustment/invert.js';
import { posterizeFilter, type PosterizeOptions } from './color-adjustment/posterize.js';
import { saturationFilter, type SaturationOptions } from './color-adjustment/saturation.js';
import { sepiaFilter, type SepiaOptions } from './color-adjustment/sepia.js';
import { thresholdFilter, type ThresholdOptions } from './color-adjustment/threshold.js';
import { chromaticAberrationFilter, type ChromaticAberrationOptions } from './distortion/chromaticAberration.js';
import { gridDistortionFilter, type GridDistortionOptions } from './distortion/gridDistortion.js';
import { pixelateFilter, type PixelateOptions } from './distortion/pixelate.js';
import { bloomFilter, type BloomOptions } from './stylization/bloom.js';
import { crtMattiasFilter, type CrtMattiasOptions } from './stylization/crtMattias.js';
import { filmGrainFilter, type FilmGrainOptions } from './stylization/filmGrain.js';
import { glitchFilter, type GlitchOptions } from './stylization/glitch.js';
import { scanlinesFilter, type ScanlinesOptions } from './stylization/scanlines.js';
import { vignetteFilter, type VignetteOptions } from './stylization/vignette.js';

/**
 * Parameter types for every built-in filter.
 *
 * @category Built-in filters
 */
export interface BuiltInFilterParameterMap {
	/**
	 * Invert has no configurable parameters.
	 */
	invert: void;
	/**
	 * Grayscale parameters.
	 */
	grayscale: number | GrayscaleOptions | void;
	/**
	 * Sepia parameters.
	 */
	sepia: number | SepiaOptions | void;
	/**
	 * Threshold parameters.
	 */
	threshold: number | ThresholdOptions | void;
	/**
	 * Brightness parameters.
	 */
	brightness: number | BrightnessOptions | void;
	/**
	 * Contrast parameters.
	 */
	contrast: number | ContrastOptions | void;
	/**
	 * Saturation parameters.
	 */
	saturation: number | SaturationOptions | void;
	/**
	 * Hue rotation parameters.
	 */
	hueRotate: number | HueRotateOptions | void;
	/**
	 * Posterize parameters.
	 */
	posterize: number | PosterizeOptions | void;
	/**
	 * Chromatic aberration parameters.
	 */
	chromaticAberration: number | ChromaticAberrationOptions | void;
	/**
	 * Pixelate parameters.
	 */
	pixelate: number | PixelateOptions | void;
	/**
	 * Grid distortion parameters.
	 */
	gridDistortion: number | GridDistortionOptions | void;
	/**
	 * Glitch parameters.
	 */
	glitch: number | GlitchOptions | void;
	/**
	 * CRT simulation parameters.
	 */
	crtMattias: number | CrtMattiasOptions | void;
	/**
	 * Scanline parameters.
	 */
	scanlines: number | ScanlinesOptions | void;
	/**
	 * Vignette parameters.
	 */
	vignette: number | VignetteOptions | void;
	/**
	 * Bloom parameters.
	 */
	bloom: number | BloomOptions | void;
	/**
	 * Film grain parameters.
	 */
	filmGrain: number | FilmGrainOptions | void;
}

/**
 * Names installed synchronously by {@link FiltersPlugin}.
 *
 * @category Built-in filters
 */
export type BuiltInFilterName = keyof BuiltInFilterParameterMap;

/**
 * The authoritative shipped set of built-in filters. Its keys are compile-time checked to match
 * {@link BuiltInFilterParameterMap} exactly. Internal to the runtime; never exported from the package root.
 */
export const BUILTIN_CATALOG = Object.freeze({
	invert: invertFilter,
	grayscale: grayscaleFilter,
	sepia: sepiaFilter,
	threshold: thresholdFilter,
	brightness: brightnessFilter,
	contrast: contrastFilter,
	saturation: saturationFilter,
	hueRotate: hueRotateFilter,
	posterize: posterizeFilter,
	chromaticAberration: chromaticAberrationFilter,
	pixelate: pixelateFilter,
	gridDistortion: gridDistortionFilter,
	glitch: glitchFilter,
	crtMattias: crtMattiasFilter,
	scanlines: scanlinesFilter,
	vignette: vignetteFilter,
	bloom: bloomFilter,
	filmGrain: filmGrainFilter,
} satisfies Record<BuiltInFilterName, BuiltinFilterDescriptor>);
