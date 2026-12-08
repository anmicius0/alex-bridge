export interface AppError extends Error {
  status?: number;
  context?: string;
  timestamp?: Date;
}

export class ErrorHandler {
  static logError(error: unknown, context?: string): void {
    const appError = this.normalizeError(error, context);

    const timestamp =
      appError.timestamp?.toISOString() ?? new Date().toISOString();
    const level = appError.status && appError.status >= 500 ? 'error' : 'warn';

    const structuredLog = {
      message: appError.message,
      stack: appError.stack,
      context: appError.context,
      timestamp,
      status: appError.status,
    };

    switch (level) {
      case 'error':
        console.error(JSON.stringify(structuredLog));
        break;
      case 'warn':
        console.warn(JSON.stringify(structuredLog));
        break;
      default:
        console.error(JSON.stringify(structuredLog));
    }
  }

  /**
   * Copies error fields onto a fresh object: never mutates the caller's
   * error, so logging context can't leak into rethrown errors elsewhere.
   */
  static normalizeError(error: unknown, context?: string): AppError {
    if (error instanceof Error) {
      const source = error as AppError;
      const err = new Error(source.message) as AppError;
      err.name = source.name;
      err.stack = source.stack;
      if (source.status !== undefined) err.status = source.status;
      if ('cause' in source && source.cause !== undefined) {
        (err as AppError & { cause: unknown }).cause = source.cause;
      }
      err.context = source.context ?? context;
      err.timestamp = source.timestamp ?? new Date();
      return err;
    }

    const err = new Error(String(error)) as AppError;
    err.name = 'UnknownError';
    err.context = context;
    err.timestamp = new Date();
    return err;
  }
}
