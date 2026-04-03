# Task 03 - Transicao, continuidade e encerramento

## Objetivo
Fazer com que a passagem do intake para o chat, e do chat para o encerramento, seja percebida como uma unica experiencia continua, compreensivel e segura.

## Escopo
- Handoff entre envio do intake e inicio da conversa.
- Estados vazios, carregamento, erro e persistencia visiveis durante a jornada.
- Continuidade de linguagem e interface dentro do chat.
- Estado final apos encerramento da conversa.

## Instrucoes para implementacao
- Evitar que a ida ao chat pareca mudanca brusca de produto, pagina ou contexto.
- Tornar explicito que as respostas do intake ajudaram a preparar a conversa, sem revelar prompt oculto nem detalhes internos da IA.
- Melhorar a leitura do estado inicial do chat para que a pessoa usuaria entenda como comecar e o que esperar da assistente.
- Resolver erros de envio, streaming interrompido e falha ao salvar de modo claro, curto e sem exposicao tecnica.
- Garantir que o encerramento da conversa tenha fechamento coerente com o tom da jornada e nao apenas um fim tecnico de sessao.
- Preservar a simplicidade do fluxo atual, evitando transformar a experiencia em wizard multipasso complexo.
- Considerar casos de chat vazio, conversa curta, streaming em andamento e tentativa de encerrar em momento sensivel.

## Restricoes
- Nao acoplar componentes de interface aos detalhes do provedor de IA ou do formato interno do stream.
- Nao revelar regras internas, prompt do sistema ou justificativas tecnicas para a conversa.
- Nao adicionar mecanicas de gamificacao, progresso artificial ou interrupcoes intrusivas.

## Criterios de pronto
- A transicao entre intake e chat e compreensivel sem explicacao externa.
- O chat comunica claramente vazio, resposta em andamento, falha e encerramento.
- O estado final reforca acolhimento e anonimato sem exagero textual.
- A jornada continua funcional mesmo em falhas de rede ou em conversas muito curtas.

## Dependencias
- `components/session-flow.tsx`, `components/chat/chat-container.tsx` e rotas ja existentes de chat e sessoes.

## Cuidados de execucao
- O ganho real desta task vem de continuidade perceptiva, nao de adicionar telas ou logica paralela.
- Toda mensagem de sistema visivel para a pessoa usuaria precisa ser curta, calma e operacional.