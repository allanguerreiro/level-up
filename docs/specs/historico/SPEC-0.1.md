# Especificação do Plugin Level Up

> **Histórico.** Spec original da 0.1, que não é mais atualizada. Na 0.2 a nuvem foi removida e a gamificação mudou ([`SPEC-0.2.md`](SPEC-0.2.md)). A especificação em vigor é a [`SPEC.md`](../SPEC.md).

Dec 4, 2026 · @Allan Guerreiro Carneiro

## Como usar este documento

Este documento é a especificação completa do plugin **level-up**. Exporte-o em Markdown, salve como `SPEC.md` numa pasta vazia e peça ao Claude Code:

> Leia o SPEC.md e monte o plugin descrito nele, seguindo a ordem de implementação da última seção. Pergunte antes de mudar qualquer decisão da tabela de decisões.

As decisões abaixo ainda estavam em aberto no planejamento. Assumi um padrão para cada uma; edite a coluna "Escolha" antes de entregar ao Claude Code.

| Decisão | Escolha (padrão) | Alternativas |
| --- | --- | --- |
| Onde roda | Plugin do Claude (Claude Code e app/Cowork) | Também expor o perfil para Codex e Copilot via `AGENTS.md` e `.github/copilot-instructions.md` (já previsto, custo baixo) |
| Dependências | Nenhuma: sem Python nem outros programas no aparelho do aluno | — |
| Armazenamento | Fase 1: arquivos locais no computador. Fase 2: servidor MCP na nuvem, que funciona no celular e no tablet | Pasta no Google Drive conectada ao Claude |
| Alunos por instalação | Um aluno por pasta de estudos (fase 1); um código de acesso por aluno (fase 2) | Vários perfis na mesma pasta (`estudos/<apelido>/`) |
| Ranking | Fase 1: XP local, sem ranking. Fase 2: placar por turma no servidor MCP, com página web de leitura | Planilha compartilhada |
| Disciplinas extras | Incluir Redação, Filosofia e Sociologia; Literatura dentro de Português | Literatura como skill própria; incluir Artes |
| Nome do plugin | `level-up` | `mentor-enem`, `boss-final` |
| Idioma | Todo o conteúdo voltado ao aluno em português do Brasil | — |

## Visão geral

O level-up é um plugin de skills que acompanha um aluno do 1º ao 3º ano do ensino médio no Brasil, preparando-o para as provas da escola e para o ENEM. Ele combina aulas sob medida por disciplina, planejamento de estudos, cartões diários de revisão e gamificação.

**Objetivos**

- Conhecer o aluno uma vez (setup) e personalizar todas as sessões a partir disso.
- Gerar sessões de estudo que cabem exatamente no tempo que o aluno informa, com explicação, exemplos e exercícios corrigidos.
- Planejar estudos de curto prazo (intensivo para prova) e de longo prazo (semana, mês, ano, ENEM).
- Manter o aluno ativo todos os dias com cartões curtos e revisão espaçada.
- Motivar com pontos, níveis, medalhas e, opcionalmente, um ranking entre alunos.

**Comandos do aluno**

| Comando | O que faz |
| --- | --- |
| `/configurar-level-up` | Setup inicial e atualização do perfil |
| `/matematica`, `/portugues`, `/fisica`, `/quimica`, `/biologia`, `/historia`, `/geografia`, `/ingles`, `/espanhol`, `/filosofia`, `/sociologia` | Sessão de estudo de uma disciplina |
| `/redacao` | Tema, correção por competência e repertório |
| `/planejamento` | Intensivo para prova, plano semanal/mensal/anual, plano ENEM |
| `/cartoes` | Cartões do dia (flashcards, questão ENEM, redação) |
| `/checkin` | Revisão semanal do plano e replanejamento |
| `/placar` | XP, nível, medalhas, streak e ranking |

## Estrutura de arquivos

O plugin segue o formato padrão de plugins do Claude (`.claude-plugin/plugin.json` + `skills/*/SKILL.md`). As skills de disciplina compartilham um motor comum em `shared/` para não repetir instruções.

**Plugin**

```
level-up/
├── .claude-plugin/
│   └── plugin.json
├── .mcp.json                  # fase 2: aponta para o servidor MCP
├── README.md
├── shared/
│   ├── motor-sessao.md        # fluxo comum de toda sessão de disciplina
│   ├── armazenamento.md       # camada de dados: modo local ou nuvem
│   ├── fontes-confiaveis.md   # lista de fontes priorizadas
│   ├── pontuacao.md           # regras de XP, níveis, streak e medalhas
│   ├── formato-arquivos.md    # esquema de perfil.md, progresso.json e revisoes.json
│   └── templates/
│       ├── perfil.md
│       ├── progresso.json
│       ├── bloco-claude-md.md
│       ├── anki.csv           # modelo de exportação de flashcards
│       └── agenda.ics         # modelo de exportação do plano
└── skills/
    ├── configurar-level-up/SKILL.md
    ├── matematica/SKILL.md
    ├── portugues/SKILL.md
    ├── fisica/SKILL.md
    ├── quimica/SKILL.md
    ├── biologia/SKILL.md
    ├── historia/SKILL.md
    ├── geografia/SKILL.md
    ├── ingles/SKILL.md
    ├── espanhol/SKILL.md
    ├── filosofia/SKILL.md
    ├── sociologia/SKILL.md
    ├── redacao/SKILL.md (+ references/competencias.md)
    ├── planejamento/SKILL.md (+ references/intensivo.md, enem.md, revisao-espacada.md)
    ├── cartoes/SKILL.md
    ├── checkin/SKILL.md
    └── placar/SKILL.md

servidor-mcp/                  # fase 2, projeto separado do plugin
├── src/                       # ferramentas levelup_*, cálculo de XP e streak
├── placar-web/                # página de leitura do ranking por turma
└── README.md                  # como publicar e gerar códigos de turma
```

Nomes de skills e pastas ficam sem acento e em minúsculas, para os comandos funcionarem (`/matematica`, não `/Matemática`).

**Dados do aluno (criados pelo `/configurar-level-up` na pasta de estudos)**

```
<pasta-de-estudos>/
├── CLAUDE.md                        # bloco curto: "leia estudos/perfil.md antes de cada sessão"
├── AGENTS.md                        # mesmo bloco (Codex e Copilot)
├── .github/copilot-instructions.md  # mesmo bloco (Copilot)
└── estudos/
    ├── perfil.md                    # fonte única de verdade do perfil
    ├── progresso.json               # XP, nível, streak, medalhas, histórico
    ├── caderno-de-erros.md          # questões erradas, com assunto e data
    ├── revisoes.json                # fila de revisão espaçada (assunto → próximas datas)
    ├── aulas/AAAA-MM-DD-disciplina-assunto.md
    ├── planos/                      # planos gerados (intensivo, semanal, ENEM)
    └── cartoes/AAAA-MM-DD.md
```

Regras:

- `perfil.md` é a única fonte de verdade. Os três arquivos de instruções só apontam para ele, nunca duplicam dados.
- Ao escrever em `CLAUDE.md` ou `AGENTS.md` existentes, acrescentar o bloco entre marcadores `<!-- level-up:inicio -->` e `<!-- level-up:fim -->`, sem apagar o resto.
- Nenhuma skill lê ou grava arquivos diretamente: todas passam pela camada de dados de `shared/armazenamento.md`.
- XP, streak e nível são recalculados a partir do histórico de `progresso.json` (fase 1) ou devolvidos pelo servidor (fase 2), seguindo `shared/pontuacao.md`.
- Toda skill de disciplina verifica se existe perfil; se não existir, orienta o aluno a rodar `/configurar-level-up` primeiro.

## Armazenamento e uso no celular

O plugin não depende de Python nem de nenhum programa instalado no aparelho do aluno. Todo cálculo (XP, streak, datas de revisão) é feito pelo Claude seguindo as regras escritas em Markdown, e os dados ficam numa camada de armazenamento com dois modos.

| Modo | Onde ficam os dados | Aparelhos | Quando usar |
| --- | --- | --- | --- |
| Local (fase 1) | Arquivos em `estudos/` na pasta do aluno | Computador (Claude Code ou app desktop com pasta conectada) | MVP e uso individual |
| Nuvem (fase 2) | Servidor MCP do Level Up, com banco de dados | Computador, celular e tablet | Uso no celular e ranking entre alunos |

**Camada de dados**

`shared/armazenamento.md` define as operações que todas as skills usam, sem saber onde os dados estão: ler e salvar perfil, registrar atividade (XP), ler progresso, ler e atualizar a fila de revisão, registrar e ler o caderno de erros, salvar material (aula, plano, cartão) e consultar o placar.

- Se as ferramentas do servidor (`levelup_*`) estiverem disponíveis na sessão, usar o modo nuvem.
- Se não, usar os arquivos locais.
- O modo escolhido fica gravado no perfil. Nunca gravar metade dos dados em cada lugar.
- Sem pasta e sem servidor (por exemplo, no celular antes da fase 2): avisar que o progresso não será salvo e oferecer só os `/cartoes` em modo avulso.

**XP sem script**

Cada atividade vira uma linha no histórico de `progresso.json` com data, tipo e XP. O total, o streak e o nível são recalculados a partir do histórico sempre que exibidos, em vez de somados de cabeça em cima do valor anterior. Isso reduz erros de conta.

**Exportações sem script**

CSV do Anki e agenda `.ics` são arquivos de texto. O Claude escreve os dois diretamente, seguindo os modelos em `shared/templates/`.

**Servidor MCP (fase 2)**

- Servidor remoto (HTTP) registrado no `.mcp.json` do plugin e que também pode ser adicionado como conector personalizado no app do Claude, o que leva o Level Up ao celular e ao tablet.
- Pilha sugerida: TypeScript com o SDK oficial de MCP, hospedado num serviço com plano gratuito e banco de dados (por exemplo, Cloudflare Workers com D1, ou Supabase). Escolher na implementação.
- Identificação sem dados pessoais: no cadastro, o aluno recebe um código de acesso e entra numa turma por um código de turma. Nada de e-mail ou nome completo.
- O servidor calcula XP, streak e o limite diário de XP. Isso tira o cálculo do modelo e dificulta trapaça no ranking.
- Uma página web só de leitura mostra o placar de cada turma.
- `/configurar-level-up nuvem` migra os arquivos locais para o servidor. `/configurar-level-up apagar` exclui todos os dados do aluno no servidor.

| Ferramenta do servidor | Função |
| --- | --- |
| `levelup_perfil_ler` / `levelup_perfil_salvar` | Perfil do aluno |
| `levelup_atividade_registrar` | Registra uma atividade e devolve XP ganho, streak e medalhas novas |
| `levelup_progresso_ler` | XP, nível, streak, medalhas e acertos por disciplina |
| `levelup_revisoes_ler` / `levelup_revisoes_atualizar` | Fila de revisão espaçada |
| `levelup_erro_registrar` / `levelup_erros_ler` | Caderno de erros |
| `levelup_material_salvar` / `levelup_material_ler` | Aulas, planos e cartões |
| `levelup_placar` | Ranking da turma (liga semanal e evolução) |
| `levelup_dados_apagar` | Exclusão de todos os dados do aluno |

## Skill /configurar-level-up (setup)

O `/configurar-level-up` faz uma entrevista curta, grava `estudos/perfil.md` e prepara os arquivos de dados. Pode ser rodado de novo a qualquer momento: nesse caso mostra o perfil atual e pergunta só o que o aluno quer mudar.

**Comportamento**

1. Cumprimentar e explicar em duas frases o que o Level Up faz.
2. Definir o modo de armazenamento: nuvem se as ferramentas `levelup_*` estiverem disponíveis (pedir o código de acesso e o código de turma), senão local.
3. Fazer as perguntas em blocos de no máximo 3, com opções clicáveis quando a ferramenta de perguntas estiver disponível (senão, em texto).
4. Oferecer o mini diagnóstico (opcional).
5. Mostrar um resumo do perfil e pedir confirmação antes de gravar.
6. Gravar pela camada de dados: perfil, progresso (XP 0, nível 1), caderno de erros e fila de revisão. No modo local, criar também o bloco nos arquivos de instrução.
7. Dar +100 XP de boas-vindas e sugerir o primeiro passo (por exemplo, `/planejamento semanal`).

**Perguntas obrigatórias**

| # | Pergunta | Formato da resposta | Campo no perfil |
| --- | --- | --- | --- |
| 1 | Ano escolar | 1º, 2º ou 3º ano | `ano` |
| 2 | Como quer ser chamado | Texto livre | `nome` |
| 3 | Apelido para o ranking | Texto livre, sem nome completo | `apelido` |
| 4 | Nível das perguntas | Básico / Intermediário / Avançado / Estilo ENEM | `nivel` |
| 5 | Disciplinas com dificuldade | Seleção múltipla | `foco.dificuldade` |
| 6 | Disciplinas para aprofundar | Seleção múltipla | `foco.aprofundar` |
| 7 | Tempo diário de estudo | Minutos | `tempo.diario_min` |
| 8 | Dias da semana disponíveis | Seleção múltipla | `tempo.dias` |

**Perguntas complementares (recomendadas, todas puláveis)**

| # | Pergunta | Por que importa | Campo no perfil |
| --- | --- | --- | --- |
| 9 | Curso e universidade desejados | Define uma meta de nota (nota de corte do SISU, pesquisada na hora) | `objetivo` |
| 10 | Língua estrangeira do ENEM: inglês ou espanhol | O aluno faz só uma no ENEM; o plano foca nela | `enem.lingua` |
| 11 | Datas das provas da escola (bimestre/trimestre) | Equilibra escola e ENEM no planejamento | `escola.provas` |
| 12 | Material da escola (livro, apostila, sistema de ensino) | Alinha a ordem dos conteúdos | `escola.material` |
| 13 | Escola pública ou privada | Ajusta ritmo e referências | `escola.tipo` |
| 14 | Jeito preferido de aprender | Texto, resumos, mapas mentais, analogias, mais exercícios | `estilo` |
| 15 | Já fez ENEM ou simulado? Nota? | Ponto de partida para medir evolução | `historico.notas` |

**Mini diagnóstico (opcional)**

- 10 a 15 questões rápidas, distribuídas entre as disciplinas de foco, no nível do ano escolar.
- Corrigir e registrar o nível real por disciplina em `nivel_por_disciplina`.
- Se o nível real divergir muito do autodeclarado, sugerir o ajuste, sem impor.

**Nível adaptativo**

- O `nivel` do perfil é o ponto de partida. Cada disciplina tem seu próprio nível em `nivel_por_disciplina`.
- Acima de 80% de acerto em 3 sessões seguidas: sugerir subir um nível. Abaixo de 40% em 2 sessões: sugerir descer.
- Sempre perguntar antes de mudar o nível.

## Motor comum das skills de disciplina

Toda skill de disciplina segue o mesmo fluxo, descrito uma vez em `shared/motor-sessao.md`. O `SKILL.md` de cada disciplina só manda ler esse arquivo e acrescenta as particularidades da matéria.

**Sintaxe**

```
/<disciplina> <assunto 1>, <assunto 2>, ... <duração>
/matematica Adição, Subtração, Números Naturais, Mínimo Múltiplo Comum 1 hora
```

**1. Ler os argumentos**

- Assuntos: separados por vírgula.
- Duração: o trecho final que indica tempo. Aceitar "1 hora", "1h", "90 min", "1h30", "1 hora e meia", "meia hora".
- Faltou o assunto: perguntar quais assuntos, sugerindo os próximos da fila de revisão ou do plano em andamento.
- Faltou a duração: perguntar, oferecendo o tempo diário do perfil como padrão.
- Duração abaixo de 15 min ou acima de 3 h: avisar e propor dividir em sessões.

**2. Calibrar pelo perfil**

- Ler `estudos/perfil.md`, o nível da disciplina e as entradas do caderno de erros sobre os assuntos pedidos.
- Assunto fora do ano escolar (por exemplo, números naturais no ensino médio): tratar como revisão de base, mais curta, e dizer isso ao aluno.
- Assunto de ano posterior: avisar que é conteúdo adiantado e ajustar a explicação.
- Muitos assuntos para o tempo disponível: propor priorização e deixar o restante para outra sessão.

**3. Pesquisar o conteúdo**

- Usar a busca na web para encontrar explicações simples, exemplos e questões reais sobre cada assunto.
- Priorizar as fontes de `shared/fontes-confiaveis.md`: BNCC, matriz de referência do ENEM e provas anteriores (INEP), Khan Academy em português, portais de universidades públicas e materiais oficiais.
- Reescrever o conteúdo com palavras próprias, nunca copiar textos longos. Listar as fontes no fim da aula.
- Sem acesso à web: gerar o conteúdo a partir do conhecimento do modelo e avisar o aluno.

**4. Montar a sessão no tempo pedido**

| Etapa | Proporção | Em 1 hora |
| --- | --- | --- |
| Aquecimento: 2 ou 3 perguntas sobre o que o aluno já sabe | \~8% | 5 min |
| Explicação simples, com analogias do dia a dia | \~33% | 20 min |
| Exemplos resolvidos passo a passo | \~17% | 10 min |
| Exercícios de fixação, corrigidos um por vez | \~34% | 20 min |
| Resumo + cartões para revisão | \~8% | 5 min |

- Número de exercícios: cerca de 3 minutos por questão no estilo ENEM e 2 minutos por questão curta.
- Mais de um assunto: distribuir o tempo pelo peso de cada um e indicar o tempo de cada bloco.
- Mostrar o roteiro com os tempos antes de começar.

**5. Correção interativa**

- Apresentar um exercício por vez e esperar a resposta.
- Errou: dar uma dica e uma segunda tentativa. Errou de novo: mostrar a resolução comentada e registrar no caderno de erros.
- Graduação: começar fácil e subir a dificuldade; terminar com pelo menos uma questão no estilo ENEM a partir do 2º ano ou se o nível for "Estilo ENEM".
- Comandos durante a sessão: "explica de outro jeito", "mais um exemplo", "pular", "pausar".

**6. Encerrar e registrar**

- Salvar a aula pela camada de dados como `aulas/AAAA-MM-DD-<disciplina>-<assunto>.md` (explicação, exemplos, exercícios, gabarito, fontes).
- Criar 3 a 5 flashcards do assunto e incluir na fila de revisão com datas em +1, +7 e +30 dias.
- Registrar a atividade (sessão + exercícios) e mostrar o XP ganho, o streak e medalhas novas, calculados conforme `shared/pontuacao.md`.
- Sugerir o próximo passo em uma frase.

## Especificidades por disciplina

Cada `SKILL.md` de disciplina tem: descrição com frases de disparo ("estudar matemática", "aula de funções", "exercícios de trigonometria"), instrução para seguir `shared/motor-sessao.md` e as particularidades abaixo. A área do ENEM indica a que prova o conteúdo se liga.

| Skill | Área do ENEM | Particularidades |
| --- | --- | --- |
| `/matematica` | Matemática e suas Tecnologias | Resolução passo a passo, um passo por linha; fórmulas em destaque; conferir contas com código quando possível; problemas contextualizados (porcentagem, escala, estatística, geometria do cotidiano) |
| `/portugues` | Linguagens | Gramática sempre aplicada a textos; interpretação de texto e gêneros textuais; inclui Literatura (escolas literárias, autores e obras, com trechos curtos de domínio público) |
| `/fisica` | Ciências da Natureza | Grandezas e unidades sempre explícitas; desenho em texto ou diagrama quando ajudar; problemas do cotidiano; checar ordem de grandeza do resultado |
| `/quimica` | Ciências da Natureza | Tabela periódica e nomenclatura; balanceamento passo a passo; estequiometria com regra de três; química ambiental e do cotidiano |
| `/biologia` | Ciências da Natureza | Esquemas de processos (ciclos, divisão celular); vocabulário com etimologia; ecologia, genética e saúde pública com contexto brasileiro |
| `/historia` | Ciências Humanas | Linha do tempo em toda aula; causa e consequência; História do Brasil em destaque; leitura de documentos e charges (descritos em texto) |
| `/geografia` | Ciências Humanas | Mapas descritos ou desenhados; leitura de gráficos; atualidades buscadas na web com data; questões socioambientais |
| `/filosofia` | Ciências Humanas | Pensadores e conceitos ligados a situações atuais; questões de interpretação de trechos; repertório para redação |
| `/sociologia` | Ciências Humanas | Conceitos clássicos aplicados ao Brasil; dados sociais buscados com fonte e data; repertório para redação |
| `/ingles` | Linguagens (língua estrangeira) | Foco em interpretação de texto, como no ENEM; vocabulário em contexto e falsos cognatos; gramática só quando necessária para entender o texto |
| `/espanhol` | Linguagens (língua estrangeira) | Mesmo formato de `/ingles`; atenção especial aos falsos amigos do português |

**Skill /redacao**

A redação do ENEM é dissertativo-argumentativa e vale até 1000 pontos, em 5 competências de até 200 pontos cada. A skill tem três modos:

- `/redacao tema`: propõe um tema no formato do ENEM, com textos motivadores curtos escritos pela própria skill, e orienta o planejamento do texto (tese, dois argumentos, proposta de intervenção).
- `/redacao corrigir`: o aluno cola o texto; a skill dá nota estimada por competência, aponta trechos específicos e sugere reescritas. Nunca reescreve a redação inteira pelo aluno.
- `/redacao repertorio <tema>`: lista repertórios socioculturais legítimos (dados, leis, pensadores, obras) com a fonte de cada um.

Os critérios das competências ficam em `skills/redacao/references/competencias.md`, montado a partir da cartilha oficial do participante do INEP (pesquisar a versão mais recente durante a implementação). O histórico de notas por competência vai para `progresso.json`.

## Skill /planejamento

O `/planejamento` gera planos em Markdown dentro de `estudos/planos/`, sempre respeitando os dias e o tempo diário do perfil. Sem argumento, pergunta qual tipo de plano o aluno quer.

**Modos**

| Modo | Sintaxe | Entradas obrigatórias |
| --- | --- | --- |
| Intensivo para prova | `/planejamento intensivo <disciplina> <dias> <conteúdo>` | Disciplina, dias até a prova, conteúdos da prova |
| Semanal | `/planejamento semanal` | Nenhuma além do perfil |
| Mensal | `/planejamento mensal` | Nenhuma além do perfil |
| Anual | `/planejamento anual` | Datas das provas da escola (pergunta se faltar) |
| ENEM | `/planejamento enem` | Data da prova (a skill busca a data oficial no site do INEP e confirma com o aluno) |

**Intensivo para prova**

1. Dividir o conteúdo em blocos e estimar o peso de cada um (dificuldade do aluno + quanto costuma cair).
2. Distribuir os blocos pelos dias, intercalando assunto novo e revisão.
3. Penúltimo dia: simulado com questões de todos os blocos. Último dia: revisão leve dos erros do simulado e do caderno de erros, sem conteúdo novo.
4. Cada dia do plano vira um comando pronto para copiar, por exemplo `/quimica Estequiometria, Balanceamento 1 hora`.
5. Se os dias forem poucos para o conteúdo, dizer isso com clareza e priorizar o que mais cai.

**Semanal, mensal e anual**

- Intercalar disciplinas (nunca mais de 2 sessões seguidas da mesma) e dar mais tempo às de dificuldade.
- Reservar \~20% do tempo para revisões da fila de revisão espaçada.
- Anual: organizar por bimestre ou trimestre, com picos de revisão antes de cada semana de provas.
- 3º ano: o plano anual é o plano ENEM, conciliado com as provas da escola.

**Plano ENEM**

- Cobrir as 4 áreas (Linguagens, Humanas, Natureza, Matemática) e a redação, com peso maior nas áreas de dificuldade e nas que mais pesam no curso desejado.
- Estudar só a língua estrangeira escolhida no perfil.
- Uma redação por semana (tema + correção pelo `/redacao`).
- Simulado cronometrado a cada 2 ou 4 semanas, no ritmo de cerca de 3 minutos por questão.
- Fases: base (conteúdo), aprofundamento (questões), reta final (simulados e revisão). A duração de cada fase depende da data da prova.
- Ativar os cartões diários (`/cartoes`).

**Recursos transversais**

- **Revisão espaçada**: todo assunto estudado volta em +1, +7 e +30 dias (fila de revisão). Assuntos com erro voltam mais cedo.
- **Caderno de erros**: os assuntos com mais erros ganham mais espaço no próximo plano.
- **Replanejamento**: se o aluno perdeu dias, redistribuir o que ficou para trás sem acumular tudo num dia só.
- **Exportar agenda**: o Claude escreve um arquivo `.ics` a partir de `shared/templates/agenda.ics`, para importar no Google Agenda ou no celular.
- **Pausas**: sessões acima de 50 min incluem pausas (pomodoro 25/5 ou 50/10).

**Skill /checkin (semanal)**

Pergunta o que foi feito, o que faltou e como o aluno está se sentindo (cansado, tranquilo, ansioso). Compara com o plano, mostra a evolução por disciplina e propõe o plano da semana seguinte. Vale +30 XP.

## Skill /cartoes (cartões diários)

O `/cartoes` entrega um bloco de cerca de 10 minutos por dia para o aluno manter o ritmo, mesmo em dias sem sessão completa.

**Conteúdo do cartão do dia**

- 5 flashcards (frente e verso), tirados primeiro da fila de revisão vencida em `revisoes.json`, depois do caderno de erros, depois de assuntos novos do plano.
- 1 questão no estilo ENEM, de preferência de uma prova anterior real (com ano e fonte), corrigida na hora.
- Redação: na segunda-feira, o tema da semana; nos outros dias, um repertório ou uma dica de competência ligada a esse tema.
- Uma frase de incentivo personalizada pelo nome e pelo streak atual.

**Funcionamento**

- Mostrar um flashcard por vez: frente, o aluno responde ou pensa, depois o verso. O aluno marca "acertei", "quase" ou "errei".
- "Errei" traz o cartão de volta no dia seguinte; "quase" em 3 dias; "acertei" segue para o próximo intervalo (+7, +30).
- Salvar o cartão do dia pela camada de dados como `cartoes/AAAA-MM-DD.md`.
- Registrar a atividade (+20 XP) e atualizar o streak.
- Rodar de novo no mesmo dia mostra o cartão já feito, sem gerar XP extra.
- É a skill pensada para o celular: no modo nuvem funciona completa; sem pasta e sem servidor, funciona em modo avulso, sem salvar progresso.

**Extras**

- `/cartoes anki`: o Claude escreve um CSV a partir de `shared/templates/anki.csv` para importar no Anki e revisar no celular.
- **Entrega automática (opcional)**: no app do Claude, uma tarefa agendada diária pode rodar `/cartoes` no horário escolhido. O README deve explicar como criar. Sem isso, o aluno roda o comando por conta própria e o streak serve de incentivo.

## Gamificação e ranking

A pontuação premia esforço e constância mais do que acerto bruto, para o aluno com mais dificuldade não desanimar. As regras ficam em `shared/pontuacao.md`. No modo local, o Claude aplica as regras recalculando a partir do histórico; no modo nuvem, o servidor faz o cálculo.

**Tabela de XP**

| Ação | XP |
| --- | --- |
| Setup concluído | +100 (uma vez) |
| Sessão de disciplina concluída | +50 |
| Exercício certo na 1ª tentativa | +10 |
| Exercício certo na 2ª tentativa | +5 |
| Exercício errado, mas resolução revisada | +2 |
| Cartões do dia | +20 |
| Redação entregue para correção | +80 |
| Simulado concluído | +100, +50 se superar o anterior |
| Check-in semanal | +30 |
| Item do caderno de erros resolvido depois | +15 |

**Streak**: dias seguidos com pelo menos uma atividade. Multiplicador de XP de 1,1 aos 7 dias, 1,2 aos 14 e 1,3 aos 30. Um "dia de descanso" por semana não quebra o streak.

**Níveis**: Calouro (0), Estudante (500), Dedicado (1.500), Veterano (4.000), Mestre (8.000), Lenda do ENEM (15.000).

**Medalhas (exemplos)**: Primeira sessão; 7 dias seguidos; 30 dias seguidos; Caderno de erros zerado; Primeira redação 800+; 100 exercícios; Todas as disciplinas estudadas na semana; Simulado completo.

**Skill /placar**: mostra XP, nível, barra até o próximo nível, streak, medalhas e evolução de acertos por disciplina. Na fase 2, mostra também o ranking.

**Ranking entre alunos**

Fase 1 (MVP): só XP local, sem ranking.

Fase 2: o ranking fica no servidor MCP (ver Armazenamento e uso no celular). Cada aluno pertence a uma turma, identificada por um código. O `/placar` consulta o ranking da turma pela ferramenta `levelup_placar`, e uma página web só de leitura mostra o mesmo placar para quem não estiver no Claude.

Dados exibidos no placar (nada além disso): apelido, XP da semana, XP total, nível, streak, medalhas e data da última atividade.

Regras do ranking:

- **Liga semanal**: o ranking principal usa o XP da semana e zera toda segunda-feira. O XP total aparece em segundo plano.
- **Ranking de evolução**: um segundo ranking pela melhora percentual de acertos em relação às 4 semanas anteriores.
- **Limite diário**: no máximo 400 XP por dia contam para o ranking, para não premiar maratonas.
- **Trapaça**: como cada aluno corrige com o próprio Claude, o ranking é amigável e não deve valer prêmios. O README deve dizer isso.

Alternativa, se o grupo preferir não manter um servidor: uma planilha compartilhada no Google Drive, atualizada pelo conector do Drive. Ela não funciona como armazenamento completo e o cálculo fica de novo com o modelo.

## Regras pedagógicas, privacidade e bem-estar

Estas regras valem para todas as skills e devem estar em `shared/motor-sessao.md` e no bloco do `CLAUDE.md`.

**Pedagogia**

- Ensinar, não fazer a lição pelo aluno. Exercício da escola colado no chat: guiar com perguntas e dicas, mostrar um exemplo parecido resolvido, nunca entregar a resposta pronta do exercício dele.
- Linguagem simples, frases curtas, tom encorajador. Elogiar o processo ("boa estratégia"), não só o acerto.
- Erro é informação: explicar a causa provável do erro (conta, conceito, interpretação) antes da resolução.
- Diferenciar prova da escola (conteúdo do bimestre, questões diretas) de ENEM (interpretação, contexto, interdisciplinaridade) e ajustar o estilo das questões ao objetivo.
- Nunca inventar questão "do ENEM": questão atribuída a uma prova real precisa de ano e fonte; as demais são rotuladas "no estilo ENEM".

**Privacidade (LGPD)**

Os usuários são em geral menores de idade.

- No ranking, só apelido. Nunca nome completo, escola, cidade, e-mail ou foto.
- Modo local: os dados ficam só no computador do aluno.
- Modo nuvem: o servidor guarda só o necessário (perfil de estudo, progresso, materiais), identificado por código de acesso, sem dados pessoais. O aluno pode apagar tudo com `/configurar-level-up apagar`.
- O README deve recomendar autorização dos responsáveis quando o plugin for usado em grupo ou turma, e explicar quais dados o servidor guarda.

**Bem-estar**

- Não montar planos acima de 4 horas de estudo extra por dia, nem sem nenhum dia livre na semana.
- Incluir pausas nas sessões longas.
- No `/checkin`, se o aluno relatar cansaço ou ansiedade, reduzir a carga da semana seguinte e dizer que descanso faz parte do plano.
- Sinais de sofrimento intenso: acolher, sugerir conversar com um adulto de confiança e indicar o CVV (188), sem continuar a cobrar metas naquele momento.

## Ordem de implementação e critérios de aceite

Implementar em quatro etapas, testando cada uma antes da seguinte.

1. **Base**
   - `plugin.json` (nome `level-up`, versão `0.1.0`), README, `shared/` completo (incluindo `armazenamento.md` no modo local), templates.
   - `/configurar-level-up`.
2. **Disciplinas**
   - `/matematica` primeiro, como referência. Testar o fluxo inteiro antes de replicar.
   - Depois as demais disciplinas e `/redacao` (com `references/competencias.md`).
3. **Planejamento e rotina**
   - `/planejamento` (5 modos), `/cartoes`, `/checkin`, exportações Anki e `.ics` por template.
   - `/placar` local.
4. **Nuvem (fase 2)**
   - `servidor-mcp/` com as ferramentas `levelup_*`, cálculo de XP e streak, turmas e página de placar.
   - Modo nuvem em `armazenamento.md`, `.mcp.json`, `/configurar-level-up nuvem` e `/configurar-level-up apagar`.
   - Teste no app do Claude pelo celular.

**Critérios de aceite**

- [ ] O plugin passa em `claude plugin validate`, e todo `SKILL.md` tem `name` e `description` com frases de disparo em português.
- [ ] Nada no plugin exige Python ou outro programa instalado; tudo funciona num computador Windows sem Python.
- [ ] `/configurar-level-up` numa pasta vazia cria `perfil.md`, `progresso.json`, `caderno-de-erros.md`, `revisoes.json` e os blocos em `CLAUDE.md`, `AGENTS.md` e `.github/copilot-instructions.md`.
- [ ] Rodar `/configurar-level-up` de novo não apaga o progresso nem o conteúdo existente nos arquivos de instrução.
- [ ] `/matematica Adição, Subtração, Números Naturais, Mínimo Múltiplo Comum 1 hora` mostra um roteiro de cerca de 60 minutos, trata os assuntos como revisão de base, corrige exercícios um por vez, salva a aula e soma XP.
- [ ] `/matematica` sem argumentos pergunta assuntos e duração.
- [ ] Qualquer skill de disciplina sem perfil orienta a rodar `/configurar-level-up`.
- [ ] `/planejamento intensivo quimica 5 estequiometria, balanceamento` gera 5 dias com simulado no penúltimo e revisão leve no último.
- [ ] `/cartoes` usa a fila de revisão vencida e não dá XP duas vezes no mesmo dia.
- [ ] XP, streak (com o dia de descanso), multiplicador e limite diário do ranking batem com `pontuacao.md` em 3 cenários de exemplo escritos no próprio arquivo.
- [ ] Fase 2: perfil e progresso criados no computador aparecem no celular pelo mesmo código de acesso.
- [ ] Fase 2: o placar não expõe nenhum dado além dos listados na seção de ranking, e `/configurar-level-up apagar` remove tudo do aluno.
- [ ] O README explica instalação, os comandos, a tarefa agendada dos cartões, como conectar o servidor no celular e a nota sobre privacidade.
