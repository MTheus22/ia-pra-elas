export class AIConfigError extends Error {
  constructor(message = 'AI configuration is unavailable.') {
    super(message);
    this.name = 'AIConfigError';
  }
}

export class AIProviderError extends Error {
  constructor(message = 'AI provider failed to generate a response.') {
    super(message);
    this.name = 'AIProviderError';
  }
}

export function isAIConfigError(error: unknown): boolean {
  return (
    error instanceof AIConfigError
  ) || (
    error instanceof Error
    && error.name === 'AIConfigError'
  );
}

export function isAIProviderError(error: unknown): boolean {
  return (
    error instanceof AIProviderError
  ) || (
    error instanceof Error
    && error.name === 'AIProviderError'
  );
}

export function isAbortError(error: unknown): boolean {
  return (
    error instanceof DOMException
    && error.name === 'AbortError'
  ) || (
    error instanceof Error
    && error.name === 'AbortError'
  );
}