import { beforeEach, describe, expect, it, vi } from 'vitest';

const createSessionMock = vi.fn();

vi.mock('next/headers', () => ({
  cookies: vi.fn().mockResolvedValue({
    get: vi.fn(),
    set: vi.fn(),
  }),
}));

vi.mock('@/lib/db/sessions', () => ({
  createSession: (...args: unknown[]) => createSessionMock(...args),
}));

describe('POST /api/sessions', () => {
  beforeEach(() => {
    vi.resetModules();
    createSessionMock.mockReset();
  });

  it('persists a valid session and returns the id with 201', async () => {
    createSessionMock.mockResolvedValue('generated-uuid');

    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim', q2: 'Não' },
        chat_history: [
          { role: 'user', content: 'Olá' },
          { role: 'assistant', content: 'Oi! Como posso ajudar?' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toEqual({ id: 'generated-uuid' });
    expect(createSessionMock).toHaveBeenCalledWith({
      form_data: { q1: 'Sim', q2: 'Não' },
      chat_history: [
        { role: 'user', content: 'Olá' },
        { role: 'assistant', content: 'Oi! Como posso ajudar?' },
      ],
    });
  });

  it('rejects payload with system messages in chat_history', async () => {
    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        chat_history: [
          { role: 'system', content: 'hidden prompt' },
          { role: 'user', content: 'Olá' },
          { role: 'assistant', content: 'Oi!' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: 'O histórico salvo não pode conter mensagens de sistema.',
    });
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it('rejects payload without real exchange between user and assistant', async () => {
    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        chat_history: [{ role: 'user', content: 'Olá' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.error).toContain('troca real');
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it('rejects empty chat_history', async () => {
    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        chat_history: [],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it('rejects empty form_data', async () => {
    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: {},
        chat_history: [
          { role: 'user', content: 'Olá' },
          { role: 'assistant', content: 'Oi!' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it('rejects consecutive messages from the same role', async () => {
    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        chat_history: [
          { role: 'user', content: 'Oi' },
          { role: 'user', content: 'Tudo bem?' },
          { role: 'assistant', content: 'Olá!' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it('returns 400 for invalid JSON body', async () => {
    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{broken',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: 'JSON inválido.',
    });
  });

  it('returns 500 when the data layer fails', async () => {
    createSessionMock.mockRejectedValue(
      new Error('Não foi possível salvar a sessão.'),
    );

    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        chat_history: [
          { role: 'user', content: 'Olá' },
          { role: 'assistant', content: 'Oi!' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      error: 'Não foi possível salvar a sessão.',
    });
  });

  it('passes only the validated payload to createSession', async () => {
    createSessionMock.mockResolvedValue('uuid-123');

    const { POST } = await import('@/app/api/sessions/route');
    const request = new Request('http://localhost/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        chat_history: [
          { role: 'user', content: 'Olá' },
          { role: 'assistant', content: 'Oi!' },
        ],
        extra_field: 'should be stripped',
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(201);
    const calledPayload = createSessionMock.mock.calls[0]?.[0];
    expect(calledPayload).not.toHaveProperty('extra_field');
    expect(calledPayload).toHaveProperty('form_data');
    expect(calledPayload).toHaveProperty('chat_history');
  });
});
