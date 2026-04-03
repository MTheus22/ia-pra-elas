import { describe, expect, it } from 'vitest';

import {
  AIConfigError,
  AIProviderError,
  isAIConfigError,
  isAIProviderError,
  isAbortError,
} from '@/lib/ai/errors';

describe('AIConfigError', () => {
  it('has a default message when none is provided', () => {
    const error = new AIConfigError();
    expect(error.message).toBe('AI configuration is unavailable.');
    expect(error.name).toBe('AIConfigError');
  });

  it('accepts a custom message', () => {
    const error = new AIConfigError('Missing API key.');
    expect(error.message).toBe('Missing API key.');
  });
});

describe('AIProviderError', () => {
  it('has a default message when none is provided', () => {
    const error = new AIProviderError();
    expect(error.message).toBe('AI provider failed to generate a response.');
    expect(error.name).toBe('AIProviderError');
  });
});

describe('isAIConfigError', () => {
  it('returns true for AIConfigError instances', () => {
    expect(isAIConfigError(new AIConfigError())).toBe(true);
  });

  it('returns true for errors with the AIConfigError name', () => {
    const error = new Error('env missing');
    error.name = 'AIConfigError';
    expect(isAIConfigError(error)).toBe(true);
  });

  it('returns false for other error types', () => {
    expect(isAIConfigError(new Error('random'))).toBe(false);
    expect(isAIConfigError(new AIProviderError())).toBe(false);
    expect(isAIConfigError(null)).toBe(false);
    expect(isAIConfigError(undefined)).toBe(false);
  });
});

describe('isAIProviderError', () => {
  it('returns true for AIProviderError instances', () => {
    expect(isAIProviderError(new AIProviderError())).toBe(true);
  });

  it('returns true for errors with the AIProviderError name', () => {
    const error = new Error('provider broke');
    error.name = 'AIProviderError';
    expect(isAIProviderError(error)).toBe(true);
  });

  it('returns false for other error types', () => {
    expect(isAIProviderError(new Error('random'))).toBe(false);
    expect(isAIProviderError(new AIConfigError())).toBe(false);
  });
});

describe('isAbortError', () => {
  it('returns true for DOMException with AbortError name', () => {
    const error = new DOMException('aborted', 'AbortError');
    expect(isAbortError(error)).toBe(true);
  });

  it('returns true for Error with AbortError name', () => {
    const error = new Error('aborted');
    error.name = 'AbortError';
    expect(isAbortError(error)).toBe(true);
  });

  it('returns false for non-abort errors', () => {
    expect(isAbortError(new Error('timeout'))).toBe(false);
    expect(isAbortError(new DOMException('nope', 'TimeoutError'))).toBe(false);
    expect(isAbortError(null)).toBe(false);
  });
});
