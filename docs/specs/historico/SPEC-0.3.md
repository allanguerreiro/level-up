# Level Up 0.3: relatório, explicação dos erros e comemoração

> **Histórico.** Esta spec descreve só o que mudou nesta versão e não é mais atualizada. A especificação em vigor é a [`SPEC.md`](../SPEC.md).

> Estado: **implementada**. Data: 06/12/2026.
> Complementa a [`SPEC-0.2.md`](SPEC-0.2.md). Não muda XP, níveis, planos nem bosses.
> Revista na [`SPEC-0.3.1.md`](SPEC-0.3.1.md): `acertos` por conteúdo, banner dos cartões e streak do `/erros`.

## 1. Pedido

1. Uma skill de **relatório** que compile os dados do aluno por disciplina e mostre os pontos fortes, os pontos fracos e o que ele pode melhorar.
2. Uma skill que dê, para cada **questão errada**, uma explicação curta de por que a resposta está errada e uma dica de como chegar à certa, quando possível.
3. Uma "animação" a cada teste finalizado.
4. Regra que vale para tudo: **nada pode ser inventado**.

## 2. Decisões

| Ponto | Decisão |
|---|---|
| Nada inventado | Regra comum em `shared/sem-invencao.md`: número só com dado gravado e com a base ao lado; amostra mínima; nunca reconstruir enunciado; divergência com a resposta gravada é mostrada, não resolvida por conta própria. |
| Relatório | Skill nova `/relatorio [disciplina] [período]`. Regra fixa em `skills/relatorio/references/classificacao.md`: amostra mínima de 6 questões; forte ≥ 75%; fraco < 50%; tendência por metades com limite de 10 pontos; até 3 ações por disciplina, cada uma ligada a um dado. Mostra e salva em `estudos/relatorios/`. Não dá XP nem conta como dia ativo. |
| Explicação dos erros | Skill nova `/erros [disciplina \| conteúdo]` sobre o caderno de erros. Explica por que está errado e dá uma dica; resolução completa só se o aluno pedir. Depois oferece uma questão parecida: acertou → `erro_resolver` (XP de 1ª tentativa, uma vez). Conta como dia ativo. |
| Dados para explicar | O caderno passa a gravar o enunciado completo, `Alternativas`, `Resolução` e `Fonte`. Itens antigos continuam válidos; o `/erros` procura o que faltar na aula do dia e, se não achar, avisa. |
| Animação | O chat é de texto, então a "animação" é um **banner fixo de texto e emoji** (`shared/comemoracao.md`) por faixa de acerto (100%, 70–99%, 40–69%, abaixo de 40%), com extras para boss vencido, título, medalha e erro resolvido. Até 6 linhas e 36 colunas. Não aparece se o aluno mostrar cansaço ou sofrimento. |
| Onde o banner entra | Fim dos exercícios da sessão (`motor-sessao.md`, §6), fim dos `/cartoes`, resultado do boss e erro resolvido no `/erros`. |

## 3. Mapa de mudanças

| Arquivo | Mudança |
|---|---|
| `shared/sem-invencao.md` | **Novo**: regra "nada inventado" |
| `shared/comemoracao.md` | **Novo**: banners e regras |
| `skills/relatorio/SKILL.md`, `skills/relatorio/references/classificacao.md` | **Novos** |
| `skills/erros/SKILL.md` | **Novo** |
| `shared/motor-sessao.md` | Banner no encerramento; `erro_registrar` com os campos completos; referência à regra nova |
| `skills/cartoes/SKILL.md`, `skills/planejamento/SKILL.md`, `skills/planejamento/references/bosses.md` | Banner e campos completos do erro |
| `shared/formato-arquivos.md`, `shared/armazenamento.md` | Campos novos do caderno; pasta `relatorios/` |
| `CONTEXT.md` | Termos Relatório e Ponto forte / Ponto fraco |
| `manutencao/regras.test.mjs` | Cenários da classificação; tamanho dos banners |
| `README.md`, `.claude-plugin/plugin.json` | Comandos novos; versão `0.3.0` |

## 4. Verificação manual

- [ ] `/relatorio` mostra forte e fraco com a base de cada número e salva o arquivo; conteúdo com menos de 6 questões aparece como "dados insuficientes".
- [ ] `/relatorio` sem nenhum dado diz isso e sugere uma sessão, sem inventar números.
- [ ] `/erros` explica um item completo; num item antigo sem texto-base, avisa que falta o dado.
- [ ] Item com resposta certa gravada errada: `/erros` mostra a divergência em vez de escolher.
- [ ] Fim de sessão, de `/cartoes` e de boss mostram o banner da faixa certa.
