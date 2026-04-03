# Epic 04 - Registro anonimo e revisao posterior

## Grande objetivo
Garantir que formulario e conversa sejam salvos de forma anonima, estruturada e recuperavel, permitindo revisao posterior por uma pessoa especialista em uma interface simples e suficiente para o MVP.

## Resultado esperado
- Sessao armazenada com intake e historico de mensagens.
- Modelo de dados simples, consistente e adequado ao contexto sensivel.
- Visao administrativa enxuta para consulta e acompanhamento manual.

## Em escopo
- Estrutura de dados da sessao.
- Fluxo de salvamento do intake e do chat.
- Listagem e leitura de sessoes para revisao posterior.
- Sinalizacao basica de status de revisao.

## Fora de escopo
- CRM, workflow operacional complexo ou automacoes de backoffice.
- Ferramentas avancadas de analise, filtros sofisticados ou dashboards executivos.
- Qualquer dado de identificacao pessoal ou correlacao com identidade real.

## Diretrizes gerais
- Persistir somente o necessario para a finalidade do MVP.
- Favorecer estruturas simples e auditaveis.
- A revisao administrativa deve ser clara e util sem exigir treinamento extenso.
- O desenho do dado deve facilitar entendimento por outra IA ou por revisores humanos.

## Dependencias e interfaces
- Recebe dados do intake e do chat.
- Precisa respeitar os limites definidos no epico de seguranca e privacidade.
- Deve estar pronto para um ambiente temporario, mas sem comprometer legibilidade e integridade do registro.

## Observacoes de contexto
- O objetivo principal do armazenamento e apoiar revisao humana posterior, nao operacao transacional continua.
- Como o uso sera temporario, o valor esta em confiabilidade e simplicidade de recuperacao.

## Relacao com o objetivo do produto
- Este epico fecha a utilidade operacional do MVP: sem registro confiavel e leitura posterior, a jornada de intake + chat vira apenas uma experiencia efemera.
- O valor do dado aqui nao esta em analytics, score ou automacao, e sim em preservar contexto suficiente para que uma pessoa especialista compreenda o que foi respondido e conversado.
- O epico tambem protege uma fronteira sensivel do produto: o que foi visivel para a usuaria, o que foi salvo para revisao e o que permaneceu apenas como contexto interno precisam continuar separados.

## Leitura do estado atual do repositorio
- Ja existe a tabela `sessions` em migration versionada com `id`, `created_at`, `form_data`, `chat_history` e `is_reviewed`, alem de checks JSONB, indices por data/status e RLS habilitado.
- Ja existe rota `app/api/sessions/route.ts` para persistencia explicita da sessao ao final da conversa, com validacao Zod e respostas de erro curtas.
- Ja existe camada de acesso a dados em `lib/db/sessions.ts` com funcoes `createSession`, `listSessions`, `getSession` e `markSessionReviewed`.
- Ja existe separacao entre cliente Supabase de escrita publica anonima e cliente administrativo com `service_role`, o que deixa a fronteira de acesso bem definida.
- Ja existe tela administrativa em `app/admin/page.tsx` com `SessionList` expandivel para visualizar intake, historico e status de revisao.
- Ja existe fluxo administrativo funcional para marcar sessao como revisada a partir da UI, com rota dedicada, atualizacao otimista e feedback de erro inline.
- Ja existe saneamento do historico antes da persistencia, impedindo que mensagens `system` ou bootstrap oculto contaminem `chat_history` salvo.
- Ja existe cobertura de validacao do payload de sessao e cobertura de componente do fluxo publico garantindo tentativa de persistencia ao encerrar conversa.
- Ja existe cobertura de integracao dedicada para `app/api/sessions/route.ts` e `app/api/sessions/[id]/review/route.ts`.
- Ja existe validacao real da semantica persistida em Supabase local no data layer de sessoes, cobrindo insert anonimo, defaults, leitura administrativa e atualizacao de revisao.
- Ainda nao existe consolidacao especifica deste epico em documentos de task/progress, entao parte importante do trabalho ja foi feita no codigo, mas ainda nao foi organizada como trilha operacional propria.

## O que este epico deve consolidar
- Contrato de sessao persistida que reflita apenas dados publicos e relevantes para revisao humana.
- Fluxo de salvamento anonimo previsivel, separado do streaming e resistente a historicos inconsistentes.
- Leitura administrativa simples, suficiente para consulta manual, com status de revisao utilizavel no MVP.
- Criterios minimos de seguranca, validacao e operacao para que persistencia e revisao nao dependam de inferencia informal do codigo.

## Principios obrigatorios de implementacao
- Persistir apenas intake e conversa visivel relevantes para revisao; nunca salvar prompt, mensagens `system` ou artefatos internos de bootstrap.
- Tratar `chat_history` como registro de troca real entre usuaria e assistente, nao como dump tecnico do fluxo.
- Manter escrita publica anonima no menor nivel de privilegio possivel e restringir leitura administrativa ao contexto apropriado.
- Nao introduzir PII, correlação com identidade real, trilhas invasivas de auditoria ou metadados sem uso claro no MVP.
- Preservar mensagens de erro curtas, calmas e sem detalhes de infraestrutura.
- Priorizar clareza de revisao humana sobre conveniencias de implementacao ou abstrações prematuras.

## Fronteiras esperadas deste epico
- `supabase/migrations/`: fonte de verdade do schema, checks e policies da entidade `sessions`.
- `lib/types/` e `lib/validations.ts`: contrato do payload persistido e regras de integridade do historico salvo.
- `lib/db/sessions.ts`: acesso orientado ao dominio para escrita publica e leitura administrativa.
- `app/api/sessions/route.ts`: borda HTTP explicita para persistencia final da sessao.
- `app/admin/page.tsx` e `components/admin/`: consulta, leitura e sinalizacao de revisao de forma simples.
- `__tests__/` e `__tests__/integration/`: protecao contra regressao em contrato, saneamento e comportamento de persistencia.

## Sequenciamento recomendado
1. Consolidar modelo de sessao e contratos de persistencia.
2. Fechar fluxo de salvamento anonimo e integridade do historico salvo.
3. Evoluir leitura administrativa e sinalizacao de revisao para uso manual real.
4. Ampliar validacao e seguranca operacional da persistencia e da revisao.

## Aprendizados e orientacoes gerais
- A principal sutileza deste epico nao e salvar JSON, e decidir corretamente o que pode virar registro permanente sem contaminar a revisao humana.
- Como o bootstrap do chat e tecnico e invisivel, ele precisa continuar sendo tratado como excecao de dominio em validacao, persistencia e testes.
- O schema atual ja e suficiente para o MVP; o maior risco neste momento esta mais em semantica do historico, fluxo administrativo incompleto e falta de cobertura dedicada do que em falta de colunas.
- `is_reviewed` so gera valor real quando a interface administrativa consegue usar esse estado de forma operacional; enquanto ele existir apenas no banco e no badge, a capacidade fica incompleta.
- Neste produto, revisar depois e parte da proposta, nao apenas backoffice opcional. Por isso, legibilidade do registro importa tanto quanto sua gravacao correta.

## Sinais de que o epico esta bem resolvido
- Outra IA consegue identificar rapidamente onde ajustar schema, validacao, persistencia e revisao sem misturar essas responsabilidades.
- O historico salvo reflete somente a conversa visivel e real, sem vazamentos de contexto interno.
- A equipe consegue listar, abrir e acompanhar sessoes com clareza suficiente para revisao manual do MVP.
- Persistencia e leitura administrativa possuem cobertura suficiente para evitar regressao silenciosa nas fronteiras mais sensiveis.

## Aprendizados consolidados durante a implementacao

### Sobre o fluxo de revisao administrativa
- O botao "Marcar como revisada" so aparece dentro do detalhe expandido de sessoes pendentes. Essa decisao evita cliques acidentais e reforça que a revisao so acontece apos leitura real do conteudo.
- O estado de revisao e gerenciado localmente no componente com atualização otimista via `Set<string>`. Isso evita recarregar a pagina inteira e mantém a resposta da interface imediata.
- A rota `PATCH /api/sessions/[id]/review` valida o formato UUID antes de delegar ao data layer. Isso impede chamadas desnecessárias ao banco com identificadores malformados.
- O feedback de erro na marcação de revisão é inline e não bloqueia a interface. A sessão continua visível para retry.

### Sobre testes de integração de rotas
- O padrão adotado para testar route handlers do Next.js é: mock do data layer via `vi.mock`, importação dinâmica do módulo da rota (`await import`), e invocação direta de `POST(request)` ou `PATCH(request, { params })`.
- Para rotas com parâmetros dinâmicos (`[id]`), o segundo argumento do handler recebe `{ params: Promise.resolve({ id }) }` no App Router atual.
- Mock de `next/headers` é necessário para rotas que usam `createSupabaseServerClient` (que depende de `cookies()`), mas não para rotas que usam apenas o admin client.
- Campos extras no payload devem ser ignorados silenciosamente pelo Zod (comportamento padrão de `z.object` sem `.strict()`), e isso foi validado explicitamente em teste.

### Sobre a separação entre capacidade e operabilidade
- A principal lição deste épico é que ter a função `markSessionReviewed` no data layer não equivale a ter revisão operável. O valor real só surge quando a interface conecta dado, ação e feedback em um fluxo fechado.
- Expor o filtro de revisão na própria URL (`/admin`, `/admin?reviewed=false`, `/admin?reviewed=true`) mantém o App Router simples, preserva a página como Server Component e evita duplicar estado de filtro no cliente sem necessidade.
- Quando o filtro vive em `searchParams`, o empty state também precisa refletir o recorte ativo; caso contrário, a UI parece vazia por erro e não por ausência real de sessões naquele status.

### Sobre cobertura e riscos residuais
- A cobertura atual protege a borda HTTP, a lógica de validacao e a semantica persistida principal em Supabase local. Regressões em RLS, checks ou defaults relevantes agora tendem a aparecer no data layer, desde que o stack local esteja disponível na execução.
- A rota admin não possui camada de autenticação. Isso é aceitável para demo, mas deve ser tratada como prioridade se o produto evoluir para uso real.

### Sobre integracao real com Supabase local
- A validacao mais valiosa deste epico fica no data layer, nao no route handler: e ali que se prova de verdade a combinacao entre cliente anonimo, policies RLS, defaults do schema e leitura administrativa por `service_role`.
- No stack local atual, tentativa de `select` com cliente publico anonimo sobre `public.sessions` nao retorna erro explicito; retorna `200` com lista vazia. O teste precisa afirmar esse comportamento real em vez de assumir negacao por excecao.
- Para a suite ser autossuficiente, as envs de teste podem cair para o URL local (`http://127.0.0.1:54321`) e para as chaves locais do CLI quando nao vierem do shell. Isso evita falso negativo por falta de export manual em ambiente de desenvolvimento.
- Limpeza de dados de integracao deve acontecer por `id` via cliente administrativo apos cada teste. Evitar truncates ou contagens globais reduz risco de interferencia com outras sessoes locais e mantem a suite segura para ambiente compartilhado de demo.
- `getSession` retornar `null` para id inexistente merece protecao explicita: para a operacao admin, ausencia de registro e um resultado de dominio valido, nao uma falha de infraestrutura.