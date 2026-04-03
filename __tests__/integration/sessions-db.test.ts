import { createClient } from '@supabase/supabase-js';
import { http, passthrough } from 'msw';
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import type { CreateSessionPayload } from '@/lib/types';
import { server } from '@/test/msw/server';

// Read local test Supabase settings from environment variables.
// Required for integration tests: set `LOCAL_SUPABASE_ANON_KEY` and
// `LOCAL_SUPABASE_SERVICE_ROLE_KEY` in your test environment.
const LOCAL_SUPABASE_URL = process.env.LOCAL_SUPABASE_URL ?? 'http://127.0.0.1:54321';
const LOCAL_SUPABASE_ANON_KEY = process.env.LOCAL_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const LOCAL_SUPABASE_SERVICE_ROLE_KEY = process.env.LOCAL_SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

const { cookieStore } = vi.hoisted(() => ({
  cookieStore: {
    get: vi.fn(),
    set: vi.fn(),
  },
}));

vi.mock('next/headers', () => ({
  cookies: vi.fn().mockResolvedValue(cookieStore),
}));

function ensureSupabaseEnv() {
  if (!LOCAL_SUPABASE_ANON_KEY || !LOCAL_SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error(
      'Integration tests require LOCAL_SUPABASE_ANON_KEY and LOCAL_SUPABASE_SERVICE_ROLE_KEY to be set in the environment.',
    );
  }

  process.env.NEXT_PUBLIC_SUPABASE_URL ??= LOCAL_SUPABASE_URL;
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??= LOCAL_SUPABASE_ANON_KEY;
  process.env.SUPABASE_SERVICE_ROLE_KEY ??= LOCAL_SUPABASE_SERVICE_ROLE_KEY;
}

function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storageKey: `sessions-db-public-${crypto.randomUUID()}`,
      },
    },
  );
}

function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        storageKey: `sessions-db-admin-${crypto.randomUUID()}`,
      },
    },
  );
}

function buildPayload(marker: string): CreateSessionPayload {
  return {
    form_data: {
      relationship_check: `marcador-${marker}`,
    },
    chat_history: [
      { role: 'user', content: `Relato publico ${marker}` },
      { role: 'assistant', content: `Resposta acolhedora ${marker}` },
    ],
  };
}

describe.sequential('lib/db/sessions with local Supabase', () => {
  const createdSessionIds = new Set<string>();
  let sessionDb: typeof import('@/lib/db/sessions');
  let consoleWarnSpy: ReturnType<typeof vi.spyOn>;

  beforeAll(async () => {
    ensureSupabaseEnv();
    consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation((message) => {
      if (
        typeof message === 'string' &&
        message.includes('Multiple GoTrueClient instances detected')
      ) {
        return;
      }
    });
    sessionDb = await import('@/lib/db/sessions');
  });

  afterAll(() => {
    consoleWarnSpy.mockRestore();
  });

  beforeEach(() => {
    server.use(
      http.all(`${LOCAL_SUPABASE_URL}/**`, () => {
        return passthrough();
      }),
    );
    cookieStore.get.mockReset();
    cookieStore.set.mockReset();
  });

  afterEach(async () => {
    if (createdSessionIds.size === 0) {
      return;
    }

    const ids = [...createdSessionIds];
    createdSessionIds.clear();

    const { error } = await createAdminClient()
      .from('sessions')
      .delete()
      .in('id', ids);

    if (error) {
      throw error;
    }
  });

  it('persists an anonymous session with database defaults and keeps admin-only reads', async () => {
    const payload = buildPayload(`persistencia-${crypto.randomUUID()}`);

    const id = await sessionDb.createSession(payload);
    createdSessionIds.add(id);

    const stored = await sessionDb.getSession(id);

    expect(stored).toMatchObject({
      id,
      form_data: payload.form_data,
      chat_history: payload.chat_history,
      is_reviewed: false,
    });
    expect(Date.parse(stored!.created_at)).not.toBeNaN();

    const publicRead = await createPublicClient()
      .from('sessions')
      .select('id')
      .eq('id', id);

    expect(publicRead.error).toBeNull();
    expect(publicRead.data).toEqual([]);
  });

  it('supports administrative review filtering through the real data layer', async () => {
    const pendingPayload = buildPayload(`pendente-${crypto.randomUUID()}`);
    const reviewedPayload = buildPayload(`revisada-${crypto.randomUUID()}`);

    const pendingId = await sessionDb.createSession(pendingPayload);
    const reviewedId = await sessionDb.createSession(reviewedPayload);

    createdSessionIds.add(pendingId);
    createdSessionIds.add(reviewedId);

    await sessionDb.markSessionReviewed(reviewedId);

    const reviewedSession = await sessionDb.getSession(reviewedId);
    expect(reviewedSession?.is_reviewed).toBe(true);

    const reviewedSessions = await sessionDb.listSessions({ reviewed: true });
    expect(reviewedSessions.map((session) => session.id)).toContain(reviewedId);
    expect(reviewedSessions.map((session) => session.id)).not.toContain(pendingId);

    const pendingSessions = await sessionDb.listSessions({ reviewed: false });
    expect(pendingSessions.map((session) => session.id)).toContain(pendingId);
    expect(pendingSessions.map((session) => session.id)).not.toContain(reviewedId);
  });

  it('returns null when an administrative lookup does not find a stored session', async () => {
    const missingId = crypto.randomUUID();

    await expect(sessionDb.getSession(missingId)).resolves.toBeNull();
  });
});