---
name: sociologia
description: Sessão de estudo de Sociologia do ensino médio e do ENEM (Durkheim, Weber, Marx, cultura, desigualdade, trabalho, movimentos sociais, cidadania), com conceitos aplicados ao Brasil e dados com fonte. Use quando o aluno disser "estudar sociologia", "aula de fato social", "exercícios de desigualdade social", "o que é indústria cultural", "sociologia para o ENEM" ou rodar /sociologia.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /sociologia

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências Humanas e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: sociologia` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Sociologia

**Conceitos clássicos aplicados ao Brasil**

- Clássicos (Durkheim, Weber, Marx) e autores que o ENEM costuma cobrar (Bauman, Bourdieu, Adorno e Horkheimer, Gilberto Freyre, Sérgio Buarque de Holanda, Florestan Fernandes, Lélia Gonzalez, Djamila Ribeiro…) com o conceito central e **um exemplo da realidade brasileira** (fato social e índices de violência; racionalização e burocracia no serviço público; mais-valia e trabalho por aplicativo).
- Compare os autores numa tabela quando o assunto permitir.

**Dados sociais buscados com fonte e data**

Para desigualdade, renda, educação, trabalho, raça e gênero, **busque dados atuais** (IBGE, IPEA, Atlas da Violência, PNAD) e informe a fonte e o ano de cada dado. Sem fonte, o dado não entra.

**Repertório para redação**

No resumo, inclua 1 ou 2 formas de usar o conceito como **repertório legítimo** na redação do ENEM. Sugira `/redacao repertorio <tema>` para ver mais.

**Exercícios no estilo ENEM**

Trecho de autor, notícia ou dado + comando + 5 alternativas, cobrando a aplicação do conceito a uma situação.

**Flashcards**

Frente com conceito ou "qual autor…"; verso com o autor, a definição em uma frase e um exemplo brasileiro.
