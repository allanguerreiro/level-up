// Regras de negócio sobre o banco D1. As ferramentas MCP e a página web usam estas funções.

import { hojeNoFuso, inicioDaSemana, somarDias } from "./datas";
import {
  calcularResumo,
  MEDALHAS,
  TIPOS_EXERCICIO,
  XP_BASE,
  type Atividade,
  type TipoAtividade,
} from "./pontuacao";

export interface Env {
  DB: D1Database;
  FUSO?: string;
  ADMIN_TOKEN?: string;
}

export interface Aluno {
  id: string;
  turma: string | null;
  apelido: string;
  criado_em: string;
  ultima_atividade: string | null;
}

export class ErroDeUso extends Error {}

export const hoje = (env: Env) => hojeNoFuso(env.FUSO || "America/Sao_Paulo");

export const DISCIPLINAS = [
  "matematica",
  "portugues",
  "fisica",
  "quimica",
  "biologia",
  "historia",
  "geografia",
  "ingles",
  "espanhol",
  "filosofia",
  "sociologia",
  "redacao",
] as const;

const APELIDO_VALIDO = /^[\p{L}\p{N}_.-]{2,24}$/u;
export function validarApelido(apelido: string): string {
  const a = apelido.trim();
  if (!APELIDO_VALIDO.test(a)) {
    throw new ErroDeUso("Apelido inválido: use de 2 a 24 letras, números, ponto, hífen ou sublinhado, sem espaços.");
  }
  return a;
}

// ---------- Alunos ----------

export async function alunoPorHash(env: Env, hash: string): Promise<Aluno | null> {
  return env.DB.prepare(
    "SELECT id, turma, apelido, criado_em, ultima_atividade FROM alunos WHERE codigo_hash = ?",
  )
    .bind(hash)
    .first<Aluno>();
}

export async function criarAluno(env: Env, hash: string, apelido: string, turma: string | null): Promise<Aluno> {
  const a = validarApelido(apelido);
  if (turma) {
    const t = await env.DB.prepare("SELECT codigo FROM turmas WHERE codigo = ?").bind(turma).first();
    if (!t) throw new ErroDeUso("Código de turma não encontrado. Confira com quem criou a turma.");
    const qtd = await env.DB.prepare("SELECT COUNT(*) AS n FROM alunos WHERE turma = ?").bind(turma).first<{ n: number }>();
    if ((qtd?.n ?? 0) >= 100) throw new ErroDeUso("Esta turma já tem 100 alunos.");
    const repetido = await env.DB.prepare("SELECT 1 FROM alunos WHERE turma = ? AND apelido = ?").bind(turma, a).first();
    if (repetido) throw new ErroDeUso("Esse apelido já existe nesta turma. Escolha outro.");
  }
  const aluno: Aluno = { id: crypto.randomUUID(), turma, apelido: a, criado_em: hoje(env), ultima_atividade: null };
  await env.DB.prepare("INSERT INTO alunos (id, codigo_hash, turma, apelido, criado_em) VALUES (?, ?, ?, ?, ?)")
    .bind(aluno.id, hash, turma, a, aluno.criado_em)
    .run();
  return aluno;
}

export async function apagarAluno(env: Env, alunoId: string): Promise<void> {
  const tabelas = ["perfis", "atividades", "acertos", "redacoes", "simulados", "medalhas", "revisoes", "erros", "materiais"];
  await env.DB.batch([
    ...tabelas.map((t) => env.DB.prepare(`DELETE FROM ${t} WHERE aluno_id = ?`).bind(alunoId)),
    env.DB.prepare("DELETE FROM alunos WHERE id = ?").bind(alunoId),
  ]);
}

// ---------- Perfil ----------

export async function lerPerfil(env: Env, aluno: Aluno) {
  const p = await env.DB.prepare("SELECT conteudo, atualizado_em FROM perfis WHERE aluno_id = ?")
    .bind(aluno.id)
    .first<{ conteudo: string; atualizado_em: string }>();
  return p ? { existe: true, apelido: aluno.apelido, turma: aluno.turma, ...p } : { existe: false, apelido: aluno.apelido, turma: aluno.turma };
}

export async function salvarPerfil(env: Env, aluno: Aluno, conteudo: string, apelido?: string) {
  if (conteudo.length > 50_000) throw new ErroDeUso("Perfil grande demais (máximo de 50 mil caracteres).");
  const stmts = [
    env.DB.prepare(
      "INSERT INTO perfis (aluno_id, conteudo, atualizado_em) VALUES (?, ?, ?) " +
        "ON CONFLICT(aluno_id) DO UPDATE SET conteudo = excluded.conteudo, atualizado_em = excluded.atualizado_em",
    ).bind(aluno.id, conteudo, hoje(env)),
  ];
  if (apelido && apelido.trim() !== aluno.apelido) {
    const a = validarApelido(apelido);
    if (aluno.turma) {
      const repetido = await env.DB.prepare("SELECT 1 FROM alunos WHERE turma = ? AND apelido = ? AND id <> ?")
        .bind(aluno.turma, a, aluno.id)
        .first();
      if (repetido) throw new ErroDeUso("Esse apelido já existe nesta turma. Escolha outro.");
    }
    stmts.push(env.DB.prepare("UPDATE alunos SET apelido = ? WHERE id = ?").bind(a, aluno.id));
    aluno.apelido = a;
  }
  await env.DB.batch(stmts);
  return { salvo: true, apelido: aluno.apelido };
}

// ---------- Atividades e progresso ----------

interface LinhaAtividade extends Atividade {
  id: number;
  assunto: string | null;
  detalhe: string | null;
}

async function historicoDe(env: Env, alunoId: string): Promise<LinhaAtividade[]> {
  const r = await env.DB.prepare(
    "SELECT id, data, tipo, quantidade, xp, disciplina, assunto, detalhe FROM atividades WHERE aluno_id = ? ORDER BY data, id",
  )
    .bind(alunoId)
    .all<LinhaAtividade>();
  return r.results;
}

export interface RegistroAtividade {
  tipo: Exclude<TipoAtividade, "simulado_bonus" | "erro_resolvido">;
  quantidade?: number;
  disciplina?: string;
  assunto?: string;
  detalhe?: string;
  acertos?: { certas: number; total: number };
  redacao?: { tema?: string; c1: number; c2: number; c3: number; c4: number; c5: number };
  simulado?: { tipo?: string; certas: number; total: number };
}

export async function registrarAtividade(env: Env, aluno: Aluno, r: RegistroAtividade) {
  const dia = hoje(env);
  const historico = await historicoDe(env, aluno.id);
  const avisos: string[] = [];
  const linhas: { tipo: TipoAtividade; quantidade: number; xp: number }[] = [];

  const jaTem = (filtro: (a: LinhaAtividade) => boolean) => historico.some(filtro);
  let contar = true;
  if (r.tipo === "setup" && jaTem((a) => a.tipo === "setup")) {
    contar = false;
    avisos.push("O XP de boas-vindas já foi contado antes.");
  }
  if (r.tipo === "cartoes" && jaTem((a) => a.tipo === "cartoes" && a.data === dia)) {
    contar = false;
    avisos.push("Os cartões de hoje já foram contados. Nenhum XP novo.");
  }
  if (r.tipo === "checkin" && jaTem((a) => a.tipo === "checkin" && a.data >= inicioDaSemana(dia))) {
    contar = false;
    avisos.push("O check-in desta semana já foi contado. Nenhum XP novo.");
  }

  const quantidade = TIPOS_EXERCICIO.includes(r.tipo) ? Math.max(0, Math.min(50, Math.floor(r.quantidade ?? 1))) : 1;
  if (contar && quantidade > 0) linhas.push({ tipo: r.tipo, quantidade, xp: XP_BASE[r.tipo] * quantidade });

  const stmts: D1PreparedStatement[] = [];
  if (r.tipo === "simulado" && r.simulado && contar) {
    const { certas, total } = r.simulado;
    if (total <= 0 || certas < 0 || certas > total) throw new ErroDeUso("Simulado com números inválidos.");
    const percentual = Math.round((certas * 1000) / total) / 10;
    const anterior = await env.DB.prepare(
      "SELECT percentual FROM simulados WHERE aluno_id = ? ORDER BY data DESC, id DESC LIMIT 1",
    )
      .bind(aluno.id)
      .first<{ percentual: number }>();
    if (anterior && percentual > anterior.percentual) {
      linhas.push({ tipo: "simulado_bonus", quantidade: 1, xp: XP_BASE.simulado_bonus });
    }
    stmts.push(
      env.DB.prepare("INSERT INTO simulados (aluno_id, data, tipo, certas, total, percentual) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(aluno.id, dia, r.simulado.tipo ?? null, certas, total, percentual),
    );
  }
  if (r.tipo === "redacao" && r.redacao) {
    const notas = [r.redacao.c1, r.redacao.c2, r.redacao.c3, r.redacao.c4, r.redacao.c5];
    if (notas.some((n) => ![0, 40, 80, 120, 160, 200].includes(n))) {
      throw new ErroDeUso("Cada competência vale 0, 40, 80, 120, 160 ou 200.");
    }
    const total = notas.reduce((s, n) => s + n, 0);
    stmts.push(
      env.DB.prepare("INSERT INTO redacoes (aluno_id, data, tema, c1, c2, c3, c4, c5, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(aluno.id, dia, r.redacao.tema ?? null, ...notas, total),
    );
  }
  if (r.acertos) {
    const { certas, total } = r.acertos;
    if (total > 0 && certas >= 0 && certas <= total && r.disciplina) {
      stmts.push(
        env.DB.prepare("INSERT INTO acertos (aluno_id, data, disciplina, assunto, certas, total) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(aluno.id, dia, r.disciplina, r.assunto ?? null, certas, total),
      );
    }
  }
  for (const l of linhas) {
    stmts.push(
      env.DB.prepare(
        "INSERT INTO atividades (aluno_id, data, tipo, quantidade, xp, disciplina, assunto, detalhe) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      ).bind(aluno.id, dia, l.tipo, l.quantidade, l.xp, r.disciplina ?? null, r.assunto ?? null, r.detalhe ?? null),
    );
  }
  if (linhas.length) stmts.push(env.DB.prepare("UPDATE alunos SET ultima_atividade = ? WHERE id = ?").bind(dia, aluno.id));
  if (stmts.length) await env.DB.batch(stmts);

  return finalizarRegistro(env, aluno, historico, linhas, avisos);
}

async function finalizarRegistro(
  env: Env,
  aluno: Aluno,
  historicoAntes: Atividade[],
  linhas: { tipo: string; quantidade: number; xp: number }[],
  avisos: string[],
) {
  const dia = hoje(env);
  const antes = calcularResumo(historicoAntes, dia);
  const novas = linhas.map((l) => ({ data: dia, ...l }));
  const depois = calcularResumo([...historicoAntes, ...novas], dia);
  const medalhasNovas = await conferirMedalhas(env, aluno, depois.streak);
  return {
    registrado: linhas.map((l) => ({ tipo: l.tipo, quantidade: l.quantidade, xp_base: l.xp })),
    xp_ganho: depois.xp_total - antes.xp_total,
    xp_total: depois.xp_total,
    xp_hoje: depois.xp_hoje,
    streak: depois.streak,
    multiplicador: depois.multiplicador,
    nivel: depois.nivel,
    subiu_de_nivel: depois.nivel.numero > antes.nivel.numero,
    medalhas_novas: medalhasNovas.map((m) => ({ id: m, nome: MEDALHAS[m] })),
    avisos,
  };
}

async function conferirMedalhas(env: Env, aluno: Aluno, streak: number): Promise<string[]> {
  const dia = hoje(env);
  const ja = new Set(
    (await env.DB.prepare("SELECT medalha FROM medalhas WHERE aluno_id = ?").bind(aluno.id).all<{ medalha: string }>())
      .results.map((m) => m.medalha),
  );
  const c = await env.DB.prepare(
    `SELECT
       (SELECT COUNT(*) FROM atividades WHERE aluno_id = ?1 AND tipo = 'sessao') AS sessoes,
       (SELECT COUNT(*) FROM atividades WHERE aluno_id = ?1 AND tipo = 'simulado') AS simulados,
       (SELECT COALESCE(SUM(quantidade), 0) FROM atividades WHERE aluno_id = ?1
          AND tipo IN ('exercicio_1a', 'exercicio_2a', 'exercicio_revisado')) AS exercicios,
       (SELECT COALESCE(MAX(total), 0) FROM redacoes WHERE aluno_id = ?1) AS melhor_redacao,
       (SELECT COUNT(*) FROM erros WHERE aluno_id = ?1 AND status = 'aberto') AS erros_abertos,
       (SELECT COUNT(*) FROM erros WHERE aluno_id = ?1 AND status = 'resolvido') AS erros_resolvidos`,
  )
    .bind(aluno.id)
    .first<Record<string, number>>();
  const ganhou: string[] = [];
  const checar = (id: string, cond: boolean) => {
    if (cond && !ja.has(id)) ganhou.push(id);
  };
  checar("primeira-sessao", (c?.sessoes ?? 0) >= 1);
  checar("streak-7", streak >= 7);
  checar("streak-30", streak >= 30);
  checar("exercicios-100", (c?.exercicios ?? 0) >= 100);
  checar("simulado-completo", (c?.simulados ?? 0) >= 1);
  checar("redacao-800", (c?.melhor_redacao ?? 0) >= 800);
  checar("caderno-zerado", (c?.erros_abertos ?? 1) === 0 && (c?.erros_resolvidos ?? 0) >= 5);
  if (!ja.has("semana-completa")) {
    const perfil = await env.DB.prepare("SELECT conteudo FROM perfis WHERE aluno_id = ?").bind(aluno.id).first<{ conteudo: string }>();
    const lingua = /lingua:\s*["']?espanhol/.test(perfil?.conteudo ?? "") ? "espanhol" : "ingles";
    const exigidas = DISCIPLINAS.filter((d) => d !== "redacao" && d !== (lingua === "ingles" ? "espanhol" : "ingles"));
    const semana = (
      await env.DB.prepare(
        "SELECT DISTINCT disciplina FROM atividades WHERE aluno_id = ? AND data >= ? AND tipo = 'sessao'",
      )
        .bind(aluno.id, inicioDaSemana(dia))
        .all<{ disciplina: string }>()
    ).results.map((x) => x.disciplina);
    const redacao = await env.DB.prepare("SELECT 1 FROM atividades WHERE aluno_id = ? AND data >= ? AND tipo = 'redacao'")
      .bind(aluno.id, inicioDaSemana(dia))
      .first();
    checar("semana-completa", !!redacao && exigidas.every((d) => semana.includes(d)));
  }
  if (ganhou.length) {
    await env.DB.batch(
      ganhou.map((m) => env.DB.prepare("INSERT OR IGNORE INTO medalhas (aluno_id, medalha, data) VALUES (?, ?, ?)").bind(aluno.id, m, dia)),
    );
  }
  return ganhou;
}

export async function lerProgresso(env: Env, aluno: Aluno) {
  const dia = hoje(env);
  const historico = await historicoDe(env, aluno.id);
  const resumo = calcularResumo(historico, dia);
  const medalhas = (
    await env.DB.prepare("SELECT medalha, data FROM medalhas WHERE aluno_id = ? ORDER BY data").bind(aluno.id).all<{ medalha: string; data: string }>()
  ).results.map((m) => ({ id: m.medalha, nome: MEDALHAS[m.medalha] ?? m.medalha, data: m.data }));
  const desde = somarDias(inicioDaSemana(dia), -28);
  const acertos = (
    await env.DB.prepare(
      "SELECT data, disciplina, assunto, certas, total FROM acertos WHERE aluno_id = ? AND data >= ? ORDER BY data",
    )
      .bind(aluno.id, somarDias(desde, -28))
      .all()
  ).results;
  const redacoes = (
    await env.DB.prepare("SELECT data, tema, c1, c2, c3, c4, c5, total FROM redacoes WHERE aluno_id = ? ORDER BY data DESC LIMIT 10")
      .bind(aluno.id)
      .all()
  ).results;
  const simulados = (
    await env.DB.prepare("SELECT data, tipo, certas, total, percentual FROM simulados WHERE aluno_id = ? ORDER BY data DESC LIMIT 10")
      .bind(aluno.id)
      .all()
  ).results;
  const { xp_por_dia, ...semDias } = resumo;
  return {
    hoje: dia,
    ...semDias,
    medalhas,
    medalhas_disponiveis: MEDALHAS,
    acertos_ultimas_8_semanas: acertos,
    redacoes_recentes: redacoes,
    simulados_recentes: simulados,
    atividades_recentes: historico.slice(-30).map(({ id, ...a }) => a),
  };
}

// ---------- Revisões ----------

export interface ItemRevisao {
  id: string;
  proxima?: string | null;
  status?: string;
  [k: string]: unknown;
}

export async function lerRevisoes(env: Env, aluno: Aluno, somenteVencidos: boolean, disciplina?: string) {
  const dia = hoje(env);
  let sql = "SELECT dados FROM revisoes WHERE aluno_id = ?";
  const params: unknown[] = [aluno.id];
  if (somenteVencidos) {
    sql += " AND status = 'ativo' AND proxima IS NOT NULL AND proxima <= ?";
    params.push(dia);
  }
  sql += " ORDER BY proxima";
  const itens = (await env.DB.prepare(sql).bind(...params).all<{ dados: string }>()).results.map(
    (r) => JSON.parse(r.dados) as ItemRevisao,
  );
  return { hoje: dia, itens: disciplina ? itens.filter((i) => i.disciplina === disciplina) : itens };
}

export async function atualizarRevisoes(env: Env, aluno: Aluno, itens: ItemRevisao[]) {
  if (itens.length > 200) throw new ErroDeUso("Envie no máximo 200 itens por vez.");
  const total = await env.DB.prepare("SELECT COUNT(*) AS n FROM revisoes WHERE aluno_id = ?").bind(aluno.id).first<{ n: number }>();
  if ((total?.n ?? 0) + itens.length > 5000) throw new ErroDeUso("A fila de revisão chegou ao limite de 5.000 itens.");
  await env.DB.batch(
    itens.map((i) =>
      env.DB.prepare(
        "INSERT INTO revisoes (aluno_id, id, proxima, status, dados) VALUES (?, ?, ?, ?, ?) " +
          "ON CONFLICT(aluno_id, id) DO UPDATE SET proxima = excluded.proxima, status = excluded.status, dados = excluded.dados",
      ).bind(aluno.id, i.id, i.proxima ?? null, i.status ?? "ativo", JSON.stringify(i)),
    ),
  );
  return { atualizados: itens.length };
}

// ---------- Caderno de erros ----------

export interface NovoErro {
  disciplina: string;
  assunto?: string;
  questao?: string;
  resposta_aluno?: string;
  resposta_certa?: string;
  causa?: string;
}

export async function registrarErro(env: Env, aluno: Aluno, e: NovoErro) {
  const dia = hoje(env);
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM erros WHERE aluno_id = ? AND data = ?").bind(aluno.id, dia).first<{ n: number }>();
  const id = `E-${dia}-${String((n?.n ?? 0) + 1).padStart(2, "0")}`;
  await env.DB.prepare(
    "INSERT INTO erros (aluno_id, id, data, disciplina, assunto, questao, resposta_aluno, resposta_certa, causa) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(aluno.id, id, dia, e.disciplina, e.assunto ?? null, e.questao ?? null, e.resposta_aluno ?? null, e.resposta_certa ?? null, e.causa ?? null)
    .run();
  return { id };
}

export async function lerErros(env: Env, aluno: Aluno, f: { disciplina?: string; assunto?: string; status?: "aberto" | "resolvido" }) {
  let sql = "SELECT id, data, disciplina, assunto, questao, resposta_aluno, resposta_certa, causa, status, resolvido_em FROM erros WHERE aluno_id = ?";
  const p: unknown[] = [aluno.id];
  if (f.disciplina) (sql += " AND disciplina = ?"), p.push(f.disciplina);
  if (f.status) (sql += " AND status = ?"), p.push(f.status);
  if (f.assunto) (sql += " AND assunto LIKE ?"), p.push(`%${f.assunto}%`);
  sql += " ORDER BY data, id";
  return { itens: (await env.DB.prepare(sql).bind(...p).all()).results };
}

export async function resolverErro(env: Env, aluno: Aluno, id: string) {
  const e = await env.DB.prepare("SELECT status, disciplina, assunto FROM erros WHERE aluno_id = ? AND id = ?")
    .bind(aluno.id, id)
    .first<{ status: string; disciplina: string; assunto: string | null }>();
  if (!e) throw new ErroDeUso(`Item ${id} não encontrado no caderno de erros.`);
  if (e.status === "resolvido") {
    return { resolvido: true, avisos: ["Este item já estava resolvido. Nenhum XP novo."] };
  }
  const dia = hoje(env);
  const historico = await historicoDe(env, aluno.id);
  await env.DB.batch([
    env.DB.prepare("UPDATE erros SET status = 'resolvido', resolvido_em = ? WHERE aluno_id = ? AND id = ?").bind(dia, aluno.id, id),
    env.DB.prepare(
      "INSERT INTO atividades (aluno_id, data, tipo, quantidade, xp, disciplina, assunto, detalhe) VALUES (?, ?, 'erro_resolvido', 1, ?, ?, ?, ?)",
    ).bind(aluno.id, dia, XP_BASE.erro_resolvido, e.disciplina, e.assunto, id),
    env.DB.prepare("UPDATE alunos SET ultima_atividade = ? WHERE id = ?").bind(dia, aluno.id),
  ]);
  return finalizarRegistro(env, aluno, historico, [{ tipo: "erro_resolvido", quantidade: 1, xp: XP_BASE.erro_resolvido }], []);
}

// ---------- Materiais ----------

const CAMINHO_VALIDO = /^(aulas|planos|cartoes)\/[a-z0-9][a-z0-9._-]{0,150}\.(md|csv|ics)$/;

export async function salvarMaterial(env: Env, aluno: Aluno, caminho: string, conteudo: string) {
  if (!CAMINHO_VALIDO.test(caminho)) {
    throw new ErroDeUso("Caminho inválido. Use aulas/, planos/ ou cartoes/ seguido de um nome em minúsculas, sem acento, terminado em .md, .csv ou .ics.");
  }
  if (conteudo.length > 200_000) throw new ErroDeUso("Material grande demais (máximo de 200 mil caracteres).");
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM materiais WHERE aluno_id = ?").bind(aluno.id).first<{ n: number }>();
  if ((n?.n ?? 0) >= 3000) throw new ErroDeUso("Limite de 3.000 materiais atingido.");
  await env.DB.prepare(
    "INSERT INTO materiais (aluno_id, caminho, conteudo, atualizado_em) VALUES (?, ?, ?, ?) " +
      "ON CONFLICT(aluno_id, caminho) DO UPDATE SET conteudo = excluded.conteudo, atualizado_em = excluded.atualizado_em",
  )
    .bind(aluno.id, caminho, conteudo, hoje(env))
    .run();
  return { salvo: caminho };
}

export async function lerMaterial(env: Env, aluno: Aluno, caminho?: string, prefixo?: string) {
  if (caminho) {
    const m = await env.DB.prepare("SELECT caminho, conteudo, atualizado_em FROM materiais WHERE aluno_id = ? AND caminho = ?")
      .bind(aluno.id, caminho)
      .first();
    return m ?? { existe: false, caminho };
  }
  const r = await env.DB.prepare(
    "SELECT caminho, atualizado_em, LENGTH(conteudo) AS tamanho FROM materiais WHERE aluno_id = ? AND caminho LIKE ? ORDER BY caminho DESC LIMIT 200",
  )
    .bind(aluno.id, `${prefixo ?? ""}%`)
    .all();
  return { arquivos: r.results };
}

// ---------- Importação do modo local ----------

export interface Importacao {
  historico: { data: string; tipo: string; quantidade?: number; disciplina?: string; assunto?: string; detalhe?: string }[];
  acertos?: { data: string; disciplina: string; assunto?: string; certas: number; total: number }[];
  redacoes?: { data: string; tema?: string; c1: number; c2: number; c3: number; c4: number; c5: number }[];
  simulados?: { data: string; tipo?: string; certas: number; total: number }[];
  erros?: (NovoErro & { id: string; data: string; status?: string; resolvido_em?: string })[];
  revisoes?: ItemRevisao[];
}

export async function importarLocal(env: Env, aluno: Aluno, imp: Importacao) {
  const ja = await env.DB.prepare("SELECT COUNT(*) AS n FROM atividades WHERE aluno_id = ?").bind(aluno.id).first<{ n: number }>();
  if ((ja?.n ?? 0) > 0) {
    throw new ErroDeUso("Este código de acesso já tem progresso na nuvem. A importação só pode ser feita uma vez, antes de qualquer atividade.");
  }
  const dia = hoje(env);
  const okData = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= dia;
  const stmts: D1PreparedStatement[] = [];
  let ignoradas = 0;
  for (const a of imp.historico.slice(0, 20000)) {
    const tipo = a.tipo as TipoAtividade;
    if (!okData(a.data) || !(tipo in XP_BASE)) {
      ignoradas++;
      continue;
    }
    const q = TIPOS_EXERCICIO.includes(tipo) ? Math.max(1, Math.min(50, Math.floor(a.quantidade ?? 1))) : 1;
    stmts.push(
      env.DB.prepare(
        "INSERT INTO atividades (aluno_id, data, tipo, quantidade, xp, disciplina, assunto, detalhe, importada) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)",
      ).bind(aluno.id, a.data, tipo, q, XP_BASE[tipo] * q, a.disciplina ?? null, a.assunto ?? null, a.detalhe ?? null),
    );
  }
  for (const x of imp.acertos ?? []) {
    if (okData(x.data) && x.total > 0 && x.certas >= 0 && x.certas <= x.total) {
      stmts.push(
        env.DB.prepare("INSERT INTO acertos (aluno_id, data, disciplina, assunto, certas, total) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(aluno.id, x.data, x.disciplina, x.assunto ?? null, x.certas, x.total),
      );
    }
  }
  for (const x of imp.redacoes ?? []) {
    const notas = [x.c1, x.c2, x.c3, x.c4, x.c5];
    if (okData(x.data) && notas.every((n) => [0, 40, 80, 120, 160, 200].includes(n))) {
      stmts.push(
        env.DB.prepare("INSERT INTO redacoes (aluno_id, data, tema, c1, c2, c3, c4, c5, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(aluno.id, x.data, x.tema ?? null, ...notas, notas.reduce((s, n) => s + n, 0)),
      );
    }
  }
  for (const x of imp.simulados ?? []) {
    if (okData(x.data) && x.total > 0 && x.certas >= 0 && x.certas <= x.total) {
      stmts.push(
        env.DB.prepare("INSERT INTO simulados (aluno_id, data, tipo, certas, total, percentual) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(aluno.id, x.data, x.tipo ?? null, x.certas, x.total, Math.round((x.certas * 1000) / x.total) / 10),
      );
    }
  }
  for (const e of imp.erros ?? []) {
    stmts.push(
      env.DB.prepare(
        "INSERT OR REPLACE INTO erros (aluno_id, id, data, disciplina, assunto, questao, resposta_aluno, resposta_certa, causa, status, resolvido_em) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      ).bind(
        aluno.id, e.id, e.data, e.disciplina, e.assunto ?? null, e.questao ?? null, e.resposta_aluno ?? null,
        e.resposta_certa ?? null, e.causa ?? null, e.status === "resolvido" ? "resolvido" : "aberto", e.resolvido_em ?? null,
      ),
    );
  }
  for (const i of (imp.revisoes ?? []).slice(0, 5000)) {
    stmts.push(
      env.DB.prepare("INSERT OR REPLACE INTO revisoes (aluno_id, id, proxima, status, dados) VALUES (?, ?, ?, ?, ?)")
        .bind(aluno.id, i.id, i.proxima ?? null, i.status ?? "ativo", JSON.stringify(i)),
    );
  }
  const ultima = imp.historico.map((a) => a.data).filter(okData).sort().pop();
  if (ultima) stmts.push(env.DB.prepare("UPDATE alunos SET ultima_atividade = ? WHERE id = ?").bind(ultima, aluno.id));
  for (let i = 0; i < stmts.length; i += 100) await env.DB.batch(stmts.slice(i, i + 100));
  const novas = await conferirMedalhas(env, aluno, calcularResumo(await historicoDe(env, aluno.id), dia).streak);
  const progresso = await lerProgresso(env, aluno);
  return {
    importado: true,
    atividades_ignoradas: ignoradas,
    medalhas_recalculadas: novas.map((m) => MEDALHAS[m]),
    xp_total: progresso.xp_total,
    nivel: progresso.nivel,
    streak: progresso.streak,
  };
}

// ---------- Placar da turma ----------

export async function placarDaTurma(env: Env, turma: string) {
  const t = await env.DB.prepare("SELECT codigo, nome FROM turmas WHERE codigo = ?").bind(turma).first<{ codigo: string; nome: string }>();
  if (!t) return null;
  const dia = hoje(env);
  const segunda = inicioDaSemana(dia);
  const alunos = (
    await env.DB.prepare("SELECT id, apelido, ultima_atividade FROM alunos WHERE turma = ?").bind(turma).all<{ id: string; apelido: string; ultima_atividade: string | null }>()
  ).results;
  const linhas = [];
  for (const a of alunos) {
    const historico = await historicoDe(env, a.id);
    const r = calcularResumo(historico, dia);
    const medalhas = (
      await env.DB.prepare("SELECT medalha FROM medalhas WHERE aluno_id = ?").bind(a.id).all<{ medalha: string }>()
    ).results.map((m) => MEDALHAS[m.medalha] ?? m.medalha);
    const ac = await env.DB.prepare(
      `SELECT
         SUM(CASE WHEN data >= ?2 THEN certas END) AS c_sem, SUM(CASE WHEN data >= ?2 THEN total END) AS t_sem,
         SUM(CASE WHEN data < ?2 AND data >= ?3 THEN certas END) AS c_ant, SUM(CASE WHEN data < ?2 AND data >= ?3 THEN total END) AS t_ant
       FROM acertos WHERE aluno_id = ?1`,
    )
      .bind(a.id, segunda, somarDias(segunda, -28))
      .first<{ c_sem: number | null; t_sem: number | null; c_ant: number | null; t_ant: number | null }>();
    let evolucao: number | null = null;
    if (ac?.t_sem && ac?.t_ant) {
      evolucao = Math.round((((ac.c_sem ?? 0) / ac.t_sem - (ac.c_ant ?? 0) / ac.t_ant) * 1000)) / 10;
    }
    // Só os campos permitidos pela especificação aparecem no placar.
    linhas.push({
      apelido: a.apelido,
      xp_semana: r.xp_liga_semana,
      xp_total: r.xp_total,
      nivel: r.nivel.nome,
      streak: r.streak,
      medalhas,
      ultima_atividade: a.ultima_atividade,
      _evolucao: evolucao,
    });
  }
  const liga = [...linhas]
    .sort((x, y) => y.xp_semana - x.xp_semana || y.xp_total - x.xp_total)
    .map(({ _evolucao, ...l }, i) => ({ posicao: i + 1, ...l }));
  const evolucao = linhas
    .filter((l) => l._evolucao !== null)
    .sort((x, y) => (y._evolucao ?? 0) - (x._evolucao ?? 0))
    .map((l, i) => ({ posicao: i + 1, apelido: l.apelido, melhora_pontos_percentuais: l._evolucao }));
  return {
    turma: t.nome,
    semana_desde: segunda,
    atualizado_em: dia,
    liga_semanal: liga,
    ranking_evolucao: evolucao,
    observacao: "Ranking amigável: cada aluno corrige as próprias atividades com o próprio Claude. Não vale prêmios.",
  };
}
