# Task 02 - Persistencia anonima e acesso a dados

## Objetivo
Consolidar a base de dados e a camada de acesso a sessoes anonimas, deixando explicito como dados sensiveis sao gravados, lidos e atualizados com seguranca suficiente para o MVP.

## Escopo
- Revisar a aderencia da tabela `sessions` ao contrato do produto.
- Organizar as factories e funcoes de acesso a dados de forma previsivel.
- Definir a responsabilidade de cada cliente Supabase ja existente.
- Preparar o caminho para escrita publica anonima e leitura administrativa controlada.

## Instrucoes para implementacao
- Validar que a tabela `sessions` cobre os campos necessarios para intake, historico do chat e revisao manual.
- Se houver ajuste de schema, faze-lo por migration incremental, sem reescrever a base atual.
- Criar funcoes de leitura e escrita orientadas ao dominio de sessao, em vez de espalhar queries diretamente por paginas e rotas.
- Explicitar quando usar cliente de browser, cliente de server e cliente admin.
- Garantir que o fluxo publico nao dependa de privilegios administrativos para gravar sessoes.
- Preservar o principio de anonimato inclusive nas mensagens de erro e nos dados retornados por API.

## Restricoes
- Nao introduzir autenticacao obrigatoria do usuario final.
- Nao adicionar colunas para identificacao pessoal, rastreamento de dispositivo ou auditoria detalhada desnecessaria.
- Nao expor leitura ampla de sessoes no contexto publico.

## Criterios de pronto
- Existe um caminho claro para persistir uma sessao anonima completa.
- Existe um caminho claro para listar e inspecionar sessoes em contexto administrativo.
- As responsabilidades de acesso ao banco ficam explicitas e consistentes com RLS e com o uso de service role.
- O restante do sistema pode consumir uma interface de repositorio simples, sem conhecer detalhes da query.

## Dependencias
- Contratos centrais definidos na task 01.
- Migration inicial de `sessions` como ponto de partida.

## Cuidados de execucao
- Pensar primeiro em clareza operacional e seguranca minima, depois em conveniencia.
- Evitar que o schema cresca antes de existir necessidade comprovada no fluxo.