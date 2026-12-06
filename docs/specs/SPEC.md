# Level Up: especificação da versão atual

> Versão: **0.3.4**. Consolidada em 06/12/2026 a partir das specs 0.1 a 0.3.2, que ficam em [`historico/`](historico/).
> Vocabulário: os termos de domínio (Nível, Dificuldade, Proficiência, Plano, Etapa, Boss, Teste etc.) seguem o [`CONTEXT.md`](../../CONTEXT.md).

## Como usar este documento

Esta é a única especificação em vigor. Ela registra **o que o Level Up faz e as decisões por trás**. As regras operacionais, com o passo a passo que o agente segue, ficam nos arquivos do plugin citados em cada seção. Em caso de conflito, o arquivo de regra é o que o agente executa; corrija o que estiver errado e mantenha os dois iguais.

Para mudar o plugin, peça ao agente: "Leia o `docs/specs/SPEC.md` e o `CONTEXT.md`. Pergunte antes de mudar qualquer decisão desta spec." Cada versão nova atualiza esta spec no mesmo PR e acrescenta uma linha no [histórico de versões](#18-histórico-de-versões).

## Sumário

1. [Visão geral e princípios](#1-visão-geral-e-princípios)
2. [Plataformas e contas](#2-plataformas-e-contas)
3. [Comandos](#3-comandos)
4. [Estrutura e dados](#4-estrutura-e-dados)
5. [Setup: /configurar-level-up](#5-setup-configurar-level-up)
6. [Motor de sessão das disciplinas](#6-motor-de-sessão-das-disciplinas)
7. [Disciplinas e redação](#7-disciplinas-e-redação)
8. [Pontuação](#8-pontuação)
9. [Planejamento](#9-planejamento)
10. [Bosses](#10-bosses)
11. [Cartões do dia](#11-cartões-do-dia)
12. [Check-in e placar](#12-check-in-e-placar)
13. [Relatório e caderno de erros](#13-relatório-e-caderno-de-erros)
14. [Comemoração](#14-comemoração)
15. [Pedagogia, privacidade e bem-estar](#15-pedagogia-privacidade-e-bem-estar)
16. [Verificação](#16-verificação)
17. [Questões em aberto e pendências](#17-questões-em-aberto-e-pendências)
18. [Histórico de versões](#18-histórico-de-versões)

---

## 1. Visão geral e princípios

O Level Up é um plugin de skills que acompanha alunos do 1º ao 3º ano do ensino médio no Brasil, preparando para as provas da escola e para o ENEM. Ele monta aulas do tamanho do tempo do aluno, planos de estudo com objetivo, cartões diários de revisão espaçada, relatório de pontos fortes e fracos, explicação dos erros e uma gamificação ligada ao aprendizado (XP, níveis, classes, bosses, medalhas e streak). Todo conteúdo voltado ao aluno é em português do Brasil.

| Princípio | Regra |
| --- | --- |
| **P1. Tudo local** | Sem servidor, conta de terceiros, telemetria ou comparação entre alunos. Os dados ficam em `estudos/`, na pasta que o aluno abriu. A única conexão externa é a busca na web do agente (nota de corte do SISU, repertório, questões do INEP, aulas em vídeo), que nunca leva dados do aluno. |
| **P2. XP com propósito** | Só aprendizado demonstrado dá XP: questão acertada, erro resolvido, redação avaliada, entrega avaliada e boss vencido. Presença não dá XP. |
| **P3. Determinístico** | A mesma atividade sempre rende o mesmo XP. Totais são recalculados do histórico, nunca somados de cabeça. Cada regra com conta tem cenários de conta fechada. |
| **P4. Sem scripts** | O agente (Claude, Codex ou Copilot) lê as regras em Markdown e calcula. Nada exige Python ou outro programa no aparelho do aluno. O único script (`manutencao/`) é para mantenedores. |
| **P5. O aluno contra ele mesmo** | O progresso é medido contra o próprio aluno: nível, título, metas dos planos e evolução de acertos. |
| **P6. Nada inventado** | Números só a partir dos arquivos do aluno, com a base ao lado; nunca reconstruir enunciado, link ou fonte. É melhor dizer que falta dado do que preencher a lacuna (`shared/sem-invencao.md`). |

---

## 2. Plataformas e contas

| Plataforma | Conta exigida | Como o Level Up entra | Estado |
| --- | --- | --- | --- |
| Claude Code / app Claude (Cowork) | Plano pago do Claude. A conta gratuita não instala plugins. | Marketplace de plugins | Testado |
| Codex (OpenAI) | Testado com plano pago. Segundo a OpenAI, o Codex local vem também no plano gratuito, com limites menores | `AGENTS.md` + skills | Testado com plano pago; Free não testado de novo |
| VS Code + GitHub Copilot | Conta gratuita (Copilot Free: cota mensal de créditos, agente limitado, modelo automático) | Pasta do Level Up (ZIP) aberta no VS Code, chat em modo Agente | Testado com Copilot Free |
| Navegador (computador, tablet, celular) | Conta gratuita do GitHub | GitHub Codespaces, modo experimental | Celular Android: funciona, mas é cansativo. Computador e tablet: em teste |

- O README abre com o aviso "Sem plano pago? Use o VS Code com o GitHub Copilot gratuito", com link para `docs/instalacao-vscode-copilot.md`, e mostra a data da última checagem dos planos (06/12/2026).
- **Copilot Free** tem uma cota mensal de créditos de IA (o GitHub não publica o tamanho), e cada resposta do aluno gasta parte dela. Por isso o motor permite **exercícios agrupados** de 3 em 3 (§6). O tutorial indica o plano **Copilot Student**, gratuito para estudante verificado pelo GitHub Education, inclusive do ensino médio a partir de 13 anos.
- **Como o Copilot e o Codex acham as skills.** O VS Code só carrega skills de pastas como `.github/skills/`, e o Copilot Free nem carrega skills no IDE. Por isso a pasta do plugin traz um `AGENTS.md` (igual ao `.github/copilot-instructions.md`) que mapeia cada pedido para o `skills/<nome>/SKILL.md`. O agente lê esse arquivo e abre a skill. Não há espelho das skills em `.github/skills/`: ele não ajudaria no Copilot Free e criaria uma segunda cópia para manter.
- **Codespaces** (`docs/codespaces.md`): os dados ficam no repositório privado do aluno, e não no aparelho, o que é uma exceção consciente ao P1 escolhida pelo aluno. Codespaces parados são apagados, então o tutorial ensina o commit. **Nenhuma skill executa git.** No celular, serve para `/cartoes`, `/placar` e sessões curtas.
- **Atualização sem perder o progresso** (instalação por ZIP): baixar a versão nova, copiar a pasta `estudos/` da antiga e rodar "configurar o Level Up", que faz as migrações. `estudos/` está no `.gitignore` do repositório.

---

## 3. Comandos

| Comando | O que faz |
| --- | --- |
| `/configurar-level-up [classe \| apagar]` | Setup, atualização do perfil, troca de classe, migração e exclusão dos dados |
| `/matematica`, `/portugues`, `/fisica`, `/quimica`, `/biologia`, `/historia`, `/geografia`, `/ingles`, `/espanhol`, `/filosofia`, `/sociologia` | Sessão de estudo de uma disciplina |
| `/redacao tema \| corrigir \| repertorio <tema>` | Tema no formato ENEM, correção por competência e repertório |
| `/planejamento [boss \| semanal \| mensal \| anual \| arquivar]` | Plano com objetivo, calendários, bosses |
| `/cartoes [anki]` | Cartões do dia e exportação para o Anki |
| `/checkin` | Revisão semanal e plano da semana seguinte |
| `/placar` | Nível, título, XP, streak, planos, medalhas e acertos |
| `/relatorio [disciplina] [período]` | Pontos fortes e fracos por conteúdo e o que melhorar |
| `/erros [disciplina \| conteúdo]` | Explicação dos erros e questão parecida para resolvê-los |

Nomes de skills e pastas ficam sem acento e em minúsculas. Toda skill tem `name` e `description` com frases de disparo em português, para funcionar também quando o aluno escreve em palavras ("estudar matemática").

---

## 4. Estrutura e dados

### 4.1 Plugin

```
.claude-plugin/plugin.json, marketplace.json
CONTEXT.md                 # glossário do domínio
AGENTS.md                  # mapa das skills para Codex e Copilot
.github/copilot-instructions.md  # cópia do AGENTS.md
shared/
  motor-sessao.md          # fluxo comum das disciplinas, pedagogia, privacidade, bem-estar
  armazenamento.md         # camada de dados: operações, modo local e avulso
  formato-arquivos.md      # perfil, progresso, caderno, revisões, aulas, planos, relatórios
  pontuacao.md             # XP, streak, nível, título, metas, bosses, medalhas, migração, cenários
  fontes-confiaveis.md     # fontes priorizadas e canais de vídeo
  sem-invencao.md          # regra "nada inventado"
  comemoracao.md           # banners do fim do teste
  templates/               # perfil, progresso, revisões, caderno, bloco do CLAUDE.md, anki.csv, agenda.ics
skills/<comando>/SKILL.md (+ references/)
docs/                      # tutoriais e especificação
manutencao/regras.test.mjs # conferência das regras, só para mantenedores
```

### 4.2 Dados do aluno

```
<pasta-de-estudos>/
├── CLAUDE.md, AGENTS.md, .github/copilot-instructions.md   # bloco do Level Up
└── estudos/
    ├── perfil.md               # fonte única de verdade sobre o aluno
    ├── progresso.json          # versão 2: histórico de XP, acertos, dias ativos, medalhas
    ├── caderno-de-erros.md
    ├── revisoes.json           # fila de revisão espaçada
    ├── aulas/AAAA-MM-DD-<disciplina>-<assunto>.md
    ├── planos/                 # planos com front matter e calendários
    ├── cartoes/AAAA-MM-DD.md
    └── relatorios/relatorio-AAAA-MM-DD.md
```

Regras:

- **`perfil.md` é a única fonte de verdade.** Os três arquivos de instrução só apontam para ele. O bloco vai entre `<!-- level-up:inicio -->` e `<!-- level-up:fim -->`, sem apagar o resto do arquivo. Quando o trecho difere do modelo atual (`templates/bloco-claude-md.md`), o setup substitui só esse trecho. O bloco lista todos os comandos do plugin.
- **Camada de dados.** Nenhuma skill lê ou grava fora das operações de `shared/armazenamento.md` (`perfil_ler`, `atividade_registrar`, `erro_registrar`, `erro_resolver`, `planos_ler`, `plano_atualizar`, `dados_apagar` etc.). Antes de gravar, ler de novo; depois de gravar um JSON, ler para conferir. JSON ou front matter corrompido não é sobrescrito sem o aluno confirmar.
- **Modos.** Com pasta de trabalho: **local**. Sem pasta (app de celular): **avulso**, sem gravar nada, só com os `/cartoes`.
- **Identificador de conteúdo** (`conteudo`): `disciplina/assunto-em-slug` (minúsculas, sem acento, hífens). Liga as questões do histórico às etapas dos planos e é a unidade do relatório. Reaproveitar o identificador de um plano ativo ou do histórico antes de criar outro.
- **Histórico nunca é apagado.** Correções viram linhas ou campos novos.
- Toda skill que precisa do perfil e não o encontra orienta a rodar `/configurar-level-up`.

### 4.3 `progresso.json` (versão 2)

Formato completo em `shared/formato-arquivos.md`. Os pontos de decisão:

- **`historico`** traz só o que dá XP. Cada linha tem `tipo` (`questao`, `erro_resolvido`, `redacao`, `simulado`, `boss`, `entrega`), `data`, `xp` e, nas questões, `disciplina`, `conteudo`, `dificuldade`, `tentativa` e `quantidade` (discursiva: `tentativa: 1` e `nota`). Boss: `plano`, `etapa`, `resultado: vitoria`, só a primeira vitória. Entrega: `plano`, `etapa`, `pontos`, com `xp` igual à diferença sobre a melhor avaliação anterior.
- O campo se chama **`dificuldade`**, e não `nivel`, porque "nível" é só o nível de XP.
- **`acertos`** tem **uma linha por conteúdo de cada teste**, com `certas`, `total`, `origem` (`sessao`, `cartoes`, `boss`, `simulado`) e `sessao`, o identificador do teste: nome da aula sem `.md`, `cartoes-AAAA-MM-DD` ou `boss-<plano>-<etapa>-AAAA-MM-DD`. Simulado não leva `sessao`. Linhas sem `origem` são anteriores à 0.3.1 e não são reescritas, porque dividir as questões por conteúdo seria inventar.
- **`dias_ativos`**: datas com qualquer atividade de estudo, mesmo sem XP. É a base do streak.
- **`resumo`** é só cache para exibição (`xp_total`, `nivel`, `xp_no_nivel`, `custo_proximo`, `titulo`, `streak`); sempre recalculado antes de mostrar.

### 4.4 Compatibilidade

- **Perfil com `armazenamento: nuvem`** (0.1): a nuvem foi descontinuada na 0.2. O setup avisa, converte para `local` e segue; os dados do servidor não são recuperados. Erro de conexão do servidor `level-up` (`levelup.invalid`, `INVALID_CONFIG`): remover o servidor MCP da configuração e atualizar o plugin.
- **Migração da 0.1** (`pontuacao.md`, §7): cópia em `estudos/progresso.v1.json`, XP recalculado pelas regras novas (exercícios pela proficiência do perfil; sessão, setup, cartões e check-in viram 0), `dias_ativos` montado, `versao: 2`. No perfil, `nivel` e `nivel_por_disciplina` passam a `proficiencia` e `proficiencia_por_disciplina`; as skills aceitam os dois nomes até a migração. A classe é perguntada com a opção "escolher depois".

---

## 5. Setup: /configurar-level-up

Regra em `skills/configurar-level-up/SKILL.md`.

1. Boas-vindas em duas frases.
2. Modo local ou avulso. Se a pasta parecer um projeto que não é de estudos, perguntar se é essa mesma (a pasta do Level Up baixada pelo ZIP é válida).
3. Entrevista em blocos de no máximo 3 perguntas, com opções clicáveis quando houver:

| Bloco | Pergunta | Campo |
| --- | --- | --- |
| A | Ano escolar | `ano` |
| A | Como quer ser chamado (só primeiro nome ou apelido) | `nome` |
| A | Apelido | `apelido` |
| A4 | "Que tipo de herói você quer ser na sua jornada?" | `classe` (§8.5) |
| B | Proficiência geral: básico, intermediário, avançado, ENEM | `proficiencia` |
| B | Disciplinas com dificuldade / para aprofundar | `foco.dificuldade`, `foco.aprofundar` |
| C | Tempo diário (máximo gravado: 240 min) e dias da semana | `tempo.diario_min`, `tempo.dias` |
| D/E (puláveis) | Curso e universidade (nota de corte do SISU pesquisada, com fonte), língua do ENEM, datas das provas da escola, material da escola, escola pública ou privada, jeito de aprender, notas anteriores | `objetivo`, `enem.lingua`, `escola.*`, `estilo`, `historico.notas` |

4. **Mini diagnóstico** opcional: 10 a 15 questões, mínimo 2 por disciplina de foco. Proficiência por acerto: até 40% básico, 41–70% intermediário, 71–90% avançado, acima de 90% ENEM. Diferença de dois graus ou mais em relação ao autodeclarado: sugerir, nunca impor. Não dá XP.
5. Resumo e confirmação antes de gravar qualquer coisa.
6. Gravar perfil (`versao: 2`), criar progresso, revisões e caderno **só se não existirem**, e os três arquivos de instrução.
7. **Setup não dá XP.** Mostrar o ponto de partida (Nível 1 e o primeiro título) e um primeiro passo com comando pronto.

- **Rodar de novo** mostra o perfil e pergunta só o que mudar. Nunca zera progresso, fila, caderno ou o conteúdo dos arquivos de instrução. Mudar a proficiência não altera metas de planos já criados.
- **`classe`**: troca livre, sem perder nada.
- **`apagar`**: explica o que some (a pasta `estudos/` inteira, sem volta), sugere uma cópia e só apaga depois de o aluno escrever `APAGAR`. Os arquivos de instrução ficam, sem o bloco.
- Privacidade: não perguntar escola, cidade, e-mail, telefone nem idade exata; se o aluno informar, não gravar.

---

## 6. Motor de sessão das disciplinas

Regra em `shared/motor-sessao.md`; cada `SKILL.md` de disciplina só acrescenta as particularidades.

**Sintaxe:** `/<disciplina> <assunto 1>, <assunto 2>, ... <duração>`, por exemplo `/matematica Adição, Subtração, Números Naturais, Mínimo Múltiplo Comum 1 hora`. A duração aceita "1h", "90 min", "1h30", "meia hora" etc. Sem assunto: sugerir revisões vencidas, a etapa atual dos planos e os erros abertos. Sem duração: oferecer o `tempo.diario_min`. Abaixo de 15 min ou acima de 3 h: propor dividir.

**Calibrar:** proficiência da disciplina, erros abertos sobre os assuntos, ano escolar (assunto do fundamental vira **revisão de base**, mais curta; assunto de ano posterior é avisado como adiantado), estilo escola ou ENEM (prova da escola nos próximos 15 dias ou plano de prova ativo puxa o estilo escola, com discursivas). Muitos assuntos para o tempo: priorizar.

**Pesquisar:** busca na web priorizando `shared/fontes-confiaveis.md` (BNCC, INEP, Khan Academy, universidades públicas), reescrita com palavras próprias e fontes no fim. Sem web: avisar. Na mesma etapa, buscar **até 2 aulas em vídeo por assunto** no YouTube, reaproveitando links salvos numa aula do mesmo `conteudo`. Só entram links que vieram da busca; sem vídeo adequado, um link de pesquisa do YouTube (`https://www.youtube.com/results?search_query=<assunto>+aula`), apresentado como pesquisa. A busca leva só o nome do assunto e "aula".

**Montar no tempo pedido**, mostrando o roteiro antes de começar:

| Etapa | Proporção |
| --- | --- |
| Aquecimento | ~8% |
| Explicação com analogias | ~33% |
| Exemplos resolvidos | ~17% |
| Exercícios, corrigidos um por vez | ~34% |
| Resumo e cartões | ~8% |

Cerca de 3 min por questão estilo ENEM e 2 min por questão curta. Mais de 50 min: pausas (pomodoro 25/5 até 2 h, 50/10 acima), dentro do tempo total.

**Corrigir:**

- Um exercício por vez, com a **dificuldade rotulada** (`[Básico]`, `[Intermediário]`, `[Avançado]`, `[ENEM]`), que define o XP.
- **Exercícios agrupados** de 3 em 3 se o aluno pedir ou usar o Copilot Free.
- Errou: causa provável, dica e 2ª tentativa. Errou de novo: resolução comentada e `erro_registrar` com o enunciado completo (com texto-base), alternativas, dificuldade, conteúdo, resposta do aluno, resposta certa, causa provável, resolução e fonte. É o que permite ao `/erros` explicar depois sem inventar.
- Discursiva: sem dica nem 2ª tentativa; nota de 0 a 100%.
- Começar fácil e subir; terminar com pelo menos uma questão estilo ENEM a partir do 2º ano ou com proficiência ENEM.
- Durante a sessão: "explica de outro jeito", "mais um exemplo", "pular", "manda de uma vez", "pausar" (salva a aula parcial).

**Encerrar:** resumo; aula salva (com fontes e vídeos); 3 a 5 flashcards na fila (`[1, 7, 30]`, ou `[1, 3, 7, 30]` se errou algo); `atividade_registrar` com as questões por conteúdo, dificuldade e tentativa e uma linha de `acertos` por conteúdo (`origem: sessao`); banner (§14); resultado com XP, nível, título, streak, medalhas e avanço nos planos; subida de título no tema da classe; aviso de boss liberado; vídeos; próximo passo com comando pronto.

**Proficiência adaptativa:** conta só linhas de `acertos` com `origem: sessao`, somando as de mesmo `sessao`. Linhas sem `origem`, cartões e bosses não entram. Acima de 80% em 3 sessões seguidas, sugerir subir um grau; abaixo de 40% em 2, sugerir descer. Sempre perguntar antes de mudar.

---

## 7. Disciplinas e redação

| Skill | Área do ENEM | Particularidades |
| --- | --- | --- |
| `/matematica` | Matemática | Passo a passo, um passo por linha; fórmulas em destaque; conferir contas com execução de código quando o agente tiver essa ferramenta (senão, por outro caminho); problemas do cotidiano |
| `/portugues` | Linguagens | Gramática sempre aplicada a textos; interpretação e gêneros; inclui Literatura |
| `/fisica` | Natureza | Grandezas e unidades explícitas; diagramas em texto; problemas do cotidiano; ordem de grandeza |
| `/quimica` | Natureza | Leitura da tabela periódica; balanceamento passo a passo; estequiometria com regra de três; química do cotidiano |
| `/biologia` | Natureza | Esquemas de processos; etimologia; contexto brasileiro com dados atuais e fonte |
| `/historia` | Humanas | Linha do tempo em toda aula; causa e consequência; Brasil em destaque |
| `/geografia` | Humanas | Mapas descritos; leitura de gráficos; atualidades buscadas com data |
| `/filosofia` | Humanas | Pensadores ligados a situações atuais; interpretação de trechos; repertório para redação |
| `/sociologia` | Humanas | Conceitos aplicados ao Brasil; dados com fonte e ano; repertório para redação |
| `/ingles`, `/espanhol` | Linguagens (estrangeira) | Interpretação de texto como no ENEM; vocabulário em contexto; falsos cognatos / falsos amigos |

**`/redacao`** (critérios em `skills/redacao/references/competencias.md`, a partir da cartilha do INEP): texto dissertativo-argumentativo, até 1000 pontos em 5 competências de 200.

- `tema`: proposta no formato ENEM com 3 ou 4 textos motivadores escritos pela skill; orienta tese, argumentos e proposta de intervenção com perguntas, sem escrever pelo aluno.
- `corrigir`: nota estimada por competência (0 a 200, de 40 em 40), trechos citados e reescritas pontuais. **Nunca reescreve a redação nem um parágrafo inteiro.** XP = nota ÷ 10; desvios recorrentes vão ao caderno de erros.
- `repertorio <tema>`: 5 a 8 repertórios legítimos com fonte e como usar; alerta contra o "repertório de bolso". Não dá XP.

---

## 8. Pontuação

Regra completa e cenários de conta fechada (A a I) em `shared/pontuacao.md`.

### 8.1 XP por questão

Vale a **dificuldade da questão**, e não a proficiência do aluno.

| Dificuldade | 1ª tentativa | 2ª tentativa | Errou nas duas |
| --- | --- | --- | --- |
| Básico | 4 | 2 | 0 (vai ao caderno) |
| Intermediário | 6 | 3 | 0 |
| Avançado | 8 | 4 | 0 |
| ENEM | 10 | 5 | 0 |

- **Discursiva:** nota ≥ 70% vale o XP de 1ª tentativa; 40–69%, o de 2ª; abaixo de 40%, 0 e caderno de erros.
- **Erro resolvido:** acertar depois um item do caderno dá o XP de 1ª tentativa da dificuldade original, uma vez por item.
- **Questão revisada** (já acertada antes): 0 XP.

### 8.2 Outras fontes de XP

| Atividade | XP |
| --- | --- |
| Redação corrigida | nota (0 a 1000) ÷ 10, arredondado para baixo |
| Simulado | 10 por acerto, sem bônus |
| Questão do dia dos cartões | pela tabela da §8.1 (dificuldade ENEM) |
| Entrega de apresentação | 5 por ponto da rubrica, só a melhora sobre a melhor avaliação |
| Boss vencido | §10 |

**Não dão XP:** setup, mini diagnóstico, presença em sessão, check-in, flashcards, montar plano, relatório, explicação de erro, boss refeito ou de plano expirado. **Não existe multiplicador de streak.**

### 8.3 Streak

Dias seguidos em `dias_ativos`, na data local do aluno (`America/Sao_Paulo` por padrão), com semana de segunda a domingo. Um dia sem atividade por semana é **dia de descanso** e não quebra o streak. Se hoje ainda não é dia ativo, conta a partir de ontem. Sessão, questões, cartões, redação, simulado, check-in, boss, entrega e a questão parecida do `/erros` marcam o dia; placar, relatório e só ler explicações de erros não marcam.

### 8.4 Níveis

Começa no nível 1, com 0 XP, sem máximo. Custo para subir de *n* para *n+1*: **100 · n** se *n* < 10; **1000 · (n − 9)** se *n* ≥ 10. Nível 10 em 4.500 XP, nível 15 em 19.500. Barra de 10 blocos: `floor(restante × 100 ÷ custo)` %. A inclinação é intencional: num ritmo de ~120 XP/dia, o último título chega num semestre; o que vem depois é para quem continua.

### 8.5 Classes e títulos

Arquétipos originais, sem nome ou termo de franquia registrada (repositório público, MIT). A classe é cosmética e pode ser trocada a qualquer momento.

| Nível | 1–2 | 3–4 | 5–6 | 7–9 | 10–14 | 15+ |
| --- | --- | --- | --- | --- | --- | --- |
| Guardião da Força | Iniciado | Aprendiz | Cavaleiro | Guardião | Mestre | Grão-Mestre |
| Mago | Aprendiz | Iniciado | Feiticeiro | Mago | Mago Superior | Arquimago |
| Shinobi | Aluno da Academia | Ninja Iniciante | Ninja de Elite | Capitão Shinobi | Líder da Vila | Lenda Shinobi |
| Pirata | Grumete | Marujo | Imediato | Capitão | Almirante dos Mares | Rei dos Mares |
| Herói | Aspirante | Herói Classe C | Herói Classe B | Herói Classe A | Herói Classe S | Símbolo da Paz |
| Explorador Estelar | Cadete | Piloto | Navegador | Comandante | Almirante | Lenda da Galáxia |
| Cavaleiro | Escudeiro | Cavaleiro | Paladino | Campeão | Lorde | Lenda do Reino |

- **Personalizada:** o aluno dá o nome e os seis títulos; título em branco usa o do Mago.
- O tema aparece só em transições (abertura do placar, subida de título, nome do boss), **nunca dentro da explicação do conteúdo**.

### 8.6 Medalhas

Ganhas uma vez, com data, sem XP: `primeira-sessao`, `streak-7`, `streak-30`, `caderno-zerado` (com pelo menos 5 resolvidos), `redacao-800`, `exercicios-100`, `semana-completa`, `simulado-completo`, `primeiro-boss`, `primeiro-preparado`, `erros-resolvidos-10`, `primeiro-titulo`. Condições em `pontuacao.md`, §8.

---

## 9. Planejamento

Regra em `skills/planejamento/SKILL.md` e `references/` (`intensivo`, `enem`, `revisao-espacada`, `bosses`, `apresentacao`, `tempo-necessario`).

### 9.1 Plano com objetivo

Sem argumento, o `/planejamento` pergunta **"Para que é esse planejamento?"**. Os formatos de calendário (intensivo até 15 dias, semanal até 6 semanas, mensal até 6 meses, anual acima disso, ENEM) são escolhidos pelo prazo; o objetivo define conteúdo e metas.

| Objetivo | Estilo das questões | Boss final |
| --- | --- | --- |
| Prova | Proficiência do aluno, estilo escola (com discursivas) | Prova simulada |
| Simulado da escola | Objetivas, na proficiência | Mini-simulado misturando disciplinas |
| ENEM | Estilo ENEM a partir de intermediário | Mini-simulado ENEM por área |
| Simulado ENEM | Estilo ENEM | Mini-simulado ENEM cronometrado |
| Apresentação de trabalho | Sem objetivas | Banca |
| Outro (ex.: "cobrir funções até dia 30") | Combinado; padrão como Prova | Combinado; padrão como Prova |

### 9.2 Etapas e meta de XP

- Uma **etapa** por bloco de conteúdo, com conteúdos, sessões no calendário (cada uma um comando pronto), questões previstas e um mini-boss.
- **Meta da etapa** = questões previstas × XP de 1ª tentativa da proficiência × 0,7, para baixo. O 0,7 é fixo e combina com o limiar de vitória dos bosses. **A meta fica congelada** na criação, mesmo que a proficiência mude.
- **Meta do plano** = soma das etapas.
- **XP do plano** = XP de `questao` e `erro_resolvido` com `conteudo` do plano, entre a criação e a data alvo, mais os bosses do plano. É uma visão do mesmo XP do nível: **o mesmo XP conta para todos os planos ativos** com aquele conteúdo. Nunca fica gravado no plano; é recalculado do `progresso.json`.

### 9.3 Prontidão e estados

- **Preparado** = 100% da meta **e** boss final vencido.
- Estados: `ativo` → `preparado`, ou `expirado` se a data alvo passar sem prontidão. Não existe "concluído".
- **Arquivar** é ação do aluno (`arquivado: true`), não estado: o plano some do placar e do check-in, e o XP continua.
- Plano expirado: o check-in mostra o que faltou, sem tom de culpa, e oferece refazer. Os bosses viram treino.

### 9.4 Tempo por dia

Para Prova, Simulado da escola e Outro, a skill pergunta: "Você me diz quanto tempo tem por dia, ou eu calculo quanto precisa?"

- **Informado:** usa o `tempo.diario_min`; se não couber, prioriza o que mais cai e o que o aluno mais erra, e diz o que ficou de fora.
- **Calculado** (`references/tempo-necessario.md`, com cenários): assunto pequeno 60 min, médio 120, grande 240, revisão de base 30; ajuste × 3 ÷ 2 para dificuldade ou proficiência básica e × 3 ÷ 4 para avançado ou ENEM; revisão = conteúdo ÷ 5; fechamento 100 min; dividido pelos dias de estudo até a véspera, arredondado para cima em múltiplos de 15, **mínimo 60 min**. **Teto de 240 min por dia somando os outros planos ativos.** Passou do teto: oferecer mais dias (mantendo um livre), priorizar ou mudar a data, se a data for do aluno.
- Gravado no front matter: `tempo_modo` e `minutos_por_dia`.

### 9.5 Formatos

- **Intensivo:** blocos com peso de 1 a 3 (dificuldade, quanto cai, pré-requisito); cada dia começa revisando o anterior; **penúltimo dia simulado, último dia revisão leve sem conteúdo novo**.
- **ENEM:** data oficial buscada no INEP e confirmada; só a língua escolhida; pesos por área pelo curso desejado; fases base (~50%), aprofundamento (~30%) e reta final (~20%, mínimo 3 semanas); simulado a cada 2 a 4 semanas; redação semanal; cartões diários. Com menos de 8 semanas, pula a base. No 3º ano, o plano anual é o plano ENEM.
- **Semanal, mensal, anual** (sem objetivo, sem meta nem boss): semanal com tabela por dia; mensal com um foco por semana; anual por bimestre ou trimestre, com picos de revisão antes das provas da escola.

### 9.6 Regras de todos os planos

- Só os dias de `tempo.dias`; **no máximo 4 h por dia e sempre um dia livre**.
- Nunca mais de 2 sessões seguidas da mesma disciplina; mais tempo para as dificuldades.
- **~20% do tempo para revisão** (fila e caderno de erros).
- **Revisão espaçada:** todo assunto volta em +1, +7 e +30 dias; com erro, +1, +3, +7, +30.
- **Replanejamento:** o que ficou para trás é redistribuído sem acumular num dia, sem usar dia livre e sem passar de 4 h; a versão nova ganha sufixo `-v2` e a anterior fica.
- Exportação `.ics` a partir de `shared/templates/agenda.ics`. Montar plano não dá XP.

### 9.7 Apresentação de trabalho

Etapas Roteiro, Material de apoio e Ensaio cronometrado são **entregas**, sem mini-boss, avaliadas por rubrica de 4 critérios de 0 a 2 pontos (5 XP por ponto). Meta de cada entrega: 6 de 8 pontos (30 XP). Refazer vale a melhor avaliação e rende só a diferença. Com as três na meta, libera a **Banca** (boss final): 5 a 8 perguntas de 0 a 2, vitória com 70% dos pontos, XP = pontos × 10. Meta do plano: 90 XP.

### 9.8 Formato do plano

Arquivo `planos/<objetivo>-<descricao>-AAAA-MM-DD.md` (data alvo), com front matter YAML e o plano legível abaixo: `id`, `objetivo`, `descricao`, `formato`, `criado_em`, `data_alvo`, `meta_xp`, `tempo_modo`, `minutos_por_dia`, `etapas` (conteúdos, questões previstas, proficiência, meta, boss com `estado`, `nome` e `tentativas`), `estado` e `arquivado`. Formato exato em `shared/formato-arquivos.md`. Calendários sem objetivo não têm front matter.

---

## 10. Bosses

Regra em `shared/pontuacao.md`, §6.4, e `skills/planejamento/references/bosses.md`. Comando: `/planejamento boss`.

| | Mini-boss | Boss final |
| --- | --- | --- |
| Liberação | Meta de XP da etapa | Todos os mini-bosses vencidos |
| Questões | 5, **um grau acima da proficiência no dia do boss** (teto ENEM) | 10, todas as etapas, no estilo do objetivo |
| Ajuda | Sem dica, sem 2ª tentativa, correção só no fim | Idem |
| Vitória | ≥ 70% (4 de 5) | ≥ 70% (7 de 10) |
| XP | **2 × XP de 1ª tentativa** de cada acerto, só na primeira vitória | Idem |

- Derrota: 0 XP, erros no caderno, revisão com intervalos `[1, 3, 7, 30]` e nova tentativa **só a partir do dia seguinte**.
- Depois de vencido, ou com o plano expirado, o boss é treino, sem XP.
- Questões de boss não contam também pela tabela da §8.1. Discursiva no boss é acerto só com nota ≥ 70%.
- Em qualquer resultado, o boss grava `acertos` por conteúdo (`origem: boss`).
- O nome, no tema da classe, é criado na primeira liberação e salvo no plano. Trocar de classe renomeia só os bosses ainda não vencidos.

---

## 11. Cartões do dia

Regra em `skills/cartoes/SKILL.md`. Cerca de 10 minutos por dia, pensado também para o celular.

- **5 flashcards**, nesta prioridade: revisões vencidas, erros abertos, conteúdos da etapa atual dos planos (ou das dificuldades). Um por vez; o aluno marca **acertei** (próximo intervalo; depois do último, `dominado`), **quase** (volta em 3 dias) ou **errei** (volta amanhã). Flashcard de erro marcado "acertei" puxa uma questão parecida; acertou, `erro_resolver`.
- **1 questão estilo ENEM**, de preferência real, com ano, dia, número e fonte; senão, rotulada "no estilo ENEM". XP pela tabela.
- **Redação:** na segunda, o tema da semana; nos outros dias, repertório ou dica ligada a ele.
- Frase de incentivo pelo nome e pelo streak.
- Flashcards não dão XP, mas marcam o dia ativo. A questão grava uma linha em `acertos` (`origem: cartoes`); os flashcards não.
- Banner único **"DIA FEITO!"** com o streak, acertando ou não a questão.
- Rodar de novo no mesmo dia mostra o cartão feito, sem XP.
- `/cartoes anki` escreve um CSV a partir de `shared/templates/anki.csv`. Exportar não dá XP, e revisar no Anki não conta para o streak.
- Modo avulso: sem gravar nada e sem XP. O README ensina a criar uma tarefa agendada diária no app do Claude.

---

## 12. Check-in e placar

**`/checkin`** (semanal, segunda a domingo): mostra o que foi registrado e pergunta o que foi feito, o que faltou e como o aluno está. Mostra plano × feito, evolução de acertos por disciplina, redações, streak, XP da semana, prontidão de cada plano e os expirados (sem culpa). Cansaço ou ansiedade reduzem a carga da semana seguinte em 20% a 30%. Propõe o plano da semana seguinte, redistribuindo o que ficou para trás. Atividade feita fora do Level Up entra na conversa, mas não vira XP. Sem XP; marca o dia ativo; nenhuma operação git.

**`/placar`**: recalcula tudo do histórico (e atualiza o `resumo` se divergir). Mostra nível com barra, título e próximo título, XP total, streak e uso do descanso da semana, planos com % da meta, etapas e bosses, medalhas (as que faltam com progresso) e acertos por disciplina (2 semanas recentes × 2 anteriores). Pedido de comparação com colegas: o Level Up é pessoal; mostra a semana atual × a anterior. Sem XP e sem marcar dia ativo.

---

## 13. Relatório e caderno de erros

### 13.1 `/relatorio`

Regra em `skills/relatorio/SKILL.md` e `references/classificacao.md` (cenários A a D). Diagnóstico por disciplina, salvo em `estudos/relatorios/`. Não dá XP nem marca dia ativo.

- **Acerto da disciplina:** linhas de `acertos` com `origem` `sessao`, `cartoes` ou `boss`, mais as linhas sem `origem`.
- **Por conteúdo:** só linhas com `origem` `sessao`, `cartoes` ou `boss`. Linhas sem `origem` ficam de fora porque podem misturar assuntos.
- Simulado (sem disciplina) aparece à parte; a questão parecida do `/erros` não entra (o aluno já viu a dica).
- **Amostra mínima de 6 questões** por conteúdo. **Forte ≥ 75%, fraco < 50%**, comparados com inteiros, sem arredondar.
- **Tendência** por teste (linhas de mesmo `sessao` somadas), com pelo menos 2 testes: metades por data; empate de data pela ordem em que o teste aparece em `acertos`; diferença de 10 pontos ou mais é subindo ou caindo.
- **Até 3 ações por disciplina**, cada uma com o dado que a motivou e um comando pronto: conteúdo fraco, causa predominante (2 ou mais itens e sem empate), 1ª tentativa abaixo de 60%, erros abertos, tendência caindo. Sem condição, nenhuma ação inventada.
- A causa é sempre "causa provável registrada", nunca fato.
- Ponto forte e fraco é **por conteúdo**; proficiência é **por disciplina**, com regra própria (80% / 40%). Uma não muda a outra.

### 13.2 `/erros`

Regra em `skills/erros/SKILL.md`.

- Lista os itens abertos (filtro por disciplina ou conteúdo) e explica os escolhidos: **por que a resposta está errada** (a partir da causa provável registrada) e **uma dica**. Resolução completa só se o aluno pedir.
- Dados: o próprio item; se faltar algo, a aula do mesmo dia e conteúdo, só se for claramente a mesma questão. Se ainda faltar, **não reconstrói**: diz que não tem o texto e oferece uma questão nova.
- Se a resolução não bate com a resposta gravada, mostra as duas e pede para conferir no material de origem. Nunca altera o caderno.
- **Questão parecida**, nova e rotulada, uma tentativa sem dica. Acertou: `erro_resolver` (XP de 1ª tentativa da dificuldade original, uma vez) e banner de erro resolvido. Errou: o item segue aberto, sem erro novo.
- Marca o dia ativo **só se o aluno tentou ao menos uma questão parecida**.

### 13.3 Caderno de erros

Cada item (`E-AAAA-MM-DD-NN`) grava disciplina, data, conteúdo, dificuldade, questão completa, alternativas, resposta do aluno, resposta certa, causa provável, resolução, fonte e status. Itens anteriores à 0.3 sem esses campos continuam válidos. Os assuntos com mais erros abertos ganham mais espaço no plano seguinte.

---

## 14. Comemoração

Regra em `shared/comemoracao.md`. O chat é de texto, então a "animação" é um **banner fixo de texto e emoji**, copiado exatamente do arquivo, com no máximo **6 linhas e 36 colunas**.

- Banner por faixa de acerto (100%, 70–99%, 40–69%, abaixo de 40%) no fim dos exercícios da sessão, do boss e do erro resolvido.
- Banner único "DIA FEITO!" nos cartões.
- Extras abaixo do banner: boss derrotado, título novo, medalha, erro resolvido.
- Só números já calculados. **Não aparece** se o aluno disse estar cansado, ansioso ou triste.

---

## 15. Pedagogia, privacidade e bem-estar

Valem para todas as skills e estão em `shared/motor-sessao.md` e no bloco do `CLAUDE.md`.

**Pedagogia**

- Ensinar, não fazer a lição: exercício da escola colado no chat é guiado com perguntas, dicas e um exemplo parecido, nunca com a resposta pronta.
- Linguagem simples, tom encorajador, elogio ao processo. Erro é informação: causa provável antes da resolução.
- Diferenciar prova da escola de ENEM.
- Questão "do ENEM" só com ano e fonte; as outras são "no estilo ENEM". Link de vídeo só de busca feita na hora.
- Nada inventado (P6).

**Privacidade (LGPD).** Os alunos são, em geral, menores de idade. Não pedir nem guardar nome completo, escola, cidade, e-mail, telefone ou foto. Os dados ficam no computador do aluno, e ele pode apagar tudo com `/configurar-level-up apagar`.

**Bem-estar**

- Nenhum plano acima de 4 h de estudo extra por dia nem sem dia livre; pausas nas sessões longas.
- Cansaço ou ansiedade: acolher, reduzir a carga e dizer que descanso faz parte do plano.
- **Sinais de sofrimento intenso:** parar, acolher, sugerir conversar com um adulto de confiança e indicar o **CVV (188, 24 h, ou cvv.org.br)**, sem cobrar metas.

---

## 16. Verificação

**Automáticas**, antes de cada release:

- `claude plugin validate .`
- `node --test manutencao/*.test.mjs`: curva de níveis, cenários de `pontuacao.md`, de `tempo-necessario.md` e de `classificacao.md`, exemplos de `formato-arquivos.md`, tamanho dos banners, lista de comandos do bloco do `CLAUDE.md` e o `AGENTS.md` (todas as skills, igual ao `copilot-instructions.md`).
- Nenhum resto da nuvem fora das specs: `grep -rniE "cloudflare|wrangler|levelup_|servidor_url|codigo_acesso|ranking|turma|fase 2" --exclude='SPEC*.md' --exclude-dir=.git .` não devolve nada. No zsh, o padrão do `--exclude` precisa de aspas.

**Manual**, por plataforma (pendentes marcados com ☐):

- ☐ Claude Code: setup com classe, sessão, placar, plano de prova e um mini-boss vencido.
- ☐ VS Code + Copilot Free, só pelo tutorial, anotando os créditos gastos numa sessão de 30 min (para o tutorial dizer quanto a cota rende).
- ☐ Codex no plano gratuito do ChatGPT: instalar pelo ZIP e rodar o setup.
- ☐ Migração de uma pasta `estudos/` da 0.1.2.
- ☐ Tablet (Codespaces): setup, sessão e placar.
- ☑ Celular Android (Codespaces): funciona, mas é cansativo.
- ☐ Vídeos: links reais no Claude Code; anotar se o Copilot buscou ou caiu no link de pesquisa; reaproveitamento na segunda sessão do mesmo conteúdo.
- ☐ Tempo calculado: conta mostrada, mínimo de 1 h, aviso de teto, soma com outro plano ativo.
- ☐ Relatório, `/erros` e banners (verificação da 0.3).
- ☑ `acertos` por conteúdo, boss no relatório, banner dos cartões, streak do `/erros` e proficiência adaptativa (os 6 itens da 0.3.1, numa pasta de teste).
- ☐ Linhas antigas fora da proficiência adaptativa e tendência com três testes no mesmo dia (verificação da 0.3.2).

---

## 17. Questões em aberto e pendências

1. **Separar a pasta de dados da pasta do plugin**, para a atualização por ZIP não exigir copiar `estudos/`. É mudança de desenho e pede uma spec própria.
2. **Atualizar no Codespaces:** o passo a passo de `docs/codespaces.md` ainda não foi testado, nem a recuperação do progresso depois de recriar o Codespace.
3. Os testes manuais pendentes da §16.

Resolvidas na 0.3.4 (06/12/2026):

- **Espelhar as skills em `.github/skills/`:** não espelhar. O VS Code não lê `skills/` na raiz, e o Copilot Free não carrega skills no IDE; o `AGENTS.md` da pasta do plugin passa a mapear os pedidos para as skills (§2).
- **Cota do Copilot Free e Student Pack:** conferidas nos sites oficiais. A cota virou créditos de IA, sem tamanho publicado; o estudante recebe o plano Copilot Student. Só falta medir o gasto de uma sessão (§16).
- **Data da checagem dos planos** no README: 06/12/2026.

---

## 18. Histórico de versões

| Versão | Data | O que mudou | Spec original |
| --- | --- | --- | --- |
| 0.1 | 04/12/2026 | Plugin inicial: setup, disciplinas, redação, planejamento, cartões, check-in, placar; nuvem (servidor MCP) como fase 2 | [SPEC-0.1](historico/SPEC-0.1.md) |
| 0.2 | 05/12/2026 | 100% local (nuvem removida); XP por dificuldade; curva de níveis; classes; planos com objetivo, metas e bosses; tutorial VS Code + Copilot; Codespaces | [SPEC-0.2](historico/SPEC-0.2.md) |
| 0.2.1 | 05/12/2026 | Aulas em vídeo no fim da sessão | [SPEC-0.2.1](historico/SPEC-0.2.1.md) |
| 0.2.2 | 05/12/2026 | Tempo diário calculado pelo conteúdo | [SPEC-0.2.2](historico/SPEC-0.2.2.md) |
| 0.3.0 | 06/12/2026 | `/relatorio`, `/erros`, regra "nada inventado", banners de comemoração | [SPEC-0.3](historico/SPEC-0.3.md) |
| 0.3.1 | 06/12/2026 | `acertos` por conteúdo com `origem` e `sessao`; boss grava acertos; banner dos cartões; streak do `/erros` | [SPEC-0.3.1](historico/SPEC-0.3.1.md) |
| 0.3.2 | 06/12/2026 | Linhas sem `origem` fora da proficiência adaptativa; empate de data na tendência | [SPEC-0.3.2](historico/SPEC-0.3.2.md) |
| 0.3.3 | 06/12/2026 | Bloco do `CLAUDE.md` lista `/relatorio` e `/erros` e é atualizado quando difere do modelo | — (só commit) |
| 0.3.4 | 06/12/2026 | `AGENTS.md` e `.github/copilot-instructions.md` na pasta do plugin mapeiam os pedidos para as skills; planos das plataformas conferidos; Copilot Free em créditos e Copilot Student nos tutoriais | Esta spec |

As specs do histórico descrevem o que mudou em cada versão e não são atualizadas. Para saber como o Level Up funciona hoje, vale esta spec.
