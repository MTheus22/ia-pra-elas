# Guia de Contribuição

Este documento descreve o fluxo de contribuição deste repositório e destaca as regras que importam para o produto atual: MVP web com intake anônimo, chat assistido por IA, persistência sensível em Supabase e revisão administrativa simples.

## Resumo Operacional

- Branch base: `preview`
- Branch de trabalho: prefira `issue_XXX` para trabalho ligado a issue e nomes curtos/descritivos para branches auxiliares de agentes
- Commits: formato obrigatório `#<numero_da_issue> - descrição objetiva`
- PR: abrir para `preview` com título `PR - issue #<número> - descrição`
- Gerenciador de pacotes: `npm`
- Versão de Node: `22`
- Test runner principal: `vitest`
- Banco local: Supabase local, preferencialmente via scripts `npm` e `npx supabase ...`
- Regra de produto mais importante: não introduzir PII nem persistir contexto oculto da IA
- Para agentes: não faça commit sem pedido explícito da pessoa responsável

---

## 1. Antes de Começar

Leia primeiro os documentos que governam este repositório:

- [README.md](README.md): visão geral, comandos e setup rápido
- [AGENTS.md](AGENTS.md): mapa operacional do projeto
- [.github/copilot-instructions.md](.github/copilot-instructions.md): regras centrais de arquitetura, segurança e entrega
- [docs/ONBOARDING.md](docs/ONBOARDING.md): stack, estrutura, fluxos e ferramentas do workspace
- [docs/MCPs.md](docs/MCPs.md): quando usar Context7, CGC e Supabase MCP

Se o trabalho tocar banco, leia também:

- [docs/DATABASE.md](docs/DATABASE.md)
- [supabase/migrations/20260402000000_init_sessions.sql](supabase/migrations/20260402000000_init_sessions.sql)

Se o trabalho tocar testes, consulte:

- [.github/instructions/jest.instructions.md](.github/instructions/jest.instructions.md)
- [.github/instructions/integration-test.instructions.md](.github/instructions/integration-test.instructions.md)
- [.github/agents/qa.agent.md](.github/agents/qa.agent.md)

---

## 2. Fluxo Git

Comece sempre a partir de `preview`:

```bash
git checkout preview
git pull origin preview
```

Crie sua branch de trabalho:

```bash
git checkout -b issue_42
```

Trabalhe com commits pequenos e objetivos:

```bash
git add <arquivos_modificados>
git commit -m "#42 - ajusta validacao do fluxo de sessao"
```

Antes de enviar, atualize sua branch com a base:

```bash
git pull origin preview
```

Publique a branch:

```bash
git push origin HEAD
```

Regras adicionais:

- Não commite diretamente em `preview`.
- Não misture mudanças de escopos diferentes no mesmo commit.
- Não commite `.env`, segredos, chaves de API ou dados sensíveis.
- Não reverta trabalho alheio sem alinhamento explícito.

---

## 3. Política de Commits

Formato obrigatório:

```bash
#<numero_da_issue> - descrição objetiva
```

Exemplos:

```bash
#42 - adiciona validacao de payload no chat
#42 - corrige renderizacao da lista de sessoes
#42 - ajusta testes de integracao da rota de sessao
```

Regras:

- Escreva em português claro e objetivo.
- Use `closes`, `fixes` ou `resolves` apenas na descrição do PR, não nos commits.
- Se a mudança ainda estiver incompleta no fim do dia, ainda assim prefira commit e push da parte já isolável.

---

## 4. Testes e Validação

O baseline atual do projeto usa `vitest`, React Testing Library e testes de integração direcionados. Não trate este repositório como um setup de Jest por padrão.

Escolha a menor camada que prova o comportamento com segurança:

- Unitário: validações, transformações, prompt builder, helpers e contratos isolados
- Componente: estados e interações em `components/`
- Integração: route handlers, persistência Supabase e fronteiras server-side em `app/api/**` e `lib/db/**`
- E2E: apenas quando o problema realmente exigir navegador; não é a camada padrão deste MVP

Comandos principais:

```bash
npm run typecheck
npm test
npm run test:integration
```

Quando o escopo afetar comportamento relevante, inclua testes no mesmo trabalho.

Boas práticas obrigatórias:

- Teste comportamento observável, não detalhe incidental de implementação.
- Use payloads reais e coerentes com `lib/types/` e `lib/validations.ts`.
- Em integração, prove resultado HTTP e efeito persistido quando isso fizer parte do risco.
- Se depender do Supabase local e ele não estiver disponível, registre a limitação em vez de enfraquecer o teste.
- Se alterar UI ou fluxo crítico, faça validação manual e registre o roteiro validado na issue ou no PR conforme o processo do time.

---

## 5. Pull Requests

Ao finalizar uma issue:

1. Garanta que a branch está atualizada com `preview`.
2. Revise novamente o escopo alterado.
3. Rode os checks compatíveis com a mudança.
4. Abra o PR para `preview`.

Padrão de PR:

- Base: `preview`
- Título: `PR - issue #<número> - descrição`
- Descrição: inclua `- Closes #<número>` quando o PR realmente encerrar a issue
- Review: adicione pelo menos um revisor; quando fizer sentido, solicite revisão do Copilot também

Checklist mínimo antes de pedir review:

- Tipagem sem erro
- Testes relevantes passando
- Sem segredos versionados
- Sem regressão visível no fluxo público ou na área admin
- Sem violar as regras de privacidade e anonimato do produto

---

## 6. Referências Rápidas

- [README.md](README.md)
- [docs/ONBOARDING.md](docs/ONBOARDING.md)
- [docs/MCPs.md](docs/MCPs.md)
- [docs/CGC.md](docs/CGC.md)
- [docs/DATABASE.md](docs/DATABASE.md)
- [AGENTS.md](AGENTS.md)