# Servidor MCP do Level Up (fase 2)

Servidor remoto que leva o Level Up para o celular e o tablet e mantém o placar por turma. Roda no **Cloudflare Workers** com banco **D1**, no plano gratuito.

- Guarda perfil de estudo, progresso, fila de revisão, caderno de erros e materiais, identificados só por um **código de acesso** (`LU-XXXX-XXXX-XXXX`). Nada de e-mail, nome completo, escola ou cidade.
- Calcula XP, streak, multiplicador, limite diário do ranking e medalhas no servidor, com as regras de `shared/pontuacao.md`.
- Página web só de leitura com o placar de cada turma.

> Só quem **publica** o servidor (por exemplo, o professor ou o responsável pela turma) precisa do Node.js. Os alunos não instalam nada.

## Publicar (uma vez)

Pré-requisitos: uma conta na Cloudflare e o [Node.js](https://nodejs.org) 20 ou mais recente no computador de quem vai publicar.

No terminal (no Windows, o PowerShell), dentro da pasta `servidor-mcp` do repositório:

```bash
# 1. Instalar as dependências (npm ci usa as versões exatas do package-lock.json,
#    sem alterar o arquivo)
npm ci

# 2. Entrar na sua conta da Cloudflare (abre o navegador)
npx wrangler login

# 3. Criar o banco de dados
npx wrangler d1 create levelup
```

O passo 3 mostra um `database_id`. Copie esse valor para o campo `database_id` em `wrangler.jsonc`. (Na conta do Allan o banco já foi criado e o id já está no arquivo: pule o passo 3.)

```bash
# 4. Criar as tabelas no banco
npm run db:migrate:remote

# 5. Criar a senha de administração (usada só para criar turmas).
#    O comando pede para você digitar uma senha longa; guarde-a num lugar seguro.
npx wrangler secret put ADMIN_TOKEN

# 6. Publicar
npm run deploy
```

O passo 6 mostra o endereço do servidor, algo como `https://levelup-mcp.<seu-subdominio>.workers.dev`. Abra esse endereço no navegador para conferir.

Para atualizar depois de mudar o código: `npm run deploy` (e `npm run db:migrate:remote` se houver migração nova em `migrations/`).

## Criar uma turma

O jeito mais fácil é pela página `https://levelup-mcp.<seu-subdominio>.workers.dev/admin`: digite o nome da turma e a senha de administração (`ADMIN_TOKEN`). A página mostra o código da turma e os links de cadastro e do placar.

Também dá para criar pelo terminal:

```bash
curl -X POST https://levelup-mcp.<seu-subdominio>.workers.dev/admin/turmas \
  -H "Authorization: Bearer <ADMIN_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"nome": "3º B 2027"}'
```

No PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri https://levelup-mcp.<seu-subdominio>.workers.dev/admin/turmas `
  -Headers @{ Authorization = "Bearer <ADMIN_TOKEN>" } `
  -ContentType "application/json" -Body '{"nome": "3º B 2027"}'
```

A resposta traz o `codigo_turma` (por exemplo, `T-ABCD-EF`), o link de cadastro e o link do placar. Não use o nome da escola nem da cidade no nome da turma.

## Cadastro dos alunos

1. O aluno abre `https://<servidor>/entrar`, escolhe um apelido e, se for o caso, cola o código da turma.
2. A página mostra o **código de acesso** e a URL do conector. O aluno deve guardar o código: ele não aparece de novo.
3. Conectar:
   - **App do Claude (computador, celular, tablet):** Configurações → Conectores → Adicionar conector personalizado, com a URL `https://<servidor>/mcp/<código de acesso>`.
   - **Claude Code (plugin `level-up`):** nas opções do plugin (`/plugin` → level-up → configurar), preencher o endereço do servidor e o código de acesso.
4. Rodar `/configurar-level-up` (ou `/configurar-level-up nuvem` para levar o progresso que já está no computador).

## Placar

- Página: `https://<servidor>/placar/<código da turma>` (só leitura).
- JSON: `https://<servidor>/api/placar/<código da turma>`.
- Mostra apenas apelido, XP da semana (liga), XP total, nível, streak, medalhas e data da última atividade. A liga zera toda segunda-feira e conta no máximo 400 XP por dia. Há também o ranking de evolução (melhora percentual de acertos em relação às 4 semanas anteriores).
- O ranking é amigável: cada aluno corrige as próprias atividades com o próprio Claude. Não use para dar prêmios.

## Ferramentas MCP

| Ferramenta | Função |
| --- | --- |
| `levelup_perfil_ler` / `levelup_perfil_salvar` | Perfil do aluno |
| `levelup_atividade_registrar` | Registra uma atividade e devolve XP ganho, streak, nível e medalhas novas |
| `levelup_progresso_ler` | XP, nível, streak, medalhas, acertos, redações e simulados |
| `levelup_revisoes_ler` / `levelup_revisoes_atualizar` | Fila de revisão espaçada |
| `levelup_erro_registrar` / `levelup_erros_ler` / `levelup_erro_resolver` | Caderno de erros |
| `levelup_material_salvar` / `levelup_material_ler` | Aulas, planos e cartões |
| `levelup_placar` | Ranking da turma (liga semanal e evolução) |
| `levelup_dados_apagar` | Exclusão de todos os dados do aluno |
| `levelup_importar_local` | Migração do modo local (usada pelo `/configurar-level-up nuvem`) |

## Privacidade e segurança

- O banco guarda o código de acesso só como hash SHA-256. Quem tem o código acessa os dados daquele aluno, por isso ele deve ser tratado como senha. No app do Claude, o código vai na URL do conector.
- Dados guardados: apelido, turma, perfil de estudo (o texto do `perfil.md`), atividades com data e XP, acertos, notas de redação e simulado, medalhas, fila de revisão, caderno de erros e materiais de estudo.
- `/configurar-level-up apagar` (ferramenta `levelup_dados_apagar`) apaga tudo do aluno, inclusive o código.
- Se o servidor for usado com uma turma, peça autorização dos responsáveis e explique quais dados são guardados.
- A página `/entrar` não tem limite de cadastros por pessoa. Se for divulgar o endereço publicamente, considere ativar uma regra de limite de requisições (rate limiting) no painel da Cloudflare.

## Desenvolvimento

```bash
npm ci
npm test                    # cenários de pontuação de shared/pontuacao.md
npm run typecheck
echo "ADMIN_TOKEN=teste-local" > .dev.vars
npm run db:migrate:local
npm run dev                 # http://localhost:8787
```

Estrutura:

```
src/index.ts        rotas do Worker (MCP, /entrar, placar, admin)
src/ferramentas.ts  ferramentas levelup_*
src/servico.ts      regras de negócio sobre o D1
src/pontuacao.ts    XP, streak, multiplicador, limite diário, níveis
src/datas.ts        datas no fuso de Brasília
src/codigos.ts      códigos de acesso e de turma
migrations/         esquema do banco
placar-web/         página do placar
test/               testes dos cenários de pontuação
```
