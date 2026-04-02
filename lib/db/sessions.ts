import { randomUUID } from 'node:crypto';

import type { CreateSessionPayload, Session } from '@/lib/types';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { createSupabaseServerClient } from '@/lib/supabase/server';

// ---------------------------------------------------------------------------
// Escrita pública (anon via server client)
// ---------------------------------------------------------------------------

/**
 * Persiste uma sessão anônima. Usa o server client (role anon) que tem
 * permissão de INSERT via RLS. O UUID é gerado no servidor para que a
 * resposta possa devolvê-lo sem depender de SELECT sobre a tabela.
 */
export async function createSession(
  payload: CreateSessionPayload,
): Promise<string> {
  const id = randomUUID();
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.from('sessions').insert({
    id,
    form_data: payload.form_data,
    chat_history: payload.chat_history,
  });

  if (error) {
    throw new Error('Não foi possível salvar a sessão.');
  }

  return id;
}

// ---------------------------------------------------------------------------
// Leitura e atualização administrativa (service_role)
// ---------------------------------------------------------------------------

export async function listSessions(opts?: {
  reviewed?: boolean;
}): Promise<Session[]> {
  const supabase = createSupabaseAdminClient();

  let query = supabase
    .from('sessions')
    .select('id, created_at, form_data, chat_history, is_reviewed')
    .order('created_at', { ascending: false });

  if (opts?.reviewed !== undefined) {
    query = query.eq('is_reviewed', opts.reviewed);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error('Falha ao listar sessões.');
  }

  return (data ?? []) as Session[];
}

export async function getSession(id: string): Promise<Session | null> {
  const supabase = createSupabaseAdminClient();

  const { data, error } = await supabase
    .from('sessions')
    .select('id, created_at, form_data, chat_history, is_reviewed')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error('Falha ao buscar sessão.');
  }

  return data as Session | null;
}

export async function markSessionReviewed(id: string): Promise<void> {
  const supabase = createSupabaseAdminClient();

  const { error } = await supabase
    .from('sessions')
    .update({ is_reviewed: true })
    .eq('id', id);

  if (error) {
    throw new Error('Falha ao marcar sessão como revisada.');
  }
}
