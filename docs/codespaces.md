# Level Up no navegador com o GitHub Codespaces (sem instalar nada)

O **GitHub Codespaces** é o VS Code rodando num computador do GitHub e aberto no navegador. Com ele, você usa o Level Up **sem instalar o VS Code e sem baixar o ZIP**: basta uma conta gratuita do GitHub e um navegador.

| Aparelho | Como fica | Testado |
| --- | --- | --- |
| **Computador** (inclusive o da escola, lan house ou Chromebook) | Igual ao VS Code instalado, com tela grande e teclado | Ainda não, mas é o mesmo VS Code do tutorial |
| **Tablet**, de preferência com teclado | É o caminho recomendado para quem não tem computador | Ainda não |
| **Celular** | Funciona, inclusive a sessão completa, mas a tela pequena e o teclado virtual cansam. Serve bem para os `cartões do dia`, o `meu placar` e uma sessão curta | Sim, Android (05/12/2026) |

> **Tem computador próprio e pode instalar programas?** Prefira o [tutorial do VS Code](instalacao-vscode-copilot.md): os dados ficam no seu computador, não há limite de horas de Codespaces e não precisa de commit para salvar. O Codespaces é a opção para quando não dá para instalar nada.

## O que você precisa saber antes

- **Os seus dados não ficam no aparelho.** Ficam no Codespace, que é um computador do GitHub. O Level Up em si continua sem enviar nada para fora: é você quem escolhe guardar os dados no seu próprio GitHub.
- **Codespaces parados são apagados** depois de um tempo sem uso. Para não perder o progresso, você precisa **salvar (fazer commit)** da pasta `estudos/` no seu repositório privado, como explicado abaixo. O Level Up não faz isso sozinho.
- **Custo:** a conta gratuita do GitHub tem uma cota mensal gratuita de Codespaces, contada em horas de uso (confira o valor atual na [página de cobrança do Codespaces](https://docs.github.com/billing/managing-billing-for-your-products/managing-billing-for-github-codespaces/about-billing-for-github-codespaces)). Em 06/12/2026 eram 120 horas-núcleo por mês (cerca de 60 horas numa máquina de 2 núcleos) e 15 GB de armazenamento. Para quem estuda cerca de 1 hora por dia, costuma bastar.
- **Agente:** é o mesmo Copilot Free do [tutorial do VS Code](instalacao-vscode-copilot.md), com a mesma cota mensal de créditos.
- **Precisa de internet** o tempo todo.

## Passo a passo

1. Entre no GitHub pelo navegador.
2. Na página do [Level Up](https://github.com/allanguerreiro/level-up), clique em **Use this template → Create a new repository** e crie um repositório **privado** seu (ele guarda o seu progresso, então não deixe público).
3. No seu repositório: **Code → Codespaces → Create codespace**. Na próxima vez, abra o mesmo Codespace por esse menu, em vez de criar outro.
4. Siga o [tutorial do VS Code](instalacao-vscode-copilot.md) a partir do passo 6.

## Não gastar a cota à toa

O Codespace conta horas enquanto está ligado, mesmo sem uso, até desligar sozinho depois de um tempo parado. Ao terminar de estudar:

- salve o progresso (seção abaixo), se for o fim da semana;
- no seu repositório, abra **Code → Codespaces**, clique nos **três pontinhos** do seu Codespace e escolha **Stop codespace** (Parar).

## Dicas para o celular

- No Chrome, ative **"Site para computador"** no menu e use o celular **deitado**.
- Feche a barra lateral e deixe só o chat do Copilot aberto.
- Confira se o chat está no modo **Agente** e com o modelo **Auto**. Se aparecer oferta de assinatura, provavelmente foi escolhido um modelo que o Copilot Free não cobre, ou você está no Copilot do site github.com, e não no Codespace (o "agente na nuvem" do site é pago).
- Durante a sessão, peça "manda as questões de uma vez": são menos mensagens para digitar.
- Um teclado Bluetooth ajuda muito.

## Salvar o progresso

Faça isso ao fim de cada semana (por exemplo, depois do check-in):

1. O repositório do Level Up ignora a pasta `estudos/` por padrão. Na primeira vez, abra o arquivo `.gitignore` e apague a linha `estudos/`. Só faça isso no seu repositório **privado**.
2. No menu da esquerda, abra **Controle do código-fonte** (ícone de ramificação).
3. Escreva uma mensagem, por exemplo "progresso da semana", e clique em **Confirmar** (Commit) e depois em **Sincronizar** (Sync).

Se o Codespace for apagado, crie outro no mesmo repositório: a pasta `estudos/` volta junto.

## Atualizar para uma versão nova

O seu repositório foi criado a partir do template, então **não recebe sozinho** as versões novas do Level Up. Para atualizar (de preferência num computador; este passo a passo ainda não foi testado):

1. Salve o progresso (seção acima).
2. No Codespace antigo, clique com o botão direito na pasta `estudos/` → **Baixar** (Download) e guarde a pasta no aparelho.
3. Crie um repositório novo pelo template do Level Up, também **privado**, e abra um Codespace nele.
4. Arraste a pasta `estudos/` baixada para a lista de arquivos do Codespace novo.
5. No chat, escreva `configurar o Level Up`. Ele reconhece o seu perfil e migra os dados, se for preciso.
6. Faça o passo 1 de "Salvar o progresso" no repositório novo e salve.

Depois de conferir que está tudo certo (`meu placar`), você pode apagar o repositório antigo.

## Outras opções que analisamos

| Opção | Por que não é a recomendação |
| --- | --- |
| vscode.dev / github.dev | Editor no navegador sem terminal; o agente e a escrita de arquivos são limitados. Ainda vamos testar. |
| App GitHub Mobile (chat do Copilot) | Não carrega as skills do repositório. |
| Apps de celular do Claude e do ChatGPT na conta gratuita | Sem plugins nem skills na conta gratuita. |
| Um site próprio do Level Up | Exigiria hospedar um site e um modelo de IA, o que contraria o "tudo local" e o custo zero. |
