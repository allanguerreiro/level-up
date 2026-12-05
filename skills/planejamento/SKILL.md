---
name: planejamento
description: "Monta planos de estudo do ensino médio e do ENEM: intensivo para prova da escola, semanal, mensal, anual e plano ENEM, respeitando o tempo e os dias do aluno, com revisão espaçada e exportação para agenda (.ics). Use quando o aluno disser \"montar plano de estudos\", \"tenho prova de química sexta\", \"cronograma da semana\", \"plano para o ENEM\", \"organizar meus estudos do ano\", \"perdi uns dias, refaz meu plano\" ou rodar /planejamento."
argument-hint: "intensivo <disciplina> <dias> <conteúdo> | semanal | mensal | anual | enem"
---

# /planejamento

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Gera planos em Markdown dentro de `estudos/planos/`, **sempre respeitando os dias e o tempo diário do perfil**.

Argumentos recebidos: `$ARGUMENTS`

Arquivos de apoio:

- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura e gravação (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill).
- `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md`: regras pedagógicas, de privacidade e de bem-estar.
- `references/intensivo.md`, `references/enem.md`, `references/revisao-espacada.md` (nesta skill): leia o do modo escolhido e sempre o de revisão espaçada.

## Antes de tudo

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up` primeiro.
2. Leia também: `progresso_ler` (o que foi feito), `revisoes_ler` (o que vence no período), `erros_ler` (erros abertos) e `material_ler` em `planos/` (plano em andamento).
3. Escolha o modo pelo primeiro argumento. **Sem argumento**, pergunte qual plano o aluno quer, com opções: intensivo para prova, semanal, mensal, anual, ENEM. Sugira o mais útil (prova da escola em até 15 dias → intensivo; 3º ano → ENEM; senão → semanal).

## Modos

| Modo | Sintaxe | Entradas obrigatórias | Guia |
| --- | --- | --- | --- |
| Intensivo para prova | `/planejamento intensivo <disciplina> <dias> <conteúdo>` | Disciplina, dias até a prova, conteúdos da prova | `references/intensivo.md` |
| Semanal | `/planejamento semanal` | Nenhuma além do perfil | abaixo |
| Mensal | `/planejamento mensal` | Nenhuma além do perfil | abaixo |
| Anual | `/planejamento anual` | Datas das provas da escola (pergunte se faltar) | abaixo |
| ENEM | `/planejamento enem` | Data da prova (busque a oficial no INEP e confirme) | `references/enem.md` |

## Regras de todos os planos

- Use só os dias de `tempo.dias` e no máximo `tempo.diario_min` por dia (o aluno pode pedir mais num intensivo, até 4 h).
- **Bem-estar**: nunca mais de 4 h de estudo extra por dia e sempre pelo menos 1 dia livre na semana. Se o perfil marcar os 7 dias, deixe um dia só com `/cartoes` (10 min) ou livre, e explique por quê.
- **Intercalar disciplinas**: nunca mais de 2 sessões seguidas da mesma disciplina.
- **Mais tempo para as dificuldades** (`foco.dificuldade`, níveis baixos, erros abertos) e espaço para o que o aluno quer aprofundar.
- **~20% do tempo para revisão** (fila de revisão espaçada e caderno de erros), conforme `references/revisao-espacada.md`.
- **Pausas** em sessões acima de 50 min (pomodoro 25/5 ou 50/10).
- Cada sessão do plano vira um **comando pronto para copiar**, por exemplo `/quimica Estequiometria, Balanceamento 1 hora`.
- Só a língua estrangeira de `enem.lingua`, se definida (a não ser que a escola cobre a outra).
- Antes de salvar, mostre o plano e pergunte se o aluno quer ajustar algo.
- Salve com `material_salvar` em `planos/` com o nome de `shared/formato-arquivos.md` e ofereça **exportar para a agenda** (`.ics`, ver `references/revisao-espacada.md`).
- Gerar um plano não dá XP (o XP vem de cumprir as sessões).

## Semanal

1. Semana de segunda a domingo (se hoje for meio da semana, planeje de hoje até domingo e diga isso).
2. Tempo da semana = tempo diário × dias disponíveis. Separe ~20% para revisão (os `/cartoes` de cada dia contam) e, se o aluno tiver plano ENEM, a redação da semana.
3. Distribua as disciplinas com peso maior para as dificuldades e para provas próximas; cada sessão de disciplina com 30 a 60 min (sessões menores que 15 min só para cartões).
4. Inclua os assuntos com revisão vencida e os do caderno de erros, e continue de onde o plano anterior parou.
5. Formato: uma tabela por dia (horário sugerido se o aluno informou, tempo, atividade, comando) e um resumo no fim (minutos por disciplina, total da semana, % de revisão).

Exemplo de um dia:

```
Terça (03/03) · 60 min
- 10 min · Cartões do dia → /cartoes
- 50 min · Física: Leis de Newton (com pausa 25/5) → /fisica Leis de Newton 50 min
```

## Mensal

1. Divida o mês em semanas (segunda a domingo) e defina **um foco por semana** (por exemplo, semana 1: funções e cinemática; semana 2: estequiometria e Brasil Império).
2. Mostre uma tabela com as semanas, os assuntos por disciplina e as datas de provas ou simulados.
3. Detalhe só a **primeira semana** como no plano semanal; as outras serão detalhadas no `/checkin` de cada semana.
4. Inclua as revisões que vencem no mês (+7 e +30 dos assuntos já estudados).

## Anual

1. Precisa das **datas das provas da escola** (`escola.provas`). Se faltarem, pergunte (bimestre ou trimestre e datas aproximadas) e grave com `perfil_salvar`.
2. Organize por **bimestre ou trimestre**, seguindo a ordem do material da escola (`escola.material`) se o aluno informar os conteúdos; senão, use a sequência mais comum para o ano (BNCC), avisando que é uma sugestão.
3. **Picos de revisão** nas 2 semanas antes de cada semana de provas (intensivos por disciplina, com os comandos `/planejamento intensivo …` sugeridos) e semanas mais leves logo depois das provas.
4. Inclua férias e feriados como semanas leves (só `/cartoes`).
5. **3º ano**: o plano anual **é o plano ENEM**, conciliado com as provas da escola. Siga `references/enem.md` e acrescente os picos de revisão da escola.
6. Detalhe a primeira semana com comandos prontos; o resto fica em visão por mês.

## ENEM

Siga `references/enem.md`.

## Intensivo

Siga `references/intensivo.md`.
