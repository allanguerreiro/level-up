---
name: configurar
description: Configura o Level Up para o aluno (setup inicial e atualização do perfil de estudos). Use quando o aluno disser "configurar", "começar a usar o Level Up", "criar meu perfil", "mudar meu perfil", "atualizar meu tempo de estudo", "mudar meu nível", "trocar minhas matérias de foco", ou quando outra skill pedir para rodar /configurar.
argument-hint: "[nuvem | apagar]"
---

# /configurar: setup e atualização do perfil

Você vai conhecer o aluno com uma entrevista curta, gravar o perfil de estudos e preparar os arquivos de dados. Tudo em português do Brasil, com tom acolhedor e frases curtas.

Arquivos de apoio do plugin, na pasta `shared/` (em `${CLAUDE_PLUGIN_ROOT}/shared/`, dois níveis acima desta skill):

- `armazenamento.md`: **toda leitura e gravação passa por ele.** Leia antes de começar.
- `formato-arquivos.md`: campos do perfil e formato dos arquivos.
- `pontuacao.md`: XP de boas-vindas e níveis.
- `templates/perfil.md`, `templates/progresso.json`, `templates/revisoes.json`, `templates/caderno-de-erros.md`, `templates/bloco-claude-md.md`.

## Argumentos

- Sem argumento: setup (primeira vez) ou atualização (se já existe perfil).
- `nuvem`: migrar os dados locais para o servidor na nuvem. **Fase 2, ainda não disponível**: diga que essa opção chega com o servidor do Level Up e que, por enquanto, os dados ficam no computador.
- `apagar`: apagar os dados do aluno no servidor. **Fase 2, ainda não disponível.** No modo local, explique que os dados são só arquivos na pasta `estudos/` do computador dele, e que ele pode apagar essa pasta se quiser. Não apague nada por conta própria.

## Se já existe perfil (atualização)

1. Faça `perfil_ler` e mostre um resumo curto do perfil atual (a seção legível do `perfil.md`).
2. Pergunte o que o aluno quer mudar (opções: ano, nível, disciplinas de foco, tempo e dias, objetivo, língua do ENEM, provas da escola, outro).
3. Pergunte só o que ele escolheu, mostre o antes e depois e peça confirmação.
4. Grave com `perfil_salvar`, preservando todos os outros campos. **Nunca recrie `progresso.json`, `revisoes.json` nem `caderno-de-erros.md`** se já existirem: o progresso não pode ser apagado.
5. Confira os blocos dos arquivos de instrução (passo 6 do setup) e corrija só se estiverem faltando.
6. Não dê XP de boas-vindas de novo (o `setup` vale uma vez na vida).

## Setup (primeira vez)

### 1. Boas-vindas

Cumprimente e explique em duas frases: "O Level Up é seu mentor de estudos para a escola e o ENEM: monta aulas do tamanho do seu tempo, planos de estudo e cartões diários de revisão. Você ganha XP, sobe de nível e conquista medalhas conforme estuda."

### 2. Modo de armazenamento

Siga a seção "Escolher o modo" de `armazenamento.md`:

- Ferramentas `levelup_*` disponíveis → modo nuvem (fase 2): pedir o código de acesso e o código de turma.
- Senão, pasta de trabalho disponível → modo **local**. Diga em uma frase onde os dados vão ficar: "Vou guardar seu progresso na pasta `estudos/` desta pasta, só no seu computador."
- Sem pasta nem servidor → explique que neste aparelho não dá para salvar o perfil e ofereça os `/cartoes` em modo avulso. Encerre.

Se a pasta de trabalho parecer um projeto que não é de estudos (por exemplo, um repositório de código com muitos arquivos), pergunte se é essa mesma a pasta onde ele quer guardar os estudos.

### 3. Entrevista

Faça as perguntas **em blocos de no máximo 3**. Use a ferramenta de perguntas com opções clicáveis quando estiver disponível; senão, pergunte em texto, numerando as opções.

**Bloco A (obrigatórias)**

1. Em que ano você está? → `ano`: 1º, 2º ou 3º ano.
2. Como você quer ser chamado? → `nome`: texto livre (só o primeiro nome ou apelido; se mandar nome completo, use só o primeiro).
3. Que apelido você quer usar no placar? → `apelido`: texto livre, sem nome completo. Lembre que é o que outros alunos verão se ele entrar numa turma.

**Bloco B (obrigatórias)**

4. Nível das perguntas → `nivel`: Básico (`basico`) / Intermediário (`intermediario`) / Avançado (`avancado`) / Estilo ENEM (`enem`).
5. Em quais disciplinas você tem mais dificuldade? → `foco.dificuldade` (seleção múltipla).
6. Quais você quer aprofundar? → `foco.aprofundar` (seleção múltipla).

Lista de disciplinas para as perguntas 5 e 6: Matemática, Português (com Literatura), Redação, Física, Química, Biologia, História, Geografia, Filosofia, Sociologia, Inglês, Espanhol.

**Bloco C (obrigatórias)**

7. Quanto tempo por dia você consegue estudar além da escola? → `tempo.diario_min` em minutos (opções: 30 min, 1 h, 1 h 30, 2 h, outro). Acima de 240 min: explique que o Level Up limita a 4 h por dia para não sobrecarregar e grave 240.
8. Em quais dias da semana? → `tempo.dias` (seleção múltipla, seg a dom). Se marcar os 7 dias, sugira deixar pelo menos um dia livre; se ele insistir, grave, mas os planos vão reservar um dia de descanso.

**Blocos D e E (complementares, todas puláveis)**

Pergunte "Tenho mais umas perguntas rápidas que deixam os planos bem mais certeiros. Quer responder agora ou pular?". Se ele quiser, siga:

- D9. Curso e universidade que você quer → `objetivo.curso`, `objetivo.universidade`. Se responder, pesquise na web a nota de corte mais recente do SISU para esse curso e universidade (ampla concorrência) e grave em `objetivo.nota_meta` com a fonte e o ano em `objetivo.fonte_nota_meta`. Se não achar, deixe vazio e diga isso.
- D10. Língua estrangeira do ENEM: inglês ou espanhol → `enem.lingua`.
- D11. Datas das provas da escola (bimestre ou trimestre) → `escola.provas`.
- E12. Material da escola (livro, apostila, sistema de ensino) → `escola.material`.
- E13. Escola pública ou privada → `escola.tipo`.
- E14. Jeito preferido de aprender: texto, resumos, mapas mentais, analogias, mais exercícios → `estilo` (seleção múltipla).
- E15. Já fez ENEM ou simulado? Qual nota? → `historico.notas`.

Privacidade: não pergunte nome da escola, cidade, e-mail, telefone nem idade exata. Se o aluno informar, não grave.

### 4. Mini diagnóstico (opcional)

Ofereça: "Quer fazer um mini diagnóstico de uns 10 minutos? Assim eu acerto o nível de cada matéria desde o começo."

Se aceitar:

- 10 a 15 questões rápidas (alternativas A a E ou resposta curta), distribuídas entre as disciplinas de `foco.dificuldade` e `foco.aprofundar` (mínimo 2 por disciplina), no nível do ano escolar, rotuladas "no estilo ENEM" quando for o caso.
- Uma questão por vez. Corrija na hora com uma frase, sem resolução longa.
- Ao final, calcule o acerto por disciplina e defina o nível real: até 40% → `basico`; 41–70% → `intermediario`; 71–90% → `avancado`; acima de 90% → `enem`.
- Grave em `nivel_por_disciplina` com origem "mini diagnóstico".
- Se o nível real divergir muito do `nivel` autodeclarado (dois degraus ou mais), sugira o ajuste, **sem impor**: o aluno decide.

Sem diagnóstico: `nivel_por_disciplina` começa com o `nivel` autodeclarado nas disciplinas de foco.

### 5. Confirmar

Mostre o resumo do perfil (como na parte legível de `templates/perfil.md`) e pergunte: "Está tudo certo? Posso salvar?". Ajuste o que ele pedir antes de gravar.

### 6. Gravar

Pela camada de dados (`armazenamento.md`). No modo local:

1. `estudos/perfil.md`: preencha `templates/perfil.md` (cabeçalho YAML e resumo legível), com `armazenamento: local`, `criado_em` e `atualizado_em` = hoje.
2. `estudos/progresso.json`: copie `templates/progresso.json` **só se não existir**.
3. `estudos/revisoes.json`: copie `templates/revisoes.json` **só se não existir**.
4. `estudos/caderno-de-erros.md`: copie `templates/caderno-de-erros.md` **só se não existir**.
5. Crie as pastas `estudos/aulas/`, `estudos/planos/` e `estudos/cartoes/` se o ambiente exigir (senão elas nascem com o primeiro arquivo).
6. Arquivos de instrução, com o conteúdo de `templates/bloco-claude-md.md`:
   - `CLAUDE.md`, `AGENTS.md` e `.github/copilot-instructions.md` na raiz da pasta de estudos.
   - Arquivo **não existe**: crie com o bloco.
   - Arquivo **existe sem o bloco**: acrescente o bloco no fim, separado por uma linha em branco, **sem apagar nada**.
   - Arquivo **existe com o bloco** (entre `<!-- level-up:inicio -->` e `<!-- level-up:fim -->`): substitua só o trecho entre os marcadores, mantendo o resto do arquivo igual.
   - Os arquivos de instrução só apontam para o perfil. Nunca copie dados do aluno para eles.
7. Leia de novo os arquivos JSON gravados para conferir que estão válidos.

### 7. Boas-vindas e primeiro passo

1. `atividade_registrar` com `tipo: setup`, `xp: 100`, `detalhe: "Boas-vindas"`, **só se ainda não houver** um `setup` no histórico.
2. Mostre: "+100 XP de boas-vindas! Você está no nível **Calouro** (100/500 XP para Estudante)." com a barra de progresso de `pontuacao.md`.
3. Sugira o primeiro passo com um comando pronto, de acordo com o perfil:
   - Tem prova da escola nos próximos 15 dias → `/planejamento intensivo <disciplina> <dias> <conteúdo>`.
   - 3º ano ou objetivo ENEM claro → `/planejamento enem`.
   - Caso geral → `/planejamento semanal`.
   - E lembre dos `/cartoes`: "10 minutos por dia mantêm seu streak vivo."

## Regras

- Nunca apague nem reinicie progresso existente. Rodar `/configurar` de novo não pode zerar XP, fila de revisão, caderno de erros ou o conteúdo de `CLAUDE.md`, `AGENTS.md` e `.github/copilot-instructions.md`.
- Não grave nada antes da confirmação do passo 5.
- Siga as regras de privacidade e bem-estar de `shared/motor-sessao.md`.
