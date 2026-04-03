# Task 02 - Estrutura e linguagem do intake

## Objetivo
Refinar o intake para que as perguntas coletem contexto util com o minimo de friccao, usando linguagem acolhedora, neutra e adequada ao tema sensivel.

## Escopo
- Revisao de perguntas, ordem, rotulos e opcoes de resposta.
- Clarificacao da funcao do intake dentro da experiencia.
- Comportamento de validacao e progressao do formulario.
- Compatibilidade com o contrato existente de respostas anonimas.

## Instrucoes para implementacao
- Revisar a ordem das perguntas para criar uma progressao natural, evitando abrir com formulacoes mais pesadas sem preparo textual suficiente.
- Ajustar o texto das perguntas para reduzir ambiguidade, julgamento e sensacao de interrogatorio.
- Manter o intake curto e explicito sobre seu papel: orientar a conversa seguinte, nao avaliar ou classificar a pessoa usuaria.
- Preservar identificadores e semantica das respostas sempre que isso evitar retrabalho nos contratos ja existentes.
- Se houver mudanca de apresentacao ou ritmo, garantir que o preenchimento continue previsivel e rapido em desktop e mobile.
- Garantir que a validacao do formulario seja compreensivel e nao punitiva, com estados claros para perguntas ainda nao respondidas.
- Considerar sempre a opcao de nao responder quando ela for importante para reduzir intrusividade.

## Restricoes
- Nao transformar o intake em formulario longo, score de risco ou ferramenta diagnostica.
- Nao pedir relatos livres extensos, dados pessoais, localizacao, nomes ou historico identificavel.
- Nao criar dependencia de logica visual que torne o formulario opaco para testes e acessibilidade.

## Criterios de pronto
- As perguntas fazem sentido em sequencia e o formulario parece uma escuta inicial, nao uma triagem burocratica.
- O contrato de dados continua simples e anonimo.
- O estado de pronto para iniciar a conversa e claro para a pessoa usuaria.
- A experiencia de preenchimento permanece estavel em cenarios comuns e em navegacao por teclado.

## Dependencias
- `lib/intake-questions.ts`, `components/form/intake-form.tsx` e contratos de `form_data` ja definidos.

## Cuidados de execucao
- Pequenos ajustes de tom e ordem podem gerar impacto maior que adicionar novas perguntas.
- Toda mudanca no intake precisa ser avaliada tambem pelo efeito na conversa que vira depois.