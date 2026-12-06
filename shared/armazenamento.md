# Camada de dados

Todas as skills do Level Up leem e gravam dados **somente** pelas operações abaixo. Esta página diz como executar cada operação.

O formato de cada arquivo está em `formato-arquivos.md` (na mesma pasta `shared/`). As regras de XP, nível, título e bosses estão em `pontuacao.md`.

**Tudo é local.** O Level Up não usa servidor, conta de terceiros nem telemetria, e não compara alunos. Os dados do aluno ficam na pasta `estudos/`, dentro da pasta que ele abriu no agente (Claude Code, Codex ou Copilot).

## 1. Escolher o modo

Faça isto uma vez por sessão, antes da primeira operação:

1. Se há uma pasta de trabalho onde dá para ler e gravar arquivos → modo **local**.
2. Senão (por exemplo, num app de celular sem acesso a pastas) → **modo avulso**: avisar que o progresso não será salvo e oferecer só os `/cartoes` em modo avulso.

Perfis antigos com `armazenamento: nuvem`: a nuvem foi descontinuada na 0.2. O `/configurar-level-up` converte o perfil para `local` (ver a skill).

## 2. Operações

| Operação | O que faz |
| --- | --- |
| `perfil_ler` | Devolve o perfil, ou "sem perfil" |
| `perfil_salvar` | Cria ou atualiza o perfil |
| `atividade_registrar` | Acrescenta uma atividade ao histórico e devolve XP ganho, nível, título, streak, medalhas novas e o avanço nos planos ativos |
| `progresso_ler` | XP total, nível, título, streak, medalhas e acertos por disciplina |
| `revisoes_ler` | Fila de revisão (toda, ou só os itens vencidos) |
| `revisoes_atualizar` | Inclui itens novos ou atualiza a etapa e a próxima data dos itens |
| `erro_registrar` | Acrescenta um item ao caderno de erros |
| `erros_ler` | Itens do caderno (todos, por disciplina ou por conteúdo, abertos ou resolvidos) |
| `erro_resolver` | Marca um item como resolvido e registra o XP |
| `material_salvar` | Salva uma aula, um plano, um cartão do dia, um relatório ou uma exportação |
| `material_ler` | Lê ou lista materiais salvos |
| `planos_ler` | Lista os planos com front matter e calcula, para cada um, o XP acumulado, o % da meta e o estado das etapas e dos bosses |
| `plano_atualizar` | Altera só o front matter de um plano (estado de boss, tentativa, nome do boss, estado do plano, `arquivado`) |
| `dados_apagar` | Apaga a pasta `estudos/`, depois de confirmação explícita |

## 3. Modo local

Use somente as ferramentas de ler, criar e editar arquivos. **Não use scripts, Python, Node nem comandos de terminal**: o aluno pode estar num Windows sem nenhum programa extra.

| Operação | Como fazer |
| --- | --- |
| `perfil_ler` | Ler `estudos/perfil.md`. Se não existir, a resposta é "sem perfil". Se `versao` for 1 ou faltar `classe`, avisar que é preciso rodar `/configurar-level-up` para migrar (a skill pode seguir lendo os nomes antigos dos campos) |
| `perfil_salvar` | Escrever `estudos/perfil.md` seguindo `templates/perfil.md`; atualizar `atualizado_em` |
| `atividade_registrar` | Ler `estudos/progresso.json`. Se `versao` for 1, migrar antes (`pontuacao.md`, §7). Acrescentar a linha em `historico` (e em `acertos`, `redacoes` ou `simulados` quando couber); recalcular XP total, nível, título e streak a partir do histórico conforme `pontuacao.md`; conferir medalhas; atualizar `resumo`; reescrever o arquivo e lê-lo de novo para conferir. Em seguida, rodar `planos_ler` para os planos ativos que incluem o `conteudo` e informar o avanço |
| `progresso_ler` | Ler `estudos/progresso.json` (migrando se for `versao: 1`) e recalcular o resumo a partir do histórico |
| `revisoes_ler` | Ler `estudos/revisoes.json`; vencidos = `status` `ativo` e `proxima` ≤ hoje, do mais atrasado para o mais recente |
| `revisoes_atualizar` | Ler, alterar os itens, reescrever `estudos/revisoes.json` e conferir |
| `erro_registrar` | Acrescentar um item no fim de `estudos/caderno-de-erros.md` sem mexer nos outros |
| `erros_ler` | Ler `estudos/caderno-de-erros.md` e filtrar |
| `erro_resolver` | Trocar só a linha `Status` do item e chamar `atividade_registrar` com `tipo: erro_resolvido`, a `dificuldade` e o `conteudo` do item |
| `material_salvar` | Escrever em `estudos/aulas/`, `estudos/planos/`, `estudos/cartoes/` ou `estudos/relatorios/` com o nome definido em `formato-arquivos.md`. Se o nome já existir, acrescentar `-2`, `-3`… (exceto o cartão do dia, que é um por data) |
| `material_ler` | Ler ou listar os arquivos dessas pastas |
| `planos_ler` | Ler os `.md` de `estudos/planos/` que começam com front matter (`---`). Ignorar os `arquivado: true`, salvo se o aluno pedir. Para cada plano, calcular o XP do plano a partir do `progresso.json` (`pontuacao.md`, §6). **Nunca** gravar o XP acumulado no plano |
| `plano_atualizar` | Ler o plano, trocar só os campos do front matter que mudaram, manter o texto legível abaixo, reescrever e conferir |
| `dados_apagar` | Mostrar o que será apagado (a pasta `estudos/` inteira, sem volta). Só apagar depois de o aluno digitar `APAGAR`. Os arquivos `CLAUDE.md`, `AGENTS.md` e `.github/copilot-instructions.md` ficam; tirar deles só o bloco do Level Up |

Cuidados:

- Antes de gravar, leia o arquivo de novo (pode ter mudado). Nunca reescreva um arquivo a partir de memória antiga da conversa.
- Se um JSON ou um front matter estiver corrompido, não sobrescreva: mostre o problema ao aluno, proponha a correção e só grave depois de ele confirmar.
- Se uma pasta (`aulas/`, `planos/`, `cartoes/`, `relatorios/`) não existir, crie ao gravar o primeiro arquivo.
- Nenhuma operação faz conexão de saída, commit ou push. Quem usa o Codespaces salva o progresso no próprio GitHub, seguindo o tutorial (ver o README).

## 4. Modo avulso

Sem pasta. Nada é gravado. Avisar uma vez, no início: "Neste aparelho não tenho onde salvar seu progresso, então o XP e a fila de revisão não vão ficar guardados." Só os `/cartoes` funcionam, com flashcards e questão gerados na hora.
