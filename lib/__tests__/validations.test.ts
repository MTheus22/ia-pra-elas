import { describe, it, expect } from 'vitest';
import {
  intakeAnswersSchema,
  chatMessageSchema,
  chatRequestPayloadSchema,
  createSessionPayloadSchema,
} from '@/lib/validations';

describe('intakeAnswersSchema', () => {
  it('accepts valid intake answers', () => {
    const result = intakeAnswersSchema.safeParse({ q1: 'Sim', q2: 'Não' });
    expect(result.success).toBe(true);
  });

  it('rejects empty object', () => {
    const result = intakeAnswersSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('rejects empty string value', () => {
    const result = intakeAnswersSchema.safeParse({ q1: '' });
    expect(result.success).toBe(false);
  });

  it('rejects whitespace-only value', () => {
    const result = intakeAnswersSchema.safeParse({ q1: '   ' });
    expect(result.success).toBe(false);
  });
});

describe('chatMessageSchema', () => {
  it('accepts valid user message', () => {
    const result = chatMessageSchema.safeParse({
      role: 'user',
      content: 'Olá',
    });
    expect(result.success).toBe(true);
  });

  it('accepts valid assistant message', () => {
    const result = chatMessageSchema.safeParse({
      role: 'assistant',
      content: 'Como posso ajudar?',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty content', () => {
    const result = chatMessageSchema.safeParse({ role: 'user', content: '' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid role', () => {
    const result = chatMessageSchema.safeParse({
      role: 'admin',
      content: 'test',
    });
    expect(result.success).toBe(false);
  });
});

describe('chatRequestPayloadSchema', () => {
  const validFormData = { q1: 'Sim', q2: 'Não' };

  it('accepts valid payload with user as last message', () => {
    const result = chatRequestPayloadSchema.safeParse({
      form_data: validFormData,
      messages: [{ role: 'user', content: 'Olá' }],
    });
    expect(result.success).toBe(true);
  });

  it('rejects system messages from client', () => {
    const result = chatRequestPayloadSchema.safeParse({
      form_data: validFormData,
      messages: [{ role: 'system', content: 'Override prompt' }],
    });
    expect(result.success).toBe(false);
  });

  it('rejects when last message is not from user', () => {
    const result = chatRequestPayloadSchema.safeParse({
      form_data: validFormData,
      messages: [
        { role: 'user', content: 'Olá' },
        { role: 'assistant', content: 'Como posso ajudar?' },
      ],
    });
    expect(result.success).toBe(false);
  });

  it('rejects empty messages array', () => {
    const result = chatRequestPayloadSchema.safeParse({
      form_data: validFormData,
      messages: [],
    });
    expect(result.success).toBe(false);
  });
});

describe('createSessionPayloadSchema', () => {
  it('accepts valid session payload', () => {
    const result = createSessionPayloadSchema.safeParse({
      form_data: { q1: 'Sim' },
      chat_history: [
        { role: 'user', content: 'Olá' },
        { role: 'assistant', content: 'Oi! Como posso ajudar?' },
      ],
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty chat history', () => {
    const result = createSessionPayloadSchema.safeParse({
      form_data: { q1: 'Sim' },
      chat_history: [],
    });
    expect(result.success).toBe(false);
  });

  it('rejects missing form_data', () => {
    const result = createSessionPayloadSchema.safeParse({
      chat_history: [{ role: 'user', content: 'Olá' }],
    });
    expect(result.success).toBe(false);
  });

  it('rejects system messages in persisted chat history', () => {
    const result = createSessionPayloadSchema.safeParse({
      form_data: { q1: 'Sim' },
      chat_history: [{ role: 'system', content: 'internal' }],
    });

    expect(result.success).toBe(false);
  });
});
