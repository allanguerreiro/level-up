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

// ---- Tempo necessário (skills/planejamento/references/tempo-necessario.md, 0.2.2) ----

const tempoDoc = readFileSync(fileURLToPath(new URL('skills/planejamento/references/tempo-necessario.md', raiz)), 'utf8');
const TAMANHO = { pequeno: 60, medio: 120, grande: 240 };

// ajuste: 'dificuldade' (× 3 ÷ 2), 'avancado' (× 3 ÷ 4), 'normal' (× 1) ou 'base' (revisão de base: 30 fixo)
function tempoAssunto(tamanho, ajuste) {
  if (ajuste === 'base') return 30;
  const t = TAMANHO[tamanho];
  if (ajuste === 'dificuldade') return (t * 3) / 2;
  if (ajuste === 'avancado') return (t * 3) / 4;
  return t;
}

function tempoTotal(assuntos) {
  const c = assuntos.reduce((soma, [tamanho, ajuste]) => soma + tempoAssunto(tamanho, ajuste), 0);
  const r = Math.ceil(c / 5);
  return { c, r, t: c + r + 100 };
}

// Dias de amanhã até a véspera da data alvo que caem nos dias da semana do perfil.
function diasEstudo(hoje, alvo, diasSemana) {
  const nomes = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const dia = new Date(`${hoje}T12:00:00Z`);
  const fim = new Date(`${alvo}T12:00:00Z`);
  let total = 0;
  for (dia.setUTCDate(dia.getUTCDate() + 1); dia < fim; dia.setUTCDate(dia.getUTCDate() + 1)) {
    if (diasSemana.includes(nomes[dia.getUTCDay()])) total += 1;
  }
  return total;
}

const minutosPorDia = (t, d) => Math.max(60, Math.ceil(t / d / 15) * 15);

function cenarioTempo(letra) {
  const inicio = tempoDoc.indexOf(`### Cenário ${letra}:`);
  assert.notEqual(inicio, -1, `Cenário ${letra} não encontrado em tempo-necessario.md`);
  const fim = tempoDoc.indexOf('\n### ', inicio + 1);
  return tempoDoc.slice(inicio, fim === -1 ? undefined : fim);
}

const SEG_SEX = ['seg', 'ter', 'qua', 'qui', 'sex'];

test('Tempo necessário, cenário A: três assuntos', () => {
  const texto = cenarioTempo('A');
  const { c, r, t } = tempoTotal([['grande', 'dificuldade'], [null, 'base'], ['medio', 'normal']]);
  contem(texto, `**${tempoAssunto('grande', 'dificuldade')}**`);
  contem(texto, `C = **${c}**, R = **${r}**, F = 100, T = **${t}**`);
  const d = diasEstudo('2026-03-01', '2026-03-13', SEG_SEX);
  contem(texto, `**${d} dias**`);
  const m = minutosPorDia(t, d);
  contem(texto, `**${m} minutos por dia**`);
  assert.ok(m + 60 <= 240);
  // A tabela de exemplo do §6 usa os mesmos números.
  contem(tempoDoc, `${t} min`);
  contem(tempoDoc, `Dias de estudo (seg a sex, até quinta 12/03) ........ ${d}`);
});

test('Tempo necessário, cenário B: mínimo de 1 hora', () => {
  const texto = cenarioTempo('B');
  const { c, r, t } = tempoTotal([['pequeno', 'normal']]);
  contem(texto, `C = **${c}**, R = **${r}**, F = 100, T = **${t}**`);
  const d = diasEstudo('2026-03-01', '2026-03-13', SEG_SEX);
  assert.ok(Math.ceil(t / d / 15) * 15 < 60);
  contem(texto, `**${minutosPorDia(t, d)} minutos por dia**`);
});

test('Tempo necessário, cenário C: acima do teto', () => {
  const texto = cenarioTempo('C');
  const { c, r, t } = tempoTotal([['grande', 'avancado'], ['grande', 'avancado']]);
  contem(texto, `C = **${c}**, R = **${r}**, F = 100, T = **${t}**`);
  const d = diasEstudo('2026-03-01', '2026-03-04', SEG_SEX);
  contem(texto, `**${d} dias**`);
  const m = minutosPorDia(t, d);
  contem(texto, `**${m} minutos**`);
  assert.ok(m > 240);
});

// ---- Relatório (skills/relatorio/references/classificacao.md, 0.3) ----

const classDoc = readFileSync(fileURLToPath(new URL('skills/relatorio/references/classificacao.md', raiz)), 'utf8');

const pct = (certas, total) => Math.floor((certas * 100) / total);

function classifica(certas, total) {
  if (total < 6) return 'dados insuficientes';
  if (certas * 100 >= total * 75) return 'forte';
  if (certas * 100 < total * 50) return 'fraco';
  return 'em desenvolvimento';
}

// linhas: [data, certas, total]
function tendencia(linhas) {
  const ordenadas = [...linhas].sort((a, b) => a[0].localeCompare(b[0]));
  const meio = Math.floor(ordenadas.length / 2);
  const soma = (ls) => ls.reduce(([c, t], [, lc, lt]) => [c + lc, t + lt], [0, 0]);
  const [ca, ta] = soma(ordenadas.slice(0, meio));
  const [cr, tr] = soma(ordenadas.slice(meio));
  const diff = pct(cr, tr) - pct(ca, ta);
  return { anterior: pct(ca, ta), recente: pct(cr, tr), diff, rotulo: diff >= 10 ? 'subindo ↑' : diff <= -10 ? 'caindo ↓' : 'estável →' };
}

function cenarioClass(letra) {
  const inicio = classDoc.indexOf(`### Cenário ${letra}:`);
  assert.notEqual(inicio, -1, `Cenário ${letra} não encontrado em classificacao.md`);
  const fim = classDoc.indexOf('\n### ', inicio + 1);
  return classDoc.slice(inicio, fim === -1 ? undefined : fim);
}

test('Relatório, cenário A: Química no mês', () => {
  const texto = cenarioClass('A');
  const linhas = [
    ['2026-11-02', 'mol', 2, 6], ['2026-11-03', 'solucoes', 7, 8], ['2026-11-09', 'mol', 2, 4],
    ['2026-11-16', 'solucoes', 5, 6], ['2026-11-20', 'estequiometria', 3, 5], ['2026-11-23', 'ligacoes', 5, 8],
  ];
  for (const [data, conteudo, c, t] of linhas) contem(texto, `| ${data} | quimica/${conteudo} | ${c} | ${t} |`);
  const por = {};
  for (const [, conteudo, c, t] of linhas) {
    por[conteudo] = por[conteudo] || [0, 0];
    por[conteudo][0] += c;
    por[conteudo][1] += t;
  }
  const nomes = { mol: 'Mol', solucoes: 'Soluções', ligacoes: 'Ligações' };
  for (const [conteudo, nome] of Object.entries(nomes)) {
    const [c, t] = por[conteudo];
    contem(texto, `${nome}: ${c} de ${t} = **${pct(c, t)}%** → **${classifica(c, t)}**`);
  }
  assert.equal(classifica(...por.estequiometria), 'dados insuficientes');
  contem(texto, `Estequiometria: 3 de 5 → **dados insuficientes** (falta ${6 - 5} questão)`);
  const c = linhas.reduce((s, l) => s + l[2], 0);
  const t = linhas.reduce((s, l) => s + l[3], 0);
  contem(texto, `Disciplina: ${c} de ${t} = **${pct(c, t)}%**`);
  const tend = tendencia(linhas.map(([d, , lc, lt]) => [d, lc, lt]));
  contem(texto, `11 de 18 = **${tend.anterior}%**`);
  contem(texto, `13 de 19 = **${tend.recente}%**`);
  contem(texto, `diferença de ${tend.diff} pontos → **${tend.rotulo}**`);
  assert.equal(17 + 7, c, 'acertadas no histórico batem com certas em acertos');
  contem(texto, `**${pct(17, 24)}%** na 1ª`);
  assert.ok(pct(17, 24) >= 60);
});

test('Relatório, cenário B: tendência subindo e empate de causas', () => {
  const texto = cenarioClass('B');
  const linhas = [['2026-11-04', 3, 10], ['2026-11-11', 4, 10], ['2026-11-18', 8, 10], ['2026-11-25', 9, 10]];
  const tend = tendencia(linhas);
  contem(texto, `7 de 20 = **${tend.anterior}%**`);
  contem(texto, `17 de 20 = **${tend.recente}%**`);
  contem(texto, `diferença de ${tend.diff} pontos → **${tend.rotulo}**`);
  assert.equal(13 + 11, linhas.reduce((s, l) => s + l[1], 0), 'acertadas no histórico batem com certas em acertos');
  contem(texto, `**${pct(13, 24)}%** na 1ª`);
  assert.ok(pct(13, 24) < 60);
});

test('Relatório, cenário C: linhas antigas e sessão com dois conteúdos', () => {
  const texto = cenarioClass('C');
  // [data, origem, sessao, conteudo, certas, total]; origem/sessao nulos = linha anterior à 0.3.1
  const linhas = [
    ['2026-11-05', null, null, 'cinematica', 6, 10],
    ['2026-12-02', 'sessao', '2026-12-02-fisica-cinematica-e-mais-1', 'cinematica', 5, 6],
    ['2026-12-02', 'sessao', '2026-12-02-fisica-cinematica-e-mais-1', 'leis-de-newton', 1, 4],
    ['2026-12-03', 'cartoes', 'cartoes-2026-12-03', 'leis-de-newton', 1, 1],
    ['2026-12-04', 'boss', 'boss-prova-fisica-2026-12-10-e1-2026-12-04', 'leis-de-newton', 1, 2],
  ];
  for (const [data, origem, sessao, conteudo, c, t] of linhas) {
    contem(texto, `| ${data} | ${origem ?? '(sem)'} | ${sessao ?? '(sem)'} | fisica/${conteudo} | ${c} | ${t} |`);
  }
  const c = linhas.reduce((s, l) => s + l[4], 0);
  const t = linhas.reduce((s, l) => s + l[5], 0);
  contem(texto, `Disciplina (todas as linhas): ${c} de ${t} = **${pct(c, t)}%**`);
  const porConteudo = (nome) => linhas.filter((l) => l[1] && l[3] === nome).reduce(([sc, st], l) => [sc + l[4], st + l[5]], [0, 0]);
  const [cc, ct] = porConteudo('cinematica');
  contem(texto, `${cc} de ${ct} = **${pct(cc, ct)}%** → **${classifica(cc, ct)}**`);
  const [nc, nt] = porConteudo('leis-de-newton');
  contem(texto, `Leis de Newton: ${nc} de ${nt} = **${pct(nc, nt)}%** → **${classifica(nc, nt)}**`);
  // Tendência por teste: linhas com o mesmo sessao somadas; cada linha antiga é um teste.
  const testes = new Map();
  linhas.forEach((l, i) => {
    const chave = l[2] ?? `antiga-${i}`;
    const atual = testes.get(chave) ?? [l[0], 0, 0];
    testes.set(chave, [atual[0], atual[1] + l[4], atual[2] + l[5]]);
  });
  assert.equal(testes.size, 4);
  const tend = tendencia([...testes.values()]);
  contem(texto, `Metade anterior 12 de 20 = **${tend.anterior}%**`);
  contem(texto, `metade recente 2 de 3 = **${tend.recente}%**`);
  contem(texto, `diferença de ${tend.diff} pontos → **${tend.rotulo}**`);
});

test('Relatório, cenário D: três testes no mesmo dia, na ordem do arquivo', () => {
  const texto = cenarioClass('D');
  const linhas = [
    ['2026-12-01', 'sessao', '2026-12-01-quimica-mol', 2, 10],
    ['2026-12-06', 'boss', 'boss-prova-quimica-2026-12-12-e1-2026-12-06', 0, 5],
    ['2026-12-06', 'sessao', '2026-12-06-quimica-mol', 9, 10],
    ['2026-12-06', 'cartoes', 'cartoes-2026-12-06', 1, 1],
  ];
  for (const [data, origem, sessao, c, t] of linhas) contem(texto, `| ${data} | ${origem} | ${sessao} | ${c} | ${t} |`);
  // sort estável: empates de data ficam na ordem do arquivo
  const tend = tendencia(linhas.map(([d, , , c, t]) => [d, c, t]));
  contem(texto, `2 de 15 = **${tend.anterior}%**`);
  contem(texto, `10 de 11 = **${tend.recente}%**`);
  contem(texto, `diferença de ${tend.diff} pontos → **${tend.rotulo}**`);
  const outraOrdem = tendencia([linhas[0], linhas[2], linhas[1], linhas[3]].map(([d, , , c, t]) => [d, c, t]));
  assert.equal(outraOrdem.rotulo, 'caindo ↓');
  contem(texto, 'a metade recente seria 1 de 6 e a tendência sairia **caindo**');
});

test('exemplo de acertos em formato-arquivos.md segue o formato da 0.3.1', () => {
  const formato = readFileSync(fileURLToPath(new URL('shared/formato-arquivos.md', raiz)), 'utf8');
  const json = formato.match(/```json\n(\{\n  "versao": 2[\s\S]*?)\n```/);
  const dados = JSON.parse(json[1].replace('"…"', '"tema"'));
  for (const linha of dados.acertos) {
    assert.ok(['sessao', 'cartoes', 'boss'].includes(linha.origem), `origem inválida: ${linha.origem}`);
    assert.ok(linha.sessao && linha.conteudo.startsWith(`${linha.disciplina}/`));
  }
});

// ---- Banners (shared/comemoracao.md, 0.3) ----

test('banners de comemoração cabem em 6 linhas e 36 colunas', () => {
  const doc = readFileSync(fileURLToPath(new URL('shared/comemoracao.md', raiz)), 'utf8');
  const faixas = doc.slice(doc.indexOf('## 2.'), doc.indexOf('## 3.'));
  const cartoes = doc.slice(doc.indexOf('## 3.'), doc.indexOf('## 4.'));
  const banners = (secao) => [...secao.matchAll(/```\n([\s\S]*?)\n```/g)].map((m) => m[1]);
  assert.equal(banners(faixas).length, 4, 'esperava 4 banners de faixa');
  assert.equal(banners(cartoes).length, 1, 'esperava 1 banner dos cartões');
  const blocos = [...banners(faixas), ...banners(cartoes)];
  // Valores longos de exemplo: apelido de 12 letras, 10 de 10 questões, 120 XP, streak de 365 dias.
  const exemplo = { nome: 'AnaFogueteXY', certas: '10', total: '10', xp: '120', streak: '365' };
  // Emoji e símbolos fora do BMP ocupam 2 colunas no terminal.
  const largura = (linha) => [...linha].reduce((s, ch) => s + (ch.codePointAt(0) > 0xffff ? 2 : 1), 0);
  for (const bloco of blocos) {
    const linhas = bloco.replace(/\{(\w+)\}/g, (_, k) => exemplo[k] ?? k).split('\n');
    assert.ok(linhas.length <= 6, `banner com ${linhas.length} linhas`);
    for (const l of linhas) assert.ok(largura(l) <= 36, `linha larga demais (${largura(l)}): ${l}`);
  }
});

// ---- Bloco do CLAUDE.md (shared/templates/bloco-claude-md.md, 0.3.3) ----

test('bloco do CLAUDE.md lista todos os comandos do plugin', async () => {
  const { readdirSync } = await import('node:fs');
  const bloco = readFileSync(fileURLToPath(new URL('shared/templates/bloco-claude-md.md', raiz)), 'utf8');
  const linha = bloco.split('\n').find((l) => l.startsWith('- Comandos:'));
  assert.ok(linha, 'linha de comandos não encontrada');
  const skills = readdirSync(fileURLToPath(new URL('skills/', raiz)), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  for (const nome of skills) contem(linha, `\`/${nome}\``);
});

// ---- Instruções da pasta do plugin (AGENTS.md e .github/copilot-instructions.md) ----

test('AGENTS.md aponta para todas as skills e o copilot-instructions.md é igual a ele', async () => {
  const { readdirSync } = await import('node:fs');
  const agents = readFileSync(fileURLToPath(new URL('AGENTS.md', raiz)), 'utf8');
  const copilot = readFileSync(fileURLToPath(new URL('.github/copilot-instructions.md', raiz)), 'utf8');
  assert.equal(copilot, agents);
  const skills = readdirSync(fileURLToPath(new URL('skills/', raiz)), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  for (const nome of skills) {
    assert.ok(agents.includes(`skills/${nome}/SKILL.md`) || agents.includes(`\`${nome}\``), `skill ${nome} fora do AGENTS.md`);
  }
});
