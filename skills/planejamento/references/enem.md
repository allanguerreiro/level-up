# Plano ENEM

Para os objetivos **ENEM** e **Simulado ENEM** (e para o plano anual do 3º ano). Cada bloco de assuntos prioritários vira uma **etapa** com meta de XP e mini-boss; o boss final é um mini-simulado ENEM por área (ver a skill e `references/bosses.md`).

## Entradas

1. **Data da prova**: pesquise na web a data oficial do próximo ENEM no site do INEP (gov.br/inep, edital ou cronograma). Mostre as datas e a fonte e **confirme com o aluno**. Se o edital ainda não saiu, use a data prevista com o aviso "data ainda não oficial" e peça para ele rodar o plano de novo quando o edital sair. Grave em `enem.data_prova` com `perfil_salvar`.
2. **Língua estrangeira**: `enem.lingua`. Se faltar, pergunte. O plano inclui **só** a língua escolhida.
3. **Objetivo**: `objetivo.curso` e `objetivo.nota_meta`. Se houver curso, pesquise os **pesos por área** mais comuns para esse curso no SISU (por exemplo, Medicina costuma pesar mais Natureza e Redação; Engenharia, Matemática e Natureza; Direito, Humanas, Linguagens e Redação), cite a fonte e use para distribuir o tempo.
4. Perfil: tempo diário, dias, `foco.dificuldade`, proficiência por disciplina, provas da escola, caderno de erros.

## Áreas e disciplinas

| Área do ENEM | Questões | Disciplinas do Level Up |
| --- | --- | --- |
| Linguagens, Códigos e suas Tecnologias | 45 (5 de língua estrangeira) | `/portugues` (com Literatura), `/ingles` ou `/espanhol` |
| Ciências Humanas e suas Tecnologias | 45 | `/historia`, `/geografia`, `/filosofia`, `/sociologia` |
| Ciências da Natureza e suas Tecnologias | 45 | `/fisica`, `/quimica`, `/biologia` |
| Matemática e suas Tecnologias | 45 | `/matematica` |
| Redação | 1 texto | `/redacao` |

Confirme na busca a estrutura vigente (número de questões e divisão em 2 dias) no edital do ano.

## Distribuição do tempo

1. Tempo semanal = `tempo.diario_min` × número de dias em `tempo.dias` (no máximo 4 h por dia e pelo menos 1 dia livre).
2. Reserve: **~20%** para revisão espaçada (incluindo os `/cartoes` diários), **1 redação por semana** (~90 min: tema, escrita e correção) e, nas semanas de simulado, o tempo do simulado.
3. Divida o restante entre as 4 áreas com pesos: base 1 para cada área; +1 para área com disciplina em `foco.dificuldade`; +1 para área de peso alto no curso desejado; +0,5 para área com muitos erros abertos. Dentro de cada área, divida entre as disciplinas pelo mesmo critério.
4. Intercale disciplinas: nunca mais de 2 sessões seguidas da mesma disciplina.
5. Se houver provas da escola no período, concilie: nas 2 semanas antes de cada semana de provas, até metade do tempo vai para o conteúdo da escola (intensivos), sem abandonar a redação semanal e os cartões.

## Fases

Calcule as semanas entre hoje e a prova e divida:

| Fase | Duração | Foco |
| --- | --- | --- |
| **Base** | ~50% das semanas | Conteúdo: sessões de disciplina com explicação, priorizando os assuntos que mais caem e as dificuldades |
| **Aprofundamento** | ~30% | Questões: sessões com mais exercícios no estilo ENEM e questões reais de provas anteriores (com ano e fonte) |
| **Reta final** | ~20% (no mínimo as 3 últimas semanas) | Simulados e revisão: caderno de erros, flashcards, redações; nada de conteúdo novo na última semana |

Com menos de 8 semanas até a prova, pule a fase de base (faça só revisão dirigida das dificuldades) e diga isso ao aluno. Com mais de 40 semanas, a fase de base pode seguir a ordem do material da escola (`escola.material`).

## Simulados

- **Simulado cronometrado a cada 2 a 4 semanas** (a cada 4 na fase de base, a cada 2 no aprofundamento e na reta final).
- Ritmo de **~3 minutos por questão**. Um simulado completo de um dia do ENEM tem 90 questões (a prova real dá 5h30 no 1º dia, com a redação, e 5h no 2º dia): se o tempo diário do aluno não permite, faça simulados por área (45 questões, ~2h15) em dias diferentes, ou simulados reduzidos (20 a 30 questões).
- Use provas anteriores reais do INEP sempre que possível, informando ano e caderno.
- O simulado é registrado como `simulado` (10 XP por acerto, sem bônus), com a linha em `simulados`. Os simulados do calendário são diferentes do boss final: o boss final só é liberado quando todos os mini-bosses forem vencidos.

## Rotina

- **Cartões diários** (`/cartoes`) ativados: 10 min todos os dias de estudo. Sugira a tarefa agendada (README).
- **Uma redação por semana**: tema na segunda-feira (o `/cartoes` de segunda traz o tema da semana), escrita até quinta, correção com `/redacao corrigir`.
- **Check-in semanal** (`/checkin`) no domingo ou no último dia de estudo da semana.

## Saída

`material_salvar` em `planos/enem-AAAA-MM-DD.md` (data do 1º dia da prova), com o front matter do plano (`objetivo: enem`, `formato: enem`) e:

1. Data da prova (com fonte), meta de nota, pesos por área (com fonte).
2. Linha do tempo das fases com as datas de início e fim e as datas dos simulados.
3. Distribuição semanal de tempo por área e disciplina (tabela).
4. **A primeira semana detalhada**, dia a dia, com os comandos prontos. As semanas seguintes são geradas no `/checkin` ou com `/planejamento semanal`, seguindo este plano.
5. Lista de assuntos prioritários por área (os que mais caem + dificuldades do aluno), agrupados nas etapas, com meta de XP e mini-boss de cada uma.

Ofereça exportar a agenda `.ics` da primeira semana e das datas de simulado.
