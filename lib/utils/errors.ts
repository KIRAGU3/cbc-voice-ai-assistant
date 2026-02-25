/**
 * Error Handling Utilities
 * Standardized error handling across the app
 */

export class AppError extends Error {
  constructor(
    public message: string,
    public status: number = 500,
    public code: string = "INTERNAL_ERROR"
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class AuthError extends AppError {
  constructor(message: string = "Authentication failed") {
    super(message, 401, "AUTH_ERROR");
  }
}

export class ValidationError extends AppError {
  constructor(message: string = "Validation failed") {
    super(message, 400, "VALIDATION_ERROR");
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(message, 404, "NOT_FOUND");
  }
}

/**
 * Handle async errors in route handlers
 */
export function handleError(error: unknown): {
  message: string;
  status: number;
  code: string;
} {
  if (error instanceof AppError) {
    return {
      message: error.message,
      status: error.status,
      code: error.code,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      status: 500,
      code: "INTERNAL_ERROR",
    };
  }

  return {
    message: "An unexpected error occurred",
    status: 500,
    code: "UNKNOWN_ERROR",
  };
}

/**
 * Log error for debugging
 */
export function logError(error: unknown, context: string = ""): void {
  const timestamp = new Date().toISOString();
  const contextStr = context ? ` [${context}]` : "";

  if (error instanceof Error) {
    console.error(
      `${timestamp} ERROR${contextStr}: ${error.name}: ${error.message}`
    );
  } else {
    console.error(`${timestamp} ERROR${contextStr}:`, error);
  }
}
