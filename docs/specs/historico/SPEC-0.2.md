# Level Up 0.2: especificação

> **Histórico.** Esta spec descreve só o que mudou nesta versão e não é mais atualizada. A especificação em vigor é a [`SPEC.md`](../SPEC.md).

> Estado: **implementada** (PR #4); resta só a §12. Refinada no grill-with-docs em 05/12/2026; decisões de implementação incorporadas no mesmo dia.
> Vocabulário: os termos de domínio (Nível, Dificuldade, Proficiência, Plano, Etapa, Boss etc.) seguem o [`CONTEXT.md`](../../../CONTEXT.md).
> Substitui partes do [`SPEC-0.1.md`](SPEC-0.1.md) (0.1), que fica como histórico. Onde esta especificação não fala de um tema, vale o `SPEC-0.1.md`.

## Sumário

1. [Objetivo e princípios](#1-objetivo-e-princípios)
2. [Plataformas e contas](#2-plataformas-e-contas)
3. [Tutorial VS Code + Copilot](#3-tutorial-vs-code--copilot)
4. [Remoção da nuvem](#4-remoção-da-nuvem)
5. [Sistema de XP](#5-sistema-de-xp)
6. [Classes](#6-classes)
7. [Planejamento com objetivo](#7-planejamento-com-objetivo)
8. [Bosses](#8-bosses)
9. [Celular e tablet sem conta paga](#9-celular-e-tablet-sem-conta-paga)
10. [Mapa de mudanças por arquivo](#10-mapa-de-mudanças-por-arquivo)
11. [Critérios de aceite e cenários de verificação](#11-critérios-de-aceite-e-cenários-de-verificação)
12. [Questões em aberto](#12-questões-em-aberto)

### Origem de cada pedido

Os itens são os do teste da 0.1.2.

| Item do teste | Seção |
|---|---|
| 1. Deixar claro que Claude Code e Codex exigem conta paga | §2 |
| 2. Tutorial do VS Code com o Copilot | §2, §3 |
| 3. Instalação pelo ZIP, que funcionou | §3 |
| 4. Remover a nuvem; XP local, com propósito, com curva de níveis e classes | §4, §5, §6 |
| 5. Planejamento com objetivo e meta de XP | §7 |
| 6. Etapas como bosses | §8 |
| 7. Tudo roda localmente | §1, §4 |
| 8. Celular e tablet sem conta paga | §9 |

---

## 1. Objetivo e princípios

A 0.2 torna o Level Up **100% local**: sai a nuvem, entra uma gamificação ligada ao aprendizado.

- **P1. Tudo local.** O plugin não usa servidor, conta de terceiros, ranking, turma, telemetria nem conexão de saída. Os dados do aluno ficam em `estudos/`, na pasta que ele abriu.
  - A única exceção continua sendo a busca na web que o agente já faz para a nota de corte do SISU e para o repertório de redação. Essa busca não envia dados do aluno.
- **P2. XP com propósito.** O XP só vem de aprendizado demonstrado: questão acertada, redação avaliada, erro resolvido ou boss vencido. Nunca é aleatório e nunca recompensa só presença.
- **P3. Determinístico.** A mesma atividade sempre rende o mesmo XP. As regras ficam escritas em `shared/pontuacao.md` com exemplos de conta fechada.
- **P4. Sem scripts.** O agente (Claude, Codex ou Copilot) lê as regras em markdown e calcula, como o modo local da 0.1 já faz. Isso mantém o plugin portável entre agentes.
- **P5. O placar não compara alunos.** O progresso é medido contra o próprio aluno: nível, título da classe, metas dos planos e evolução de acertos.

---

## 2. Plataformas e contas

### 2.1 Tabela para o README

| Plataforma | Conta exigida | Como o Level Up entra | Testado |
|---|---|---|---|
| Claude Code (terminal) / app Claude (Cowork) | **Plano pago do Claude** (Pro, Max, Team ou Enterprise). A conta gratuita não permite instalar plugins. | Marketplace de plugins | Sim |
| Codex (OpenAI) | **Plano pago do ChatGPT.** A conta gratuita não permitiu a instalação. | `AGENTS.md` + skills | Sim |
| VS Code + GitHub Copilot | **Conta gratuita** (Copilot Free) | Abrir a pasta do Level Up no VS Code e usar o chat em modo Agente | Sim, com Copilot Free |
| Celular e tablet (navegador) | Conta GitHub gratuita | GitHub Codespaces (§9) | Celular Android: funciona, mas é cansativo (05/12/2026). Tablet: não testado |

### 2.2 Textos obrigatórios no README

- Logo no topo, numa caixa de aviso: "**Sem plano pago? Use o VS Code com o GitHub Copilot gratuito.** [Tutorial](docs/instalacao-vscode-copilot.md)".
- Na seção de instalação do Claude e do Codex: "exige plano pago; a conta gratuita não permite instalar plugins".
- A data da última checagem dos planos ("planos verificados em dd/mm/aaaa"), porque as ofertas mudam.

### 2.3 Avisos sobre o Copilot Free

- **Limite mensal de requisições.** O Copilot Free tem uma cota mensal de mensagens de chat e agente. Uma sessão de estudo com uma questão por vez consome uma requisição por resposta do aluno.
  - **Tarefa:** medir quantas requisições uma sessão típica de 30 min consome e publicar no tutorial uma estimativa do tipo "dá para cerca de X sessões por mês".
  - **Consequência de design:** o motor de sessão deve permitir agrupar exercícios (por exemplo, "responda as 3 questões de uma vez") como opção para quem usa o Copilot Free.
- **GitHub Student Developer Pack.** Estudante verificado pelo GitHub Education recebe o Copilot Pro sem custo, com cota bem maior. O tutorial deve indicar esse caminho para alunos do ensino médio com comprovante escolar.
- **Tarefa:** confirmar no site oficial a cota do Copilot Free e as regras do Student Pack na data da publicação.

---

## 3. Tutorial VS Code + Copilot

### 3.1 Novo arquivo `docs/instalacao-vscode-copilot.md`

O tutorial segue o caminho que funcionou no teste real:

1. Instalar o [VS Code](https://code.visualstudio.com/).
2. Criar ou entrar numa conta GitHub e ativar o **Copilot Free** no VS Code (ícone do Copilot → Entrar).
3. No GitHub do Level Up, clicar em **Code → Download ZIP**.
4. Descompactar o ZIP numa pasta escolhida, por exemplo `Documentos/LevelUp`.
5. No VS Code: **Arquivo → Abrir pasta…** e escolher a pasta descompactada. Se aparecer a pergunta, confiar no autor da pasta.
6. Abrir o chat do Copilot, escolher o modo **Agente** e escrever: "configurar o Level Up".
7. Responder à entrevista. Depois disso, usar os comandos do dia a dia: "estudar matemática", "cartões do dia", "meu placar", "montar plano de estudos".

O tutorial também deve ter:
- capturas de tela de cada passo;
- uma seção "Problemas comuns", com estes casos:
  - O Copilot não acha as skills.
  - Acabou a cota do Copilot Free.
  - Abri a pasta errada, por exemplo a pasta acima da descompactada.

### 3.2 Investigação: como o Copilot achou as skills

O repositório guarda as skills em `skills/<nome>/SKILL.md`, na raiz. O VS Code procura skills do workspace em `.github/skills/` e `.agents/skills/`. No teste, o Copilot funcionou mesmo assim.

**Tarefa:** reproduzir o teste e registrar qual mecanismo foi usado:
- **(a)** O agente leu `skills/` porque o `AGENTS.md` ou o `copilot-instructions.md` gerados pelo setup apontam para lá.
- **(b)** O VS Code reconheceu a estrutura de plugin.
- **(c)** Outro mecanismo.

O que fazer em cada caso:
- **(a):** manter, documentar e garantir que o setup sempre gere esses arquivos.
- **Se for frágil:** espelhar as skills em `.github/skills/`. Symlinks se perdem no ZIP do Windows, então o espelho teria de ser uma cópia gerada por script de manutenção antes de cada release. Isso fica como questão em aberto (§12).

### 3.3 Atualizar sem perder o progresso

Na instalação por ZIP, os dados do aluno (`estudos/`) ficam dentro da pasta do Level Up. Baixar a versão nova num ZIP separado não carrega o progresso.

**Decisão para a 0.2 (simples):** o tutorial terá a seção "Atualizar para uma versão nova":
1. Baixar e descompactar a versão nova numa pasta nova.
2. Copiar a pasta `estudos/` da versão antiga para a nova.
3. Abrir a pasta nova no VS Code.
4. Rodar "configurar o Level Up". O setup detecta o perfil e faz a migração de dados, se houver (§5.6).

Também:
- Adicionar `estudos/` ao `.gitignore` do repositório.
- Avaliar para a 0.3: separar a pasta de dados da pasta do plugin.

---

## 4. Remoção da nuvem

### 4.1 O que sai

| Item | Ação |
|---|---|
| `servidor-mcp/` (Worker Cloudflare, D1, migrations, placar web, testes Vitest) | Apagar a pasta inteira |
| `.mcp.json` | Apagar |
| `.claude-plugin/plugin.json` → `userConfig` (`servidor_url`, `codigo_acesso`) | Remover o bloco |
| `shared/armazenamento.md` → modo `nuvem` e tabela de ferramentas `levelup_*` | Remover. Ficam os modos `local` e `avulso`. |
| `shared/formato-arquivos.md` → `nuvem.codigo_turma` e campo `armazenamento: nuvem` | Remover |
| `skills/configurar-level-up/SKILL.md` → argumento `nuvem`, migração para a nuvem, "levar meu progresso para o celular" | Remover. O argumento `apagar` fica e passa a apagar a pasta `estudos/` após confirmação. |
| `skills/placar/SKILL.md` → ranking, liga semanal, "fase 2" | Remover |
| `skills/redacao/SKILL.md`, `shared/motor-sessao.md`, `shared/pontuacao.md` → menções a nuvem e ranking | Remover |
| `README.md` → "Ranking e uso no celular (fase 2)", trechos de Privacidade sobre servidor | Reescrever: "nenhum dado sai do seu computador" |
| `SPEC.md` | Adicionar no topo: "Na 0.2 a nuvem foi removida; ver SPEC-0.2.md" |

### 4.2 Compatibilidade com perfis antigos

Se um `perfil.md` tiver `armazenamento: nuvem`, o setup:
- avisa que a nuvem foi descontinuada;
- passa o perfil para `local`;
- segue normalmente.

Os dados que estavam no servidor não são recuperados. Até onde se sabe, só o Allan testou a nuvem.

### 4.3 Nota para quem já instalou

No README, na seção de atualização: "Se o Claude mostrar erro de conexão do servidor `level-up` (`levelup.invalid` ou `INVALID_CONFIG`), remova esse servidor MCP da sua configuração e atualize o plugin."

### 4.4 Testes

Os testes Vitest saem junto com `servidor-mcp/`. A referência de correção passa a ser formada pelos **cenários de conta fechada** em `shared/pontuacao.md` (§11.1), que o agente segue literalmente.

**Script de conferência para mantenedores:** a pasta `manutencao/` ganha um script sem dependências, que roda com o test runner nativo do Node (`node --test manutencao/*.test.mjs`). Ele confere:
- a fórmula e a tabela da curva de níveis (§5.4);
- a aritmética de cada cenário de conta fechada de `shared/pontuacao.md`.

Nenhuma skill chama esse script; o P4 continua valendo no uso. Ele roda antes de cada release, junto com as verificações da §11.3.

---

## 5. Sistema de XP

### 5.1 XP por questão

O que vale é a **dificuldade da questão**, e não a proficiência do aluno. O motor de sessão já gera questões de dificuldade crescente, e cada uma passa a ser rotulada com a sua dificuldade.

| Dificuldade da questão | Acerto na 1ª tentativa | Acerto na 2ª tentativa (após dica) | Errou nas duas |
|---|---|---|---|
| Básico | **4** | 2 | 0 |
| Intermediário | **6** | 3 | 0 |
| Avançado | **8** | 4 | 0 |
| ENEM | **10** | 5 | 0 |

- **Erro nas duas tentativas:** a questão vai para o caderno de erros, como hoje.
- **Erro resolvido:** quando o aluno resolve o erro depois (`/cartoes` ou revisão), ganha o XP de 1ª tentativa da dificuldade original da questão. Isso vale uma vez por erro.
- **Questão revisada:** refazer uma questão já acertada antes, numa revisão espaçada, não dá XP. O objetivo é fixar, e o ganho aparece no streak e nos acertos.

**Questões discursivas** (prova escolar). A dificuldade é rotulada como nas objetivas. O agente corrige e dá uma nota de 0 a 100%. Discursiva não tem dica nem 2ª tentativa.

| Nota da discursiva | XP | Caderno de erros |
|---|---|---|
| 70% ou mais | XP de 1ª tentativa da dificuldade | não |
| 40% a 69% | XP de 2ª tentativa da dificuldade | não |
| abaixo de 40% | 0 | sim |

Dentro de um boss vale outra regra (§8.1).

### 5.2 Outras fontes de XP

| Atividade | XP | Observação |
|---|---|---|
| Redação corrigida | nota ÷ 10, arredondado para baixo (0 a 100) | A nota estimada pelas 5 competências, de 0 a 1000. |
| Questões de simulado | cada acerto vale como questão ENEM (10) | Sem bônus por terminar ou por melhorar. |
| Questão ENEM dos cartões do dia | pela tabela da §5.1 | É uma questão como outra qualquer. |
| Boss vencido | ver §8 | |

### 5.3 O que deixa de dar XP

Estas ações deixam de dar XP: setup (inclusive o mini diagnóstico), presença em sessão (antes +50), check-in (antes +30), flashcards dos cartões (antes +20), montar plano, bônus de simulado e **multiplicador de streak**.

- O **streak** continua sendo calculado e mostrado, com a mesma regra de 1 dia de folga por semana, mas não multiplica XP.
- As **medalhas** continuam como conquistas, sem XP. Entram quatro novas:
  - `primeiro-boss`: primeiro boss vencido, mini-boss ou boss final;
  - `primeiro-preparado`: primeiro plano com o aluno "Preparado";
  - `erros-resolvidos-10`: 10 erros resolvidos;
  - `primeiro-titulo`: primeira subida de título.

### 5.4 Curva de níveis

Começa no nível 1, com 0 XP.

- Custo para subir do nível *n* para *n+1*:
  - **100 · n** se *n* < 10
  - **1000 · (n − 9)** se *n* ≥ 10
- O custo cresce de 100 em 100 até o nível 10 e de 1000 em 1000 a partir dele. Não há nível máximo.

| Nível | XP acumulado | Custo para o próximo |
|---|---|---|
| 1 | 0 | 100 |
| 2 | 100 | 200 |
| 3 | 300 | 300 |
| 4 | 600 | 400 |
| 5 | 1.000 | 500 |
| 6 | 1.500 | 600 |
| 7 | 2.100 | 700 |
| 8 | 2.800 | 800 |
| 9 | 3.600 | 900 |
| 10 | 4.500 | 1.000 |
| 11 | 5.500 | 2.000 |
| 12 | 7.500 | 3.000 |
| 13 | 10.500 | 4.000 |
| 14 | 14.500 | 5.000 |
| 15 | 19.500 | 6.000 |
| 20 | 59.500 | 11.000 |

- **Algoritmo** (o agente segue à mão):
  - Partir do nível 1 com o XP total.
  - Enquanto o XP restante for maior ou igual ao custo do nível atual, subtrair o custo e subir um nível.
  - O que sobra é o progresso dentro do nível.
- **Barra:** `floor(restante × 100 / custo)` %, desenhada com 10 blocos, como na 0.1.
- **Ritmo esperado:** um aluno que acerta 20 questões intermediárias por dia faz cerca de 120 XP/dia.
  - Chega ao nível 5 em cerca de 1 semana e ao nível 10 em cerca de 5 semanas.
  - Depois disso, cada nível leva semanas: o nível 15, último título, chega em cerca de 160 dias (19.500 XP), e um ano de estudo leva ao nível 17 ou 18.
  - **Decisão:** a inclinação é intencional ("até o além"). O último título fica alcançável num semestre de preparação para o ENEM; o que vem depois é para quem continua.

### 5.5 Formato do histórico (`progresso.json` versão 2)

Cada registro de questões passa a dizer a dificuldade, a tentativa e o conteúdo:

```json
{ "data": "2026-12-05", "tipo": "questao", "disciplina": "matematica", "assunto": "funções",
  "conteudo": "matematica/funcoes", "dificuldade": "intermediario", "tentativa": 1,
  "quantidade": 4, "xp": 24 }
```

- `dificuldade`: `basico`, `intermediario`, `avancado` ou `enem`. O campo se chama `dificuldade`, e não `nivel`, porque "nível" é só o nível de XP (`CONTEXT.md`).
- `conteudo`: identificador `disciplina/assunto-em-slug`, com a mesma regra de slug dos nomes de aula (minúsculas, sem acento, hífens). É por ele que o XP é ligado às etapas dos planos (§7.2). Vale também para `erro_resolvido`.
- Discursiva: `tentativa` é sempre 1, e o registro leva `nota` (0 a 100).
- `tipo` pode ser `questao`, `erro_resolvido`, `redacao`, `simulado`, `boss` ou `entrega`.
- O registro de `boss` tem `plano`, `etapa`, `resultado: vitoria` e `quantidade` (acertos). **Só a primeira vitória** entra no histórico, porque só ela dá XP; derrotas e treinos ficam em `tentativas`, no plano (§7.5). Ver §8.
- O registro de `entrega` (apresentação de trabalho, §7.4) tem `plano`, `etapa` e `pontos` (0 a 8); o `xp` é só a diferença em relação à melhor avaliação anterior.
- `historico` traz só o que dá XP. Acertos continuam nos campos atuais (`acertos`, `redacoes`, `simulados`).
- **`dias_ativos`** (novo): lista de datas distintas com qualquer atividade de estudo, mesmo sem XP (cartões, check-in, boss perdido). É a base do streak. Sem ela, as atividades que deixaram de dar XP (§5.3) quebrariam o streak.
- `resumo` passa a ter `nivel` (número), `xp_no_nivel`, `custo_proximo` e `titulo`.

### 5.6 Migração da 0.1

Quando o setup ou qualquer skill encontra `progresso.json` com `versao: 1`:

1. Guarda uma cópia em `estudos/progresso.v1.json`.
2. Recalcula o XP pelas regras novas:
   - **exercícios:** usar a proficiência do perfil (`nivel_por_disciplina` ou `nivel`, nomes da 0.1) como dificuldade das questões, mapear `exercicio_1a` para tentativa 1 e `exercicio_2a` para tentativa 2, e gerar `conteudo` a partir de `disciplina` e `assunto`;
   - **`exercicio_revisado`, sessão, setup, cartões e check-in:** viram 0;
   - **redação:** pela nota;
   - **simulado:** pelos acertos.
3. Grava `versao: 2` e mostra ao aluno o nível novo, com uma frase explicando a mudança.

**Perfil.** Os campos `nivel` e `nivel_por_disciplina` do `perfil.md` passam a se chamar `proficiencia` e `proficiencia_por_disciplina`. Ao encontrar os nomes antigos, o setup lê os valores e regrava com os nomes novos. As skills aceitam os dois nomes até a migração acontecer.

**Classe.** Perfis da 0.1 não têm `classe`. Na migração, o setup faz só a pergunta da classe (§6.1), com a opção "escolher depois". Enquanto o aluno não escolher, o placar mostra o nível sem título.

---

## 6. Classes

### 6.1 Pergunta no setup

Bloco A do `/configurar-level-up`, depois do apelido: **"Que tipo de herói você quer ser na sua jornada?"**

- O campo `classe` fica em `perfil.md`, no formato `classe: { id: pirata }` ou, para a personalizada, `classe: { id: personalizada, nome: "...", titulos: [...] }`.
- A classe pode ser trocada **livremente, a qualquer momento** ("mudar minha classe"), sem perder nível nem XP. Ela é só cosmética, então não há limite de trocas. O efeito nos bosses está na §8.2.
- As classes são **arquétipos originais**. Nenhuma usa nome, personagem ou termo de franquia registrada, porque o repositório é público e MIT.

### 6.2 Títulos por faixa de nível

| Faixa de nível | 1–2 | 3–4 | 5–6 | 7–9 | 10–14 | 15+ |
|---|---|---|---|---|---|---|
| **Guardião da Força** (ficção espacial, cavaleiros de energia) | Iniciado | Aprendiz | Cavaleiro | Guardião | Mestre | Grão-Mestre |
| **Mago** (fantasia) | Aprendiz | Iniciado | Feiticeiro | Mago | Mago Superior | Arquimago |
| **Shinobi** (anime ninja) | Aluno da Academia | Ninja Iniciante | Ninja de Elite | Capitão Shinobi | Líder da Vila | Lenda Shinobi |
| **Pirata** (aventura marítima) | Grumete | Marujo | Imediato | Capitão | Almirante dos Mares | Rei dos Mares |
| **Herói** (anime de super-heróis) | Aspirante | Herói Classe C | Herói Classe B | Herói Classe A | Herói Classe S | Símbolo da Paz |
| **Explorador Estelar** (ficção científica) | Cadete | Piloto | Navegador | Comandante | Almirante | Lenda da Galáxia |
| **Cavaleiro** (medieval) | Escudeiro | Cavaleiro | Paladino | Campeão | Lorde | Lenda do Reino |
| **Personalizada** | definido pelo aluno | | | | | |

- **Personalizada:** o aluno escolhe o nome da classe e os seis títulos. Se deixar algum em branco, vale o título equivalente do Mago.
- **Exibição no placar:** `Nível 7 · Capitão (Pirata)`, a barra até o nível 8 e "Próximo título: Almirante dos Mares no nível 10".
- **Subida de título:** quando o aluno muda de faixa, a skill que registrou o XP anuncia o novo título numa frase curta no tema da classe.

### 6.3 Tema leve nas sessões

O tema da classe aparece só em pontos de transição: abertura do placar, subida de título e nome dos bosses (§8). **Nunca** aparece dentro da explicação do conteúdo, para não atrapalhar o estudo.

---

## 7. Planejamento com objetivo

### 7.1 Primeira pergunta

O `/planejamento` sem argumento passa a abrir com:

> **Para que é esse planejamento?**
> 1. Prova
> 2. Simulado da escola
> 3. ENEM
> 4. Simulado ENEM
> 5. Apresentação de trabalho
> 6. Outro (descreva)

Depois vêm a data alvo, as disciplinas e conteúdos (para prova ou simulado da escola) e a confirmação do tempo disponível. Os modos atuais (intensivo, semanal, mensal, anual, ENEM) continuam como **formatos de calendário**. O objetivo define o conteúdo e as metas.

| Objetivo | Estilo das questões | Boss final |
|---|---|---|
| Prova | Na proficiência do aluno, no estilo de prova escolar (inclui discursivas) | Prova simulada dos conteúdos da prova |
| Simulado da escola | Objetivas, na proficiência do aluno | Mini-simulado misturando as disciplinas |
| ENEM | Estilo ENEM a partir do nível intermediário | Mini-simulado ENEM (por área) |
| Simulado ENEM | Estilo ENEM | Mini-simulado ENEM cronometrado |
| Apresentação de trabalho | Sem questões objetivas (§7.4) | "Banca": perguntas difíceis sobre o tema |
| Outro | Definido na conversa | Definido na conversa |

### 7.2 Etapas e meta de XP

O plano é dividido em **etapas**, uma por bloco de conteúdo. Uma prova com 3 conteúdos, por exemplo, tem 3 etapas. Cada etapa tem:

- conteúdos e sessões no calendário, como hoje;
- **questões previstas**, que saem do tempo das sessões;
- **meta de XP da etapa:**
  `meta_etapa = questões_previstas × XP_1ª_tentativa(proficiência do aluno no conteúdo) × 0,7`
  - O fator 0,7 representa cerca de 70% de acerto de primeira. É **fixo para todos os objetivos**, coerente com o limiar de vitória dos bosses (§8.1).
  - Exemplo: 30 questões intermediárias → 30 × 6 × 0,7 = **126 XP**.
  - A meta é **calculada na criação do plano e fica congelada**, mesmo que a proficiência do aluno mude depois. Quem melhora não vê a meta fugir, e a conta continua determinística (P3).
- um **mini-boss** no fim (§8).

**Meta do plano** = soma das metas das etapas.

**XP que conta para o plano:**
- XP de registros `questao` e `erro_resolvido` cujo `conteudo` está nas etapas do plano, com data entre a criação do plano e a data alvo;
- XP dos bosses do plano.

O XP continua contando também para o nível geral. A meta do plano é uma visão separada do mesmo XP, e não um saldo: **o mesmo XP conta para todos os planos ativos** que incluem aquele conteúdo. Exemplo: com "Prova de Química (sexta)" e "ENEM" ativos, uma questão de `quimica/mol` conta para os dois.

### 7.3 Prontidão

O aluno está **"Preparado"** para o objetivo quando:
1. atinge **100% da meta de XP do plano**; **e**
2. **vence o boss final**.

Exibição no placar e no check-in: `Prova de Química (sexta): 74% da meta · Etapas 2/3 · Boss final bloqueado`.

Se a data alvo chegar sem prontidão, o plano fica **expirado**. O check-in mostra o que faltou (etapas e conteúdos) sem tom de culpa e oferece refazer o plano. Os bosses de um plano expirado podem ser enfrentados como treino, sem XP e sem mudar o estado do plano.

### 7.4 Apresentação de trabalho

Não tem questões objetivas. As etapas padrão são:

1. Roteiro: estrutura e argumentos.
2. Slides ou material de apoio.
3. Ensaio cronometrado: o aluno escreve ou fala o texto e o agente avalia tempo, clareza e cobertura.
4. Banca, que funciona como boss final: o agente faz de 5 a 8 perguntas difíceis sobre o tema.

As etapas 1 a 3 são **entregas**: não têm mini-boss. A Banca é o boss final.

**Rubrica das entregas.** 4 critérios de 0 a 2 pontos cada (0 = ausente, 1 = parcial, 2 = atende). Cada ponto vale 5 XP, então uma entrega rende até 40 XP.

| Entrega | Critérios |
|---|---|
| Roteiro | estrutura, argumentação, fontes, adequação ao tempo |
| Material de apoio | clareza, síntese, apoio visual, correção |
| Ensaio cronometrado | tempo, clareza, cobertura, segurança |

- **Meta de cada entrega:** 6 de 8 pontos (0,7 × 8 = 5,6, arredondado para cima), ou seja, 30 XP.
- **Reavaliação:** o aluno pode refazer uma entrega quantas vezes quiser. O XP da entrega é o da **melhor** avaliação, e cada refação rende só a diferença em relação à melhor anterior (0 se não melhorou). Exemplo: roteiro com 7 pontos (35 XP) refeito com 8 pontos rende +5 XP; refeito de novo com 6 pontos, 0 XP. Todas as avaliações ficam em `avaliacoes`, no plano.
- **Liberação da Banca:** as três entregas com a meta atingida.

**Banca (boss final).** De 5 a 8 perguntas, cada uma avaliada de 0 a 2.
- Vitória com 70% ou mais dos pontos possíveis.
- XP na vitória = pontos × 10 (o dobro dos 5 XP por ponto, como nos outros bosses).
- Derrota segue a §8.1.
- **Meta do plano** = 3 × 30 = 90 XP. O "Preparado" segue a §7.3.

### 7.5 Formato do plano

Cada plano ganha um **front matter YAML** no `.md` que já existe em `estudos/planos/`. Assim o aluno continua lendo o plano normalmente e as skills leem o estado.

**Nome do arquivo:** `<objetivo>-<descricao-curta>-AAAA-MM-DD.md`, com a data alvo (por exemplo, `prova-quimica-2026-12-12.md`). O nome sem `.md` é o `id` do plano. Calendários sem objetivo (`semanal-…`, `mensal-…`, `anual-…`) continuam como na 0.1, sem front matter.

```yaml
---
id: prova-quimica-2026-12-12
objetivo: prova            # prova | simulado_escola | enem | simulado_enem | apresentacao | outro
descricao: "Prova de Química: estequiometria e soluções"
formato: intensivo         # intensivo | semanal | mensal | anual | enem (formato do calendário, §7.1)
criado_em: 2026-12-05
data_alvo: 2026-12-12
meta_xp: 378
etapas:
  - id: e1
    titulo: "Mol e massa molar"
    conteudos: [quimica/mol]      # mesmo identificador do campo conteudo do progresso.json
    questoes_previstas: 30
    proficiencia: intermediario   # na criação do plano; a meta fica congelada
    meta_xp: 126
    boss:
      estado: bloqueado           # bloqueado | liberado | vencido
      nome: ""                    # criado na primeira liberação (§8.2)
      tentativas: []              # [{ data, acertos, total, resultado: vitoria | derrota | treino }]
  - id: final
    tipo: boss_final
    boss: { estado: bloqueado, nome: "", tentativas: [] }
estado: ativo              # ativo | preparado | expirado
arquivado: false
---
```

- **Estados:** `ativo` até a data alvo; `preparado` ao atingir a meta e vencer o boss final; `expirado` quando a data alvo passa sem prontidão. Não existe estado "concluído".
- **Arquivar** é uma ação do aluno ("arquivar esse plano"), registrada em `arquivado: true`, e não um estado. Plano arquivado some do placar e do check-in, mas o XP já ganho continua no histórico.

- **Apresentação de trabalho:** as etapas `roteiro`, `material` e `ensaio` têm `tipo: entrega`, `meta_pontos: 6`, `meta_xp: 30` e `avaliacoes: [{ data, pontos, criterios }]`, sem boss; a etapa `final` é a Banca, com `perguntas` (5 a 8).

**Comandos e operações.** O `/planejamento` ganha os argumentos `boss` (enfrentar o boss liberado) e `arquivar`. A camada de dados (`shared/armazenamento.md`) ganha `planos_ler`, que lista os planos e recalcula XP, % da meta e estado dos bosses, e `plano_atualizar`, que altera só o front matter.

O formato entra em `shared/formato-arquivos.md`. O XP acumulado no plano **não** fica gravado no plano: é recalculado do `progresso.json` (P3).

---

## 8. Bosses

### 8.1 Regras

| | Mini-boss de etapa | Boss final |
|---|---|---|
| Quando aparece | No fim de cada etapa | No fim do plano |
| Liberação | Meta de XP da etapa atingida | Todos os mini-bosses vencidos |
| Questões | 5, com **dificuldade um grau acima** da proficiência do aluno no conteúdo no dia do boss (teto: ENEM) | 10, misturando todas as etapas, no estilo do objetivo (§7.1) |
| Ajuda | Sem dica e sem 2ª tentativa | Sem dica e sem 2ª tentativa |
| Vitória | ≥ 70% de acerto (4 de 5) | ≥ 70% de acerto (7 de 10) |
| XP na vitória | **2 × XP de 1ª tentativa** de cada questão acertada | **2 × XP de 1ª tentativa** de cada questão acertada |
| XP na derrota | 0 (não tira XP) | 0 (não tira XP) |

- **Uma vez por boss.** O XP de boss é concedido só na primeira vitória. Depois de vencido, o boss pode ser refeito como treino, sem XP.
- **Derrota:**
  - mostra os conteúdos em que o aluno errou;
  - cria itens de revisão e registra os erros no caderno;
  - libera nova tentativa **a partir do dia seguinte**.
- **Questões de boss** não contam também pela tabela da §5.1. O XP delas é só o de boss, para não contar duas vezes.
- **Discursiva dentro de boss:** é acerto com nota de 70% ou mais; abaixo disso é erro. A faixa intermediária da §5.1 não existe no boss, porque ele não tem 2ª tentativa.
- **Depois da data alvo:** com o plano expirado, o boss vira treino, sem XP (§7.3).
- **Dificuldade do mini-boss:** usa a proficiência do aluno no dia em que ele enfrenta o boss, e não a da criação do plano (a meta, ao contrário, fica congelada: §7.2).

### 8.2 Tema

Cada boss recebe um nome e uma frase de apresentação no tema da classe, criados pelo agente na hora:

- Pirata: "O Kraken da Estequiometria"
- Mago: "O Lich das Funções"
- Shinobi: "O Desafio do Mestre das Sombras: Revolução Francesa"

O nome fica salvo no plano para se repetir nas próximas tentativas.

**Troca de classe:** bosses ainda não vencidos ganham um nome novo no tema da classe nova na próxima tentativa. Bosses já vencidos mantêm o nome original no histórico.

### 8.3 Exemplo

O aluno é intermediário em mol. O mini-boss tem 5 questões avançadas (8 XP cada). Ele acerta 4 de 5, ou seja, 80%, e vence. Ganha 4 × 8 × 2 = **64 XP**.

---

## 9. Celular e tablet sem conta paga

### 9.1 Recomendação (a validar): GitHub Codespaces no navegador

O Codespaces é o VS Code rodando num servidor do GitHub e aberto no navegador. Funciona em tablet e, de forma limitada, no celular.

- **Custo:** conta pessoal gratuita do GitHub tem uma cota mensal gratuita de Codespaces. Na data da pesquisa eram 120 core-horas, cerca de 60 h numa máquina de 2 núcleos, e 15 GB de armazenamento. O Student Pack aumenta a cota.
- **Agente:** usa a mesma conta do Copilot Free (§2.3), com o mesmo limite de requisições.
- **Passos:**
  1. Entrar no GitHub.
  2. No repositório do Level Up, clicar em "Use this template" e criar um repositório **privado** próprio.
  3. Code → Codespaces → Create codespace.
  4. Seguir o tutorial da §3 a partir do passo 6.

### 9.2 Tensões que precisam de decisão

- **Os dados não ficam no aparelho.** Ficam no Codespace, que é um servidor do GitHub. Isso conflita com o princípio P1.
- **Codespaces parados são apagados** depois de um período de inatividade. Para não perder `estudos/`, o aluno precisa fazer commit no **próprio repositório privado**. Isso fica **só na documentação**: o tutorial ensina o commit, e nenhuma skill executa git nem faz push.
- **Celular:** a tela pequena e o teclado virtual tornam a sessão completa desconfortável. É viável para `/cartoes` e `/placar`. O cenário realista é tablet, de preferência com teclado.

**Decisão:** documentar o Codespaces como "**modo experimental para tablet**", com estas tensões explícitas, e manter o P1 como regra do plugin. O plugin em si não envia nada. Quem usa o Codespaces escolhe guardar os dados no próprio GitHub.

### 9.3 Alternativas analisadas

| Alternativa | Por que não é a recomendação |
|---|---|
| vscode.dev / github.dev | Editor no navegador sem terminal; o agente e a escrita de arquivos são limitados. Testar mesmo assim, porque se funcionar é mais simples que o Codespaces. |
| App GitHub Mobile (chat do Copilot) | Não carrega as skills do repositório. |
| Apps de celular do Claude e do ChatGPT na conta gratuita | Sem plugins nem skills na conta gratuita. |
| Versão web própria (PWA) | Exigiria hospedar um site e um modelo de IA, o que contraria o P1 e o objetivo de custo zero. |

### 9.4 Tarefa

Testar o fluxo completo num tablet (setup, uma sessão de matemática, placar) antes de anunciar no README. Até lá, o README diz: "Celular e tablet: em teste; veja docs/…".

**Resultado parcial (05/12/2026), celular Android pelo Chrome:**
- O fluxo funciona com a conta gratuita: Codespaces e Copilot Free no modo Agente.
- No celular, a sessão completa é inviável no dia a dia, por causa da tela e do teclado virtual. Confirma a §9.2: o celular serve para `/cartoes`, `/placar` e sessões curtas.
- Um aviso de "modo Agente pago" pode aparecer quando o aluno está no Copilot do site github.com (o agente na nuvem é pago) ou escolheu um modelo premium. O tutorial explica como evitar.
- O README e o tutorial passam a dizer isso. O tablet continua sem teste.

**Ampliação (05/12/2026):** o tutorial passa a apresentar o Codespaces também para **computador**, como opção "sem instalar nada" (computador da escola, Chromebook). O VS Code instalado continua como caminho principal, porque mantém o P1 (dados no aparelho) e não consome a cota de Codespaces. O tutorial ganha as seções "Não gastar a cota à toa" e "Atualizar para uma versão nova". A segunda ainda não foi testada: o repositório criado pelo template não recebe atualizações.
- Ainda sem registro neste teste: como o Copilot achou as skills (§3.2), quantas mensagens a sessão gastou (§2.3), se a busca de vídeos funcionou (SPEC-0.2.1, §4) e a recuperação do progresso depois de recriar o Codespace.

---

## 10. Mapa de mudanças por arquivo

| Arquivo | Mudança |
|---|---|
| `README.md` | Tabela de plataformas e contas (§2), link do tutorial, remoção da fase 2 e da nuvem, nota de atualização (§4.3), seção de classes e bosses |
| `docs/instalacao-vscode-copilot.md` | **Novo** (§3) |
| `.claude-plugin/plugin.json` | Remover `userConfig`; versão `0.2.0` |
| `.claude-plugin/marketplace.json` | Versão, se houver |
| `.mcp.json` | **Apagar** |
| `servidor-mcp/` | **Apagar** |
| `.gitignore` | Adicionar `estudos/` |
| `CONTEXT.md` | **Novo** (já criado no grill): glossário de domínio |
| `manutencao/` | **Novo**: script de conferência da curva e dos cenários (§4.4) |
| `shared/pontuacao.md` | **Reescrita**: §5 (inclusive discursivas e medalhas novas), §6.2, §7.4, §8 e cenários da §11.1 |
| `shared/armazenamento.md` | Só os modos `local` e `avulso`; operações de plano e boss |
| `shared/formato-arquivos.md` | `progresso.json` v2 (`dificuldade`, `conteudo`, `nota`), perfil com `classe` e `proficiencia`/`proficiencia_por_disciplina`, front matter do plano (estados e `arquivado`), migração; regra de slug do `conteudo` |
| `shared/motor-sessao.md` | Rotular a dificuldade de cada questão; registrar por dificuldade, tentativa e conteúdo; discursivas com nota; opção de exercícios agrupados (§2.3); avisar subida de título; somar aos planos ativos |
| `shared/templates/perfil.md`, `progresso.json` | Campos novos |
| `skills/configurar-level-up/SKILL.md` | Pergunta da classe (com "escolher depois" na migração); "mudar minha classe"; remover nuvem; migração v1→v2 do progresso e do perfil; converter perfil `nuvem` |
| `skills/planejamento/SKILL.md` + `references/` | Pergunta de objetivo, etapas, metas congeladas, bosses, prontidão, estados e arquivamento, apresentação de trabalho com rubrica |
| `skills/placar/SKILL.md` | Nível numérico, título da classe, planos ativos com % da meta e estado dos bosses; sem ranking |
| `skills/cartoes/SKILL.md` | Flashcards sem XP; questão ENEM pela tabela; erro resolvido |
| `skills/checkin/SKILL.md` | Sem XP; mostra prontidão dos planos; marca planos expirados e oferece refazer; nenhuma operação git |
| `docs/codespaces.md` | Tutorial do Codespaces como modo experimental, com o commit no repositório privado do aluno (§9). Nome original `tablet-codespaces.md`; renomeado quando passou a cobrir também o computador |
| `skills/redacao/SKILL.md` | XP = nota ÷ 10; remover ranking |
| `skills/<disciplinas>/SKILL.md` | Sem mudança esperada além do que vem do `motor-sessao.md`; revisar menções a XP fixo |
| `SPEC.md` | Nota no topo apontando para esta especificação |

---

## 11. Critérios de aceite e cenários de verificação

### 11.1 Cenários de conta fechada (vão para `shared/pontuacao.md`)

**Cenário A: sessão mista.** Aluno intermediário em funções, 6 questões:

| Questão | Dificuldade | Resultado | XP |
|---|---|---|---|
| 1 | Básico | 1ª tentativa | 4 |
| 2 | Básico | 1ª tentativa | 4 |
| 3 | Intermediário | 2ª tentativa | 3 |
| 4 | Intermediário | 1ª tentativa | 6 |
| 5 | Avançado | errou (vai ao caderno) | 0 |
| 6 | ENEM | 1ª tentativa | 10 |

- **Total da sessão: 27 XP.**
- Dias depois, o aluno resolve o erro da questão 5 e ganha **+8**.

**Cenário B: bosses.** Mini-boss com 5 questões avançadas (8 XP cada):
- 3 acertos (60%): **derrota**, 0 XP, nova tentativa amanhã.
- No dia seguinte, 4 acertos (80%): **vitória**, 4 × 8 × 2 = **64 XP**.
- Refazer depois da vitória: 0 XP.

**Cenário C: subida de nível e de título.** Aluno da classe Pirata com 4.480 XP: nível 9, título Capitão, 880 de 900 no nível.
- Faz uma sessão de +30 XP e chega a 4.510.
- Fica no **nível 10** (custo até o 11: 1.000; restante 10) e o título passa a **Almirante dos Mares**. A skill anuncia a subida.
- Quando chegar a 5.500, sobe para o nível 11 e o custo até o 12 passa a 2.000.

**Cenário D: redação e simulado.**
- Redação com nota 760: **76 XP**.
- Simulado com 31 acertos em 45: **310 XP**.

**Cenário E: meta de plano.** Prova com 3 etapas de 30 questões intermediárias:
- Meta do plano: 3 × 126 = **378 XP**.
- O aluno ganhou 280 XP nos conteúdos do plano: **74%**.
- O boss final continua bloqueado até os 3 mini-bosses serem vencidos.
- O aluno também tem um plano ENEM ativo que inclui as mesmas etapas de química: os mesmos 280 XP contam para ele.

**Cenário F: discursivas.** Prova escolar, 3 discursivas intermediárias:
- Nota 85%: **6 XP**.
- Nota 55%: **3 XP**.
- Nota 30%: **0 XP**, e a questão vai para o caderno de erros.
- Num boss, as mesmas notas dariam acerto, erro e erro.

**Cenário G: apresentação de trabalho.**
- Roteiro com 2 + 2 + 1 + 2 = 7 pontos: **35 XP** (meta de 6 atingida).
- Banca com 6 perguntas (12 pontos possíveis) e 9 pontos (75%): **vitória**, 9 × 10 = **90 XP**.

**Cenário H: meta congelada.** O plano foi criado com o aluno intermediário em mol (meta 126). Na semana seguinte ele passa a avançado:
- A meta continua **126**.
- O mini-boss, enfrentado nesse dia, vem com questões **ENEM** (um grau acima de avançado).

### 11.2 Checklist por plataforma (verificação manual)

- [ ] **Claude Code** (plano pago): instalar pelo marketplace, rodar o setup com escolha de classe, fazer uma sessão, abrir o placar, montar um plano de prova e vencer um mini-boss.
- [ ] **VS Code + Copilot Free**: o mesmo fluxo a partir do ZIP, seguindo só o tutorial. Anotar quantas requisições foram consumidas.
- [ ] **Migração**: abrir uma pasta com `estudos/` da 0.1.2 e conferir o backup `progresso.v1.json`, o XP recalculado, o nível novo, os campos `proficiencia` no perfil e a pergunta da classe com "escolher depois".
- [ ] **Tablet (Codespaces)**: setup, sessão e placar (§9.4).
- [x] **Celular Android (Codespaces)**: funciona, mas é cansativo (§9.4).

### 11.3 Verificações automáticas simples

- Este comando não pode devolver nada fora de `SPEC.md` e `SPEC-0.2.md`:
  `grep -rniE "cloudflare|wrangler|levelup_|servidor_url|codigo_acesso|ranking|turma|fase 2" --exclude=SPEC*.md .`
- `claude plugin validate .` precisa passar.
- `node --test manutencao/*.test.mjs` precisa passar (§4.4).

---

## 12. Questões em aberto

As questões originais foram resolvidas no grill-with-docs de 05/12/2026 e incorporadas nas seções acima. Resta:

1. **Espelhar as skills em `.github/skills/`** para o Copilot. Depende do teste da §3.2. O setup gera `AGENTS.md` e `.github/copilot-instructions.md`, o que explicaria o mecanismo (a), mas não explica como o Copilot achou as skills **antes** do setup. Só o teste manual responde.

Resolvida depois do grill: **reavaliação de entregas** (§7.4), confirmada em 05/12/2026: vale a melhor avaliação, e refazer só rende a diferença.
