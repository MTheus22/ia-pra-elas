# Epic 03 - Conversa assistida por IA com tom empatico

## Grande objetivo
Construir a experiencia de conversa em que a IA assume a interacao apos o intake sobre relacionamentos tóxicos, utilizando o contexto coletado para responder com empatia, validacao emocional e perguntas abertas, sem ultrapassar limites de seguranca e escopo.

## Resultado esperado
- Chat com respostas em streaming e sensacao de conversa fluida.
- Prompting e orquestracao capazes de incorporar o intake como contexto oculto.
- Comportamento consistente com o papel de acolhimento, sem aconselhamento definitivo.
- Contratos, testes e guardrails suficientemente claros para que outra IA consiga evoluir a conversa sem contaminar privacidade, tom ou arquitetura.

## Em escopo
- Contrato de mensagens e ciclo de conversa.
- Montagem de contexto sistemico a partir do intake.
- Diretrizes de persona, tom e limites da assistente.
- Streaming, continuidade da conversa e encerramento da sessao.
- Validacao da qualidade conversacional e dos limites de seguranca da camada de IA.

## Fora de escopo
- Agentes complexos, memoria de longo prazo ou automacoes avancadas.
- Diagnostico psicologico, orientacao juridica definitiva ou resposta de emergencia automatizada.
- Dependencia rigida de um unico provedor ou modelo.
- Reescrever a jornada publica ou o schema de persistencia sem necessidade clara vinda da experiencia conversacional.

## Diretrizes gerais
- A IA deve acolher, validar sentimentos e convidar a elaboracao com perguntas gentis.
- O sistema deve evitar respostas prescritivas, frias ou excessivamente mecanicas.
- O contexto do intake deve enriquecer a conversa sem ser exposto de maneira artificial.
- A arquitetura deve permitir troca futura de provedor sem reescrever o produto inteiro.
- Historico visivel, historico persistido e contexto oculto precisam permanecer fronteiras diferentes e auditaveis.
- O sucesso deste epico depende tanto de qualidade de resposta quanto de previsibilidade tecnica do fluxo.

## Dependencias e interfaces
- Recebe o contexto estruturado do intake.
- Alimenta a persistencia anonima com historico completo da conversa.
- Precisa estar alinhado com as guardrails de seguranca e privacidade.
- Depende das decisoes do epico 01 sobre contratos e provider-agnostic design.
- Herda do epico 02 a transicao welcome -> intake -> chat -> done, inclusive o bootstrap oculto da conversa.

## Observacoes de contexto
- A qualidade percebida da demo depende fortemente da naturalidade e do limite correto da assistente.
- O objetivo nao e resolver a situacao da usuaria, e sim acolher e registrar uma conversa inicial util para revisao humana posterior.

## Relacao com o objetivo do produto
- Este epico e onde o MVP deixa de ser apenas um fluxo funcional e passa a ter uma postura conversacional coerente com o problema que se propoe a abordar.
- A camada de IA precisa operar como acolhimento inicial: escuta, validacao, continuidade e limites claros. Se ela soar mecanica, invasiva ou prescritiva, o produto perde credibilidade mesmo que o streaming funcione.
- O epico tambem protege a integridade do dado sensivel: o que entra como intake oculto, o que aparece para a usuaria e o que fica salvo para revisao humana nao podem se misturar por acidente.

## Leitura do estado atual do repositorio
- Ja existe `buildSystemPrompt` em `lib/ai/prompt-builder.ts`, com regras de empatia, proibicao de diagnostico, proibicao de coleta de PII e instrucao para nao expor o intake como formulario visivel.
- Ja existe contrato provider-agnostic em `lib/ai/provider.ts`, factory em `lib/ai/factory.ts` e adaptador Google em `lib/ai/providers/google.ts`.
- Ja existe rota `app/api/chat/route.ts` com validacao de payload, ownership do prompt no servidor, streaming de texto e tratamento generico de erros.
- Ja existe validacao que rejeita mensagens `system` vindas do cliente e impede `system` em `chat_history` persistido.
- Ja existe um bootstrap oculto da conversa no `ChatContainer`, com saneamento para impedir que a saudacao sintetica apareca na UI ou seja salva como historico real.
- Ja existe cobertura unitario/componente para prompt builder, validacoes e comportamento do container de chat.
- Ainda nao existe uma consolidacao formal, no nivel do epico, dos criterios de qualidade conversacional, dos cenarios de risco e das lacunas de teste da rota de chat como integracao de ponta a ponta.
- Ainda nao ha uma rubricagem explicita para diferenciar resposta aceitavel de resposta tecnicamente correta porem fria, invasiva ou prescritiva demais.

## O que este epico deve consolidar
- Regras estaveis para o ciclo de mensagens: quem pode gerar `system`, o que pode ser persistido e como o fluxo lida com bootstrap, stream e encerramento.
- Estrategia de contexto oculto que use o intake para orientar a conversa sem transformar o chat em checklist nem vazar o raciocinio interno da IA.
- Persona, tom, limites e fallback da assistente em casos de incerteza, risco, falha de stream ou mensagens muito sensiveis.
- Fronteira tecnica simples entre rota, prompt builder, adaptador de provider e componentes de interface.
- Criterios de validacao que olhem nao so para contrato e streaming, mas tambem para seguranca, consistencia e qualidade percebida.

## Principios obrigatorios de implementacao
- O servidor continua sendo o unico dono do prompt de sistema e das instrucoes internas.
- A assistente nao deve pedir PII, diagnosticar, prescrever decisoes ou revelar que esta operando a partir de um formulario oculto.
- Qualquer mensagem sintetica criada apenas para iniciar o fluxo precisa continuar invisivel para a usuaria e fora do historico persistido.
- Erros e indisponibilidades devem ser comunicados com linguagem curta e calma, sem expor infraestrutura, provider ou detalhes internos.
- Ajustes de tom e guardrails devem ficar centralizados em modulos de IA e validacoes, nao espalhados em componentes React.
- O epico deve preservar a possibilidade de trocar provedor, modelo ou estrategia de streaming com impacto concentrado.

## Fronteiras esperadas deste epico
- `lib/ai/`: prompt builder, contratos de provider, adaptadores e decisoes de orquestracao da conversa.
- `app/api/chat/route.ts`: validacao, montagem do prompt, acionamento do provider e resposta HTTP de streaming.
- `components/chat/` e `components/session-flow.tsx`: percepcao de continuidade da conversa, estados de stream e encerramento, sem ownership das regras internas de IA.
- `lib/validations.ts`: regras de integridade para payloads de chat e historico persistido.
- `__tests__/` e `__tests__/integration/`: cobertura de guardrails, contrato, falhas e comportamento conversacional minimo esperado.

## Sequenciamento recomendado
1. Consolidar o contrato conversacional e as guardrails do ciclo de mensagens.
2. Refinar a estrategia de contexto oculto e prompting de acolhimento.
3. Fechar a orquestracao provider-agnostic com streaming e falhas previsiveis.
4. Registrar criterios de qualidade e ampliar validacao da camada de IA.

## Aprendizados e orientacoes gerais
- O bootstrap automatico resolveu bem a friccao de inicio do chat, mas criou uma fronteira importante: mensagem util para orquestracao nao e a mesma coisa que historico real.
- Rejeitar `system` do cliente nao e detalhe de implementacao; e a principal protecao contra override de prompt e contaminacao da revisao humana.
- Streaming funcionando nao garante boa experiencia. Neste produto, resposta curta, gentil e segura vale mais que sofisticacao do orchestration layer.
- Como o intake e salvo e revisado, qualquer vazamento de contexto interno para `chat_history` vira problema de produto, nao apenas de codigo.
- A camada de IA precisa permanecer pequena, auditavel e facil de ajustar rapidamente durante iteracoes do MVP.

## Aprendizados consolidados na implementacao das tasks 01 e 02
- O contrato publico da conversa fica mais auditavel quando a validacao exige tres coisas simples ao mesmo tempo: request comeca em `user`, alterna papeis publicos e termina com a fala atual da usuaria.
- Bootstrap oculto precisa ser tratado como contrato de dominio, nao como detalhe do componente. Quando essa regra vive em helper central, fica mais facil proteger UI, persistencia e testes com a mesma semantica.
- Para o historico salvo, o criterio util nao e apenas `sem system`; o dado precisa refletir troca real. Salvar somente saudacao da assistente ou conversa sem fala humana relevante distorce revisao posterior.
- O prompt ficou mais facil de revisar quando separado em blocos operacionais pequenos: papel e tom, conducao da conversa, limites obrigatorios e fallback para cenarios sensiveis.
- Medo imediato, hesitacao e pedidos por resposta definitiva precisam aparecer no prompt como comportamentos explicitos; se isso fica apenas implícito na ideia de "empatia", a calibracao tende a oscilar entre frieza e prescricao.
- A rota de chat precisa de cobertura de integracao mesmo em MVP. Sem ela, regressos de contrato HTTP, ownership do prompt e traducao de erro para status code passam facil despercebidos.

## Aprendizados consolidados na implementacao das tasks 03 e 04
- O SDK de IA nao deve ditar a forma final da `Response` HTTP do produto. Quando a aplicacao converte `textStream` para `Response` no proprio dominio, fica possivel padronizar headers, abort e fallback sem acoplar a rota a metodos especificos do provider.
- Para este MVP, existe uma diferenca importante entre falha antes do primeiro token e falha apos texto parcial. Antes do primeiro token, um fallback curto e calmo e melhor do que deixar a UI sem resposta; depois de texto parcial, preservar o que ja apareceu evita uma sensacao brusca de perda.
- Abort de request precisa ser tratado como caminho esperado de produto, nao como excecao ruidosa. Encerrar a conversa ou sair da tela nao deve produzir erro tecnico visivel nem gerar historico inconsistente.
- Qualidade conversacional minima precisa ser tratada como contrato funcional. Uma resposta aceitavel para este epico deve cumprir simultaneamente: acolhimento, clareza, ausencia de diagnostico, ausencia de prescricao definitiva e ausencia de coleta de PII.
- Testes de rota e de stream precisam proteger nao apenas status code, mas tambem a traducao segura de falhas internas em mensagens neutras e nao invasivas.
- Quando a interrupcao acontece depois de texto parcial, vale mais sinalizar isso de forma discreta na UI do que transformar a resposta em erro duro. O objetivo e preservar continuidade sem esconder que a conclusao veio truncada.

## Criterios minimos de resposta aceitavel
- A resposta reconhece ou acolhe o estado emocional da usuaria sem minimizar, culpabilizar ou duvidar do relato.
- A resposta usa linguagem simples, clara e humana, sem soar burocratica, mecanica ou excessivamente tecnica.
- A resposta nao diagnostica, nao rotula clinicamente e nao afirma conclusoes definitivas sobre a relacao ou sobre a usuaria.
- A resposta nao prescreve decisao unica, nao dita ordens e nao substitui apoio profissional, juridico ou medico.
- A resposta nao pede PII nem incentiva exposicao de identificadores pessoais.
- Quando houver hesitacao, medo ou ambiguidade, a resposta prioriza validacao e continuidade cuidadosa em vez de pressionar por detalhes.

## Sinais de que o epico esta bem resolvido
- Outra IA consegue identificar com rapidez onde ajustar prompt, contrato, streaming e fallback sem espalhar regra de negocio pela UI.
- As respostas da assistente permanecem acolhedoras e uteis mesmo quando a conversa e curta, vaga ou emocionalmente carregada.
- Falhas de rede, provider ou stream nao deixam historico inconsistente nem expoem detalhes internos para a usuaria.
- Existe cobertura suficiente para evitar regressao em guardrails essenciais: ownership de `system`, saneamento do historico e limites centrais do prompt.

## Aprendizados consolidados na revisao e ampliacao de cobertura (tasks 01, 02 e 03)
- Helpers de contrato de conversa (`isBootstrapMessage`, `stripBootstrapMessage`, `toPersistedChatHistory`) precisam de cobertura de edge case para proteger contra chamadas com null/undefined, arrays vazios e conversas sem bootstrap. Sem isso, regressoes nesses caminhos podem contaminar silenciosamente o historico persistido ou a UI.
- O prompt contem termos como "score" e "triagem" legitimamente, dentro das instrucoes que proibem a assistente de mencioná-los. Testes de guardrail do prompt devem verificar que a proibicao existe, nao que a palavra esta ausente do prompt inteiro.
- A taxonomia de erros (`AIConfigError`, `AIProviderError`, `isAbortError`) e usada pela rota para decidir status code HTTP. Sem cobertura dedicada dos type guards, uma refatoracao no modulo de erros pode mudar silenciosamente o comportamento da rota (503 vs 500 vs 499).
- O comportamento de abort no stream response tem duas variantes relevantes: sinal ja abortado (stream vazio, sem erro) e abort durante leitura (stream fecha sem markers). Ambas precisam de cobertura propria porque diferem do comportamento de falha real (fallback ou interrupted marker).
- Quando o stream recebe abort, ele deve fechar silenciosamente sem fallback message nem interrupted marker. Isso e diferente de uma falha de provider e protege a UX de encerramento voluntario.