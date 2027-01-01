import 'textmode.js';
import type {} from 'textmode.js/addon';
import type { BuiltInFilterName, BuiltInFilterParameterMap } from '../builtins/catalog';
import type { TextmodeFilterManager } from '../runtime/TextmodeFilterManager';

type FilterArguments<TName extends string> = TName extends BuiltInFilterName
	? [params?: BuiltInFilterParameterMap[TName]]
	: [params?: unknown];

declare module 'textmode.js/addon' {
	interface TextmodifierExtensions {
		/**
		 * Queue a filter for the composited scene.
		 *
		 * Call this from a draw callback to filter the composite of all layers.
		 * Built-in names accept the matching parameter from
		 * {@link BuiltInFilterParameterMap}; custom names registered with
		 * {@link TextmodeFilterManager.register} accept their registered uniforms.
		 * Parameterless effects such as `'invert'` take no argument.
		 *
		 * @param name - Built-in or custom filter name.
		 * @param args - Optional filter parameters accepted by the named filter.
		 */
		filter<TName extends string>(name: TName, ...args: FilterArguments<TName>): void;
		/**
		 * Filter manager installed by {@link FiltersPlugin}.
		 *
		 * Use it to register, check, or unregister custom filters on this sketch.
		 */
		readonly filters: TextmodeFilterManager;
		/**
		 * Register the callback that queues final-draw filters.
		 *
		 * The callback runs during the composite pass after global filters and
		 * before the final-draw queue is applied. Call `t.filter()` inside it to
		 * queue filters in the final-draw scope. Calling `finalDraw()` replaces
		 * the previous callback.
		 *
		 * @param callback - Function that queues filters for the final-draw scope.
		 */
		finalDraw(callback: () => void): void;
	}
}

declare module 'textmode.js' {
	interface TextmodeLayer {
		/**
		 * Queue a filter for this layer.
		 *
		 * Call this from the layer's draw callback to filter the layer before
		 * compositing, or from `layer.postDraw()` to filter it after textmode
		 * conversion. Built-in names accept the matching parameter from
		 * {@link BuiltInFilterParameterMap}; custom names accept their registered
		 * uniforms. Parameterless effects such as `'invert'` take no argument.
		 *
		 * @param name - Built-in or custom filter name.
		 * @param args - Optional filter parameters accepted by the named filter.
		 */
		filter<TName extends string>(name: TName, ...args: FilterArguments<TName>): void;
	}
}

export {};
