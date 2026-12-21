import path from 'path';

import { defineTextmodeProject, textmodeGlsl } from '@textmode/build';

export default defineTextmodeProject({
	plugins: [
		textmodeGlsl({
			shaderRoots: ['src/builtins', 'src/shaders'],
		}),
	],
	projects: [
		{
			extends: true,
			test: {
				name: 'unit',
				include: ['tests/unit/**/*.test.ts'],
			},
		},
		{
			extends: true,
			test: {
				name: 'integration',
				include: ['tests/{integration,contracts,tooling}/**/*.test.ts'],
			},
		},
	],
	alias: {
		'textmode.filters.js': path.resolve(import.meta.dirname, 'src/index.ts'),
	},
});
