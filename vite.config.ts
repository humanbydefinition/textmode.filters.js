import { defineTextmodeLibrary } from '@textmode/build';

const globalName = 'TextmodeFilters';

export default defineTextmodeLibrary({
	globalName,
	glsl: { shaderRoots: ['src/builtins', 'src/shaders'] },
	plugins: [
		{
			name: 'textmode-filters-umd-globals',
			outputOptions(output) {
				if (output.format !== 'umd') return;

				// Match the UMD wrapper's browser branch before installing legacy aliases.
				return {
					...output,
					footer: `
		(function () {
			if (typeof window === 'undefined' ||
				(typeof exports === 'object' && typeof module !== 'undefined') ||
				(typeof define === 'function' && define.amd)) return;

			if (!('FiltersPlugin' in window)) window.FiltersPlugin = window.${globalName}.FiltersPlugin;
			if (!("textmodeFilters" in window)) window.textmodeFilters = window.${globalName};
		})();
					`,
				};
			},
		},
	],
});
