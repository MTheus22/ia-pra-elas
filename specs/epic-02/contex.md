# Epic 02 - Jornada publica de acolhimento e intake

## Grande objetivo
Consolidar a jornada publica inicial do MVP como uma experiencia de acolhimento confiavel, clara e demonstravel, desde a entrada na home ate a transicao para a conversa. Este epico existe para transformar a base funcional herdada do epico 01 em uma experiencia mais coerente, menos abrupta e mais alinhada ao contexto sensivel do produto.

## Resultado esperado
- Entrada simples, compreensivel e calma, sem parecer pagina institucional nem formulario burocratico.
- Intake curto, anonimo e suficientemente informativo para contextualizar a conversa sem invadir a pessoa usuaria.
- Transicao suave entre formulario, chat e encerramento, preservando sensacao de continuidade e cuidado.
- Estados de erro, carregamento e vazio resolvidos com linguagem serena e sem exposicao tecnica.

## Em escopo
- Arquitetura da jornada publica inicial e sua hierarquia de informacao.
- Estrutura, ordem, microcopy e tom do formulario de intake.
- Continuidade visual e comportamental entre entrada, intake, chat e encerramento.
- Estados de carregamento, validacao, erro, vazio e persistencia relacionados a essa jornada.
- Acessibilidade, responsividade e prontidao para demo da experiencia publica.

## Fora de escopo
- Cadastro, autenticacao ou identificacao da usuaria.
- Formularios extensos, investigativos demais ou que recolham PII.
- Personalizacao complexa por perfil, jornada ou historico.
- Redesenho da arquitetura base de IA, persistencia ou visao administrativa ja estabelecida.
- Expansao do schema do banco sem necessidade clara para a jornada publica.

## Diretrizes gerais
- O intake deve coletar o suficiente para contextualizar a conversa, mas sem parecer invasivo.
- A interface deve privilegiar legibilidade, previsibilidade e acessibilidade.
- O texto deve ser acolhedor, neutro e nao julgador.
- A passagem para o chat deve parecer natural, sem reset visual ou perda de contexto.
- A promessa de anonimato precisa aparecer de forma discreta, clara e confiavel, sem soar juridica nem alarmista.
- Este epico deve refinar fluxo e experiencia, nao reinventar contratos tecnicos ja estabilizados no epico 01.

## Dependencias e interfaces
- Fornece insumo estruturado para o epico de IA.
- Depende da fundacao arquitetural e influencia a forma de persistencia da sessao.
- Herda o fluxo minimo ja entregue no epico 01, especialmente `SessionFlow`, `IntakeForm`, `ChatContainer` e a home publica.
- Deve manter compatibilidade com os contratos atuais de `form_data`, `messages` e persistencia anonima em `sessions`.

## Observacoes de contexto
- Como a experiencia sera usada em um momento pontual, a jornada inicial precisa ser confiavel e facil de demonstrar.
- O valor aqui nao esta em profundidade diagnostica, e sim em uma primeira escuta estruturada.

## Relacao com o objetivo do produto
- Este epico e a primeira impressao real do produto. Mesmo com IA e persistencia funcionando, o MVP falha se a entrada parecer brusca, fria ou confusa.
- A jornada publica precisa deixar claro que existe acolhimento, anonimato e continuidade, sem prometer ajuda profissional imediata nem parecer triagem clinica.
- O sucesso aqui depende mais de calibragem de fluxo, tom e estados do que de novas integracoes tecnicas.

## Leitura do estado atual do repositorio
- Ja existe uma home funcional que delega o fluxo a `SessionFlow`.
- Ja existe um intake funcional com cinco perguntas e respostas obrigatorias antes do inicio do chat.
- Ja existe transicao minima para o chat, com streaming, auto-scroll, erro basico, encerramento e persistencia final da sessao.
- Ja existe um estado final simples de agradecimento apos encerrar a conversa.
- A base atual resolve o conceito tecnico do produto, mas ainda opera com tom e fluxo mais utilitarios do que intencionalmente acolhedores.
- O contexto inicial deste arquivo foi escrito antes da conclusao do epico 01, entao a leitura correta agora e de refinamento e consolidacao, nao de implementacao do zero.

## O que este epico deve consolidar
- Uma estrutura de entrada que reduza friccao e prepare emocionalmente a pessoa usuaria para o intake.
- Um formulario curto com linguagem consistente, ordem coerente e opcoes que nao soem acusatorias, burocraticas ou diagnosticas.
- Uma transicao para o chat que preserve a sensacao de continuidade, sem dar a impressao de trocar de produto ou reiniciar a experiencia.
- Estados de erro, espera e encerramento mais bem resolvidos para uma demo sensivel e confiavel.
- Criterios minimos de acessibilidade e qualidade de interacao para teclado, leitor de tela, viewport pequeno e falhas de rede.

## Principios obrigatorios de implementacao
- Nao adicionar campos que incentivem relato detalhado de incidente, endereco, nome, telefone ou qualquer PII.
- Nao transformar o intake em score, diagnostico, checklist investigativo ou formulario de denuncia.
- Nao expor detalhes do prompt oculto, do provedor de IA ou da persistencia para justificar a experiencia.
- Preservar contratos ja existentes sempre que possivel; refinamentos de UX nao devem gerar retrabalho arbitrario em IA ou banco.
- Priorizar continuidade de linguagem entre home, intake, chat e encerramento.

## Fronteiras esperadas deste epico
- `app/page.tsx` e `components/session-flow.tsx`: orquestracao da jornada publica e estados macro da experiencia.
- `components/form/`: estrutura, ritmo e interacao do intake.
- `components/chat/`: percepcao de continuidade, vazio, erro, loading e encerramento dentro da conversa.
- `lib/intake-questions.ts`: revisao da semantica, ordem e clareza das perguntas, sem transformar o arquivo em logica de negocio complexa.
- `__tests__/`: cobertura focada em comportamento real da jornada e regressao dos estados criticos.

## Sequenciamento recomendado
1. Refinar shell de entrada e hierarquia da jornada publica.
2. Revisar conteudo, ordem e interacao do intake mantendo o contrato de respostas.
3. Ajustar a transicao e a continuidade perceptiva entre intake, chat e encerramento.
4. Fechar acessibilidade, cobertura de estados e prontidao para demo.

## Aprendizados e orientacoes gerais
- O epico 01 ja provou a viabilidade tecnica do fluxo; agora a principal pergunta nao e "funciona?", e sim "a experiencia comunica seguranca e clareza?".
- Como o produto opera em contexto sensivel, linguagem e ritmo importam tanto quanto layout.
- O intake atual ja e curto o suficiente para ser util; a prioridade e melhorar sua calibragem, nao expandi-lo.
- Uma boa entrega deste epico deve tornar a jornada facil de demonstrar sem depender de explicacao verbal para compensar problemas de UX.

## Sinais de que o epico esta bem resolvido
- A pessoa usuaria entende rapidamente o que vai acontecer, por que o intake existe e o que esperar da conversa.
- O fluxo nao parece um conjunto de telas separadas, e sim uma unica experiencia continua.
- Erros, loading e encerramento estao claros sem soar frios, tecnicos ou intrusivos.
- Outra IA consegue continuar a evolucao da jornada publica lendo este arquivo e as tasks do epico sem depender de contexto adicional.

## Aprendizados adquiridos durante a implementacao

### Auto-greeting como ponte entre intake e chat
- Enviar uma mensagem programatica oculta (`role: 'user'`) no mount do `ChatContainer` elimina a necessidade de a pessoa iniciar a conversa manualmente.
- A saudacao e filtrada do render (`messages.slice(1)`), de modo que apenas a resposta da assistente aparece.
- A saudacao de bootstrap nao pode entrar em `chat_history` persistido nem aparecer na visao admin; antes de salvar, o historico precisa ser saneado para refletir apenas a conversa visivel e real.
- Essa abordagem preserva o contrato existente da rota `/api/chat` (que espera `messages[]` com pelo menos uma mensagem) sem criar endpoint separado.
- Se a rota falhar no primeiro request, a experiencia pode parecer vazia — seria util cobrir esse cenario com retry automatico no futuro.

### Persistencia com retry
- O padrao de guardar `pendingMessages` em `useRef` e expor um `handleRetry` que re-executa `persistSession` com os mesmos dados e simples e robusto.
- O ref e preferivel a estado porque nao queremos re-render ao atribuir; o valor so e usado no momento do retry.
- Em fluxos com bootstrap automatico, persistir sem uma mensagem real da usuaria produz historico enganoso; nesses casos, o encerramento deve seguir sem save ou com uma mensagem final que nao alegue persistencia.

### Cleanup explicito no RTL v16
- `@testing-library/react` v16 nao faz cleanup automatico entre testes no Vitest. Sem `afterEach(cleanup)`, queries como `getByLabelText` ou `getByText` podem encontrar elementos de renders anteriores.
- Registrar `afterEach(cleanup)` em cada `describe` que usa `render` resolve o problema de forma previsivel.

### Erro do chat: mensagem fixa vs. propagada
- Propagar `error.message` do servidor para o usuario pode expor detalhes tecnicos ou internos. A decisao foi usar uma mensagem fixa e amigavel ("Nao foi possivel enviar a mensagem. Verifique sua conexao e tente novamente.").
- Se no futuro houver tipos de erro diferenciados (rate limit, moderacao), a mensagem pode ser condicional, mas sem expor stack traces.

### Validacao de historico persistido
- O contrato de `chat_history` salvo deve aceitar apenas mensagens `user` e `assistant`. Mensagens `system` ou qualquer conteudo interno de bootstrap precisam ser rejeitados ou filtrados antes da persistencia.
- Essa regra e importante porque a visao admin hoje renderiza o historico bruto; qualquer vazamento nessa borda vira contaminacao direta de revisao humana.

### Recurso de crise no encerramento
- O Ligue 180 e o recurso padrao de apoio a mulher no Brasil. Incluir na tela de done e coerente com o proposito do produto sem soar intrusivo.
- A formulacao deve ser discreta e informativa, nao uma ordem. "Se precisar de apoio, a Central de Atendimento a Mulher esta disponivel pelo 180" funciona melhor do que imperativos.

### Radiogroup e focus-visible
- Wrapping das opcoes em `role="radiogroup"` com `aria-label` permite que leitores de tela identifiquem cada grupo de opcoes como uma unidade semantica.
- `focus-visible:ring-2` nos botoes de opcao garante feedback visual durante navegacao por teclado sem afetar interacao por mouse.