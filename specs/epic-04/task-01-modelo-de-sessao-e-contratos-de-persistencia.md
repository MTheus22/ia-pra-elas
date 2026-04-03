# Task 01 - Modelo de sessao e contratos de persistencia

## Objetivo
Consolidar a definicao da sessao persistida para que schema, tipos e validacoes expressem com clareza quais dados anonimos entram no registro e quais dados devem permanecer fora dele.

## Escopo
- Estrutura da entidade `sessions` e aderencia ao objetivo do produto.
- Tipos compartilhados de sessao e payload de persistencia.
- Validacoes de integridade do `form_data` e do `chat_history` salvo.
- Alinhamento entre migration, tipos de dominio e borda HTTP.

## Instrucoes para implementacao
- Tratar a migration versionada como fonte de verdade do dado persistido e evoluir schema apenas se houver necessidade real do fluxo de revisao.
- Garantir alinhamento explicito entre tabela `sessions`, tipos em `lib/types` e schema de validacao usado pela API de persistencia.
- Definir o contrato de `chat_history` como historico publico e revisavel, nao como estrutura interna da orquestracao do chat.
- Preservar o uso de `jsonb` para intake e historico enquanto isso continuar suficiente para o MVP e para leitura administrativa simples.
- Verificar se as restricoes atuais do banco e da validacao cobrem o minimo necessario para evitar objetos malformados ou historicos sem troca real.
- Registrar no epico quais campos sao obrigatorios, quais defaults sao esperados e qual semantica cada coluna representa.

## Restricoes
- Nao adicionar colunas por antecipacao para analytics, observabilidade, score, IP, user-agent ou qualquer correlacao com identidade real.
- Nao confundir mensagem visivel com prompt interno, bootstrap oculto ou artefato tecnico de stream.
- Nao abrir espaco no contrato para `system` ou metadados internos no registro salvo.

## Criterios de pronto
- Existe um contrato unico e auditavel para a sessao persistida.
- Schema, tipos e validacoes contam a mesma historia sobre o que pode ser salvo.
- Fica claro para outra IA o que pertence ao registro permanente e o que deve continuar efemero.

## Dependencias
- Migration atual de `sessions`.
- Tipos e validacoes centrais do repositorio.
- Contexto do epico 03 sobre separacao entre historico visivel e contexto oculto.

## Cuidados de execucao
- Sempre perguntar se um dado melhora a revisao humana antes de permitir que ele seja persistido.
- Se houver duvida entre flexibilidade futura e clareza atual, preferir clareza atual.