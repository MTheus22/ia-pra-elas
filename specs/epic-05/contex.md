# Epic 05 - Seguranca, privacidade e limites de uso

## Grande objetivo
Definir as guardrails de produto e implementacao para que a experiencia seja segura, anonima e apropriada ao contexto sensivel, reduzindo riscos eticos, tecnicos e operacionais durante a demonstracao e a coleta.

## Resultado esperado
- Limites claros sobre o que a aplicacao coleta, armazena e exibe.
- Comportamento da IA alinhado a um papel de acolhimento responsavel.
- Tratamento de erros, mensagens sensiveis e operacao do sistema sem exposicao indevida.

## Em escopo
- Regras de anonimato e minimizacao de dados.
- Guardrails de prompt e comportamento da assistente.
- Cuidados com logs, observabilidade e acesso administrativo.
- Definicao de mensagens de erro e estados falhos em contexto sensivel.

## Fora de escopo
- Programa completo de compliance ou certificacoes formais.
- Moderacao automatica sofisticada ou deteccao perfeita de risco.
- Mecanismos corporativos completos de IAM, auditoria e governanca.

## Diretrizes gerais
- Nao coletar PII nem induzir a usuaria a se identificar.
- Evitar logs desnecessarios e qualquer exposicao de contexto sensivel.
- Quando houver duvida entre mais dados e menos risco, priorizar menos dados.
- As protecoes devem ser proporcionais ao MVP e ao ambiente controlado, sem falsa sensacao de cobertura total.

## Dependencias e interfaces
- Este epico atravessa todos os demais.
- Deve orientar tanto a UX publica quanto o chat, a persistencia e a operacao da demo.

## Observacoes de contexto
- Mesmo em ambiente controlado, o tema exige cuidado de produto e engenharia acima da media.
- O sistema nao substitui apoio humano especializado e nao deve se apresentar como tal.