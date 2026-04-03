# Onboarding

## Objetivo

Este documento é o ponto de entrada para quem vai desenvolver no repositório. O foco aqui é operação prática: stack, estrutura, comandos, ferramentas disponíveis e convenções importantes.

## Visão rápida do produto

O projeto implementa um fluxo anônimo de acolhimento:

1. A usuária responde um intake breve.
2. A aplicação inicia uma conversa com streaming usando o intake como contexto oculto.
3. A sessão é persistida anonimamente para revisão posterior.
4. A área admin permite listar, abrir e marcar sessões como revisadas.

Restrições centrais:

- Não coletar PII.
- Não exibir nem persistir mensagens `system`.
- Não deixar detalhes de provider vazarem para a UI.
- Manter o tom da experiência calmo, claro e não invasivo.

## Pré-requisitos

- Node.js 22
- npm
- Python 3.12 para tooling local
- `mise` disponível no ambiente, sem fixar `NODE_ENV` globalmente
- Supabase CLI via `npx supabase ...`

Observações importantes:

- Este repositório usa npm como gerenciador principal.
- Não reintroduza Yarn no projeto raiz.
- Para operações manuais de Supabase, prefira `npx supabase ...` em vez de assumir o binário global.

## Setup local

Instalação:

```bash
npm install
```

Variáveis de ambiente mínimas, com base em [`.env.example`](../.env.example):

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-local-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-local-service-role-key
AI_PROVIDER=google
AI_MODEL=gemini-2.5-flash
GOOGLE_GENERATIVE_AI_API_KEY=your-google-api-key
```

Suba o stack local:

```bash
npm run supabase:start
```

Rode a aplicação:

```bash
npm run dev
```

Validações frequentes:

```bash
npm run typecheck
npm test
npm run test:integration
npm run build
```

## Stack e decisões técnicas

Camada de aplicação:

- Next.js 15 com App Router
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui com preset `base-nova`

Camada de IA:

- Vercel AI SDK para streaming
- `@ai-sdk/google` como provider atual
- abstração provider-agnostic em [lib/ai](../lib/ai)

Camada de dados:

- Supabase/Postgres
- schema de verdade em [supabase/migrations](../supabase/migrations)
- clientes separados para browser, server e admin em [lib/supabase](../lib/supabase)

Qualidade:

- Vitest
- Testing Library
- MSW para cenários de rede quando necessário

## Estrutura do repositório

### Rotas e páginas

- [app/page.tsx](../app/page.tsx): entrada pública, delega para o fluxo principal
- [app/admin/page.tsx](../app/admin/page.tsx): revisão administrativa
- [app/api/chat/route.ts](../app/api/chat/route.ts): endpoint de chat com streaming
- [app/api/sessions/route.ts](../app/api/sessions/route.ts): persistência final da sessão
- [app/api/sessions/[id]/review/route.ts](../app/api/sessions/%5Bid%5D/review/route.ts): marcação administrativa de revisão

### Componentes

- [components/session-flow.tsx](../components/session-flow.tsx): orquestra welcome, intake, chat e encerramento
- [components/form](../components/form): formulário de intake
- [components/chat](../components/chat): UI de conversa e streaming
- [components/admin](../components/admin): leitura administrativa das sessões
- [components/ui](../components/ui): primitives de interface

### Domínio e infraestrutura

- [lib/validations.ts](../lib/validations.ts): contratos Zod
- [lib/ai](../lib/ai): prompt builder, provider, factory, streaming e contrato conversacional
- [lib/db/sessions.ts](../lib/db/sessions.ts): acesso a dados de sessões
- [lib/types](../lib/types): tipos compartilhados
- [lib/supabase](../lib/supabase): clientes Supabase por contexto

### Banco e especificação

- [supabase/migrations/20260402000000_init_sessions.sql](../supabase/migrations/20260402000000_init_sessions.sql): schema inicial de `sessions`
- [specs](../specs): contexto, progresso e tasks por épico
- [CONTEX.md](../CONTEX.md): objetivo do produto e escopo do MVP

## Fluxos principais do sistema

### Fluxo público

1. A home renderiza [components/session-flow.tsx](../components/session-flow.tsx).
2. O intake coleta respostas anônimas.
3. O chat envia `form_data` e `messages` para [app/api/chat/route.ts](../app/api/chat/route.ts).
4. O servidor monta o prompt oculto e streama a resposta.
5. Ao encerrar, a UI envia o histórico visível para [app/api/sessions/route.ts](../app/api/sessions/route.ts).

### Fluxo de persistência

1. A validação bloqueia mensagens `system` e históricos inconsistentes.
2. [lib/db/sessions.ts](../lib/db/sessions.ts) usa cliente anon para inserir a sessão.
3. Leitura e atualização administrativas usam `service_role`.

### Fluxo administrativo

1. [app/admin/page.tsx](../app/admin/page.tsx) lista sessões em ordem decrescente.
2. [components/admin/session-list.tsx](../components/admin/session-list.tsx) expõe intake, histórico e status.
3. A ação de revisão chama a rota de `PATCH` dedicada.

## Convenções obrigatórias

- `chat_history` persistido deve refletir apenas a conversa visível.
- Nunca persista prompt interno, bootstrap oculto ou mensagens `system`.
- Não introduza coleta de nome, e-mail, IP ou qualquer PII.
- Mantenha a camada de IA desacoplada do provider.
- Corrija na causa raiz, não com atalhos espalhados pela UI.
- Não fixe `NODE_ENV` globalmente no repositório.

## Ferramentas disponíveis no workspace

### MCPs

Configuração em [`.vscode/mcp.json`](../.vscode/mcp.json).

- `idp-context7`: documentação atualizada de bibliotecas, SDKs, CLIs e serviços. Use para Next.js, React, Vercel AI SDK, Gemini, Supabase e dependências em geral.
- `idp-codegraphcontext`: análise estrutural do código da aplicação. Use para callers, callees, impacto de mudanças, rotas e navegação entre módulos.
- `idp-supabase`: inspeção do banco local, migrations, RLS, logs, advisors e queries SQL.

Regra prática de escolha:

- Context7 para API, sintaxe, configuração e mudança de versão.
- CGC para descobrir relações no código TypeScript/Next.js.
- Supabase MCP para schema, migrations, RLS e comportamento persistido.

Observação sobre CGC:

- CGC acelera navegação e análise, mas não é fonte de verdade para migrations, RLS ou semântica SQL.
- Para banco, leia migrations e use o Supabase MCP.

Observação sobre Supabase MCP:

- O endpoint configurado aponta para `http://127.0.0.1:54321/mcp`.
- Se o stack local não estiver no ar, a análise de banco e validações reais ficam limitadas.

### Agents

Definidos no índice de customização do workspace.

- `Explore`: exploração rápida e somente leitura do codebase.
- `QA`: validação de comportamento alterado, com foco em testes deste repositório.

Use `Explore` para descobrir impacto e localizar código. Use `QA` para checar risco de regressão e lacunas de teste após mudanças significativas.

### Skills

Skills relevantes já instaladas no workspace:

- `nextjs-app-router-patterns`: App Router, Server Components e route handlers
- `vercel-react-best-practices`: padrões de React e Next.js
- `shadcn`: composição e uso correto de shadcn/ui
- `frontend-design`: refinamento visual e direção de interface
- `web-design-guidelines`: revisão de acessibilidade e UX
- `supabase-postgres-best-practices`: schema, queries e decisões de Postgres/Supabase

Use uma skill quando o trabalho cair diretamente naquele domínio. Para perguntas de API ou comportamento de bibliotecas, prefira Context7.

## Instruções internas importantes

- [AGENTS.md](../AGENTS.md): visão operacional do repositório
- [.github/copilot-instructions.md](../.github/copilot-instructions.md): regras centrais de arquitetura, segurança e entrega
- [.github/instructions/cgc.instructions.md](../.github/instructions/cgc.instructions.md): quando usar CGC e quando não usar
- [.github/instructions/integration-test.instructions.md](../.github/instructions/integration-test.instructions.md): criação e atualização de testes de integração
- [.github/instructions/jest.instructions.md](../.github/instructions/jest.instructions.md): orientação para testes com Vitest e Testing Library

## Banco e Supabase

Tabela principal atual:

- `sessions`
  - `id`
  - `created_at`
  - `form_data`
  - `chat_history`
  - `is_reviewed`

Fonte de verdade do schema:

- [supabase/migrations/20260402000000_init_sessions.sql](../supabase/migrations/20260402000000_init_sessions.sql)

Scripts disponíveis:

```bash
npm run supabase:start
npm run supabase:stop
npm run supabase:reset
npm run supabase:status
npm run supabase:diff
npm run supabase:migration:new
```

## Testes e validação

Comandos principais:

```bash
npm run typecheck
npm test
npm run test:integration
```

Quando usar cada nível:

- Teste unitário para validação, helpers e contratos de domínio.
- Teste de componente para fluxos de UI e interação.
- Teste de integração para route handlers e persistência real.

Se a mudança tocar schema, RLS, queries ou semântica persistida, valide também contra Supabase local.

## Ordem de leitura recomendada

1. [README.md](../README.md)
2. [CONTEX.md](../CONTEX.md)
3. [AGENTS.md](../AGENTS.md)
4. [.github/copilot-instructions.md](../.github/copilot-instructions.md)
5. [specs/epic-01/progress.md](../specs/epic-01/progress.md)
6. [specs/epic-02/progress.md](../specs/epic-02/progress.md)
7. [specs/epic-03/progress.md](../specs/epic-03/progress.md)
8. [specs/epic-04/progress.md](../specs/epic-04/progress.md)

## Checklist para começar bem

1. Subir o Supabase local.
2. Conferir variáveis de ambiente.
3. Rodar `npm run typecheck` e `npm test`.
4. Ler as instruções centrais antes de mexer em rotas, banco ou testes.
5. Escolher a ferramenta certa para o problema: Context7, CGC ou Supabase MCP.