import { beforeEach, describe, expect, it, vi } from 'vitest';

const markSessionReviewedMock = vi.fn();

vi.mock('@/lib/db/sessions', () => ({
  markSessionReviewed: (...args: unknown[]) =>
    markSessionReviewedMock(...args),
}));

describe('PATCH /api/sessions/[id]/review', () => {
  beforeEach(() => {
    vi.resetModules();
    markSessionReviewedMock.mockReset();
  });

  it('marks a session as reviewed and returns ok', async () => {
    markSessionReviewedMock.mockResolvedValue(undefined);

    const { PATCH } = await import(
      '@/app/api/sessions/[id]/review/route'
    );

    const response = await PATCH(
      new Request('http://localhost/api/sessions/123e4567-e89b-12d3-a456-426614174000/review', {
        method: 'PATCH',
      }),
      { params: Promise.resolve({ id: '123e4567-e89b-12d3-a456-426614174000' }) },
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(markSessionReviewedMock).toHaveBeenCalledWith(
      '123e4567-e89b-12d3-a456-426614174000',
    );
  });

  it('rejects invalid UUID format', async () => {
    const { PATCH } = await import(
      '@/app/api/sessions/[id]/review/route'
    );

    const response = await PATCH(
      new Request('http://localhost/api/sessions/not-a-uuid/review', {
        method: 'PATCH',
      }),
      { params: Promise.resolve({ id: 'not-a-uuid' }) },
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: 'Identificador inválido.',
    });
    expect(markSessionReviewedMock).not.toHaveBeenCalled();
  });

  it('returns 500 when the data layer fails', async () => {
    markSessionReviewedMock.mockRejectedValue(
      new Error('Falha ao marcar sessão como revisada.'),
    );

    const { PATCH } = await import(
      '@/app/api/sessions/[id]/review/route'
    );

    const response = await PATCH(
      new Request('http://localhost/api/sessions/123e4567-e89b-12d3-a456-426614174000/review', {
        method: 'PATCH',
      }),
      { params: Promise.resolve({ id: '123e4567-e89b-12d3-a456-426614174000' }) },
    );

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      error: 'Não foi possível atualizar a sessão.',
    });
  });
});
