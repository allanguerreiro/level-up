# Level Up 0.2: especificação

> Estado: **rascunho para refinamento** (grill-with-docs). Data: 05/12/2026.
> Substitui partes do [`SPEC.md`](SPEC.md) (0.1), que fica como histórico. Onde esta especificação não fala de um tema, vale o `SPEC.md`.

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
| Tablet (navegador) | Conta GitHub gratuita | GitHub Codespaces (§9) | **Não testado** |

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

Os testes Vitest saem junto com `servidor-mcp/`. A referência de correção passa a ser formada pelos **cenários de conta fechada** em `shared/pontuacao.md` (§11.1), que o agente segue literalmente. Manter um script de referência só para mantenedores fica como questão em aberto (§12).

---

## 5. Sistema de XP

### 5.1 XP por questão

O que vale é o nível de dificuldade **da questão**, e não o do aluno. O motor de sessão já gera questões de dificuldade crescente, e cada uma passa a ser rotulada com o seu nível.

| Nível da questão | Acerto na 1ª tentativa | Acerto na 2ª tentativa (após dica) | Errou nas duas |
|---|---|---|---|
| Básico | **4** | 2 | 0 |
| Intermediário | **6** | 3 | 0 |
| Avançado | **8** | 4 | 0 |
| ENEM | **10** | 5 | 0 |

- **Erro nas duas tentativas:** a questão vai para o caderno de erros, como hoje.
- **Erro resolvido:** quando o aluno resolve o erro depois (`/cartoes` ou revisão), ganha o XP de 1ª tentativa do nível original da questão. Isso vale uma vez por erro.
- **Questão revisada:** refazer uma questão já acertada antes, numa revisão espaçada, não dá XP. O objetivo é fixar, e o ganho aparece no streak e nos acertos.

### 5.2 Outras fontes de XP

| Atividade | XP | Observação |
|---|---|---|
| Redação corrigida | nota ÷ 10, arredondado para baixo (0 a 100) | A nota estimada pelas 5 competências, de 0 a 1000. |
| Questões de simulado | cada acerto vale como questão ENEM (10) | Sem bônus por terminar ou por melhorar. |
| Questão ENEM dos cartões do dia | pela tabela da §5.1 | É uma questão como outra qualquer. |
| Boss vencido | ver §8 | |

### 5.3 O que deixa de dar XP

Estas ações deixam de dar XP: setup, presença em sessão (antes +50), check-in (antes +30), flashcards dos cartões (antes +20), montar plano, bônus de simulado e **multiplicador de streak**.

- O **streak** continua sendo calculado e mostrado, com a mesma regra de 1 dia de folga por semana, mas não multiplica XP.
- As **medalhas** continuam como conquistas, sem XP.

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
  - Depois disso, cada nível leva semanas. A inclinação depois do 10 está em aberto (§12).

### 5.5 Formato do histórico (`progresso.json` versão 2)

Cada registro de questões passa a dizer o nível e a tentativa:

```json
{ "data": "2026-12-05", "tipo": "questao", "disciplina": "matematica", "assunto": "funções",
  "nivel": "intermediario", "tentativa": 1, "quantidade": 4, "xp": 24 }
```

- `tipo` pode ser `questao`, `erro_resolvido`, `redacao`, `simulado` ou `boss`.
- O registro de `boss` tem `plano`, `etapa` e `resultado` (`vitoria` ou `derrota`). Ver §8.
- `historico` traz só o que dá XP. Streak e acertos continuam nos campos atuais (`acertos`, `redacoes`, `simulados`).
- `resumo` passa a ter `nivel` (número), `xp_no_nivel`, `custo_proximo` e `titulo`.

### 5.6 Migração da 0.1

Quando o setup ou qualquer skill encontra `progresso.json` com `versao: 1`:

1. Guarda uma cópia em `estudos/progresso.v1.json`.
2. Recalcula o XP pelas regras novas:
   - **exercícios:** usar o nível do perfil (`nivel_por_disciplina` ou `nivel`) como nível das questões, e mapear `exercicio_1a` para tentativa 1 e `exercicio_2a` para tentativa 2;
   - **`exercicio_revisado`, sessão, setup, cartões e check-in:** viram 0;
   - **redação:** pela nota;
   - **simulado:** pelos acertos.
3. Grava `versao: 2` e mostra ao aluno o nível novo, com uma frase explicando a mudança.

---

## 6. Classes

### 6.1 Pergunta no setup

Bloco A do `/configurar-level-up`, depois do apelido: **"Que tipo de herói você quer ser na sua jornada?"**

- O campo `classe` fica em `perfil.md`, no formato `classe: { id: pirata }` ou, para a personalizada, `classe: { id: personalizada, nome: "...", titulos: [...] }`.
- A classe pode ser trocada a qualquer momento ("mudar minha classe") sem perder nível nem XP.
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
| Prova | No nível do aluno, no estilo de prova escolar (inclui discursivas) | Prova simulada dos conteúdos da prova |
| Simulado da escola | Objetivas, no nível do aluno | Mini-simulado misturando as disciplinas |
| ENEM | Estilo ENEM a partir do nível intermediário | Mini-simulado ENEM (por área) |
| Simulado ENEM | Estilo ENEM | Mini-simulado ENEM cronometrado |
| Apresentação de trabalho | Sem questões objetivas (§7.4) | "Banca": perguntas difíceis sobre o tema |
| Outro | Definido na conversa | Definido na conversa |

### 7.2 Etapas e meta de XP

O plano é dividido em **etapas**, uma por bloco de conteúdo. Uma prova com 3 conteúdos, por exemplo, tem 3 etapas. Cada etapa tem:

- conteúdos e sessões no calendário, como hoje;
- **questões previstas**, que saem do tempo das sessões;
- **meta de XP da etapa:**
  `meta_etapa = questões_previstas × XP_1ª_tentativa(nível do aluno no conteúdo) × 0,7`
  - O fator 0,7 representa cerca de 70% de acerto de primeira. Está em aberto (§12).
  - Exemplo: 30 questões intermediárias → 30 × 6 × 0,7 = **126 XP**.
- um **mini-boss** no fim (§8).

**Meta do plano** = soma das metas das etapas.

**XP que conta para o plano:**
- XP ganho em questões dos conteúdos do plano, entre a criação do plano e a data alvo;
- XP dos bosses do plano.

O XP continua contando também para o nível geral. A meta do plano é uma visão separada do mesmo XP.

### 7.3 Prontidão

O aluno está **"Preparado"** para o objetivo quando:
1. atinge **100% da meta de XP do plano**; **e**
2. **vence o boss final**.

Exibição no placar e no check-in: `Prova de Química (sexta): 74% da meta · Etapas 2/3 · Boss final bloqueado`.

Se a data alvo chegar sem prontidão, o check-in mostra o que faltou (etapas e conteúdos) sem tom de culpa e oferece refazer o plano.

### 7.4 Apresentação de trabalho

Não tem questões objetivas. As etapas padrão são:

1. Roteiro: estrutura e argumentos.
2. Slides ou material de apoio.
3. Ensaio cronometrado: o aluno escreve ou fala o texto e o agente avalia tempo, clareza e cobertura.
4. Banca, que funciona como boss final: o agente faz de 5 a 8 perguntas difíceis sobre o tema.

O XP vem de **entregas avaliadas por rubrica**, com 4 critérios de 0 a 2 pontos cada. Cada ponto vale 5 XP. A rubrica e os valores devem ser detalhados no grill (§12).

### 7.5 Formato do plano

Cada plano ganha um **front matter YAML** no `.md` que já existe em `estudos/planos/`. Assim o aluno continua lendo o plano normalmente e as skills leem o estado.

```yaml
---
id: prova-quimica-2026-12-12
objetivo: prova            # prova | simulado_escola | enem | simulado_enem | apresentacao | outro
descricao: "Prova de Química: estequiometria e soluções"
criado_em: 2026-12-05
data_alvo: 2026-12-12
meta_xp: 378
etapas:
  - id: e1
    titulo: "Mol e massa molar"
    conteudos: [quimica/mol]
    questoes_previstas: 30
    nivel: intermediario
    meta_xp: 126
    boss: { estado: bloqueado }   # bloqueado | liberado | vencido
  - id: final
    tipo: boss_final
    boss: { estado: bloqueado, tentativas: [] }
estado: ativo              # ativo | concluido | preparado | expirado
---
```

O formato entra em `shared/formato-arquivos.md`. O XP acumulado no plano **não** fica gravado no plano: é recalculado do `progresso.json` (P3).

---

## 8. Bosses

### 8.1 Regras

| | Mini-boss de etapa | Boss final |
|---|---|---|
| Quando aparece | No fim de cada etapa | No fim do plano |
| Liberação | Meta de XP da etapa atingida | Todos os mini-bosses vencidos |
| Questões | 5, **um nível acima** do nível do aluno no conteúdo (teto: ENEM) | 10, misturando todas as etapas, no estilo do objetivo (§7.1) |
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

### 8.2 Tema

Cada boss recebe um nome e uma frase de apresentação no tema da classe, criados pelo agente na hora:

- Pirata: "O Kraken da Estequiometria"
- Mago: "O Lich das Funções"
- Shinobi: "O Desafio do Mestre das Sombras: Revolução Francesa"

O nome fica salvo no plano para se repetir nas próximas tentativas.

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
- **Codespaces parados são apagados** depois de um período de inatividade. Para não perder `estudos/`, o aluno precisa fazer commit no **próprio repositório privado**. Isso pode ser uma instrução no `/checkin` semanal: "salvar meu progresso".
- **Celular:** a tela pequena e o teclado virtual tornam a sessão completa desconfortável. É viável para `/cartoes` e `/placar`. O cenário realista é tablet, de preferência com teclado.

**Proposta:** documentar o Codespaces como "**modo experimental para tablet**", com estas tensões explícitas, e manter o P1 como regra do plugin. O plugin em si não envia nada. Quem usa o Codespaces escolhe guardar os dados no próprio GitHub.

### 9.3 Alternativas analisadas

| Alternativa | Por que não é a recomendação |
|---|---|
| vscode.dev / github.dev | Editor no navegador sem terminal; o agente e a escrita de arquivos são limitados. Testar mesmo assim, porque se funcionar é mais simples que o Codespaces. |
| App GitHub Mobile (chat do Copilot) | Não carrega as skills do repositório. |
| Apps de celular do Claude e do ChatGPT na conta gratuita | Sem plugins nem skills na conta gratuita. |
| Versão web própria (PWA) | Exigiria hospedar um site e um modelo de IA, o que contraria o P1 e o objetivo de custo zero. |

### 9.4 Tarefa

Testar o fluxo completo num tablet (setup, uma sessão de matemática, placar) antes de anunciar no README. Até lá, o README diz: "Celular e tablet: em teste; veja docs/…".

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
| `shared/pontuacao.md` | **Reescrita**: §5, §6.2, §8 e cenários da §11.1 |
| `shared/armazenamento.md` | Só os modos `local` e `avulso`; operações de plano e boss |
| `shared/formato-arquivos.md` | `progresso.json` v2, campo `classe` no perfil, front matter do plano, migração |
| `shared/motor-sessao.md` | Rotular o nível de cada questão; registrar por nível e tentativa; opção de exercícios agrupados (§2.3); avisar subida de título; somar ao plano ativo |
| `shared/templates/perfil.md`, `progresso.json` | Campos novos |
| `skills/configurar-level-up/SKILL.md` | Pergunta da classe; "mudar minha classe"; remover nuvem; migração v1→v2; converter perfil `nuvem` |
| `skills/planejamento/SKILL.md` + `references/` | Pergunta de objetivo, etapas, metas, bosses, prontidão, apresentação de trabalho |
| `skills/placar/SKILL.md` | Nível numérico, título da classe, planos ativos com % da meta e estado dos bosses; sem ranking |
| `skills/cartoes/SKILL.md` | Flashcards sem XP; questão ENEM pela tabela; erro resolvido |
| `skills/checkin/SKILL.md` | Sem XP; mostra prontidão dos planos; lembrete de salvar no Codespace, se for o caso |
| `skills/redacao/SKILL.md` | XP = nota ÷ 10; remover ranking |
| `skills/<disciplinas>/SKILL.md` | Sem mudança esperada além do que vem do `motor-sessao.md`; revisar menções a XP fixo |
| `SPEC.md` | Nota no topo apontando para esta especificação |

---

## 11. Critérios de aceite e cenários de verificação

### 11.1 Cenários de conta fechada (vão para `shared/pontuacao.md`)

**Cenário A: sessão mista.** Aluno intermediário em funções, 6 questões:

| Questão | Nível | Resultado | XP |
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

### 11.2 Checklist por plataforma (verificação manual)

- [ ] **Claude Code** (plano pago): instalar pelo marketplace, rodar o setup com escolha de classe, fazer uma sessão, abrir o placar, montar um plano de prova e vencer um mini-boss.
- [ ] **VS Code + Copilot Free**: o mesmo fluxo a partir do ZIP, seguindo só o tutorial. Anotar quantas requisições foram consumidas.
- [ ] **Migração**: abrir uma pasta com `estudos/` da 0.1.2 e conferir o backup `progresso.v1.json`, o XP recalculado e o nível novo.
- [ ] **Tablet (Codespaces)**: setup, sessão e placar (§9.4).

### 11.3 Verificações automáticas simples

- Este comando não pode devolver nada fora de `SPEC.md` e `SPEC-0.2.md`:
  `grep -rniE "cloudflare|wrangler|levelup_|servidor_url|codigo_acesso|ranking|turma|fase 2" --exclude=SPEC*.md .`
- `claude plugin validate .` precisa passar.

---

## 12. Questões em aberto

Estas questões ficam para o grill-with-docs.

1. **Inclinação depois do nível 10.** O nível 20 pede 59.500 XP, o que dá cerca de 7.400 questões avançadas. É desejado ("até o além") ou deve ser suavizado?
2. **Fator 0,7 da meta de etapa.** Ele deve variar com o objetivo, por exemplo 0,8 para o ENEM?
3. **Rubrica e XP da apresentação de trabalho** (§7.4).
4. **Persistência no Codespace** versus o P1 (§9.2). Aceitar como modo experimental com commit no repositório privado do aluno?
5. **Espelhar as skills em `.github/skills/`** para o Copilot, dependendo do resultado da §3.2.
6. **Script de referência para mantenedores**, sem ir junto no uso, para testar as regras de XP e de nível automaticamente.
7. **Medalhas novas:** primeiro boss vencido, primeiro plano "Preparado", 10 erros resolvidos, subir de título.
8. **Questões discursivas** (prova escolar): como definir o nível e o "acerto" com nota parcial.
9. **Vários planos ativos ao mesmo tempo:** uma questão de química conta para todos os planos que incluem aquele conteúdo?
10. **Troca de classe:** é livre a qualquer momento ou limitada, por exemplo uma vez por mês, para manter o peso da escolha?
