---
name: relatorio
description: "Relatório de desempenho do aluno no Level Up, por disciplina: acerto com a base de cada número, tendência, pontos fortes e fracos por conteúdo, causas dos erros e o que melhorar, com comandos prontos; salva o relatório na pasta de estudos. Use quando o aluno disser \"meu relatório\", \"pontos fortes e fracos\", \"onde estou mal\", \"como estou em química?\", \"o que preciso melhorar\", \"relatório de matemática\" ou rodar /relatorio."
argument-hint: "[disciplina] [últimas N semanas | desde AAAA-MM-DD]"
---

# /relatorio

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Diagnóstico por disciplina a partir dos dados do próprio aluno. **Não dá XP** e não conta como dia ativo (é só leitura, como o `/placar`).

Argumentos recebidos: `$ARGUMENTS`

Arquivos de apoio (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill):

- `${CLAUDE_PLUGIN_ROOT}/shared/sem-invencao.md`: **obrigatório**. Nenhum número ou afirmação sem dado gravado.
- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura e gravação.
- `${CLAUDE_PLUGIN_ROOT}/shared/formato-arquivos.md`: formato do progresso, do caderno de erros e do relatório salvo.
- `references/classificacao.md` (nesta skill): amostra mínima, forte e fraco, tendência e ações. **Siga a regra à risca**; não use outro critério.

## 1. Ler os argumentos

- **Disciplina** (opcional): o identificador sem acento (`quimica`, `matematica`…). Aceite o nome com acento ou em palavras ("química"). Sem disciplina: todas as que têm dados.
- **Período** (opcional): "últimas N semanas" ou "desde AAAA-MM-DD" (aceite "desde 3 de novembro"). Padrão: tudo.

## 2. Ler os dados

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up`.
2. `progresso_ler`: `acertos`, `historico`, `redacoes`. Em `acertos`, respeite `origem` conforme `references/classificacao.md`, §1: linhas antigas (sem `origem`) só no acerto da disciplina; simulado à parte. Um `progresso.json` da 0.1 é migrado antes (`pontuacao.md`, §7).
3. `erros_ler`: todos os itens (abertos e resolvidos).
4. Filtre pelo período e pela disciplina.

**Sem dados** no filtro: diga numa frase ("Ainda não tenho questões de Física registradas para montar o relatório.") e sugira a primeira sessão com o comando pronto. Não salve relatório vazio.

## 3. Calcular

Para cada disciplina com dados, siga `references/classificacao.md`:

1. Acerto da disciplina (com a base).
2. Tendência (§3).
3. Acerto na 1ª tentativa (§4).
4. Cada conteúdo: forte, em desenvolvimento, fraco ou dados insuficientes (§2), com a base.
5. Causas dos erros e erros abertos.
6. Até 3 ações (§5).

**Redação**, se houver linhas em `redacoes` no período: última nota, melhor nota, média de cada competência (C1 a C5, arredondada para baixo) e a competência de menor média. Ação: `/redacao tema` focando nessa competência.

**Simulados**: não têm disciplina; se houver no período (`simulados`, ou linhas `origem: simulado`), mostre à parte a lista com data e `certas de total`.

**Linhas antigas**: se a disciplina tem linhas sem `origem`, diga numa linha que as sessões anteriores à 0.3.1 entram no acerto geral, mas não nos pontos fortes e fracos, porque não separavam os assuntos.

## 4. Mostrar

Uma disciplina por bloco, na ordem: as de `foco.dificuldade` primeiro, depois as demais por número de questões. Formato curto, por exemplo:

```
📊 Relatório de Ana · 01/11 a 30/11

🧪 Química · 64% · 24 de 37 questões · estável →
   1ª tentativa: 70% das acertadas
   ✔ Forte: Soluções 85% (12 de 14)
   ◐ Em desenvolvimento: Ligações 62% (5 de 8)
   ✖ Fraco: Mol 40% (4 de 10)
   … Dados insuficientes: Estequiometria (3 de 5 · falta 1 questão)
   Erros: 4 no período · causa provável registrada: 3 de conceito, 1 de conta · 2 abertos
   O que melhorar
   1. Mol está em 40% → /quimica Mol 40 min
   2. 3 dos 4 erros têm causa provável de conceito → rever a explicação de Mol antes dos exercícios
   3. 2 erros abertos → /erros quimica
```

- Cada linha de "O que melhorar" começa pelo dado que a motivou.
- Disciplina sem conteúdo com amostra mínima: mostre só o acerto geral e "ainda não há dados suficientes para apontar pontos fortes e fracos".
- Termine com **uma frase** de incentivo ligada a um ponto forte real (se houver) e com a ação de maior prioridade.

## 5. Salvar

`material_salvar` em `relatorios/relatorio-AAAA-MM-DD.md` (ou `relatorio-AAAA-MM-DD-<disciplina>.md` quando filtrado), com o período, a data de geração e o mesmo conteúdo mostrado. Diga ao aluno onde ficou salvo. Se houver um relatório anterior da mesma disciplina (`material_ler`), compare o acerto geral com ele numa linha ("No relatório de 01/11 você estava com 55%.").

## 6. Limites

- O relatório mede o aluno contra ele mesmo. Pedido de comparação com colegas: explique em uma frase que o Level Up é pessoal e local.
- Não mude o perfil, a proficiência nem os planos aqui; sugira o comando que faz isso (`/configurar-level-up`, `/planejamento`).
- Bem-estar (`motor-sessao.md`): se o relatório mostrar quedas e o aluno parecer desanimado, acolha e lembre que os números mostram onde estudar, não quem ele é.
