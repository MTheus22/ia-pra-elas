# Epic 03 - Progress

## Status geral
- Estado atual: consolidado como trilha propria com cobertura ampliada em contrato, guardrails, orquestracao e taxonomia de erros
- Ultima atualizacao: 2026-04-02
- Objetivo operacional: transformar a camada de IA ja funcional em um bloco claramente especificado, testavel e facil de evoluir sem quebrar tom, guardrails ou integridade do historico.

## O que ja existe no repositorio
- Prompt builder em `lib/ai/prompt-builder.ts` com instrucoes de acolhimento, proibicao de diagnostico, proibicao de coleta de PII e uso do intake como contexto oculto.
- Contrato provider-agnostic em `lib/ai/provider.ts`, factory em `lib/ai/factory.ts` e adaptador Google em `lib/ai/providers/google.ts`.
- Rota `app/api/chat/route.ts` com validacao Zod, ownership do prompt no servidor, streaming de texto e respostas genericas de erro.
- Validacoes em `lib/validations.ts` que rejeitam mensagens `system` do cliente, exigem ultima mensagem do usuario no payload de chat e impedem `system` no historico persistido.
- Componente `components/chat/chat-container.tsx` com bootstrap automatico da conversa, streaming manual via `fetch`, abort de request e saneamento do historico persistivel.
- Testes unitarios para `buildSystemPrompt` cobrindo ordenacao do intake, diretrizes de empatia, proibicao de PII, regra de nao expor o formulario, proibicao explicita de termos diagnosticos (score, triagem, formulario), formatacao de entrada unica e protecao contra pressao de decisoes.
- Testes de componente para `ChatContainer` cobrindo auto-greeting, ocultacao do bootstrap, estado de erro, skeleton de streaming, landmark de acessibilidade e saneamento do historico passado para `onSessionEnd`.
- Testes dedicados para a taxonomia de erros em `lib/ai/errors.ts` cobrindo `AIConfigError`, `AIProviderError` e os type guards `isAIConfigError`, `isAIProviderError`, `isAbortError` com cenarios positivos, negativos e de fronteira.
- Testes do contrato de conversa em `lib/ai/conversation-contract.ts` ampliados com edge cases: null/undefined, array vazio, mensagens sem bootstrap passando sem alteracao, assistant-only nao persiste, e conversa regular sem bootstrap persiste normalmente.
- Testes de abort no stream response cobrindo sinal ja abortado (stream vazio) e abort durante leitura (sem markers de erro).

## Leitura do estado atual por task

### Task 01 - Contrato conversacional e guardrails
- Estado: consolidada com cobertura ampliada de edge cases
- Ja coberto:
  - rejeicao de `system` vindo do cliente
  - obrigatoriedade de ultima mensagem `user` na request de chat
  - proibicao de `system` em `chat_history`
  - remocao do bootstrap oculto antes da persistencia
  - contrato publico mais explicito para o chat: request precisa comecar em `user`, alternar entre papeis publicos e terminar com a fala atual da usuaria
  - helper central para diferenciar bootstrap tecnico, mensagens visiveis e historico persistivel sem espalhar regra na UI
  - historico salvo endurecido para refletir troca real entre usuaria e assistente, evitando sessao persistida sem fala humana real
  - cobertura de edge cases: null/undefined em `isBootstrapMessage`, array vazio em `stripBootstrapMessage`, mensagens sem bootstrap passando intactas, assistant-only apos bootstrap nao persistem, conversa regular sem bootstrap persiste normalmente
- Lacunas:
  - ainda falta refletir o mesmo nivel de formalizacao no fluxo de retomada de conversa, caso ele passe a existir no futuro

### Task 02 - Contexto oculto e prompting de acolhimento
- Estado: consolidada com guardrails de regressao ampliados
- Ja coberto:
  - papel empatico da assistente
  - limites centrais de nao diagnosticar e nao pedir PII
  - instrucao para nao expor o intake como checklist visivel
  - prompt reorganizado em blocos auditaveis de papel, conducao, limites e fallback
  - diretrizes explicitas para mensagens curtas ou hesitantes, medo imediato, ambiguidade e pedidos por resposta definitiva
  - reforco para usar o intake como sinal oculto de continuidade, sem citar formulario, triagem ou score
  - testes de regressao para a presenca da proibicao explicita de termos diagnosticos (score, triagem, formulario) no prompt
  - cobertura para formatacao de entrada unica no intake
  - cobertura para proibicao de pressao de decisoes e culpabilizacao
- Lacunas:
  - a rubricagem ainda esta embutida no prompt e nos testes; pode virar documento proprio se o produto passar a calibrar mais de um provider

### Task 03 - Orquestracao provider-agnostic e streaming
- Estado: consolidada com cobertura dedicada da taxonomia de erros e comportamento de abort
- Ja coberto:
  - factory + adaptador separados do route handler
  - streaming textual desacoplado da UI
  - respostas genericas para JSON invalido, payload invalido e configuracao ausente
  - abort do fetch no encerramento da sessao
  - resposta HTTP de stream agora nasce de wrapper proprio da aplicacao, preservando a fronteira provider-agnostic e permitindo fallback seguro quando o stream falha antes do primeiro token
  - taxonomia minima de erro separada entre configuracao indisponivel, falha de provider e abort da request
  - rota trata request abortada com resposta previsivel e nao depende mais de API especifica do SDK para montar a `Response`
  - cobertura dedicada dos type guards `isAIConfigError`, `isAIProviderError` e `isAbortError` com cenarios positivos, negativos e de fronteira
  - cobertura dedicada das classes `AIConfigError` e `AIProviderError` (defaults, custom messages, nomes de erro)
  - testes de abort no stream response: sinal ja abortado produz stream vazio, abort durante leitura nao produz markers de erro nem fallback
- Lacunas:
  - o protocolo de stream ainda e propositalmente minimo; por enquanto a sinalizacao de interrupcao parcial existe apenas para a ultima resposta visivel da assistente

### Task 04 - Qualidade conversacional, seguranca e validacao
- Estado: consolidada para os guardrails centrais do MVP
- Ja coberto:
  - testes unitarios de prompt e validacao
  - testes de componente focados no comportamento do chat visivel
  - testes unitarios para o contrato de bootstrap invisivel vs historico persistivel
  - suite de integracao para `app/api/chat/route.ts`, cobrindo contrato valido, erro 400, erro 500, abort 499, indisponibilidade 503 e fallback seguro de stream
  - testes unitarios da camada que traduz `textStream` em `Response`, protegendo headers, fallback e preservacao de texto parcial
  - testes de componente cobrindo input desabilitado durante streaming e erro visivel quando o stream termina sem texto util
  - estado visual discreto para resposta parcial interrompida, com cobertura de rota e componente para o marcador interno de interrupcao
  - criterios minimos de resposta aceitavel agora registrados no contexto do epico para orientar prompt, revisao e regressao
- Lacunas:
  - a qualidade conversacional ainda depende de leitura humana para julgar naturalidade mais fina e calibracao de wording entre diferentes modelos

## Riscos e atencoes
- A camada atual ja e funcional para demo, mas ainda depende bastante de leitura manual para avaliar qualidade de resposta e aderencia ao tom.
- A rota de chat agora cobre erro interno, abort e stream parcial com sinalizacao visual discreta, mas a calibracao de copy e intensidade visual ainda pode evoluir conforme feedback de uso.
- O bootstrap automatico continua sendo uma solucao boa para UX, mas exige vigilancia constante para nao contaminar `chat_history` salvo.
- Como o produto lida com dados sensiveis, qualquer log, erro detalhado ou vazamento de contexto interno no historico vira risco real de produto.

## Sequencia de execucao recomendada
1. Formalizar as guardrails e o contrato conversacional deste epico.
2. Refinar e documentar melhor a estrategia de prompting e resposta segura.
3. Ampliar validacao da rota de chat e dos cenarios de erro relevantes.
4. Fechar uma rubricagem simples de qualidade conversacional e atualizar este progresso conforme as lacunas forem resolvidas.

## Validacao conhecida ate agora
- `buildSystemPrompt` possui cobertura unitaria para regras de contexto, guardrails, proibicao de termos diagnosticos, formatacao e organizacao em blocos auditaveis (10 testes).
- `chatRequestPayloadSchema` e `createSessionPayloadSchema` possuem cobertura para rejeicao de `system`, alternancia de papeis e persistencia apenas de troca real.
- `ChatContainer` possui cobertura para bootstrap automatico, erro visivel, streaming e historico saneado no encerramento.
- `app/api/chat/route.ts` agora possui suite dedicada de integracao para payload valido, JSON invalido, contrato invalido, erro interno, abort e configuracao ausente.
- O wrapper de stream da aplicacao possui cobertura propria para headers, fallback seguro, preservacao do texto parcial, e comportamento de abort (5 testes).
- Helpers do contrato de conversa possuem cobertura ampliada para edge cases incluindo null/undefined, array vazio, conversas sem bootstrap e assistant-only apos bootstrap (12 testes).
- A taxonomia de erros da camada de IA possui cobertura dedicada para classes e type guards com cenarios positivos, negativos e de fronteira (12 testes).
- Total de testes no repositorio: 121.

## Como atualizar este arquivo
- Registrar o que foi realmente consolidado no epico, mesmo quando a implementacao tiver acontecido antes em outro epic.
- Diferenciar claramente entre comportamento existente, comportamento testado e comportamento apenas desejado.
- Manter foco operacional: o objetivo deste arquivo e orientar a proxima iteracao da IA sobre o que ja esta firme e o que ainda e risco aberto.