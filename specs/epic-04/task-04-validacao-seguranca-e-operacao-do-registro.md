# Task 04 - Validacao, seguranca e operacao do registro

## Objetivo
Definir como persistencia e revisao posterior devem ser protegidas contra regressao, garantindo seguranca minima, previsibilidade operacional e cobertura suficiente das bordas mais sensiveis do epico.

## Escopo
- Cobertura de testes para payload de sessao, route handler e leitura administrativa.
- Validacao de regras sensiveis de anonimato e integridade do historico.
- Verificacao do comportamento esperado de RLS, service role e defaults relevantes do banco.
- Registro operacional das lacunas abertas e do que ja esta protegido.

## Instrucoes para implementacao
- Cobrir em testes os cenarios que nao podem regredir: rejeicao de `system`, bloqueio de historico sem troca real, traducao de erro do endpoint e persistencia apenas de conversa visivel.
- Adicionar leitura de integracao para `app/api/sessions/route.ts` quando isso trouxer confianca real sobre contrato HTTP e delegacao ao data layer.
- Quando houver Supabase local disponivel, validar pelo menos uma vez a semantica persistida da linha gravada, incluindo `is_reviewed` default e formato de `form_data` e `chat_history`.
- Proteger a area administrativa com cobertura focada em comportamento util: renderizacao, expansao, estados vazios/erro e eventual atualizacao de status de revisao.
- Atualizar `progress.md` do epico sempre que uma lacuna relevante for fechada ou um risco operacional novo aparecer.

## Restricoes
- Nao escrever testes superficiais que apenas repitam a implementacao feliz sem pressionar os riscos reais do epico.
- Nao considerar a persistencia concluida apenas porque existe insert funcionando em mocks.
- Nao usar logs detalhados ou mensagens verbosas para compensar falta de cobertura.

## Criterios de pronto
- Existe visao objetiva do que esta protegido por testes e do que ainda depende de verificacao manual.
- As bordas mais sensiveis do epico deixam de depender apenas de convencao informal.
- O epico pode evoluir sem aumentar o risco de vazamento de contexto interno ou de registro inconsistente.

## Dependencias
- Tasks 01, 02 e 03 ao menos estabilizadas em nivel funcional.
- Infra de testes ja existente no repositorio.
- Supabase local, quando a validacao depender de comportamento persistido real.

## Cuidados de execucao
- Neste epico, teste bom e o que protege semantica de dado e fronteira de acesso, nao apenas render ou status code.
- O objetivo e dar confianca para revisao humana posterior sem aumentar a superficie de risco do produto.