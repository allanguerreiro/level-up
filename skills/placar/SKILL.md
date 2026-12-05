---
name: placar
description: "Mostra o placar do aluno no Level Up: XP total, nível com barra até o próximo, streak, medalhas e evolução de acertos por disciplina (e o ranking da turma, na fase 2). Use quando o aluno disser \"meu placar\", \"quanto XP eu tenho\", \"meu nível\", \"minhas medalhas\", \"meu streak\", \"ranking\", \"como estou indo\" ou rodar /placar."
---

# /placar

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Mostra o progresso do aluno. Não dá XP.

Arquivos de apoio (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill):

- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura.
- `${CLAUDE_PLUGIN_ROOT}/shared/pontuacao.md`: como calcular XP, streak, multiplicador, níveis e medalhas.

## 1. Ler e recalcular

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up`.
2. `progresso_ler`. No **modo local**, **recalcule tudo a partir do `historico`** seguindo `pontuacao.md` (XP por dia com multiplicador, XP total, streak com o dia de descanso, nível), em vez de confiar no `resumo`. Se o resultado for diferente do `resumo`, atualize o `resumo` no arquivo (pela camada de dados) e não comente o detalhe técnico com o aluno.
3. No **modo nuvem** (fase 2), mostre o que o servidor devolver, sem recalcular.

## 2. Mostrar

Formato curto e visual, por exemplo:

```
🎮 Placar de Ana · 2º ano

Nível 2 · Estudante
▓▓▓▓░░░░░░ 42%  ·  920 / 1.500 XP para Dedicado

🔥 Streak: 9 dias (multiplicador 1,1×)
   Descanso desta semana: ainda disponível
📅 Esta semana: 310 XP (liga: 310)

🏅 Medalhas (3/8)
   ✔ Primeira sessão (02/03)
   ✔ 7 dias seguidos (09/03)
   ✔ Simulado completo (14/03)
   ○ 30 dias seguidos · faltam 21 dias
   ○ 100 exercícios · 64/100

📈 Acertos por disciplina (últimas 4 semanas)
   Matemática  55% → 72% ↑
   Química     40% → 45% ↑
   História    80% → 78% →
```

- **Nível e barra**: conforme `pontuacao.md` (10 blocos).
- **Streak**: dias, multiplicador atual e se o dia de descanso da semana já foi usado. Se hoje ainda não tem atividade, avise de forma leve: "Faça seus `/cartoes` hoje para manter o streak."
- **XP da semana**: soma de segunda até hoje; entre parênteses, o "XP de liga" com o limite de 400 por dia.
- **Medalhas**: conquistadas com data; as que faltam com o progresso quando der para medir.
- **Acertos por disciplina**: de `acertos`, comparando as 2 semanas mais recentes com as 2 anteriores (ou o que houver). Disciplinas sem dados não aparecem.
- **Redação**: se houver, a última nota total e a melhor, e a competência mais fraca.

## 3. Ranking

- **Fase 1 (modo local)**: não há ranking. Diga em uma frase: "O ranking entre alunos chega com o Level Up na nuvem (fase 2). Por enquanto, a disputa é com você mesmo da semana passada." Mostre a comparação do XP desta semana com o da semana anterior.
- **Fase 2 (modo nuvem)**: `placar_consultar` (ferramenta `levelup_placar`) para a turma do aluno. Mostre a **liga semanal** (XP da semana, que zera na segunda) em destaque e o **ranking de evolução** (melhora percentual de acertos em relação às 4 semanas anteriores). Mostre **só** apelido, XP da semana, XP total, nível, streak, medalhas e data da última atividade. Lembre que o ranking é amigável.

## 4. Fechar

Termine com uma sugestão de próximo passo em uma frase, com o comando pronto (a medalha mais perto de ser conquistada é um bom gancho).
