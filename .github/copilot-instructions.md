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

## Delivery Standard

- Corrija na causa raiz quando possivel.
- Nao complique o que ainda pode permanecer simples.
- Preserve espaco para iteracao futura, porque o produto ainda esta sendo formado.
- Em projetos Next.js, nao fixe `NODE_ENV` globalmente em `mise.toml`, `.env` ou no shell do repo; deixe cada comando controlar seu proprio modo.
- Ao migrar Tailwind CSS para v4, remova configuracoes legadas e artefatos sem uso real em vez de mantelos por compatibilidade presumida.
- Quando encapsular componentes rolaveis para chat, encaminhe refs para o viewport que realmente rola, nao apenas para o wrapper visual.