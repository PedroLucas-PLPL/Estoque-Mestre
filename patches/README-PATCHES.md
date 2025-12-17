# Tailwind CSS Patches

This directory contains scripts that patch Tailwind CSS to fix a runtime warning about missing `from` options in `postcss.parse()` calls. The patches are applied automatically during `npm install` via the `postinstall` hook.

## How it Works

The `scripts/apply-patches.cjs` script modifies two files in the `tailwindcss` package under `node_modules` to ensure all `postcss.parse()` calls include a `from` option:

1. `lib/corePlugins.js` - Adds `{ from: preflightPath }` to the preflight CSS parse call
2. `lib/lib/generateRules.js` - Adds `{ from: 'tailwindcss:generateRules' }` to value validation parse calls

The patches are applied automatically when you run `npm install` through the `postinstall` script in `package.json`.

## Creating patch-package Patches (Optional)

If you prefer using `patch-package` instead of the current approach, you can:

1. Install patch-package: `npm install --save-dev patch-package`
2. Run the patches script manually: `node scripts/apply-patches.cjs`  
3. Generate patches: `npx patch-package tailwindcss`
4. Update package.json to use patch-package:
   ```json
   {
     "scripts": {
       "postinstall": "patch-package"
     },
     "devDependencies": {
       "patch-package": "^6.5.0"
     }
   }
   ```

However, we currently use the direct patching approach via `apply-patches.cjs` as it's more reliable and avoids potential patch-package version conflicts.