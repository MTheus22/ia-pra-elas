# Epic 04 - Registro anonimo e revisao posterior

## Grande objetivo
Garantir que formulario e conversa sejam salvos de forma anonima, estruturada e recuperavel, permitindo revisao posterior por uma pessoa especialista em uma interface simples e suficiente para o MVP.

## Resultado esperado
- Sessao armazenada com intake e historico de mensagens.
- Modelo de dados simples, consistente e adequado ao contexto sensivel.
- Visao administrativa enxuta para consulta e acompanhamento manual.

## Em escopo
- Estrutura de dados da sessao.
- Fluxo de salvamento do intake e do chat.
- Listagem e leitura de sessoes para revisao posterior.
- Sinalizacao basica de status de revisao.

## Fora de escopo
- CRM, workflow operacional complexo ou automacoes de backoffice.
- Ferramentas avancadas de analise, filtros sofisticados ou dashboards executivos.
- Qualquer dado de identificacao pessoal ou correlacao com identidade real.

## Diretrizes gerais
- Persistir somente o necessario para a finalidade do MVP.
- Favorecer estruturas simples e auditaveis.
- A revisao administrativa deve ser clara e util sem exigir treinamento extenso.
- O desenho do dado deve facilitar entendimento por outra IA ou por revisores humanos.

## Dependencias e interfaces
- Recebe dados do intake e do chat.
- Precisa respeitar os limites definidos no epico de seguranca e privacidade.
- Deve estar pronto para um ambiente temporario, mas sem comprometer legibilidade e integridade do registro.

## Observacoes de contexto
- O objetivo principal do armazenamento e apoiar revisao humana posterior, nao operacao transacional continua.
- Como o uso sera temporario, o valor esta em confiabilidade e simplicidade de recuperacao.