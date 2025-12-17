// Temporary workaround: ensure PostCSS.parse always receives a `from` option
// This patch is loaded by vite.config.ts at startup to avoid editing node_modules.
try {
  const mod = require('postcss');
  const postcss = mod && (mod.default || mod);
  if (postcss && typeof postcss.parse === 'function') {
    const original = postcss.parse;
    postcss.parse = function (css, opts) {
      opts = opts || {};
      if (!opts.from) opts.from = 'patched:virtual.css';
      return original.call(this, css, opts);
    };
  }
} catch (e) {
  // ignore; patch is best-effort
}
