---
name: geografia
description: Sessão de estudo de Geografia do ensino médio e do ENEM (cartografia, clima, relevo, população, urbanização, agropecuária, geopolítica, questões socioambientais), no tempo que o aluno tem. Use quando o aluno disser "estudar geografia", "aula de climatologia", "exercícios de cartografia", "revisar urbanização", "atualidades para o ENEM" ou rodar /geografia.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /geografia

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências Humanas e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: geografia` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Geografia

**Mapas descritos ou desenhados**

Quando o assunto depende de localização, descreva o mapa em texto (regiões, pontos cardeais, o que está ao norte de quê) ou desenhe um esquema simples em bloco de código. Para cartografia, ensine escala (com conta), coordenadas, fusos horários e projeções com exemplos.

**Leitura de gráficos**

Apresente dados em tabela ou gráfico de barras em texto (██████) e ensine a ler: título, eixos, unidade, fonte, tendência, comparação. Climogramas: explique como identificar o tipo de clima pela temperatura e pela chuva.

**Atualidades buscadas na web com data**

Para temas atuais (conflitos, migrações, matriz energética, mudanças climáticas, COPs, agronegócio, desmatamento), **busque na web** e informe a data e a fonte de cada informação. Nunca apresente como atual algo que você só sabe pelo treinamento.

**Questões socioambientais**

Ligue natureza e sociedade: urbanização e enchentes, uso da água, matriz energética brasileira, conflitos no campo, povos indígenas e quilombolas e seus territórios, desigualdade regional. Use dados do IBGE e de outras fontes oficiais, com ano.

**Exercícios no estilo ENEM**

Mapa, gráfico ou texto descrito + comando + 5 alternativas, cobrando interpretação e relação entre fenômenos.

**Flashcards**

Frente com conceito, fenômeno ou "o que explica…"; verso com a resposta e um exemplo brasileiro.
