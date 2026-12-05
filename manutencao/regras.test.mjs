// Conferência das regras de pontuação do Level Up (só para mantenedores).
// Roda com o test runner nativo do Node, sem dependências:
//   node --test manutencao/*.test.mjs
// Nenhuma skill chama este arquivo: no uso, o agente segue shared/pontuacao.md.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = new URL('../', import.meta.url);
const pontuacao = readFileSync(fileURLToPath(new URL('shared/pontuacao.md', raiz)), 'utf8');

// ---- Regras (espelho de shared/pontuacao.md) ----

const XP_1A = { basico: 4, intermediario: 6, avancado: 8, enem: 10 };
const XP_2A = { basico: 2, intermediario: 3, avancado: 4, enem: 5 };
const GRAUS = ['basico', 'intermediario', 'avancado', 'enem'];
const FAIXAS = [[1, 2], [3, 4], [5, 6], [7, 9], [10, 14], [15, Infinity]];
const TITULOS_PIRATA = ['Grumete', 'Marujo', 'Imediato', 'Capitão', 'Almirante dos Mares', 'Rei dos Mares'];

const custo = (n) => (n < 10 ? 100 * n : 1000 * (n - 9));

function nivel(xpTotal) {
  let n = 1;
  let restante = xpTotal;
  while (restante >= custo(n)) {
    restante -= custo(n);
    n += 1;
  }
  return { nivel: n, xpNoNivel: restante, custoProximo: custo(n), barra: Math.floor((restante * 100) / custo(n)) };
}

const xpAcumulado = (n) => {
  let total = 0;
  for (let i = 1; i < n; i += 1) total += custo(i);
  return total;
};

const faixa = (n) => FAIXAS.findIndex(([a, b]) => n >= a && n <= b);

function xpDiscursiva(dificuldade, nota) {
  if (nota >= 70) return XP_1A[dificuldade];
  if (nota >= 40) return XP_2A[dificuldade];
  return 0;
}

// Conta com inteiros (× 7 ÷ 10): 30 × 6 × 0,7 em ponto flutuante dá 125,999… e o arredondamento erraria.
const metaEtapa = (questoes, proficiencia) => Math.floor((questoes * XP_1A[proficiencia] * 7) / 10);
const grauAcima = (proficiencia) => GRAUS[Math.min(GRAUS.indexOf(proficiencia) + 1, GRAUS.length - 1)];

function boss(questoes, acertos, dificuldade) {
  const vitoria = acertos * 100 >= questoes * 70;
  return { vitoria, xp: vitoria ? acertos * XP_1A[dificuldade] * 2 : 0 };
}

// Streak a partir de dias ativos (datas AAAA-MM-DD), com 1 dia de descanso por semana (seg a dom).
function streak(diasAtivos, hoje) {
  const ativos = new Set(diasAtivos);
  const dia = new Date(`${hoje}T12:00:00Z`);
  const iso = (d) => d.toISOString().slice(0, 10);
  const semana = (d) => {
    const s = new Date(d);
    s.setUTCDate(s.getUTCDate() - ((s.getUTCDay() + 6) % 7));
    return iso(s);
  };
  if (!ativos.has(iso(dia))) dia.setUTCDate(dia.getUTCDate() - 1);
  const descansoUsado = new Set();
  let total = 0;
  for (let i = 0; i < 4000; i += 1) {
    if (ativos.has(iso(dia))) total += 1;
    else if (!descansoUsado.has(semana(dia))) descansoUsado.add(semana(dia));
    else break;
    dia.setUTCDate(dia.getUTCDate() - 1);
  }
  return total;
}

// Texto de um cenário da §10 (do título até o próximo ###).
function cenario(letra) {
  const inicio = pontuacao.indexOf(`### Cenário ${letra}:`);
  assert.notEqual(inicio, -1, `Cenário ${letra} não encontrado em pontuacao.md`);
  const fim = pontuacao.indexOf('\n### ', inicio + 1);
  return pontuacao.slice(inicio, fim === -1 ? undefined : fim);
}

const fmt = (n) => n.toLocaleString('pt-BR');
const contem = (texto, trecho) => assert.ok(texto.includes(trecho), `esperava encontrar "${trecho}"`);

// ---- Testes ----

test('tabela da curva de níveis (§4) bate com a fórmula', () => {
  const linhas = [...pontuacao.matchAll(/^\| (\d+) \| ([\d.]+) \| ([\d.]+) \|$/gm)];
  assert.ok(linhas.length >= 15, 'tabela de níveis não encontrada');
  for (const [, n, acumulado, prox] of linhas) {
    const nv = Number(n);
    assert.equal(Number(acumulado.replace(/\./g, '')), xpAcumulado(nv), `XP acumulado do nível ${nv}`);
    assert.equal(Number(prox.replace(/\./g, '')), custo(nv), `custo do nível ${nv}`);
  }
});

test('Cenário A: sessão mista', () => {
  const texto = cenario('A');
  const total = XP_1A.basico * 2 + XP_2A.intermediario + XP_1A.intermediario + 0 + XP_1A.enem;
  contem(texto, `**Total da sessão: ${total} XP.**`);
  contem(texto, `**+${XP_1A.avancado}**`);
});

test('Cenário B: bosses', () => {
  const texto = cenario('B');
  assert.equal(boss(5, 3, 'avancado').vitoria, false);
  const vitoria = boss(5, 4, 'avancado');
  assert.equal(vitoria.vitoria, true);
  contem(texto, `= **${vitoria.xp} XP**`);
});

test('Cenário C: subida de nível e de título', () => {
  const texto = cenario('C');
  const antes = nivel(4480);
  assert.deepEqual([antes.nivel, antes.xpNoNivel, antes.custoProximo], [9, 880, 900]);
  assert.equal(TITULOS_PIRATA[faixa(antes.nivel)], 'Capitão');
  const depois = nivel(4510);
  assert.deepEqual([depois.nivel, depois.xpNoNivel, depois.custoProximo], [10, 10, 1000]);
  assert.equal(TITULOS_PIRATA[faixa(depois.nivel)], 'Almirante dos Mares');
  contem(texto, '**nível 10**');
  contem(texto, '**Almirante dos Mares**');
  const onze = nivel(5500);
  assert.deepEqual([onze.nivel, onze.custoProximo], [11, 2000]);
});

test('Cenário D: redação e simulado', () => {
  const texto = cenario('D');
  contem(texto, `**${Math.floor(760 / 10)} XP**`);
  contem(texto, `**${31 * XP_1A.enem} XP**`);
});

test('Cenário E: meta de plano', () => {
  const texto = cenario('E');
  const meta = 3 * metaEtapa(30, 'intermediario');
  contem(texto, `**${meta} XP**`);
  contem(texto, `**${Math.floor((280 * 100) / meta)}%**`);
});

test('Cenário F: discursivas', () => {
  const texto = cenario('F');
  contem(texto, `Nota 85%: **${xpDiscursiva('intermediario', 85)} XP**`);
  contem(texto, `Nota 55%: **${xpDiscursiva('intermediario', 55)} XP**`);
  contem(texto, `Nota 30%: **${xpDiscursiva('intermediario', 30)} XP**`);
});

test('Cenário G: apresentação de trabalho', () => {
  const texto = cenario('G');
  contem(texto, `**${7 * 5} XP**`);
  contem(texto, `**+${8 * 5 - 7 * 5}**`);
  assert.ok(9 * 100 >= 12 * 70);
  contem(texto, `**${9 * 10} XP**`);
});

test('Cenário H: meta congelada', () => {
  const texto = cenario('H');
  contem(texto, `**${metaEtapa(30, 'intermediario')}**`);
  assert.equal(grauAcima('avancado'), 'enem');
  assert.equal(grauAcima('enem'), 'enem');
  contem(texto, '**ENEM**');
});

test('Cenário I: streak sem XP', () => {
  const texto = cenario('I');
  const s = streak(['2026-03-02', '2026-03-03', '2026-03-04'], '2026-03-04');
  contem(texto, `**streak ${s}**`);
});

test('streak: descanso semanal e quebra', () => {
  // 02/03/2026 é segunda. Sem atividade na quinta (05/03): descanso da semana.
  const dias = ['2026-03-02', '2026-03-03', '2026-03-04', '2026-03-06', '2026-03-07', '2026-03-08', '2026-03-09', '2026-03-10'];
  assert.equal(streak(dias, '2026-03-10'), 8);
  // 11/03 usa o descanso da semana 09–15; 12/03 quebra.
  assert.equal(streak([...dias, '2026-03-13'], '2026-03-13'), 1);
});

test('exemplo do resumo em formato-arquivos.md é coerente', () => {
  const formato = readFileSync(fileURLToPath(new URL('shared/formato-arquivos.md', raiz)), 'utf8');
  const json = formato.match(/```json\n(\{\n  "versao": 2[\s\S]*?)\n```/);
  assert.ok(json, 'exemplo do progresso.json v2 não encontrado');
  const dados = JSON.parse(json[1].replace('"…"', '"tema"'));
  const total = dados.historico.reduce((soma, linha) => soma + linha.xp, 0);
  const nv = nivel(total);
  assert.equal(dados.resumo.xp_total, total);
  assert.equal(dados.resumo.nivel, nv.nivel);
  assert.equal(dados.resumo.xp_no_nivel, nv.xpNoNivel);
  assert.equal(dados.resumo.custo_proximo, nv.custoProximo);
  assert.equal(dados.resumo.titulo, TITULOS_PIRATA[faixa(nv.nivel)]);
  assert.equal(dados.resumo.streak, streak(dados.dias_ativos, dados.resumo.atualizado_em));
});
