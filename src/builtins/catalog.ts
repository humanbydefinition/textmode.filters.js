import type { BuiltinFilterDescriptor } from './definition';
import { brightnessFilter, type BrightnessOptions } from './color-adjustment/brightness';
import { contrastFilter, type ContrastOptions } from './color-adjustment/contrast';
import { grayscaleFilter, type GrayscaleOptions } from './color-adjustment/grayscale';
import { hueRotateFilter, type HueRotateOptions } from './color-adjustment/hueRotate';
import { invertFilter } from './color-adjustment/invert';
import { posterizeFilter, type PosterizeOptions } from './color-adjustment/posterize';
import { saturationFilter, type SaturationOptions } from './color-adjustment/saturation';
import { sepiaFilter, type SepiaOptions } from './color-adjustment/sepia';
import { thresholdFilter, type ThresholdOptions } from './color-adjustment/threshold';
import { chromaticAberrationFilter, type ChromaticAberrationOptions } from './distortion/chromaticAberration';
import { gridDistortionFilter, type GridDistortionOptions } from './distortion/gridDistortion';
import { pixelateFilter, type PixelateOptions } from './distortion/pixelate';
import { bloomFilter, type BloomOptions } from './stylization/bloom';
import { crtMattiasFilter, type CrtMattiasOptions } from './stylization/crtMattias';
import { filmGrainFilter, type FilmGrainOptions } from './stylization/filmGrain';
import { glitchFilter, type GlitchOptions } from './stylization/glitch';
import { scanlinesFilter, type ScanlinesOptions } from './stylization/scanlines';
import { vignetteFilter, type VignetteOptions } from './stylization/vignette';

/**
 * Parameter types for every built-in filter.
 *
 * Built-in names are the closed set in {@link BuiltInFilterName}; use
 * {@link FilterName} when a name may also refer to a custom filter.
 *
 * The map includes three filter families:
 * - **Color adjustment filters:** Choose a color effect. Invert takes no parameters.
 * - **Distortion filters:** Control how the effect samples neighboring pixels.
 * - **Stylization filters:** Look up the settings for each screen effect.
 *
 * @category Built-in filters
 * @categoryDescription Color adjustment filters
 * Configure color adjustment filters.
 *
 * @categoryDescription Distortion filters
 * Configure distortion filters.
 *
 * @categoryDescription Stylization filters
 * Configure stylization filters.
 *
 * @showCategories
 */
export interface BuiltInFilterParameterMap {
	/**
	 * Invert colors. Takes no parameters.
	 *
	 * @category Color adjustment filters
	 */
	invert: void;
	/**
	 * Desaturate by a blend amount or use {@link GrayscaleOptions}.
	 *
	 * @category Color adjustment filters
	 */
	grayscale: number | GrayscaleOptions | void;
	/**
	 * Apply a sepia tint with a blend amount or {@link SepiaOptions}.
	 *
	 * @category Color adjustment filters
	 */
	sepia: number | SepiaOptions | void;
	/**
	 * Choose black or white using a luminance cutoff or {@link ThresholdOptions}.
	 *
	 * @category Color adjustment filters
	 */
	threshold: number | ThresholdOptions | void;
	/**
	 * Adjust brightness with a multiplier or {@link BrightnessOptions}.
	 *
	 * @category Color adjustment filters
	 */
	brightness: number | BrightnessOptions | void;
	/**
	 * Adjust contrast with a multiplier or {@link ContrastOptions}.
	 *
	 * @category Color adjustment filters
	 */
	contrast: number | ContrastOptions | void;
	/**
	 * Adjust saturation with a multiplier or {@link SaturationOptions}.
	 *
	 * @category Color adjustment filters
	 */
	saturation: number | SaturationOptions | void;
	/**
	 * Rotate hue by an angle in degrees or use {@link HueRotateOptions}.
	 *
	 * @category Color adjustment filters
	 */
	hueRotate: number | HueRotateOptions | void;
	/**
	 * Reduce color levels with a count or {@link PosterizeOptions}.
	 *
	 * @category Color adjustment filters
	 */
	posterize: number | PosterizeOptions | void;
	/**
	 * Separate color channels by pixel distance or use {@link ChromaticAberrationOptions}.
	 *
	 * @category Distortion filters
	 */
	chromaticAberration: number | ChromaticAberrationOptions | void;
	/**
	 * Enlarge pixels by block size or use {@link PixelateOptions}.
	 *
	 * @category Distortion filters
	 */
	pixelate: number | PixelateOptions | void;
	/**
	 * Warp cell sizes from factor arrays or use {@link GridDistortionOptions}.
	 *
	 * @category Distortion filters
	 */
	gridDistortion: number | GridDistortionOptions | void;
	/**
	 * Add digital glitch distortion by amount or use {@link GlitchOptions}.
	 *
	 * @category Stylization filters
	 */
	glitch: number | GlitchOptions | void;
	/**
	 * Emulate a curved CRT screen with {@link CrtMattiasOptions}.
	 *
	 * @category Stylization filters
	 */
	crtMattias: number | CrtMattiasOptions | void;
	/**
	 * Draw horizontal scanlines by count or use {@link ScanlinesOptions}.
	 *
	 * @category Stylization filters
	 */
	scanlines: number | ScanlinesOptions | void;
	/**
	 * Darken the edges by amount or use {@link VignetteOptions}.
	 *
	 * @category Stylization filters
	 */
	vignette: number | VignetteOptions | void;
	/**
	 * Add a glow around bright areas or configure {@link BloomOptions}.
	 *
	 * @category Stylization filters
	 */
	bloom: number | BloomOptions | void;
	/**
	 * Overlay animated grain by intensity or use {@link FilmGrainOptions}.
	 *
	 * @category Stylization filters
	 */
	filmGrain: number | FilmGrainOptions | void;
}

/**
 * Names of the built-in filters installed by {@link FiltersPlugin}.
 *
 * Use {@link FilterName} when a name may also refer to a custom filter.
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
