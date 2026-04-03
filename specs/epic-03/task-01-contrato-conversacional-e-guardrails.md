# Task 01 - Contrato conversacional e guardrails

## Objetivo
Consolidar as regras que tornam a conversa previsivel, segura e auditavel, definindo claramente quem controla cada tipo de mensagem, quais dados podem circular no fluxo e quais limites o sistema deve impor antes de falar com o modelo.

## Escopo
- Contrato de mensagens entre cliente, rota de chat, camada de IA e persistencia.
- Ownership de mensagens `system`, `user` e `assistant`.
- Regras para bootstrap, encerramento e historico persistido.
- Guardrails obrigatorios antes da chamada ao modelo.

## Instrucoes para implementacao
- Tratar o servidor como unico dono de qualquer instrucao interna do assistente.
- Definir de forma explicita o que e mensagem visivel, mensagem tecnica de bootstrap e mensagem persistivel.
- Garantir que o payload de chat aceite apenas os papeis estritamente necessarios para a conversa publica.
- Preservar a regra de que a ultima mensagem enviada ao modelo representa a fala atual da pessoa usuaria.
- Centralizar na validacao as regras que impedem override de prompt, contaminacao do historico salvo e entrada de mensagens fora do contrato.
- Documentar como o fluxo deve se comportar quando a conversa e encerrada sem troca real entre usuaria e assistente.
- Assegurar que historico salvo reflita apenas a conversa realmente exibida e relevante para revisao humana.

## Restricoes
- Nao permitir que a UI injete instrucoes internas no payload.
- Nao persistir mensagens sinteticas, `system` ou qualquer artefato criado apenas para orquestracao.
- Nao acoplar regras de guardrail a componentes especificos de interface.

## Criterios de pronto
- Existe uma definicao clara de quais mensagens podem entrar no request, quais podem ir ao modelo e quais podem ser salvas.
- A conversa permanece consistente mesmo com bootstrap automatico, falha de stream ou encerramento precoce.
- Guardrails centrais ficam auditaveis em poucos pontos do codigo.

## Dependencias
- Tipos e validacoes centrais do repositorio.
- Fluxo de chat e persistencia anonima ja existentes.

## Cuidados de execucao
- Nesta task, simplicidade e mais importante do que flexibilidade excessiva.
- Toda excecao ao contrato deve ser tratada como risco de produto, nao apenas como edge case tecnico.