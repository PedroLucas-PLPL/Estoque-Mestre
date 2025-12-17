// Script to load PostCSS config and list resolved plugins (CommonJS)
const load = require('postcss-load-config');

load()
  .then(({ plugins, options }) => {
    console.log('Resolved PostCSS plugins:');
    plugins.forEach((p, i) => {
      try {
        console.log(i + 1 + ')', p.postcssPlugin || p.name || p.toString());
      } catch (e) {
        console.log(i + 1 + ') <unknown plugin>');
      }
    });
    console.log('PostCSS options:', options || {});
  })
  .catch((err) => {
    console.error('Failed to load PostCSS config:', err && err.stack ? err.stack : err);
    process.exit(1);
  });
