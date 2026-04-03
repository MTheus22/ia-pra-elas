'use client';

import { useState, useCallback, useRef } from 'react';
import { IntakeForm } from '@/components/form/intake-form';
import { ChatContainer } from '@/components/chat/chat-container';
import { Button } from '@/components/ui/button';
import type { IntakeAnswers, ChatMessage } from '@/lib/types';

type FlowStep = 'welcome' | 'intake' | 'chat' | 'done';

export function SessionFlow() {
  const [step, setStep] = useState<FlowStep>('welcome');
  const [formData, setFormData] = useState<IntakeAnswers>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [wasPersisted, setWasPersisted] = useState(false);
  const pendingMessages = useRef<ChatMessage[]>([]);

  function handleIntakeSubmit(answers: IntakeAnswers) {
    setFormData(answers);
    setStep('chat');
  }

  const persistSession = useCallback(
    async (messages: ChatMessage[]) => {
      setSaving(true);
      setSaveError(null);

      try {
        const response = await fetch('/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            form_data: formData,
            chat_history: messages,
          }),
        });

        if (!response.ok) {
          throw new Error('Não foi possível salvar a sessão.');
        }

        pendingMessages.current = [];
        setWasPersisted(true);
        setStep('done');
      } catch {
        setSaveError(
          'Não conseguimos salvar sua conversa. Você pode tentar novamente.',
        );
      } finally {
        setSaving(false);
      }
    },
    [formData],
  );

  const handleSessionEnd = useCallback(
    async (messages: ChatMessage[]) => {
      if (messages.length === 0) {
        setWasPersisted(false);
        setStep('done');
        return;
      }

      pendingMessages.current = messages;
      await persistSession(messages);
    },
    [persistSession],
  );

  function handleRetry() {
    if (pendingMessages.current.length > 0) {
      persistSession(pendingMessages.current);
    }
  }

  if (step === 'done') {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="flex max-w-md flex-col gap-5 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Obrigada por compartilhar
          </h2>
          {wasPersisted ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              Sua conversa foi registrada de forma anônima. Tudo o que foi
              compartilhado aqui permanece confidencial.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-muted-foreground">
              A conversa foi encerrada com segurança. Se você quiser, pode
              recomeçar e compartilhar no seu tempo.
            </p>
          )}
          <p className="text-xs leading-relaxed text-muted-foreground/70">
            Se precisar de apoio, a Central de Atendimento à Mulher está
            disponível pelo <strong className="text-foreground/80">180</strong> (ligação gratuita, 24h).
          </p>
        </div>
      </main>
    );
  }

  if (step === 'chat') {
    return (
      <div className="flex h-screen flex-col">
        {saving && (
          <div
            className="border-b border-border/50 bg-muted/50 px-4 py-2 text-center text-sm text-muted-foreground"
            role="status"
          >
            Salvando conversa…
          </div>
        )}
        {saveError && (
          <div
            className="flex items-center justify-center gap-3 border-b border-destructive/30 bg-destructive/5 px-4 py-2 text-center text-sm text-destructive"
            role="alert"
          >
            <span>{saveError}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRetry}
              disabled={saving}
              className="text-destructive hover:text-destructive"
            >
              Tentar novamente
            </Button>
          </div>
        )}
        <ChatContainer formData={formData} onSessionEnd={handleSessionEnd} />
      </div>
    );
  }

  if (step === 'intake') {
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="mx-auto w-full max-w-2xl">
          <IntakeForm onSubmit={handleIntakeSubmit} />
        </div>
      </main>
    );
  }

  // welcome step
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-8 text-center">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            IA para Elas
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Um espaço seguro para você
          </h1>
        </div>

        <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            Aqui você pode refletir sobre o que está vivendo, no seu tempo e
            sem julgamentos. Tudo começa com algumas perguntas breves, seguidas
            de uma conversa com uma assistente que está aqui para ouvir.
          </p>
          <p>
            Suas respostas são <strong className="text-foreground/80">completamente anônimas</strong>.
            Nenhum nome, e-mail ou dado pessoal é coletado.
          </p>
        </div>

        <Button
          size="lg"
          onClick={() => setStep('intake')}
          className="mx-auto"
        >
          Começar
        </Button>
      </div>
    </main>
  );
}
