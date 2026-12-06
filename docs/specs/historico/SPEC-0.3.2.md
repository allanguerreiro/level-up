# Level Up 0.3.2: ajustes dos testes manuais da 0.3.1

> **Histórico.** Esta spec descreve só o que mudou nesta versão e não é mais atualizada. A especificação em vigor é a [`SPEC.md`](../SPEC.md).

> Estado: **implementada**. Data: 06/12/2026.
> Ajusta a [`SPEC-0.3.1.md`](SPEC-0.3.1.md). Não muda XP, níveis, planos nem bosses.

## 1. Origem

Os testes manuais da 0.3.1 foram feitos numa pasta de estudos de teste, seguindo as skills do repositório. Os 6 itens da verificação passaram, mas a simulação mostrou duas lacunas na regra.

## 2. Decisões

| Lacuna | Decisão |
|---|---|
| Antes da 0.3.1, os `/cartoes` também gravavam linhas em `acertos` sem `origem`. Pela regra da 0.3.1, toda linha sem `origem` valia uma sessão na proficiência adaptativa, então um 0 de 1 antigo dos cartões ainda podia sugerir descer de grau. | Linhas sem `origem` **não entram** na proficiência adaptativa. Tratar a linha de total 1 como cartão seria um palpite. A contagem recomeça com as sessões novas. As linhas antigas continuam no acerto da disciplina e na tendência do relatório. |
| A tendência do relatório ordenava os testes "por data", sem regra para testes do mesmo dia. A ordem dos empates pode mudar onde as metades se dividem e inverter a tendência. | Empate de data: ordem em que o teste aparece pela primeira vez em `acertos`. As linhas são sempre acrescentadas no fim, então essa é a ordem em que os testes foram feitos. |

## 3. Mapa de mudanças

| Arquivo | Mudança |
|---|---|
| `shared/motor-sessao.md` | Proficiência adaptativa ignora linhas sem `origem` |
| `shared/formato-arquivos.md` | Linhas antigas fora da proficiência adaptativa |
| `skills/relatorio/references/classificacao.md` | Empate de data pela ordem do arquivo; cenário D |
| `manutencao/regras.test.mjs` | Cenário D |
| `SPEC-0.3.1.md`, `README.md`, `.claude-plugin/plugin.json` | Referências; versão `0.3.2` |

## 4. Verificação manual

- [ ] Com linhas antigas de 0 de 1 (cartões da 0.3.0) e uma sessão nova, a proficiência adaptativa não sugere descer de grau.
- [ ] `/relatorio` com sessão, boss e cartões no mesmo dia mostra a tendência do cenário D.
