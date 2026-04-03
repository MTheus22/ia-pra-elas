'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Session } from '@/lib/types';

interface SessionListProps {
  sessions: Session[];
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function SessionList({ sessions }: SessionListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(
    () => new Set(sessions.filter((s) => s.is_reviewed).map((s) => s.id)),
  );
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [reviewError, setReviewError] = useState<string | null>(null);

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  const markReviewed = useCallback(async (id: string) => {
    setReviewingId(id);
    setReviewError(null);

    try {
      const response = await fetch(`/api/sessions/${id}/review`, {
        method: 'PATCH',
      });

      if (!response.ok) {
        throw new Error('Falha ao marcar sessão.');
      }

      setReviewedIds((prev) => new Set(prev).add(id));
    } catch {
      setReviewError(id);
    } finally {
      setReviewingId(null);
    }
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {sessions.map((session) => {
        const expanded = expandedId === session.id;
        const messageCount = session.chat_history.length;
        const isReviewed = reviewedIds.has(session.id);
        const isReviewing = reviewingId === session.id;
        const hasReviewError = reviewError === session.id;

        return (
          <Card key={session.id} className="border-border/50 bg-card/80">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <CardTitle className="text-sm font-medium text-foreground">
                    {formatDate(session.created_at)}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {messageCount} mensage{messageCount === 1 ? 'm' : 'ns'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={isReviewed ? 'secondary' : 'default'}>
                    {isReviewed ? 'Revisada' : 'Pendente'}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpand(session.id)}
                  >
                    {expanded ? 'Recolher' : 'Ver detalhes'}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {expanded && (
              <CardContent className="flex flex-col gap-4 pt-0">
                <Separator />

                <div>
                  <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Respostas do intake
                  </h4>
                  <div className="flex flex-col gap-1">
                    {Object.entries(session.form_data).map(([key, value]) => (
                      <div key={key} className="flex gap-2 text-sm">
                        <span className="font-medium text-muted-foreground">
                          {key}:
                        </span>
                        <span className="text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Histórico de conversa
                  </h4>
                  <ScrollArea className="max-h-80">
                    <div className="flex flex-col gap-3">
                      {session.chat_history.map((msg, i) => (
                        <div
                          key={i}
                          className="rounded-lg bg-muted/50 px-3 py-2"
                        >
                          <p className="mb-1 text-xs font-medium text-primary">
                            {msg.role === 'user' ? 'Usuária' : 'Assistente'}
                          </p>
                          <p className="whitespace-pre-wrap text-sm text-foreground">
                            {msg.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>

                {!isReviewed && (
                  <>
                    <Separator />
                    <div className="flex items-center gap-3">
                      <Button
                        size="sm"
                        disabled={isReviewing}
                        onClick={() => markReviewed(session.id)}
                      >
                        {isReviewing ? 'Marcando…' : 'Marcar como revisada'}
                      </Button>
                      {hasReviewError && (
                        <p className="text-xs text-destructive">
                          Não foi possível marcar. Tente novamente.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            )}
          </Card>
        );
      })}
    </div>
  );
}
