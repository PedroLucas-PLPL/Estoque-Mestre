const fs = require('fs');
const path = require('path');

function patchCorePlugins() {
  const target = path.join(__dirname, '..', 'node_modules', 'tailwindcss', 'lib', 'corePlugins.js');
  if (!fs.existsSync(target)) {
    console.log('tailwind corePlugins.js not found, skipping patch');
    return;
  }
  let src = fs.readFileSync(target, 'utf8');
  const needle = '_postcss.default.parse(_fs.default.readFileSync(_path.join(__dirname, "./css/preflight.css"), "utf8"))';
  if (src.includes("{ from: preflightPath }") || src.includes("opts.from")) {
    console.log('Patch appears already applied');
    return;
  }
  if (src.includes(needle)) {
    src = src.replace(needle, '(() => { const preflightPath = _path.join(__dirname, "./css/preflight.css"); return _postcss.default.parse(_fs.default.readFileSync(preflightPath, "utf8"), { from: preflightPath }); })()');
    fs.writeFileSync(target, src, 'utf8');
    console.log('Applied patch to tailwind corePlugins.js');
  } else {
    // Try looser replacement: find the readFileSync parse call and ensure opts
    const regex = /_postcss\.default\.parse\(_fs\.default\.readFileSync\([^\)]+\)\s*\)/g;
    if (regex.test(src)) {
      src = src.replace(regex, (m) => {
        const preflightPathAssign = "(() => { const preflightPath = _path.join(__dirname, \"./css/preflight.css\"); return ";
        const replaced = m.replace(/\)$/, ", { from: preflightPath }); })()");
        return preflightPathAssign + replaced;
      });
      fs.writeFileSync(target, src, 'utf8');
      console.log('Applied generic patch to tailwind corePlugins.js');
    } else {
      console.log('Could not find expected pattern to patch in corePlugins.js');
    }
  }
}

try {
  patchCorePlugins();
  patchGenerateRules();
} catch (e) {
  console.error('Failed to apply patches', e && e.stack ? e.stack : e);
  process.exit(1);
}

function patchGenerateRules() {
  const target = path.join(__dirname, '..', 'node_modules', 'tailwindcss', 'lib', 'lib', 'generateRules.js');
  if (!fs.existsSync(target)) {
    console.log('tailwind generateRules.js not found, skipping patch');
    return;
  }
  let src = fs.readFileSync(target, 'utf8');
  const needle = '_postcss.default.parse(`a{${property}:${value}}`)';
  if (src.includes("{ from: 'tailwindcss:generateRules' }") || src.includes("tailwindcss:generateRules")) {
    console.log('generateRules patch appears already applied');
    return;
  }
  if (src.includes(needle)) {
    src = src.replace(needle, '_postcss.default.parse(`a{${property}:${value}}`, { from: \'tailwindcss:generateRules\' })');
    fs.writeFileSync(target, src, 'utf8');
    console.log('Applied patch to tailwind generateRules.js');
  } else {
    // Generic replacement: replace `_postcss.default.parse(`a{${property}:${value}}`)` occurrences
    const regex = /_postcss\.default\.parse\(`a\{\$\{property\}:\$\{value\}\}`\)/g;
    if (regex.test(src)) {
      src = src.replace(regex, "_postcss.default.parse(`a{${property}:${value}}`, { from: 'tailwindcss:generateRules' })");
      fs.writeFileSync(target, src, 'utf8');
      console.log('Applied generic patch to tailwind generateRules.js');
    } else {
      console.log('Could not find expected pattern to patch in generateRules.js');
    }
  }
}
