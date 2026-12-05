---
name: cartoes
description: "Cartões do dia do Level Up (cerca de 10 minutos): flashcards da revisão espaçada, uma questão no estilo ENEM corrigida na hora e um item de redação, para manter o streak; também exporta flashcards para o Anki. Use quando o aluno disser \"cartões do dia\", \"revisão rápida\", \"flashcards\", \"só tenho 10 minutos\", \"manter meu streak\", \"exportar para o Anki\" ou rodar /cartoes."
argument-hint: "[anki]"
---

# /cartoes

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Um bloco de **cerca de 10 minutos por dia** para manter o ritmo, mesmo em dias sem sessão completa. É a skill pensada para o celular.

Argumentos recebidos: `$ARGUMENTS`

Arquivos de apoio (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill):

- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura e gravação.
- `${CLAUDE_PLUGIN_ROOT}/shared/formato-arquivos.md`: formato de `revisoes.json` e do cartão do dia.
- `${CLAUDE_PLUGIN_ROOT}/shared/pontuacao.md`: XP e streak.
- `${CLAUDE_PLUGIN_ROOT}/shared/templates/anki.csv`: modelo da exportação.

## 1. Modo e perfil

1. Escolha o modo conforme `armazenamento.md`.
   - **Modo avulso** (sem pasta e sem servidor): avise uma vez que o progresso não será salvo, pergunte o ano escolar e 1 ou 2 disciplinas, e faça os cartões com conteúdo gerado na hora (passos 3 a 6, sem gravar nada e sem XP).
   - **Sem perfil**, mas com pasta: oriente a rodar `/configurar-level-up` (leva 3 minutos) ou ofereça fazer os cartões em modo avulso agora.
2. Com perfil, use o `nome` do aluno.

## 2. Já fez hoje?

Verifique se já existe o cartão de hoje (`material_ler` em `cartoes/AAAA-MM-DD.md`) **ou** uma atividade `cartoes` com a data de hoje no histórico.

- Se sim: mostre o cartão já feito (resumo dos resultados) e diga que o XP de hoje já foi contado. Ofereça revisar de novo **sem XP** ou fazer uma sessão de disciplina. **Não registre `cartoes` de novo.**

## 3. Montar o cartão do dia

**5 flashcards**, nesta ordem de prioridade, até completar 5:

1. Itens **vencidos** da fila de revisão (`revisoes_ler`: `status` ativo e `proxima` ≤ hoje), do mais atrasado para o mais recente.
2. Itens **abertos do caderno de erros** (`erros_ler`), transformados em flashcard (frente: a questão ou o conceito; verso: a resposta certa e a causa do erro).
3. **Assuntos novos do plano** em andamento (`material_ler` em `planos/`) ou, sem plano, das disciplinas de `foco.dificuldade`. Crie o flashcard e inclua na fila depois de respondido.

Se houver mais de 5 vencidos, use os 5 mais atrasados e diga quantos ficaram para amanhã.

**1 questão no estilo ENEM**, de uma disciplina de foco ou ligada a um assunto dos flashcards:

- De preferência uma questão **real** de prova anterior do ENEM, buscada na web, com **ano, dia e número e fonte (INEP)**. Se não conseguir buscar ou confirmar, crie uma e rotule como **"no estilo ENEM"**. Nunca atribua ao ENEM uma questão sem ano e fonte.

**Item de redação**:

- **Segunda-feira**: o **tema da semana** (um tema no formato do ENEM, escolhido como no `/redacao tema`; se houver plano ENEM, use o tema planejado). Grave o tema no cartão.
- **Outros dias**: um repertório sociocultural (com fonte) ou uma dica de uma competência, ligados ao tema da semana (procure o tema no cartão de segunda com `material_ler`; se não houver, escolha um tema e diga que é o da semana).

**Frase de incentivo** personalizada pelo nome e pelo streak atual (por exemplo, "Ana, são 6 dias seguidos. Amanhã você chega na semana completa!"). Sem exagero, tom de colega mais velho.

## 4. Conduzir os flashcards

- Mostre **um flashcard por vez**: primeiro só a frente. O aluno responde ou pensa.
- Depois mostre o verso e peça para ele marcar: **"acertei"**, **"quase"** ou **"errei"** (use opções clicáveis se a ferramenta de perguntas estiver disponível).
- Atualize o item com `revisoes_atualizar`:
  - **errei** → volta **amanhã** (`proxima` = hoje + 1, `etapa` = 0);
  - **quase** → volta em **3 dias** (`proxima` = hoje + 3, etapa mantida);
  - **acertei** → segue para o **próximo intervalo** (+7, +30); depois do último, o item fica `dominado`.
- Flashcard vindo do caderno de erros marcado "acertei": pergunte se ele quer dar o erro como resolvido; se sim, `erro_resolver` (+15 XP).
- Flashcard novo: inclua na fila com intervalos `[1, 7, 30]` e já aplique a resposta de hoje.

## 5. Questão e redação

- Mostre a questão e espere a resposta. Corrija na hora: certo → explique em uma frase por quê; errado → causa provável do erro e resolução curta, e registre no caderno de erros com `erro_registrar`.
- Mostre o item de redação (tema da semana, repertório ou dica). Não precisa de resposta.

## 6. Encerrar e registrar

1. Salve o cartão com `material_salvar` em `cartoes/AAAA-MM-DD.md`: flashcards com o resultado, questão com resposta e correção, item de redação e frase de incentivo.
2. `atividade_registrar` com `tipo: cartoes`, `xp: 20` (uma vez por dia). Se a questão foi respondida certa na 1ª, registre também `exercicio_1a` (+10); errada, `exercicio_revisado` (+2).
3. Mostre XP ganho, streak atualizado, nível e medalhas novas (`pontuacao.md`), e quantos cartões vencem amanhã.

Rodar de novo no mesmo dia mostra o cartão já feito, sem gerar XP extra (passo 2).

## `/cartoes anki`: exportar para o Anki

1. Leia a fila com `revisoes_ler` (todos os itens `ativo`; pergunte se o aluno quer incluir os `dominado`).
2. Escreva um CSV a partir de `shared/templates/anki.csv`: mantenha as linhas de cabeçalho que começam com `#` e troque a linha de exemplo por uma linha por flashcard: `"frente";"verso";"level-up <disciplina> <assunto-sem-espacos>"`.
   - Separador `;`. Cada campo entre aspas duplas; aspas dentro do texto viram `""`.
   - Quebras de linha dentro do verso: use `<br>` e troque `#html:false` por `#html:true`.
3. Salve com `material_salvar` como `cartoes/anki-AAAA-MM-DD.csv`.
4. Explique como importar: no **Anki do computador**, **Arquivo → Importar**, escolher o arquivo (o baralho "Level Up" é criado sozinho) e sincronizar com o AnkiWeb para revisar no celular (AnkiDroid ou AnkiMobile).
5. Exportar não dá XP. Lembre que a revisão no Anki não atualiza o streak do Level Up; o `/cartoes` sim.

## Entrega automática

O aluno pode criar uma tarefa agendada diária no app do Claude que roda `/cartoes` no horário escolhido. O passo a passo está no README do plugin. Se ele perguntar, explique em poucas linhas.
