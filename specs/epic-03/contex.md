# Epic 03 - Conversa assistida por IA com tom empatico

## Grande objetivo
Construir a experiencia de conversa em que a IA assume a interacao apos o intake, utilizando o contexto coletado para responder com empatia, validacao emocional e perguntas abertas, sem ultrapassar limites de seguranca e escopo.

## Resultado esperado
- Chat com respostas em streaming e sensacao de conversa fluida.
- Prompting e orquestracao capazes de incorporar o intake como contexto oculto.
- Comportamento consistente com o papel de acolhimento, sem aconselhamento definitivo.

## Em escopo
- Contrato de mensagens e ciclo de conversa.
- Montagem de contexto sistemico a partir do intake.
- Diretrizes de persona, tom e limites da assistente.
- Streaming, continuidade da conversa e encerramento da sessao.

## Fora de escopo
- Agentes complexos, memoria de longo prazo ou automacoes avancadas.
- Diagnostico psicologico, orientacao juridica definitiva ou resposta de emergencia automatizada.
- Dependencia rigida de um unico provedor ou modelo.

## Diretrizes gerais
- A IA deve acolher, validar sentimentos e convidar a elaboracao com perguntas gentis.
- O sistema deve evitar respostas prescritivas, frias ou excessivamente mecanicas.
- O contexto do intake deve enriquecer a conversa sem ser exposto de maneira artificial.
- A arquitetura deve permitir troca futura de provedor sem reescrever o produto inteiro.

## Dependencias e interfaces
- Recebe o contexto estruturado do intake.
- Alimenta a persistencia anonima com historico completo da conversa.
- Precisa estar alinhado com as guardrails de seguranca e privacidade.

## Observacoes de contexto
- A qualidade percebida da demo depende fortemente da naturalidade e do limite correto da assistente.
- O objetivo nao e resolver a situacao da usuaria, e sim acolher e registrar uma conversa inicial util para revisao humana posterior.