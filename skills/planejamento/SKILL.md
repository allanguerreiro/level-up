---
name: planejamento
description: "Monta planos de estudo do ensino médio e do ENEM com objetivo (prova, simulado da escola, ENEM, simulado ENEM, apresentação de trabalho), divididos em etapas com meta de XP, mini-bosses e boss final, além de calendários semanal, mensal e anual, respeitando o tempo e os dias do aluno, com revisão espaçada e exportação para agenda (.ics). Use quando o aluno disser \"montar plano de estudos\", \"tenho prova de química sexta\", \"cronograma da semana\", \"plano para o ENEM\", \"tenho uma apresentação de trabalho\", \"enfrentar o boss\", \"estou preparado?\", \"perdi uns dias, refaz meu plano\" ou rodar /planejamento."
argument-hint: "[boss | semanal | mensal | anual | arquivar]"
---

# /planejamento

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Gera planos em Markdown dentro de `estudos/planos/`, **sempre respeitando os dias e o tempo diário do perfil**. Um plano com objetivo tem etapas, meta de XP e bosses; o aluno fica **Preparado** quando atinge a meta e vence o boss final.

Argumentos recebidos: `$ARGUMENTS`

Arquivos de apoio:

- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura e gravação (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill).
- `${CLAUDE_PLUGIN_ROOT}/shared/pontuacao.md`: metas, XP do plano, estados e bosses (§6).
- `${CLAUDE_PLUGIN_ROOT}/shared/formato-arquivos.md`: front matter do plano e identificadores de conteúdo.
- `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md`: regras pedagógicas, de privacidade e de bem-estar.
- `references/intensivo.md`, `references/enem.md`, `references/revisao-espacada.md`, `references/bosses.md`, `references/apresentacao.md`, `references/tempo-necessario.md` (nesta skill): leia os do objetivo e formato escolhidos e sempre o de revisão espaçada.

## Antes de tudo

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up` primeiro.
2. Leia também: `progresso_ler` (o que foi feito), `revisoes_ler` (o que vence no período), `erros_ler` (erros abertos) e `planos_ler` (planos ativos, com % da meta e bosses).
3. Marque como `expirado` (com `plano_atualizar`) todo plano `ativo` cuja data alvo já passou.
4. Escolha o caminho pelo primeiro argumento:
   - `boss` → seção "Enfrentar um boss".
   - `semanal`, `mensal`, `anual` → calendários sem objetivo (seções abaixo).
   - `arquivar` → pergunte qual plano e grave `arquivado: true` com `plano_atualizar`. O XP já ganho não muda.
   - Formatos antigos (`intensivo <disciplina> <dias> <conteúdo>`, `enem`) continuam valendo: trate como o objetivo "Prova" ou "ENEM" já com as respostas preenchidas.
   - **Sem argumento** → "Plano com objetivo". Se houver boss liberado num plano ativo, mencione antes: "Antes, uma coisa: o mini-boss **O Kraken da Estequiometria** está liberado. Quer enfrentar agora (`/planejamento boss`) ou montar um plano novo?"

## Plano com objetivo

### 1. Primeira pergunta

> **Para que é esse planejamento?**
> 1. Prova
> 2. Simulado da escola
> 3. ENEM
> 4. Simulado ENEM
> 5. Apresentação de trabalho
> 6. Outro (descreva)

Depois pergunte só o que faltar, em no máximo 3 perguntas por vez:

- **Data alvo** (dia da prova, do simulado ou da apresentação). ENEM: busque a data oficial (`references/enem.md`).
- **Disciplinas e conteúdos** (prova ou simulado da escola). Apresentação: tema e duração.
- **Tempo por dia** (Prova, Simulado da escola e Outro): pergunte "Você me diz quanto tempo tem por dia, ou eu calculo quanto precisa para cobrir tudo até a data?"
  - **Informado**: confirme o `tempo.diario_min` ou um pouco mais nos dias antes da prova (até 4 h). Se o conteúdo não couber, priorize como em `references/intensivo.md`, passo 3.
  - **Calculado**: siga `references/tempo-necessario.md` (mínimo de 1 h por dia, teto de 4 h somando os outros planos ativos).
  - ENEM e Simulado ENEM: confirme o `tempo.diario_min`, como antes. Apresentação de trabalho: `references/apresentacao.md`.
- **Formato do calendário**: escolha você pelo prazo e diga qual usou: até 15 dias → intensivo (`references/intensivo.md`); até 6 semanas → semanal; até 6 meses → mensal; mais que isso → anual. ENEM usa `references/enem.md`.

| Objetivo | `objetivo` | Estilo das questões | Boss final |
| --- | --- | --- | --- |
| Prova | `prova` | Na proficiência do aluno, no estilo de prova escolar (inclui discursivas) | Prova simulada dos conteúdos da prova |
| Simulado da escola | `simulado_escola` | Objetivas, na proficiência do aluno | Mini-simulado misturando as disciplinas |
| ENEM | `enem` | Estilo ENEM a partir de intermediário | Mini-simulado ENEM por área |
| Simulado ENEM | `simulado_enem` | Estilo ENEM | Mini-simulado ENEM cronometrado |
| Apresentação de trabalho | `apresentacao` | Sem questões objetivas | Banca: perguntas difíceis sobre o tema |
| Outro (por exemplo, "quero cobrir funções e logaritmo até o dia 30") | `outro` | Combinado na conversa; na falta de combinação, como na Prova | Combinado na conversa; na falta de combinação, como na Prova |

Apresentação de trabalho: siga `references/apresentacao.md` em vez dos passos 2 e 3.

### 2. Etapas

Divida o plano em **etapas**, uma por bloco de conteúdo (uma prova com 3 conteúdos tem 3 etapas; o ENEM tem uma etapa por bloco de assuntos prioritários de cada área, em geral de 4 a 8). Para cada etapa:

1. **Conteúdos**, com o identificador `disciplina/assunto-em-slug` (`formato-arquivos.md`). Reaproveite identificadores que já estejam no histórico ou em outro plano ativo.
2. **Sessões no calendário**, como no formato escolhido, com comandos prontos.
3. **Questões previstas**: some o tempo de exercícios das sessões da etapa (cerca de um terço de cada sessão) e divida por 2 min (questões curtas) ou 3 min (estilo ENEM).
4. **Proficiência** do aluno nos conteúdos (`proficiencia_por_disciplina`, senão `proficiencia`).
5. **Meta de XP** = `questões_previstas × XP de 1ª tentativa da proficiência × 0,7`, arredondada para baixo (`pontuacao.md`, §6.1). Ex.: 30 questões intermediárias → 30 × 6 × 0,7 = **126 XP**.
6. **Mini-boss** no fim, ainda sem nome (`estado: bloqueado`).

**Meta do plano** = soma das metas das etapas. A meta fica congelada: não muda se a proficiência mudar depois.

### 3. Mostrar e confirmar

Mostre:

- objetivo, data alvo e formato do calendário;
- o tempo por dia; se foi calculado, a conta de `references/tempo-necessario.md`, §6;
- tabela de etapas: conteúdos, questões previstas, meta de XP e mini-boss;
- boss final e o que é preciso para ficar **Preparado** (100% da meta + boss final vencido);
- o calendário com os comandos prontos;
- se o aluno tem outros planos ativos com os mesmos conteúdos, avise que o XP conta para todos.

Pergunte se quer ajustar algo antes de salvar.

### 4. Salvar

`material_salvar` em `planos/<objetivo>-<descricao-curta>-AAAA-MM-DD.md` (data alvo), com o **front matter** de `formato-arquivos.md` (`estado: ativo`, `arquivado: false`, bosses `bloqueado` com `tentativas: []`) e, abaixo, o plano legível. Ofereça exportar o `.ics`. Montar o plano não dá XP.

## Regras de todos os planos

- Use só os dias de `tempo.dias` e no máximo `tempo.diario_min` por dia (o aluno pode pedir mais num intensivo, até 4 h). Com tempo **calculado**, use o `minutos_por_dia` do plano e os dias que entraram na conta.
- **Bem-estar**: nunca mais de 4 h de estudo extra por dia e sempre pelo menos 1 dia livre na semana. Se o perfil marcar os 7 dias, deixe um dia só com `/cartoes` (10 min) ou livre, e explique por quê.
- **Intercalar disciplinas**: nunca mais de 2 sessões seguidas da mesma disciplina.
- **Mais tempo para as dificuldades** (`foco.dificuldade`, proficiência baixa, erros abertos) e espaço para o que o aluno quer aprofundar.
- **~20% do tempo para revisão** (fila de revisão espaçada e caderno de erros), conforme `references/revisao-espacada.md`.
- **Pausas** em sessões acima de 50 min (pomodoro 25/5 ou 50/10).
- Cada sessão do plano vira um **comando pronto para copiar**, por exemplo `/quimica Estequiometria, Balanceamento 1 hora`.
- Só a língua estrangeira de `enem.lingua`, se definida (a não ser que a escola cobre a outra).
- Antes de salvar, mostre o plano e pergunte se o aluno quer ajustar algo.
- Salve com `material_salvar` em `planos/` com o nome de `shared/formato-arquivos.md` e ofereça **exportar para a agenda** (`.ics`, ver `references/revisao-espacada.md`).
- Gerar um plano não dá XP (o XP vem das questões das sessões).
- Num plano com objetivo, o calendário mostra em cada sessão a etapa a que ela pertence e, no fim de cada etapa, o mini-boss ("⚔ Mini-boss da etapa 1, quando a meta de 126 XP for atingida → `/planejamento boss`").


## Enfrentar um boss

Siga `references/bosses.md`. Resumo:

1. `planos_ler`. Liste os bosses `liberado` (e, à parte, os já vencidos ou de planos expirados, que só podem ser refeitos como treino). Sem boss liberado: mostre o que falta para liberar o mais próximo (XP da etapa × meta).
2. Confira se o aluno já tentou esse boss hoje (derrota): nova tentativa só a partir de amanhã.
3. Se o boss não tem nome, crie um no tema da classe e grave no plano.
4. Conduza a batalha sem dica e sem 2ª tentativa, registre o resultado, mostre o banner de `shared/comemoracao.md` e o que mudou no plano.

## Calendários sem objetivo

### Semanal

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

### Mensal

1. Divida o mês em semanas (segunda a domingo) e defina **um foco por semana** (por exemplo, semana 1: funções e cinemática; semana 2: estequiometria e Brasil Império).
2. Mostre uma tabela com as semanas, os assuntos por disciplina e as datas de provas ou simulados.
3. Detalhe só a **primeira semana** como no plano semanal; as outras serão detalhadas no `/checkin` de cada semana.
4. Inclua as revisões que vencem no mês (+7 e +30 dos assuntos já estudados).

### Anual

1. Precisa das **datas das provas da escola** (`escola.provas`). Se faltarem, pergunte (bimestre ou trimestre e datas aproximadas) e grave com `perfil_salvar`.
2. Organize por **bimestre ou trimestre**, seguindo a ordem do material da escola (`escola.material`) se o aluno informar os conteúdos; senão, use a sequência mais comum para o ano (BNCC), avisando que é uma sugestão.
3. **Picos de revisão** nas 2 semanas antes de cada semana de provas (intensivos por disciplina, com os comandos `/planejamento intensivo …` sugeridos) e semanas mais leves logo depois das provas.
4. Inclua férias e feriados como semanas leves (só `/cartoes`).
5. **3º ano**: o plano anual **é o plano ENEM**, conciliado com as provas da escola. Siga `references/enem.md` e acrescente os picos de revisão da escola.
6. Detalhe a primeira semana com comandos prontos; o resto fica em visão por mês.
7. Os calendários sem objetivo não têm meta nem boss. Se o aluno tiver uma prova ou o ENEM no horizonte, ofereça criar o plano com objetivo para ela.

