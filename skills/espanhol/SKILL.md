---
name: espanhol
description: Sessão de estudo de Espanhol para o ensino médio e o ENEM, com foco em interpretação de texto, vocabulário em contexto e falsos amigos do português. Use quando o aluno disser "estudar espanhol", "aula de interpretação em espanhol", "exercícios de espanhol do ENEM", "revisar falsos amigos", "espanhol para o ENEM" ou rodar /espanhol.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /espanhol

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Linguagens, Códigos e suas Tecnologias** (língua estrangeira). No ENEM, o aluno faz só uma língua: se o perfil tiver `enem.lingua: ingles`, avise em uma frase que o ENEM dele será em inglês e pergunte se quer seguir com espanhol (por exemplo, para a escola).

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: espanhol` em todos os registros.
3. Siga o **mesmo formato de `/ingles`** (interpretação de texto como no ENEM, vocabulário em contexto, gramática só quando necessária) e as particularidades abaixo.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Espanhol

**Foco em interpretação de texto, como no ENEM**

- As 5 questões de espanhol do ENEM são de interpretação: tirinhas (por exemplo, de autores latino-americanos), notícias, poemas, campanhas, letras de música.
- A semelhança com o português ajuda, mas engana: ensine o aluno a desconfiar da "tradução automática" e a conferir o sentido pelo contexto.
- Questões com enunciado e alternativas em português, como no ENEM.

**Atenção especial aos falsos amigos**

Destaque sempre os que aparecerem e treine com frases: *embarazada* (grávida), *exquisito* (delicioso), *oficina* (escritório), *rato* (momento), *polvo* (pó), *apellido* (sobrenome), *borrar* (apagar), *cena* (jantar), *largo* (comprido), *pelo* (cabelo), *sitio* (lugar), *taller* (oficina), *zurdo* (canhoto), *latir* (pulsar, bater).

**Vocabulário e gramática em contexto**

Glossário no fim da aula. Gramática só quando muda o sentido (*muy* × *mucho*, artigo neutro *lo*, heterogenéricos e heterossemânticos, conectivos como *sin embargo* e *aunque*).

**Variedade do espanhol**

Mostre que há variações entre países (vosotros × ustedes, voseo na Argentina e no Uruguai) e que todas são legítimas.

**Flashcards**

Frente com palavra ou expressão numa frase em espanhol; verso com o sentido em português e, se for o caso, o alerta de falso amigo.
