import type { TextmodeLayer, TextmodePlugin, TextmodePluginContext } from 'textmode.js';
import { TextmodeFilterManager } from '../runtime/TextmodeFilterManager';
import packageMetadata from '../../package.json' with { type: 'json' };

/**
 * Install the GPU filter system on one textmode.js sketch.
 *
 * Installing the plugin registers all 18 built-in filters and adds
 * `t.filter()`, `t.filters`, `t.finalDraw()`, and `layer.filter()` to that
 * sketch. The plugin owns the manager and cleans it up when uninstalled.
 *
 * @category Core workflow
 */
export const FiltersPlugin: TextmodePlugin = {
	name: packageMetadata.name,

	install(textmodifier, context) {
		const manager = new TextmodeFilterManager(textmodifier);
		try {
			installAdapters(context, manager);
		} catch (error) {
			manager.dispose();
			throw error;
		}
		return () => manager.dispose();
	},
};

function installAdapters(context: TextmodePluginContext, manager: TextmodeFilterManager): void {
	context.on('preSetup', () => manager.initializeBuiltins());
	context.defineExtension('textmodifier', 'filter', {
		value: (_name: string, _params?: unknown) => manager.queueComposite(_name, _params),
	});
	context.defineExtension('textmodifier', 'filters', { get: () => manager });
	context.defineExtension('textmodifier', 'finalDraw', {
		value: (callback: () => void) => {
			manager.setFinalDrawCallback(callback);
		},
	});

	const queueLayer = manager.queueLayer.bind(manager);
	context.defineExtension('layer', 'filter', {
		value(this: TextmodeLayer, name: string, params?: unknown) {
			queueLayer(this, name, params);
		},
	});

	context.on('layerDisposed', (layer) => manager.disposeLayer(layer));
	context.on('layerOutput', ({ layer, phase, output }) => manager.transformLayer(layer, phase, output));
	context.on('compositeOutput', (output) => manager.transformComposite(output));
	context.on('preDraw', () => manager.beginFrame());
	context.on('postDraw', () => manager.endFrame());
}
