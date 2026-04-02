'use client';

import { useState, useCallback } from 'react';
import { IntakeForm } from '@/components/form/intake-form';
import { ChatContainer } from '@/components/chat/chat-container';
import type { IntakeAnswers, ChatMessage } from '@/lib/types';

type FlowStep = 'intake' | 'chat' | 'done';

export function SessionFlow() {
  const [step, setStep] = useState<FlowStep>('intake');
  const [formData, setFormData] = useState<IntakeAnswers>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  function handleIntakeSubmit(answers: IntakeAnswers) {
    setFormData(answers);
    setStep('chat');
  }

  const handleSessionEnd = useCallback(
    async (messages: ChatMessage[]) => {
      if (messages.length === 0) {
        setStep('done');
        return;
      }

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

        setStep('done');
      } catch {
        setSaveError(
          'Houve um problema ao salvar a conversa. Você pode tentar novamente.',
        );
      } finally {
        setSaving(false);
      }
    },
    [formData],
  );

  if (step === 'done') {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="flex max-w-md flex-col gap-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Obrigada por compartilhar
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Sua conversa foi registrada de forma anônima e poderá ser revisada
            por uma profissional qualificada. Cuide-se.
          </p>
        </div>
      </div>
    );
  }

  if (step === 'chat') {
    return (
      <div className="flex h-screen flex-col">
        {saving && (
          <div className="border-b border-border/50 bg-muted/50 px-4 py-2 text-center text-sm text-muted-foreground">
            Salvando conversa…
          </div>
        )}
        {saveError && (
          <div className="border-b border-destructive/30 bg-destructive/5 px-4 py-2 text-center text-sm text-destructive">
            {saveError}
          </div>
        )}
        <ChatContainer formData={formData} onSessionEnd={handleSessionEnd} />
      </div>
    );
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            IA para Elas
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Um espaço seguro para você
          </h1>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Este é um espaço anônimo de acolhimento. Responda algumas perguntas
            e, em seguida, converse com uma assistente que está aqui para ouvir
            você.
          </p>
        </div>
        <IntakeForm onSubmit={handleIntakeSubmit} />
      </div>
    </main>
  );
}
