import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { SessionList } from '@/components/admin/session-list';
import type { Session } from '@/lib/types';

const mockSessions: Session[] = [
  {
    id: '1',
    created_at: '2026-04-02T10:00:00Z',
    form_data: { q1: 'Sim', q2: 'Não' },
    chat_history: [
      { role: 'user', content: 'Olá' },
      { role: 'assistant', content: 'Oi! Como posso ajudar?' },
    ],
    is_reviewed: false,
  },
  {
    id: '2',
    created_at: '2026-04-01T08:00:00Z',
    form_data: { q1: 'Às vezes' },
    chat_history: [{ role: 'user', content: 'Preciso conversar' }],
    is_reviewed: true,
  },
];

describe('SessionList', () => {
  afterEach(cleanup);

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders all sessions', () => {
    render(<SessionList sessions={mockSessions} />);
    const buttons = screen.getAllByRole('button', { name: /ver detalhes/i });
    expect(buttons.length).toBeGreaterThanOrEqual(2);
  });

  it('shows message count for each session', () => {
    render(<SessionList sessions={mockSessions} />);
    expect(screen.getAllByText(/2 mensagen/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/1 mensage/).length).toBeGreaterThan(0);
  });

  it('shows review status badges', () => {
    render(<SessionList sessions={mockSessions} />);
    expect(screen.getAllByText('Pendente').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Revisada').length).toBeGreaterThan(0);
  });

  it('expands session details on click', () => {
    render(<SessionList sessions={mockSessions} />);

    const detailsButtons = screen.getAllByRole('button', { name: /ver detalhes/i });
    fireEvent.click(detailsButtons[0]!);

    expect(screen.getByText('Respostas do intake')).toBeInTheDocument();
    expect(screen.getByText('Histórico de conversa')).toBeInTheDocument();
  });

  it('shows intake answers when expanded', () => {
    render(<SessionList sessions={mockSessions} />);

    const detailsButtons = screen.getAllByRole('button', { name: /ver detalhes/i });
    fireEvent.click(detailsButtons[0]!);

    // Check that some intake answer key-value is visible
    expect(screen.getAllByText(/q1/).length).toBeGreaterThan(0);
  });

  it('shows review button for pending sessions when expanded', () => {
    render(<SessionList sessions={mockSessions} />);

    const detailsButtons = screen.getAllByRole('button', { name: /ver detalhes/i });
    fireEvent.click(detailsButtons[0]!);

    expect(
      screen.getByRole('button', { name: /marcar como revisada/i }),
    ).toBeInTheDocument();
  });

  it('does not show review button for already reviewed sessions', () => {
    render(<SessionList sessions={mockSessions} />);

    // Expand the second session (already reviewed)
    const detailsButtons = screen.getAllByRole('button', { name: /ver detalhes/i });
    fireEvent.click(detailsButtons[1]!);

    expect(
      screen.queryByRole('button', { name: /marcar como revisada/i }),
    ).not.toBeInTheDocument();
  });

  it('marks session as reviewed on successful API call', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    render(<SessionList sessions={mockSessions} />);

    const detailsButtons = screen.getAllByRole('button', { name: /ver detalhes/i });
    fireEvent.click(detailsButtons[0]!);
    fireEvent.click(screen.getByRole('button', { name: /marcar como revisada/i }));

    await waitFor(() => {
      expect(
        screen.queryByRole('button', { name: /marcar como revisada/i }),
      ).not.toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledWith('/api/sessions/1/review', {
      method: 'PATCH',
    });

    // Badge should now show "Revisada" for the first session
    const badges = screen.getAllByText('Revisada');
    expect(badges.length).toBe(2);
  });

  it('shows error message when marking as reviewed fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network'));

    render(<SessionList sessions={mockSessions} />);

    const detailsButtons = screen.getAllByRole('button', { name: /ver detalhes/i });
    fireEvent.click(detailsButtons[0]!);
    fireEvent.click(screen.getByRole('button', { name: /marcar como revisada/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/não foi possível marcar/i),
      ).toBeInTheDocument();
    });

    // Button should still be visible for retry
    expect(
      screen.getByRole('button', { name: /marcar como revisada/i }),
    ).toBeInTheDocument();
  });
});
