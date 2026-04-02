# Epic 06 - Deploy temporario e operacao da demonstracao

## Grande objetivo
Preparar a aplicacao para ser publicada em uma nuvem ainda a definir, funcionar com previsibilidade durante a palestra e depois poder ser retirada do ar com baixo atrito, preservando apenas o que for necessario para analise posterior.

## Resultado esperado
- Caminho claro de configuracao, deploy e verificacao antes da apresentacao.
- Operacao simples o suficiente para um contexto pontual e controlado.
- Plano basico para subida, monitoramento minimo, coleta e desativacao.

## Em escopo
- Parametros operacionais para ambiente de demonstracao.
- Configuracao minima de secrets, variaveis e integracoes externas.
- Checklist de readiness para uso ao vivo.
- Encerramento da operacao e retirada do ar apos a coleta.

## Fora de escopo
- Plataforma de producao permanente com alta disponibilidade.
- Esteira completa de SRE, multi-regiao, autoscaling sofisticado ou operacao 24x7.
- Governanca extensa de ambientes e ciclos longos de manutencao.

## Diretrizes gerais
- O deploy deve ser simples, repetivel e rapido de explicar.
- A operacao deve assumir tempo de vida curto e risco controlado.
- Segredos e acessos precisam ser minimamente organizados, mesmo em ambiente temporario.
- O processo de desligamento deve fazer parte do plano desde o inicio.

## Dependencias e interfaces
- Depende da maturidade minima dos epicos de arquitetura, chat, dados e seguranca.
- Fecha o ciclo do MVP ao conectar implementacao com uso real na palestra.

## Observacoes de contexto
- A aplicacao nao precisa nascer como produto permanente; precisa nascer pronta para uma execucao confiavel e finita.
- A abstracao do provedor de nuvem deve permanecer aberta por enquanto, sem amarrar decisoes cedo demais.