# Tempo necessário para cobrir o conteúdo

Use quando o aluno escolhe **"calcula quanto preciso por dia"** num plano com objetivo **Prova**, **Simulado da escola** ou **Outro**. Não vale para ENEM, Simulado ENEM nem Apresentação de trabalho.

A conta é fixa, para dar sempre o mesmo resultado. Faça com números inteiros, na ordem abaixo, e **mostre a conta ao aluno** antes de montar o calendário.

## 1. Tempo de cada assunto

1. **Tamanho do assunto**, que você classifica pelo conteúdo típico do ano escolar:

   | Tamanho | Exemplo | Minutos |
   | --- | --- | --- |
   | Pequeno | Ligações químicas (só os tipos), Porcentagem | 60 |
   | Médio | Estequiometria, Logaritmo | 120 |
   | Grande | Funções (afim, quadrática e gráficos), Cinemática completa | 240 |

   Assunto do **ensino fundamental** (revisão de base, como MMC ou frações): **30 minutos**, seja qual for o tamanho, e sem o ajuste do passo 2.

2. **Ajuste pela proficiência**, aplicado uma vez por assunto:
   - **× 3 ÷ 2** se a disciplina está em `foco.dificuldade` ou se a proficiência do aluno nela é básico;
   - **× 3 ÷ 4** se a proficiência é avançado ou ENEM (e a disciplina não está em `foco.dificuldade`);
   - **× 1** nos outros casos.

## 2. Total

- **Conteúdo** `C` = soma dos assuntos.
- **Revisão** `R` = `C ÷ 5`, arredondado para cima. São os ~20% de revisão espaçada e caderno de erros.
- **Fechamento** `F` = **100** minutos: boss final (60) e revisão leve da véspera (40).
- **Total** `T = C + R + F`.

## 3. Dias de estudo

`D` = dias de amanhã até a **véspera** da data alvo que estão em `tempo.dias` do perfil.

- Se o perfil tem os 7 dias, tire 1 dia por semana (o dia livre do bem-estar).
- `D = 0`: não há dia de estudo antes da data. Diga isso e ofereça só uma revisão relâmpago hoje, com os `/cartoes`.

## 4. Minutos por dia

1. `T ÷ D`, arredondado **para cima** até o próximo múltiplo de 15.
2. **Mínimo de 60.** Se a conta der menos, use 60 e explique que a sobra vai para exercícios e revisão (mais questões também ajudam a bater a meta de XP).
3. **Teto de 240**, somando os outros planos ativos nos mesmos dias: some o `minutos_por_dia` de cada plano `ativo` cuja data alvo ainda não passou (plano sem esse campo conta com o `tempo.diario_min` do perfil).

## 5. Passou do teto

Diga com clareza ("Para cobrir tudo até sexta, você precisaria de 4h30 por dia, e o limite saudável é 4 h.") e ofereça, nesta ordem:

1. **Usar mais dias da semana** que não estão em `tempo.dias`, sempre mantendo 1 dia livre por semana. Refaça a conta com o novo `D`.
2. **Priorizar:** tirar ou encurtar os assuntos que menos caem ou que o aluno já domina, como no passo 3 de `references/intensivo.md`, e listar o que ficou de fora.
3. **Mudar a data**, só se a data for do aluno (objetivo Outro). Data de prova ou simulado da escola não muda.

## 6. Mostrar e gravar

Mostre a conta numa tabela curta, por exemplo:

```
Funções (grande, dificuldade) ...... 240 × 3 ÷ 2 = 360 min
MMC (revisão de base) ..............................  30 min
Estequiometria (médio) .............................. 120 min
Conteúdo .......................................... 510 min
Revisão (20%) ..................................... 102 min
Boss final + revisão leve ......................... 100 min
Total ............................................. 712 min ≈ 11h52
Dias de estudo (seg a sex, até quinta 12/03) ........ 9
Por dia ........................................... 1h30
```

O aluno pode ajustar o tamanho de um assunto ou os dias; refaça a conta se ele ajustar. Grave no front matter `tempo_modo: calculado` e `minutos_por_dia`. O `tempo.diario_min` do perfil **não** muda.

## 7. Cenários de conta fechada

Conferidos por `manutencao/regras.test.mjs`. Hoje é domingo, 01/03/2026. Perfil com `tempo.dias` de segunda a sexta, proficiência intermediário e Matemática em `foco.dificuldade`.

### Cenário A: prova com três assuntos

Prova na sexta, 13/03/2026. Assuntos: Funções (Matemática, grande), MMC (Matemática, revisão de base) e Estequiometria (Química, médio).

- Funções: 240 × 3 ÷ 2 = **360**. MMC: **30**. Estequiometria: **120**.
- C = **510**, R = **102**, F = 100, T = **712**.
- Dias de estudo: segunda 02/03 a quinta 12/03, de segunda a sexta: **9 dias**.
- 712 ÷ 9 = 79,1 → **90 minutos por dia** (1h30).
- Com um plano ENEM ativo de 60 min por dia: 90 + 60 = 150, abaixo do teto de 240.

### Cenário B: conteúdo pequeno

Mesma data. Assunto: Ligações químicas (Química, pequeno).

- C = **60**, R = **12**, F = 100, T = **172**.
- 172 ÷ 9 = 19,1 → 30, abaixo do mínimo: **60 minutos por dia**, com a sobra em exercícios e revisão.

### Cenário C: passou do teto

Prova na quarta, 04/03/2026. Assuntos de Física, em que o aluno é avançado: Cinemática (grande) e Dinâmica (grande).

- Cada um: 240 × 3 ÷ 4 = **180**. C = **360**, R = **72**, F = 100, T = **532**.
- Dias de estudo: segunda 02/03 e terça 03/03: **2 dias**.
- 532 ÷ 2 = 266 → **270 minutos**, acima do teto de 240.
- Não há outro dia antes da prova e a data é de prova: a saída é **priorizar**.
