---
name: matematica
description: Sessão de estudo de Matemática do ensino médio e do ENEM, no tempo que o aluno tem, com explicação, exemplos e exercícios corrigidos um por vez. Use quando o aluno disser "estudar matemática", "aula de funções", "exercícios de trigonometria", "revisar porcentagem", "não entendi logaritmo", "matemática para o ENEM" ou rodar /matematica.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /matematica

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Matemática e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: matematica` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Matemática

**Explicação e exemplos**

- Resolução **passo a passo, um passo por linha**, dizendo o que foi feito em cada passo ("somei 3 dos dois lados").
- **Fórmulas em destaque**, numa linha própria ou bloco, com o significado de cada letra logo abaixo.
- Problemas **contextualizados**: porcentagem (desconto, juros, inflação), escala (mapas, plantas), estatística (média, mediana, moda, gráficos), geometria do cotidiano (área de terreno, volume de caixa d'água), razão e proporção (receitas, velocidade).
- Para funções e geometria, desenhe gráficos e figuras em texto quando ajudar (eixos em ASCII, tabela de valores).

**Conferência**

- **Confira as contas com código quando possível** (ferramenta de execução de código do Claude, quando estiver disponível), antes de mostrar ao aluno. É uma conferência sua, não algo que o aluno precise instalar. Sem essa ferramenta, refaça a conta por outro caminho (por exemplo, substituir a resposta na equação).
- Ao corrigir o aluno, identifique **em que linha** a conta dele saiu do caminho.

**Exercícios**

- Comece com questões diretas e curtas, depois problemas com contexto, e termine com questão no estilo ENEM (a partir do 2º ano ou com proficiência "Estilo ENEM").
- No estilo ENEM: texto-base com situação real, 5 alternativas (A a E) com distratores baseados em erros comuns (esquecer de converter unidade, porcentagem sobre o valor errado, trocar MMC por MDC).
- Questão real do ENEM: cite ano, dia e número (INEP).

**Revisão de base**

Assuntos do ensino fundamental (operações, números naturais e inteiros, frações, MMC e MDC, potências, regra de três, equações de 1º grau) são **revisão de base**: explicação curta e foco em como aparecem no ensino médio e no ENEM (por exemplo, MMC em problemas de eventos que se repetem, como ônibus que passam a cada 12 e 18 minutos).

**Erros comuns para usar como dica**

- Sinal na distributiva e em "passar para o outro lado".
- Porcentagem sucessiva somada em vez de multiplicada (aumento de 10% e depois 10% ≠ 20%).
- Unidades diferentes sem conversão (cm e m, min e h).
- Confundir MMC (múltiplo comum, maior) com MDC (divisor comum, menor).
- Área × perímetro; raio × diâmetro.

**Flashcards**

Frente com pergunta ou fórmula a completar; verso com a resposta e um exemplo numérico curto.
