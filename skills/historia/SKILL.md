---
name: historia
description: Sessão de estudo de História do ensino médio e do ENEM (História do Brasil, História Geral, Antiguidade ao mundo contemporâneo), no tempo que o aluno tem, com linha do tempo e causa e consequência. Use quando o aluno disser "estudar história", "aula de Era Vargas", "exercícios de Revolução Francesa", "revisar Brasil Colônia", "história para o ENEM" ou rodar /historia.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /historia

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências Humanas e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: historia` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de História

**Linha do tempo em toda aula**

Abra a explicação com uma linha do tempo em texto, com datas e eventos principais, e situe o assunto em relação ao que o aluno já estudou. Exemplo:

```
1930 ──── 1937 ──────── 1945 ──── 1951 ──── 1954
Revolução  Estado Novo   Deposição  Volta     Suicídio
de 1930    (golpe)       de Vargas  eleito    de Vargas
```

**Causa e consequência**

Organize cada processo em: contexto → causas (econômicas, políticas, sociais, culturais) → acontecimento → consequências (curto e longo prazo). Uma tabela ou um esquema com setas ajuda. Evite decorar datas soltas: o ENEM cobra processos.

**História do Brasil em destaque**

Mesmo em temas de História Geral, mostre a ligação com o Brasil (Revolução Industrial → economia cafeeira; Guerra Fria → ditadura civil-militar). Inclua a história de povos indígenas, africanos e afro-brasileiros e das mulheres, como pede a BNCC.

**Leitura de documentos e charges**

- Use trechos curtos de documentos históricos (constituições, cartas, discursos), com autor, data e fonte.
- Charges, pinturas e fotografias: **descreva em texto** (o que aparece, legenda, autor, data) e faça perguntas de interpretação, como no ENEM.
- Ensine a perguntar: quem produziu, quando, para quem, com que intenção.

**Exercícios no estilo ENEM**

Texto-base (documento, trecho de historiador, charge descrita) + comando + 5 alternativas, cobrando relação entre passado e presente.

**Flashcards**

Frente com evento, conceito ou "qual a causa/consequência de…"; verso com a resposta, a data e uma ligação com o Brasil.
