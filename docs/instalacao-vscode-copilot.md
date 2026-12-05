# Level Up no VS Code com o GitHub Copilot gratuito

Este é o caminho para usar o Level Up **sem plano pago**: o VS Code é gratuito e o GitHub Copilot tem um plano gratuito (Copilot Free).

> **Capturas de tela:** a incluir antes do release (uma por passo).

## Passo a passo

1. **Instale o VS Code:** baixe em [code.visualstudio.com](https://code.visualstudio.com/) e instale.
2. **Ative o Copilot Free:** crie ou entre numa conta do GitHub. No VS Code, clique no ícone do Copilot (no alto ou na barra de baixo) → **Entrar** e siga os passos.
3. **Baixe o Level Up:** na página do [Level Up no GitHub](https://github.com/allanguerreiro/level-up), clique em **Code → Download ZIP**.
4. **Descompacte** o ZIP numa pasta escolhida, por exemplo `Documentos/LevelUp`.
5. **Abra a pasta no VS Code:** **Arquivo → Abrir pasta…** e escolha a pasta descompactada (a que tem o `README.md` dentro). Se o VS Code perguntar, confie no autor da pasta.
6. **Abra o chat do Copilot**, escolha o modo **Agente** e escreva: `configurar o Level Up`.
7. **Responda à entrevista.** Depois, use os pedidos do dia a dia em palavras:
   - "estudar matemática, funções, 30 minutos"
   - "cartões do dia"
   - "meu placar"
   - "montar plano de estudos"

Seus dados ficam na pasta `estudos/`, dentro da pasta do Level Up, só no seu computador.

## A cota do Copilot Free

O Copilot Free tem um **limite mensal** de mensagens de chat e de agente. Numa sessão de estudo, cada resposta sua ao exercício gasta uma mensagem.

- **Para economizar:** durante a sessão, diga "manda as questões de uma vez". O Level Up passa a mandar 3 questões por mensagem e corrige as três juntas.
- **Estimativa:** uma sessão típica de 30 minutos consome cerca de **(a medir)** mensagens, o que dá para cerca de **(a medir)** sessões por mês.
- Os `/cartoes` (cartões do dia) gastam poucas mensagens e mantêm o seu streak.
- Confira a cota atual na [página de planos do Copilot](https://github.com/features/copilot/plans).

### Estudante? Use o Student Pack

Estudantes verificados pelo **GitHub Education** (Student Developer Pack) recebem o **Copilot Pro sem custo**, com uma cota bem maior. Alunos do ensino médio podem pedir com um comprovante escolar em [education.github.com](https://education.github.com/). Confira as regras atuais no site.

## Atualizar para uma versão nova

Na instalação pelo ZIP, o seu progresso fica dentro da pasta do Level Up. Para não perder nada:

1. Baixe e descompacte a versão nova numa **pasta nova**.
2. **Copie a pasta `estudos/`** da versão antiga para dentro da pasta nova.
3. Abra a pasta nova no VS Code.
4. No chat, escreva `configurar o Level Up`. Ele reconhece o seu perfil e migra os dados, se for preciso.

Depois de conferir que está tudo certo (`meu placar`), você pode apagar a pasta antiga.

## Problemas comuns

**O Copilot não acha as skills** (ele responde de forma genérica, sem entrevista nem roteiro):
- Confira se o chat está no modo **Agente**, e não em "Ask" ou "Edit".
- Confira se a pasta aberta é a do Level Up (passo 5).
- Peça de forma explícita: "leia o arquivo `skills/configurar-level-up/SKILL.md` e siga as instruções". Depois do setup, os arquivos `AGENTS.md` e `.github/copilot-instructions.md` passam a apontar o caminho para o agente.

**Acabou a cota do Copilot Free:**
- A cota volta no mês seguinte. Até lá, os seus dados continuam salvos na pasta `estudos/`.
- Veja o Student Pack (acima).

**Abri a pasta errada** (por exemplo, a pasta acima da descompactada, ou a pasta `Downloads`):
- Feche a pasta (**Arquivo → Fechar pasta**) e abra a pasta que tem o `README.md` do Level Up dentro.
- Se o setup já tiver criado uma pasta `estudos/` no lugar errado, mova essa pasta para dentro da pasta do Level Up.
