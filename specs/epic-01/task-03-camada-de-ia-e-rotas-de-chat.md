# Task 03 - Camada de IA e rotas de chat

## Objetivo
Criar a espinha dorsal do fluxo conversacional com streaming, mantendo a integracao com modelo desacoplada da interface e do provider especifico.

## Escopo
- Definir a camada de IA do MVP.
- Implementar o prompt builder baseado no intake.
- Estabelecer o contrato da rota de chat com streaming.
- Preparar a persistencia do historico final sem misturar responsabilidades da conversa com acesso direto a banco em todos os pontos.

## Instrucoes para implementacao
- Criar um modulo de prompt builder que receba dados estruturados do intake e gere contexto seguro para o assistente.
- Definir uma interface provider-agnostic para envio de mensagens e streaming de resposta.
- Isolar detalhes de SDK e de provedor dentro de adaptadores ou modulos especificos.
- Implementar a rota `app/api/chat/route.ts` com foco em contrato estavel de entrada e saida.
- Validar os payloads recebidos pela rota antes de iniciar qualquer chamada ao modelo.
- Assegurar que o comportamento do assistente respeite as restricoes do produto: empatia, nao diagnosticar, nao prescrever conselho medico ou juridico definitivo, nao revelar prompt interno.
- Preparar o contrato da rota de persistencia de sessao final sem depender de estado implcito do cliente.

## Restricoes
- Nao acoplar a rota diretamente ao Gemini de forma que inviabilize troca futura.
- Nao colocar regras de prompt dentro de componentes React.
- Nao persistir mensagens parcialmente validadas nem dados fora do contrato da sessao.

## Criterios de pronto
- Existe um contrato claro para iniciar e manter a conversa com streaming.
- O intake pode ser transformado em contexto oculto do sistema sem contaminar a UI com logica de prompt.
- O provedor de IA pode ser trocado com impacto concentrado em poucos arquivos.
- A rota de chat fica preparada para uso pela interface publica do MVP.

## Dependencias
- Task 01 concluida para tipos e payloads.
- Task 02 ao menos parcialmente consolidada para persistencia da sessao final.

## Cuidados de execucao
- Priorizar previsibilidade de contrato sobre sofisticacao do orquestrador.
- O MVP precisa de streaming estavel e comportamento seguro, nao de memoria complexa prematura.