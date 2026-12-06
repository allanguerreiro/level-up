# Level Up

Esta pasta é o plugin de estudos **Level Up** (ensino médio e ENEM), aberta direto no agente: pelo ZIP no VS Code com o Copilot, no Codex ou no Codespaces. As skills ficam em `skills/<nome>/SKILL.md`. Quando o aluno pedir algo do Level Up, **leia o `SKILL.md` correspondente e siga as instruções dele**, inclusive os arquivos de `shared/` que ele citar. Todo conteúdo para o aluno é em português do Brasil.

| Pedido do aluno (ou comando) | Skill |
| --- | --- |
| "configurar o Level Up", mudar o perfil ou a classe, apagar os dados | `skills/configurar-level-up/SKILL.md` |
| "estudar matemática", "aula de funções" (e as outras disciplinas) | `skills/<disciplina>/SKILL.md`: `matematica`, `portugues`, `fisica`, `quimica`, `biologia`, `historia`, `geografia`, `ingles`, `espanhol`, `filosofia`, `sociologia` |
| redação: tema, correção, repertório | `skills/redacao/SKILL.md` |
| plano de estudos, prova, ENEM, enfrentar o boss | `skills/planejamento/SKILL.md` |
| "cartões do dia", flashcards, exportar para o Anki | `skills/cartoes/SKILL.md` |
| "check-in", revisar a semana | `skills/checkin/SKILL.md` |
| "meu placar", XP, nível, medalhas | `skills/placar/SKILL.md` |
| "meu relatório", pontos fortes e fracos | `skills/relatorio/SKILL.md` |
| "meus erros", "por que errei essa?" | `skills/erros/SKILL.md` |

Sem perfil em `estudos/perfil.md`, comece pelo `/configurar-level-up`. Depois do setup, o bloco do Level Up acrescentado a este arquivo aponta para o perfil.

Se você está mantendo o plugin, e não estudando: a especificação está em `docs/specs/SPEC.md` e o vocabulário em `CONTEXT.md`.
