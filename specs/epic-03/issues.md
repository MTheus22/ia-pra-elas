**Achados**
1. Alta: o “prompt controlado pelo servidor” ainda aceita injeção indireta pelo `form_data`. Em validations.ts, o intake aceita qualquer par chave/valor string; em route.ts, isso entra direto no prompt; em prompt-builder.ts, os dados são interpolados sem whitelist nem tradução semântica. Na prática, um cliente pode enviar chaves extras ou texto adversarial e contaminar o contexto oculto, o que enfraquece o guardrail de ownership do prompt.

2. Alta: há risco real de persistir uma conversa truncada depois de falha ao salvar no encerramento. Em session-flow.tsx, o snapshot é congelado em `pendingMessages`; em session-flow.tsx, o retry reutiliza esse snapshot; e em session-flow.tsx, o chat continua montado e interativo após erro de save. Se a usuária continuar conversando antes de clicar em “Tentar novamente”, o retry salva uma versão antiga da sessão.

3. Média: o caminho de abort/cancelamento declarado no épico não está realmente acessível pela UI enquanto há streaming. O componente aborta em chat-container.tsx, mas o botão que dispara isso fica desabilitado em chat-container.tsx. Então o fluxo “encerrar conversa para abortar o fetch” existe no código, mas não existe para a usuária no momento em que mais importa.

4. Média: o bootstrap invisível depende de igualdade literal de conteúdo e pode esconder uma fala real da usuária. Em conversation-contract.ts e conversation-contract.ts, a primeira mensagem é tratada como técnica só porque o texto é exatamente “Olá, gostaria de conversar.”. Se a usuária escrever isso de verdade como primeira fala, a mensagem some da UI visível e também pode ser descartada da persistência.

**Validade do épico**
A implementação está válida como base técnica de MVP e demo controlada, mas eu não consideraria o épico “plenamente validado” ainda.

O que está sólido:
- contrato público do chat e rejeição de `system`
- prompt builder centralizado
- route handler enxuto e desacoplado do provider
- wrapper próprio de streaming
- cobertura boa para rota, contrato, prompt e componente
- execução local saudável: `55` testes do escopo passaram e `tsc --noEmit` passou

O que impede carimbar como consolidado:
- entrada arbitrária do cliente ainda influencia o prompt oculto
- persistência pode perder parte da conversa após falha de save
- o abort anunciado não está exposto de forma utilizável na UI
- o bootstrap invisível ainda usa um sentinela frágil

**Lacunas de teste**
- Falta tensão explícita sobre `form_data` malicioso ou com chaves desconhecidas.
- Falta teste do cenário “falhou ao salvar, a conversa continuou, depois houve retry”.
- Falta teste cobrindo o comportamento de cancelamento durante streaming via botão de encerramento.
- O formato do intake no prompt ainda é testado como `q1/q2`, mas isso valida a implementação atual, não a utilidade conversacional real do contexto. O texto das perguntas existe em intake-questions.ts e hoje não é usado para dar semântica ao prompt.

**Aprendizados para virar instrução do Copilot**
Sim. Há pelo menos 3 aprendizados objetivos que valem entrar nas instruções do repo:

1. Nunca identificar bootstrap oculto por igualdade de texto da mensagem.
Linha de instrução sugerida:
“Mensagens técnicas de bootstrap no chat devem usar sinalização local explícita e nunca depender apenas do conteúdo textual, para não esconder ou descartar falas reais da usuária.”

2. Nunca alimentar prompt com `form_data` arbitrário vindo do cliente.
Linha de instrução sugerida:
“`form_data` público deve ser validado contra perguntas conhecidas do intake e serializado no prompt com significado semântico das perguntas, não com IDs crus nem chaves arbitrárias.”

3. Não permitir retry de persistência com snapshot obsoleto.
Linha de instrução sugerida:
“Se o salvamento ao encerrar falhar, o fluxo deve congelar o chat ou manter sincronizado o snapshot que será reenviado; nunca continuar aceitando novas mensagens enquanto o retry usa um histórico antigo.”
