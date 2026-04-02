import { createBrowserClient } from '@supabase/ssr';

/**
 * Cliente para Client Components (browser). Usa anon key.
 * Permitido: INSERT de sessões (RLS anon).
 * Proibido: leitura ou atualização de sessões.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}