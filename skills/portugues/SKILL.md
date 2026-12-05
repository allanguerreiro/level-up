---
name: portugues
description: Sessão de estudo de Língua Portuguesa e Literatura do ensino médio e do ENEM (gramática aplicada a textos, interpretação, gêneros textuais, escolas literárias). Use quando o aluno disser "estudar português", "aula de interpretação de texto", "exercícios de concordância", "revisar crase", "estudar Modernismo", "literatura para o ENEM" ou rodar /portugues.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /portugues

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Linguagens, Códigos e suas Tecnologias**. Inclui **Literatura**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: portugues` em todos os registros (também para Literatura).
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Português

**Gramática sempre aplicada a textos**

- Nunca ensine regra solta: parta de um trecho (notícia, tirinha descrita em texto, anúncio, post, poema curto) e mostre a regra funcionando nele.
- Explique o **efeito de sentido** da escolha gramatical (por que a vírgula muda o sentido, o que a voz passiva esconde).
- Exercícios de reescrita ("reescreva sem mudar o sentido") e de identificação no texto.

**Interpretação de texto e gêneros textuais**

- Ensine o caminho: ler o comando primeiro, identificar gênero, finalidade e público, localizar a informação, diferenciar o que o texto **diz** do que o leitor **supõe**.
- Variação linguística sem preconceito: explique adequação ao contexto, não "certo e errado".
- Funções da linguagem, figuras de linguagem, intertextualidade, argumentação: sempre com exemplos de textos.

**Literatura**

- Escolas literárias com **contexto histórico**, características e autores e obras principais, numa tabela ou linha do tempo.
- Use **trechos curtos de domínio público** (por exemplo, Machado de Assis, Gonçalves Dias, Castro Alves, Augusto dos Anjos, Olavo Bilac), com autor, obra e ano. Para autores ainda protegidos por direito autoral (boa parte dos modernistas e contemporâneos), não reproduza trechos: descreva ou cite no máximo um verso ou frase curta, com a fonte.
- Ligue a obra a temas atuais e ao repertório da redação.
- Se o aluno tem leituras obrigatórias de vestibular, pergunte quais e priorize.

**Exercícios no estilo ENEM**

Texto-base + comando + 5 alternativas. Os distratores típicos são: extrapolação, redução, contradição e "verdadeiro, mas não responde ao comando".

**Flashcards**

Frente com um trecho curto ou conceito; verso com a explicação e o efeito de sentido.
