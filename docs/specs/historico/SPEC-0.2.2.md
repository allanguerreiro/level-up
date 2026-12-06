# Level Up 0.2.2: tempo diário calculado pelo conteúdo

> **Histórico.** Esta spec descreve só o que mudou nesta versão e não é mais atualizada. A especificação em vigor é a [`SPEC.md`](../SPEC.md).

> Estado: **implementada**. Data: 05/12/2026.
> Complementa a [`SPEC-0.2.md`](SPEC-0.2.md) (§7, planejamento com objetivo). Não muda XP, níveis nem bosses.

## 1. Pedido

O aluno informa uma ou mais disciplinas, os conteúdos e a data até a qual quer cobrir tudo. O `/planejamento` calcula **quantas horas por dia** são necessárias para cobrir todo o conteúdo até essa data, com **no mínimo 1 hora por dia**.

Hoje a conta é a inversa: o plano parte do `tempo.diario_min` do perfil e, se o conteúdo não cabe, prioriza e lista o que ficou de fora. As duas formas passam a existir.

## 2. Decisões

| Ponto | Decisão |
|---|---|
| Quando vale | Objetivos **Prova**, **Simulado da escola** e **Outro** ("quero cobrir este conteúdo até tal data"). ENEM e Simulado ENEM não, porque o conteúdo é o ensino médio inteiro e segue `references/enem.md`. Apresentação de trabalho também não, porque tem etapas próprias. |
| Como o aluno escolhe | Pergunta nova depois do conteúdo: "Você me diz quanto tempo tem por dia, ou eu calculo quanto precisa para cobrir tudo?" |
| Estimativa | Tabela fixa por tamanho do assunto, com ajuste pela proficiência, para a conta ser determinística (P3). Ver §3. |
| Mínimo | **1 h por dia.** Se o conteúdo pede menos, o plano mantém 1 h e usa a sobra em exercícios e revisão (o que também ajuda a bater a meta de XP). |
| Dias de estudo | Os dias de `tempo.dias` do perfil, sempre com 1 dia livre por semana. Dias extras só são sugeridos quando a conta passa do teto. |
| Teto | 4 h por dia **somando os outros planos ativos** nos mesmos dias (bem-estar). |
| Passou do teto | A skill diz com clareza e oferece: usar mais dias da semana (mantendo 1 livre), priorizar conteúdo ou mudar a data (só se a data for do aluno, e não de uma prova). |
| Onde fica | No front matter do plano: `tempo_modo` (`informado` ou `calculado`) e `minutos_por_dia`. O perfil não muda. |

## 3. Regra de cálculo

A regra completa, com cenários de conta fechada, fica em `skills/planejamento/references/tempo-necessario.md`. Resumo:

1. **Tempo de cada assunto** (em minutos):
   - tamanho, classificado pelo agente e mostrado ao aluno: pequeno **60**, médio **120**, grande **240**;
   - assunto do ensino fundamental (revisão de base): **30**, seja qual for o tamanho;
   - ajuste pela proficiência, aplicado uma vez: **× 3 ÷ 2** se a disciplina está em `foco.dificuldade` ou a proficiência é básico; **× 3 ÷ 4** se é avançado ou ENEM; × 1 nos outros casos. A revisão de base não tem ajuste.
2. **Conteúdo** `C` = soma dos assuntos.
3. **Revisão** `R` = `C ÷ 5`, arredondado para cima (os ~20% da revisão espaçada).
4. **Fechamento** `F` = **100** (boss final de 60 min + revisão leve de 40 min).
5. **Total** `T = C + R + F`.
6. **Dias de estudo** `D`: de amanhã até a véspera da data alvo, só nos dias de `tempo.dias`, tirando 1 dia por semana se o perfil tiver os 7.
7. **Minutos por dia** = `T ÷ D`, arredondado **para cima** em múltiplos de 15, com **mínimo de 60**.
8. **Teto:** minutos por dia + `minutos_por_dia` dos outros planos ativos nos mesmos dias ≤ **240**. Plano ativo sem `minutos_por_dia` conta com o `tempo.diario_min` do perfil.

## 4. Mapa de mudanças

| Arquivo | Mudança |
|---|---|
| `skills/planejamento/references/tempo-necessario.md` | **Novo**: regra, teto, casos e cenários de conta fechada |
| `skills/planejamento/SKILL.md` | Pergunta do tempo no passo 1; exibição da conta no passo 3; objetivo "Outro" cobre "cobrir conteúdo até uma data" |
| `skills/planejamento/references/intensivo.md` | Passo 3 usa o tempo calculado quando `tempo_modo: calculado` |
| `shared/formato-arquivos.md` | `tempo_modo` e `minutos_por_dia` no front matter do plano |
| `manutencao/regras.test.mjs` | Confere a aritmética dos cenários da regra nova |
| `README.md`, `.claude-plugin/plugin.json` | Menção ao recurso; versão `0.2.2` |

## 5. Verificação manual

- [ ] Plano de prova com 3 assuntos: a skill mostra a conta (tamanho, ajuste, revisão, fechamento, dias) e o tempo diário calculado.
- [ ] Conteúdo pequeno: o plano fica com 1 h por dia e explica o uso da sobra.
- [ ] Conteúdo grande para poucos dias: a skill avisa que passou de 4 h e oferece as saídas.
- [ ] Com outro plano ativo nos mesmos dias, o teto considera a soma.
