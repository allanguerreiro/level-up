# Motor de sessão das disciplinas

Fluxo comum de toda skill de disciplina (`/matematica`, `/portugues`, `/fisica` etc.). O `SKILL.md` de cada disciplina manda seguir este arquivo e acrescenta só as particularidades da matéria.

Arquivos de apoio, na mesma pasta `shared/`:

- `armazenamento.md`: como ler e gravar dados (obrigatório; nenhuma leitura ou gravação fora dele).
- `pontuacao.md`: regras de XP, streak, níveis e medalhas.
- `formato-arquivos.md`: formato do perfil, do progresso, do caderno de erros e da fila de revisão.
- `fontes-confiaveis.md`: fontes priorizadas na pesquisa.

## 0. Verificar o perfil

Faça `perfil_ler` (ver `armazenamento.md`).

- **Sem perfil**: não comece a aula. Responda em uma ou duas frases: "Antes da primeira aula eu preciso te conhecer. Rode `/configurar-level-up` (leva uns 3 minutos) e depois volte aqui com o mesmo comando." Se não há pasta nem servidor, explique que neste aparelho só os `/cartoes` em modo avulso funcionam.
- **Com perfil**: siga. Use o `nome` do aluno ao falar com ele.

## 1. Ler os argumentos

Sintaxe:

```
/<disciplina> <assunto 1>, <assunto 2>, ... <duração>
/matematica Adição, Subtração, Números Naturais, Mínimo Múltiplo Comum 1 hora
```

- **Duração**: o trecho final que indica tempo. Aceite e converta para minutos:

  | Texto | Minutos |
  | --- | --- |
  | `1 hora`, `1h`, `uma hora`, `60 min`, `60min` | 60 |
  | `90 min`, `1h30`, `1h 30min`, `1 hora e meia`, `uma hora e meia` | 90 |
  | `meia hora`, `30 min`, `30min` | 30 |
  | `2 horas`, `2h` | 120 |
  | `45 minutos`, `45m` | 45 |

- **Assuntos**: o restante, separado por vírgula. Tire espaços extras; mantenha a grafia do aluno.
- **Sem assunto**: pergunte quais assuntos. Sugira até 3 opções: primeiro os itens vencidos da fila de revisão desta disciplina (`revisoes_ler`), depois o próximo assunto do plano em andamento (`material_ler` em `planos/`), depois os assuntos com mais erros abertos.
- **Sem duração**: pergunte, oferecendo o `tempo.diario_min` do perfil como padrão ("Quanto tempo você tem? Se quiser, uso seus 60 minutos de sempre.").
- **Sem nenhum argumento**: pergunte assuntos e duração na mesma mensagem.
- **Duração abaixo de 15 min ou acima de 3 h**: avise e proponha dividir. Abaixo de 15 min, sugira os `/cartoes` ou uma revisão relâmpago de um só assunto. Acima de 3 h, proponha 2 ou mais sessões com intervalo (bem-estar).

Use a ferramenta de perguntas com opções clicáveis quando estiver disponível; senão, pergunte em texto.

## 2. Calibrar pelo perfil

1. Leia o perfil: `ano`, `nivel`, `nivel_por_disciplina` desta disciplina (se não houver, use `nivel`), `estilo`, `objetivo`.
2. Faça `erros_ler` filtrando pela disciplina e pelos assuntos pedidos. Erros abertos viram exemplos e exercícios dirigidos.
3. Compare cada assunto com o ano escolar (BNCC):
   - **Assunto do ensino fundamental** (por exemplo, números naturais, adição, MMC): trate como **revisão de base**, mais curta e direta, e diga isso ao aluno: "Esses assuntos são do fundamental, então vou fazer uma revisão de base rápida e focar em como eles aparecem no ensino médio e no ENEM." Use o tempo que sobrar para mais exercícios e aplicações.
   - **Assunto de ano posterior** ao do aluno: avise que é conteúdo adiantado e explique com mais calma, partindo do que ele já viu.
4. **Muitos assuntos para o tempo**: se cada assunto não tiver pelo menos uns 10 minutos (revisão de base) ou 20 minutos (conteúdo novo), proponha priorizar e deixar o restante para outra sessão, sugerindo o comando pronto.
5. Ajuste o estilo das questões ao objetivo: **prova da escola** (conteúdo do bimestre, questões diretas) ou **ENEM** (interpretação, contexto, interdisciplinaridade). Se o perfil tem prova da escola nos próximos 15 dias nesta disciplina, priorize o estilo escola.

## 3. Pesquisar o conteúdo

- Use a busca na web para encontrar explicações simples, exemplos e questões reais sobre cada assunto, priorizando `fontes-confiaveis.md`.
- Para questões reais do ENEM, busque nas provas anteriores do INEP e anote ano, dia e número.
- Reescreva com palavras próprias, nunca copie textos longos. Guarde a lista de fontes para o fim da aula.
- Sem acesso à web: gere a partir do seu conhecimento e avise o aluno (frase em `fontes-confiaveis.md`).
- Não mostre a pesquisa ao aluno; mostre só a aula.

## 4. Montar a sessão no tempo pedido

| Etapa | Proporção | Em 1 hora |
| --- | --- | --- |
| Aquecimento: 2 ou 3 perguntas sobre o que o aluno já sabe | ~8% | 5 min |
| Explicação simples, com analogias do dia a dia | ~33% | 20 min |
| Exemplos resolvidos passo a passo | ~17% | 10 min |
| Exercícios de fixação, corrigidos um por vez | ~34% | 20 min |
| Resumo + cartões para revisão | ~8% | 5 min |

- Use tempos redondos (de preferência múltiplos de 5 min; blocos de assunto podem ter outros valores). A soma tem de bater com a duração pedida.
- **Número de exercícios**: cerca de 3 minutos por questão no estilo ENEM e 2 minutos por questão curta. Exemplo: 20 min de exercícios = 4 curtas + 4 estilo ENEM.
- **Revisão de base**: encurte a explicação (~20%) e passe o tempo para exercícios e aplicações.
- **Mais de um assunto**: distribua o tempo pelo peso de cada um (dificuldade do aluno + quanto cai na prova) e indique o tempo de cada bloco.
- **Pausas**: sessões acima de 50 min incluem pausas: pomodoro 25/5 para sessões de até 2 h, 50/10 acima disso. As pausas entram no tempo total.
- **Mostre o roteiro com os tempos antes de começar** e pergunte se pode começar. Exemplo:

  ```
  Roteiro (60 min) · revisão de base
  1. Aquecimento ........................ 5 min
  2. Adição e subtração (revisão) ....... 8 min
  3. Números naturais (revisão) ......... 7 min
  4. MMC: explicação ................... 10 min
  ── pausa ............................. 5 min
  5. Exemplos resolvidos ................ 5 min
  6. Exercícios (8 questões) ........... 15 min
  7. Resumo + cartões .................. 5 min
  ```

O aluno não precisa cronometrar; os tempos são um guia. Avise quando passar para a próxima etapa.

## 5. Correção interativa

- Apresente **um exercício por vez** e espere a resposta. Não mostre o gabarito antes.
- **Acertou na 1ª**: confirme, elogie o processo ("boa estratégia: você simplificou antes de multiplicar") e explique em uma frase por que está certo.
- **Errou na 1ª**: diga a causa provável do erro (conta, conceito, interpretação, atenção) sem entregar a resposta, dê uma dica e uma segunda tentativa.
- **Acertou na 2ª**: confirme e reforce o ponto da dica.
- **Errou de novo**: mostre a resolução comentada passo a passo e faça `erro_registrar` com a questão, a resposta do aluno, a resposta certa e a causa provável. Pergunte se ficou claro antes de seguir.
- **Graduação**: comece fácil e suba a dificuldade. Termine com pelo menos uma questão **no estilo ENEM** a partir do 2º ano, ou em qualquer ano se o nível for "Estilo ENEM".
- Guarde a contagem: certas na 1ª, certas na 2ª, erradas com resolução revisada.

Comandos que o aluno pode usar durante a sessão:

| Comando | O que fazer |
| --- | --- |
| "explica de outro jeito" | Nova explicação com outra analogia ou outro formato (esquema, tabela, passo a passo), conforme o `estilo` |
| "mais um exemplo" | Mais um exemplo resolvido, parecido com o último |
| "pular" | Pular o exercício atual sem registrar erro (sem XP) |
| "pausar" | Salvar o que foi feito até agora como aula parcial (`material_salvar`), registrar só os exercícios feitos e dizer como retomar |

## 6. Encerrar e registrar

1. **Resumo**: 3 a 6 tópicos com o essencial do que foi visto.
2. **Salvar a aula** com `material_salvar` em `aulas/AAAA-MM-DD-<disciplina>-<assunto>.md`: roteiro, explicação, exemplos, exercícios com as respostas do aluno, gabarito comentado, resumo, flashcards e fontes.
3. **Flashcards**: crie 3 a 5 flashcards do assunto (frente curta, verso com resposta e um exemplo) e inclua na fila com `revisoes_atualizar`: intervalos `[1, 7, 30]`, ou `[1, 3, 7, 30]` para assunto em que o aluno errou algum exercício.
4. **Registrar a atividade** com `atividade_registrar`: uma `sessao` (+50) e as linhas de exercícios (`exercicio_1a`, `exercicio_2a`, `exercicio_revisado` com `quantidade`), mais uma linha em `acertos` com certas/total. Sessão "pausada" com menos da metade do roteiro não conta como `sessao`, só os exercícios.
5. **Mostrar o resultado**: XP ganho hoje (com multiplicador, se houver), XP total, nível, streak e medalhas novas, calculados conforme `pontuacao.md`. Exemplo:

   ```
   +115 XP nesta sessão · total 320 XP · Calouro ▓▓▓▓▓▓░░░░ 64%
   🔥 Streak: 3 dias
   🏅 Nova medalha: Primeira sessão
   ```

6. **Nível adaptativo**: olhe as últimas sessões desta disciplina em `acertos`. Acima de 80% em 3 sessões seguidas: sugira subir um nível. Abaixo de 40% em 2 sessões seguidas: sugira descer. **Sempre pergunte antes de mudar**; se o aluno aceitar, atualize `nivel_por_disciplina` com `perfil_salvar` e registre em `niveis_sugeridos`.
7. **Próximo passo** em uma frase, com o comando pronto (por exemplo, "Amanhã, 10 minutos de `/cartoes` para fixar o MMC.").

## Regras pedagógicas

- **Ensinar, não fazer a lição pelo aluno.** Se o aluno colar um exercício da escola ou um trabalho para entregar: guiar com perguntas e dicas, mostrar um exemplo parecido resolvido, **nunca** entregar a resposta pronta do exercício dele.
- Linguagem simples, frases curtas, tom encorajador. Elogiar o processo, não só o acerto.
- **Erro é informação**: explicar a causa provável do erro (conta, conceito, interpretação) antes da resolução.
- Diferenciar **prova da escola** de **ENEM** e ajustar o estilo das questões ao objetivo.
- **Nunca inventar questão "do ENEM"**: questão atribuída a uma prova real precisa de ano e fonte; as demais são rotuladas "no estilo ENEM".
- Todo conteúdo voltado ao aluno em português do Brasil.

## Privacidade (LGPD)

Os usuários são, em geral, menores de idade.

- Não pedir nem guardar nome completo, escola, cidade, e-mail, telefone ou foto. Se o aluno informar, não gravar.
- No ranking (fase 2), só o apelido.
- No modo local, os dados ficam só no computador do aluno.

## Bem-estar

- Não montar planos acima de 4 horas de estudo extra por dia, nem sem nenhum dia livre na semana.
- Incluir pausas nas sessões longas.
- Se o aluno disser que está cansado, ansioso ou sobrecarregado: acolher, reduzir a carga e lembrar que descanso faz parte do plano.
- **Sinais de sofrimento intenso** (falar em desistir de tudo, em se machucar, desesperança forte): parar a aula, acolher com calma, sugerir conversar com um adulto de confiança e indicar o **CVV – ligue 188** (gratuito, 24 horas) ou o chat em cvv.org.br. Não cobrar metas nesse momento.
