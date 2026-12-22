# BrasLOL

Simulador de carreira de League of Legends (modos jogador e treinador, Mundial, MSI, Copa do Mundo, Melhor do Ano). O jogo inteiro está em `index.html`.

## Como trabalhar comigo
- Eu não programo. Fale em português simples; termo técnico, só explicado em uma frase. As decisões técnicas são suas: diga em uma linha o que escolheu.
- Pedido grande: diga em uma ou duas frases o que vai fazer e siga até o fim. Pare para perguntar só se faltar uma regra que só eu sei, se algo puder apagar dados ou custar dinheiro.
- Testes: teste o que mudou, uma vez. Rode a bateria completa uma vez só, no fim. Não repita teste que já passou nem faça comparações de desempenho sem eu pedir.
- Visual: não entregue o básico. Capriche no acabamento e confira a tela pronta em uma captura.
- Ajuste pequeno (texto, cor, número): faça direto e confira você mesmo, sem subagente. Subagentes (designer, programador, game-dev, testador, notas) são para trabalho grande.
- GitHub: commit e push só depois que eu aprovar.
- Ao terminar: o que mudou, o que foi testado e o que ficou faltando, em poucas frases.

## Como o projeto funciona
- `index.html` passa de 3 MB: nunca leia inteiro. Procure a função, o id ou o texto e leia só o trecho.
- Antes de criar função, variável ou classe CSS, procure se o nome já existe.
- Partida ao vivo: motor clássico (funções `lv*`), explicado em `docs/CLASSICO_KITS_E_CALIBRACAO.md`. O motor realista foi removido; não traga de volta.
- Itens em `itens.js`; dados dos campeões em `data/`.
- O eSports CEO reaproveita dados daqui: avise se mudar o formato de times ou jogadores.

## Decisões fixas
- O prêmio se chama **"Melhor Jogador do Ano"** em todo lugar (não "Bola de Ouro"), com o ícone de troféu de LoL que eu forneci.
- Visual no estilo FIFA/FC, com layout próprio para o celular (jogo muito por ele) e para o PC.
- O jogo deve durar bastante (calendário dia a dia).

## Cuidados
- Mudou o motor da partida: rode o balanceamento em `ferramentas/` e compare com o último relatório em `docs/`.
- Preserve os saves: mudou o que é salvo, crie a conversão do antigo.
- Dado real de jogador, time ou título só com fonte.

## Testar
- `ferramentas/testes/LEIA-ME.txt` lista os testes. Rode só os ligados ao que mudou; `composicoes.js` e os de calibração demoram.
- Mudou tela: confira em 1440×900 e 390×844.

## Memória no Obsidian
Decisão, regra ou ideia que valha lembrar daqui a um mês: ao terminar a tarefa, chame o agente **notas** uma vez para registrar em `D:\Claude\Sélebru`, na pasta deste projeto em `Projetos/` (BrasLOL). Sem acesso à pasta, avise em uma linha e siga.
