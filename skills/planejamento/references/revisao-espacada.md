# Revisão espaçada, caderno de erros e replanejamento

Regras transversais usadas por todos os planos.

## Revisão espaçada

- Todo assunto estudado volta em **+1, +7 e +30 dias** (itens da fila em `revisoes.json`, criados ao fim de cada sessão).
- Assuntos com erro voltam mais cedo: intervalos `[1, 3, 7, 30]`.
- Nos planos semanal, mensal e anual, reserve **~20% do tempo** para revisão: os `/cartoes` diários (10 min) mais blocos de revisão dos assuntos vencidos. Ex.: 5 dias × 60 min = 300 min; ~60 min de revisão.
- Para estimar a carga de revisão de um período, conte com `revisoes_ler` os itens que vencem nesse período, agrupados por disciplina e assunto.
- A mecânica de cada resposta (acertei, quase, errei) está em `shared/formato-arquivos.md` e em `/cartoes`.

## Caderno de erros

- Antes de montar qualquer plano, faça `erros_ler` (só os abertos) e conte por disciplina e assunto.
- Os assuntos com mais erros abertos **ganham mais espaço** no próximo plano: um bloco de revisão dirigida, ou o assunto entra numa sessão com o comando pronto (`/matematica Revisão de porcentagem (caderno de erros) 30 min`).
- Um erro do caderno resolvido corretamente depois (numa sessão, nos cartões ou numa questão de revisão) é marcado com `erro_resolver` e rende o XP de 1ª tentativa da dificuldade original (`shared/pontuacao.md`, §1).

## Replanejamento

Quando o aluno perdeu dias do plano (veja no `/checkin` ou quando ele disser):

1. Compare o plano salvo com o histórico de `progresso.json` para ver o que foi e o que não foi feito.
2. **Não acumule tudo num dia só.** Redistribua o que ficou para trás pelos próximos dias, respeitando o tempo diário e os dias disponíveis.
3. Se não couber, priorize (provas próximas, assuntos com mais erros, assuntos de maior peso) e diga o que vai ficar para depois.
4. Nunca use dias livres nem passe de 4 h por dia para compensar.
5. Salve a versão nova do plano com sufixo `-v2`, `-v3`… e mantenha a anterior.

## Pausas

Sessões acima de 50 min incluem pausas: pomodoro **25/5** para sessões de até 2 h e **50/10** acima disso. As pausas contam dentro do tempo da sessão.

## Exportar agenda (.ics)

Quando o aluno pedir (ou aceitar a oferta), escreva um arquivo `.ics` a partir de `${CLAUDE_PLUGIN_ROOT}/shared/templates/agenda.ics`:

- Um `VEVENT` por sessão do plano; mantenha o cabeçalho `VCALENDAR` do modelo e troque o evento de exemplo.
- `UID` único por evento: `<AAAAMMDD>-<n>-<disciplina>@level-up`.
- `DTSTAMP` com a data e hora de agora em UTC (`AAAAMMDDTHHMMSSZ`).
- `DTSTART` e `DTEND` com `TZID=America/Sao_Paulo` (ou o fuso do perfil). Pergunte o horário preferido de estudo se não souber (padrão 19h).
- `SUMMARY`: disciplina, assunto e duração. `DESCRIPTION`: o comando pronto (escape vírgulas como `\,` e quebras de linha como `\n`).
- Linhas terminadas em CRLF, se possível; nenhuma linha com mais de 75 caracteres (quebre continuando com um espaço no início da linha seguinte).
- Salve com `material_salvar` ao lado do plano, com o mesmo nome e extensão `.ics`.
- Explique como importar: no Google Agenda pelo computador, **Configurações → Importar e exportar → Importar**; no iPhone, abrir o arquivo pelo app Arquivos ou e-mail e tocar em **Adicionar todos**.
