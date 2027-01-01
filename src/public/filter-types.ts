import type { TextmodeShader, TextmodeUniformValue } from 'textmode.js';
import type { BuiltInFilterName } from '../builtins/catalog';

/**
 * Uniform declarations for a custom filter, mapping GLSL names to public parameter names and defaults.
 *
 * @category Custom filters
 */
export type TextmodeFilterUniformDefinitions = Record<
	string,
	readonly [paramName: string, defaultValue: TextmodeUniformValue]
>;

/**
 * A precompiled textmode shader, inline fragment source, or shader URL accepted by custom registration.
 *
 * @category Custom filters
 */
export type TextmodeFilterShader = TextmodeShader | string;

/**
 * Any built-in or custom filter name.
 *
 * Built-in names retain completion while arbitrary custom names remain valid.
 * Use {@link BuiltInFilterName} when the name must be one of the shipped filters.
 *
 * @category Custom filters
 */
export type FilterName = BuiltInFilterName | (string & {});
