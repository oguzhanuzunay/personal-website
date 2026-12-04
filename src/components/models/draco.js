import { LoadingManager } from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import decoder from 'three/addons/libs/draco/gltf/draco_decoder.wasm?url';
import wrapper from 'three/addons/libs/draco/gltf/draco_wasm_wrapper.js?url';

const decoderFiles = {
  'draco_decoder.wasm': decoder,
  'draco_wasm_wrapper.js': wrapper,
};
const manager = new LoadingManager().setURLModifier((url) => decoderFiles[url] ?? url);
const dracoLoader = new DRACOLoader(manager);

export function attachDracoDecoder(loader) {
  loader.setDRACOLoader(dracoLoader);
}
