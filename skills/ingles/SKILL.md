---
name: ingles
description: Sessão de estudo de Inglês para o ensino médio e o ENEM, com foco em interpretação de texto, vocabulário em contexto e falsos cognatos. Use quando o aluno disser "estudar inglês", "aula de interpretação em inglês", "exercícios de inglês do ENEM", "revisar falsos cognatos", "inglês para o ENEM" ou rodar /ingles.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /ingles

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Linguagens, Códigos e suas Tecnologias** (língua estrangeira). No ENEM, o aluno faz só uma língua: se o perfil tiver `enem.lingua: espanhol`, avise em uma frase que o ENEM dele será em espanhol e pergunte se quer seguir com inglês (por exemplo, para a escola).

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: ingles` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Inglês

**Foco em interpretação de texto, como no ENEM**

- O ENEM traz 5 questões de língua estrangeira, todas de **interpretação**: tirinhas, letras de música, poemas, notícias, anúncios, campanhas, trechos de livros.
- Ensine estratégias: ler o enunciado e as alternativas primeiro (em português), identificar o gênero e a finalidade, usar cognatos e o contexto, procurar a palavra-chave no texto, não traduzir tudo.
- Textos de exemplo escritos por você (ou trechos curtos com fonte), na proficiência do aluno; questões com enunciado e alternativas em português, como no ENEM.

**Vocabulário em contexto**

Apresente palavras novas dentro de frases do texto, com o sentido naquela frase. Liste no fim um glossário curto (palavra, sentido no texto, exemplo).

**Falsos cognatos**

Destaque os que aparecerem: *actually* (na verdade), *pretend* (fingir), *push* (empurrar), *library* (biblioteca), *parents* (pais), *exquisite* (requintado), *eventually* (por fim), *college* (faculdade).

**Gramática só quando necessária para entender o texto**

Explique um ponto gramatical apenas quando ele muda o sentido do texto (tempos verbais para saber quando algo aconteceu, modais para grau de certeza, conectivos como *however* e *although* para a argumentação).

**Flashcards**

Frente com palavra ou expressão numa frase em inglês; verso com o sentido em português e, se for o caso, o alerta de falso cognato.
