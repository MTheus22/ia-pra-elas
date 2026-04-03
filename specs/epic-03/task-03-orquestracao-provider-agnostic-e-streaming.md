# Task 03 - Orquestracao provider-agnostic e streaming

## Objetivo
Fechar a espinha dorsal tecnica da conversa em tempo real, mantendo o route handler simples, o provider desacoplado e o comportamento do stream previsivel para a interface.

## Escopo
- Fluxo da rota `app/api/chat`.
- Integracao entre validacao, prompt builder, provider e resposta HTTP de streaming.
- Tratamento de falhas, cancelamento e encerramento do stream.
- Contrato minimo esperado pela UI para renderizacao progressiva.

## Instrucoes para implementacao
- Manter o route handler responsavel por validar entrada, montar contexto e delegar a geracao ao provider.
- Isolar no adaptador de provider detalhes de SDK, modelo e formato de stream.
- Garantir que a interface do provider represente apenas o necessario para a aplicacao conversar e transmitir resposta.
- Tratar abort, falha de provider, JSON invalido e configuracao ausente com respostas genericas e seguras.
- Preservar o fluxo de streaming como responsabilidade do endpoint e da UI, sem vazar detalhes do provider para componentes.
- Assegurar que a orquestracao continue compatível com troca futura de modelo ou provedor.
- Evitar reter estado de conversa sensivel dentro do route handler alem do necessario para atender a request atual.

## Restricoes
- Nao acoplar a rota diretamente a SDKs ou helpers que dificultem substituicao futura.
- Nao empurrar responsabilidade de validacao ou montagem de prompt para o cliente.
- Nao introduzir logs detalhados de payloads sensiveis para depuracao.

## Criterios de pronto
- A rota de chat tem fronteiras simples e claras entre validacao, prompting e provider.
- A UI consegue consumir o stream sem conhecer detalhes internos do provedor.
- Erros comuns sao tratados de forma segura, previsivel e consistente com o tom do produto.

## Dependencias
- Task 01 para contrato e guardrails.
- Task 02 para prompt e contexto oculto.

## Cuidados de execucao
- A principal qualidade desta task e concentracao de responsabilidade, nao sofisticacao tecnica.
- Streaming bom para este MVP significa estabilidade e continuidade perceptiva, nao experimentacao com modos avancados de orquestracao.