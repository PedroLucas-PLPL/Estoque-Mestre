import type { Config } from 'drizzle-kit';
import { defineConfig } from "drizzle-kit";

// Validate essential environment variables
const requiredEnvVars = ['DATABASE_URL'] as const;
const missingEnvVars = requiredEnvVars.filter(name => !process.env[name]);

if (missingEnvVars.length > 0) {
  throw new Error(
    `Missing required environment variables:\n` +
    missingEnvVars.map(name => `  - ${name}`).join('\n') +
    '\nPlease ensure all required variables are set before running migrations.'
  );
}

// After the check above, we know DATABASE_URL is defined
const databaseUrl = process.env.DATABASE_URL!;

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
  // Strict mode ensures we catch more errors during development
  strict: true,
  // Verbose logging during migrations
  verbose: true,
} satisfies Config);
