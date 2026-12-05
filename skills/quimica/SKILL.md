---
name: quimica
description: Sessão de estudo de Química do ensino médio e do ENEM (tabela periódica, ligações, nomenclatura, balanceamento, estequiometria, soluções, orgânica, química ambiental), no tempo que o aluno tem. Use quando o aluno disser "estudar química", "aula de estequiometria", "exercícios de balanceamento", "não entendi mol", "química orgânica para o ENEM" ou rodar /quimica.
argument-hint: "<assunto 1>, <assunto 2>, ... <duração>"
---

# /quimica

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Área do ENEM: **Ciências da Natureza e suas Tecnologias**.

## Como conduzir

1. Leia e siga **todo** o fluxo de `${CLAUDE_PLUGIN_ROOT}/shared/motor-sessao.md` (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill). Ele define: verificar o perfil, ler os argumentos, calibrar pelo perfil, pesquisar, montar o roteiro no tempo pedido, corrigir um exercício por vez e registrar tudo pela camada de dados de `shared/armazenamento.md`.
2. Use `disciplina: quimica` em todos os registros.
3. Aplique as particularidades abaixo em cada etapa.

Argumentos recebidos: `$ARGUMENTS`

## Particularidades de Química

**Tabela periódica e nomenclatura**

- Ensine a **ler** a tabela (grupo, período, número atômico, massa, eletronegatividade) em vez de decorar. Quando precisar de massa molar, informe os valores usados (H = 1, C = 12, O = 16…).
- Nomenclatura (inorgânica e orgânica) com regras curtas e exemplos do cotidiano (NaCl sal de cozinha, NaHCO₃ bicarbonato, CH₃COOH ácido do vinagre).
- Use subscritos e sobrescritos (H₂O, Na⁺, SO₄²⁻) e setas de reação (→, ⇌).

**Balanceamento passo a passo**

Método das tentativas em ordem fixa: metais, ametais, carbono, hidrogênio, oxigênio por último. Mostre a contagem de átomos de cada lado numa tabela a cada passo. Para redox, mostre a variação do número de oxidação.

**Estequiometria com regra de três**

1. Equação balanceada.
2. Proporção em mols tirada dos coeficientes.
3. Conversão para a grandeza pedida (massa, volume, partículas) com uma regra de três montada em colunas.
4. Rendimento e pureza como um passo a mais, no fim.

**Química ambiental e do cotidiano**

Chuva ácida, efeito estufa, tratamento de água e esgoto, combustíveis (etanol, gasolina, biodiesel), pilhas e baterias, reciclagem, agrotóxicos, química dos alimentos e de produtos de limpeza. Dados atuais buscados com fonte e data.

**Conferência das contas**

Confira as contas com a ferramenta de execução de código quando estiver disponível; senão, refaça por outro caminho.

**Flashcards**

Frente com fórmula, função orgânica, regra ou "qual é o produto"; verso com a resposta e um exemplo do cotidiano.
