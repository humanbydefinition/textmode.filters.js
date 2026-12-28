import { defineTextmodeLibrary } from '@textmode/build';

export default defineTextmodeLibrary({
	globalName: 'textmodeFilters',
	glsl: { shaderRoots: ['src/builtins', 'src/shaders'] },
});
