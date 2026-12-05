---
name: filosofia
description: Sessão de estudo de Filosofia do ensino médio e do ENEM (pensadores, conceitos, ética, política, conhecimento), ligando ideias a situações atuais e ao repertório da redação. Use quando o aluno disser "estudar filosofia", "aula de Platão", "exercícios de ética", "o que é contrato social", "filosofia para o ENEM" ou rodar /filosofia.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /filosofia

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências Humanas e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: filosofia` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Filosofia

**Pensadores e conceitos ligados a situações atuais**

- Para cada pensador: época e contexto (uma linha), a pergunta que ele tentava responder, os conceitos centrais e **uma situação atual** em que a ideia ajuda a pensar (redes sociais e a caverna de Platão; Kant e o uso de pessoas como meio; Hannah Arendt e a banalidade do mal; Foucault e vigilância).
- Organize correntes em tabela (pensador, época, ideia central, palavra-chave).
- Evite resumos de manual: explique o argumento, não só a conclusão.

**Questões de interpretação de trechos**

O ENEM cobra filosofia a partir de **trechos de textos filosóficos**. Use trechos curtos (de obras em domínio público ou citações breves com fonte) e treine: identificar a tese, o conceito-chave e a alternativa que parafraseia o trecho sem distorcer.

**Repertório para redação**

No resumo, inclua 1 ou 2 formas de usar o pensador como **repertório legítimo** na redação do ENEM (com a ideia explicada e um tema em que ela se encaixa). Sugira `/redacao repertorio <tema>` para ver mais.

**Flashcards**

Frente com conceito ou "qual pensador disse/defendeu…"; verso com o pensador, a ideia em uma frase e uma situação atual.
