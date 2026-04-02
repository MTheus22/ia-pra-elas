# Task 01 - Base tecnica e contratos centrais

## Objetivo
Definir a fundacao estrutural do MVP para que UI, rotas, camada de IA e persistencia compartilhem contratos consistentes e responsabilidades claras desde o inicio.

## Escopo
- Consolidar a estrutura de pastas necessaria para o MVP previsto no CONTEX geral.
- Criar os tipos centrais do dominio: intake, mensagem, sessao, estado de revisao e payloads de API.
- Formalizar o contrato minimo de variaveis de ambiente e dependencias externas.
- Garantir que os modulos possam evoluir sem dependencia circular nem acoplamento direto entre UI e provider de IA.

## Instrucoes para implementacao
- Criar uma camada de tipos compartilhados em `lib/types` ou estrutura equivalente de baixa friccao.
- Definir contratos para formulario de intake, mensagens do chat, sessao persistida e respostas esperadas das rotas.
- Nomear campos com foco em clareza de dominio e alinhamento com a tabela `sessions` ja existente.
- Centralizar validacoes de formato em um ponto reutilizavel, evitando repeticao entre cliente e servidor.
- Estabelecer uma convencao de onde ficam utilitarios de dominio, factories externas e componentes de UI.
- Manter a organizacao aderente ao App Router, com Server Components por padrao e Client Components apenas quando houver interacao de formulario ou chat.

## Restricoes
- Nao introduzir modelos ou entidades que ainda nao tenham uso claro no MVP.
- Nao misturar detalhes de persistencia ou provedor de IA dentro dos tipos de interface.
- Nao abrir espaco para PII nos contratos principais.

## Criterios de pronto
- Existe um conjunto unico de tipos reutilizavel por paginas, route handlers e camada de dados.
- O repositorio passa a ter uma estrutura previsivel para `components`, `lib/ai`, `lib/types` e rotas futuras.
- Fica claro quais dados entram no intake, quais trafegam no chat e quais sao persistidos em sessoes.
- Uma nova tarefa consegue consumir os contratos sem redefinir interfaces paralelas.

## Dependencias
- Leitura do `CONTEX.md` raiz.
- Leitura do `specs/epic-01/contex.md`.
- Compatibilidade com a migration inicial de `sessions`.

## Cuidados de execucao
- Pensar em contratos pequenos e estaveis, nao em modelos completos de longo prazo.
- Priorizar nomes que facam sentido para outra IA continuar o trabalho sem contexto oral.