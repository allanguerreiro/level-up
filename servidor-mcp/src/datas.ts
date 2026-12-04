// Datas no formato AAAA-MM-DD, sem horário. Toda conta é feita em UTC sobre a data pura.

export function hojeNoFuso(fuso = "America/Sao_Paulo", agora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: fuso,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(agora);
}

function paraDate(data: string): Date {
  return new Date(`${data}T00:00:00Z`);
}

function paraTexto(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function somarDias(data: string, dias: number): string {
  const d = paraDate(data);
  d.setUTCDate(d.getUTCDate() + dias);
  return paraTexto(d);
}

/** Segunda-feira da semana (seg a dom) que contém a data. */
export function inicioDaSemana(data: string): string {
  const d = paraDate(data);
  const diaSemana = (d.getUTCDay() + 6) % 7; // 0 = segunda
  return somarDias(data, -diaSemana);
}

export function dataValida(data: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(data) && paraTexto(paraDate(data)) === data;
}
