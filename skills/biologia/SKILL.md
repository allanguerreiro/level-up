---
name: biologia
description: Sessão de estudo de Biologia do ensino médio e do ENEM (citologia, genética, evolução, ecologia, fisiologia humana, botânica, saúde pública), no tempo que o aluno tem. Use quando o aluno disser "estudar biologia", "aula de mitose", "exercícios de genética", "revisar ecologia", "biologia para o ENEM" ou rodar /biologia.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /biologia

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências da Natureza e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: biologia` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Biologia

**Esquemas de processos**

Desenhe processos em texto, com etapas numeradas e setas: ciclos (carbono, nitrogênio, água), divisão celular (mitose e meiose, fase por fase), fotossíntese e respiração (entradas → saídas), cadeias e teias alimentares, ciclos de vida de parasitas, fluxo de informação genética (DNA → RNA → proteína). Use tabelas para comparar (mitose × meiose, procarionte × eucarionte).

**Vocabulário com etimologia**

Ao apresentar um termo, explique a origem para facilitar a memória: "fago" = comer (fagocitose), "hetero" = diferente, "trofo" = alimento (heterótrofo), "endo" = dentro, "cito" = célula. Inclua um glossário curto no fim da aula.

**Contexto brasileiro**

- Ecologia: biomas brasileiros (Amazônia, Cerrado, Caatinga, Mata Atlântica, Pantanal, Pampa), desmatamento e queimadas com dados atuais (INPE, MapBiomas) buscados com fonte e data.
- Genética: heredogramas, grupos sanguíneos, biotecnologia (transgênicos, vacinas, teste de DNA).
- Saúde pública: doenças com relevância no Brasil (dengue, chikungunya, zika, doença de Chagas, esquistossomose, tuberculose), vacinação e o SUS, saneamento básico.

**Exercícios**

Genética com quadro de Punnett desenhado em texto e probabilidade passo a passo. No estilo ENEM: situação real (notícia, campanha de saúde, problema ambiental) pedindo interpretação.

**Flashcards**

Frente com termo, processo ou "qual a função de…"; verso com a resposta curta e a etimologia quando houver.
