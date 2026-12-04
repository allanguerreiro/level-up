// Regras de pontuação do Level Up, espelhando shared/pontuacao.md do plugin.
// Funções puras: recebem o histórico e a data de hoje e devolvem os números.

import { somarDias, inicioDaSemana } from "./datas";

export const XP_BASE = {
  setup: 100,
  sessao: 50,
  exercicio_1a: 10,
  exercicio_2a: 5,
  exercicio_revisado: 2,
  cartoes: 20,
  redacao: 80,
  simulado: 100,
  simulado_bonus: 50,
  checkin: 30,
  erro_resolvido: 15,
} as const;

export type TipoAtividade = keyof typeof XP_BASE;
export const TIPOS = Object.keys(XP_BASE) as TipoAtividade[];
export const TIPOS_EXERCICIO: TipoAtividade[] = ["exercicio_1a", "exercicio_2a", "exercicio_revisado"];

export const LIMITE_DIARIO_RANKING = 400;

export const NIVEIS = [
  { nome: "Calouro", minimo: 0 },
  { nome: "Estudante", minimo: 500 },
  { nome: "Dedicado", minimo: 1500 },
  { nome: "Veterano", minimo: 4000 },
  { nome: "Mestre", minimo: 8000 },
  { nome: "Lenda do ENEM", minimo: 15000 },
] as const;

export const MEDALHAS: Record<string, string> = {
  "primeira-sessao": "Primeira sessão",
  "streak-7": "7 dias seguidos",
  "streak-30": "30 dias seguidos",
  "caderno-zerado": "Caderno de erros zerado",
  "redacao-800": "Primeira redação 800+",
  "exercicios-100": "100 exercícios",
  "semana-completa": "Todas as disciplinas estudadas na semana",
  "simulado-completo": "Simulado completo",
};

export interface Atividade {
  data: string; // AAAA-MM-DD
  tipo: string;
  xp: number; // XP base (sem multiplicador)
  quantidade?: number;
  disciplina?: string | null;
}

/** Multiplicador em décimos (10 = 1,0×), para evitar erro de ponto flutuante. */
export function multiplicadorDecimos(streak: number): number {
  if (streak >= 30) return 13;
  if (streak >= 14) return 12;
  if (streak >= 7) return 11;
  return 10;
}

/**
 * Streak num dia, conforme shared/pontuacao.md:
 * começa no próprio dia (ou no anterior, se o dia ainda não tem atividade),
 * volta dia a dia; um dia sem atividade por semana (seg a dom) é descanso.
 */
export function streakEm(dia: string, diasAtivos: Set<string>): number {
  if (diasAtivos.size === 0) return 0;
  const primeiro = [...diasAtivos].sort()[0];
  let d = diasAtivos.has(dia) ? dia : somarDias(dia, -1);
  let streak = 0;
  const semanasComDescanso = new Set<string>();
  while (d >= primeiro) {
    if (diasAtivos.has(d)) {
      streak++;
    } else {
      const semana = inicioDaSemana(d);
      if (semanasComDescanso.has(semana)) break;
      semanasComDescanso.add(semana);
    }
    d = somarDias(d, -1);
  }
  return streak;
}

export function nivelDe(xpTotal: number) {
  let indice = 0;
  NIVEIS.forEach((n, i) => {
    if (xpTotal >= n.minimo) indice = i;
  });
  const atual = NIVEIS[indice];
  const proximo = NIVEIS[indice + 1];
  const percentual = proximo
    ? Math.floor(((xpTotal - atual.minimo) * 100) / (proximo.minimo - atual.minimo))
    : 100;
  return {
    numero: indice + 1,
    nome: atual.nome,
    proximo: proximo ? { nome: proximo.nome, minimo: proximo.minimo, faltam: proximo.minimo - xpTotal } : null,
    percentual,
  };
}

export interface Resumo {
  xp_total: number;
  xp_hoje: number;
  xp_semana: number;
  xp_liga_semana: number;
  streak: number;
  multiplicador: number;
  descanso_da_semana_usado: boolean;
  nivel: ReturnType<typeof nivelDe>;
  xp_por_dia: Record<string, { base: number; streak: number; multiplicador: number; xp: number; xp_ranking: number }>;
}

/** Recalcula tudo a partir do histórico. */
export function calcularResumo(historico: Atividade[], hoje: string): Resumo {
  const basePorDia = new Map<string, number>();
  for (const a of historico) {
    basePorDia.set(a.data, (basePorDia.get(a.data) ?? 0) + a.xp);
  }
  const diasAtivos = new Set(basePorDia.keys());
  const xpPorDia: Resumo["xp_por_dia"] = {};
  let total = 0;
  for (const dia of [...diasAtivos].sort()) {
    const base = basePorDia.get(dia)!;
    const s = streakEm(dia, diasAtivos);
    const m = multiplicadorDecimos(s);
    const xp = Math.floor((base * m) / 10);
    xpPorDia[dia] = { base, streak: s, multiplicador: m / 10, xp, xp_ranking: Math.min(xp, LIMITE_DIARIO_RANKING) };
    total += xp;
  }
  const segunda = inicioDaSemana(hoje);
  let semana = 0;
  let liga = 0;
  for (const [dia, v] of Object.entries(xpPorDia)) {
    if (dia >= segunda && dia <= hoje) {
      semana += v.xp;
      liga += v.xp_ranking;
    }
  }
  const streak = streakEm(hoje, diasAtivos);
  // O descanso da semana já foi usado se algum dia desta semana, antes de hoje
  // e depois da primeira atividade, ficou sem atividade.
  const primeiro = [...diasAtivos].sort()[0];
  let descansoUsado = false;
  for (let d = segunda; d < hoje; d = somarDias(d, 1)) {
    if (primeiro !== undefined && d > primeiro && !diasAtivos.has(d)) descansoUsado = true;
  }
  return {
    xp_total: total,
    xp_hoje: xpPorDia[hoje]?.xp ?? 0,
    xp_semana: semana,
    xp_liga_semana: liga,
    streak,
    multiplicador: multiplicadorDecimos(streak) / 10,
    descanso_da_semana_usado: descansoUsado,
    nivel: nivelDe(total),
    xp_por_dia: xpPorDia,
  };
}
