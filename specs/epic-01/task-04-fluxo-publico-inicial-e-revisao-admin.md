# Task 04 - Fluxo publico inicial e revisao admin

## Objetivo
Transformar a base tecnica do epico em um fluxo minimo utilizavel: intake publico, transicao para chat e consulta administrativa simples das sessoes registradas.

## Escopo
- Substituir o placeholder atual da home por uma experiencia coerente com o MVP.
- Implementar a transicao entre formulario e chat sem quebrar os contratos definidos anteriormente.
- Criar a pagina administrativa minima para leitura das sessoes.
- Resolver estados essenciais de carregamento, vazio e erro com linguagem calma e nao intrusiva.

## Instrucoes para implementacao
- Organizar componentes de formulario e chat em modulos separados por dominio.
- Garantir que a home publique apenas o fluxo necessario para intake e conversa, sem elementos institucionais desnecessarios.
- Implementar estado local de formulario e de conversa de forma que o payload enviado para as rotas siga exatamente os contratos definidos.
- Garantir auto-scroll do chat, feedback de carregamento e transicao compreensivel entre etapas.
- Criar `app/admin/page.tsx` com leitura enxuta das sessoes e foco em clareza para revisao humana posterior.
- Tratar estados vazios e falhas de API sem expor detalhes sensiveis ou tecnicos demais.
- Preservar uma interface calma, acessivel e simples de explicar durante a demo.

## Restricoes
- Nao transformar a visao admin em painel complexo de operacao.
- Nao depender de autenticacao completa para concluir o MVP deste epico.
- Nao comprometer a arquitetura para acelerar detalhes cosmeticos.

## Criterios de pronto
- A rota principal permite preencher intake e iniciar conversa.
- O chat consome a rota de streaming definida na task 03.
- Existe uma tela administrativa minima que consegue consultar sessoes persistidas.
- A experiencia demonstra o conceito central do produto sem improvisos estruturais.

## Dependencias
- Tasks 01, 02 e 03 suficientemente consolidadas.

## Cuidados de execucao
- A qualidade aqui depende mais de fluxo, hierarquia e clareza do que de volume de interface.
- Cada componente deve nascer desacoplado o bastante para ser refinado nos proximos epicos.