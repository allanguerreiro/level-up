# Camada de dados

Todas as skills do Level Up leem e gravam dados **somente** pelas operações abaixo, sem saber onde os dados ficam. Esta página diz como executar cada operação em cada modo.

O formato de cada arquivo está em `formato-arquivos.md` (na mesma pasta `shared/`). As regras de XP estão em `pontuacao.md`.

## 1. Escolher o modo

Faça isto uma vez por sessão, antes da primeira operação:

1. Se o perfil já existe, use o modo gravado no campo `armazenamento` do perfil. Nunca grave metade dos dados em cada lugar.
2. Se não há perfil:
   - Ferramentas `levelup_*` disponíveis na sessão → modo **nuvem** (fase 2).
   - Senão, se há uma pasta de trabalho onde dá para ler e gravar arquivos → modo **local**.
   - Senão (por exemplo, no app do celular sem servidor) → **modo avulso**: avisar que o progresso não será salvo e oferecer só os `/cartoes` em modo avulso.
3. Se o perfil diz `nuvem` mas as ferramentas `levelup_*` não estão disponíveis, não cair para o modo local: avisar o aluno que o servidor não está conectado e explicar como conectar (ver README).

> **Fase 1:** o modo nuvem ainda não está implementado. Na prática, use o modo local, ou o avulso quando não houver pasta.

## 2. Operações

| Operação | O que faz |
| --- | --- |
| `perfil_ler` | Devolve o perfil, ou "sem perfil" |
| `perfil_salvar` | Cria ou atualiza o perfil |
| `atividade_registrar` | Acrescenta uma atividade ao histórico e devolve XP ganho, streak e medalhas novas |
| `progresso_ler` | XP total, nível, streak, medalhas e acertos por disciplina |
| `revisoes_ler` | Fila de revisão (toda, ou só os itens vencidos) |
| `revisoes_atualizar` | Inclui itens novos ou atualiza a etapa e a próxima data dos itens |
| `erro_registrar` | Acrescenta um item ao caderno de erros |
| `erros_ler` | Itens do caderno (todos, por disciplina ou por assunto, abertos ou resolvidos) |
| `erro_resolver` | Marca um item como resolvido |
| `material_salvar` | Salva uma aula, um plano, um cartão do dia ou uma exportação |
| `material_ler` | Lê ou lista materiais salvos |
| `placar_consultar` | Ranking da turma (só fase 2) |
| `dados_apagar` | Apaga todos os dados do aluno no servidor (só fase 2) |

## 3. Modo local

Os dados ficam na pasta `estudos/` dentro da pasta de trabalho atual (a pasta que o aluno abriu no Claude Code ou conectou no app). Use somente as ferramentas de ler, criar e editar arquivos. **Não use scripts, Python, Node nem comandos de terminal**: o aluno pode estar num Windows sem nenhum programa extra.

| Operação | Como fazer no modo local |
| --- | --- |
| `perfil_ler` | Ler `estudos/perfil.md`. Se não existir, a resposta é "sem perfil" |
| `perfil_salvar` | Escrever `estudos/perfil.md` seguindo `templates/perfil.md`; atualizar `atualizado_em` |
| `atividade_registrar` | Ler `estudos/progresso.json`; acrescentar a linha em `historico` (e em `acertos`, `redacoes` ou `simulados` quando couber); recalcular XP, streak e nível a partir do histórico conforme `pontuacao.md`; conferir medalhas; atualizar `resumo`; reescrever o arquivo e lê-lo de novo para conferir |
| `progresso_ler` | Ler `estudos/progresso.json` e recalcular o resumo a partir do histórico |
| `revisoes_ler` | Ler `estudos/revisoes.json`; vencidos = `status` `ativo` e `proxima` ≤ hoje, do mais atrasado para o mais recente |
| `revisoes_atualizar` | Ler, alterar os itens, reescrever `estudos/revisoes.json` e conferir |
| `erro_registrar` | Acrescentar um item no fim de `estudos/caderno-de-erros.md` sem mexer nos outros |
| `erros_ler` | Ler `estudos/caderno-de-erros.md` e filtrar |
| `erro_resolver` | Trocar só a linha `Status` do item e chamar `atividade_registrar` com `erro_resolvido` |
| `material_salvar` | Escrever em `estudos/aulas/`, `estudos/planos/` ou `estudos/cartoes/` com o nome definido em `formato-arquivos.md`. Se o nome já existir, acrescentar `-2`, `-3`… (exceto o cartão do dia, que é um por data) |
| `material_ler` | Ler ou listar os arquivos dessas pastas |
| `placar_consultar` | Não existe na fase 1: responder que o ranking chega com o servidor na nuvem |
| `dados_apagar` | Não se aplica: os dados locais são do aluno; ele pode apagar a pasta `estudos/` se quiser |

Cuidados:

- Antes de gravar, leia o arquivo de novo (pode ter mudado). Nunca reescreva um arquivo a partir de memória antiga da conversa.
- Se um JSON estiver corrompido, não sobrescreva: mostre o problema ao aluno, proponha a correção e só grave depois de ele confirmar.
- Se uma pasta (`aulas/`, `planos/`, `cartoes/`) não existir, crie ao gravar o primeiro arquivo.

## 4. Modo nuvem (fase 2)

Reservado para o servidor MCP do Level Up. Cada operação corresponde a uma ferramenta:

| Operação | Ferramenta |
| --- | --- |
| `perfil_ler` / `perfil_salvar` | `levelup_perfil_ler` / `levelup_perfil_salvar` |
| `atividade_registrar` | `levelup_atividade_registrar` |
| `progresso_ler` | `levelup_progresso_ler` |
| `revisoes_ler` / `revisoes_atualizar` | `levelup_revisoes_ler` / `levelup_revisoes_atualizar` |
| `erro_registrar` / `erros_ler` / `erro_resolver` | `levelup_erro_registrar` / `levelup_erros_ler` |
| `material_salvar` / `material_ler` | `levelup_material_salvar` / `levelup_material_ler` |
| `placar_consultar` | `levelup_placar` |
| `dados_apagar` | `levelup_dados_apagar` |

No modo nuvem o servidor calcula XP, streak e o limite diário; o Claude só exibe o que o servidor devolve. Esta seção será completada na etapa 4.

## 5. Modo avulso

Sem pasta e sem servidor. Nada é gravado. Avisar uma vez, no início: "Neste aparelho não tenho onde salvar seu progresso, então o XP e a fila de revisão não vão ficar guardados." Só os `/cartoes` funcionam, com flashcards e questão gerados na hora.
