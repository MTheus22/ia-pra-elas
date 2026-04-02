import { describe, it, expect } from 'vitest';
import { intakeQuestions } from '@/lib/intake-questions';

describe('intakeQuestions', () => {
  it('has at least 3 questions', () => {
    expect(intakeQuestions.length).toBeGreaterThanOrEqual(3);
  });

  it('every question has a unique id', () => {
    const ids = intakeQuestions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every question has at least 2 options', () => {
    for (const q of intakeQuestions) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('every question has non-empty text', () => {
    for (const q of intakeQuestions) {
      expect(q.text.trim().length).toBeGreaterThan(0);
    }
  });

  it('includes a "Prefiro não responder" option for every question', () => {
    for (const q of intakeQuestions) {
      expect(q.options).toContain('Prefiro não responder');
    }
  });
});
