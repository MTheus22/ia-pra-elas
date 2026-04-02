# Epic 01 - Progress

## Status geral
- Estado atual: concluido
- Ultima atualizacao: 2026-04-02
- Objetivo operacional: fechar a fundacao tecnica do MVP antes de expandir comportamento, refinamento visual e operacao administrativa.

## Ja existe no repositorio
- Projeto Next.js App Router com TypeScript e Tailwind configurados.
- Scripts npm iniciais para desenvolvimento local e operacao do Supabase.
- Migration inicial da tabela `sessions` com indices e RLS basicos.
- Clientes Supabase separados para browser, server e admin, com documentacao de responsabilidade.
- Home publica placeholder com descricao tecnica do projeto.
- Tipos centrais de dominio em `lib/types/`: `IntakeAnswers`, `ChatMessage`, `Session`, `CreateSessionPayload`, `CreateSessionResult`.
- Validacoes Zod centralizadas em `lib/validations.ts` para intake, mensagem e payload de sessao.
- Camada de acesso a dados em `lib/db/sessions.ts` com funcoes de dominio: `createSession`, `listSessions`, `getSession`, `markSessionReviewed`.
- Estrutura de pastas definida para `components/ui`, `components/chat`, `components/form` e `lib/ai`.
- Dependencias `ai` e `@ai-sdk/google` instaladas para streaming provider-agnostic via adaptador.
- Contrato de chat definido em `lib/types/api.ts` com `ChatRequestPayload` e resposta de erro generica.
- Prompt builder em `lib/ai/prompt-builder.ts` transformando `form_data` em contexto oculto do sistema.
- Interface provider-agnostic em `lib/ai/provider.ts` e factory em `lib/ai/factory.ts`.
- Adaptador Google em `lib/ai/providers/google.ts`, isolando detalhes do Vercel AI SDK e do provider.
- Rota `app/api/chat/route.ts` com streaming, validacao de payload, protecao contra `system` message vinda do cliente e resposta de erro minima.
- Rota `app/api/sessions/route.ts` com persistencia final explicita, sem depender de estado implicito do cliente.
- Contrato minimo de ambiente para IA em `.env.example` e `lib/env.ts` (`AI_PROVIDER`, `AI_MODEL`, `GOOGLE_GENERATIVE_AI_API_KEY`).

- Componentes dedicados para formulario (`IntakeForm`), chat (`ChatMessage`, `ChatInput`, `ChatContainer`) e orquestrador de fluxo (`SessionFlow`).
- shadcn/ui inicializado com estilo `base-nova`, componentes `card`, `label`, `textarea`, `badge`, `scroll-area`, `separator`, `skeleton`, `button`.
- Pagina `app/admin/page.tsx` (Server Component) para revisao das sessoes, com componente `SessionList` expandivel.
- Fluxo publico integrado: intake form -> chat com streaming -> persistencia final da sessao via `POST /api/sessions`.
- Tema escuro acolhedor com cores oklch (primary rose, fundo suave com matiz violeta).
- Paginas `app/not-found.tsx` e `app/global-error.tsx` para cobertura de estados de erro.
- Tailwind CSS v4 com `@tailwindcss/postcss`, `@theme inline` e `@source` directives.
- Suite de testes com vitest + React Testing Library: 46 testes passando (validacoes, prompt-builder, intake-questions, IntakeForm, ChatMessage, ChatInput, SessionList, ScrollArea).

## Sequencia de execucao recomendada
1. ~~Concluir [task-01-base-tecnica-e-contratos.md](task-01-base-tecnica-e-contratos.md)~~ concluida
2. ~~Concluir [task-02-persistencia-anonima-e-acesso-a-dados.md](task-02-persistencia-anonima-e-acesso-a-dados.md)~~ concluida
3. ~~Concluir [task-03-camada-de-ia-e-rotas-de-chat.md](task-03-camada-de-ia-e-rotas-de-chat.md)~~ concluida
4. ~~Concluir [task-04-fluxo-publico-inicial-e-revisao-admin.md](task-04-fluxo-publico-inicial-e-revisao-admin.md)~~ concluida

## Decisoes tomadas durante task-01 e task-02
- Tipos de dominio ficam em `lib/types/` com barrel export via `index.ts`. Modulos separados por entidade: intake, message, session.
- Validacoes Zod ficam em `lib/validations.ts`, ponto unico reutilizavel entre cliente e servidor.
- `IntakeAnswers` definido como `Record<string, string>` para acomodar Likert, Sim/Nao e formatos futuros sem rigidez.
- `createSession` gera UUID no servidor antes do insert para evitar necessidade de SELECT policy no anon (o insert via RLS anon nao retorna dados).
- A camada de acesso a dados (`lib/db/sessions.ts`) encapsula queries e decide internamente qual cliente Supabase usar: server client (anon) para escrita publica, admin client (service_role) para leitura e atualizacao administrativa.
- Mensagens de erro no data layer sao genericas, sem expor detalhes de infraestrutura ou dados sensiveis.
- Migration existente revisada e considerada suficiente; nenhuma alteracao de schema necessaria.
- Correcao de tipos implicitos `any` no server client Supabase (parametros de cookies).

## Decisoes tomadas durante task-03
- O contrato da rota de chat recebe apenas `form_data` e `messages`; mensagens `system` do cliente sao rejeitadas para manter o prompt sob controle do servidor.
- A ultima mensagem do payload de chat precisa ser do usuario para manter previsibilidade do fluxo de streaming.
- O prompt do assistente fica centralizado fora da UI, em modulo proprio, e incorpora regras de seguranca do produto junto com o intake serializado como contexto oculto.
- A rota `app/api/chat/route.ts` conhece apenas a interface `ChatProvider`; detalhes do Google e do AI SDK ficam concentrados no adaptador.
- A persistencia final continua separada do streaming: `app/api/chat` conversa com o modelo, `app/api/sessions` fecha a sessao validada e persiste no banco.
- O contrato de ambiente para IA foi explicitado com defaults pequenos e estaveis: `AI_PROVIDER=google` e `AI_MODEL=gemini-2.5-flash`.
- Mensagens de erro permanecem curtas e genericas para nao expor infraestrutura nem dados sensiveis.

## Decisoes tomadas durante task-04
- shadcn/ui inicializado com estilo `base-nova` (usa `@base-ui/react`, nao Radix) por ser o default atual do CLI.
- Tailwind CSS migrado de v3 para v4: `@tailwindcss/postcss` no PostCSS, `@theme inline` e `@source` no CSS, sem `tailwind.config.ts` ativo.
- Opcoes do formulario de intake usam `<button role="radio">` em vez de `<input type="radio">` por compatibilidade com jsdom + React 19 em testes.
- Tema visual escuro unico com oklch: fundo violeta suave (`280`), primary rose (`350`), sem light mode por ora.
- `ChatContainer` faz streaming manual via `fetch` + `ReadableStream`, sem hook `useChat` do AI SDK, para manter controle sobre abort e scroll.
- `SessionFlow` orquestra o fluxo como maquina de estado simples (`intake -> chat -> done`), mantendo logica de dominio fora dos componentes filhos.
- Testes de componentes usam `container.querySelector` em vez de `screen.getAllByRole` quando base-ui renderiza DOM duplicado ou `screen` pega elementos de renders anteriores.
- Suite de testes: vitest + React Testing Library + jsdom, com 46 testes cobrindo validacoes, prompt-builder, intake-questions, IntakeForm, ChatMessage, ChatInput, SessionList e ScrollArea.

## Validacao atual
- `npm run typecheck` passa sem erros.
- `npm test` passa com 46 testes em 8 arquivos.
- `npm run build` passa com sucesso quando o ambiente nao fixa `NODE_ENV=development`; o problema anterior vinha da configuracao global do `mise`, nao das tasks do epico.

## Riscos e atencoes
- O schema inicial ja atende o nucleo do MVP; expandir cedo demais pode aumentar acoplamento sem beneficio real.
- Como o projeto lida com dados sensiveis, logs e mensagens de erro precisam continuar minimalistas.
- Evitar configurar `NODE_ENV` globalmente no ambiente local; em Next.js isso interfere no comportamento esperado de `dev`, `test` e `build`.

## Decisoes registradas
- O projeto segue com npm como gerenciador principal.
- O banco continua orientado a sessoes anonimas, sem PII.
- A fundacao deve permanecer provider-agnostic na camada de IA.
- O epico 01 deve entregar base utilizavel, nao arquitetura superdimensionada.

## Como atualizar este arquivo
- Registrar o que foi concluido de fato, sem marcar entregas parciais como prontas.
- Atualizar riscos quando surgirem bloqueios reais de dependencia, schema ou integracao.
- Manter este arquivo curto e operacional para servir de handoff entre iteracoes.