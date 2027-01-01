/**
 * @packageDocumentation
 *
 * Apply 18 built-in GPU filters or register custom effects for a single
 * layer or the entire sketch.
 *
 * ## Sketch workflow
 *
 * 1. Add {@link FiltersPlugin} to the sketch's plugins.
 * 2. Queue filters by name, for example `t.filter('invert')` for the composited
 *    scene.
 * 3. Pass parameters when the effect accepts them, for example
 *    `t.layers.base.filter('saturation', { amount: 1.6 })`.
 * 4. Register custom filters and inspect availability with `t.filters`.
 *
 * The callback determines when each filter runs.
 *
 * - Call `layer.filter()` in `layer.draw()` to filter the converted layer before
 *   `layer.postDraw()`, or in `layer.postDraw()` to include its drawing too.
 * - Call `t.filter()` in `t.draw()` to filter the composited scene.
 * - Call `t.filter()` inside `t.finalDraw()` to apply a final effect after
 *   the other scene filters.
 *
 * @categoryDescription Core workflow
 * Install the plugin and manage the filters available to your sketch.
 *
 * @categoryDescription Built-in filters
 * Look up a built-in name and the arguments it accepts.
 *
 * @categoryDescription Color adjustment filters
 * Change brightness, contrast, hue and other color values.
 *
 * @categoryDescription Distortion filters
 * Shift channels, warp the grid or enlarge pixels.
 *
 * @categoryDescription Stylization filters
 * Add glow, grain, scanlines and other screen effects.
 *
 * @categoryDescription Custom filters
 * Name a filter and describe its shader and uniforms.
 *
 * @showCategories
 */

import './public/augmentations';

export { FiltersPlugin } from './plugin/FiltersPlugin';
export { TextmodeFilterManager } from './runtime/TextmodeFilterManager';
export type { TextmodeFilterShader, TextmodeFilterUniformDefinitions } from './public/filter-types';
export type { FilterName } from './public/filter-types';
export type { BuiltInFilterName, BuiltInFilterParameterMap } from './builtins/catalog';
export type { BloomOptions } from './builtins/stylization/bloom';
export type { BrightnessOptions } from './builtins/color-adjustment/brightness';
export type { ChromaticAberrationOptions } from './builtins/distortion/chromaticAberration';
export type { ContrastOptions } from './builtins/color-adjustment/contrast';
export type { CrtMattiasOptions } from './builtins/stylization/crtMattias';
export type { FilmGrainOptions } from './builtins/stylization/filmGrain';
export type { GlitchOptions } from './builtins/stylization/glitch';
export type { GrayscaleOptions } from './builtins/color-adjustment/grayscale';
export type { GridDistortionOptions } from './builtins/distortion/gridDistortion';
export type { HueRotateOptions } from './builtins/color-adjustment/hueRotate';
export type { PixelateOptions } from './builtins/distortion/pixelate';
export type { PosterizeOptions } from './builtins/color-adjustment/posterize';
export type { SaturationOptions } from './builtins/color-adjustment/saturation';
export type { ScanlinesOptions } from './builtins/stylization/scanlines';
export type { SepiaOptions } from './builtins/color-adjustment/sepia';
export type { ThresholdOptions } from './builtins/color-adjustment/threshold';
export type { VignetteOptions } from './builtins/stylization/vignette';

// The classic UMD build exposes legacy aliases. Module imports use named exports.
