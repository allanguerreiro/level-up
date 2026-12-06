# Bosses

Para `/planejamento boss`. As regras de liberação, vitória e XP estão em `shared/pontuacao.md`, §6.3 e §6.4. Esta página diz como conduzir a batalha.

## 1. Escolher o boss

1. `planos_ler` e liste:
   - **Liberados**: `estado: liberado`, em plano `ativo`.
   - **Treino**: bosses `vencido`, ou de planos `expirado`. Podem ser enfrentados, mas **sem XP** e sem mudar estado.
2. Com mais de um liberado, sugira o do plano com data alvo mais perto.
3. Sem nenhum liberado: mostre o mais perto de liberar ("Etapa 2 de Química: 98 / 126 XP. Faltam umas 5 questões intermediárias."), com o comando pronto da sessão que ajuda.
4. **Tentativa no mesmo dia:** se `tentativas` tem uma derrota com a data de hoje, a próxima só pode ser amanhã. Ofereça uma sessão de revisão dos conteúdos errados.

## 2. Nome e apresentação

- Se o boss ainda não tem `nome`, crie um no tema da classe do aluno, ligado ao conteúdo, e grave no plano com `plano_atualizar`. Exemplos: Pirata, "O Kraken da Estequiometria"; Mago, "O Lich das Funções"; Shinobi, "O Desafio do Mestre das Sombras: Revolução Francesa".
- Classe personalizada: use o nome da classe como tema. Sem classe: um nome neutro ("O Guardião da Estequiometria").
- Se o aluno trocou de classe e o boss ainda não foi vencido, crie um nome novo no tema atual e grave.
- Apresente o boss com **uma** frase no tema. Depois disso, nada de tema: as questões e as correções são em linguagem normal de estudo.

## 3. Montar as questões

| | Mini-boss | Boss final |
| --- | --- | --- |
| Quantidade | 5 | 10 |
| Conteúdos | Os da etapa | Todas as etapas, distribuídas |
| Dificuldade | Um grau acima da proficiência do aluno no conteúdo **hoje** (teto: ENEM) | Do estilo do objetivo (tabela da skill) |

- Prova escolar: pode haver discursivas (vale acerto com nota de 70% ou mais).
- ENEM e simulado ENEM: questões reais do INEP quando possível, com ano e número; senão, "no estilo ENEM".
- Simulado ENEM: o boss final é cronometrado (~3 min por questão). Avise o tempo no começo.

## 4. Conduzir

- Explique as regras numa frase: "São 5 questões, sem dica e sem segunda chance. Para vencer, 4 acertos."
- Uma questão por vez (ou agrupadas de 3 em 3, se o aluno usa o Copilot Free). Rotule a dificuldade.
- **Não corrija durante a batalha.** Só registre a resposta e siga. A correção vem toda no fim.

## 5. Resultado

1. Corrija todas as questões, com a causa provável de cada erro.
2. Calcule o percentual. Vitória com 70% ou mais.
3. **Vitória (primeira, em plano ativo):**
   - XP = soma, nas acertadas, de 2 × XP de 1ª tentativa da dificuldade da questão.
   - `atividade_registrar` com `tipo: boss`, `plano`, `etapa`, `resultado: vitoria`, `quantidade` (acertos) e `xp`.
   - `plano_atualizar`: `estado: vencido` e a tentativa em `tentativas`.
   - Mostre o banner da faixa de acerto (`shared/comemoracao.md`) com a linha extra de boss derrotado, depois o XP, o novo % da meta e o que destravou (próximo mini-boss, boss final).
   - Boss final vencido com 100% da meta: plano `preparado` ("✅ Você está **Preparado** para a Prova de Química!") e confira a medalha `primeiro-preparado`. Boss final vencido sem a meta completa: diga quanto falta para ficar Preparado.
4. **Derrota:**
   - 0 XP (não tira XP). A tentativa entra em `tentativas` com `resultado: derrota`, e a data de hoje em `dias_ativos`.
   - Mostre o banner da faixa de acerto (`shared/comemoracao.md`), sem extra. Mostre os conteúdos em que o aluno errou, registre os erros no caderno (`erro_registrar`, com os campos completos de `formato-arquivos.md`) e crie itens de revisão (`revisoes_atualizar`, intervalos `[1, 3, 7, 30]`).
   - Diga, sem tom de derrota: "Faltou pouco. Amanhã o boss estará de volta; até lá, revise X e Y." com os comandos prontos.
5. **Treino** (boss vencido ou plano expirado): corrija e mostre o resultado com o banner da faixa, registre a tentativa como `treino`, sem XP.
6. **Em qualquer resultado** (vitória, derrota ou treino), registre em `acertos` uma linha por conteúdo das questões do boss, com `origem: boss`, `sessao: boss-<id do plano>-<etapa>-AAAA-MM-DD` e certas/total daquele conteúdo (`formato-arquivos.md`). Discursiva conta como certa com nota de 70% ou mais. Guarde o `conteudo` de cada questão ao montá-las (§3) para isso.
7. As questões do boss não contam também como questões normais no `historico` (sem contagem dupla de XP). Erros do boss, se resolvidos depois, rendem XP como qualquer erro resolvido.

## 6. Banca (apresentação de trabalho)

Segue `references/apresentacao.md`.
