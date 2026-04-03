import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { ChatContainer } from '@/components/chat/chat-container';
import { CHAT_STREAM_INTERRUPTED_MARKER } from '@/lib/ai/stream-response';
import { server } from '@/test/msw/server';

function streamResponse(text: string) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
  return new HttpResponse(stream, {
    headers: { 'Content-Type': 'text/plain' },
  });
}

const formData = { q1: 'Sim', q2: 'Não' };

describe('ChatContainer', () => {
  afterEach(cleanup);

  it('auto-sends greeting and shows assistant response', async () => {
    server.use(
      http.post('/api/chat', () => streamResponse('Olá, como posso ajudar?')),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(
        screen.getByText('Olá, como posso ajudar?'),
      ).toBeInTheDocument();
    });
  });

  it('hides the auto-greeting from visible messages', async () => {
    server.use(
      http.post('/api/chat', () => streamResponse('Oi!')),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(screen.getByText('Oi!')).toBeInTheDocument();
    });

    // The initial greeting should not be visible
    expect(
      screen.queryByText(
        'Quero falar sobre o que estou vivendo no meu relacionamento.',
      ),
    ).not.toBeInTheDocument();
  });

  it('shows error with dismiss button on fetch failure', async () => {
    server.use(
      http.post('/api/chat', () =>
        HttpResponse.json({ error: 'err' }, { status: 500 }),
      ),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    expect(
      screen.getByText(/não foi possível enviar/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /fechar/i }));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('has a region landmark for screen readers', async () => {
    server.use(
      http.post('/api/chat', () => streamResponse('Oi!')),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    expect(screen.getByRole('region', { name: /conversa/i })).toBeInTheDocument();
  });

  it('shows loading skeleton while streaming before content', async () => {
    // Use a never-resolving stream to catch skeleton in flight
    server.use(
      http.post('/api/chat', () => {
        const stream = new ReadableStream({
          start() {
            // intentionally never close — simulates slow stream
          },
        });
        return new HttpResponse(stream, {
          headers: { 'Content-Type': 'text/plain' },
        });
      }),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(
        screen.getByRole('status', { name: /escrevendo/i }),
      ).toBeInTheDocument();
    });
  });

  it('disables the input while a request is streaming', async () => {
    server.use(
      http.post('/api/chat', () => {
        const stream = new ReadableStream({
          start() {
            // keep pending
          },
        });

        return new HttpResponse(stream, {
          headers: { 'Content-Type': 'text/plain' },
        });
      }),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /enviar mensagem/i })).toBeDisabled();
      expect(screen.getByLabelText('Mensagem')).toBeDisabled();
    });
  });

  it('shows a calm error banner when the stream completes with no text', async () => {
    server.use(
      http.post('/api/chat', () =>
        new HttpResponse(new ReadableStream({
          start(controller) {
            controller.close();
          },
        }), {
          headers: { 'Content-Type': 'text/plain' },
        }),
      ),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });

  it('shows a discreet interrupted state when partial assistant text is cut off', async () => {
    server.use(
      http.post(
        '/api/chat',
        () => streamResponse(`Trecho inicial.${CHAT_STREAM_INTERRUPTED_MARKER}`),
      ),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(screen.getByText('Trecho inicial.')).toBeInTheDocument();
    });

    expect(screen.getByRole('status', { name: /resposta interrompida/i })).toBeInTheDocument();
    expect(screen.queryByText(CHAT_STREAM_INTERRUPTED_MARKER)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /tentar novamente/i })).toBeInTheDocument();
  });

  it('retries the last user turn after a partial interrupted assistant response', async () => {
    let callCount = 0;

    server.use(
      http.post('/api/chat', () => {
        callCount += 1;

        return streamResponse(
          callCount === 1
            ? `Trecho inicial.${CHAT_STREAM_INTERRUPTED_MARKER}`
            : 'Resposta retomada com segurança.',
        );
      }),
    );

    render(<ChatContainer formData={formData} onSessionEnd={() => {}} />);

    await waitFor(() => {
      expect(screen.getByText('Trecho inicial.')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /tentar novamente/i }));

    await waitFor(() => {
      expect(screen.getByText('Resposta retomada com segurança.')).toBeInTheDocument();
    });

    expect(screen.queryByText('Trecho inicial.')).not.toBeInTheDocument();
    expect(screen.queryByRole('status', { name: /resposta interrompida/i })).not.toBeInTheDocument();
    expect(callCount).toBe(2);
  });

  it('calls onSessionEnd when encerrar is clicked', async () => {
    server.use(
      http.post('/api/chat', () => streamResponse('Oi!')),
    );

    const handleEnd = vi.fn();
    render(<ChatContainer formData={formData} onSessionEnd={handleEnd} />);

    await waitFor(() => {
      expect(screen.getByText('Oi!')).toBeInTheDocument();
    });

    fireEvent.click(
      screen.getByRole('button', { name: /encerrar conversa/i }),
    );

    expect(handleEnd).toHaveBeenCalledTimes(1);
    expect(handleEnd).toHaveBeenCalledWith([]);
  });

  it('persists only real conversation messages after user interaction', async () => {
    let callCount = 0;

    server.use(
      http.post('/api/chat', async () => {
        callCount += 1;
        return streamResponse(
          callCount === 1 ? 'Oi! Como posso ajudar?' : 'Entendo. Quer me contar mais?',
        );
      }),
    );

    const handleEnd = vi.fn();
    render(<ChatContainer formData={formData} onSessionEnd={handleEnd} />);

    await waitFor(() => {
      expect(screen.getByText('Oi! Como posso ajudar?')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText('Mensagem'), {
      target: { value: 'Quero falar sobre isso.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /enviar mensagem/i }));

    await waitFor(() => {
      expect(screen.getByText('Entendo. Quer me contar mais?')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /encerrar conversa/i }));

    expect(handleEnd).toHaveBeenCalledWith([
      { role: 'assistant', content: 'Oi! Como posso ajudar?' },
      { role: 'user', content: 'Quero falar sobre isso.' },
      { role: 'assistant', content: 'Entendo. Quer me contar mais?' },
    ]);
  });
});
