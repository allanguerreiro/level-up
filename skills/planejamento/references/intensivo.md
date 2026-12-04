# Plano intensivo para prova

Para `/planejamento intensivo <disciplina> <dias> <conteúdo>`.

Exemplo: `/planejamento intensivo quimica 5 estequiometria, balanceamento` → prova de Química daqui a 5 dias, conteúdos estequiometria e balanceamento.

## Entradas

- **Disciplina**: o identificador (`quimica`, `matematica`…). Aceite com acento ou maiúscula e normalize.
- **Dias**: dias de estudo até a prova, sem contar o dia da prova. Se o aluno der uma data, calcule os dias a partir de hoje.
- **Conteúdo**: lista separada por vírgula.
- Faltou algo: pergunte só o que faltou.
- Tempo por dia: `tempo.diario_min` do perfil. Num intensivo, o aluno pode querer mais: pergunte "Quer usar seus 60 min de sempre ou um pouco mais nesses dias?" e respeite o limite de 4 h por dia.
- Nos dias intensivos, considere todos os dias até a prova, mesmo fora de `tempo.dias`, mas pergunte se o aluno pode estudar nesses dias e respeite se ele disser que não.

## Passo 1: blocos e pesos

1. Divida o conteúdo em **blocos** de estudo (um assunto grande pode virar 2 blocos: por exemplo, "estequiometria: mol e massa molar" e "estequiometria: cálculos com rendimento e pureza"). Pesquise o conteúdo típico do ano escolar se precisar.
2. Dê um **peso** de 1 a 3 a cada bloco, somando:
   - dificuldade do aluno (disciplina em `foco.dificuldade`, nível baixo em `nivel_por_disciplina`, erros abertos sobre o assunto no caderno de erros): +1;
   - quanto costuma cair (assunto central do bimestre ou muito cobrado): +1;
   - pré-requisito de outros blocos (por exemplo, balanceamento antes de estequiometria): +1, e estude esse bloco primeiro.
3. Mostre a lista de blocos com o peso em uma tabela curta.

## Passo 2: distribuir os dias

Com `N` dias:

| Dia | Conteúdo |
| --- | --- |
| 1 a N − 2 | Blocos de conteúdo, do pré-requisito para o mais avançado, **intercalando assunto novo e revisão**: cada dia começa com ~20% do tempo revisando o bloco do dia anterior (questões rápidas), e depois o bloco novo. Blocos de peso maior ganham mais tempo ou um dia inteiro |
| N − 1 (penúltimo) | **Simulado** com questões de **todos os blocos**, cronometrado (~3 min por questão estilo prova), seguido da correção |
| N (último) | **Revisão leve**: erros do simulado e do caderno de erros desta disciplina, resumo e flashcards. **Sem conteúdo novo.** Terminar cedo e dormir bem |

Casos de poucos dias:

- **N = 2**: dia 1 com todos os blocos priorizados + mini-simulado no fim; dia 2 revisão leve.
- **N = 1**: um único dia com os blocos mais importantes em formato de revisão + 5 questões, e um aviso honesto.
- **N = 3**: dia 1 conteúdo, dia 2 simulado, dia 3 revisão leve.

## Passo 3: cabe no tempo?

Estime o tempo de cada bloco (conteúdo novo ~30 a 45 min para o nível do aluno; revisão de base ~15 a 20 min). Se a soma passar do tempo disponível nos dias de conteúdo:

- diga isso **com clareza**: "Em 3 dias de conteúdo não dá para ver tudo com calma.";
- **priorize o que mais cai** e o que o aluno mais erra;
- liste o que ficou de fora e sugira uma forma rápida de cobrir (resumo, flashcards, 5 questões).

Nunca passe de 4 h de estudo por dia.

## Passo 4: comandos prontos

Cada dia do plano vira um **comando pronto para copiar**, no formato da skill da disciplina:

```
Dia 1 (qua, 11/03) · 60 min
/quimica Balanceamento de equações 1 hora

Dia 2 (qui, 12/03) · 60 min
/quimica Revisão de balanceamento, Estequiometria: mol e massa molar 1 hora

Dia 3 (sex, 13/03) · 60 min
/quimica Revisão de mol, Estequiometria: rendimento e pureza 1 hora

Dia 4 (sáb, 14/03) · 60 min · SIMULADO
/quimica Simulado: balanceamento e estequiometria 1 hora

Dia 5 (dom, 15/03) · 40 min · REVISÃO LEVE
/quimica Revisão dos erros do simulado e do caderno de erros 40 min
```

No dia do simulado, a sessão da disciplina deve funcionar como simulado: questões de todos os blocos, sem explicação antes, cronometradas, com correção no fim. Ao concluir, registrar `simulado` (+100, e +50 se superar o percentual do simulado anterior da mesma disciplina) em vez de `sessao`.

## Passo 5: salvar

`material_salvar` em `planos/intensivo-<disciplina>-AAAA-MM-DD.md` (data da prova), com: data da prova, blocos e pesos, tabela de dias com tempo e comando, o que ficou de fora e dicas para o dia da prova. Ofereça exportar a agenda `.ics`.
