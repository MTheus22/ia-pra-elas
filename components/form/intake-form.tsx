'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { intakeQuestions } from '@/lib/intake-questions';
import type { IntakeAnswers } from '@/lib/types';
import { cn } from '@/lib/utils';

interface IntakeFormProps {
  onSubmit: (answers: IntakeAnswers) => void;
}

export function IntakeForm({ onSubmit }: IntakeFormProps) {
  const [answers, setAnswers] = useState<IntakeAnswers>({});
  const answeredCount = Object.keys(answers).length;
  const allAnswered = intakeQuestions.every((q) => answers[q.id]);

  function handleSelect(questionId: string, value: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (allAnswered) {
      onSubmit(answers);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Antes de começar
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Algumas perguntas breves para orientar a conversa. Não há respostas
          certas ou erradas — escolha o que fizer mais sentido para você.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {intakeQuestions.map((question, index) => (
          <fieldset key={question.id} className="flex flex-col gap-3">
            <legend className="text-sm font-medium leading-relaxed text-foreground">
              {index + 1}. {question.text}
            </legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={question.text}>
              {question.options.map((option) => {
                const selected = answers[question.id] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelect(question.id, option)}
                    className={cn(
                      'cursor-pointer rounded-lg border px-3 py-2 text-sm transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selected
                        ? 'border-primary bg-primary/15 text-primary'
                        : 'border-border/50 text-muted-foreground hover:border-border hover:text-foreground',
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {answeredCount} de {intakeQuestions.length} respondidas
        </p>
        <Button
          type="submit"
          disabled={!allAnswered}
          size="lg"
        >
          Iniciar conversa
        </Button>
      </div>
    </form>
  );
}
