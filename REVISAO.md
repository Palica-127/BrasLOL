# Revisão de dezembro: BrasLOL

Começou em 22/12/2026, na branch `revisao-dezembro`. Marcas: `[ ]` a corrigir, `[~]` corrigido e falta testar, `[x]` corrigido e testado, `[?]` depende do dono.

**Situação:** código revisado com 29 carreiras simuladas (cerca de 515 temporadas): nenhuma travou, deu número inválido ou deixou elenco incompleto. O maior risco é perder a carreira salva. Teste no navegador em andamento; nada corrigido ainda. As linhas são do `index.html` antes das correções.

## Graves

- [ ] **G1.** Carreira começada pelos Ajustes, num espaço vazio, não aparece em "Continuar" e pode ser apagada por "Novo jogo" sem confirmação. `ttlUsed` 9732, `slotGo` 12005
- [ ] **G2.** Duas abas abertas: um clique na aba antiga apaga o progresso da nova. `save` 3235
- [ ] **G3.** Com o armazenamento do navegador cheio, trocar de carreira perde o que não foi gravado. Enche com 3 carreiras de uns 12 anos ou uma de 45 a 50. `slotGo` 12005, `ttlNewGame` 9767
- [ ] **G4.** Save estragado é trocado por um jogo novo, sem aviso; com save vazio o jogo nem abre. `load` 3234, abertura 13498
- [ ] **G5.** Backup feito durante partida da Copa do Mundo, por técnico de clube e seleção, volta sem o clube. `loadBk` 13353, `cupFmDrop`
- [ ] **G6.** Backup incompleto é aceito e gravado por cima da carreira boa. `loadBk` 13353
- [ ] **G7.** Jogadores da reserva somem do jogo quando o técnico sai do clube. `mgrStart` 4777
- [ ] **G8.** Assumir um jogador real e sair do modo faz ele se aposentar na virada do ano. `nextSeason` 11012, 11024

## Médios

- [ ] **M1.** "Escolha seu adversário" trava se mudar para Simulador nesse momento. 4096, 4107, 4169
- [ ] **M2.** O mesmo craque é vendido, recomprado e vendido de novo em poucos dias. `aiMarketDay` 10911
- [?] **M3.** Partidas ao vivo mais curtas que o último relatório: de 27,9 para cerca de 23 minutos (P1).
- [ ] **M4.** Vender no mesmo ano um agente livre contratado mostra um valor e paga outro. `mgrSell` 5076, `ngOffAct` 5294
- [ ] **M5.** Campeão da EWC rebaixado perde o título para o time que subiu (raro). `promoRel` 10828, `awards` 4644
- [ ] **M6.** "undefined metas" no fim da carreira do jogador. 9935, `pcLegacy` 9590
- [ ] **M7.** Abrir "Clube" no draft da Copa, como técnico da seleção, dá erro e fecha o draft. `vMgr` 10355
- [ ] **M8.** Técnico que troca de liga no meio do split fica sem jogos. `mgrStart` 4777
- [ ] **M9.** "Pular para o Melhor Jogador do Ano" avança só uns 8 dias por clique. 13312
- [?] **M10.** Título da segunda divisão conta como título principal nas conquistas (P3). 5521 a 5526, 9562
- [ ] **M11.** Backup feito por outra pessoa pode executar código na página, por uma foto adulterada. `S.uph`

## Leves

- [?] **L1.** Dispensar um reserva o aposenta, mesmo jovem e bom (P2). `mgrRelease` 5153
- [ ] **L2.** O draft aberto continua ativo ao trocar de carreira. `slotGo`
- [ ] **L3.** Títulos do jogador não contam First Stand nem EWC. `pcYear` 9525
- [?] **L4.** Caixa negativo vira zero no fim do ano, só com perda de confiança (P6). 4870
- [ ] **L5.** Nome de jogador aceita "|", que o código usa como separador. `pcCreate` 9003
- [ ] **L6.** Código que nunca roda. 11084

## Sugestões grandes (não serão feitas agora)

- Resumir temporadas antigas para o save parar de crescer.
- Equilíbrio de longo prazo: o nível mediano dos jogadores sobe de 82 para 87 em 25 anos, e times vindos da segunda divisão passam a ganhar o Mundial.
- Dificuldade do técnico: na simulação, nenhuma demissão em 14 carreiras de 15 anos.

## Perguntas para o dono

- **P1.** As partidas ao vivo devem voltar a uns 28 minutos ou ficar em 23?
- **P2.** Jogador dispensado deve se aposentar ou ficar livre no mercado?
- **P3.** Título da segunda divisão deve contar nas conquistas "Primeiro título", "Dinastia" e "Campeão da liga"?
- **P4.** Um jogador criado que não faz nada deve ficar a carreira toda no clube inicial?
- **P5.** O mundo deve ficar mais parelho com os anos, ou as potências devem durar?
- **P6.** Terminar o ano no vermelho deve ter consequência maior?
