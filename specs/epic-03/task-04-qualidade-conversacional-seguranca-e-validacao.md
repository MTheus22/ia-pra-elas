# Task 04 - Qualidade conversacional, seguranca e validacao

## Objetivo
Definir como validar que a camada de IA esta correta nao apenas tecnicamente, mas tambem em tom, seguranca, continuidade e integridade do historico.

## Escopo
- Cobertura de testes para prompt, validacoes, rota de chat e fluxo conversacional.
- Criterios de aceitacao para respostas da assistente.
- Cenários de erro, interrupcao e regressao de guardrails.
- Registro operacional do que ja esta validado e do que ainda e risco aberto.

## Instrucoes para implementacao
- Cobrir em testes as regras que nao podem regredir: ownership de `system`, saneamento do historico, ultima mensagem da request vinda da usuaria e proibicao de persistir mensagens internas.
- Validar o prompt builder pelo que ele garante de comportamento, nao por coincidencia de texto irrelevante.
- Adicionar leitura de integracao para a rota de chat quando isso trouxer confianca real sobre contrato, erro e streaming.
- Registrar criterios minimos para considerar uma resposta aceitavel: acolhimento, clareza, ausencia de diagnostico, ausencia de prescricao definitiva e ausencia de coleta de PII.
- Incluir cenarios de falha relevantes para o MVP: provider indisponivel, stream interrompido, payload invalido e encerramento sem conversa real.
- Atualizar `progress.md` do epico sempre que uma lacuna relevante for fechada ou um novo risco for descoberto.

## Restricoes
- Nao escrever testes apenas para confirmar implementacao atual sem tensionar os riscos reais.
- Nao tratar streaming funcionando como sinonimo de experiencia segura ou adequada.
- Nao usar fixtures ou mocks que escondam contaminacao de historico ou violacao de contrato.

## Criterios de pronto
- Existe uma visao objetiva do que ja esta protegido por testes e do que continua sendo risco conhecido.
- Guardrails centrais da camada de IA possuem cobertura suficiente para evitar regressao silenciosa.
- O epico pode evoluir sem depender apenas de avaliacao manual a cada mudanca.

## Dependencias
- Tasks 01, 02 e 03 ao menos consolidadas em nivel funcional.
- Infra de testes ja existente no repositorio.

## Cuidados de execucao
- Neste produto, qualidade conversacional e requisito funcional, nao acabamento opcional.
- O objetivo da validacao e detectar falhas reais de tom, contrato e seguranca antes que elas aparecam na demo ou na revisao humana.