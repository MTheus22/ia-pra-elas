import { describe, it, expect } from 'vitest';
import { buildSystemPrompt } from '@/lib/ai/prompt-builder';

describe('buildSystemPrompt', () => {
  it('includes intake context sorted by key', () => {
    const prompt = buildSystemPrompt({ q2: 'Não', q1: 'Sim' });
    const q1Index = prompt.indexOf('- q1: Sim');
    const q2Index = prompt.indexOf('- q2: Não');

    expect(q1Index).toBeGreaterThan(-1);
    expect(q2Index).toBeGreaterThan(-1);
    expect(q1Index).toBeLessThan(q2Index);
  });

  it('includes empathetic behavior instructions', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });
    expect(prompt).toContain('acolhimento');
    expect(prompt).toContain('Nunca diagnostique');
  });

  it('instructs to not collect PII', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });
    expect(prompt).toContain('Evite coletar dados pessoais');
  });

  it('does not reveal intake as visible checklist', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });
    expect(prompt).toContain('Não mencione explicitamente que recebeu um formulário');
  });

  it('labels intake data as hidden context', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });
    expect(prompt).toContain('Contexto oculto do intake');
  });
});
