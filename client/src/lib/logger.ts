const isDevelopment = process.env['NODE_ENV'] === 'development';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogOptions {
  level?: LogLevel;
  context?: Record<string, unknown>;
}

export const logger = {
  debug(message: string, options?: LogOptions) {
    if (isDevelopment) {
      console.debug(`[DEBUG] ${message}`, options?.context || '');
    }
  },

  info(message: string, options?: LogOptions) {
    if (isDevelopment) {
      console.info(`[INFO] ${message}`, options?.context || '');
    }
  },

  warn(message: string, options?: LogOptions) {
    console.warn(`[WARN] ${message}`, options?.context || '');
  },

  error(message: string, error?: Error, options?: LogOptions) {
    console.error(`[ERROR] ${message}`, error, options?.context || '');
  }
};