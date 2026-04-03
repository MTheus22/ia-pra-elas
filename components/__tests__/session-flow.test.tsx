import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { SessionFlow } from '@/components/session-flow';
import { intakeQuestions } from '@/lib/intake-questions';

// Mock ChatContainer to avoid fetch/streaming complexity in flow tests
vi.mock('@/components/chat/chat-container', () => ({
  ChatContainer: ({
    onSessionEnd,
  }: {
    formData: Record<string, string>;
    onSessionEnd: (messages: Array<{ role: string; content: string }>) => void;
  }) => (
    <div data-testid="chat-container">
      <button onClick={() => onSessionEnd([])}>Encerrar vazio</button>
      <button
        onClick={() =>
          onSessionEnd([
            { role: 'user', content: 'Olá' },
            { role: 'assistant', content: 'Oi!' },
          ])
        }
      >
        Encerrar com mensagens
      </button>
    </div>
  ),
}));

function clickComecar() {
  fireEvent.click(screen.getByRole('button', { name: /começar/i }));
}

function answerAllAndSubmit() {
  const fieldsets = document.querySelectorAll('fieldset');
  for (const fieldset of fieldsets) {
    const firstRadio = fieldset.querySelector('button[role="radio"]')!;
    fireEvent.click(firstRadio);
  }
  fireEvent.click(screen.getByRole('button', { name: /iniciar conversa/i }));
}

describe('SessionFlow', () => {
  afterEach(cleanup);

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('starts on the welcome step', () => {
    render(<SessionFlow />);
    expect(
      screen.getByRole('heading', { name: /um espaço seguro para você/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /começar/i }),
    ).toBeInTheDocument();
  });

  it('communicates anonymity on the welcome step', () => {
    render(<SessionFlow />);
    expect(
      screen.getByText(/nenhum nome, e-mail ou dado pessoal/i),
    ).toBeInTheDocument();
  });

  it('transitions to intake when "Começar" is clicked', () => {
    render(<SessionFlow />);
    clickComecar();

    expect(screen.getByText(/antes de começar/i)).toBeInTheDocument();
    for (const q of intakeQuestions) {
      expect(screen.getByText(new RegExp(q.text))).toBeInTheDocument();
    }
  });

  it('transitions to chat after intake is submitted', () => {
    render(<SessionFlow />);
    clickComecar();
    answerAllAndSubmit();

    expect(screen.getByTestId('chat-container')).toBeInTheDocument();
  });

  it('transitions to done when chat session ends with no messages', () => {
    render(<SessionFlow />);
    clickComecar();
    answerAllAndSubmit();

    fireEvent.click(screen.getByText(/encerrar vazio/i));

    expect(
      screen.getByText(/obrigada por compartilhar/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/A conversa foi encerrada com segurança/i),
    ).toBeInTheDocument();
  });

  it('done screen includes crisis resource (Ligue 180)', () => {
    render(<SessionFlow />);
    clickComecar();
    answerAllAndSubmit();
    fireEvent.click(screen.getByText(/encerrar vazio/i));

    expect(screen.getByText('180')).toBeInTheDocument();
  });

  it('persists session and transitions to done on successful save', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(null, { status: 200 }),
    );

    render(<SessionFlow />);
    clickComecar();
    answerAllAndSubmit();
    fireEvent.click(screen.getByText(/encerrar com mensagens/i));

    await waitFor(() => {
      expect(
        screen.getByText(/obrigada por compartilhar/i),
      ).toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/sessions',
      expect.objectContaining({ method: 'POST' }),
    );

    const requestInit = fetchSpy.mock.calls[0]?.[1] as RequestInit;
    expect(requestInit.body).toContain('Olá');
    expect(requestInit.body).not.toContain('gostaria de conversar');
  });

  it('shows save error with retry button on failed save', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network'));

    render(<SessionFlow />);
    clickComecar();
    answerAllAndSubmit();
    fireEvent.click(screen.getByText(/encerrar com mensagens/i));

    await waitFor(() => {
      expect(
        screen.getByText(/não conseguimos salvar/i),
      ).toBeInTheDocument();
    });

    expect(
      screen.getByRole('button', { name: /tentar novamente/i }),
    ).toBeInTheDocument();
  });

  it('retries save when retry button is clicked', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new Error('Network'))
      .mockResolvedValueOnce(new Response(null, { status: 200 }));

    render(<SessionFlow />);
    clickComecar();
    answerAllAndSubmit();
    fireEvent.click(screen.getByText(/encerrar com mensagens/i));

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /tentar novamente/i }),
      ).toBeInTheDocument();
    });

    fireEvent.click(
      screen.getByRole('button', { name: /tentar novamente/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(/obrigada por compartilhar/i),
      ).toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
