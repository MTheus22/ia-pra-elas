import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';

import type { Session } from '@/lib/types';

const listSessionsMock = vi.fn();

vi.mock('@/lib/db/sessions', () => ({
  listSessions: (...args: unknown[]) => listSessionsMock(...args),
}));

vi.mock('@/components/admin/session-list', () => ({
  SessionList: ({ sessions }: { sessions: Session[] }) => (
    <div data-testid="session-list">{sessions.length} sessões</div>
  ),
}));

const sampleSessions: Session[] = [
  {
    id: '1',
    created_at: '2026-04-02T10:00:00Z',
    form_data: { q1: 'Sim' },
    chat_history: [
      { role: 'user', content: 'Oi' },
      { role: 'assistant', content: 'Olá' },
    ],
    is_reviewed: false,
  },
];

describe('app/admin/page', () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    vi.resetModules();
    listSessionsMock.mockReset();
    listSessionsMock.mockResolvedValue(sampleSessions);
  });

  it('loads all sessions by default', async () => {
    const { default: AdminPage } = await import('@/app/admin/page');

    render(await AdminPage({ searchParams: Promise.resolve({}) }));

    expect(listSessionsMock).toHaveBeenCalledWith(undefined);
    expect(screen.getByText('Mostrando: Todas')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Todas' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('filters pending sessions when reviewed=false is provided', async () => {
    const { default: AdminPage } = await import('@/app/admin/page');

    render(await AdminPage({ searchParams: Promise.resolve({ reviewed: 'false' }) }));

    expect(listSessionsMock).toHaveBeenCalledWith({ reviewed: false });
    expect(screen.getByText('Mostrando: Pendentes')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Pendentes' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('filters reviewed sessions when reviewed=true is provided', async () => {
    const { default: AdminPage } = await import('@/app/admin/page');

    render(await AdminPage({ searchParams: Promise.resolve({ reviewed: 'true' }) }));

    expect(listSessionsMock).toHaveBeenCalledWith({ reviewed: true });
    expect(screen.getByText('Mostrando: Revisadas')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Revisadas' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('falls back to all sessions for invalid filter values', async () => {
    const { default: AdminPage } = await import('@/app/admin/page');

    render(await AdminPage({ searchParams: Promise.resolve({ reviewed: 'later' }) }));

    expect(listSessionsMock).toHaveBeenCalledWith(undefined);
    expect(screen.getByText('Mostrando: Todas')).toBeInTheDocument();
  });

  it('shows the filter-specific empty state message', async () => {
    listSessionsMock.mockResolvedValueOnce([]);

    const { default: AdminPage } = await import('@/app/admin/page');

    render(await AdminPage({ searchParams: Promise.resolve({ reviewed: 'false' }) }));

    expect(
      screen.getByText('Nenhuma sessão pendente de revisão.'),
    ).toBeInTheDocument();
  });
});