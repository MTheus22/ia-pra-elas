import { listSessions } from '@/lib/db/sessions';
import { SessionList } from '@/components/admin/session-list';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  let sessions;
  let error: string | null = null;

  try {
    sessions = await listSessions();
  } catch {
    error = 'Não foi possível carregar as sessões.';
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Administração
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Sessões registradas
          </h1>
          <p className="text-sm text-muted-foreground">
            Revisão das sessões anônimas de acolhimento.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {sessions && sessions.length === 0 && (
          <div className="rounded-lg border border-border/50 bg-card/50 px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              Nenhuma sessão registrada ainda.
            </p>
          </div>
        )}

        {sessions && sessions.length > 0 && (
          <SessionList sessions={sessions} />
        )}
      </div>
    </main>
  );
}
