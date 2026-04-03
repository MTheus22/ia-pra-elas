import { describe, it, expect } from 'vitest';
import { buildSystemPrompt } from '@/lib/ai/prompt-builder';

describe('buildSystemPrompt', () => {
  it('includes intake context sorted by key', () => {
    const prompt = buildSystemPrompt({ q2: 'Não', q1: 'Sim' });
    const q1Index = prompt.indexOf('- q1 | Pergunta:');
    const q2Index = prompt.indexOf('- q2 | Pergunta:');

    expect(q1Index).toBeGreaterThan(-1);
    expect(q2Index).toBeGreaterThan(-1);
    expect(q1Index).toBeLessThan(q2Index);
  });

  it('includes the semantic text of each intake question in the hidden context', () => {
    const prompt = buildSystemPrompt({
      q1: 'Sinto controle, pressão ou desrespeito nesse relacionamento',
      q3: 'Com frequência',
    });

    expect(prompt).toContain(
      'Pergunta: Hoje, como você descreveria o relacionamento ou a situação que está vivendo com essa pessoa?',
    );
    expect(prompt).toContain(
      'Pergunta: Você sente que essa pessoa tenta controlar sua rotina, amizades, celular ou decisões?',
    );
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

  it('forces the opening turn to start with a relationship-focused question instead of a generic greeting', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });

    expect(prompt).toContain(
      'Na primeira resposta da assistente, parta do contexto de relacionamento indicado no intake e faça uma pergunta aberta, específica e acolhedora',
    );
    expect(prompt).toContain('A abertura não deve ser genérica');
    expect(prompt).toContain('como posso ajudar?');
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

    expect(prompt).toContain('- q1 | Pergunta:');
    expect(prompt).toContain('Resposta: Às vezes');
    expect(prompt).toContain('Contexto oculto do intake:');
  });

  it('instructs not to pressure decisions or blame the user', () => {
    const prompt = buildSystemPrompt({ q1: 'Sim' });

    expect(prompt).toContain('Nunca pressione decisões');
    expect(prompt).toContain('nunca culpabilize');
  });
});
