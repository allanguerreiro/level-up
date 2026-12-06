# Classificação do relatório

Regra fixa do `/relatorio`, para que os mesmos dados deem sempre o mesmo relatório. Faça as contas com números inteiros, na ordem abaixo. Porcentagem = `certas × 100 ÷ total`, arredondada **para baixo**.

## 1. Dados de cada conta

| Conta | De onde vem |
| --- | --- |
| Acerto da disciplina | Linhas de `acertos` do período com `origem` `sessao`, `cartoes` ou `boss`, **e** as linhas sem `origem` (anteriores à 0.3.1): soma de `certas` e de `total` |
| Acerto por conteúdo | Só as linhas com `origem` `sessao`, `cartoes` ou `boss`, somadas por `conteudo`. Linhas sem `origem` **não** entram: eram uma por sessão e podem misturar assuntos |
| Acerto na 1ª tentativa | Linhas `questao` do `historico` do período (não discursivas): soma de `quantidade` com `tentativa: 1` ÷ soma de `quantidade` com `tentativa` 1 ou 2 |
| Causas dos erros | Itens do caderno de erros do período (abertos e resolvidos), pela palavra inicial da `Causa provável` |

Não entram: linhas com `origem: simulado` (sem disciplina; o relatório as lista à parte) e a questão parecida do `/erros` (que não é gravada em `acertos`).

A causa é a **causa provável registrada** na correção, um palpite do agente na hora, e não um fato. No relatório, escreva sempre "causa provável registrada" (ou "pelas causas registradas") e nunca afirme a causa como certeza.
| Erros abertos | Itens com `Status: aberto`, de qualquer data |

Período: tudo (padrão), as últimas N semanas (de hoje − 7 × N + 1 até hoje) ou desde uma data que o aluno disser.

## 2. Ponto forte, ponto fraco

Por conteúdo:

1. **Amostra mínima: 6 questões** (`total` ≥ 6). Abaixo disso, o conteúdo fica como **dados insuficientes**, com "faltam N questões".
2. **Forte**: acerto ≥ 75%.
3. **Fraco**: acerto < 50%.
4. **Em desenvolvimento**: entre os dois.

Compare com inteiros, sem arredondar: forte se `certas × 100 ≥ total × 75`; fraco se `certas × 100 < total × 50`.

## 3. Tendência da disciplina

Só com **2 ou mais testes** da disciplina no período; senão, "sem tendência ainda". Um teste é o conjunto de linhas com o mesmo `sessao`; cada linha sem `origem` é um teste.

1. Some as linhas de cada teste e ordene os testes por data. **Mesma data**: na ordem em que as linhas do teste aparecem pela primeira vez em `acertos` (as linhas são sempre acrescentadas no fim, então a ordem do arquivo é a ordem em que os testes foram feitos).
2. **Metade anterior** = os primeiros `n ÷ 2` testes (arredondado para baixo); **metade recente** = os demais.
3. Calcule a porcentagem de cada metade.
4. Recente − anterior ≥ 10 pontos: **subindo ↑**; ≤ −10: **caindo ↓**; entre os dois: **estável →**.

## 4. Acerto na 1ª tentativa

Só com **6 ou mais questões acertadas** na disciplina no período. Abaixo de 60%: vira ação no §5 (o aluno chega à resposta, mas precisa da dica).

## 5. O que melhorar

No máximo **3 ações por disciplina**, nesta ordem de prioridade, cada uma com o dado que a motivou e um comando pronto:

1. **Conteúdo fraco** (o de menor acerto primeiro; um por ação): `/<disciplina> <assunto> 40 min`.
2. **Causa predominante** dos erros, pelas causas prováveis registradas: a causa com mais itens, se tiver **2 ou mais** itens e mais que qualquer outra (empate: não há predominante).

   | Causa | Ação |
   | --- | --- |
   | conceito | Rever a explicação antes de novos exercícios: `/<disciplina> <assunto do erro mais recente> 40 min` |
   | conta | Treinar o cálculo com exercícios curtos e conferir cada passo: `/<disciplina> <assunto> 30 min` pedindo "só exercícios" |
   | interpretação | Questões com texto e contexto, grifando o que o enunciado pede: `/cartoes` (questão do dia) ou `/<disciplina> <assunto> 30 min` no estilo ENEM |
   | atenção | Reler a pergunta e conferir a resposta antes de enviar; revisar os erros com `/erros <disciplina>` |

3. **1ª tentativa abaixo de 60%** (§4): rever os exemplos resolvidos da última aula antes dos exercícios.
4. **Erros abertos** (1 ou mais): `/erros <disciplina>`.
5. **Tendência caindo**: retomar a disciplina na semana, com `/planejamento semanal` ou no `/checkin`.

Sem nenhuma dessas condições, não invente ação: diga "nenhum ponto de atenção pelos dados de agora" e sugira manter o ritmo.

## 6. Cenários de conta fechada

Nos cenários A e B, todas as linhas têm `origem: sessao` e uma linha por sessão, salvo indicação.

### Cenário A: Química no mês

`acertos` de `quimica` no período:

| Data | Conteúdo | Certas | Total |
| --- | --- | --- | --- |
| 2026-11-02 | quimica/mol | 2 | 6 |
| 2026-11-03 | quimica/solucoes | 7 | 8 |
| 2026-11-09 | quimica/mol | 2 | 4 |
| 2026-11-16 | quimica/solucoes | 5 | 6 |
| 2026-11-20 | quimica/estequiometria | 3 | 5 |
| 2026-11-23 | quimica/ligacoes | 5 | 8 |

- Mol: 4 de 10 = **40%** → **fraco**.
- Soluções: 12 de 14 = **85%** → **forte**.
- Ligações: 5 de 8 = **62%** → **em desenvolvimento**.
- Estequiometria: 3 de 5 → **dados insuficientes** (falta 1 questão).
- Disciplina: 24 de 37 = **64%**.
- Tendência: metade anterior (02, 03 e 09/11) 11 de 18 = **61%**; metade recente (16, 20 e 23/11) 13 de 19 = **68%**; diferença de 7 pontos → **estável →**.
- `historico`: 17 questões acertadas na 1ª tentativa e 7 na 2ª → **70%** na 1ª (não vira ação).
- Caderno de erros do período: conceito 3, conta 1 → causa provável predominante **conceito**. Erros abertos: 2.
- Ações, na ordem: `/quimica Mol 40 min` (fraco); rever a explicação de Mol (conceito); `/erros quimica` (erros abertos).

### Cenário B: tendência subindo e empate de causas

`acertos` de `matematica`: 2026-11-04 3 de 10, 2026-11-11 4 de 10, 2026-11-18 8 de 10, 2026-11-25 9 de 10.

- Metade anterior: 7 de 20 = **35%**; metade recente: 17 de 20 = **85%**; diferença de 50 pontos → **subindo ↑**.
- Caderno: conta 2, atenção 2 → **empate**, sem causa predominante.
- `historico`: 13 na 1ª e 11 na 2ª → **54%** na 1ª → ação "rever os exemplos resolvidos".

### Cenário C: linhas antigas e sessão com dois conteúdos

`acertos` de `fisica`:

| Data | Origem | Sessão | Conteúdo | Certas | Total |
| --- | --- | --- | --- | --- | --- |
| 2026-11-05 | (sem) | (sem) | fisica/cinematica | 6 | 10 |
| 2026-12-02 | sessao | 2026-12-02-fisica-cinematica-e-mais-1 | fisica/cinematica | 5 | 6 |
| 2026-12-02 | sessao | 2026-12-02-fisica-cinematica-e-mais-1 | fisica/leis-de-newton | 1 | 4 |
| 2026-12-03 | cartoes | cartoes-2026-12-03 | fisica/leis-de-newton | 1 | 1 |
| 2026-12-04 | boss | boss-prova-fisica-2026-12-10-e1-2026-12-04 | fisica/leis-de-newton | 1 | 2 |

- Disciplina (todas as linhas): 14 de 23 = **60%**.
- Cinemática: só a linha com `origem`, 5 de 6 = **83%** → **forte** (a linha antiga de 6 de 10 fica de fora).
- Leis de Newton: 3 de 7 = **42%** → **fraco**.
- Tendência: 4 testes (a linha antiga, a sessão de 02/12 com as duas linhas somadas, os cartões e o boss). Metade anterior 12 de 20 = **60%**; metade recente 2 de 3 = **66%**; diferença de 6 pontos → **estável →**.

### Cenário D: três testes no mesmo dia

`acertos` de `quimica`, na ordem do arquivo:

| Data | Origem | Sessão | Certas | Total |
| --- | --- | --- | --- | --- |
| 2026-12-01 | sessao | 2026-12-01-quimica-mol | 2 | 10 |
| 2026-12-06 | boss | boss-prova-quimica-2026-12-12-e1-2026-12-06 | 0 | 5 |
| 2026-12-06 | sessao | 2026-12-06-quimica-mol | 9 | 10 |
| 2026-12-06 | cartoes | cartoes-2026-12-06 | 1 | 1 |

- 4 testes; os três de 06/12 ficam na ordem do arquivo: boss, sessão, cartões.
- Metade anterior (sessão de 01/12 e boss) 2 de 15 = **13%**; metade recente (sessão e cartões de 06/12) 10 de 11 = **90%**; diferença de 77 pontos → **subindo ↑**.
- Em outra ordem (sessão de 06/12 antes do boss), a metade recente seria 1 de 6 e a tendência sairia **caindo**: por isso a ordem do arquivo é a regra.
