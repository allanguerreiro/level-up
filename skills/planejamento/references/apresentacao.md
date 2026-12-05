# Apresentação de trabalho

Para o objetivo `apresentacao`. Não tem questões objetivas: o XP vem de **entregas avaliadas por rubrica** e da **Banca**, que é o boss final. Regras de XP em `shared/pontuacao.md`, §6.5.

## Entradas

- Tema, disciplina e data da apresentação.
- Duração da fala (por exemplo, 10 min) e formato (individual ou em grupo, com ou sem slides).
- Se for em grupo: qual é a parte do aluno. O Level Up treina **a parte dele**.

## Etapas

| Etapa | `id` | O que o aluno entrega | Critérios (0 a 2 cada) |
| --- | --- | --- | --- |
| 1. Roteiro | `roteiro` | Estrutura (abertura, desenvolvimento, fechamento) e os argumentos principais | estrutura, argumentação, fontes, adequação ao tempo |
| 2. Material de apoio | `material` | Texto dos slides ou do cartaz, ou a descrição do que vai mostrar | clareza, síntese, apoio visual, correção |
| 3. Ensaio cronometrado | `ensaio` | O texto falado, escrito ou transcrito, com o tempo que levou | tempo, clareza, cobertura, segurança |
| Final. Banca | `final` | Respostas a 5 a 8 perguntas difíceis | cada resposta de 0 a 2 |

Notas da rubrica: **0** = ausente ou com erro grave; **1** = parcial; **2** = atende bem.

- Distribua as etapas no calendário até a data da apresentação, deixando o ensaio para os últimos dias e a Banca para a véspera ou o dia anterior.
- Front matter: etapas com `tipo: entrega`, `meta_pontos: 6`, `meta_xp: 30` e `avaliacoes: []`; a etapa `final` com `perguntas` (5 a 8) e `boss`. `meta_xp` do plano: **90**.

## Avaliar uma entrega

1. Peça a entrega da etapa. **Não faça o trabalho pelo aluno**: comente, pergunte e sugira trechos pontuais, como no `/redacao corrigir`.
2. Dê os 4 critérios de 0 a 2, cada um com uma frase de justificativa e uma sugestão concreta.
3. Some os pontos. XP = pontos × 5.
4. **Reavaliação:** se a etapa já tinha avaliação, vale a melhor. Registre só a diferença em relação à melhor anterior (0 se não melhorou).
5. `atividade_registrar` com `tipo: entrega`, `plano`, `etapa`, `pontos` e `xp` (a diferença); acrescente a avaliação em `avaliacoes` com `plano_atualizar`.
6. Meta da entrega: 6 de 8 pontos. Quando as três entregas atingem a meta, a Banca fica `liberado`.

## Banca

1. Siga as seções 1 e 2 de `references/bosses.md` (liberação, tentativa no mesmo dia, nome no tema da classe).
2. Faça de 5 a 8 perguntas difíceis sobre o tema, do tipo que um professor faria: pontos fracos do argumento, definições, fontes, consequências, "e se…". Uma por vez, sem dica.
3. Avalie cada resposta de 0 a 2 só no fim, com uma frase de comentário.
4. Vitória com 70% ou mais dos pontos possíveis (por exemplo, 9 de 12). XP na primeira vitória = pontos × 10. Derrota segue a seção 5 de `references/bosses.md`.
5. Preparado = 90 XP de meta atingidos e Banca vencida.

## Dica final

No fim, entregue um checklist do dia: chegar cedo, testar o material, tempo de cada parte, a primeira frase decorada, água por perto.
