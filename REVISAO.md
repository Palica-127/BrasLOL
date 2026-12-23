# Revisão de dezembro: BrasLOL

Começou em 22/12/2026, na branch `revisao-dezembro`. Marcas: `[ ]` a corrigir, `[~]` corrigido e falta testar, `[x]` corrigido e testado, `[?]` depende do dono.

**Situação:** código revisado com 29 carreiras simuladas (cerca de 515 temporadas): nenhuma travou, deu número inválido ou deixou elenco incompleto. O maior risco é perder a carreira salva. Jogo testado no navegador (1440 e 390), com mais de cinco temporadas em cada modo, sem travar. Corrigido e testado de novo no navegador em 22/12/2026, só no tamanho de computador; também foram corrigidos os nomes partidos no quadro "Em alta", a coroa em cima do nome no resultado e a falta de aviso ao trocar a foto por um arquivo que não é imagem. O que segue com `[~]` só passou em teste automático, só foi visto em parte ou não foi testado. As linhas são do `index.html` antes das correções.

## Graves

- [x] **G1.** Carreira começada pelos Ajustes, num espaço vazio, não aparece em "Continuar" e pode ser apagada por "Novo jogo" sem confirmação. `ttlUsed` 9732, `slotGo` 12005
- [x] **G2.** Duas abas abertas: um clique na aba antiga apaga o progresso da nova. `save` 3235
- [x] **G3.** Com o armazenamento do navegador cheio, trocar de carreira perde o que não foi gravado. Enche com 3 carreiras de uns 12 anos ou uma de 45 a 50. `slotGo` 12005, `ttlNewGame` 9767
- [x] **G4.** Save estragado é trocado por um jogo novo, sem aviso; com save vazio o jogo nem abre. `load` 3234, abertura 13498
- [x] **G5.** Backup feito durante partida da Copa do Mundo, por técnico de clube e seleção, volta sem o clube. `loadBk` 13353, `cupFmDrop`
- [x] **G6.** Backup incompleto é aceito e gravado por cima da carreira boa. `loadBk` 13353
- [x] **G7.** Jogadores da reserva somem do jogo quando o técnico sai do clube. `mgrStart` 4777
- [x] **G8.** Assumir um jogador real e sair do modo faz ele se aposentar na virada do ano. `nextSeason` 11012, 11024

## Médios

- [x] **M1.** "Escolha seu adversário" trava se mudar para Simulador nesse momento. 4096, 4107, 4169
- [~] **M2.** O mesmo craque é vendido, recomprado e vendido de novo em poucos dias. `aiMarketDay` 10911
- [x] **M3.** (feito em 23/12, P1) Partidas ao vivo mais curtas que o último relatório: de 27,9 para cerca de 23 minutos (P1).
- [x] **M4.** Vender no mesmo ano um agente livre contratado mostra um valor e paga outro. `mgrSell` 5076, `ngOffAct` 5294
- [x] **M5.** Campeão da EWC rebaixado perde o título para o time que subiu (raro). `promoRel` 10828, `awards` 4644
- [x] **M6.** "undefined metas" no fim da carreira do jogador. 9935, `pcLegacy` 9590
- [x] **M7.** Abrir "Clube" no draft da Copa, como técnico da seleção, dá erro e fecha o draft. `vMgr` 10355
- [x] **M8.** Técnico que troca de liga no meio do split fica sem jogos. `mgrStart` 4777
- [x] **M9.** "Pular para o Melhor Jogador do Ano" avança só uns 8 dias por clique. 13312
- [x] **M10.** (feito em 23/12, P3) Título da segunda divisão conta como título principal nas conquistas (P3). 5521 a 5526, 9562
- [x] **M11.** Backup feito por outra pessoa pode executar código na página, por uma foto adulterada. `S.uph`

## Leves

- [x] **L1.** (feito em 23/12, P2) Dispensar um reserva o aposenta, mesmo jovem e bom (P2). `mgrRelease` 5153
- [x] **L2.** O draft aberto continua ativo ao trocar de carreira. `slotGo`
- [~] **L3.** Títulos do jogador não contam First Stand nem EWC. `pcYear` 9525
- [x] **L4.** (feito em 23/12, P6) Caixa negativo vira zero no fim do ano, só com perda de confiança (P6). 4870
- [~] **L5.** Nome de jogador aceita "|", que o código usa como separador. `pcCreate` 9003
- [~] **L6.** Código que nunca roda. 11084

## Navegador

O teste confirmou G1, G4, M3, M6 e M9 na tela.

### Médios

- [x] **N1.** "Simular o resto do split" não avança a data: sobram dois meses vazios. `spAll`, perto de 13312
- [x] **N2.** Fim da série mostra o placar invertido: "0–2 · vitória". 8868, 8892, 8893
- [x] **N3.** (feito em 23/12, P7) Recarregar no meio da série recomeça do zero (proposital, segundo o LEIA-ME; P7).
- [x] **N4.** Nomes somem na partida ao vivo quando aparece a etiqueta dourada. 1775
- [~] **N5.** Chaveamentos ilegíveis no celular (nomes com 6 px). `fitBrackets`
- [?] **N6.** Partida ao vivo com poucas assistências e dano muito baixo para alguns jogadores. Conferir se é conta ou só exibição.

### Leves

- [x] **N7.** "0 Worldsis" no legado do técnico. 10422, 12565
- [x] **N8.** Amistoso aparece como "Worlds · Quartas". 8880
- [~] **N9.** Falta a bandeira da Venezuela (`flags/ve.svg`).
- [~] **N10.** Draft: "Vantagem de estilo para você" ao lado de um número negativo. 7174
- [~] **N11.** Alvos pequenos para o dedo; aviso "Carreira criada" em dobro; foco do teclado se perde; "Confirmar" sem dizer que apaga.

### Visual

- [~] **N12.** Celular: escudo em cima do nome em Elencos; etiquetas saindo da ficha; nomes quebrados em Jogar.
- [x] **N13.** Computador: nome do jogador em destaque em cima da camisa; nomes cortados no chaveamento; muito espaço vazio em Conquistas, Hall da Fama e Criar jogador.
- [x] **N14.** Textos misturados ("Split 1" e "Etapa 1", Winner, Loser) e botão principal do draft branco em vez de dourado.

Não testado: celular de verdade, som, envio de foto, PDF, mercado até o fim e Copa comandando uma seleção.

## Sugestões grandes (não serão feitas agora)

- Resumir temporadas antigas para o save parar de crescer.
- Equilíbrio de longo prazo: o nível mediano dos jogadores sobe de 82 para 87 em 25 anos, e times vindos da segunda divisão passam a ganhar o Mundial.
- Dificuldade do técnico: na simulação, nenhuma demissão em 14 carreiras de 15 anos.

## Decisões do dono (23/12/2026)

Todas as sugestões foram aceitas. Teste automático: `ferramentas/testes/decisoes_dono.js`.

- [x] **P1. Mapa ao vivo com 28 minutos.** Torres, inibidores e Nexus ficaram 43% mais resistentes (`BAL.torre`). Média de 27,9 min em 640 mapas; antes, cerca de 23. Relógio, eventos e narração usam o mesmo tempo.
- [x] **P2. Dispensado fica livre no mercado.** Qualquer clube pode contratar, inclusive o seu; só para de jogar pela idade.
- [x] **P3. Título da segunda divisão não conta** em "Primeiro título", "Dinastia" e "Campeão da liga". Conquista já ganha não é retirada.
- [x] **P4. Clubes procuram o jogador criado conforme o desempenho.** Nota até 6 traz 3,4 propostas por ano; acima de 7, 5,7 (antes, 4 em qualquer caso). Há também procura no meio do ano, a proposta diz o motivo e aparece na tela de jogar. Ninguém é transferido sem aceitar: foi corrigida uma falha rara em que o mercado trocava o jogador de clube sozinho.
- [x] **P5. Potências duram, mas caem.** Quem vence atrai e desenvolve melhor (`BAL.forca`); quanto mais anos no topo, maior a chance de reformulação; clubes menores podem ganhar investidor. Não vale para o clube do usuário. Em 32 mundos de 30 anos: campeões mundiais diferentes de 17,3 para 13,5; o maior campeão ganha 6,3 em média (antes 5,6), máximo 10; dos 8 melhores, 50% seguem no topo após 5 anos (antes 34%) e 35% após 10 (antes 23%).
- [x] **P6. Ano no vermelho pesa mais.** O que faltou é cobrado da receita do ano seguinte, no máximo 40% da receita garantida, com aviso antes e depois. Folha estourada por 4 anos e depois corrigida: volta ao azul em 2,5 anos em média (antes 2,3). Quem nunca corrige continua no vermelho.
- [x] **P7. Recarregar no meio da série continua de onde parou,** com mapas, placar e draft guardados. O mapa que estava em andamento recomeça do minuto zero, com o mesmo draft e o mesmo sorteio.
- [x] **P8. Botão Pausar/Continuar** na partida ao vivo, também na tecla P. Para relógio, eventos, animações e o prazo da chamada decisiva.

Observação de P6: um clube bem administrado quase nunca fecha no vermelho (0% dos anos em 30 carreiras em que o técnico não mexeu em nada).
