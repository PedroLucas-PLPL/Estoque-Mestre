// Script to detect which PostCSS plugin calls postcss.parse without a `from` option
const load = require('postcss-load-config');
const postcss = require('postcss');

async function run() {
  try {
    const { plugins } = await load();
    console.log('Loaded plugins:', plugins.map(p => p.postcssPlugin || p.name || '<anon>'));

    // monkeypatch parse to detect calls without opts.from
    const originalParse = postcss.parse;
    let triggered = false;
    postcss.parse = function (css, opts) {
      opts = opts || {};
      if (!opts.from) {
        triggered = true;
        const err = new Error('postcss.parse called without `from`');
        console.error('\nDetected parse without `from`. Stack:');
        console.error(err.stack);
      }
      return originalParse.call(this, css, opts);
    };

    // For each plugin, run a small PostCSS processor with only that plugin
    for (let i = 0; i < plugins.length; i++) {
      const plugin = plugins[i];
      const name = plugin.postcssPlugin || plugin.name || ('plugin#'+i);
      console.log('\nTesting plugin', i+1, name);
      triggered = false;
      try {
        const processor = postcss([plugin]);
        // process a simple CSS string without a `from` option to see if plugin internally calls parse
        await processor.process('a{color: red}', { from: undefined }).then(() => {});
      } catch (err) {
        // show error
        console.error('Error while processing with plugin', name, err && err.stack ? err.stack : err);
      }
      if (triggered) {
        console.log('=> Plugin', name, 'triggered parse-without-from warning.');
      } else {
        console.log('=> Plugin', name, 'did NOT trigger parse-without-from.');
      }
    }

    // restore parse
    postcss.parse = originalParse;
    console.log('\nDone.');
  } catch (err) {
    console.error('Failed to load PostCSS config or run tests:', err && err.stack ? err.stack : err);
    process.exit(1);
  }
}

run();
