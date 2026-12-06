# Level Up 0.3.1: dados por conteúdo para o relatório

> **Histórico.** Esta spec descreve só o que mudou nesta versão e não é mais atualizada. A especificação em vigor é a [`SPEC.md`](../SPEC.md).

> Estado: **implementada**. Data: 06/12/2026.
> Revisa a [`SPEC-0.3.md`](SPEC-0.3.md) depois de uma rodada de perguntas sobre ela. Não muda XP, níveis, planos nem bosses.
> Ajustada na [`SPEC-0.3.2.md`](SPEC-0.3.2.md): linhas antigas saem da proficiência adaptativa; empate de data na tendência.

## 1. Problema

O `/relatorio` classifica pontos fortes e fracos **por conteúdo**, mas o `progresso.json` gravava **uma linha de `acertos` por sessão**, com um só `conteudo`. Numa sessão com três assuntos, o acerto inteiro ia para um deles: a classificação ficava errada sem que ninguém inventasse nada. A rodada de perguntas também encontrou pontos menores: o boss não gravava `acertos`, a causa provável era apresentada como fato, o banner dos cartões era sempre 100% ou 0%, e abrir o `/erros` bastava para manter o streak.

## 2. Decisões

| Ponto | Decisão |
|---|---|
| Granularidade | `acertos` passa a ter **uma linha por conteúdo** de cada teste. |
| Origem | Campo novo `origem`: `sessao`, `cartoes`, `boss` ou `simulado`. |
| Teste | Campo novo `sessao`, comum às linhas do mesmo teste: nome da aula sem `.md`; `cartoes-AAAA-MM-DD`; `boss-<plano>-<etapa>-AAAA-MM-DD`. Simulado não leva o campo. |
| Linhas antigas | Sem `origem` = gravadas antes da 0.3.1. Contam no acerto da disciplina, nunca na classificação por conteúdo. Não são reescritas: recuperar o conteúdo pela aula do dia exigiria dividir questões, o que seria inventar. |
| O que entra no relatório | Sessão, cartões e boss (vitória, derrota e treino, todos sem ajuda). Não entram o simulado (sem disciplina, listado à parte) nem a questão parecida do `/erros` (o aluno já viu a dica). |
| Boss | Passa a gravar `acertos`, uma linha por conteúdo, em qualquer resultado. |
| Limites | Mantidos: forte ≥ 75%, fraco < 50%, amostra de 6 questões. O `CONTEXT.md` explica que ponto forte/fraco é por conteúdo e a proficiência é por disciplina, com regra própria (80% / 40%). |
| Causa provável | É palpite do agente na correção. O relatório e o `/erros` escrevem sempre "causa provável registrada", nunca como fato. |
| Proficiência adaptativa | Conta só linhas `origem: sessao`, somando as do mesmo `sessao`. Linhas antigas valem uma sessão cada. Cartões e boss não entram. |
| Tendência | Por teste (linhas de mesmo `sessao` somadas), não por linha. |
| Banner dos cartões | Banner único "DIA FEITO!" com o streak, acertando ou não a questão do dia. |
| Streak no `/erros` | Só conta se o aluno tentar pelo menos uma questão parecida. Ler explicações não basta. |

## 3. Mapa de mudanças

| Arquivo | Mudança |
|---|---|
| `shared/formato-arquivos.md` | `acertos` por conteúdo, com `origem` e `sessao`; regra das linhas antigas; exemplo |
| `shared/motor-sessao.md` | Registro por conteúdo; proficiência adaptativa só com `origem: sessao`, agrupada por `sessao` |
| `skills/cartoes/SKILL.md` | Linha `origem: cartoes`; banner de dia feito |
| `skills/planejamento/references/bosses.md` | Boss grava `acertos` por conteúdo em qualquer resultado |
| `shared/comemoracao.md` | Banner dos cartões (§3); extras passam a §4 |
| `skills/relatorio/SKILL.md`, `skills/relatorio/references/classificacao.md` | Uso de `origem`; tendência por teste; "causa provável registrada"; cenário C |
| `skills/erros/SKILL.md` | Streak só com questão parecida tentada; causa como provável |
| `CONTEXT.md` | Termo **Teste**; ponto forte/fraco × proficiência |
| `manutencao/regras.test.mjs` | Cenário C; banner dos cartões; exemplo de `acertos` |
| `README.md`, `SPEC-0.3.md`, `.claude-plugin/plugin.json` | Referências; versão `0.3.1` |

## 4. Verificação manual

- [ ] Sessão com 2 assuntos grava 2 linhas em `acertos`, com o mesmo `sessao` e `origem: sessao`.
- [ ] Boss perdido grava `acertos` por conteúdo e aparece no `/relatorio`.
- [ ] `/relatorio` com linhas antigas avisa que elas entram só no acerto geral.
- [ ] `/cartoes` mostra "DIA FEITO!" com o streak, acertando ou errando a questão.
- [ ] `/erros` só com leitura não mantém o streak; com uma questão parecida tentada, mantém.
- [ ] Proficiência adaptativa não muda por causa de uma questão dos cartões.
