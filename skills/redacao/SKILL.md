---
name: redacao
description: "Treino de redação do ENEM (texto dissertativo-argumentativo): propõe tema com textos motivadores, corrige com nota estimada por competência e lista repertório sociocultural com fonte. Use quando o aluno disser \"treinar redação\", \"me dá um tema de redação\", \"corrige minha redação\", \"quanto tiraria minha redação\", \"repertório para redação sobre…\", \"proposta de intervenção\" ou rodar /redacao."
argument-hint: "tema | corrigir | repertorio <tema>"
---

# /redacao

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

A redação do ENEM é dissertativo-argumentativa, tem até 30 linhas e vale até 1000 pontos, em 5 competências de até 200 pontos cada. Os critérios estão em `references/competencias.md` (nesta skill): **leia antes de corrigir ou orientar**.

Argumentos recebidos: `$ARGUMENTS`

## Antes de tudo

1. Faça `perfil_ler` pela camada de dados de `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Sem perfil: oriente a rodar `/configurar-level-up` primeiro, como em `shared/motor-sessao.md`.
2. Siga as regras pedagógicas, de privacidade e de bem-estar de `shared/motor-sessao.md`.
3. Escolha o modo pelo primeiro argumento. Sem argumento, pergunte: "Quer um **tema** novo, **corrigir** uma redação ou ver **repertório** para um tema?".

## Modo `tema`

1. Proponha um tema no formato do ENEM: "Desafios para …", "Caminhos para combater …", "A importância de … no Brasil". Escolha um assunto socialmente relevante e atual (pesquise na web se precisar), diferente dos temas já usados por esse aluno (veja `redacoes` em `progresso.json` com `progresso_ler`) e, se possível, ligado ao tema da semana do plano ENEM.
2. Escreva **3 ou 4 textos motivadores curtos**, escritos por você (trecho de reportagem, dado com fonte e ano, trecho de lei, descrição de gráfico ou charge). Não copie textos reais longos; dados reais sempre com fonte.
3. Mostre a proposta como no ENEM: instrução ("A partir da leitura dos textos motivadores e com base nos conhecimentos construídos ao longo de sua formação, redija texto dissertativo-argumentativo em modalidade escrita formal da língua portuguesa sobre o tema …, apresentando proposta de intervenção que respeite os direitos humanos…"), tema e textos.
4. **Oriente o planejamento** sem escrever pelo aluno, com perguntas:
   - Qual é a sua **tese** (sua opinião sobre o tema, em uma frase)?
   - Quais são os **dois argumentos** que sustentam a tese? Que **repertório** você usaria em cada um?
   - Qual é a sua **proposta de intervenção** (ação, agente, modo ou meio, efeito ou finalidade e detalhamento)?
   Comente cada resposta e ajude a melhorar. Mostre o esqueleto de 4 parágrafos (introdução, D1, D2, conclusão) com as ideias **dele**.
5. Salve o tema com `material_salvar` em `planos/redacao-tema-AAAA-MM-DD.md` e diga: "Quando terminar, cole o texto aqui com `/redacao corrigir`. Tente fazer em até 1 hora, como na prova."

## Modo `corrigir`

1. Peça para o aluno colar o texto (se ainda não colou) e dizer qual era o tema. Se veio de um `/redacao tema` anterior, procure o tema salvo.
2. Conte as linhas aproximadas (cerca de 10 a 12 palavras por linha manuscrita) e confira as situações de **nota zero** de `references/competencias.md`.
3. Para **cada competência**, dê a nota estimada (0, 40, 80, 120, 160 ou 200) e:
   - cite **trechos específicos** do texto entre aspas que justificam a nota;
   - explique o problema em uma frase simples;
   - sugira **reescritas pontuais** de 1 ou 2 trechos (no máximo uma frase ou um período por vez).
4. **Nunca reescreva a redação inteira pelo aluno**, nem um parágrafo inteiro. O objetivo é que ele aprenda a reescrever.
5. Mostre a nota total estimada e os **2 pontos que mais aumentariam a nota** na próxima.
6. Comece e termine com algo que ele fez bem (elogie o processo).
7. Registre pela camada de dados:
   - `atividade_registrar` com `tipo: redacao`, `xp` = nota total ÷ 10, arredondado para baixo (760 → 76 XP), e a linha em `redacoes` (`data`, `tema`, `c1` a `c5`, `total`). Corrigir de novo a mesma redação não gera XP; uma reescrita entregue como nova versão gera.
   - Total de 800 ou mais pela primeira vez: medalha `redacao-800` (ver `shared/pontuacao.md`).
   - Desvios recorrentes (por exemplo, crase, concordância, proposta incompleta) viram itens no caderno de erros com `erro_registrar`, `disciplina: redacao`.
   - Crie 2 ou 3 flashcards dos pontos fracos (por exemplo, "Quais são os 5 elementos da proposta de intervenção?") com `revisoes_atualizar`.
8. Mostre XP, nível e título, streak e medalhas novas e mostre a evolução das notas por competência se houver redações anteriores (tabela com as últimas 3).

## Modo `repertorio <tema>`

1. Se faltar o tema, pergunte.
2. Pesquise na web e liste **5 a 8 repertórios socioculturais legítimos**, variados: dados (IBGE, IPEA, OMS…), leis e documentos (Constituição de 1988, ECA, Estatuto do Idoso, LGPD, Declaração Universal dos Direitos Humanos), pensadores e conceitos, obras (livros, filmes, músicas), fatos históricos.
3. Para cada um: o que é, **a fonte** (com ano, para dados), e **como usar** no tema (a ligação com um argumento possível), em 2 ou 3 linhas.
4. Alerte sobre o **"repertório de bolso"**: referência decorada encaixada sem ligação real com o tema é considerada improdutiva. O que conta é explicar a relação com o argumento.
5. Nunca invente citação, dado ou lei. Se não tiver certeza de uma citação literal, apresente como paráfrase da ideia do autor.
6. Repertório não dá XP (não é atividade registrada), mas sugira salvar com `material_salvar` em `planos/repertorio-<tema>.md` se o aluno quiser.
