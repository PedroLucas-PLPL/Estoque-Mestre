// Preload this file with `node --require ./scripts/trace-postcss-parse.cjs` to
// intercept calls to postcss.parse and log a stack trace when `from` is missing.
try {
  const postcss = require('postcss');
  const orig = postcss.parse;
  postcss.parse = function(css, opts) {
    try {
      // Always record the caller site so we can locate who invokes postcss.parse.
      const e = new Error();
      const stackLines = (e.stack || '').split('\n').slice(2).map(s=>s.trim());
      const caller = stackLines[0] || 'unknown';
      const callerShort = caller.replace(process.cwd(), '');
      // If opts.from is missing, provide a default so PostCSS warns less.
      opts = opts || {};
      const hadFrom = Boolean(opts && opts.from);
      if (!hadFrom) opts.from = opts.from || `patched:postcss.parse`;
      // Log a short single-line record for debugging (keeps output manageable)
      console.error(`[postcss.parse] caller=${callerShort} hadFrom=${hadFrom}`);
    } catch (err) {
      // ignore logging errors
    }
    return orig.call(this, css, opts);
  };
  // Also try to patch commonjs require cache entries that exported parse directly
  try {
    const mod = require.cache && require.cache[require.resolve('postcss')];
    if (mod && mod.exports) mod.exports.parse = postcss.parse;
  } catch (e) {}
} catch (e) {
  // If postcss isn't resolvable at preload time, silently continue.
}
