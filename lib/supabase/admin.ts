import { createClient } from '@supabase/supabase-js';

/**
 * Cliente administrativo (service_role). Uso exclusivo no servidor.
 * Permitido: leitura, atualização e operações administrativas sobre sessões.
 * Nunca exponha este cliente ao browser ou a rotas públicas sem controle.
 */
export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error('Missing Supabase admin environment variables.');
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}