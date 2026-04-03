import Link from 'next/link';

import { listSessions } from '@/lib/db/sessions';
import { SessionList } from '@/components/admin/session-list';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const dynamic = 'force-dynamic';

type ReviewFilter = 'all' | 'pending' | 'reviewed';

const FILTER_OPTIONS: Array<{
  value: ReviewFilter;
  label: string;
  href: string;
}> = [
  { value: 'all', label: 'Todas', href: '/admin' },
  { value: 'pending', label: 'Pendentes', href: '/admin?reviewed=false' },
  { value: 'reviewed', label: 'Revisadas', href: '/admin?reviewed=true' },
];

function getReviewFilter(value?: string): ReviewFilter {
  if (value === 'true') {
    return 'reviewed';
  }

  if (value === 'false') {
    return 'pending';
  }

  return 'all';
}

function getReviewQuery(filter: ReviewFilter): { reviewed?: boolean } | undefined {
  if (filter === 'reviewed') {
    return { reviewed: true };
  }

  if (filter === 'pending') {
    return { reviewed: false };
  }

  return undefined;
}

function getEmptyStateMessage(filter: ReviewFilter) {
  if (filter === 'reviewed') {
    return 'Nenhuma sessão revisada ainda.';
  }

  if (filter === 'pending') {
    return 'Nenhuma sessão pendente de revisão.';
  }

  return 'Nenhuma sessão registrada ainda.';
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams?: Promise<{ reviewed?: string }>;
}) {
  const params = searchParams ? await searchParams : undefined;
  const activeFilter = getReviewFilter(params?.reviewed);
  let sessions;
  let error: string | null = null;

  try {
    sessions = await listSessions(getReviewQuery(activeFilter));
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
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {FILTER_OPTIONS.map((option) => {
              const isActive = option.value === activeFilter;

              return (
                <Link
                  key={option.value}
                  href={option.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    buttonVariants({
                      variant: isActive ? 'default' : 'outline',
                      size: 'sm',
                    }),
                  )}
                >
                  {option.label}
                </Link>
              );
            })}
            <Badge variant="secondary">Mostrando: {FILTER_OPTIONS.find((option) => option.value === activeFilter)?.label}</Badge>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {sessions && sessions.length === 0 && (
          <div className="rounded-lg border border-border/50 bg-card/50 px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              {getEmptyStateMessage(activeFilter)}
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
