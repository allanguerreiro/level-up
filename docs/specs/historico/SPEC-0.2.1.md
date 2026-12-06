# Level Up 0.2.1: aulas em vídeo no fim da sessão

> **Histórico.** Esta spec descreve só o que mudou nesta versão e não é mais atualizada. A especificação em vigor é a [`SPEC.md`](../SPEC.md).

> Estado: **implementada**. Data: 05/12/2026.
> Complementa a [`SPEC-0.2.md`](SPEC-0.2.md). Não muda XP, níveis, planos nem bosses.

## 1. Pedido

No fim de cada sessão de disciplina, o Level Up indica aulas do YouTube sobre os assuntos estudados, **no máximo duas por assunto**, quando encontrar.

## 2. Regras

### 2.1 Onde entra

- Nas sessões das skills de disciplina, que seguem `shared/motor-sessao.md`. Uma regra só vale para as 11 disciplinas.
- No **encerramento** da sessão (§6 do motor), depois do resultado e antes do próximo passo.
- Não entra no "pausar", nos `/cartoes`, na `/redacao`, no `/planejamento` nem no `/checkin`.
- Não dá XP.

### 2.2 Como achar os vídeos

- A busca é feita na etapa de pesquisa da sessão (§3 do motor), junto com a pesquisa do conteúdo, para não atrasar o fim.
- **Nunca inventar link.** Só entra um vídeo cujo endereço veio de uma busca feita na hora. Endereços de vídeo "de memória" são proibidos, porque o modelo cria com facilidade links que parecem reais e não existem.
- Critérios: aula em português do Brasil, gratuita, de canal educativo, com título que corresponda ao assunto e de preferência curta (até uns 30 min). Canais preferidos em `shared/fontes-confiaveis.md`, §5, sem exclusividade.
- **Reaproveitar:** se uma aula salva antes (`estudos/aulas/`) tem o mesmo `conteudo` e a seção "Vídeos" com links encontrados, usar esses links sem nova busca. Isso economiza a cota do Copilot Free.

### 2.3 Plano B

Se a plataforma não deixa buscar na web, ou a busca não acha vídeo adequado para um assunto, mostrar **um link de pesquisa no YouTube** para esse assunto:

`https://www.youtube.com/results?search_query=<assunto>+aula`

- O assunto vai em minúsculas, sem acento e com `+` no lugar dos espaços. Esse link sempre funciona, porque não depende de um vídeo existir.
- O texto deixa claro que é uma pesquisa, e não uma aula escolhida.

### 2.4 Privacidade

- A busca e o link de pesquisa levam **só o nome do assunto** e a palavra "aula". Nunca nome, apelido, ano, escola ou qualquer dado do aluno.
- O README passa a citar a busca de vídeos entre as conexões externas.

### 2.5 Formato

Exibição no fim da sessão:

```
📺 Para rever em vídeo
Função afim
- Função afim: definição e gráfico · Khan Academy Brasil · 12 min
- Exercícios de função afim para o ENEM · Professor Ferretto · 18 min
Mínimo múltiplo comum
- Não achei uma aula boa agora. Pesquisa pronta no YouTube: mínimo múltiplo comum aula
```

Cada título é um link. A duração aparece só se a busca a informou.

No arquivo da aula (`estudos/aulas/…`), nova seção **Vídeos**, depois das Fontes, com os mesmos itens e a data da busca.

## 3. Mapa de mudanças

| Arquivo | Mudança |
|---|---|
| `shared/motor-sessao.md` | Busca na §3, exibição na §6, regra pedagógica de não inventar link |
| `shared/fontes-confiaveis.md` | §5: vídeos e canais preferidos |
| `shared/formato-arquivos.md` | Seção "Vídeos" no arquivo da aula |
| `README.md` | Privacidade: busca de vídeos entre as conexões externas |
| `.claude-plugin/plugin.json` | Versão `0.2.1` |

## 4. Verificação manual

- [ ] Claude Code: sessão com 2 assuntos mostra até 2 vídeos por assunto, com links que abrem aulas reais.
- [ ] Copilot (VS Code ou Codespaces): anotar se a busca funcionou ou se caiu no plano B.
- [ ] Segunda sessão do mesmo conteúdo reaproveita os links salvos.
