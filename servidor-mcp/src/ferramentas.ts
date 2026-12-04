// Ferramentas MCP levelup_* (ver shared/armazenamento.md do plugin).

import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import {
  apagarAluno,
  atualizarRevisoes,
  DISCIPLINAS,
  ErroDeUso,
  importarLocal,
  lerErros,
  lerMaterial,
  lerPerfil,
  lerProgresso,
  lerRevisoes,
  placarDaTurma,
  registrarAtividade,
  registrarErro,
  resolverErro,
  salvarMaterial,
  salvarPerfil,
  type Aluno,
  type Env,
} from "./servico";

const disciplina = z.enum(DISCIPLINAS);

function resposta(dados: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(dados, null, 2) }] };
}

async function executar(fn: () => Promise<unknown>) {
  try {
    return resposta(await fn());
  } catch (e) {
    const msg =
      e instanceof ErroDeUso
        ? e.message
        : String(e).includes("no such table")
          ? "O servidor do Level Up foi publicado sem criar as tabelas do banco. Quem publicou precisa rodar `npm run db:migrate:remote` na pasta servidor-mcp."
          : "Erro interno do servidor do Level Up. Tente de novo em instantes.";
    if (!(e instanceof ErroDeUso)) console.error(e);
    return { content: [{ type: "text" as const, text: msg }], isError: true };
  }
}

const itemRevisao = z
  .object({
    id: z.string().min(1).max(120),
    disciplina: z.string().optional(),
    assunto: z.string().optional(),
    frente: z.string().max(2000).optional(),
    verso: z.string().max(4000).optional(),
    criado_em: z.string().optional(),
    intervalos: z.array(z.number().int()).optional(),
    etapa: z.number().int().optional(),
    proxima: z.string().nullable().optional(),
    status: z.enum(["ativo", "dominado"]).optional(),
    respostas: z.array(z.object({ data: z.string(), resultado: z.enum(["acertei", "quase", "errei"]) })).optional(),
  })
  .passthrough();

export function criarServidor(env: Env, aluno: Aluno): McpServer {
  const server = new McpServer({ name: "level-up", version: "0.1.0" });
  const somenteLeitura = { readOnlyHint: true, openWorldHint: false };

  server.registerTool(
    "levelup_perfil_ler",
    {
      description: "Lê o perfil de estudos do aluno do Level Up (Markdown com cabeçalho YAML), o apelido e a turma. Use antes de qualquer sessão.",
      inputSchema: z.object({}),
      annotations: somenteLeitura,
    },
    async () => executar(() => lerPerfil(env, aluno)),
  );

  server.registerTool(
    "levelup_perfil_salvar",
    {
      description:
        "Cria ou atualiza o perfil de estudos (conteúdo completo de perfil.md, com armazenamento: nuvem). Opcionalmente troca o apelido do placar. Nunca inclua nome completo, escola, cidade, e-mail ou telefone.",
      inputSchema: z.object({
        conteudo: z.string().min(1).describe("Conteúdo completo do perfil.md"),
        apelido: z.string().optional().describe("Novo apelido para o placar (2 a 24 caracteres, sem espaços)"),
      }),
    },
    async ({ conteudo, apelido }) => executar(() => salvarPerfil(env, aluno, conteudo, apelido)),
  );

  server.registerTool(
    "levelup_atividade_registrar",
    {
      description:
        "Registra uma atividade do aluno com a data de hoje. O servidor calcula o XP pela tabela oficial, aplica o multiplicador de streak e os limites (setup uma vez, cartões uma vez por dia, check-in uma vez por semana) e devolve XP ganho, streak, nível e medalhas novas. Para exercícios, informe a quantidade. Para sessões, envie também os acertos; para redação, as notas por competência; para simulado, certas e total (o bônus de superar o anterior é calculado aqui).",
      inputSchema: z.object({
        tipo: z.enum(["setup", "sessao", "exercicio_1a", "exercicio_2a", "exercicio_revisado", "cartoes", "redacao", "simulado", "checkin"]),
        quantidade: z.number().int().min(0).max(50).optional().describe("Só para exercícios"),
        disciplina: disciplina.optional(),
        assunto: z.string().max(200).optional(),
        detalhe: z.string().max(500).optional(),
        acertos: z.object({ certas: z.number().int().min(0), total: z.number().int().min(1) }).optional(),
        redacao: z
          .object({
            tema: z.string().max(300).optional(),
            c1: z.number().int(), c2: z.number().int(), c3: z.number().int(), c4: z.number().int(), c5: z.number().int(),
          })
          .optional(),
        simulado: z.object({ tipo: z.string().max(80).optional(), certas: z.number().int().min(0), total: z.number().int().min(1) }).optional(),
      }),
    },
    async (args) => executar(() => registrarAtividade(env, aluno, args)),
  );

  server.registerTool(
    "levelup_progresso_ler",
    {
      description: "XP total, XP da semana e da liga, nível com percentual até o próximo, streak, multiplicador, medalhas, acertos por disciplina das últimas semanas, redações e simulados recentes.",
      inputSchema: z.object({}),
      annotations: somenteLeitura,
    },
    async () => executar(() => lerProgresso(env, aluno)),
  );

  server.registerTool(
    "levelup_revisoes_ler",
    {
      description: "Lê a fila de revisão espaçada (flashcards). Com somente_vencidos, devolve só os itens ativos com próxima data até hoje, do mais atrasado ao mais recente.",
      inputSchema: z.object({ somente_vencidos: z.boolean().optional(), disciplina: disciplina.optional() }),
      annotations: somenteLeitura,
    },
    async ({ somente_vencidos, disciplina }) => executar(() => lerRevisoes(env, aluno, !!somente_vencidos, disciplina)),
  );

  server.registerTool(
    "levelup_revisoes_atualizar",
    {
      description: "Inclui ou atualiza itens da fila de revisão (item completo, no formato de revisoes.json; o id identifica o item). Até 200 por chamada.",
      inputSchema: z.object({ itens: z.array(itemRevisao).min(1).max(200) }),
    },
    async ({ itens }) => executar(() => atualizarRevisoes(env, aluno, itens)),
  );

  server.registerTool(
    "levelup_erro_registrar",
    {
      description: "Acrescenta uma questão errada ao caderno de erros. Devolve o id do item (E-AAAA-MM-DD-NN).",
      inputSchema: z.object({
        disciplina,
        assunto: z.string().max(200).optional(),
        questao: z.string().max(4000).optional(),
        resposta_aluno: z.string().max(2000).optional(),
        resposta_certa: z.string().max(2000).optional(),
        causa: z.string().max(500).optional().describe("conta, conceito, interpretação ou atenção, com uma frase"),
      }),
    },
    async (args) => executar(() => registrarErro(env, aluno, args)),
  );

  server.registerTool(
    "levelup_erros_ler",
    {
      description: "Lê o caderno de erros, com filtros opcionais por disciplina, assunto e status.",
      inputSchema: z.object({
        disciplina: disciplina.optional(),
        assunto: z.string().optional(),
        status: z.enum(["aberto", "resolvido"]).optional(),
      }),
      annotations: somenteLeitura,
    },
    async (args) => executar(() => lerErros(env, aluno, args)),
  );

  server.registerTool(
    "levelup_erro_resolver",
    {
      description: "Marca um item do caderno de erros como resolvido (o aluno acertou depois) e registra +15 XP, uma vez por item.",
      inputSchema: z.object({ id: z.string() }),
    },
    async ({ id }) => executar(() => resolverErro(env, aluno, id)),
  );

  server.registerTool(
    "levelup_material_salvar",
    {
      description: "Salva uma aula, plano, cartão do dia ou exportação. Caminho como no modo local: aulas/…md, planos/…md|ics, cartoes/AAAA-MM-DD.md ou cartoes/anki-….csv.",
      inputSchema: z.object({ caminho: z.string(), conteudo: z.string() }),
    },
    async ({ caminho, conteudo }) => executar(() => salvarMaterial(env, aluno, caminho, conteudo)),
  );

  server.registerTool(
    "levelup_material_ler",
    {
      description: "Lê um material pelo caminho exato, ou lista os materiais que começam com um prefixo (por exemplo, 'planos/' ou 'cartoes/2026-03').",
      inputSchema: z.object({ caminho: z.string().optional(), prefixo: z.string().optional() }),
      annotations: somenteLeitura,
    },
    async ({ caminho, prefixo }) => executar(() => lerMaterial(env, aluno, caminho, prefixo)),
  );

  server.registerTool(
    "levelup_placar",
    {
      description: "Ranking da turma do aluno: liga semanal (XP da semana com limite de 400 por dia, zera na segunda) e ranking de evolução de acertos. Mostra só apelido, XP da semana, XP total, nível, streak, medalhas e última atividade.",
      inputSchema: z.object({}),
      annotations: somenteLeitura,
    },
    async () =>
      executar(async () => {
        if (!aluno.turma) return { sem_turma: true, mensagem: "Você não está em nenhuma turma, então não há ranking. O placar pessoal está em levelup_progresso_ler." };
        return placarDaTurma(env, aluno.turma);
      }),
  );

  server.registerTool(
    "levelup_dados_apagar",
    {
      description: "Apaga TODOS os dados do aluno no servidor (perfil, progresso, revisões, erros, materiais e o próprio código de acesso). Não tem volta. Só chame depois de o aluno confirmar explicitamente, passando confirmacao = 'APAGAR'.",
      inputSchema: z.object({ confirmacao: z.literal("APAGAR") }),
      annotations: { destructiveHint: true, openWorldHint: false },
    },
    async () =>
      executar(async () => {
        await apagarAluno(env, aluno.id);
        return { apagado: true, mensagem: "Todos os dados foram apagados e o código de acesso deixou de funcionar." };
      }),
  );

  server.registerTool(
    "levelup_importar_local",
    {
      description:
        "Migra o progresso do modo local para a nuvem (usado por /configurar-level-up nuvem): histórico de progresso.json, acertos, redações, simulados, caderno de erros e fila de revisão. Só funciona uma vez, antes de qualquer atividade na nuvem. O XP é recalculado pelo servidor. Envie o perfil com levelup_perfil_salvar e os materiais com levelup_material_salvar.",
      inputSchema: z.object({
        historico: z.array(
          z.object({
            data: z.string(), tipo: z.string(), quantidade: z.number().int().optional(),
            disciplina: z.string().optional(), assunto: z.string().optional(), detalhe: z.string().optional(),
          }).passthrough(),
        ),
        acertos: z.array(z.object({ data: z.string(), disciplina: z.string(), assunto: z.string().optional(), certas: z.number().int(), total: z.number().int() }).passthrough()).optional(),
        redacoes: z.array(z.object({ data: z.string(), tema: z.string().optional(), c1: z.number().int(), c2: z.number().int(), c3: z.number().int(), c4: z.number().int(), c5: z.number().int() }).passthrough()).optional(),
        simulados: z.array(z.object({ data: z.string(), tipo: z.string().optional(), certas: z.number().int(), total: z.number().int() }).passthrough()).optional(),
        erros: z.array(
          z.object({
            id: z.string(), data: z.string(), disciplina: z.string(), assunto: z.string().optional(), questao: z.string().optional(),
            resposta_aluno: z.string().optional(), resposta_certa: z.string().optional(), causa: z.string().optional(),
            status: z.string().optional(), resolvido_em: z.string().optional(),
          }),
        ).optional(),
        revisoes: z.array(itemRevisao).optional(),
      }),
    },
    async (args) => executar(() => importarLocal(env, aluno, args)),
  );

  return server;
}
