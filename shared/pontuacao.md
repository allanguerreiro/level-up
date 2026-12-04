# Pontuação: XP, streak, níveis e medalhas

Regras de gamificação do Level Up. A pontuação premia esforço e constância mais do que acerto bruto, para o aluno com mais dificuldade não desanimar.

- **Modo local (fase 1):** o Claude aplica estas regras recalculando tudo a partir do `historico` de `progresso.json`. Nunca somar de cabeça em cima de um total anterior.
- **Modo nuvem (fase 2):** o servidor faz o cálculo e devolve o resultado. O Claude só exibe.

## 1. Tabela de XP (XP base)

| Ação | `tipo` no histórico | XP base | Limite |
| --- | --- | --- | --- |
| Setup concluído | `setup` | +100 | Uma vez na vida |
| Sessão de disciplina concluída | `sessao` | +50 | — |
| Exercício certo na 1ª tentativa | `exercicio_1a` | +10 | — |
| Exercício certo na 2ª tentativa | `exercicio_2a` | +5 | — |
| Exercício errado, mas resolução revisada | `exercicio_revisado` | +2 | — |
| Cartões do dia | `cartoes` | +20 | Uma vez por dia |
| Redação entregue para correção | `redacao` | +80 | — |
| Simulado concluído | `simulado` | +100 | — |
| Simulado que supera o anterior (% de acerto) | `simulado_bonus` | +50 | Junto com o `simulado` |
| Check-in semanal | `checkin` | +30 | Uma vez por semana (seg a dom) |
| Item do caderno de erros resolvido depois | `erro_resolvido` | +15 | Uma vez por item |

Cada linha do histórico guarda o **XP base** (sem multiplicador). Exercícios podem ser registrados numa linha só com `quantidade` (por exemplo, `exercicio_1a`, `quantidade: 3`, `xp: 30`).

Antes de registrar uma atividade com limite, conferir o histórico. Se o limite já foi atingido (por exemplo, `cartoes` já registrado hoje), não registrar de novo e dizer ao aluno que o XP daquele item já foi contado.

## 2. Datas

- Usar a data local do aluno (fuso de Brasília, `America/Sao_Paulo`, salvo se o perfil disser outro) no formato `AAAA-MM-DD`.
- Se a data de hoje não estiver clara no contexto, perguntar ao aluno em vez de adivinhar.
- Semana = segunda a domingo.

## 3. Streak (dias seguidos)

Um **dia ativo** é um dia com pelo menos uma linha no histórico.

Algoritmo, sempre a partir do histórico:

1. Comece por hoje. Se hoje ainda não tem atividade, comece por ontem (o streak não quebra só porque o dia ainda não acabou).
2. Volte um dia por vez:
   - Dia ativo: soma 1 ao streak.
   - Dia sem atividade: é um **dia de descanso** se a semana (seg a dom) desse dia ainda não usou o descanso. O descanso não soma nem quebra. Se a semana já usou o descanso, o streak para aí.
3. O streak é o total contado.

Observações:

- O descanso é um por semana de calendário. Dois dias sem atividade na mesma semana quebram o streak no segundo.
- Dois dias sem atividade em semanas diferentes (por exemplo, domingo e segunda) não quebram, porque cada semana tem o seu descanso.
- O streak de um dia passado (usado no multiplicador) é calculado da mesma forma, tomando aquele dia como "hoje".

## 4. Multiplicador de XP

O multiplicador de um dia depende do streak **naquele dia**, já contando a atividade do próprio dia:

| Streak no dia | Multiplicador |
| --- | --- |
| 0 a 6 | 1,0 |
| 7 a 13 | 1,1 |
| 14 a 29 | 1,2 |
| 30 ou mais | 1,3 |

XP do dia = soma do XP base do dia × multiplicador do dia, **arredondado para baixo** (inteiro).

XP total = soma do XP de todos os dias.

## 5. Limite diário do ranking

No máximo **400 XP por dia** contam para o ranking (XP da semana da liga). O XP total do aluno, o nível e o `/placar` pessoal não têm limite.

XP de ranking do dia = mínimo entre o XP do dia (já com multiplicador) e 400.

Na fase 1 não há ranking, mas o `/placar` pode mostrar o "XP de liga da semana" para o aluno se acostumar.

## 6. Níveis

| Nível | XP total mínimo |
| --- | --- |
| 1. Calouro | 0 |
| 2. Estudante | 500 |
| 3. Dedicado | 1.500 |
| 4. Veterano | 4.000 |
| 5. Mestre | 8.000 |
| 6. Lenda do ENEM | 15.000 |

Barra até o próximo nível: `(XP total − mínimo do nível atual) ÷ (mínimo do próximo − mínimo do atual)`. Desenhar com 10 blocos, por exemplo `▓▓▓▓▓▓░░░░ 60%`.

## 7. Medalhas

Cada medalha é ganha uma vez e fica em `medalhas` no `progresso.json` com a data. Conferir as condições depois de cada atividade registrada e anunciar as novas.

| `id` | Medalha | Condição |
| --- | --- | --- |
| `primeira-sessao` | Primeira sessão | 1ª atividade `sessao` |
| `streak-7` | 7 dias seguidos | Streak chega a 7 |
| `streak-30` | 30 dias seguidos | Streak chega a 30 |
| `caderno-zerado` | Caderno de erros zerado | Todos os itens do caderno de erros marcados como resolvidos, com pelo menos 5 itens resolvidos no total |
| `redacao-800` | Primeira redação 800+ | Nota total estimada de 800 ou mais no `/redacao corrigir` |
| `exercicios-100` | 100 exercícios | Soma das `quantidade` de `exercicio_1a`, `exercicio_2a` e `exercicio_revisado` chega a 100 |
| `semana-completa` | Todas as disciplinas estudadas na semana | Na mesma semana (seg a dom), pelo menos uma `sessao` de cada disciplina do perfil (as 11 disciplinas, com só a língua estrangeira escolhida) mais uma `redacao` |
| `simulado-completo` | Simulado completo | 1ª atividade `simulado` |

## 8. Cenários de conferência

Use estes cenários para conferir se as regras estão sendo aplicadas corretamente. Se um cálculo seu der diferente, revise o algoritmo.

### Cenário 1: primeiro dia

Histórico:

| Data | Tipo | Qtd | XP base |
| --- | --- | --- | --- |
| 2026-03-02 (seg) | `setup` | — | 100 |
| 2026-03-02 | `sessao` | — | 50 |
| 2026-03-02 | `exercicio_1a` | 3 | 30 |
| 2026-03-02 | `exercicio_2a` | 1 | 5 |
| 2026-03-03 (ter) | `cartoes` | — | 20 |

Resultado em 2026-03-03:

- 02/03: streak 1, multiplicador 1,0, XP do dia 185.
- 03/03: streak 2, multiplicador 1,0, XP do dia 20.
- **XP total 205**, nível **Calouro**, faltam 295 para Estudante (barra 41%).
- **Streak 2**.
- Medalhas: `primeira-sessao` (02/03).
- Se o aluno rodar `/cartoes` de novo em 03/03: nenhum XP novo (limite de uma vez por dia).

### Cenário 2: dia de descanso e quebra do streak

Atividade `cartoes` (20 XP) em todos os dias de 2026-03-02 (seg) a 2026-03-10 (ter), **exceto 2026-03-05 (qui)**.

| Dia | Ativo? | Streak no dia | Mult. | XP do dia |
| --- | --- | --- | --- | --- |
| 02/03 seg | sim | 1 | 1,0 | 20 |
| 03/03 ter | sim | 2 | 1,0 | 20 |
| 04/03 qua | sim | 3 | 1,0 | 20 |
| 05/03 qui | não (descanso da semana 02–08) | 3 | — | 0 |
| 06/03 sex | sim | 4 | 1,0 | 20 |
| 07/03 sáb | sim | 5 | 1,0 | 20 |
| 08/03 dom | sim | 6 | 1,0 | 20 |
| 09/03 seg | sim | 7 | 1,1 | 22 |
| 10/03 ter | sim | 8 | 1,1 | 22 |

- Em 10/03: **streak 8**, **XP total 164**, medalha `streak-7` (09/03).
- Continuação: 11/03 (qua) e 12/03 (qui) sem atividade. O 11/03 usa o descanso da semana 09–15; o 12/03 é a segunda falta na mesma semana e **quebra o streak**.
- Em 13/03 (sex), com `cartoes`: **streak 1**, multiplicador 1,0, XP do dia 20, **XP total 184**.

### Cenário 3: multiplicador, limite diário e subida de nível

Aluno com **XP total 1.200** até ontem e **streak 13**. Hoje (dia ativo, streak passa a 14, multiplicador 1,2):

| Tipo | Qtd | XP base |
| --- | --- | --- |
| `sessao` | 3 | 150 |
| `exercicio_1a` | 20 | 200 |
| `redacao` | 1 | 80 |
| `cartoes` | 1 | 20 |
| **Total base** | | **450** |

- XP do dia: 450 × 1,2 = **540**.
- **XP total 1.740**: sobe de Estudante para **Dedicado** (anunciar a subida).
- XP que conta para o ranking hoje: **400** (limite diário). Os outros 140 contam só no XP total.
