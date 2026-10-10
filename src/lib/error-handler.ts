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

  static normalizeError(error: unknown, context?: string): AppError {
    if (error instanceof Error) {
      const source = error as AppError;
      // Never mutate the input: callers may reuse the same error object.
      if (source.context !== undefined && source.timestamp !== undefined)
        return source;
      const copy = new Error(source.message) as AppError;
      copy.name = source.name;
      copy.stack = source.stack;
      copy.status = source.status;
      copy.context = source.context ?? context;
      copy.timestamp = source.timestamp ?? new Date();
      return copy;
    }

    const err = new Error(String(error)) as AppError;
    err.name = 'UnknownError';
    err.context = context;
    err.timestamp = new Date();
    return err;
  }

  static async safeExecute<T>(
    operation: () => T | Promise<T>,
    config: { context?: string; shouldThrow?: boolean } = {}
  ): Promise<{ success: boolean; data?: T; error?: AppError }> {
    try {
      const data = await operation();
      return { success: true, data };
    } catch (error) {
      const appError = this.normalizeError(error, config.context);
      this.logError(appError, config.context);
      if (config.shouldThrow) throw appError;
      return { success: false, error: appError };
    }
  }
}
