# Level Up

Plugin de estudos do ensino médio e do ENEM que roda localmente no agente do aluno e gamifica o aprendizado demonstrado.

## Linguagem

### Progressão

**Nível**:
Patamar de progressão do aluno, derivado do XP total pela curva de níveis; começa em 1 e não tem máximo.
_Evitar_: rank, nível do aluno (quando se quer dizer proficiência)

**Dificuldade**:
Grau de exigência de uma questão: básico, intermediário, avançado ou ENEM. É ela, e não a proficiência do aluno, que define o XP da questão.
_Evitar_: nível da questão

**Proficiência**:
Quanto o aluno domina uma disciplina ou um conteúdo, na mesma escala da dificuldade (básico, intermediário, avançado, ENEM).
_Evitar_: nível do aluno, nível no conteúdo

**Classe**:
Arquétipo temático escolhido pelo aluno que dá nome aos títulos e aos bosses; é puramente cosmética e pode ser trocada a qualquer momento.
_Evitar_: personagem, avatar

**Título**:
Nome que a classe dá a uma faixa de níveis.
_Evitar_: patente, cargo

**Erro resolvido**:
Questão errada nas duas tentativas que o aluno depois acerta numa revisão; rende XP uma única vez.
_Evitar_: erro corrigido, revisão

**Ponto forte**:
Conteúdo com acerto de 75% ou mais em pelo menos 6 questões; **ponto fraco**, abaixo de 50%. Abaixo de 6 questões não há classificação. É uma medida **por conteúdo**, no relatório; não muda a proficiência, que é **por disciplina** e tem regra própria (sugestão de subir ou descer de grau).
_Evitar_: matéria boa, matéria ruim, dificuldade (dificuldade é da questão)

**Teste**:
Conjunto de questões feitas de uma vez e registradas juntas em `acertos` com o mesmo identificador `sessao`: os exercícios de uma sessão de disciplina, a questão do dia dos cartões ou um boss.
_Evitar_: prova (prova é da escola), avaliação

**Relatório**:
Diagnóstico por disciplina, gerado pelo `/relatorio` só com os dados gravados do aluno, que fica salvo na pasta de estudos.
_Evitar_: boletim, avaliação, placar (placar é a visão de XP e nível)

**Medalha**:
Conquista registrada uma única vez, com data, que não rende XP.
_Evitar_: troféu, badge, conquista

### Planejamento

**Conteúdo**:
Assunto de uma disciplina com identificador próprio, a unidade que liga questões do histórico às etapas de um plano.
_Evitar_: tópico, matéria (matéria é a disciplina)

**Plano**:
Calendário de estudo voltado a um objetivo com data alvo, dividido em etapas e com meta de XP.
_Evitar_: cronograma, roteiro

**Objetivo**:
Aquilo para que o plano existe: prova, simulado da escola, ENEM, simulado ENEM, apresentação de trabalho ou outro.
_Evitar_: tipo de plano, modo (modo é o formato de calendário)

**Etapa**:
Bloco de conteúdos de um plano, com meta de XP própria e um mini-boss no fim; na apresentação de trabalho, cada etapa é uma entrega.
_Evitar_: fase, módulo

**Entrega**:
Produto de uma etapa da apresentação de trabalho (roteiro, material de apoio, ensaio), avaliado por rubrica.
_Evitar_: tarefa, trabalho

**Meta de XP**:
XP que o aluno precisa somar nos conteúdos de uma etapa ou de um plano; é uma visão do mesmo XP que conta para o nível, e um mesmo XP pode contar para vários planos.
_Evitar_: orçamento de XP, XP do plano (como se fosse um saldo separado)

**Boss**:
Desafio sem ajuda que encerra uma etapa (mini-boss) ou o plano (boss final); vencê-lo pela primeira vez rende XP em dobro.
_Evitar_: prova final, chefe, desafio

**Preparado**:
Estado do aluno em relação a um plano quando atinge toda a meta de XP e vence o boss final.
_Evitar_: pronto, aprovado, concluído

**Expirado**:
Estado de um plano cuja data alvo passou sem que o aluno ficasse preparado.
_Evitar_: vencido (vencer é do boss), fracassado, concluído
