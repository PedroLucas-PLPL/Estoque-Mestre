import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// Load temporary patch to fix Tailwind calling postcss.parse without `from`. - REMOVE THIS SECTION
try {
} catch (e) {
  // best-effort
}

// Vite plugin to safely patch PostCSS.parse to provide a default `from` when missing.
// This prevents the runtime warning "A PostCSS plugin did not pass the `from` option to `postcss.parse`."

// Plugin to suppress the specific PostCSS warning without hiding other warnings.
// We apply a single, documented patch from `patches/fix-tailwind-postcss-parse.cjs`
// to ensure PostCSS.parse receives a `from` option when Tailwind invokes it during
// static analysis. This is a temporary, minimal workaround while an upstream fix
// is sought. The patch is loaded at the top of this file before any imports.

export default defineConfig({
  plugins: [
    react({
      // Enable strict mode in dev
      jsxRuntime: "automatic",
    }),
    runtimeErrorOverlay(),
    ...(process.env['NODE_ENV'] !== "production" &&
    process.env['REPL_ID'] !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    sourcemap: true,
    target: 'esnext',
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    cssMinify: true,
    cssCodeSplit: true,
    modulePreload: {
      polyfill: true
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': [
            'react',
            'react-dom',
            '@tanstack/react-query',
            'framer-motion',
          ],
          'ui-core': [
            'cmdk',
            'tailwind-merge',
            'class-variance-authority',
          ],
          'ui-radix': [
            '@radix-ui/react-accordion',
            '@radix-ui/react-alert-dialog',
            '@radix-ui/react-avatar',
            '@radix-ui/react-checkbox',
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-label',
            '@radix-ui/react-popover',
            '@radix-ui/react-select',
            '@radix-ui/react-separator',
            '@radix-ui/react-slot',
            '@radix-ui/react-toast',
          ],
          'charts': ['recharts'],
          'forms': ['react-hook-form', 'zod'],
          'utils': ['date-fns', 'lucide-react'],
        },
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name ?? '';
          if (info.endsWith('.css')) {
            return 'assets/css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
      input: {
        main: path.resolve(import.meta.dirname, 'client/index.html'),
      },
    },
    assetsInlineLimit: 4096,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
    headers: {
      // Security headers
      'X-Frame-Options': 'SAMEORIGIN',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'interest-cohort=()',
      // If using HTTPS, enable HSTS
      ...(process.env['HTTPS'] ? {
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      } : {}),
    },
  },
  optimizeDeps: {
    // Force included dependencies for better optimization
    include: [
      'react',
      'react-dom',
      '@tanstack/react-query',
      'framer-motion',
      'cmdk',
      'tailwind-merge',
      'class-variance-authority',
    ],
  },
  // Enable preview features (faster compilation)
  experimental: {
    renderBuiltUrl: (filename: string) => ({ relative: true }),
  },
});
