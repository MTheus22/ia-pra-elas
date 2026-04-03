# Epic 02 - Progress

## Status geral
- Estado atual: tasks 01–04 concluidas, epico pronto para demo
- Ultima atualizacao: 2026-04-02
- Objetivo operacional: refinar a jornada publica inicial para que o MVP deixe de ser apenas funcional e passe a ser coerente, calma e demonstravel em contexto sensivel.

## O que foi entregue

### Task 01 — Shell de acolhimento e entrada
- Adicionado step `welcome` ao fluxo (`welcome → intake → chat → done`).
- Tela de boas-vindas centralizada com titulo, descricao do proposito e CTA unico ("Começar").
- Comunicacao explicita de anonimato ("completamente anonimas, nenhum nome, e-mail ou dado pessoal").
- Responsivo e confortavel em viewport pequeno.

### Task 02 — Estrutura e linguagem do intake
- Perguntas reescritas com progressao leve-para-pesado e tom acolhedor, nao acusatorio.
- Opcoes de resposta mais nuancadas (ex: "Sim, na maioria das vezes", "Depende da situacao").
- Card wrappers removidos em favor de fieldset/legend direto — melhor semantica, menos ruido visual.
- Micro-copy atualizado: "Nao ha respostas certas ou erradas".
- Contador de progresso com `aria-live` ("X de 5 respondidas").
- IDs `q1`–`q5` preservados para manter contrato com `form_data` e prompt-builder.

### Task 03 — Transicao, continuidade e encerramento
- Chat abre com auto-greeting: a assistente inicia a conversa automaticamente a partir do contexto do intake.
- Mensagem oculta de saudacao enviada programaticamente, invisivel para a usuaria e excluida do historico persistido.
- Estado vazio do chat mostra "Suas respostas ajudaram a preparar esta conversa" em vez de pedir acao.
- Erro de envio mostra alerta com botao "Fechar" para dispensar, sem expor detalhes tecnicos.
- Erro de salvamento de sessao mostra alerta com botao "Tentar novamente" que re-executa a persistencia.
- Tela de encerramento inclui recurso de crise (Ligue 180) de forma discreta e nao alarmista.
- Salvamento usa `role="status"` e erro usa `role="alert"` para leitores de tela.
- Encerramento sem conversa real nao persiste sessao e mostra mensagem final neutra, sem afirmar salvamento inexistente.

### Task 04 — Acessibilidade, qualidade e readiness
- Opcoes do intake agora envolvidas em `radiogroup` com `aria-label` por pergunta.
- Botoes de opcao receberam `focus-visible:ring-2` para navegacao por teclado.
- ChatMessage recebeu `aria-label` ("Sua mensagem" / "Mensagem da assistente").
- Chat container marcado como `role="region"` com `aria-label="Conversa"`.
- Skeleton de streaming marcado como `role="status"` com label "Assistente escrevendo…".
- Mensagens de chat usam `aria-live="polite"` com `aria-relevant="additions"`.
- 69 testes passando em 10 arquivos de teste, cobrindo:
  - Fluxo completo welcome → intake → chat → done
  - Persistencia com sucesso e falha, com retry
  - Auto-greeting do chat, saneamento do historico salvo e exclusao do bootstrap oculto
  - Erro com dismissal
  - Skeleton de streaming
  - Screen reader labels e radiogroup
  - Encerramento de sessao
  - Contrato de dados do intake

## Riscos remanescentes
- Ligue 180 e um recurso valido mas a formulacao pode precisar de revisao com especialista antes de producao real.
- Auto-greeting depende da rota `/api/chat` estar funcional; se a rota falhar no primeiro request, a experiencia pode parecer vazia.
- RTL v16 exige `cleanup` explicito em alguns cenarios de teste — registrado para evitar regressao.

## Validacao executada
- `npx vitest run` — 69 testes, 10 arquivos, todos passando.
- `npx next build` — build bem-sucedido, sem erros.
- Jornada completa percorrida em testes de componente (welcome → intake → chat mock → done).
- Persistencia falha e retry cobertos por mock de fetch.
- Validado que o bootstrap oculto nao entra em `chat_history` salvo e que `system` e rejeitado no payload de sessoes.

## Decisoes registradas
- Auto-greeting oculto: a mensagem inicial de `role: 'user'` e enviada programaticamente, filtrada do render e removida antes de qualquer persistencia ou revisao admin.
- Botao "Encerrar conversa" agora fica desabilitado durante streaming (nao mais durante 0 mensagens), porque o auto-greeting ja garante que haja mensagens.
- Erro do chat mostra mensagem fixa ("Nao foi possivel enviar a mensagem. Verifique sua conexao e tente novamente.") em vez de propagar mensagens do servidor.
- Tela de done menciona Ligue 180 como recurso de apoio sem promessa de atendimento imediato.
- `chat_history` persistido agora aceita apenas `user` e `assistant`; `system` e rejeitado na validacao.