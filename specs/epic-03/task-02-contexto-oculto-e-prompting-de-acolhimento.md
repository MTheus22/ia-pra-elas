# Task 02 - Contexto oculto e prompting de acolhimento

## Objetivo
Refinar a forma como o intake e transformado em contexto oculto para que a assistente responda com empatia e continuidade, sem revelar o mecanismo interno nem soar como checklist, score ou triagem mecanica.

## Escopo
- Estrutura do prompt de sistema.
- Transformacao de `form_data` em contexto util para a conversa.
- Diretrizes de tom, limites e comportamento da assistente.
- Fallbacks textuais para situacoes sensiveis, ambiguidade ou medo imediato.

## Instrucoes para implementacao
- Manter o prompt builder como ponto unico de composicao do comportamento da assistente.
- Fazer com que o intake influencie a conversa como sinal de contexto, nao como roteiro explicito a ser repetido.
- Instruir a assistente a validar sentimentos, usar linguagem simples e fazer perguntas abertas em ritmo cuidadoso.
- Reforcar no prompt os limites centrais: nao diagnosticar, nao prescrever orientacao juridica ou medica definitiva, nao pressionar decisoes, nao pedir PII.
- Definir com clareza como a assistente deve reagir diante de medo, risco percebido, hesitacao ou mensagens muito curtas, sempre com incentivo cuidadoso a apoio humano quando apropriado.
- Evitar que o prompt dependa de wording espalhado em componentes ou handlers.
- Preservar o prompt curto, legivel e auditavel; se crescer, organizar por blocos sem perder clareza operacional.

## Restricoes
- Nao transformar respostas do intake em rotulos diagnosticos, classificacoes clinicas ou score de gravidade.
- Nao instruir a assistente a citar explicitamente o formulario ou a lista de respostas recebidas.
- Nao esconder regras importantes em comentarios, fixtures ou testes em vez de registralas no proprio modulo de prompting.

## Criterios de pronto
- O prompt deixa claro o papel da assistente, seus limites e a maneira correta de usar o intake como contexto oculto.
- A conversa inicial parece preparada a partir do intake, mas sem expor esse mecanismo para a usuaria.
- O modulo de prompting permanece simples de revisar e ajustar.

## Dependencias
- Contrato de intake e guardrails conversacionais.
- Camada provider-agnostic e rota de chat ja estruturadas.

## Cuidados de execucao
- O objetivo nao e produzir um prompt sofisticado em excesso, e sim um comportamento confiavel e calibrado para o MVP.
- Neste contexto, naturalidade e limite valem mais do que cobertura exaustiva de cenarios hipoteticos.