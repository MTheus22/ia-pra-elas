# CGC

## O que e

CGC, neste projeto, significa CodeGraphContext. Ele indexa o codigo da aplicacao e monta um grafo de relacoes entre arquivos, modulos e funcoes para acelerar investigacoes no codebase.

Aqui ele e util principalmente para:

- descobrir quem chama uma funcao
- entender o caminho rota -> helper -> data layer
- localizar imports e dependencias entre modulos
- analisar impacto antes de editar codigo
- encontrar pontos de entrada na aplicacao Next.js

Neste repositorio, o uso principal do CGC e sobre o codigo TypeScript/Next.js em `app/`, `components/` e `lib/`.

## O que ele nao e

- nao faz parte do runtime da aplicacao
- nao e dependencia do `package.json`
- nao participa do build do Next.js
- nao substitui leitura de migrations, RLS, triggers ou semantica SQL

Para banco, policies, migrations e comportamento persistido, a referencia continua sendo o Supabase MCP e os arquivos em `supabase/migrations/`.

## Como ele esta configurado neste projeto

O workspace expõe o CGC via MCP em [`.vscode/mcp.json`](../.vscode/mcp.json).

Configuracao atual:

- servidor MCP: `idp-codegraphcontext`
- transporte: `stdio`
- comando: `.venv/bin/cgc mcp start`

Isso significa que:

- o binario esperado fica no ambiente Python local do repositorio, em `.venv/`
- a instalacao do CGC fica desacoplada das dependencias Node do app
- o workspace usa diretamente o binario do ambiente local

## O que e local e o que nao deve ser assumido

Fatos confirmados neste repositorio:

- existe [requirements.txt](../requirements.txt) com dependencias Python, incluindo `codegraphcontext`
- existe [`.cgcignore`](../.cgcignore) definindo o escopo de indexacao
- existe integracao MCP no workspace em [`.vscode/mcp.json`](../.vscode/mcp.json)
- o repositorio atualmente nao possui `scripts/cgc` versionado
- o repositorio atualmente nao possui `.codegraphcontext/` versionado

Por isso, nao assuma:
- banco do grafo commitado no repositório
- configuracoes globais do usuario como parte da documentacao oficial do time

## Arquivos relevantes

- [`.vscode/mcp.json`](../.vscode/mcp.json): define o servidor `idp-codegraphcontext`
- [`.cgcignore`](../.cgcignore): define o que entra ou nao na indexacao
- [requirements.txt](../requirements.txt): dependencias Python para o ambiente local
- [.github/copilot-instructions.md](../.github/copilot-instructions.md): orientacoes gerais do workspace
- [.github/instructions/cgc.instructions.md](../.github/instructions/cgc.instructions.md): regra objetiva de uso do CGC neste repo

## Como usar neste projeto

Se o ambiente Python ainda nao estiver preparado:

```bash
mise install
.venv/bin/python -m pip install -r requirements.txt
```

Se o binario estiver instalado, voce pode usar a CLI diretamente:

```bash
.venv/bin/cgc --help
.venv/bin/cgc mcp start
```

Se o grafo estiver desatualizado ou indisponivel, o caminho correto e reindexar com a propria CLI do CGC antes de confiar na analise. Se isso nao for viavel, volte para leitura direta de arquivos e buscas no repositorio.

## Alvos uteis neste repositorio

Os alvos mais uteis para investigacao com CGC hoje sao:

- `SessionFlow`
- `ChatContainer`
- `IntakeForm`
- `buildSystemPrompt`
- `createSession`
- `listSessions`
- `getSession`
- `markSessionReviewed`
- `createSupabaseServerClient`
- `createSupabaseAdminClient`
- handlers em `app/api/chat/route.ts` e `app/api/sessions/route.ts`

Esses pontos cobrem bem o fluxo publico, a camada de IA e a persistencia administrativa.

## O que fica fora da indexacao

O [`.cgcignore`](../.cgcignore) exclui propositalmente:

- `docs/`
- `specs/`
- `__tests__/`
- artefatos de build e caches
- `supabase/migrations/`
- arquivos locais e sensiveis do Supabase
- markdown em geral

O motivo e manter o grafo focado no codigo da aplicacao e evitar tratar CGC como fonte confiavel para SQL, RLS, triggers ou historico de schema.

## Fluxo recomendado de investigacao

1. Use CGC para localizar pontos de entrada e dependencias no codigo TypeScript.
2. Leia os arquivos reais que serao afetados.
3. Se houver banco envolvido, valide schema, RLS e migrations com o Supabase MCP e com `supabase/migrations/`.
4. So depois altere o codigo.

## Quando usar CGC

Use CGC quando precisar:

- analisar callers e callees
- mapear impacto de mudancas em rotas e helpers
- entender relacoes entre modulos do app
- encontrar funcoes ou componentes relacionados a um fluxo

## Quando nao usar CGC

Nao use CGC como fonte principal para:

- RLS
- triggers
- funcoes `SECURITY DEFINER`
- comportamento de RPC/PostgREST
- historico e intencao de migrations
- semantica persistida do banco

Nesses casos, consulte o banco local via MCP e os arquivos em `supabase/migrations/`.

## Regra pratica

CGC neste projeto e um acelerador de navegacao no codigo da aplicacao. Ele ajuda a chegar mais rapido nos arquivos certos, mas nao substitui a leitura concreta do codigo nem a fonte de verdade do banco.