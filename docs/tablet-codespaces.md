# Level Up no tablet com o GitHub Codespaces (modo experimental)

> **Em teste.** Este caminho ainda não foi testado do começo ao fim num tablet. Use por sua conta e conte como foi.

O **GitHub Codespaces** é o VS Code rodando num computador do GitHub e aberto no navegador. Assim, dá para usar o Level Up num tablet, de preferência com teclado. No celular funciona de forma limitada: dá para os `/cartoes` e o placar, mas a sessão completa fica desconfortável na tela pequena.

## O que você precisa saber antes

- **Os seus dados não ficam no aparelho.** Ficam no Codespace, que é um computador do GitHub. O Level Up em si continua sem enviar nada para fora: é você quem escolhe guardar os dados no seu próprio GitHub.
- **Codespaces parados são apagados** depois de um tempo sem uso. Para não perder o progresso, você precisa **salvar (fazer commit)** da pasta `estudos/` no seu repositório privado, como explicado abaixo. O Level Up não faz isso sozinho.
- **Custo:** a conta gratuita do GitHub tem uma cota mensal gratuita de Codespaces (confira o valor atual na [página de cobrança do Codespaces](https://docs.github.com/billing/managing-billing-for-your-products/managing-billing-for-github-codespaces/about-billing-for-github-codespaces)). O Student Pack aumenta a cota.
- **Agente:** é o mesmo Copilot Free do [tutorial do VS Code](instalacao-vscode-copilot.md), com o mesmo limite de mensagens.

## Passo a passo

1. Entre no GitHub pelo navegador do tablet.
2. Na página do [Level Up](https://github.com/allanguerreiro/level-up), clique em **Use this template → Create a new repository** e crie um repositório **privado** seu (ele guarda o seu progresso, então não deixe público).
3. No seu repositório: **Code → Codespaces → Create codespace**.
4. Siga o [tutorial do VS Code](instalacao-vscode-copilot.md) a partir do passo 6.

## Salvar o progresso

Faça isso ao fim de cada semana (por exemplo, depois do check-in):

1. O repositório do Level Up ignora a pasta `estudos/` por padrão. Na primeira vez, abra o arquivo `.gitignore` e apague a linha `estudos/`. Só faça isso no seu repositório **privado**.
2. No menu da esquerda, abra **Controle do código-fonte** (ícone de ramificação).
3. Escreva uma mensagem, por exemplo "progresso da semana", e clique em **Confirmar** (Commit) e depois em **Sincronizar** (Sync).

Se o Codespace for apagado, crie outro no mesmo repositório: a pasta `estudos/` volta junto.

## Outras opções que analisamos

| Opção | Por que não é a recomendação |
| --- | --- |
| vscode.dev / github.dev | Editor no navegador sem terminal; o agente e a escrita de arquivos são limitados. Ainda vamos testar. |
| App GitHub Mobile (chat do Copilot) | Não carrega as skills do repositório. |
| Apps de celular do Claude e do ChatGPT na conta gratuita | Sem plugins nem skills na conta gratuita. |
| Um site próprio do Level Up | Exigiria hospedar um site e um modelo de IA, o que contraria o "tudo local" e o custo zero. |
