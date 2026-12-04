# Level Up

**Level Up** é um plugin do Claude que acompanha alunos do 1º ao 3º ano do ensino médio no Brasil, preparando para as provas da escola e para o ENEM. Ele monta aulas sob medida por disciplina, do tamanho exato do tempo que o aluno tem, cria planos de estudo, entrega cartões diários de revisão espaçada e motiva com XP, níveis, medalhas e streak.

Não precisa de Python nem de nenhum outro programa: funciona num computador Windows, Mac ou Linux só com o Claude.

> A especificação completa está em [SPEC.md](SPEC.md).

## Instalação (30 segundos)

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

> **Pode ignorar:** as opções de servidor e código de acesso são só para a [nuvem](#ranking-e-uso-no-celular-fase-2). Deixe em branco; se o conector `level-up` aparecer como desconectado, está tudo certo.

Os comandos podem aparecer com o prefixo do plugin, como `/level-up:matematica`. As duas formas valem, desde que não haja outro comando com o mesmo nome.

### Atualizar

```bash
claude plugin marketplace update level-up
```

```bash
claude plugin update level-up@level-up
```

Depois, reinicie o Claude Code. Para atualizar automaticamente, abra `/plugin` → **Marketplaces** → **level-up** → **Enable auto-update**.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/configurar-level-up` | Setup inicial e atualização do perfil |
| `/matematica`, `/portugues`, `/fisica`, `/quimica`, `/biologia`, `/historia`, `/geografia`, `/ingles`, `/espanhol`, `/filosofia`, `/sociologia` | Sessão de estudo de uma disciplina |
| `/redacao` | Tema, correção por competência e repertório |
| `/planejamento` | Intensivo para prova, plano semanal, mensal, anual e plano ENEM |
| `/cartoes` | Cartões do dia (flashcards, questão no estilo ENEM, redação) |
| `/checkin` | Revisão semanal do plano e replanejamento |
| `/placar` | XP, nível, medalhas, streak e evolução |

### Exemplos

```
/configurar-level-up
/matematica Adição, Subtração, Números Naturais, Mínimo Múltiplo Comum 1 hora
/biologia Divisão celular 45 min
/redacao tema
/redacao corrigir
/redacao repertorio desinformação nas redes sociais
/planejamento intensivo quimica 5 estequiometria, balanceamento
/planejamento semanal
/planejamento enem
/cartoes
/cartoes anki
/checkin
/placar
```

Uma sessão de disciplina sempre mostra o roteiro com os tempos antes de começar, corrige os exercícios um por vez (com dica e segunda tentativa), salva a aula e soma XP.

## Onde ficam os dados

Na fase 1, tudo fica **só no seu computador**, na pasta de estudos:

```
<pasta-de-estudos>/
├── CLAUDE.md, AGENTS.md, .github/copilot-instructions.md   # apontam para o perfil
└── estudos/
    ├── perfil.md            # seu perfil (rode /configurar-level-up para mudar)
    ├── progresso.json       # XP, streak, medalhas, histórico
    ├── caderno-de-erros.md  # questões erradas
    ├── revisoes.json        # fila de revisão espaçada
    ├── aulas/               # aulas salvas
    ├── planos/              # planos e agendas .ics
    └── cartoes/             # cartões do dia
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

| Ação | XP |
| --- | --- |
| Setup concluído | +100 (uma vez) |
| Sessão de disciplina concluída | +50 |
| Exercício certo na 1ª tentativa | +10 |
| Exercício certo na 2ª tentativa | +5 |
| Exercício errado, mas resolução revisada | +2 |
| Cartões do dia | +20 |
| Redação entregue para correção | +80 |
| Simulado concluído | +100, +50 se superar o anterior |
| Check-in semanal | +30 |
| Item do caderno de erros resolvido depois | +15 |

Streak de 7, 14 e 30 dias multiplica o XP por 1,1, 1,2 e 1,3. Um dia de descanso por semana não quebra o streak. Níveis: Calouro, Estudante (500), Dedicado (1.500), Veterano (4.000), Mestre (8.000) e Lenda do ENEM (15.000). As regras completas, com cenários de conferência, estão em [shared/pontuacao.md](shared/pontuacao.md).

## Ranking e uso no celular (fase 2)

A fase 2 usa o **servidor do Level Up na nuvem** (pasta [`servidor-mcp/`](servidor-mcp/README.md), Cloudflare Workers com banco D1, plano gratuito). Com ele:

- o mesmo perfil e o mesmo progresso funcionam no computador, no celular e no tablet;
- XP, streak, multiplicador, limite diário e medalhas são calculados no servidor;
- cada turma tem um placar (liga semanal e ranking de evolução), com uma página web só de leitura.

Quem cuida da turma publica o servidor uma vez e cria os códigos de turma (passo a passo em [`servidor-mcp/README.md`](servidor-mcp/README.md)). Depois, cada aluno:

1. Abre `https://<servidor>/entrar`, escolhe um apelido, cola o código da turma (se houver) e **guarda o código de acesso** que aparece.
2. Conecta o servidor:
   - **No celular, no tablet ou no app do computador:** no app do Claude, **Configurações → Conectores → Adicionar conector personalizado**, com a URL `https://<servidor>/mcp/<código de acesso>`.
   - **No Claude Code:** nas opções do plugin `level-up` (`/plugin`), preenche o endereço do servidor e o código de acesso.
3. Roda `/configurar-level-up`. Se já usava o modo local no computador, roda `/configurar-level-up nuvem` para levar o progresso.

Enquanto o servidor não estiver configurado, o plugin funciona normalmente no modo local; o conector do Level Up só aparece como desconectado no Claude Code.

O ranking é **amigável**: cada aluno corrige as próprias atividades com o seu próprio Claude, então não dá para garantir que ninguém trapaceie. Não use o ranking para dar prêmios.

## Privacidade

Os alunos são, em geral, menores de idade. Por isso:

- O Level Up não pede nem guarda nome completo, escola, cidade, e-mail, telefone ou foto. No ranking aparece só o apelido.
- **Modo local (fase 1):** os dados ficam só no computador do aluno, na pasta `estudos/`. Para apagar, basta apagar essa pasta.
- **Modo nuvem (fase 2):** o servidor guarda só o necessário (perfil de estudo, progresso, materiais e fila de revisão), identificado por um código de acesso, sem dados pessoais. O placar mostra apenas apelido, XP da semana, XP total, nível, streak, medalhas e data da última atividade. O aluno pode apagar tudo com `/configurar-level-up apagar`.
- Se o plugin for usado em grupo ou turma (por exemplo, por um professor), recomendamos pedir **autorização dos responsáveis** e explicar a eles quais dados o servidor guarda.

## Bem-estar

O Level Up não monta planos com mais de 4 horas de estudo extra por dia nem sem um dia livre na semana, e inclui pausas nas sessões longas. Se você estiver cansado ou ansioso, diga isso no `/checkin` que o plano da semana seguinte fica mais leve. Se estiver passando por um momento difícil, converse com um adulto de confiança ou ligue para o **CVV – 188** (gratuito, 24 horas).

## Estrutura do plugin

```
.claude-plugin/plugin.json   # manifesto (nome level-up)
.claude-plugin/marketplace.json
.mcp.json                    # conexão com o servidor da fase 2 (endereço e código nas opções do plugin)
shared/                      # motor comum, camada de dados, pontuação, fontes, formatos e templates
skills/<comando>/SKILL.md    # uma skill por comando
servidor-mcp/                # servidor da fase 2 (Cloudflare Workers + D1), projeto separado
```

Para validar o plugin: `claude plugin validate .`

## Licença

[MIT](LICENSE)
