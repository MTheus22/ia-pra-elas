# MCPs do Workspace

Este workspace expõe MCPs para ampliar o contexto disponível durante desenvolvimento e análise do repositório.

Configuracao atual: [`.vscode/mcp.json`](../.vscode/mcp.json)

## O que sao

MCPs sao conectores que permitem consultar ferramentas externas ou serviços locais de forma estruturada.

Neste projeto, eles servem principalmente para:

- navegar melhor pelo código da aplicação
- consultar documentação atualizada de bibliotecas e serviços
- inspecionar banco, schema, RLS, migrations e comportamento persistido

Eles complementam a leitura do código. Nao substituem leitura de arquivos reais, migrations ou documentação interna do projeto.

## MCPs disponíveis

### `idp-codegraphcontext`

Usa o CGC para navegação por grafo do código da aplicação.

Use para:

- callers e callees
- análise de impacto
- dependências entre módulos
- navegação entre rotas, componentes e helpers

Nao use como fonte de verdade para banco, RLS, triggers ou SQL.

Referência: [CGC](./CGC.md)

### `idp-context7`

Consulta documentação atualizada de bibliotecas, frameworks, SDKs, CLIs e serviços.

Use para:

- sintaxe atual de APIs
- mudanças de versão
- exemplos recentes de uso
- configuração de bibliotecas do stack

Neste repositório, ele é especialmente útil para Next.js, React, Vercel AI SDK, Google Gemini e Supabase.

### `idp-supabase`

Conecta no MCP HTTP do Supabase local.

Use para:

- listar tabelas e migrations
- validar schema real
- investigar RLS, policies e comportamento de banco
- consultar logs, advisors e estado do projeto local

E a fonte principal para assuntos de banco neste repositório.

Referência: [DATABASE](./DATABASE.md)

## Como escolher o MCP certo

Fluxo recomendado:

1. Use `idp-codegraphcontext` para localizar impacto no app.
2. Leia os arquivos reais afetados.
3. Se houver banco, use `idp-supabase`.
4. Se houver dúvida de biblioteca externa, use `idp-context7`.

Regra simples:

- app code: `idp-codegraphcontext`
- biblioteca externa: `idp-context7`
- schema, RLS, migrations e dado persistido: `idp-supabase`

## Configuração atual do workspace

O arquivo [`.vscode/mcp.json`](../.vscode/mcp.json) atualmente define:

- `idp-codegraphcontext` via `stdio` usando `.venv/bin/cgc`
- `idp-context7` via `npx @upstash/context7-mcp`
- `idp-supabase` via HTTP em `http://127.0.0.1:54321/mcp`

Observações operacionais:

- o Supabase MCP depende do stack local do Supabase estar em execução
- o CGC depende do ambiente Python local e de indexação disponível
- se o MCP certo nao estiver disponível, volte para leitura direta do repo e comandos locais

## Skills disponíveis no workspace

Além dos MCPs, este repositório possui skills em `.agents/skills/` para o Copilot Chat.

As skills instaladas neste workspace são:

- `frontend-design`
- `nextjs-app-router-patterns`
- `shadcn`
- `supabase-postgres-best-practices`
- `vercel-react-best-practices`
- `web-design-guidelines`

Regra prática:

- MCP: use quando precisar consultar ferramentas, docs externas ou banco
- skill: use quando quiser aplicar um workflow especializado para implementação ou revisão

## Agents disponíveis

O workspace também expõe agents especializados:
- `QA`: validação de comportamento alterado, com foco em testes e risco de regressão

## Limites importantes

- MCP nao substitui leitura de código.
- CGC nao substitui migrations nem análise de RLS.
- Supabase MCP nao substitui entender a camada de aplicação.
- Context7 nao substitui as convenções internas do repositório.

## Leitura complementar

- [ONBOARDING](./ONBOARDING.md)
- [CGC](./CGC.md)
- [DATABASE](./DATABASE.md)
- [AGENTS.md](../AGENTS.md)
- [.github/copilot-instructions.md](../.github/copilot-instructions.md)