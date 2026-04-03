import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AIConfigError } from '@/lib/ai/errors';
import { CHAT_STREAM_INTERRUPTED_MARKER } from '@/lib/ai/stream-response';

const createChatProviderMock = vi.fn();
const streamChatMock = vi.fn();

vi.mock('@/lib/ai/factory', () => ({
  createChatProvider: createChatProviderMock,
}));

describe('POST /api/chat', () => {
  beforeEach(() => {
    vi.resetModules();
    createChatProviderMock.mockReset();
    streamChatMock.mockReset();

    createChatProviderMock.mockReturnValue({
      streamChat: streamChatMock,
    });
  });

  it('delegates validated chat payload to the provider with a server-owned system prompt', async () => {
    streamChatMock.mockResolvedValue({
      textStream: new ReadableStream<string>({
        start(controller) {
          controller.enqueue('Resposta em streaming');
          controller.close();
        },
      }),
    });

    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q2: 'Não', q1: 'Sim' },
        messages: [{ role: 'user', content: 'Quero conversar.' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(await response.text()).toBe('Resposta em streaming');
    expect(createChatProviderMock).toHaveBeenCalledTimes(1);
    expect(streamChatMock).toHaveBeenCalledWith({
      systemPrompt: expect.stringContaining('Contexto oculto do intake'),
      messages: [{ role: 'user', content: 'Quero conversar.' }],
      abortSignal: request.signal,
    });
    expect(streamChatMock.mock.calls[0][0].systemPrompt).toContain(
      'Pergunta: Hoje, como você descreveria o relacionamento ou a situação que está vivendo com essa pessoa?',
    );
    expect(streamChatMock.mock.calls[0][0].systemPrompt).toContain(
      'Na primeira resposta da assistente, parta do contexto de relacionamento indicado no intake',
    );
    expect(streamChatMock.mock.calls[0][0].systemPrompt).toContain(
      'Cenários sensíveis e fallback:',
    );
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(response.headers.get('Content-Type')).toBe('text/plain; charset=utf-8');
  });

  it('rejects public conversations that do not follow the allowed message contract', async () => {
    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        messages: [
          { role: 'assistant', content: 'Oi' },
          { role: 'user', content: 'Tenho medo.' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error:
        'A conversa pública precisa começar com uma mensagem da usuária.',
    });
    expect(streamChatMock).not.toHaveBeenCalled();
  });

  it('returns 400 for invalid json bodies', async () => {
    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: 'JSON inválido.' });
  });

  it('returns 503 when the provider cannot be configured', async () => {
    createChatProviderMock.mockImplementation(() => {
      throw new AIConfigError('Missing AI environment variables.');
    });

    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        messages: [{ role: 'user', content: 'Oi' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      error: 'Configuração de IA indisponível.',
    });
  });

  it('returns 500 when the provider fails before streaming can start', async () => {
    streamChatMock.mockRejectedValue(new Error('provider failed'));

    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        messages: [{ role: 'user', content: 'Oi' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      error: 'Não foi possível iniciar a conversa.',
    });
  });

  it('returns a sanitized fallback message when the provider stream fails before yielding text', async () => {
    streamChatMock.mockResolvedValue({
      textStream: new ReadableStream<string>({
        pull() {
          throw new Error('sdk stream failure');
        },
      }),
    });

    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        messages: [{ role: 'user', content: 'Oi' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toBe(
      'Houve uma interrupção na resposta. Se quiser, tente novamente.',
    );
  });

  it('marks the response as interrupted when the stream fails after partial text', async () => {
    let didSendFirstChunk = false;

    streamChatMock.mockResolvedValue({
      textStream: new ReadableStream<string>({
        pull(controller) {
          if (!didSendFirstChunk) {
            didSendFirstChunk = true;
            controller.enqueue('Trecho inicial.');
            return;
          }

          throw new Error('sdk stream failure');
        },
      }),
    });

    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        messages: [{ role: 'user', content: 'Oi' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toBe(
      `Trecho inicial.${CHAT_STREAM_INTERRUPTED_MARKER}`,
    );
  });

  it('returns 499 when the request is already aborted', async () => {
    const controller = new AbortController();
    controller.abort();

    const { POST } = await import('@/app/api/chat/route');
    const request = new Request('http://localhost/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_data: { q1: 'Sim' },
        messages: [{ role: 'user', content: 'Oi' }],
      }),
      signal: controller.signal,
    });

    const response = await POST(request);

    expect(response.status).toBe(499);
    await expect(response.json()).resolves.toEqual({
      error: 'A conversa foi interrompida.',
    });
    expect(streamChatMock).not.toHaveBeenCalled();
  });
});