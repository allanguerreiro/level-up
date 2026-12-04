-- Level Up: esquema inicial do banco D1.
-- Nenhum dado pessoal: o aluno é identificado só pelo hash do código de acesso e por um apelido.

CREATE TABLE turmas (
  codigo     TEXT PRIMARY KEY,
  nome       TEXT NOT NULL,
  criada_em  TEXT NOT NULL
);

CREATE TABLE alunos (
  id                TEXT PRIMARY KEY,
  codigo_hash       TEXT NOT NULL UNIQUE,
  turma             TEXT REFERENCES turmas(codigo),
  apelido           TEXT NOT NULL,
  criado_em         TEXT NOT NULL,
  ultima_atividade  TEXT
);
CREATE INDEX alunos_turma ON alunos(turma);
CREATE UNIQUE INDEX alunos_turma_apelido ON alunos(turma, apelido);

CREATE TABLE perfis (
  aluno_id       TEXT PRIMARY KEY REFERENCES alunos(id) ON DELETE CASCADE,
  conteudo       TEXT NOT NULL,
  atualizado_em  TEXT NOT NULL
);

CREATE TABLE atividades (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  aluno_id    TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  data        TEXT NOT NULL,
  tipo        TEXT NOT NULL,
  quantidade  INTEGER NOT NULL DEFAULT 1,
  xp          INTEGER NOT NULL,
  disciplina  TEXT,
  assunto     TEXT,
  detalhe     TEXT,
  importada   INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX atividades_aluno_data ON atividades(aluno_id, data);

CREATE TABLE acertos (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  aluno_id    TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  data        TEXT NOT NULL,
  disciplina  TEXT NOT NULL,
  assunto     TEXT,
  certas      INTEGER NOT NULL,
  total       INTEGER NOT NULL
);
CREATE INDEX acertos_aluno_data ON acertos(aluno_id, data);

CREATE TABLE redacoes (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  aluno_id  TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  data      TEXT NOT NULL,
  tema      TEXT,
  c1 INTEGER, c2 INTEGER, c3 INTEGER, c4 INTEGER, c5 INTEGER,
  total     INTEGER NOT NULL
);

CREATE TABLE simulados (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  aluno_id    TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  data        TEXT NOT NULL,
  tipo        TEXT,
  certas      INTEGER NOT NULL,
  total       INTEGER NOT NULL,
  percentual  REAL NOT NULL
);

CREATE TABLE medalhas (
  aluno_id  TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  medalha   TEXT NOT NULL,
  data      TEXT NOT NULL,
  PRIMARY KEY (aluno_id, medalha)
);

CREATE TABLE revisoes (
  aluno_id  TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  id        TEXT NOT NULL,
  proxima   TEXT,
  status    TEXT NOT NULL DEFAULT 'ativo',
  dados     TEXT NOT NULL,
  PRIMARY KEY (aluno_id, id)
);

CREATE TABLE erros (
  aluno_id        TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  id              TEXT NOT NULL,
  data            TEXT NOT NULL,
  disciplina      TEXT NOT NULL,
  assunto         TEXT,
  questao         TEXT,
  resposta_aluno  TEXT,
  resposta_certa  TEXT,
  causa           TEXT,
  status          TEXT NOT NULL DEFAULT 'aberto',
  resolvido_em    TEXT,
  PRIMARY KEY (aluno_id, id)
);

CREATE TABLE materiais (
  aluno_id       TEXT NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  caminho        TEXT NOT NULL,
  conteudo       TEXT NOT NULL,
  atualizado_em  TEXT NOT NULL,
  PRIMARY KEY (aluno_id, caminho)
);
