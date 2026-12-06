# Formato dos arquivos de dados

Esquema dos arquivos que o Level Up grava na pasta de estudos do aluno. Tudo fica no computador do aluno. O vocabulário segue o `CONTEXT.md` da raiz do repositório.

Regras gerais:

- Datas sempre em `AAAA-MM-DD`.
- Nomes de disciplina sempre no identificador sem acento: `matematica`, `portugues`, `fisica`, `quimica`, `biologia`, `historia`, `geografia`, `ingles`, `espanhol`, `filosofia`, `sociologia`, `redacao`.
- JSON sempre válido, com indentação de 2 espaços e em UTF-8. Ao alterar um JSON, reescrever o arquivo inteiro e depois lê-lo de novo para conferir que continua válido.
- Nunca apagar o histórico. Correções viram novas linhas ou campos, não remoção.
- **Identificador de conteúdo** (`conteudo`): `disciplina/assunto-em-slug`, por exemplo `quimica/mol` ou `matematica/minimo-multiplo-comum`. O slug do assunto usa a mesma regra dos nomes de aula: minúsculas, sem acento, palavras separadas por hífen. É por ele que o XP do histórico é ligado às etapas dos planos, então use sempre o mesmo identificador para o mesmo assunto (consulte os planos ativos e o histórico antes de criar um novo).

## Estrutura da pasta

```
<pasta-de-estudos>/
├── CLAUDE.md                        # bloco curto apontando para estudos/perfil.md
├── AGENTS.md                        # mesmo bloco (Codex e Copilot)
├── .github/copilot-instructions.md  # mesmo bloco (Copilot)
└── estudos/
    ├── perfil.md
    ├── progresso.json
    ├── caderno-de-erros.md
    ├── revisoes.json
    ├── aulas/AAAA-MM-DD-disciplina-assunto.md
    ├── planos/
    ├── cartoes/AAAA-MM-DD.md
    └── relatorios/relatorio-AAAA-MM-DD.md
```

## `estudos/perfil.md`

Única fonte de verdade sobre o aluno. Cabeçalho YAML com os campos estruturados e, abaixo, um resumo legível. Modelo em `templates/perfil.md`.

| Campo | Tipo | Exemplo | Obrigatório |
| --- | --- | --- | --- |
| `versao` | número | `2` | sim |
| `armazenamento` | `local` | `local` | sim |
| `criado_em` / `atualizado_em` | data | `2026-03-02` | sim |
| `ano` | `1`, `2` ou `3` | `2` | sim |
| `nome` | texto | `Ana` | sim |
| `apelido` | texto (sem nome completo) | `AnaFoguete` | sim |
| `classe` | `{ id }` ou `{ id: personalizada, nome, titulos }` | `{ id: pirata }` | sim (pode ser `null` se o aluno da 0.1 escolheu "escolher depois") |
| `proficiencia` | `basico`, `intermediario`, `avancado`, `enem` | `intermediario` | sim |
| `proficiencia_por_disciplina` | mapa disciplina → proficiência | `{matematica: basico}` | sim (pode começar vazio) |
| `foco.dificuldade` | lista de disciplinas | `[matematica, fisica]` | sim |
| `foco.aprofundar` | lista de disciplinas | `[biologia]` | sim |
| `tempo.diario_min` | minutos | `60` | sim |
| `tempo.dias` | lista: `seg`, `ter`, `qua`, `qui`, `sex`, `sab`, `dom` | `[seg, ter, qua, qui, sex]` | sim |
| `objetivo.curso` / `objetivo.universidade` / `objetivo.nota_meta` | texto / texto / número | `Medicina` / `UFMG` / `780` | não |
| `enem.lingua` | `ingles` ou `espanhol` | `ingles` | não |
| `enem.data_prova` | lista de datas | `[2026-11-08, 2026-11-15]` | não |
| `escola.provas` | lista de `{periodo, inicio, fim}` | `[{periodo: 1º bimestre, inicio: 2026-04-20, fim: 2026-04-30}]` | não |
| `escola.material` | texto | `Apostila Sistema X` | não |
| `escola.tipo` | `publica` ou `privada` | `publica` | não |
| `estilo` | lista: `texto`, `resumos`, `mapas`, `analogias`, `exercicios` | `[analogias, exercicios]` | não |
| `historico.notas` | lista de `{prova, data, nota}` | `[{prova: Simulado escola, data: 2026-02-10, nota: 610}]` | não |
| `fuso` | fuso horário | `America/Sao_Paulo` | não (padrão) |

- `classe.id`: `guardiao`, `mago`, `shinobi`, `pirata`, `heroi`, `explorador`, `cavaleiro` ou `personalizada`. Na personalizada, `nome` é o nome da classe e `titulos` é a lista dos seis títulos, da faixa 1–2 à faixa 15+ (ver `pontuacao.md`, §5).
- **Perfil da 0.1 (`versao: 1`):** os campos se chamavam `nivel` e `nivel_por_disciplina`, e não havia `classe`. As skills leem os nomes antigos enquanto o `/configurar-level-up` não migra o perfil. A migração regrava com os nomes novos, pergunta a classe e grava `versao: 2`. Perfis com `armazenamento: nuvem` passam para `local`.

## `estudos/progresso.json`

Versão 2. As regras de cálculo estão em `pontuacao.md`; a migração da versão 1 está em `pontuacao.md`, §7.

```json
{
  "versao": 2,
  "historico": [
    { "data": "2026-12-05", "tipo": "questao", "disciplina": "matematica", "assunto": "funções",
      "conteudo": "matematica/funcoes", "dificuldade": "intermediario", "tentativa": 1,
      "quantidade": 4, "xp": 24 },
    { "data": "2026-12-05", "tipo": "questao", "disciplina": "historia", "assunto": "Era Vargas",
      "conteudo": "historia/era-vargas", "dificuldade": "intermediario", "tentativa": 1,
      "nota": 85, "quantidade": 1, "xp": 6 },
    { "data": "2026-12-08", "tipo": "erro_resolvido", "disciplina": "matematica", "assunto": "funções",
      "conteudo": "matematica/funcoes", "dificuldade": "avancado", "erro": "E-2026-12-05-01", "xp": 8 },
    { "data": "2026-12-09", "tipo": "redacao", "xp": 76 },
    { "data": "2026-12-10", "tipo": "simulado", "quantidade": 31, "xp": 310 },
    { "data": "2026-12-11", "tipo": "boss", "plano": "prova-quimica-2026-12-12", "etapa": "e1",
      "resultado": "vitoria", "quantidade": 4, "xp": 64 },
    { "data": "2026-12-11", "tipo": "entrega", "plano": "apresentacao-revolucao-2026-12-20", "etapa": "roteiro",
      "pontos": 7, "xp": 35 }
  ],
  "dias_ativos": ["2026-12-05", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11"],
  "medalhas": [
    { "id": "primeira-sessao", "data": "2026-12-05" }
  ],
  "acertos": [
    { "data": "2026-12-05", "origem": "sessao", "sessao": "2026-12-05-matematica-funcoes", "disciplina": "matematica",
      "assunto": "funções", "conteudo": "matematica/funcoes", "certas": 4, "total": 6 },
    { "data": "2026-12-11", "origem": "boss", "sessao": "boss-prova-quimica-2026-12-12-e1-2026-12-11", "disciplina": "quimica",
      "assunto": "mol", "conteudo": "quimica/mol", "certas": 4, "total": 5 }
  ],
  "redacoes": [
    { "data": "2026-12-09", "tema": "…", "c1": 160, "c2": 160, "c3": 160, "c4": 160, "c5": 120, "total": 760 }
  ],
  "simulados": [
    { "data": "2026-12-10", "tipo": "enem-dia-2", "certas": 31, "total": 45, "percentual": 68.9 }
  ],
  "niveis_sugeridos": [
    { "data": "2026-12-10", "disciplina": "matematica", "de": "basico", "para": "intermediario", "aceito": true }
  ],
  "resumo": {
    "atualizado_em": "2026-12-11",
    "xp_total": 523,
    "nivel": 3,
    "xp_no_nivel": 223,
    "custo_proximo": 300,
    "titulo": "Marujo",
    "streak": 5
  }
}
```

- `historico`: **só o que dá XP**. Campos obrigatórios: `data`, `tipo`, `xp`. `quantidade` é opcional (padrão 1).
- `tipo`: `questao`, `erro_resolvido`, `redacao`, `simulado`, `boss` ou `entrega`.
  - `questao` e `erro_resolvido`: `disciplina`, `assunto`, `conteudo`, `dificuldade` (`basico`, `intermediario`, `avancado`, `enem`). `questao` também tem `tentativa` (1 ou 2); questões da mesma dificuldade e tentativa podem ser agrupadas numa linha com `quantidade`. Discursiva: `tentativa: 1` e `nota` (0 a 100), uma linha por questão.
  - `boss`: `plano`, `etapa` (`final` para o boss final), `resultado: vitoria`, `quantidade` (acertos). Só a primeira vitória entra aqui; as tentativas ficam no plano.
  - `entrega`: `plano`, `etapa`, `pontos` (0 a 8); `xp` é só a diferença em relação à melhor avaliação anterior.
- `dias_ativos`: datas distintas, em ordem, com qualquer atividade de estudo, mesmo sem XP (cartões, check-in, boss perdido). É a base do streak.
- `acertos`: certas e total (inclui as erradas) de cada teste. Base do `/relatorio`, da proficiência adaptativa e da evolução por disciplina. Desde a 0.3.1:
  - **uma linha por conteúdo** de cada teste: uma sessão com 3 assuntos grava 3 linhas, uma para cada `conteudo`;
  - `origem`: `sessao` (sessão de disciplina), `cartoes` (questão do dia), `boss` (vitória, derrota ou treino) ou `simulado`;
  - `sessao`: identificador do teste, comum a todas as linhas dele. Sessão de disciplina: o nome do arquivo da aula sem `.md` (`2026-12-05-matematica-funcoes`, ou `…-2` se for a segunda do dia). Cartões: `cartoes-AAAA-MM-DD`. Boss: `boss-<id do plano>-<etapa>-AAAA-MM-DD`;
  - `simulado`: uma linha sem `disciplina`, `conteudo` nem `sessao` (o simulado não é separado por disciplina). O `/relatorio` e a proficiência adaptativa não usam essa linha;
  - a questão parecida do `/erros` **não** entra em `acertos` (o aluno já viu a dica);
  - linhas sem `origem` foram gravadas antes da 0.3.1, uma por sessão, e podem misturar assuntos: contam para o acerto da disciplina, mas não para a classificação por conteúdo do `/relatorio` nem para a proficiência adaptativa (podem ser de uma questão dos cartões). Não reescreva essas linhas.
- `resumo`: só cache para exibição. Sempre recalcular a partir do `historico` e de `dias_ativos` antes de mostrar.
- `estudos/progresso.v1.json`: cópia do arquivo da 0.1, criada na migração. Nunca é alterada.

## `estudos/caderno-de-erros.md`

Markdown, um item por questão errada (errou duas vezes na sessão, ou errou no simulado ou no cartão):

```markdown
# Caderno de erros

## E-2026-03-02-01 · matematica · MMC
- Data: 2026-03-02
- Conteúdo: matematica/minimo-multiplo-comum
- Dificuldade: basico
- Questão: Qual é o MMC de 12 e 18?
- Alternativas: a) 6 · b) 36 · c) 72 · d) 216
- Resposta do aluno: 6
- Resposta certa: 36
- Causa provável: conceito (confundiu MMC com MDC)
- Resolução: 12 = 2² × 3 e 18 = 2 × 3². O MMC usa cada fator com o maior expoente: 2² × 3² = 36.
- Fonte: criada na sessão
- Status: aberto
```

- Identificador: `E-<data>-<número de 2 dígitos do dia>`.
- `Questão`: o enunciado **completo**, como foi mostrado ao aluno, incluindo o texto-base, a tabela ou a descrição da figura. Várias linhas: recue as linhas seguintes com dois espaços.
- `Alternativas`: só em múltipla escolha, todas, na ordem mostrada. Sem a linha: questão aberta.
- `Causa provável`: `conta`, `conceito`, `interpretação` ou `atenção`, com uma frase.
- `Resolução`: a resolução comentada que o aluno viu na hora (resumida, mas com os passos).
- `Fonte`: `ENEM <ano>, dia <n>, questão <n>` (ou outra prova real, com ano), `no estilo ENEM` ou `criada na sessão`.
- `Alternativas`, `Resolução` e `Fonte` entram a partir da 0.3. Itens antigos sem elas continuam válidos; o `/erros` busca o que faltar na aula do dia e, se não achar, avisa que não tem o dado (`sem-invencao.md`).
- `Conteúdo` e `Dificuldade`: os da questão original. Itens da 0.1 sem essas linhas: usar o slug do assunto e a proficiência do aluno na disciplina.
- `Status`: `aberto` ou `resolvido em AAAA-MM-DD`. Ao resolver, mudar só essa linha e registrar `erro_resolvido` com o XP de 1ª tentativa da dificuldade (`pontuacao.md`, §1).

## `estudos/revisoes.json`

Fila de revisão espaçada. Cada item é um flashcard ligado a um assunto.

```json
{
  "versao": 1,
  "itens": [
    {
      "id": "matematica-mmc-01",
      "disciplina": "matematica",
      "assunto": "MMC",
      "frente": "O que é o MMC de dois números?",
      "verso": "O menor número, diferente de zero, que é múltiplo dos dois. Ex.: MMC(4, 6) = 12.",
      "criado_em": "2026-03-02",
      "intervalos": [1, 7, 30],
      "etapa": 0,
      "proxima": "2026-03-03",
      "status": "ativo",
      "respostas": [
        { "data": "2026-03-03", "resultado": "acertei" }
      ]
    }
  ]
}
```

- `intervalos`: `[1, 7, 30]` por padrão; `[1, 3, 7, 30]` quando o aluno errou o assunto na sessão (volta mais cedo).
- `etapa`: índice do intervalo atual. `proxima` = data de criação (ou da última resposta) + `intervalos[etapa]`.
- Vencido = `status` `ativo` e `proxima` menor ou igual a hoje.
- Respostas (ver `/cartoes`):
  - `acertei`: `etapa` + 1 e `proxima` = hoje + `intervalos[etapa]`. Se passou da última etapa, `status` = `dominado` e `proxima` = `null`.
  - `quase`: `etapa` mantida e `proxima` = hoje + 3.
  - `errei`: `etapa` = 0 e `proxima` = hoje + 1.

## `estudos/aulas/AAAA-MM-DD-<disciplina>-<assunto>.md`

Nome do assunto em minúsculas, sem acento, com hífens (`mínimo múltiplo comum` → `minimo-multiplo-comum`). Vários assuntos: usar o primeiro e acrescentar `-e-mais-N`. Seções: Roteiro, Explicação, Exemplos resolvidos, Exercícios (com as respostas do aluno), Gabarito comentado, Resumo, Flashcards criados, Fontes, Vídeos.

A seção **Vídeos** traz a data da busca e, por assunto, até 2 itens `- [título](link) · canal · duração`, ou o link de pesquisa do YouTube marcado como `(pesquisa)`. Uma aula nova do mesmo `conteudo` reaproveita os links que não são pesquisa (`motor-sessao.md`, §3).

## `estudos/planos/`

Nomes dos arquivos:

- `<objetivo>-<descricao-curta>-AAAA-MM-DD.md` (data alvo), por exemplo `prova-quimica-2026-12-12.md`, `enem-2026-11-08.md`, `apresentacao-revolucao-francesa-2026-12-20.md`. O nome sem `.md` é o `id` do plano.
- `semanal-AAAA-MM-DD.md` (data da segunda-feira), `mensal-AAAA-MM.md`, `anual-AAAA.md`: calendários sem objetivo, sem front matter.
- `redacao-tema-AAAA-MM-DD.md` (tema proposto pelo `/redacao tema`) e `repertorio-<tema>.md`.
- `.ics` exportados ao lado do plano, com o mesmo nome.

### Front matter do plano com objetivo

Todo plano com objetivo começa com um cabeçalho YAML. Abaixo dele vem o plano legível de sempre (calendário, sessões, revisões). As skills leem o cabeçalho; o aluno lê o texto.

```yaml
---
id: prova-quimica-2026-12-12
objetivo: prova            # prova | simulado_escola | enem | simulado_enem | apresentacao | outro
descricao: "Prova de Química: estequiometria e soluções"
formato: intensivo         # intensivo | semanal | mensal | anual | enem (formato do calendário)
criado_em: 2026-12-05
data_alvo: 2026-12-12
tempo_modo: calculado        # informado | calculado (planejamento/references/tempo-necessario.md)
minutos_por_dia: 90          # tempo diário do plano; não muda o tempo.diario_min do perfil
meta_xp: 378
etapas:
  - id: e1
    titulo: "Mol e massa molar"
    conteudos: [quimica/mol]      # mesmo identificador do campo conteudo do progresso.json
    questoes_previstas: 30
    proficiencia: intermediario   # na criação do plano; a meta fica congelada
    meta_xp: 126
    boss:
      estado: bloqueado           # bloqueado | liberado | vencido
      nome: ""                    # criado na primeira vez em que o boss é liberado
      tentativas: []              # [{ data, acertos, total, resultado: vitoria | derrota | treino }]
  - id: final
    tipo: boss_final
    boss: { estado: bloqueado, nome: "", tentativas: [] }
estado: ativo              # ativo | preparado | expirado
arquivado: false
---
```

- `meta_xp` do plano e das etapas é calculado na criação e não muda (`pontuacao.md`, §6.1).
- O XP acumulado **não** é gravado: `planos_ler` recalcula do `progresso.json`.
- `tempo_modo` e `minutos_por_dia`: com `informado`, `minutos_por_dia` é o tempo que o aluno confirmou; com `calculado`, é o resultado da conta. Plano da 0.2.1 ou anterior sem esses campos: tratar como `informado`, com o `tempo.diario_min` do perfil. O teto de 4 h por dia soma o `minutos_por_dia` dos planos ativos.
- **Apresentação de trabalho:** as etapas são `roteiro`, `material` e `ensaio`, com `tipo: entrega`, `meta_pontos: 6`, `meta_xp: 30` e `avaliacoes: [{ data, pontos, criterios: {…} }]`, sem `boss`. A etapa `final` é a Banca, com `perguntas` (5 a 8). `meta_xp` do plano: 90.
- **Objetivo `outro`:** as etapas e o boss final são combinados na conversa, mas seguem o mesmo formato.
- Estados e liberação dos bosses: `pontuacao.md`, §6.3 e §6.4.

## `estudos/relatorios/relatorio-AAAA-MM-DD.md`

Relatório gerado pelo `/relatorio`. Com filtro de disciplina: `relatorio-AAAA-MM-DD-<disciplina>.md`. Markdown, com: período, data de geração, e por disciplina o acerto com a base, a tendência, o acerto na 1ª tentativa, os conteúdos classificados (forte, em desenvolvimento, fraco, dados insuficientes), as causas dos erros e as ações. Nunca é alterado depois de salvo; um relatório novo é um arquivo novo.

## `estudos/cartoes/AAAA-MM-DD.md`

Cartão do dia: flashcards com o resultado de cada um, a questão estilo ENEM com resposta e correção, o item de redação e a frase de incentivo. A existência deste arquivo indica que os cartões do dia já foram feitos.

Exportações do Anki ficam na mesma pasta, como `cartoes/anki-AAAA-MM-DD.csv`.
