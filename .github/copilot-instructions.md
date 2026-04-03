# Copilot Instructions

## Project Context

Este projeto e um MVP web para acolhimento inicial e conversa assistida por IA em um contexto sensivel.
O foco e uma experiencia calma, acessivel e confiavel para coleta anonima de respostas, conversa com streaming e registro da sessao para revisao posterior.

## Development Priorities

- Priorize um MVP limpo, modular e facil de evoluir.
- Prefira TypeScript, componentes desacoplados e interfaces provider-agnostic.
- Mantenha frontend, logica de IA e acesso a dados bem separados.
- Em codigo novo, favoreca simplicidade, legibilidade e composicao em vez de atalhos rapidos.
- Consulte documentacao atual ao trabalhar com bibliotecas do stack.

## Safety And Privacy

- Nao introduza coleta de PII.
- Trate formularios, mensagens e sessoes como dados sensiveis.
- Evite logs desnecessarios e qualquer detalhe que comprometa anonimato.
- Nunca persista nem exiba em revisao admin mensagens sinteticas ou internas usadas para bootstrap da conversa; `chat_history` salvo deve refletir apenas a conversa visivel e nao pode conter mensagens `system`.
- A IA deve agir com empatia, sem diagnosticar, sem dar aconselhamento medico ou juridico definitivo e sem tom agressivo.

## Product Guidance

- A interface deve transmitir clareza, calma e acolhimento.
- Prefira acessibilidade, boa hierarquia visual e estados de erro/empty/loading bem resolvidos.
- Evite linguagem alarmista, julgamento moral ou automacoes que parecam intrusivas.
- Como o projeto ainda esta no inicio, nao endureca detalhes de implementacao cedo demais.

## Expected Stack Direction

- Next.js App Router para UI e rotas.
- React, Tailwind CSS e shadcn/ui na camada de interface.
- Vercel AI SDK e provedor de modelo desacoplado na camada de chat.
- Supabase/Postgres para persistencia anonima de sessoes.

## Local Skills

Use as skills instaladas em `.agents/skills` quando o trabalho tocar diretamente estes temas:

- `nextjs-app-router-patterns`: estrutura App Router, Server Components, streaming e route handlers.
- `vercel-react-best-practices`: performance, limites server/client e boas praticas de React/Next.js.
- `shadcn`: composicao correta de componentes, formularios e uso do ecossistema shadcn/ui.
- `frontend-design`: refinamento visual, direcao estetica e qualidade de interface sem cair em padroes genericos.
- `web-design-guidelines`: revisao de acessibilidade, UX e consistencia da UI.
- `supabase-postgres-best-practices`: schema, queries e decisoes de persistencia no Postgres/Supabase.

## MCPs Disponiveis

Os MCPs configurados para este repo estao em `.vscode/mcp.json`.

- `idp-context7`: documentacao atualizada de bibliotecas, SDKs, CLIs e servicos. Use ao trabalhar com Next.js, React, Vercel AI SDK, Google Gemini, Supabase e qualquer dependencia do stack.
- `idp-codegraphcontext`: analise estrutural do codigo TypeScript/Next.js. Use para callers/callees, impacto de mudancas, descoberta de simbolos e navegacao entre `app/`, `components/` e `lib/`.
- `idp-supabase`: inspecao e operacao no banco Supabase local. Use para schema, migrations, tabelas, RLS, consultas SQL, logs, advisors e tipos gerados.

Regras de uso:

- Prefira `idp-context7` para duvidas de API, configuracao, migracao e sintaxe de bibliotecas antes de assumir detalhes de versao.
- Prefira `idp-codegraphcontext` para analise de impacto no codigo da aplicacao; ele nao e fonte de verdade para SQL, migrations ou politicas RLS.
- Prefira `idp-supabase` para comportamento persistido, schema, migrations e seguranca de dados. Neste repo, isso e especialmente importante para a tabela `sessions` e suas policies.
- Como o servidor `idp-supabase` aponta para `http://127.0.0.1:54321/mcp`, confirme ou mencione quando a analise depender do stack local do Supabase estar em execucao.

## Delivery Standard

- Corrija na causa raiz quando possivel.
- Nao complique o que ainda pode permanecer simples.
- Preserve espaco para iteracao futura, porque o produto ainda esta sendo formado.
- Em projetos Next.js, nao fixe `NODE_ENV` globalmente em `mise.toml`, `.env` ou no shell do repo; deixe cada comando controlar seu proprio modo.
- Ao migrar Tailwind CSS para v4, remova configuracoes legadas e artefatos sem uso real em vez de mantelos por compatibilidade presumida.
- Quando encapsular componentes rolaveis para chat, encaminhe refs para o viewport que realmente rola, nao apenas para o wrapper visual.