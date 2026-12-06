# Comemoração do fim do teste

Banner curto em texto e emoji mostrado quando um teste termina: os exercícios de uma sessão de disciplina, um boss ou um erro resolvido no `/erros` (banner por faixa de acerto, §2), e os `/cartoes` (banner único de dia feito, §3). É a "animação" do Level Up: o chat é de texto, então nada se mexe; o banner marca o momento.

## 1. Regras

- O banner vem **logo antes** do bloco de resultado (XP, nível, streak), num bloco de código para manter o alinhamento.
- **Copie o banner exatamente como está abaixo** e troque só os campos entre `{}`. Não crie banners novos nem mude o texto.
- Os campos usam só números já calculados no resultado (`sem-invencao.md`): `{nome}` do perfil, `{streak}` já recalculado, `{certas}` e `{total}` do teste, `{xp}` ganho, `{boss}` com o nome gravado no plano, `{titulo}`, `{medalha}` com o nome da medalha.
- Cada banner tem **no máximo 6 linhas e 36 colunas** já com os campos trocados por valores curtos, para caber no celular. Nome longo: use o `apelido`.
- Um só banner por teste. Os extras (§4) entram **abaixo** dele, um por linha, na ordem da tabela.
- **Não mostre banner** se o aluno disse que está cansado, ansioso ou triste, ou se apareceu algum sinal da seção Bem-estar de `motor-sessao.md`. Nesse caso, só o resultado, em tom calmo.
- O tema da classe não entra no banner (ele já aparece na frase de subida de título).

## 2. Banner por faixa de acerto

A faixa é o percentual de `certas ÷ total` do teste (certas na 1ª ou na 2ª tentativa; discursiva conta como certa com nota ≥ 70%). Teste sem questão nenhuma (por exemplo, pulou todas): sem banner.

### Faixa 100%

```
🏆 ★ GABARITOU! ★ 🏆
{certas} de {total} · +{xp} XP
Mandou muito, {nome}!
```

### Faixa 70% a 99%

```
🎉 ✦ MANDOU BEM! ✦ 🎉
{certas} de {total} · +{xp} XP
Mais um degrau, {nome}!
```

### Faixa 40% a 69%

```
💪 ▸ TÁ CHEGANDO ◂ 💪
{certas} de {total} · +{xp} XP
Os erros já viraram revisão.
```

### Faixa abaixo de 40%

```
🌱 · TREINO FEITO · 🌱
{certas} de {total} · +{xp} XP
Errar aqui é aprender antes.
```

## 3. Banner dos cartões

Os `/cartoes` existem para manter o ritmo; com uma questão só, a faixa de acerto seria sempre 100% ou 0%. Por isso, no fim dos cartões, mostre sempre este banner, acertando ou não a questão do dia. O resultado da questão e o XP aparecem no bloco de resultado, abaixo.

```
🔥 ✦ DIA FEITO! ✦ 🔥
Streak: {streak} dias
Até amanhã, {nome}!
```

Os extras (§4) de título e medalha também valem aqui.

## 4. Extras

| Quando | Linha |
| --- | --- |
| Boss vencido pela primeira vez | `⚔️ {boss} foi derrotado!` |
| Subiu de título | `👑 Novo título: {titulo}` |
| Medalha nova | `🏅 Medalha: {medalha}` |
| Erro resolvido no `/erros` | `✅ Erro resolvido: +{xp} XP` |

Boss perdido não tem extra: vale o banner da faixa, com o texto de incentivo de `planejamento/references/bosses.md`.
