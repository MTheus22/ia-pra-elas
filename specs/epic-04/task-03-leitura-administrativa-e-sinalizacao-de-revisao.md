# Task 03 - Leitura administrativa e sinalizacao de revisao

## Objetivo
Transformar o registro salvo em uma visao administrativa simples, legivel e operacional, suficiente para consulta manual e acompanhamento basico de revisao no MVP.

## Escopo
- Listagem de sessoes em contexto administrativo.
- Leitura de intake, historico e metadados minimos da sessao.
- Uso pratico do status `is_reviewed`.
- Estados vazios, falhas de carregamento e interacoes basicas da revisao.

## Instrucoes para implementacao
- Tratar a interface admin como ferramenta de consulta manual enxuta, nao como backoffice complexo.
- Garantir que a listagem priorize leitura rapida: data, quantidade de mensagens e estado de revisao devem ser reconheciveis sem abrir detalhes.
- Exibir intake e historico de forma clara e auditavel, sem reescrever o conteudo nem aplicar sumarios automaticos.
- Conectar o status de revisao a uma acao ou fluxo real, evitando que `is_reviewed` exista apenas como badge decorativo.
- Se houver filtros ou agrupamentos, mantelos minimos e diretamente ligados ao trabalho de revisao manual.
- Preservar a separacao entre leitura administrativa e fluxo publico, sem abrir acesso amplo fora do contexto de admin.

## Restricoes
- Nao transformar a area admin em dashboard analitico, CRM ou fila operacional complexa.
- Nao adicionar inferencias automáticas, scores ou classificacoes sensiveis sem necessidade explicitamente validada.
- Nao expor detalhes internos do prompt, provider ou orquestracao junto ao registro da sessao.

## Criterios de pronto
- Existe uma tela administrativa suficiente para localizar e ler sessoes anonimas com clareza.
- O status de revisao tem utilidade operacional real no MVP.
- Estados de erro e vazio sao resolvidos sem linguagem tecnica nem ambiguidade.

## Dependencias
- Sessao persistida e validada pelas tasks 01 e 02.
- Funcoes administrativas do data layer e pagina admin ja existentes.

## Cuidados de execucao
- O melhor resultado aqui vem de legibilidade e foco, nao de mais controles.
- Revisao humana precisa ser apoiada por dados claros, nao por excesso de interface.