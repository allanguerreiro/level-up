---
versao: 1
armazenamento: local
criado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
fuso: America/Sao_Paulo

# Obrigatórios
ano: 2
nome: ""
apelido: ""
nivel: intermediario          # basico | intermediario | avancado | enem
nivel_por_disciplina: {}      # ex.: { matematica: basico, biologia: avancado }
foco:
  dificuldade: []             # ex.: [matematica, fisica]
  aprofundar: []              # ex.: [biologia]
tempo:
  diario_min: 60
  dias: [seg, ter, qua, qui, sex]

# Complementares (podem ficar vazios)
objetivo:
  curso: ""
  universidade: ""
  nota_meta: null             # nota de corte pesquisada no SISU
  fonte_nota_meta: ""         # fonte e ano da nota de corte
enem:
  lingua: ""                  # ingles | espanhol
  data_prova: []              # datas oficiais, confirmadas com o aluno
escola:
  provas: []                  # ex.: [{ periodo: "1º bimestre", inicio: 2026-04-20, fim: 2026-04-30 }]
  material: ""
  tipo: ""                    # publica | privada
estilo: []                    # texto | resumos | mapas | analogias | exercicios
historico:
  notas: []                   # ex.: [{ prova: "ENEM 2025", data: 2025-11-09, nota: 610 }]
---

# Perfil de estudos de <nome>

> Este arquivo é a fonte única de verdade do Level Up. Para mudar algo, rode `/configurar-level-up`.

- **Ano:** <ano>º ano do ensino médio
- **Nível das perguntas:** <nível>
- **Dificuldade em:** <disciplinas>
- **Quer aprofundar:** <disciplinas>
- **Tempo de estudo:** <minutos> min por dia, <dias>
- **Objetivo:** <curso> na <universidade> (meta: <nota>)
- **Língua estrangeira do ENEM:** <língua>
- **Provas da escola:** <datas>
- **Material da escola:** <material>
- **Jeito preferido de aprender:** <estilo>

## Nível por disciplina

| Disciplina | Nível | Origem |
| --- | --- | --- |
| <disciplina> | <nível> | autodeclarado / mini diagnóstico (AAAA-MM-DD) / ajuste aceito (AAAA-MM-DD) |
