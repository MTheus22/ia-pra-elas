# Epic 01 - Fundacao do MVP e arquitetura de entrega

## Grande objetivo
Estabelecer a base tecnica e estrutural do MVP para que o produto possa evoluir com baixo acoplamento entre interface, logica de IA, persistencia e operacao. Este epico existe para evitar que a demo cresca de forma improvisada e dificulte ajustes rapidos antes da palestra.

## Resultado esperado
- Aplicacao organizada em camadas claras, com fronteiras simples entre UI, API, IA e dados.
- Configuracao minima para desenvolvimento local, deploy temporario e manutencao curta.
- Convencoes de tipos, fluxo de dados e responsabilidades tecnicas bem definidas.

## Em escopo
- Estrutura base do projeto Next.js App Router.
- Contratos de dados principais para intake, mensagens e sessao.
- Organizacao de rotas, modulos e providers de forma provider-agnostic.
- Preparacao para streaming, persistencia anonima e revisao posterior.

## Fora de escopo
- Otimizacoes profundas para escala de longo prazo.
- Multi-tenant, internacionalizacao complexa ou suporte a multiplos ambientes permanentes.
- Arquitetura pensada para operacao continua de produto online.

## Diretrizes gerais
- Favorecer simplicidade, clareza e baixo acoplamento.
- Decisoes tecnicas devem servir ao contexto de MVP sensivel, nao a uma plataforma generica.
- Toda escolha deve facilitar substituicao futura de provedor de IA, ajustes de UX e refinamento de persistencia.
- O projeto deve permanecer facil de explicar e modificar por outra IA ou por um time pequeno em handoff rapido.

## Dependencias e interfaces
- Serve de base para todos os demais epicos.
- Deve deixar claro como intake, chat, armazenamento e revisao se conectam sem expor detalhes desnecessarios.

## Observacoes de contexto
- O ambiente de uso e controlado e temporario, durante uma palestra.
- O deploy existe para viabilizar a experiencia e a coleta do experimento, nao como operacao permanente.

## Relacao com o objetivo do produto
- Este epico traduz o CONTEX geral em fundacoes tecnicas minimas para intake anonimo, chat com streaming e revisao posterior.
- O foco nao e entregar toda a experiencia final, e sim criar os contratos e a estrutura que permitam aos proximos epicos evoluir sem retrabalho grande.
- Toda decisao deste epico deve proteger tres propriedades: anonimato, simplicidade operacional e capacidade de troca futura de provedor ou implementacao.

## Leitura do estado atual do repositorio
- A base do projeto ja existe em Next.js App Router com TypeScript, Tailwind e configuracao inicial de scripts via npm.
- Ja existe uma migration inicial da tabela `sessions`, com `form_data`, `chat_history`, `is_reviewed`, indices e politicas RLS basicas.
- Ja existem factories separadas para cliente Supabase de browser, server e admin, o que indica uma boa direcao de fronteira de acesso a dados.
- A interface publica ainda esta em estado de placeholder e nao representa o fluxo real de intake + chat.
- Ainda nao existem rotas `app/api/chat`, `app/api/sessions` nem `app/admin/page.tsx`.
- Ainda nao existe camada dedicada para tipos centrais, prompt builder, contratos de IA ou repositorio de sessoes.
- Ainda nao ha dependencia instalada para Vercel AI SDK ou provedor de modelo.

## O que este epico deve consolidar
- Estrutura de pastas e modulos coerente com App Router e com separacao clara entre componentes de interface, logica de IA e acesso a dados.
- Contratos TypeScript para intake, mensagens, sessoes e payloads de rotas.
- Fronteira provider-agnostic para a camada de IA, evitando acoplamento direto entre UI, route handler e um provedor especifico.
- Fluxo de persistencia anonima com responsabilidade explicita sobre quem escreve sessoes, quem le sessoes e em que contexto cada cliente Supabase pode ser usado.
- Ponto de partida para a UI publica e para a visao administrativa, sem endurecer prematuramente detalhes visuais ou operacionais.

## Principios obrigatorios de implementacao
- Nao coletar PII, nem abrir espaco em contratos ou formulos para campos pessoais por conveniencia.
- Tratar formulario, mensagens e historico como dados sensiveis; evitar logs, mensagens de erro verbosas ou telemetry desnecessaria.
- Manter componentes client apenas onde houver interatividade real; preferir Server Components por padrao nas rotas App Router.
- Preservar a possibilidade de trocar o provedor do modelo sem reescrever a interface publica ou os contratos principais.
- Preferir composicao simples e arquivos pequenos a camadas abstratas excessivas.

## Fronteiras arquiteturais esperadas
- `app/`: rotas, layouts e route handlers. Deve orquestrar requests e composicao de pagina, nao centralizar regra de negocio complexa.
- `components/`: elementos de interface reutilizaveis, organizados por dominio de uso.
- `lib/ai`: contratos, prompt builder e adaptadores da camada de IA.
- `lib/supabase` ou `lib/db`: factories e funcoes de acesso a dados com responsabilidade explicita.
- `lib/types`: tipos compartilhados entre UI, API e persistencia, sem dependencia circular com componentes.

## Sequenciamento recomendado
1. Fechar contratos centrais e estrutura de pastas antes de expandir a UI.
2. Consolidar persistencia anonima e acesso a dados antes de abrir fluxo completo de chat.
3. Criar a camada de IA e o route handler de streaming com interface desacoplada.
4. Implementar a experiencia inicial da interface e a revisao administrativa em cima dos contratos ja definidos.

## Aprendizados e orientacoes gerais
- O repositorio ja sugere uma direcao local-first com Supabase local e migrations versionadas; aproveitar isso em vez de criar caminhos paralelos.
- Como o ambiente e de demo controlada, autenticacao sofisticada, multiambiente e observabilidade extensa devem ficar fora deste epico.
- A migration inicial ja cobre o nucleo da entidade `sessions`; evolucoes adicionais so devem acontecer se houver necessidade clara de contrato, nao por antecipacao.
- O placeholder atual da home serve apenas como marco tecnico. A partir deste epico, o criterio passa a ser fluxo utilizavel, nao pagina institucional.

## Sinais de que o epico esta bem resolvido
- Outra IA consegue abrir o repositorio e entender rapidamente onde implementar UI, IA, dados e revisao administrativa.
- Os payloads principais estao definidos e reutilizados sem duplicacao arbitraria de tipos.
- A primeira implementacao do chat e da persistencia pode ser feita sem discutir novamente estrutura de pastas ou responsabilidades basicas.
- O produto permanece simples de explicar, modificar e demonstrar.