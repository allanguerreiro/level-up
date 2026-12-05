# Pontuação: XP, nível, título, planos, bosses e medalhas

Regras de gamificação do Level Up 0.2. O vocabulário (Nível, Dificuldade, Proficiência, Plano, Etapa, Boss etc.) segue o `CONTEXT.md` da raiz do repositório.

Princípios:

- **XP com propósito.** Só aprendizado demonstrado dá XP: questão acertada, erro resolvido, redação avaliada, entrega avaliada e boss vencido. Presença, setup, check-in, flashcards e montar plano não dão XP.
- **Determinístico.** A mesma atividade sempre rende o mesmo XP. O agente aplica estas regras recalculando tudo a partir do `historico` de `progresso.json`. Nunca some de cabeça em cima de um total anterior.
- **Sem scripts.** O agente faz as contas lendo esta página. Os cenários da §10 são a referência: se um cálculo seu der diferente, revise o algoritmo.

## 1. XP por questão

O que vale é a **dificuldade da questão**, não a proficiência do aluno. Toda questão é rotulada com a sua dificuldade quando é apresentada.

| Dificuldade | 1ª tentativa | 2ª tentativa (após dica) | Errou nas duas |
| --- | --- | --- | --- |
| Básico (`basico`) | **4** | 2 | 0 |
| Intermediário (`intermediario`) | **6** | 3 | 0 |
| Avançado (`avancado`) | **8** | 4 | 0 |
| ENEM (`enem`) | **10** | 5 | 0 |

- **Errou nas duas:** 0 XP e a questão vai para o caderno de erros. Não entra linha no `historico` (só entra em `acertos`).
- **Erro resolvido:** quando o aluno acerta depois um item do caderno (`/cartoes` ou revisão), ganha o XP de **1ª tentativa da dificuldade original** da questão. Uma vez por item.
- **Questão revisada:** refazer numa revisão espaçada uma questão já acertada antes não dá XP.

### Questões discursivas

Só em prova escolar. A dificuldade é rotulada como nas objetivas. O agente corrige e dá uma nota de 0 a 100%. Não há dica nem 2ª tentativa.

| Nota | XP | Caderno de erros |
| --- | --- | --- |
| 70% ou mais | XP de 1ª tentativa da dificuldade | não |
| 40% a 69% | XP de 2ª tentativa da dificuldade | não |
| abaixo de 40% | 0 | sim |

Dentro de um boss a regra é outra (§6.4).

## 2. Outras fontes de XP

| Atividade | `tipo` | XP |
| --- | --- | --- |
| Redação corrigida | `redacao` | nota total estimada (0 a 1000) ÷ 10, arredondado para baixo |
| Simulado | `simulado` | 10 por acerto (cada acerto vale como questão ENEM). Sem bônus |
| Questão ENEM dos cartões do dia | `questao` | pela tabela da §1 |
| Entrega de apresentação de trabalho | `entrega` | 5 por ponto da rubrica (§6.5) |
| Boss vencido | `boss` | §6.4 |

**Não dão XP:** setup, sessão (presença), check-in, flashcards dos cartões, montar plano, questão revisada, boss refeito depois de vencido, boss de plano expirado. **Não existe multiplicador de streak.**

## 3. Datas, dias ativos e streak

- Usar a data local do aluno (fuso `America/Sao_Paulo`, salvo se o perfil disser outro), no formato `AAAA-MM-DD`. Se a data de hoje não estiver clara no contexto, perguntar ao aluno.
- Semana = segunda a domingo.
- **Dia ativo:** dia que está em `dias_ativos` do `progresso.json`. Qualquer atividade de estudo registrada pelo Level Up acrescenta a data de hoje à lista, se ainda não estiver lá: sessão, questões, cartões do dia, redação, simulado, check-in, boss ou entrega. Assim o streak continua contando atividades que não dão XP.

Streak, sempre a partir de `dias_ativos`:

1. Comece por hoje. Se hoje ainda não é dia ativo, comece por ontem (o streak não quebra só porque o dia ainda não acabou).
2. Volte um dia por vez:
   - Dia ativo: soma 1.
   - Dia sem atividade: é **dia de descanso** se a semana (seg a dom) desse dia ainda não usou o descanso. O descanso não soma nem quebra. Se a semana já usou o descanso, o streak para aí.
3. O streak é o total contado.

O streak é mostrado no placar e dá medalhas, mas **não multiplica XP**.

## 4. Nível

Começa no nível 1 com 0 XP. Não há nível máximo.

Custo para subir do nível *n* para *n + 1*:

- **100 × n**, se *n* < 10;
- **1000 × (n − 9)**, se *n* ≥ 10.

Algoritmo:

1. Comece no nível 1 com o XP total como "restante".
2. Enquanto o restante for maior ou igual ao custo do nível atual: subtraia o custo e suba um nível.
3. O que sobra é o XP no nível (`xp_no_nivel`); o custo do nível atual é `custo_proximo`.

Barra: `floor(xp_no_nivel × 100 ÷ custo_proximo)` %, desenhada com 10 blocos (um bloco cheio a cada 10%), por exemplo `▓▓▓▓▓▓░░░░ 60%`.

| Nível | XP acumulado | Custo para o próximo |
| --- | --- | --- |
| 1 | 0 | 100 |
| 2 | 100 | 200 |
| 3 | 300 | 300 |
| 4 | 600 | 400 |
| 5 | 1.000 | 500 |
| 6 | 1.500 | 600 |
| 7 | 2.100 | 700 |
| 8 | 2.800 | 800 |
| 9 | 3.600 | 900 |
| 10 | 4.500 | 1.000 |
| 11 | 5.500 | 2.000 |
| 12 | 7.500 | 3.000 |
| 13 | 10.500 | 4.000 |
| 14 | 14.500 | 5.000 |
| 15 | 19.500 | 6.000 |
| 16 | 25.500 | 7.000 |
| 17 | 32.500 | 8.000 |
| 18 | 40.500 | 9.000 |
| 19 | 49.500 | 10.000 |
| 20 | 59.500 | 11.000 |

A inclinação depois do nível 10 é intencional: o último título (nível 15) é alcançável num semestre de preparação; o resto é para quem continua.

## 5. Classe e título

A classe é cosmética: dá nome aos títulos e aos bosses. Pode ser trocada a qualquer momento, sem perder nível nem XP. Os arquétipos são originais e não usam nome, personagem ou termo de franquia registrada.

| Faixa de nível | 1–2 | 3–4 | 5–6 | 7–9 | 10–14 | 15+ |
| --- | --- | --- | --- | --- | --- | --- |
| **Guardião da Força** (`guardiao`): ficção espacial, cavaleiros de energia | Iniciado | Aprendiz | Cavaleiro | Guardião | Mestre | Grão-Mestre |
| **Mago** (`mago`): fantasia | Aprendiz | Iniciado | Feiticeiro | Mago | Mago Superior | Arquimago |
| **Shinobi** (`shinobi`): anime ninja | Aluno da Academia | Ninja Iniciante | Ninja de Elite | Capitão Shinobi | Líder da Vila | Lenda Shinobi |
| **Pirata** (`pirata`): aventura marítima | Grumete | Marujo | Imediato | Capitão | Almirante dos Mares | Rei dos Mares |
| **Herói** (`heroi`): anime de super-heróis | Aspirante | Herói Classe C | Herói Classe B | Herói Classe A | Herói Classe S | Símbolo da Paz |
| **Explorador Estelar** (`explorador`): ficção científica | Cadete | Piloto | Navegador | Comandante | Almirante | Lenda da Galáxia |
| **Cavaleiro** (`cavaleiro`): medieval | Escudeiro | Cavaleiro | Paladino | Campeão | Lorde | Lenda do Reino |
| **Personalizada** (`personalizada`) | os seis títulos do aluno, na ordem | | | | | |

- **Personalizada:** título em branco usa o equivalente do Mago.
- **Sem classe** (aluno da 0.1 que escolheu "escolher depois"): mostrar o nível sem título.
- **Exibição:** `Nível 7 · Capitão (Pirata)`, a barra até o nível 8 e `Próximo título: Almirante dos Mares no nível 10`. No nível 15 ou mais: `Título máximo da classe`.
- **Subida de título:** quando um registro faz o aluno mudar de faixa, a skill que registrou anuncia o novo título numa frase curta no tema da classe.
- **Tema leve:** o tema aparece só na abertura do placar, na subida de título e no nome dos bosses. Nunca dentro da explicação do conteúdo.

## 6. Planos: metas, XP do plano e bosses

O formato do plano está em `formato-arquivos.md`. O XP do plano **nunca** fica gravado no plano: é recalculado do `progresso.json`.

### 6.1 Meta de XP

- **Meta da etapa** = `questões_previstas × XP de 1ª tentativa da proficiência do aluno no conteúdo × 0,7`, arredondada para baixo. Faça a conta como `× 7 ÷ 10` para não errar o arredondamento (30 × 6 × 7 ÷ 10 = 126).
  - O fator 0,7 é fixo para todos os objetivos.
  - A meta é calculada **na criação do plano** e fica congelada, mesmo que a proficiência mude depois.
- **Meta do plano** = soma das metas das etapas.

### 6.2 XP do plano e da etapa

- **XP da etapa:** soma do `xp` dos registros `questao` e `erro_resolvido` cujo `conteudo` está nos `conteudos` da etapa e cuja `data` está entre `criado_em` e `data_alvo` do plano (inclusive), mais os registros `entrega` daquela etapa.
- **XP do plano:** soma do XP das etapas mais o `xp` dos registros `boss` com `plano` igual ao `id` do plano. Um registro conta uma vez por plano, mesmo que o conteúdo apareça em duas etapas.
- **Vários planos ativos:** o mesmo XP conta para todos os planos ativos que incluem o conteúdo. A meta é uma visão do XP, não um saldo que se gasta.
- **Percentual:** `floor(XP do plano × 100 ÷ meta do plano)`, mostrado até 100%.

### 6.3 Estados

| Estado do boss | Quando |
| --- | --- |
| `bloqueado` | Mini-boss: XP da etapa abaixo da meta. Boss final: algum mini-boss (ou entrega) ainda não vencido |
| `liberado` | Condição de liberação atingida e boss ainda não vencido |
| `vencido` | Primeira vitória registrada |

| Estado do plano | Quando |
| --- | --- |
| `ativo` | Até a data alvo, enquanto o aluno não está preparado |
| `preparado` | XP do plano ≥ 100% da meta **e** boss final vencido |
| `expirado` | A data alvo passou sem o aluno ficar preparado |

`arquivado: true` é uma ação do aluno, não um estado: o plano some do placar e do check-in, e o XP já ganho continua no histórico.

### 6.4 Bosses

| | Mini-boss de etapa | Boss final |
| --- | --- | --- |
| Liberação | XP da etapa ≥ meta da etapa | Todos os mini-bosses vencidos |
| Questões | 5, com **dificuldade um grau acima** da proficiência do aluno no conteúdo **no dia do boss** (básico → intermediário → avançado → ENEM; teto: ENEM) | 10, misturando todas as etapas, no estilo do objetivo do plano |
| Ajuda | Sem dica e sem 2ª tentativa | Sem dica e sem 2ª tentativa |
| Vitória | ≥ 70% de acerto (4 de 5) | ≥ 70% de acerto (7 de 10) |
| XP na vitória | **2 × XP de 1ª tentativa** de cada questão acertada | **2 × XP de 1ª tentativa** de cada questão acertada |
| XP na derrota | 0 (não tira XP) | 0 (não tira XP) |

- **Uma vez por boss.** XP só na primeira vitória. Depois, o boss pode ser refeito como treino, sem XP.
- **Derrota:** mostrar os conteúdos errados, criar itens de revisão, registrar os erros no caderno e liberar nova tentativa **a partir do dia seguinte** (conferir `tentativas` no plano).
- **Sem contagem dupla:** questões de boss não contam pela §1. O XP delas é só o de boss.
- **Discursiva dentro de boss:** acerto com nota de 70% ou mais; abaixo disso é erro.
- **Plano expirado:** o boss vira treino, sem XP e sem mudar o estado do plano.
- **Nome:** cada boss recebe um nome e uma frase no tema da classe (por exemplo, "O Kraken da Estequiometria" para Pirata), salvo no plano para se repetir. Se o aluno trocar de classe, bosses ainda não vencidos ganham nome novo no tema novo na próxima tentativa; os vencidos mantêm o nome.
- **Registro:** toda tentativa entra em `tentativas` no plano. Só a primeira vitória gera linha `boss` no `historico`, com `xp`. Derrotas e treinos não geram linha de XP, mas contam como dia ativo.

### 6.5 Apresentação de trabalho

As etapas são **entregas**, sem mini-boss: Roteiro, Material de apoio e Ensaio cronometrado. A **Banca** é o boss final.

| Entrega | Critérios (0 = ausente, 1 = parcial, 2 = atende) |
| --- | --- |
| Roteiro | estrutura, argumentação, fontes, adequação ao tempo |
| Material de apoio | clareza, síntese, apoio visual, correção |
| Ensaio cronometrado | tempo, clareza, cobertura, segurança |

- **XP da entrega:** 5 por ponto (até 40 XP).
- **Meta de cada entrega:** 6 de 8 pontos, ou seja, 30 XP. **Meta do plano:** 90 XP.
- **Reavaliação:** o aluno pode refazer uma entrega. Vale a **melhor** avaliação: o novo registro `entrega` leva só a diferença de XP em relação à melhor anterior (0 se não melhorou).
- **Banca liberada** quando as três entregas atingiram a meta.
- **Banca:** de 5 a 8 perguntas, cada uma avaliada de 0 a 2. Vitória com 70% ou mais dos pontos possíveis. XP na vitória = pontos × 10. Derrota segue a §6.4.

## 7. Migração da 0.1 (`progresso.json` versão 1)

Quando qualquer skill encontra `progresso.json` com `versao: 1`, antes de qualquer outra operação:

1. Grave uma cópia idêntica em `estudos/progresso.v1.json` (se ainda não existir).
2. Monte `dias_ativos` com todas as datas distintas do `historico` antigo, em ordem.
3. Monte o `historico` novo:
   - `exercicio_1a` → `questao`, `tentativa: 1`; `exercicio_2a` → `questao`, `tentativa: 2`. A `dificuldade` é a proficiência do aluno na disciplina (`nivel_por_disciplina`, senão `nivel`, no perfil antigo). O `conteudo` sai de `disciplina` e `assunto` pela regra de slug. `xp` = `quantidade` × tabela da §1.
   - `erro_resolvido` → mantém, com a dificuldade e o conteúdo definidos como acima e `xp` de 1ª tentativa.
   - `redacao` → `xp` = total da redação correspondente em `redacoes` (mesma data) ÷ 10, arredondado para baixo. Sem redação correspondente: descartar.
   - `simulado` → `quantidade` = `certas` do simulado correspondente em `simulados`; `xp` = 10 × `certas`.
   - `setup`, `sessao`, `cartoes`, `checkin`, `exercicio_revisado`, `simulado_bonus` → saem do histórico (as datas já estão em `dias_ativos`).
4. Mantenha `medalhas`, `acertos`, `redacoes`, `simulados` e `niveis_sugeridos`.
5. Grave `versao: 2`, recalcule o `resumo` e mostre ao aluno, numa frase: "O Level Up mudou o jeito de contar XP: agora ele vem só do que você aprendeu. Seu progresso foi recalculado e você está no nível N." A cópia antiga continua em `progresso.v1.json`.

## 8. Medalhas

Cada medalha é ganha uma vez e fica em `medalhas` com a data. Nenhuma dá XP. Conferir as condições depois de cada atividade registrada e anunciar as novas.

| `id` | Medalha | Condição |
| --- | --- | --- |
| `primeira-sessao` | Primeira sessão | 1ª linha `questao` no histórico |
| `streak-7` | 7 dias seguidos | Streak chega a 7 |
| `streak-30` | 30 dias seguidos | Streak chega a 30 |
| `caderno-zerado` | Caderno de erros zerado | Todos os itens do caderno resolvidos, com pelo menos 5 resolvidos no total |
| `redacao-800` | Primeira redação 800+ | Nota total estimada de 800 ou mais |
| `exercicios-100` | 100 questões | Soma das `quantidade` das linhas `questao` chega a 100 |
| `semana-completa` | Todas as disciplinas na semana | Na mesma semana (seg a dom), pelo menos uma linha `questao` de cada disciplina do perfil (com só a língua estrangeira escolhida) mais uma `redacao` |
| `simulado-completo` | Simulado completo | 1ª linha `simulado` |
| `primeiro-boss` | Primeiro boss vencido | 1ª linha `boss` (mini-boss ou boss final) |
| `primeiro-preparado` | Preparado! | 1º plano com estado `preparado` |
| `erros-resolvidos-10` | 10 erros resolvidos | 10 linhas `erro_resolvido` |
| `primeiro-titulo` | Novo título | Primeira subida de título (só com classe escolhida) |

## 9. Resumo

`resumo` no `progresso.json` é só cache para exibição: `xp_total`, `nivel` (número), `xp_no_nivel`, `custo_proximo`, `titulo` (ou `null`), `streak`, `atualizado_em`. Sempre recalcule a partir do histórico antes de mostrar.

## 10. Cenários de conta fechada

### Cenário A: sessão mista

Aluno intermediário em funções, 6 questões:

| Questão | Dificuldade | Resultado | XP |
| --- | --- | --- | --- |
| 1 | Básico | 1ª tentativa | 4 |
| 2 | Básico | 1ª tentativa | 4 |
| 3 | Intermediário | 2ª tentativa | 3 |
| 4 | Intermediário | 1ª tentativa | 6 |
| 5 | Avançado | errou (vai ao caderno) | 0 |
| 6 | ENEM | 1ª tentativa | 10 |

- **Total da sessão: 27 XP.**
- Dias depois, o aluno resolve o erro da questão 5 e ganha **+8**.

### Cenário B: bosses

Mini-boss com 5 questões avançadas (8 XP cada):

- 3 acertos (60%): **derrota**, 0 XP, nova tentativa amanhã.
- No dia seguinte, 4 acertos (80%): **vitória**, 4 × 8 × 2 = **64 XP**.
- Refazer depois da vitória: 0 XP.

### Cenário C: subida de nível e de título

Aluno da classe Pirata com 4.480 XP: nível 9, título Capitão, 880 de 900 no nível.

- Faz uma sessão de +30 XP e chega a 4.510.
- Fica no **nível 10** (custo até o 11: 1.000; restante 10) e o título passa a **Almirante dos Mares**. A skill anuncia a subida.
- Quando chegar a 5.500, sobe para o nível 11 e o custo até o 12 passa a 2.000.

### Cenário D: redação e simulado

- Redação com nota 760: **76 XP**.
- Simulado com 31 acertos em 45: **310 XP**.

### Cenário E: meta de plano

Prova com 3 etapas de 30 questões intermediárias:

- Meta de cada etapa: 30 × 6 × 0,7 = 126. Meta do plano: 3 × 126 = **378 XP**.
- O aluno ganhou 280 XP nos conteúdos do plano: **74%**.
- O boss final continua bloqueado até os 3 mini-bosses serem vencidos.
- O aluno também tem um plano ENEM ativo que inclui as mesmas etapas de química: os mesmos 280 XP contam para ele.

### Cenário F: discursivas

Prova escolar, 3 discursivas intermediárias:

- Nota 85%: **6 XP**.
- Nota 55%: **3 XP**.
- Nota 30%: **0 XP**, e a questão vai para o caderno de erros.
- Num boss, as mesmas notas dariam acerto, erro e erro.

### Cenário G: apresentação de trabalho

- Roteiro com 2 + 2 + 1 + 2 = 7 pontos: **35 XP** (meta de 6 atingida).
- Reavaliado depois com 8 pontos (40 XP): o novo registro leva **+5**.
- Banca com 6 perguntas (12 pontos possíveis) e 9 pontos (75%): **vitória**, 9 × 10 = **90 XP**.

### Cenário H: meta congelada

O plano foi criado com o aluno intermediário em mol (meta 126). Na semana seguinte ele passa a avançado:

- A meta continua **126**.
- O mini-boss, enfrentado nesse dia, vem com questões **ENEM** (um grau acima de avançado).

### Cenário I: streak sem XP

Atividades em 2026-03-02 (seg) a 2026-03-04 (qua): só cartões do dia (flashcards), sem questão.

- `dias_ativos` tem as 3 datas: **streak 3**.
- **XP total 0**, nível 1.
