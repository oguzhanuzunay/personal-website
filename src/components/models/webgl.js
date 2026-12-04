let supportsWebGL2;

export function hasWebGL2() {
  if (supportsWebGL2 === undefined) {
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      supportsWebGL2 = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      supportsWebGL2 = false;
    }
  }

  return supportsWebGL2;
}
