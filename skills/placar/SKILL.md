---
name: placar
description: "Mostra o placar do aluno no Level Up: nível com barra até o próximo, título da classe, XP total, streak, planos ativos com a meta e os bosses, medalhas e evolução de acertos por disciplina. Use quando o aluno disser \"meu placar\", \"quanto XP eu tenho\", \"meu nível\", \"meu título\", \"minhas medalhas\", \"meu streak\", \"como estou indo\", \"estou preparado para a prova?\" ou rodar /placar."
---

# /placar

> **Caminhos:** se algum caminho ainda mostrar a variável CLAUDE_PLUGIN_ROOT sem substituição (acontece fora do Claude), ela é a raiz do plugin: a pasta dois níveis acima da pasta desta skill. Caminhos que começam com `shared/` também partem dessa raiz.

Mostra o progresso do aluno. Não dá XP.

Arquivos de apoio (a pasta `shared/` fica na raiz do plugin, dois níveis acima desta skill):

- `${CLAUDE_PLUGIN_ROOT}/shared/armazenamento.md`: toda leitura.
- `${CLAUDE_PLUGIN_ROOT}/shared/pontuacao.md`: como calcular XP, streak, nível, título, metas dos planos, bosses e medalhas.

## 1. Ler e recalcular

1. `perfil_ler`. Sem perfil: oriente a rodar `/configurar-level-up`.
2. `progresso_ler`. **Recalcule tudo a partir do `historico` e de `dias_ativos`** seguindo `pontuacao.md` (XP total, nível, XP no nível, título, streak com o dia de descanso), em vez de confiar no `resumo`. Se o resultado for diferente do `resumo`, atualize o `resumo` (pela camada de dados) sem comentar o detalhe técnico com o aluno. Um `progresso.json` da 0.1 é migrado antes (`pontuacao.md`, §7).
3. `planos_ler`: para cada plano não arquivado, XP do plano, % da meta, etapas e estado dos bosses (`pontuacao.md`, §6). Se a data alvo de um plano `ativo` já passou, marque-o `expirado` com `plano_atualizar`.

## 2. Mostrar

Formato curto e visual. O tema da classe aparece só na primeira linha. Exemplo:

```
🏴‍☠️ Placar de Ana · 2º ano

Nível 7 · Capitão (Pirata)
▓▓▓▓▓░░░░░ 52%  ·  364 / 700 XP até o nível 8
Próximo título: Almirante dos Mares no nível 10
XP total: 2.464

🔥 Streak: 9 dias · descanso desta semana: ainda disponível

🎯 Planos
   Prova de Química (sexta): 74% da meta · Etapas 2/3 · Boss final bloqueado
      ⚔ Mini-boss "O Kraken da Estequiometria": liberado
   ENEM 2026: 18% da meta · Etapas 0/6

🏅 Medalhas (4/12)
   ✔ Primeira sessão (02/12)
   ✔ 7 dias seguidos (09/12)
   ✔ Primeiro boss vencido (10/12)
   ✔ Novo título (11/12)
   ○ 10 erros resolvidos · 6/10
   ○ 30 dias seguidos · faltam 21 dias

📈 Acertos por disciplina (últimas 4 semanas)
   Matemática  55% → 72% ↑
   Química     40% → 45% ↑
   História    80% → 78% →
```

- **Nível e barra**: conforme `pontuacao.md`, §4 (10 blocos). **Título**: §5. Sem classe (aluno da 0.1 que escolheu depois): mostre `Nível 7` e uma linha "Escolha sua classe com `/configurar-level-up classe` para ganhar um título."
- **Streak**: dias e se o dia de descanso da semana já foi usado. Se hoje ainda não é dia ativo, avise de forma leve: "Faça seus `/cartoes` hoje para manter o streak."
- **Planos**: um por linha, com objetivo, data alvo, % da meta, etapas concluídas (bosses de etapa vencidos, ou entregas na meta) e estado do boss final. Plano `preparado`: "✅ Preparado!". Plano `expirado`: mostre só na semana seguinte à data alvo, sem tom de culpa, sugerindo `/checkin` ou `/planejamento`. Bosses liberados merecem destaque, com o nome salvo no plano.
- **Medalhas**: conquistadas com data; as que faltam com o progresso quando der para medir.
- **Acertos por disciplina**: de `acertos`, comparando as 2 semanas mais recentes com as 2 anteriores (ou o que houver). Disciplinas sem dados não aparecem.
- **Redação**: se houver, a última nota total e a melhor, e a competência mais fraca.

## 3. Sem comparação com outros alunos

O placar mede o aluno contra ele mesmo. Se ele pedir para se comparar com colegas, diga em uma frase que o Level Up é pessoal e local, e mostre o XP desta semana contra o da semana anterior.

## 4. Fechar

Termine com uma sugestão de próximo passo em uma frase, com o comando pronto. Bons ganchos, nesta ordem: um boss liberado, a etapa mais perto da meta, a medalha mais perto de ser conquistada.
