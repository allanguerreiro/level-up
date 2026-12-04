# Formato dos arquivos de dados

Esquema dos arquivos que o Level Up grava na pasta de estudos do aluno (modo local). No modo nuvem, o servidor guarda os mesmos campos.

Regras gerais:

- Datas sempre em `AAAA-MM-DD`.
- Nomes de disciplina sempre no identificador sem acento: `matematica`, `portugues`, `fisica`, `quimica`, `biologia`, `historia`, `geografia`, `ingles`, `espanhol`, `filosofia`, `sociologia`, `redacao`.
- JSON sempre válido, com indentação de 2 espaços e em UTF-8. Ao alterar um JSON, reescrever o arquivo inteiro e depois lê-lo de novo para conferir que continua válido.
- Nunca apagar o histórico. Correções viram novas linhas ou campos, não remoção.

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
    └── cartoes/AAAA-MM-DD.md
```

## `estudos/perfil.md`

Única fonte de verdade sobre o aluno. Cabeçalho YAML com os campos estruturados e, abaixo, um resumo legível. Modelo em `templates/perfil.md`.

| Campo | Tipo | Exemplo | Obrigatório |
| --- | --- | --- | --- |
| `versao` | número | `1` | sim |
| `armazenamento` | `local` ou `nuvem` | `local` | sim |
| `criado_em` / `atualizado_em` | data | `2026-03-02` | sim |
| `ano` | `1`, `2` ou `3` | `2` | sim |
| `nome` | texto | `Ana` | sim |
| `apelido` | texto (sem nome completo) | `AnaFoguete` | sim |
| `nivel` | `basico`, `intermediario`, `avancado`, `enem` | `intermediario` | sim |
| `nivel_por_disciplina` | mapa disciplina → nível | `{matematica: basico}` | sim (pode começar vazio) |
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
| `nuvem.codigo_turma` | texto | — | só fase 2 |

O código de acesso da fase 2 **não** fica no perfil (é uma senha). Ver `armazenamento.md`.

## `estudos/progresso.json`

```json
{
  "versao": 1,
  "historico": [
    { "data": "2026-03-02", "tipo": "setup", "xp": 100, "detalhe": "Boas-vindas" },
    { "data": "2026-03-02", "tipo": "sessao", "xp": 50, "disciplina": "matematica", "assunto": "MMC", "detalhe": "aulas/2026-03-02-matematica-mmc.md" },
    { "data": "2026-03-02", "tipo": "exercicio_1a", "quantidade": 3, "xp": 30, "disciplina": "matematica", "assunto": "MMC" }
  ],
  "medalhas": [
    { "id": "primeira-sessao", "data": "2026-03-02" }
  ],
  "acertos": [
    { "data": "2026-03-02", "disciplina": "matematica", "assunto": "MMC", "certas": 3, "total": 4 }
  ],
  "redacoes": [
    { "data": "2026-03-09", "tema": "…", "c1": 160, "c2": 120, "c3": 120, "c4": 160, "c5": 120, "total": 680 }
  ],
  "simulados": [
    { "data": "2026-03-20", "tipo": "enem-dia-2", "certas": 52, "total": 90, "percentual": 57.8 }
  ],
  "niveis_sugeridos": [
    { "data": "2026-03-10", "disciplina": "matematica", "de": "basico", "para": "intermediario", "aceito": true }
  ],
  "resumo": {
    "atualizado_em": "2026-03-02",
    "xp_total": 180,
    "nivel": "Calouro",
    "streak": 1
  }
}
```

- `historico`: uma linha por atividade, com o **XP base** (sem multiplicador). Campos obrigatórios: `data`, `tipo`, `xp`. `quantidade` é opcional (padrão 1). Os `tipo` válidos estão em `pontuacao.md`.
- `acertos`: uma linha por sessão ou simulado, para o nível adaptativo e a evolução por disciplina.
- `resumo`: só um cache para exibição. Sempre recalcular a partir do `historico` antes de mostrar e então atualizar o cache.

## `estudos/caderno-de-erros.md`

Markdown, um item por questão errada (errou duas vezes na sessão, ou errou no simulado ou no cartão):

```markdown
# Caderno de erros

## E-2026-03-02-01 · matematica · MMC
- Data: 2026-03-02
- Questão: Qual é o MMC de 12 e 18?
- Resposta do aluno: 6
- Resposta certa: 36
- Causa provável: conceito (confundiu MMC com MDC)
- Status: aberto
```

- Identificador: `E-<data>-<número de 2 dígitos do dia>`.
- `Causa provável`: `conta`, `conceito`, `interpretação` ou `atenção`, com uma frase.
- `Status`: `aberto` ou `resolvido em AAAA-MM-DD`. Ao resolver, mudar só essa linha e registrar `erro_resolvido` (+15 XP).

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

Nome do assunto em minúsculas, sem acento, com hífens (`mínimo múltiplo comum` → `minimo-multiplo-comum`). Vários assuntos: usar o primeiro e acrescentar `-e-mais-N`. Seções: Roteiro, Explicação, Exemplos resolvidos, Exercícios (com as respostas do aluno), Gabarito comentado, Resumo, Flashcards criados, Fontes.

## `estudos/planos/`

- `intensivo-<disciplina>-AAAA-MM-DD.md`
- `semanal-AAAA-MM-DD.md` (data da segunda-feira)
- `mensal-AAAA-MM.md`
- `anual-AAAA.md`
- `enem-AAAA.md`
- `redacao-tema-AAAA-MM-DD.md` (tema proposto pelo `/redacao tema`) e `repertorio-<tema>.md`
- `.ics` exportados ao lado do plano, com o mesmo nome.

## `estudos/cartoes/AAAA-MM-DD.md`

Cartão do dia: flashcards com o resultado de cada um, a questão estilo ENEM com resposta e correção, o item de redação e a frase de incentivo. A existência deste arquivo indica que os cartões do dia já foram feitos.

Exportações do Anki ficam na mesma pasta, como `cartoes/anki-AAAA-MM-DD.csv`.
