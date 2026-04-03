# Task 02 - Fluxo de salvamento anonimo e integridade do historico

## Objetivo
Garantir que o encerramento da conversa produza uma sessao anonima consistente, persistindo apenas o que e relevante para revisao posterior e evitando contaminacao por mensagens internas ou historicos enganosos.

## Escopo
- POST final de sessao e validacao do payload de persistencia.
- Responsabilidade entre UI, route handler e data layer no fechamento da sessao.
- Regras de integridade para historico salvo.
- Comportamento em falha de persistencia, retry e encerramento sem conversa real.

## Instrucoes para implementacao
- Manter a persistencia final como etapa explicita e separada do stream de chat.
- Garantir que o payload enviado a `app/api/sessions/route.ts` chegue saneado, contendo apenas mensagens publicas `user` e `assistant`.
- Reforcar a regra de que uma sessao salva precisa refletir troca real entre usuaria e assistente, e nao apenas inicio tecnico de fluxo.
- Centralizar a rejeicao de historicos invalidos na borda de validacao e nao apenas em convencao de componente.
- Preservar respostas de erro curtas e neutras no endpoint de persistencia, sem expor detalhes de banco, RLS ou provider.
- Tratar retry de salvamento como parte do fluxo esperado do produto, sem duplicar responsabilidades entre camadas.

## Restricoes
- Nao salvar mensagens `system`, bootstrap oculto, marcadores internos de stream ou qualquer artefato criado apenas para orquestracao.
- Nao acoplar a regra de saneamento exclusivamente ao componente de chat.
- Nao depender de privilegios administrativos para o fluxo publico gravar sessoes.

## Criterios de pronto
- Existe um caminho previsivel para persistir a sessao ao encerrar a conversa.
- Historicos inconsistentes sao bloqueados antes de chegar ao banco.
- Falhas de persistencia nao quebram a jornada nem expõem detalhes tecnicos.

## Dependencias
- Task 01 consolidada em nivel de contrato.
- Fluxo publico e helper de saneamento do historico ja existentes.
- `app/api/sessions/route.ts` e `lib/db/sessions.ts` como bordas do fluxo.

## Cuidados de execucao
- O dado salvo precisa ser util para leitura posterior, nao apenas tecnicamente valido.
- Nesta task, integridade semantica do historico importa tanto quanto sucesso do insert.