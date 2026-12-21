/**
 * @packageDocumentation
 * Complete optional filter system for textmode.js, including 18 setup-compiled GPU effects,
 * custom registration, layer/global/final queues, and automatic resource cleanup.
 *
 * @categoryDescription Workflow
 * The plugin that installs the filter system on a textmode.js sketch.
 *
 * @categoryDescription Filter management
 * The runtime that owns filter registration, queues, GPU resources, and cleanup.
 *
 * @categoryDescription Built-in filters
 * The shipped filter names and their parameter types.
 *
 * @categoryDescription Custom filters
 * Types used when registering bespoke GPU filters on the manager.
 *
 * @categoryDescription Color adjustment filters
 * Configuration options for the bundled color-adjustment effects.
 *
 * @categoryDescription Distortion filters
 * Configuration options for the bundled distortion effects.
 *
 * @categoryDescription Stylization filters
 * Configuration options for the bundled stylization effects.
 *
 * @showCategories
 */

import './public/augmentations.js';

export { FiltersPlugin } from './plugin/FiltersPlugin.js';
export { TextmodeFilterManager } from './runtime/TextmodeFilterManager.js';
export type { TextmodeFilterShader, TextmodeFilterUniformDefinitions } from './public/filter-types.js';
export type { FilterName } from './public/filter-types.js';
export type { BuiltInFilterName, BuiltInFilterParameterMap } from './builtins/catalog.js';
export type { BloomOptions } from './builtins/stylization/bloom.js';
export type { BrightnessOptions } from './builtins/color-adjustment/brightness.js';
export type { ChromaticAberrationOptions } from './builtins/distortion/chromaticAberration.js';
export type { ContrastOptions } from './builtins/color-adjustment/contrast.js';
export type { CrtMattiasOptions } from './builtins/stylization/crtMattias.js';
export type { FilmGrainOptions } from './builtins/stylization/filmGrain.js';
export type { GlitchOptions } from './builtins/stylization/glitch.js';
export type { GrayscaleOptions } from './builtins/color-adjustment/grayscale.js';
export type { GridDistortionOptions } from './builtins/distortion/gridDistortion.js';
export type { HueRotateOptions } from './builtins/color-adjustment/hueRotate.js';
export type { PixelateOptions } from './builtins/distortion/pixelate.js';
export type { PosterizeOptions } from './builtins/color-adjustment/posterize.js';
export type { SaturationOptions } from './builtins/color-adjustment/saturation.js';
export type { ScanlinesOptions } from './builtins/stylization/scanlines.js';
export type { SepiaOptions } from './builtins/color-adjustment/sepia.js';
export type { ThresholdOptions } from './builtins/color-adjustment/threshold.js';
export type { VignetteOptions } from './builtins/stylization/vignette.js';

import type { TextmodePlugin } from 'textmode.js';
import { FiltersPlugin } from './plugin/FiltersPlugin.js';

declare global {
	interface Window {
		FiltersPlugin?: TextmodePlugin;
	}
}

if (typeof window !== 'undefined') window.FiltersPlugin = FiltersPlugin;
