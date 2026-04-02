'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { intakeQuestions } from '@/lib/intake-questions';
import type { IntakeAnswers } from '@/lib/types';
import { cn } from '@/lib/utils';

interface IntakeFormProps {
  onSubmit: (answers: IntakeAnswers) => void;
}

export function IntakeForm({ onSubmit }: IntakeFormProps) {
  const [answers, setAnswers] = useState<IntakeAnswers>({});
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Antes de começar
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Responda com calma. Suas respostas são anônimas e ajudam a orientar a
          conversa que vem a seguir.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {intakeQuestions.map((question, index) => (
          <Card key={question.id} className="border-border/50 bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium leading-relaxed text-foreground">
                {index + 1}. {question.text}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <fieldset>
                <legend className="sr-only">{question.text}</legend>
                <div className="flex flex-wrap gap-2">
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
            </CardContent>
          </Card>
        ))}
      </div>

      <Button
        type="submit"
        disabled={!allAnswered}
        className="self-end"
        size="lg"
      >
        Iniciar conversa
      </Button>
    </form>
  );
}
