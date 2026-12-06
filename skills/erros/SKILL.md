---
name: erros
description: "Revisa o caderno de erros do Level Up: para cada questão errada, mostra por que a resposta do aluno está errada e uma dica de como chegar à certa, sem inventar nada que não esteja gravado; depois oferece uma questão parecida para resolver o erro e ganhar XP. Use quando o aluno disser \"meus erros\", \"por que errei essa?\", \"explica meus erros\", \"revisar o caderno de erros\", \"o que eu errei em química\" ou rodar /erros."
argument-hint: "[disciplina | conteúdo]"
---

# /erros

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Volta às questões erradas com calma: **por que errou** e **uma dica** para chegar à resposta certa. A explicação em si não dá XP nem conta para o streak; tentar uma questão parecida conta para o streak, e acertá-la resolve o erro e dá XP (uma vez por erro).

Argumentos recebidos: `$ARGUMENTS`

Arquivos de apoio (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill):

- `${CLAUDE_PLUGIN_ROOT}/shared/sem-invencao.md`: **obrigatório**, sobretudo o §3 (questões).
- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura e gravação.
- `${CLAUDE_PLUGIN_ROOT}/shared/formato-arquivos.md`: formato do caderno de erros e das aulas.
- `${CLAUDE_PLUGIN_ROOT}/shared/pontuacao.md`: XP do erro resolvido.
- `${CLAUDE_PLUGIN_ROOT}/shared/comemoracao.md`: banner quando um erro é resolvido.
- `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md`: regras pedagógicas, privacidade e bem-estar.

## 1. Escolher os erros

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up`.
2. `erros_ler` com `Status: aberto`, filtrando pela disciplina ou pelo conteúdo do argumento.
3. **Caderno vazio** (ou sem itens no filtro): diga isso com tom positivo e sugira o próximo passo (`/cartoes` ou uma sessão). Se houver só itens resolvidos, ofereça revê-los sem XP.
4. Mostre a lista curta, do mais antigo para o mais recente: identificador, disciplina, assunto, data e causa provável. Pergunte quais o aluno quer ver: um, alguns ou "todos" (de 3 em 3). Use opções clicáveis se a ferramenta de perguntas estiver disponível.

## 2. Juntar os dados da questão

Para cada item escolhido, nesta ordem:

1. O próprio item: `Questão`, `Alternativas`, `Resposta do aluno`, `Resposta certa`, `Causa provável`, `Resolução`, `Fonte`.
2. Se faltar enunciado, alternativas ou resolução: a aula do mesmo dia e do mesmo conteúdo (`material_ler` em `aulas/<data>-<disciplina>-*.md`), seções "Exercícios" e "Gabarito comentado". Só use o trecho se ele for claramente a mesma questão (mesmo enunciado e mesma resposta do aluno).
3. Se ainda faltar algo de que a questão depende (texto-base, tabela, figura, alternativas de uma questão de múltipla escolha), **não reconstrua**. Diga: "Não tenho o texto completo desta questão, então não consigo explicar sem inventar." Mostre o que está gravado (assunto, resposta certa, causa provável) e siga para o passo 4 com uma questão nova parecida.

## 3. Explicar

Para cada item, neste formato:

```
❌ E-2026-03-02-01 · Matemática · MMC · básico
Questão: Qual é o MMC de 12 e 18?
Sua resposta: 6 · Resposta certa: 36

🔎 Por que 6 está errado
6 é o maior número que divide 12 e 18 (o MDC). O MMC é o menor número que é múltiplo dos dois, então tem de ser maior ou igual a 18.

💡 Dica para chegar lá
Liste os múltiplos de 18 (18, 36, 54…) e pare no primeiro que também é múltiplo de 12.
```

- **Por que está errada**: parta da `Causa provável` gravada (conta, conceito, interpretação, atenção), apresentada como "causa provável registrada", nunca como certeza, e mostre onde, na resposta do aluno, o raciocínio desviou. Se a causa não foi gravada, diga isso e explique só o que dá para ver comparando as duas respostas.
- **Dica**: um passo ou uma pergunta que leva à resposta certa, sem fazer a conta inteira. Quando não houver uma dica possível sem dar a resposta (por exemplo, uma data histórica para memorizar), diga isso e mostre de onde vem a resposta.
- **Resolução completa** só se o aluno pedir ("mostra a resolução"). Use a `Resolução` gravada; sem ela, resolva passo a passo a partir do enunciado gravado.
- **Divergência**: se a sua resolução não chega à `Resposta certa` gravada, siga `sem-invencao.md`, §3: mostre as duas, diga onde diverge e peça para conferir no material de origem. Não troque a resposta do caderno.
- Pergunte se ficou claro antes de passar ao próximo item.

## 4. Resolver o erro (opcional)

Depois da explicação, ofereça: "Quer tentar uma questão parecida? Se acertar, o erro sai do caderno e você ganha XP."

- Crie uma questão **nova** do mesmo conteúdo e da mesma dificuldade do item, rotulada (`[Básico]`, `[Intermediário]`, `[Avançado]` ou `[ENEM]`) e marcada como **nova** ("questão parecida, criada agora"). Questão real de prova só com ano e fonte da busca.
- Uma tentativa, sem dica (a dica já foi dada na explicação).
- **Acertou**: `erro_resolver` com o identificador. O XP é o de 1ª tentativa da dificuldade original, uma vez por erro (`pontuacao.md`). Mostre o banner da faixa 100% de `comemoracao.md` com a linha extra de erro resolvido.
- **Errou**: o item continua aberto. Mostre a resolução da questão nova e sugira voltar a ele nos `/cartoes`. Não registre um erro novo para a questão parecida.

## 5. Encerrar

1. **Streak**: só se o aluno tentou **pelo menos uma questão parecida** (§4), acertando ou não, faça `atividade_registrar` com a data de hoje em `dias_ativos` (sem XP de presença). Só ler explicações não conta como dia ativo; se o streak estiver em risco, sugira os `/cartoes`. Os XP de erro resolvido já foram registrados pelo `erro_resolver`. A questão parecida **não** entra em `acertos`.
2. Mostre quantos itens foram vistos, quantos foram resolvidos e quantos seguem abertos.
3. Próximo passo em uma frase, com o comando pronto: o conteúdo com mais erros abertos (`/<disciplina> <assunto> 30 min`) ou `/relatorio <disciplina>`.

## Regras

- Ensinar, não só corrigir: tom de colega mais velho, sem culpa. Erro é informação.
- Não mude a `Causa provável`, a `Resposta certa` nem o enunciado de um item. Se o aluno discordar, peça que ele confira no material de origem; se a fonte mostrar outra resposta, diga isso com clareza e siga para uma questão parecida (§4), sem reescrever o item.
- Privacidade e bem-estar: `motor-sessao.md`.
