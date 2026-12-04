// Os 3 cenários de conferência de shared/pontuacao.md.
import { describe, expect, it } from "vitest";
import { calcularResumo, streakEm, type Atividade } from "../src/pontuacao";
import { inicioDaSemana, somarDias } from "../src/datas";

describe("datas", () => {
  it("semana começa na segunda", () => {
    expect(inicioDaSemana("2026-03-02")).toBe("2026-03-02"); // segunda
    expect(inicioDaSemana("2026-03-08")).toBe("2026-03-02"); // domingo
    expect(inicioDaSemana("2026-03-09")).toBe("2026-03-09");
  });
});

describe("cenário 1: primeiro dia", () => {
  const historico: Atividade[] = [
    { data: "2026-03-02", tipo: "setup", xp: 100 },
    { data: "2026-03-02", tipo: "sessao", xp: 50 },
    { data: "2026-03-02", tipo: "exercicio_1a", xp: 30, quantidade: 3 },
    { data: "2026-03-02", tipo: "exercicio_2a", xp: 5, quantidade: 1 },
    { data: "2026-03-03", tipo: "cartoes", xp: 20 },
  ];
  it("XP 205, Calouro 41%, streak 2", () => {
    const r = calcularResumo(historico, "2026-03-03");
    expect(r.xp_por_dia["2026-03-02"].xp).toBe(185);
    expect(r.xp_total).toBe(205);
    expect(r.nivel.nome).toBe("Calouro");
    expect(r.nivel.proximo?.faltam).toBe(295);
    expect(r.nivel.percentual).toBe(41);
    expect(r.streak).toBe(2);
  });
});

describe("cenário 2: descanso e quebra", () => {
  const historico: Atividade[] = [];
  for (let d = "2026-03-02"; d <= "2026-03-10"; d = somarDias(d, 1)) {
    if (d !== "2026-03-05") historico.push({ data: d, tipo: "cartoes", xp: 20 });
  }
  it("em 10/03: streak 8, XP 164", () => {
    const r = calcularResumo(historico, "2026-03-10");
    expect(r.streak).toBe(8);
    expect(r.xp_por_dia["2026-03-09"].xp).toBe(22);
    expect(r.xp_por_dia["2026-03-10"].xp).toBe(22);
    expect(r.xp_total).toBe(164);
  });
  it("11 e 12/03 sem atividade quebram; em 13/03 streak 1, XP 184", () => {
    const h = [...historico, { data: "2026-03-13", tipo: "cartoes", xp: 20 }];
    const r = calcularResumo(h, "2026-03-13");
    expect(r.streak).toBe(1);
    expect(r.xp_por_dia["2026-03-13"].xp).toBe(20);
    expect(r.xp_total).toBe(184);
  });
  it("hoje sem atividade ainda não quebra o streak", () => {
    const ativos = new Set(historico.map((a) => a.data));
    expect(streakEm("2026-03-11", ativos)).toBe(8);
  });
});

describe("cenário 3: multiplicador, limite diário e nível", () => {
  // 13 dias seguidos de 01/03 a 13/03 com XP que soma 1.200 no total,
  // e hoje (14/03) com 450 de XP base.
  const historico: Atividade[] = [];
  for (let d = "2026-03-01"; d <= "2026-03-13"; d = somarDias(d, 1)) {
    historico.push({ data: d, tipo: "cartoes", xp: 20 });
  }
  it("540 XP no dia, 400 no ranking, sobe para Dedicado", () => {
    const antes = calcularResumo(historico, "2026-03-13");
    expect(antes.streak).toBe(13);
    // Ajusta o histórico para o total de ontem ser exatamente 1.200.
    historico.push({ data: "2026-03-01", tipo: "sessao", xp: 1200 - antes.xp_total });
    expect(calcularResumo(historico, "2026-03-13").xp_total).toBe(1200);

    const hoje = "2026-03-14";
    historico.push(
      { data: hoje, tipo: "sessao", xp: 150, quantidade: 3 },
      { data: hoje, tipo: "exercicio_1a", xp: 200, quantidade: 20 },
      { data: hoje, tipo: "redacao", xp: 80 },
      { data: hoje, tipo: "cartoes", xp: 20 },
    );
    const r = calcularResumo(historico, hoje);
    expect(r.streak).toBe(14);
    expect(r.multiplicador).toBe(1.2);
    expect(r.xp_hoje).toBe(540);
    expect(r.xp_por_dia[hoje].xp_ranking).toBe(400);
    expect(r.xp_total).toBe(1740);
    expect(r.nivel.nome).toBe("Dedicado");
  });
});
