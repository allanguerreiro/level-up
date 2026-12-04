// Worker do Level Up: servidor MCP, cadastro de alunos, turmas e placar web.
//
// Rotas:
//   POST /mcp                      MCP com "Authorization: Bearer <código de acesso>" (plugin no Claude Code)
//   POST /mcp/<código de acesso>   MCP com o código na URL (conector personalizado no app e no celular)
//   GET  /entrar  POST /entrar     cadastro do aluno: gera o código de acesso
//   GET  /placar/<código da turma> página só de leitura do placar
//   GET  /api/placar/<turma>       o mesmo placar em JSON
//   POST /admin/turmas             cria turma (Authorization: Bearer <ADMIN_TOKEN>)
//   GET  /admin  POST /admin       página para criar turma com a senha de administração

import { createMcpHandler } from "agents/mcp/server";
import placarHtml from "../placar-web/placar.html";
import { gerarCodigoAcesso, gerarCodigoTurma, hashCodigo, iguaisSeguro, normalizarCodigo } from "./codigos";
import { criarServidor } from "./ferramentas";
import { alunoPorHash, criarAluno, ErroDeUso, hoje, placarDaTurma, type Env } from "./servico";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function pagina(titulo: string, corpo: string, status = 200): Response {
  return new Response(
    `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(titulo)} · Level Up</title>
<style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-width:620px;margin:0 auto;padding:24px 16px;line-height:1.5;color:#1d1b2c;background:#f7f7fb}
@media(prefers-color-scheme:dark){body{color:#ecebf5;background:#14121f}input{background:#1e1b2e;color:#ecebf5}}
h1{font-size:1.5rem}label{display:block;margin:16px 0 4px;font-weight:600}input{width:100%;padding:10px;font-size:1rem;border:1px solid #c9c6da;border-radius:8px}
button{margin-top:20px;padding:10px 18px;font-size:1rem;border:0;border-radius:8px;background:#5b3df5;color:#fff;cursor:pointer}
code,.codigo{font-family:ui-monospace,Menlo,Consolas,monospace;background:rgba(91,61,245,.12);padding:2px 6px;border-radius:6px;word-break:break-all}
.codigo{display:block;font-size:1.3rem;padding:12px;margin:8px 0}.aviso{border-left:4px solid #e0a800;padding:8px 12px;background:rgba(224,168,0,.1)}small{color:#6b6880}</style>
</head><body>${corpo}</body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );
}

const json = (dados: unknown, status = 200) =>
  new Response(JSON.stringify(dados, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

function formularioEntrar(erro = "", turma = "", apelido = "") {
  return pagina(
    "Entrar",
    `<h1>Level Up · criar código de acesso</h1>
<p>O código de acesso guarda seu progresso na nuvem para você usar o Level Up no computador, no celular e no tablet. Não pedimos nome, e-mail nem escola.</p>
${erro ? `<p class="aviso">${esc(erro)}</p>` : ""}
<form method="post" action="/entrar">
<label for="apelido">Apelido para o placar</label>
<input id="apelido" name="apelido" required maxlength="24" placeholder="ex.: AnaFoguete" value="${esc(apelido)}">
<small>De 2 a 24 letras ou números, sem espaços. Não use seu nome completo.</small>
<label for="turma">Código da turma (opcional)</label>
<input id="turma" name="turma" maxlength="20" placeholder="ex.: T-ABCD-EF" value="${esc(turma)}">
<small>Se um professor ou colega criou uma turma, cole o código aqui para entrar no ranking.</small>
<button type="submit">Criar meu código</button>
</form>`,
    erro ? 400 : 200,
  );
}

async function entrar(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const apelido = String(form.get("apelido") ?? "");
  const turmaTexto = String(form.get("turma") ?? "").trim();
  const turma = turmaTexto ? normalizarCodigo(turmaTexto) : null;
  const codigo = gerarCodigoAcesso();
  try {
    await criarAluno(env, await hashCodigo(codigo), apelido, turma);
  } catch (e) {
    if (e instanceof ErroDeUso) return formularioEntrar(e.message, turmaTexto, apelido);
    throw e;
  }
  const base = new URL(request.url).origin;
  return pagina(
    "Seu código",
    `<h1>Pronto! Este é o seu código de acesso</h1>
<span class="codigo">${esc(codigo)}</span>
<p class="aviso"><strong>Guarde este código agora</strong> (por exemplo, num gerenciador de senhas ou anotado num lugar seguro). Ele não aparece de novo e é a única chave do seu progresso. Não compartilhe com ninguém.</p>
<h2>Conectar no app do Claude (computador, celular e tablet)</h2>
<ol><li>No app do Claude, abra <strong>Configurações → Conectores → Adicionar conector personalizado</strong>.</li>
<li>Nome: <code>Level Up</code>. URL:<br><span class="codigo">${esc(base)}/mcp/${esc(codigo)}</span></li>
<li>Numa conversa, rode <code>/configurar-level-up</code> (ou diga “configurar o Level Up”).</li></ol>
<h2>Conectar no Claude Code (plugin)</h2>
<p>Ao ativar o plugin <code>level-up</code>, preencha <em>Endereço do servidor</em> com <code>${esc(base)}</code> e <em>Código de acesso</em> com o código acima.</p>
${turma ? `<p>Você entrou na turma. Placar: <a href="/placar/${esc(turma)}">${esc(base)}/placar/${esc(turma)}</a></p>` : ""}`,
  );
}

async function criarTurma(request: Request, env: Env): Promise<Response> {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!env.ADMIN_TOKEN || !iguaisSeguro(token, env.ADMIN_TOKEN)) return json({ erro: "Não autorizado." }, 401);
  let nome = "";
  try {
    nome = String(((await request.json()) as { nome?: string }).nome ?? "").trim();
  } catch {
    /* corpo vazio ou inválido */
  }
  if (!nome || nome.length > 60) return json({ erro: "Informe o nome da turma (até 60 caracteres), por exemplo {\"nome\": \"3º B 2027\"}." }, 400);
  const codigo = gerarCodigoTurma();
  await env.DB.prepare("INSERT INTO turmas (codigo, nome, criada_em) VALUES (?, ?, ?)").bind(codigo, nome, hoje(env)).run();
  const base = new URL(request.url).origin;
  return json({ codigo_turma: codigo, nome, entrar: `${base}/entrar`, placar: `${base}/placar/${codigo}` }, 201);
}

function formularioAdmin(erro = "", nome = "") {
  return pagina(
    "Criar turma",
    `<h1>Level Up · criar turma</h1>
<p>Página de administração. Use a senha de administração (o <code>ADMIN_TOKEN</code> criado na publicação).</p>
${erro ? `<p class="aviso">${esc(erro)}</p>` : ""}
<form method="post" action="/admin">
<label for="nome">Nome da turma</label>
<input id="nome" name="nome" required maxlength="60" placeholder="ex.: 3º B 2027" value="${esc(nome)}">
<small>Não use o nome da escola nem da cidade.</small>
<label for="senha">Senha de administração</label>
<input id="senha" name="senha" type="password" required autocomplete="current-password">
<button type="submit">Criar turma</button>
</form>`,
    erro ? 400 : 200,
  );
}

async function criarTurmaPelaPagina(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  const nome = String(form.get("nome") ?? "").trim();
  const senha = String(form.get("senha") ?? "");
  if (!env.ADMIN_TOKEN || !iguaisSeguro(senha, env.ADMIN_TOKEN)) {
    await new Promise((r) => setTimeout(r, 1000)); // atrasa tentativas de adivinhar a senha
    return formularioAdmin("Senha de administração incorreta.", nome);
  }
  if (!nome || nome.length > 60) return formularioAdmin("Informe o nome da turma (até 60 caracteres).", nome);
  const codigo = gerarCodigoTurma();
  await env.DB.prepare("INSERT INTO turmas (codigo, nome, criada_em) VALUES (?, ?, ?)").bind(codigo, nome, hoje(env)).run();
  const base = new URL(request.url).origin;
  return pagina(
    "Turma criada",
    `<h1>Turma criada: ${esc(nome)}</h1>
<p>Código da turma:</p><span class="codigo">${esc(codigo)}</span>
<p>Passe para os alunos o código e o link de cadastro: <a href="/entrar">${esc(base)}/entrar</a></p>
<p>Placar da turma: <a href="/placar/${esc(codigo)}">${esc(base)}/placar/${esc(codigo)}</a></p>
<p><a href="/admin">Criar outra turma</a></p>`,
  );
}

async function mcp(request: Request, env: Env, ctx: ExecutionContext, codigoNaUrl: string | null): Promise<Response> {
  const url = new URL(request.url);
  const codigo = codigoNaUrl ?? request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const aluno = codigo ? await alunoPorHash(env, await hashCodigo(codigo)) : null;
  if (!aluno) {
    return json(
      { erro: "Código de acesso inválido ou ausente. Crie um em " + url.origin + "/entrar" },
      401,
    );
  }
  const handler = createMcpHandler(() => criarServidor(env, aluno), {
    route: url.pathname,
    authContext: { props: { alunoId: aluno.id } },
  });
  return handler(request, env, ctx);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const partes = url.pathname.split("/").filter(Boolean);
    try {
      if (partes[0] === "mcp" && partes.length <= 2) {
        return await mcp(request, env, ctx, partes[1] ? decodeURIComponent(partes[1]) : null);
      }
      if (url.pathname === "/entrar") {
        if (request.method === "POST") return await entrar(request, env);
        return formularioEntrar();
      }
      if (partes[0] === "placar" && partes.length === 2 && request.method === "GET") {
        return new Response(placarHtml, { headers: { "content-type": "text/html; charset=utf-8" } });
      }
      if (partes[0] === "api" && partes[1] === "placar" && partes.length === 3) {
        const placar = await placarDaTurma(env, normalizarCodigo(decodeURIComponent(partes[2])));
        return placar ? json(placar) : json({ erro: "Turma não encontrada." }, 404);
      }
      if (url.pathname === "/admin/turmas" && request.method === "POST") return await criarTurma(request, env);
      if (url.pathname === "/admin") {
        if (request.method === "POST") return await criarTurmaPelaPagina(request, env);
        return formularioAdmin();
      }
      if (url.pathname === "/") {
        return pagina(
          "Início",
          `<h1>Level Up</h1><p>Servidor do Level Up, o mentor de estudos para o ensino médio e o ENEM que roda no Claude.</p>
<p><a href="/entrar">Criar meu código de acesso</a></p>
<p><small>Guardamos só o necessário para estudar: perfil de estudo, progresso, materiais e fila de revisão, identificados por um código de acesso, sem dados pessoais. Para apagar tudo, rode <code>/configurar-level-up apagar</code> no Claude.</small></p>`,
        );
      }
      return json({ erro: "Não encontrado." }, 404);
    } catch (e) {
      console.error(e);
      if (String(e).includes("no such table")) {
        return json(
          { erro: "O banco de dados ainda não tem as tabelas. Rode `npm run db:migrate:remote` na pasta servidor-mcp e tente de novo." },
          503,
        );
      }
      return json({ erro: "Erro interno." }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
