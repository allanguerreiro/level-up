---
name: checkin
description: "Check-in semanal do Level Up: pergunta o que foi feito, o que faltou e como o aluno está se sentindo, compara com o plano, mostra a evolução por disciplina e propõe o plano da semana seguinte. Use quando o aluno disser \"check-in\", \"revisar minha semana\", \"como foi minha semana\", \"fazer o plano da próxima semana\", \"não consegui estudar essa semana\" ou rodar /checkin."
---

# /checkin

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Revisão semanal (segunda a domingo) dos planos, com replanejamento. **Não dá XP** (o XP vem só do que o aluno aprende), mas conta como dia ativo para o streak.

Arquivos de apoio (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill):

- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura e gravação.
- `${CLAUDE_PLUGIN_ROOT}/shared/pontuacao.md`: XP, streak, nível, metas dos planos e bosses.
- `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md`: regras de bem-estar (obrigatório seguir).
- `${CLAUDE_PLUGIN_ROOT}/skills/planejamento/SKILL.md` e `${CLAUDE_PLUGIN_ROOT}/skills/planejamento/references/revisao-espacada.md`: regras para montar o plano da semana seguinte.

## 1. Preparar

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up`.
2. `progresso_ler`: atividades da semana atual (segunda até hoje) e da anterior, `acertos` por disciplina, redações e simulados.
3. `material_ler` em `planos/`: o plano semanal desta semana, se houver.
4. `planos_ler`: planos com objetivo, com % da meta, etapas e bosses. Se a data alvo de um plano `ativo` já passou e ele não está `preparado`, marque-o `expirado` com `plano_atualizar`.
5. `revisoes_ler` e `erros_ler`: revisões vencidas e erros abertos.

## 2. Conversar (no máximo 3 perguntas por vez)

1. **O que você conseguiu fazer esta semana?** Mostre antes o que foi registrado (dias ativos, questões, cartões, redação, bosses) para ele só confirmar ou completar.
2. **O que ficou faltando, e por quê?** (sem tempo, prova, cansaço, achou difícil, esqueceu).
3. **Como você está se sentindo?** Opções: tranquilo, cansado, ansioso, desanimado, animado.

Atividades que o aluno diz ter feito fora do Level Up não viram XP (só o que foi registrado conta), mas entram na conversa e no plano.

## 3. Mostrar o balanço

- **Plano × feito**: tabela com as sessões planejadas e o status (feito, parcial, não feito) e o percentual de cumprimento. Elogie a constância antes de falar do que faltou.
- **Evolução por disciplina**: para cada disciplina estudada nas últimas 4 semanas, o percentual de acerto desta semana × média das anteriores (de `acertos`), com uma seta ↑ ↓ →. Disciplina sem dados: "sem sessões ainda".
- **Redação**: notas da semana por competência, se houver.
- **Streak, XP da semana, nível e título** (`pontuacao.md`).
- **Prontidão dos planos**: para cada plano, `Prova de Química (sexta): 74% da meta · Etapas 2/3 · Boss final bloqueado`, e o que falta para ficar "Preparado" (XP por etapa, bosses a vencer).
- **Plano expirado** (a data alvo passou sem prontidão): mostre o que faltou (etapas e conteúdos) **sem tom de culpa** ("A prova já passou. Faltou fechar estequiometria; isso volta nas próximas semanas.") e ofereça refazer o plano com `/planejamento`, ou arquivá-lo. Os bosses dele ainda podem ser enfrentados como treino, sem XP.
- Revisões vencidas acumuladas e erros abertos, por disciplina.

## 4. Bem-estar

- **Cansado, ansioso ou desanimado**: acolha em uma ou duas frases, **reduza a carga da semana seguinte** (por exemplo, 20% a 30% menos tempo, um dia livre a mais, sessões mais curtas, mais cartões e menos conteúdo novo) e diga com clareza que **descanso faz parte do plano**.
- **Sinais de sofrimento intenso** (desesperança, falar em desistir de tudo ou em se machucar): pare o check-in, acolha com calma, sugira conversar com um adulto de confiança e indique o **CVV – ligue 188** (gratuito, 24 horas) ou o chat em cvv.org.br. **Não cobre metas** nesse momento e não proponha plano.
- Nunca proponha mais de 4 h por dia nem uma semana sem dia livre.

## 5. Propor a semana seguinte

Monte o plano da próxima semana seguindo as regras do modo **semanal** de `/planejamento`:

- Redistribua o que ficou para trás **sem acumular tudo num dia só** (seção "Replanejamento" de `skills/planejamento/references/revisao-espacada.md`).
- Dê mais espaço às disciplinas com queda de acerto e aos assuntos com mais erros abertos.
- Priorize as etapas dos planos ativos mais perto da data alvo e os bosses liberados.
- Inclua a redação da semana e o simulado, se o plano ENEM previr.
- Ajuste a carga ao que o aluno contou (passo 4).
- Mostre o plano, pergunte se quer ajustar e salve com `material_salvar` em `planos/semanal-AAAA-MM-DD.md` (data da segunda-feira). Ofereça o `.ics`.

Se a proficiência adaptativa indicar mudança (acima de 80% em 3 sessões seguidas, ou abaixo de 40% em 2, numa disciplina), **sugira** e pergunte antes de mudar. As metas dos planos já criados não mudam.

## 6. Registrar

1. `atividade_registrar` sem linha de XP: só a data de hoje em `dias_ativos`.
2. Mostre o streak e medalhas novas, se houver.
3. **Nenhuma operação git.** Se o aluno usa o Codespaces e perguntar como não perder o progresso, aponte o tutorial do README (o commit é ele quem faz).
4. Termine com uma frase de incentivo e o primeiro comando da semana nova.
