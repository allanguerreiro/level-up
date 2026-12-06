# Level Up

> **Sem plano pago? Use o VS Code com o GitHub Copilot gratuito.** [Tutorial passo a passo](docs/instalacao-vscode-copilot.md). Não pode instalar nada? Use [direto no navegador](docs/codespaces.md).

**Level Up** é um plugin de estudos que acompanha alunos do 1º ao 3º ano do ensino médio no Brasil, preparando para as provas da escola e para o ENEM. Ele monta aulas sob medida por disciplina, do tamanho exato do tempo que o aluno tem, cria planos de estudo com objetivo, entrega cartões diários de revisão espaçada e motiva com XP, níveis, títulos de classe, bosses, medalhas e streak.

**Tudo fica no seu computador.** O Level Up não usa servidor, conta de terceiros nem telemetria, e não compara alunos. Não precisa de Python nem de nenhum outro programa: funciona num computador Windows, Mac ou Linux só com o agente de IA.

> A especificação da versão atual está em [docs/specs/SPEC.md](docs/specs/SPEC.md); as specs de cada versão anterior ficam em [docs/specs/historico/](docs/specs/historico/). O vocabulário está em [CONTEXT.md](CONTEXT.md).

## Plataformas e contas

| Plataforma | Conta exigida | Como o Level Up entra | Testado |
| --- | --- | --- | --- |
| Claude Code (terminal) / app Claude (Cowork) | **Plano pago do Claude** (Pro, Max, Ultra, Team ou Enterprise). A conta gratuita não inclui o Claude Code nem o Cowork. | Marketplace de plugins | Sim |
| Codex (OpenAI) | Testado com **plano pago do ChatGPT**; no teste, a conta gratuita não permitiu a instalação. Hoje a OpenAI diz que o Codex local (app, CLI e extensão) vem também no plano gratuito, com limites menores | `AGENTS.md` + skills | Sim, com plano pago. Plano gratuito: não testado de novo |
| VS Code + GitHub Copilot | **Conta gratuita** (Copilot Free: cota mensal de créditos, modo Agente limitado, só seleção automática de modelo) | Abrir a pasta do Level Up no VS Code e usar o chat em modo Agente ([tutorial](docs/instalacao-vscode-copilot.md)) | Sim, com Copilot Free |
| Navegador: computador, tablet ou celular | **Conta gratuita** do GitHub (Copilot Free e cota de Codespaces) | GitHub Codespaces, sem instalar nada ([tutorial](docs/codespaces.md)) | Celular Android: funciona, mas é cansativo. Computador e tablet: **em teste** |

Planos verificados em: **06/12/2026**, nos sites da Anthropic, da OpenAI e do GitHub. As ofertas mudam; confira no site de cada empresa.

**Sem instalar nada:** o GitHub Codespaces abre o VS Code no navegador, com a conta gratuita. Serve para o computador da escola, um Chromebook, um tablet ou o celular (neste, a sessão completa é cansativa: use para os cartões do dia, o placar e sessões curtas). Os dados ficam no seu repositório privado do GitHub, e não no aparelho, e é preciso fazer commit para salvar. Se você pode instalar o VS Code, prefira a instalação: os dados ficam no seu computador. Veja [docs/codespaces.md](docs/codespaces.md).

## Instalação no Claude (30 segundos)

Exige plano pago do Claude: a conta gratuita não permite instalar plugins.

**1. Instale o plugin**

No **Claude Code**, rode no terminal:

```bash
claude plugin marketplace add allanguerreiro/level-up
```

```bash
claude plugin install level-up@level-up
```

No **app do Claude** (Cowork, no computador): **Customize → Plugins → Add marketplace**, digite `allanguerreiro/level-up` e instale o **level-up**.

**2. Configure**

Abra o Claude numa pasta vazia, que será a sua **pasta de estudos** (por exemplo, `Documentos/estudos`; no Cowork, conecte essa pasta à tarefa), e rode:

```
/configurar-level-up
```

**3. Pronto!** Experimente `/matematica funções 30 min` ou peça em palavras: "quero estudar funções por 30 minutos".

Os comandos podem aparecer com o prefixo do plugin, como `/level-up:matematica`. As duas formas valem, desde que não haja outro comando com o mesmo nome.

## Instalação no Codex

Testado com plano pago do ChatGPT. Segundo a OpenAI, o Codex local também vem no plano gratuito, com limites menores, mas isso ainda não foi testado com o Level Up. Baixe o Level Up (**Code → Download ZIP** no GitHub), descompacte, abra a pasta no Codex e peça "configurar o Level Up". O `AGENTS.md` da pasta diz ao agente onde ficam as skills; depois do setup, ele também aponta para o perfil.

## Atualizar

**Claude Code:**

```bash
claude plugin marketplace update level-up
```

```bash
claude plugin update level-up@level-up
```

Depois, reinicie o Claude Code. Para atualizar automaticamente, abra `/plugin` → **Marketplaces** → **level-up** → **Enable auto-update**.

**ZIP (VS Code, Codex):** baixe a versão nova numa pasta nova, copie a pasta `estudos/` da versão antiga para a nova e rode "configurar o Level Up". Detalhes no [tutorial](docs/instalacao-vscode-copilot.md#atualizar-para-uma-versão-nova).

**Codespaces:** o repositório criado pelo template não recebe as versões novas sozinho. Veja [Atualizar para uma versão nova](docs/codespaces.md#atualizar-para-uma-versão-nova).

**Vindo da 0.1:** ao rodar `/configurar-level-up`, o Level Up migra o seu progresso para o XP novo (a cópia antiga fica em `estudos/progresso.v1.json`) e pergunta a sua classe. Se o Claude mostrar erro de conexão do servidor `level-up` (`levelup.invalid` ou `INVALID_CONFIG`), remova esse servidor MCP da sua configuração e atualize o plugin: a nuvem foi removida na 0.2.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/configurar-level-up` | Setup inicial, atualização do perfil, troca de classe e migração da 0.1 |
| `/matematica`, `/portugues`, `/fisica`, `/quimica`, `/biologia`, `/historia`, `/geografia`, `/ingles`, `/espanhol`, `/filosofia`, `/sociologia` | Sessão de estudo de uma disciplina, com até 2 aulas em vídeo por assunto no fim |
| `/redacao` | Tema, correção por competência e repertório |
| `/planejamento` | Plano com objetivo (prova, simulado, ENEM, apresentação de trabalho), com etapas, meta de XP e bosses; calcula quanto tempo por dia você precisa para cobrir o conteúdo até a data (mínimo de 1 h); também semanal, mensal e anual |
| `/cartoes` | Cartões do dia (flashcards, questão no estilo ENEM, redação) |
| `/checkin` | Revisão semanal dos planos e replanejamento |
| `/placar` | Nível, título, XP, streak, planos, medalhas e evolução |
| `/relatorio` | Relatório por disciplina: pontos fortes e fracos por conteúdo, causas dos erros e o que melhorar, com cada número mostrando a sua base; fica salvo |
| `/erros` | Revisa o caderno de erros: por que a resposta está errada e uma dica para chegar à certa; depois, uma questão parecida para resolver o erro |

### Casos de uso

Cada comando também pode ser pedido em palavras. Os exemplos abaixo mostram a situação, o comando e um jeito de pedir sem comando.

**`/configurar-level-up`: perfil de estudos**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Primeira vez no Level Up | `/configurar-level-up` | "quero começar a usar o Level Up" |
| Mudou o tempo de estudo, a série ou as matérias de foco | `/configurar-level-up` | "atualizar meu tempo de estudo" |
| Quer outra classe | `/configurar-level-up classe` | "quero trocar minha classe" |
| Quer apagar todo o progresso | `/configurar-level-up apagar` | "apagar meus dados de estudo" |

**Disciplinas: `/matematica`, `/portugues`, `/fisica`, `/quimica`, `/biologia`, `/historia`, `/geografia`, `/ingles`, `/espanhol`, `/filosofia`, `/sociologia`**

Escreva os assuntos separados por vírgula e a duração no fim (`30 min`, `1 hora`, `1h30`). Sem assunto ou sem duração, o Level Up pergunta.

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Rever a base do fundamental | `/matematica Adição, Subtração, Mínimo Múltiplo Comum 1 hora` | "revisar MMC por uma hora" |
| Não entendeu um assunto da aula | `/fisica Leis de Newton 50 min` | "não entendi as leis de Newton" |
| Prova de química chegando | `/quimica Estequiometria, Balanceamento 45 min` | "exercícios de estequiometria" |
| Assunto de biologia | `/biologia Divisão celular 45 min` | "aula de mitose" |
| Interpretação e gramática | `/portugues Crase, Concordância verbal 40 min` | "revisar crase" |
| Literatura | `/portugues Modernismo 30 min` | "estudar Modernismo" |
| Período histórico | `/historia Era Vargas 1 hora` | "aula de Era Vargas" |
| Geografia e atualidades | `/geografia Urbanização 30 min` | "revisar urbanização" |
| Inglês ou espanhol do ENEM | `/ingles Falsos cognatos 30 min`, `/espanhol Falsos amigos 30 min` | "revisar falsos cognatos" |
| Pensadores e conceitos | `/filosofia Contrato social 40 min`, `/sociologia Fato social 40 min` | "o que é contrato social" |

**`/redacao`: redação do ENEM**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Quer treinar com um tema novo | `/redacao tema` | "me dá um tema de redação" |
| Escreveu e quer a nota por competência | `/redacao corrigir` (cole o texto e diga o tema) | "corrige minha redação" |
| Precisa de repertório sobre um assunto | `/redacao repertorio desinformação nas redes sociais` | "repertório para redação sobre desinformação" |

**`/planejamento`: planos de estudo**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Tem uma prova, um simulado, o ENEM ou uma apresentação com data | `/planejamento` | "tenho prova de química sexta" |
| Um mini-boss do plano foi liberado | `/planejamento boss` | "quero enfrentar o boss" |
| Quer só organizar a semana, o mês ou o ano | `/planejamento semanal`, `/planejamento mensal`, `/planejamento anual` | "monta meu cronograma da semana" |
| Um plano não serve mais | `/planejamento arquivar` | "arquivar meu plano de física" |

**`/cartoes`: revisão diária**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Tem só 10 minutos e quer manter o streak | `/cartoes` | "só tenho 10 minutos" |
| Prefere revisar no Anki | `/cartoes anki` | "exportar meus flashcards para o Anki" |

**`/checkin`: fim de semana**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Fechar a semana e montar a próxima | `/checkin` | "como foi minha semana" |
| Não conseguiu estudar e quer um plano mais leve | `/checkin` | "não consegui estudar essa semana" |

**`/placar`: progresso**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Ver XP, nível, streak e medalhas | `/placar` | "como estou indo" |

**`/relatorio`: pontos fortes e fracos**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Quer saber onde está bem e onde precisa melhorar | `/relatorio` | "quais são meus pontos fracos" |
| Só uma disciplina | `/relatorio quimica` | "como estou em química?" |
| Só o período recente | `/relatorio matematica últimas 4 semanas` | "relatório de matemática do último mês" |

**`/erros`: entender o que errou**

| Situação | Comando | Ou peça assim |
| --- | --- | --- |
| Quer entender por que errou | `/erros` | "por que errei essa?" |
| Só os erros de uma disciplina | `/erros fisica` | "explica meus erros de física" |

Nada é inventado: o relatório só usa o que está gravado na sua pasta e avisa quando ainda não há dados suficientes; o `/erros` não reconstrói enunciado que não foi salvo. Ao fim de cada sessão e de cada boss aparece um banner de comemoração conforme o seu acerto; nos cartões, um banner de dia feito com o seu streak.

Uma sessão de disciplina sempre mostra o roteiro com os tempos antes de começar, corrige os exercícios um por vez (com dica e segunda tentativa), salva a aula e soma o XP das questões acertadas. Quem usa o Copilot Free pode pedir "manda as questões de uma vez" para economizar a cota.

## Onde ficam os dados

Tudo fica **só no seu computador**, na pasta de estudos:

```
<pasta-de-estudos>/
├── CLAUDE.md, AGENTS.md, .github/copilot-instructions.md   # apontam para o perfil
└── estudos/
    ├── perfil.md            # seu perfil (rode /configurar-level-up para mudar)
    ├── progresso.json       # XP, nível, streak, medalhas, histórico
    ├── caderno-de-erros.md  # questões erradas
    ├── revisoes.json        # fila de revisão espaçada
    ├── aulas/               # aulas salvas
    ├── planos/              # planos (com etapas, metas e bosses) e agendas .ics
    ├── cartoes/             # cartões do dia
    └── relatorios/          # relatórios do /relatorio
```

Os arquivos `AGENTS.md` e `.github/copilot-instructions.md` deixam o perfil visível também para o Codex e o GitHub Copilot, se você usar essas ferramentas na mesma pasta. Rodar `/configurar-level-up` de novo nunca apaga o seu progresso nem o que já existia nesses arquivos.

## Cartões diários automáticos (tarefa agendada)

O `/cartoes` leva cerca de 10 minutos e mantém o seu streak. Para recebê-lo todo dia sem lembrar de rodar:

1. No app do Claude (desktop), abra **Scheduled** na barra lateral e clique em **New task**.
2. Escolha **Set up manually**.
3. Nome: `Cartões do Level Up`. Prompt: `/cartoes`. Frequência: **Daily**, no horário que você preferir (por exemplo, 19h).
4. Em **working folder**, escolha a sua pasta de estudos, para o progresso ser salvo.
5. Salve.

Tarefas agendadas exigem um plano pago do Claude. Tarefas que usam pastas do computador rodam no seu computador, então ele precisa estar ligado no horário. Sem a tarefa, é só rodar `/cartoes` por conta própria: o streak serve de incentivo.

## Pontuação

O XP vem **só do que você aprende**: questão acertada, erro resolvido, redação avaliada, entrega avaliada e boss vencido. Presença, setup, check-in e flashcards não dão XP (mas os flashcards e o check-in mantêm o streak).

| Dificuldade da questão | 1ª tentativa | 2ª tentativa (após dica) |
| --- | --- | --- |
| Básico | 4 | 2 |
| Intermediário | 6 | 3 |
| Avançado | 8 | 4 |
| ENEM | 10 | 5 |

| Outras fontes | XP |
| --- | --- |
| Erro do caderno resolvido depois | XP de 1ª tentativa da questão original |
| Redação corrigida | nota ÷ 10 (760 → 76) |
| Simulado | 10 por acerto |
| Boss vencido (primeira vez) | o dobro do XP de 1ª tentativa de cada acerto |

**Níveis:** começam no 1. Subir do nível *n* custa 100 × *n* até o 10 e 1000 × (*n* − 9) depois disso: o nível 10 pede 4.500 XP, e o 15, 19.500. Não há nível máximo.

**Classes:** no setup você escolhe que tipo de herói quer ser (Guardião da Força, Mago, Shinobi, Pirata, Herói, Explorador Estelar, Cavaleiro ou uma classe sua) e ganha um título novo a cada faixa de níveis. Dá para trocar a qualquer momento sem perder nada.

**Planos e bosses:** um plano com objetivo é dividido em etapas, cada uma com meta de XP e um mini-boss (5 questões um grau acima do seu, sem dica). Vencendo todos, o boss final é liberado. Você fica **Preparado** quando atinge a meta e vence o boss final.

**Streak:** dias seguidos com estudo; um dia de descanso por semana não quebra. O streak dá medalhas, mas não multiplica XP.

As regras completas, com cenários de conta fechada, estão em [shared/pontuacao.md](shared/pontuacao.md).

## Privacidade

Os alunos são, em geral, menores de idade. Por isso:

- O Level Up não pede nem guarda nome completo, escola, cidade, e-mail, telefone ou foto.
- **Nenhum dado sai do seu computador.** Tudo fica na pasta `estudos/`. Para apagar, rode `/configurar-level-up apagar` ou apague essa pasta.
- A única conexão externa é a busca na web que o agente já faz (nota de corte do SISU, repertório de redação, questões do INEP e aulas em vídeo do YouTube indicadas no fim das sessões), sem enviar dados do aluno.

## Bem-estar

O Level Up não monta planos com mais de 4 horas de estudo extra por dia nem sem um dia livre na semana, e inclui pausas nas sessões longas. Se você estiver cansado ou ansioso, diga isso no `/checkin` que o plano da semana seguinte fica mais leve. Se estiver passando por um momento difícil, converse com um adulto de confiança ou ligue para o **CVV – 188** (gratuito, 24 horas).

## Estrutura do plugin

```
.claude-plugin/plugin.json   # manifesto (nome level-up)
.claude-plugin/marketplace.json
CONTEXT.md                   # glossário do domínio
AGENTS.md                    # mapa das skills para Codex e Copilot (igual a .github/copilot-instructions.md)
shared/                      # motor comum, camada de dados, pontuação, fontes, formatos e templates
skills/<comando>/SKILL.md    # uma skill por comando
docs/                        # tutoriais (VS Code + Copilot, Codespaces no navegador)
manutencao/                  # conferência automática das regras (só para mantenedores)
```

Para validar o plugin: `claude plugin validate .` e `node --test manutencao/*.test.mjs`.

## Licença

[MIT](LICENSE)
