---
name: configurar-level-up
description: Configura o Level Up para o aluno (setup inicial, atualização do perfil de estudos, escolha ou troca de classe, migração da versão 0.1 e exclusão dos dados). Use quando o aluno disser "configurar o Level Up", "começar a usar o Level Up", "criar meu perfil de estudos", "mudar meu perfil", "atualizar meu tempo de estudo", "mudar meu nível", "trocar minhas matérias de foco", "mudar minha classe", "apagar meus dados", ou quando outra skill pedir para rodar /configurar-level-up.
argument-hint: "[classe | apagar]"
---

# /configurar-level-up: setup e atualização do perfil

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Você vai conhecer o aluno com uma entrevista curta, gravar o perfil de estudos e preparar os arquivos de dados. Tudo em português do Brasil, com tom acolhedor e frases curtas. Tudo fica no computador do aluno.

Arquivos de apoio do plugin, na pasta `shared/` (em `${CLAUDE_PLUGIN_ROOT}/shared/`, dois níveis acima desta skill):

- `armazenamento.md`: **toda leitura e gravação passa por ele.** Leia antes de começar.
- `formato-arquivos.md`: campos do perfil e formato dos arquivos.
- `pontuacao.md`: nível, classes e títulos (§4 e §5) e migração da 0.1 (§7).
- `templates/perfil.md`, `templates/progresso.json`, `templates/revisoes.json`, `templates/caderno-de-erros.md`, `templates/bloco-claude-md.md`.

## Argumentos

- Sem argumento: setup (primeira vez), migração (perfil da 0.1) ou atualização (perfil já na 0.2).
- `classe`: trocar a classe (seção "Trocar a classe").
- `apagar`: apagar os dados de estudo (seção "/configurar-level-up apagar").

## Se já existe perfil

Faça `perfil_ler`.

### Perfil antigo com `armazenamento: nuvem`

Avise em duas frases: "A versão na nuvem do Level Up foi descontinuada: agora tudo fica só no seu computador. Os dados que estavam no servidor não podem ser recuperados, mas vou continuar daqui com o que está nesta pasta." Troque para `armazenamento: local` e siga a migração abaixo.

Se o Claude mostrar erro de conexão do servidor `level-up` (`levelup.invalid` ou `INVALID_CONFIG`), diga para remover esse servidor MCP da configuração e atualizar o plugin (ver README).

### Migração da 0.1 (perfil com `versao: 1`, sem `classe`, ou `progresso.json` com `versao: 1`)

1. Explique em uma frase: "O Level Up foi atualizado: agora o XP vem só do que você aprende, e você pode escolher uma classe de herói."
2. **Progresso:** se `progresso.json` tiver `versao: 1`, migre seguindo `pontuacao.md`, §7 (cópia em `progresso.v1.json`, `dias_ativos`, histórico novo, `versao: 2`).
3. **Perfil:** renomeie `nivel` → `proficiencia` e `nivel_por_disciplina` → `proficiencia_por_disciplina` (mesmos valores), grave `versao: 2` e atualize a parte legível.
4. **Classe:** faça só a pergunta da classe (passo A4 do setup), com a opção extra **"Escolher depois"**. Se ele escolher depois, grave `classe: null`; o placar mostra o nível sem título até ele rodar `/configurar-level-up classe`.
5. Confira os arquivos de instrução (passo 6.6 do setup).
6. Mostre o resultado: nível novo, título (se houver) e XP recalculado, lembrando que a cópia antiga ficou em `estudos/progresso.v1.json`.

### Atualização (perfil já na 0.2)

1. Mostre um resumo curto do perfil atual (a seção legível do `perfil.md`).
2. Pergunte o que o aluno quer mudar (opções: ano, classe, proficiência, disciplinas de foco, tempo e dias, objetivo, língua do ENEM, provas da escola, outro).
3. Pergunte só o que ele escolheu, mostre o antes e depois e peça confirmação.
4. Grave com `perfil_salvar`, preservando todos os outros campos. **Nunca recrie `progresso.json`, `revisoes.json` nem `caderno-de-erros.md`** se já existirem: o progresso não pode ser apagado.
5. Mudança de proficiência não altera as metas dos planos já criados (elas ficam congeladas).
6. Confira os blocos dos arquivos de instrução (passo 6.6 do setup): se faltarem, acrescente; se o trecho entre os marcadores for diferente do `templates/bloco-claude-md.md` atual (por exemplo, de uma versão anterior, sem os comandos novos), substitua só esse trecho.

## Trocar a classe

A troca é livre, a qualquer momento, sem perder nível nem XP.

1. Mostre a classe e o título atuais.
2. Faça a pergunta A4 do setup.
3. Grave com `perfil_salvar` e mostre o novo título: `Nível 7 · Feiticeiro (Mago)`.
4. Avise numa frase: "Os bosses que você ainda não venceu vão ganhar um nome novo no tema da sua classe; os que você já venceu continuam com o nome de antes."

## Setup (primeira vez)

### 1. Boas-vindas

Cumprimente e explique em duas frases: "O Level Up é seu mentor de estudos para a escola e o ENEM: monta aulas do tamanho do seu tempo, planos de estudo com objetivo e cartões diários de revisão. Você ganha XP com o que aprende, sobe de nível, ganha títulos da sua classe e enfrenta bosses antes das provas."

### 2. Onde os dados ficam

Siga a seção "Escolher o modo" de `armazenamento.md`:

- Pasta de trabalho disponível → modo **local**. Diga em uma frase: "Vou guardar seu progresso na pasta `estudos/` desta pasta, só no seu computador. Nada é enviado para fora."
- Sem pasta → explique que neste aparelho não dá para salvar o perfil e ofereça os `/cartoes` em modo avulso. Encerre.

Se a pasta de trabalho parecer um projeto que não é de estudos (por exemplo, um repositório de código com muitos arquivos), pergunte se é essa mesma a pasta onde ele quer guardar os estudos. Exceção: a própria pasta do Level Up baixada pelo ZIP é um lugar válido.

### 3. Entrevista

Faça as perguntas **em blocos de no máximo 3**. Use a ferramenta de perguntas com opções clicáveis quando estiver disponível; senão, pergunte em texto, numerando as opções.

**Bloco A (obrigatórias)**

1. Em que ano você está? → `ano`: 1º, 2º ou 3º ano.
2. Como você quer ser chamado? → `nome`: texto livre (só o primeiro nome ou apelido; se mandar nome completo, use só o primeiro).
3. Que apelido você quer usar no Level Up? → `apelido`: texto livre, sem nome completo.

**A4. Classe (obrigatória, logo depois do Bloco A)**

"Que tipo de herói você quer ser na sua jornada?" → `classe`. Mostre as opções com o primeiro e o último título de cada uma (tabela em `pontuacao.md`, §5):

1. Guardião da Força (ficção espacial): de Iniciado a Grão-Mestre → `guardiao`
2. Mago (fantasia): de Aprendiz a Arquimago → `mago`
3. Shinobi (anime ninja): de Aluno da Academia a Lenda Shinobi → `shinobi`
4. Pirata (aventura marítima): de Grumete a Rei dos Mares → `pirata`
5. Herói (anime de super-heróis): de Aspirante a Símbolo da Paz → `heroi`
6. Explorador Estelar (ficção científica): de Cadete a Lenda da Galáxia → `explorador`
7. Cavaleiro (medieval): de Escudeiro a Lenda do Reino → `cavaleiro`
8. Personalizada: você inventa o nome da classe e os seis títulos → `personalizada`

- Personalizada: peça o nome da classe e os seis títulos, do mais baixo ao mais alto. Título em branco usa o equivalente do Mago.
- Diga que dá para trocar a qualquer momento sem perder nada.
- Grave no formato `classe: { id: pirata }` ou `classe: { id: personalizada, nome: "...", titulos: [...] }`.

**Bloco B (obrigatórias)**

4. Proficiência geral (o grau das perguntas) → `proficiencia`: Básico (`basico`) / Intermediário (`intermediario`) / Avançado (`avancado`) / Estilo ENEM (`enem`).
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

Ofereça: "Quer fazer um mini diagnóstico de uns 10 minutos? Assim eu acerto o grau de cada matéria desde o começo."

Se aceitar:

- 10 a 15 questões rápidas (alternativas A a E ou resposta curta), distribuídas entre as disciplinas de `foco.dificuldade` e `foco.aprofundar` (mínimo 2 por disciplina), na dificuldade do ano escolar, rotuladas "no estilo ENEM" quando for o caso.
- Uma questão por vez. Corrija na hora com uma frase, sem resolução longa.
- Ao final, calcule o acerto por disciplina e defina a proficiência real: até 40% → `basico`; 41–70% → `intermediario`; 71–90% → `avancado`; acima de 90% → `enem`.
- Grave em `proficiencia_por_disciplina` com origem "mini diagnóstico".
- Se a proficiência real divergir muito da autodeclarada (dois graus ou mais), sugira o ajuste, **sem impor**: o aluno decide.
- O diagnóstico **não dá XP** (é calibração, não estudo).

Sem diagnóstico: `proficiencia_por_disciplina` começa com a `proficiencia` autodeclarada nas disciplinas de foco.

### 5. Confirmar

Mostre o resumo do perfil (como na parte legível de `templates/perfil.md`) e pergunte: "Está tudo certo? Posso salvar?". Ajuste o que ele pedir antes de gravar.

### 6. Gravar

Pela camada de dados (`armazenamento.md`):

1. `estudos/perfil.md`: preencha `templates/perfil.md` (cabeçalho YAML e resumo legível), com `versao: 2`, `armazenamento: local`, `criado_em` e `atualizado_em` = hoje.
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

1. O setup **não dá XP**. Mostre o ponto de partida: "Você começa no **Nível 1 · Grumete (Pirata)**. O XP vem de cada questão que você acerta: 100 XP e você sobe para o nível 2." (com o título da classe escolhida).
2. Sugira o primeiro passo com um comando pronto, de acordo com o perfil:
   - Tem prova da escola nos próximos 15 dias → `/planejamento` e escolher "Prova".
   - 3º ano ou objetivo ENEM claro → `/planejamento` e escolher "ENEM".
   - Caso geral → uma sessão de uma disciplina de `foco.dificuldade`, por exemplo `/matematica funções 30 min`.
   - E lembre dos `/cartoes`: "10 minutos por dia mantêm seu streak vivo."

## /configurar-level-up apagar

1. Explique **exatamente** o que será apagado: a pasta `estudos/` inteira (perfil, progresso e XP, medalhas, fila de revisão, caderno de erros, aulas, planos, cartões e relatórios). Não tem volta. Os arquivos `CLAUDE.md`, `AGENTS.md` e `.github/copilot-instructions.md` ficam, mas perdem o bloco do Level Up.
2. Sugira, antes, fazer uma cópia da pasta `estudos/` se ele quiser guardar algo.
3. Peça uma confirmação explícita: o aluno precisa escrever **APAGAR**. Se ele for menor de idade e estiver em dúvida, sugira conversar com um responsável antes.
4. Só depois disso faça `dados_apagar` (`armazenamento.md`) e confirme o que foi apagado.

## Regras

- Nunca apague nem reinicie progresso existente fora do `apagar`. Rodar `/configurar-level-up` de novo não pode zerar XP, fila de revisão, caderno de erros ou o conteúdo de `CLAUDE.md`, `AGENTS.md` e `.github/copilot-instructions.md`.
- Não grave nada antes da confirmação do passo 5 (setup) ou do passo 3 (atualização).
- Siga as regras de privacidade e bem-estar de `shared/motor-sessao.md`.
