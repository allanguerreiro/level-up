---
name: fisica
description: Sessão de estudo de Física do ensino médio e do ENEM (cinemática, dinâmica, energia, termologia, óptica, ondas, eletricidade), no tempo que o aluno tem. Use quando o aluno disser "estudar física", "aula de cinemática", "exercícios de leis de Newton", "não entendi circuito elétrico", "física para o ENEM" ou rodar /fisica.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /fisica

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências da Natureza e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: fisica` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Física

**Grandezas e unidades sempre explícitas**

- Em toda resolução, comece listando os **dados com unidades** (v₀ = 0 m/s, t = 5 s, a = ?) e converta para o SI antes de calcular (km/h → m/s dividindo por 3,6).
- Escreva a fórmula, depois substitua, depois calcule, cada passo numa linha, carregando a unidade até o resultado.

**Desenho quando ajudar**

Diagramas em texto: diagrama de corpo livre com setas (→ ← ↑ ↓) e o nome de cada força, trajetória, circuito simples, raio de luz em espelho ou lente. Use bloco de código para manter o alinhamento.

**Problemas do cotidiano**

Freada de carro e distância de segurança, conta de luz (kWh), chuveiro elétrico, garrafa térmica, celular carregando, ondas de rádio e micro-ondas, energia em usinas brasileiras (hidrelétrica, eólica, solar).

**Checar a ordem de grandeza**

Depois de cada resultado, pergunte (e ensine o aluno a perguntar): "isso faz sentido?". Um carro a 3000 m/s, uma pessoa de 7000 kg ou um chuveiro de 5 W indicam erro de conta ou de unidade. Mostre esse hábito nos exemplos resolvidos.

**Conferência das contas**

Confira as contas com a ferramenta de execução de código quando estiver disponível; senão, refaça por outro caminho.

**Exercícios no estilo ENEM**

Situação real com texto, gráfico ou tabela descritos em texto, pedindo interpretação física, não só fórmula. Questão real do ENEM: cite ano, dia e número.

**Flashcards**

Frente com conceito, fórmula a completar ou "o que acontece se…"; verso com resposta, unidade e um exemplo.
