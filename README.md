# IA para Elas

MVP web para acolhimento inicial e conversa assistida por IA em um contexto sensível. A aplicação coleta respostas anônimas de intake, inicia uma conversa com streaming e registra a sessão para revisão posterior.

## Visão geral

- Fluxo público em duas etapas: intake breve e conversa com IA.
- Persistência anônima de `form_data` e `chat_history` em Supabase/Postgres.
- Revisão simples em `/admin` para leitura posterior das sessões.
- Foco em clareza, privacidade e arquitetura modular.

## Stack principal

- Next.js App Router
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui
- Vercel AI SDK + Google Gemini em camada provider-agnostic
- Supabase/Postgres
- Vitest + Testing Library

## Começo rápido

Pré-requisitos:

- Node.js 22
- npm
- Supabase local disponível via `npx supabase`

Instalação:

```bash
npm install
```

Ambiente:

1. Use [`.env.example`](.env.example) como referência.
2. Configure a URL e as chaves do Supabase local.
3. Configure a chave do provider de IA.

Rodando localmente:

```bash
npm run supabase:start
npm run dev
```

Aplicação:

- Pública: `http://localhost:3000`
- Admin: `http://localhost:3000/admin`

## Comandos úteis

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm test
npm run test:integration
npm run supabase:start
npm run supabase:stop
npm run supabase:reset
npm run supabase:status
```

## Estrutura resumida

- [app](app): rotas App Router, páginas e route handlers
- [components](components): UI, intake, chat e admin
- [lib](lib): validações, IA, acesso a dados, clientes Supabase e tipos
- [supabase/migrations](supabase/migrations): schema e policies do banco
- [__tests__](__tests__): integração
- [specs](specs): contexto, decisões e progresso por épico

## Referências

- [docs/ONBOARDING.md](docs/ONBOARDING.md): guia técnico para desenvolvimento
- [CONTEX.md](CONTEX.md): visão do produto e objetivos do MVP
- [AGENTS.md](AGENTS.md): mapa operacional do repositório
- [.github/copilot-instructions.md](.github/copilot-instructions.md): regras de arquitetura, segurança e stack
- [specs/epic-01/progress.md](specs/epic-01/progress.md): base técnica consolidada

## Princípios do projeto

- Não coletar PII.
- Não persistir mensagens `system` nem contexto oculto no `chat_history`.
- Manter a camada de IA desacoplada do provider.
- Favorecer simplicidade, legibilidade e evolução segura do MVP.