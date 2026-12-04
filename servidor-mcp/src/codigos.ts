// Códigos de acesso e de turma. Sem letras e números que se confundem (0/O, 1/I/L).
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function gerarCodigo(tamanho: number, prefixo = ""): string {
  const bytes = crypto.getRandomValues(new Uint8Array(tamanho));
  let s = "";
  for (const b of bytes) s += ALFABETO[b % ALFABETO.length];
  // Grupos de 4 para facilitar a digitação: LU-ABCD-EFGH-JKMN
  const grupos = s.match(/.{1,4}/g) ?? [s];
  return prefixo + grupos.join("-");
}

export const gerarCodigoAcesso = () => gerarCodigo(12, "LU-");
export const gerarCodigoTurma = () => gerarCodigo(6, "T-");

export function normalizarCodigo(codigo: string): string {
  return codigo.trim().toUpperCase().replace(/\s+/g, "");
}

export async function hashCodigo(codigo: string): Promise<string> {
  const dados = new TextEncoder().encode(normalizarCodigo(codigo));
  const digest = await crypto.subtle.digest("SHA-256", dados);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Comparação em tempo constante para o token de administração. */
export function iguaisSeguro(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
