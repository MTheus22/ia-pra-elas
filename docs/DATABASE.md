# Banco de Dados

- Ultima atualizacao: 2026-04-03

## Objetivo

Este documento descreve o banco atual do projeto `ia-para-elas` com base em:

- migration versionada em `supabase/migrations/`
- estado atual do Supabase local via MCP
- uso real do schema pela camada de aplicacao

O foco deste banco hoje e simples: persistir sessoes anonimas de intake + chat para revisao posterior.

## Fonte de verdade

Considere como fonte de verdade, nesta ordem:

1. `supabase/migrations/`
2. Supabase MCP no ambiente local
3. camada de acesso a dados em `lib/db/`

Este documento e um resumo operacional. Quando houver divergencia, prevalecem a migration e o schema real do Supabase.

## Estado atual

No estado atual do projeto, o schema publico relevante da aplicacao contem uma tabela principal:

- `public.sessions`

Validacao confirmada via Supabase MCP:

- RLS habilitado em `public.sessions`
- 1 migration versionada aplicada: `20260402000000_init_sessions`
- extensao `pgcrypto` instalada e em uso para `gen_random_uuid()`

## Finalidade da tabela `sessions`

A tabela `sessions` guarda o registro anonimo de uma interacao completa:

- respostas do intake
- historico visivel da conversa
- status de revisao administrativa

Ela nao deve guardar:

- PII
- mensagens `system`
- prompt interno
- bootstrap oculto do chat
- artefatos tecnicos de streaming

## Schema atual

### Tabela: `public.sessions`

| Coluna | Tipo | Obrigatorio | Default | Descricao |
|--------|------|-------------|---------|-----------|
| `id` | `uuid` | sim | `gen_random_uuid()` | identificador da sessao |
| `created_at` | `timestamptz` | sim | `now()` | data de criacao |
| `form_data` | `jsonb` | sim | `'{}'::jsonb` | respostas anonimas do intake |
| `chat_history` | `jsonb` | sim | `'[]'::jsonb` | historico visivel de mensagens |
| `is_reviewed` | `boolean` | sim | `false` | status de revisao administrativa |

### Constraints

- `sessions_form_data_is_object`
  - garante que `form_data` seja um objeto JSON
- `sessions_chat_history_is_array`
  - garante que `chat_history` seja um array JSON

### Chave primaria

- `sessions_pkey` em `id`

### Indices

- `sessions_created_at_idx` em `created_at desc`
- `sessions_is_reviewed_created_at_idx` em `(is_reviewed, created_at desc)`

Esses indices existem para suportar a listagem administrativa por data e o filtro por status de revisao.

## Migration atual

Migration versionada:

- `supabase/migrations/20260402000000_init_sessions.sql`

Essa migration:

- cria a extensao `pgcrypto` se necessario
- cria a tabela `public.sessions`
- cria os indices de listagem e filtro
- habilita RLS
- cria policies para insert anonimo e leitura/atualizacao administrativa

## RLS e modelo de acesso

### Politicas atuais

`public.sessions` possui as seguintes policies:

- `Public can insert sessions`
  - comando: `INSERT`
  - role: `anon`
  - regra: `WITH CHECK (true)`

- `Service role can read sessions`
  - comando: `SELECT`
  - role: `service_role`
  - regra: `USING (true)`

- `Service role can update sessions`
  - comando: `UPDATE`
  - role: `service_role`
  - regra: `USING (true)` e `WITH CHECK (true)`

### Leitura pratica dessas policies

- escrita publica anonima e permitida
- leitura publica anonima nao e permitida
- atualizacao publica anonima nao e permitida
- leitura e atualizacao administrativas dependem de `service_role`

Esse desenho e coerente com o MVP atual:

- a usuaria publica precisa conseguir registrar a sessao sem autenticacao
- a revisao posterior fica restrita ao lado servidor

## Como a aplicacao usa o banco

### Escrita publica

Arquivo principal:

- `lib/db/sessions.ts`

Fluxo:

1. `POST /api/sessions` valida o payload.
2. `createSession()` gera um UUID no servidor.
3. a insercao usa `createSupabaseServerClient()` com anon key.
4. o insert grava `id`, `form_data` e `chat_history`.

Decisao importante:

- o UUID e gerado no servidor para devolver o identificador sem depender de `SELECT` apos o insert com role anon.

### Leitura administrativa

Arquivos principais:

- `lib/db/sessions.ts`
- `app/admin/page.tsx`

Fluxo:

- `listSessions()` usa `createSupabaseAdminClient()` com `service_role`
- a pagina admin lista sessoes em ordem decrescente de `created_at`
- a listagem pode filtrar por `is_reviewed`

### Atualizacao administrativa

Arquivos principais:

- `lib/db/sessions.ts`
- `app/api/sessions/[id]/review/route.ts`

Fluxo:

- `markSessionReviewed()` atualiza `is_reviewed = true`
- a rota de review valida UUID antes de chamar o data layer

## Contrato de dados no app

Tipos de dominio:

- `lib/types/session.ts`

Validacoes:

- `lib/validations.ts`

Regras importantes do contrato:

- `form_data` precisa ter ao menos uma resposta
- `chat_history` precisa ter ao menos uma mensagem
- `chat_history` nao pode conter mensagens `system`
- o historico precisa alternar entre `user` e `assistant`
- o historico salvo precisa refletir troca real entre usuaria e assistente

Essas regras ficam na aplicacao, complementando as constraints mais basicas do banco.

## Privacidade e limites do schema

O banco atual foi desenhado para minimizar risco e complexidade.

O que ele faz bem hoje:

- persiste apenas o necessario para revisao humana
- separa escrita publica de leitura administrativa
- nao exige autenticacao no fluxo publico

O que ele deliberadamente nao faz:

- nao modela identidade da usuaria
- nao guarda email, nome, telefone ou IP
- nao cria correlacao entre sessoes e pessoa real
- nao persiste contexto interno do prompt

## Extensoes relevantes

A inspecao do Supabase local mostra varias extensoes disponiveis no ambiente. Para este projeto, a extensao relevante e:

- `pgcrypto`
  - instalada em `extensions`
  - usada por `gen_random_uuid()` na coluna `id`

Outras extensoes podem existir no ambiente local do Supabase, mas nao fazem parte do contrato atual desta aplicacao.

## Advisors do Supabase

No momento da inspecao, os advisors retornaram:

### Security

- aviso sobre policy permissiva de insert em `public.sessions`
  - policy: `Public can insert sessions`
  - detalhe: `WITH CHECK (true)` para `anon`
  - motivo: permite insert publico irrestrito na tabela

Leitura correta no contexto do MVP:

- esse aviso e esperado dado o requisito de escrita publica sem autenticacao
- ainda assim, a aplicacao precisa continuar endurecendo o payload na camada HTTP e na validacao
- se o produto evoluir para um contexto menos aberto, essa policy deve ser revisitada

### Performance

- os indices atuais aparecem como nao usados

Leitura correta no contexto atual:

- isso e comum em ambiente local com pouca ou nenhuma carga real
- nao e sinal automatico de remocao
- os indices continuam coerentes com o padrao de consulta do admin

## Relacao com os endpoints

### `POST /api/sessions`

- persiste a sessao final validada
- retorna `{ id }`
- traduz erro de payload para `400`
- traduz falha de persistencia para `500`

### `PATCH /api/sessions/[id]/review`

- marca uma sessao como revisada
- valida o formato do UUID
- retorna `{ ok: true }` em sucesso

## O que nao assumir sobre o banco

Nao assuma neste projeto:

- multiplas tabelas de dominio no schema publico
- autenticacao de usuaria final
- funcoes SQL customizadas do dominio
- triggers de negocio
- soft delete
- analytics, scoring ou trilhas de auditoria detalhadas

Se algum desses pontos surgir no futuro, o documento deve ser atualizado a partir de migrations reais, nao por extrapolacao.

## Fluxo recomendado de investigacao

Quando a tarefa tocar banco:

1. leia a migration em `supabase/migrations/`
2. consulte o Supabase MCP para validar o estado real
3. leia `lib/db/sessions.ts` e `lib/supabase/*`
4. so depois altere schema, policies ou data layer

## Arquivos relacionados

- `supabase/migrations/20260402000000_init_sessions.sql`
- `lib/db/sessions.ts`
- `lib/supabase/server.ts`
- `lib/supabase/admin.ts`
- `lib/types/session.ts`
- `lib/validations.ts`
- `app/api/sessions/route.ts`
- `app/api/sessions/[id]/review/route.ts`
- `app/admin/page.tsx`

## Resumo operacional

O banco atual deste projeto e propositalmente pequeno.

- uma entidade principal: `sessions`
- escrita publica anonima controlada por validacao de aplicacao
- leitura e update administrativos via `service_role`
- foco em persistir contexto visivel e anonimo para revisao humana

Isso e suficiente para o MVP atual e deixa o schema facil de entender, validar e evoluir.