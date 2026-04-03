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

  it('includes fallback guidance for immediate fear and ambiguity', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });

    expect(prompt).toContain('medo imediato');
    expect(prompt).toContain('vaga ou hesitante');
    expect(prompt).toContain('rede de apoio');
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

  it('organizes the prompt in auditable blocks', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });

    expect(prompt).toContain('Papel e tom da assistente:');
    expect(prompt).toContain('Como conduzir a conversa:');
    expect(prompt).toContain('Limites obrigatórios:');
    expect(prompt).toContain('Cenários sensíveis e fallback:');
  });

  it('instructs the assistant not to mention score, triagem or formulário', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim', q2: 'Não' });

    expect(prompt).toContain('Não mencione explicitamente que recebeu um formulário');
    expect(prompt).toContain('um score');
    expect(prompt).toContain('uma triagem');
  });

  it('formats a single intake entry correctly', () => {
    const prompt = buildSystemPrompt({ q1: 'Às vezes' });

    expect(prompt).toContain('- q1: Às vezes');
    expect(prompt).toContain('Contexto oculto do intake:');
  });

  it('instructs not to pressure decisions or blame the user', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });

    expect(prompt).toContain('Nunca pressione decisões');
    expect(prompt).toContain('nunca culpabilize');
  });
});
