/* Correcoes da revisao de dezembro: elenco ao trocar de clube, jogador real solto, splits, mercado, EWC no rebaixamento, atalhos de simulacao e textos. */
const { load, run } = require('./harness.js');
const F = process.argv[2] || require('path').join(__dirname, '..', '..', 'index.html');
let ok = true; const T = (c, m) => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + m); if (!c) ok = false; };
const B = (n, f) => { console.log('\n' + n); try { f(); } catch (e) { T(false, 'excecao: ' + e.message); } };
console.error = () => { };
const novo = () => {
  const c = load(F, null, { store: {} }), r = x => run(c, x);
  r("act('ttlNew','0');S.opt=S.opt||{};S.opt.draft=0;S.opt.live=0;globalThis.anda=function(f){CUPSIM=1;var n=0;while(!f()&&n++<900)step();CUPSIM=0};globalThis.ano=function(){var y=S.year;anda(function(){return S.year>y})}");
  r("globalThis.onde=function(n){var L=[];ALLT().forEach(function(t){t.pl.forEach(function(p){if(p.n===n)L.push(t.name+':titular')});(t.bn||[]).forEach(function(p){if(p.n===n)L.push(t.name+':banco')})});FA().forEach(function(p){if(p.n===n)L.push('livre')});if(S.mgr)(S.mgr.bench||[]).concat(S.mgr.acad||[]).forEach(function(p){if(p.n===n)L.push('tecnico')});return L}");
  return { r, app: () => c.__app.innerHTML };
};
const J = (g, x) => JSON.parse(g.r('JSON.stringify(' + x + ')'));

B('G7: elenco do clube quando o tecnico sai', () => {
  for (const [n, sai] of [['troca de clube', 'mgrStart(9)'], ['demitido', "mgrFire('teste')"], ['volta ao simulador', "act('modeSet','sim')"], ['assume um jogador', "pcAdopt(S.teams[20].pl[1].n)"], ['cria jogador', "pcCreate({name:'Novato',role:2,arch:'eq',nat:'BRA',team:9})"]]) {
    const g = novo(); g.r('ano();mgrStart(3)');
    const nm = J(g, "(function(){S.mgr.cheat=true;var c=S.teams[10].pl[2].n;mgrBuy(c);var e=S.mgr.bench[0];S.mgr.bench.push(Object.assign({},S.teams[3].pl[0],{n:'VelhoX',age:34,r:70}));pd('VelhoX');mgrLoan(S.mgr.acad[0].n);return S.mgr.bench.concat(S.mgr.acad).map(function(p){return p.n}).concat(S.mgr.loan.map(function(l){return l.n}))})()");
    const nome = g.r('T(3).name'); g.r(sai);
    const L = nm.map(x => J(g, `onde('${x.replace(/'/g, "\\'")}')`));
    T(nm.length >= 4 && L.every(x => x.length === 1), n + ': ' + nm.length + ' jogadores, cada um num lugar so' + (L.every(x => x.length === 1) ? '' : ' ' + JSON.stringify(L)));
    T(L[nm.indexOf('VelhoX')][0] === 'livre' && L[0][0].startsWith(nome + ':'), n + ': reservas ficam no clube, veterano fica livre');
    g.r('S.mgr=null;S.pc=null;anda(function(){return S.phase>=PHASES.length});step()');
    const e = nm[nm.length - 1]; const o = J(g, `onde('${e}')`); T(o.length === 1 && (o[0].startsWith(nome) || o[0] === 'livre'), n + ': emprestado volta ao clube na virada (' + o + ')');
  }
});
B('G7: reserva que sobra quando o seu jogador assina com um clube', () => {
  const g = novo(); g.r("ano();pcCreate({name:'Craque Y',role:2,arch:'eq',nat:'BRA',team:9})");
  const nm = J(g, "(function(){var nt=S.teams[12],f=pcFind();pcPlayOk=function(){return true};nt.bn=[0,1,3,4].map(function(i){return Object.assign({},nt.pl[i],{n:'Reserva'+i,r:60+i,age:22})});nt.bn.forEach(function(p){pd(p.n).role=p.role});S.pc.offers=[{tn:nt.name,k:'T',sal:1,yrs:2}];pcAccept(0);return [0,1,3,4].map(function(i){return 'Reserva'+i})})()");
  const L = nm.map(x => J(g, `onde('${x}')`)); T(g.r('pcFind().t.name===S.teams[12].name') && L.every(x => x.length === 1), 'quatro reservas, cada um num lugar so ' + JSON.stringify(L));
});
B('G8: jogador real solto continua jogando', () => {
  const g = novo(); g.r('ano()'); const n = g.r("(function(){var p=S.teams[7].pl[2];p.age=20;pcAdopt(p.n);return p.n})()");
  g.r("act('modeSet','sim')"); T(g.r(`!ALLT().some(t=>t.pl.some(p=>p.pc))`), 'marca de personagem retirada'); g.r('ano()');
  T(J(g, `onde('${n}')`).length === 1 && !g.r(`S.pdb['${n}'].ret`), n + ' nao se aposenta ao sair do modo');
  const h = novo(); h.r('ano()'); h.r("(function(){pcCreate({name:'Craque Z',role:2,arch:'eq',nat:'BRA',team:9})})();pcRetireNow(false);ano()");
  T(J(h, "onde('Craque Z')").length === 0, 'personagem que se aposenta de verdade sai do elenco');
});
B('M1 e M8: splits quando se muda de modo ou de clube', () => {
  const g = novo(); g.r('ano();mgrStart(3);step()');
  g.r("S.season.sp.ids=null;Object.keys(S.season.sp.rec).forEach(k=>S.season.sp.rec[k]={w:+k===3?99:0,l:0});var q=0;while(!S.season.sp.ask&&q++<60){step();if(S.season.sp&&S.season.sp.stage==='rr')S.season.sp.rec[3].w=99}");
  T(g.r('!!(S.season.sp&&S.season.sp.ask)'), '(preparo) escolha de adversario na tela');
  g.r("act('modeSet','sim');tab='season'"); const f = g.r('S.phase'); for (let i = 0; i < 12; i++) g.r("step()"); T(g.r('S.phase') > f, 'o split segue depois de sair do modo');
  T(!/escolha seu adversário/.test(g.app()), 'a tela nao pede mais a escolha');
  const h = novo(); h.r('ano();mgrStart(3);step();step();step()'); const lg = h.r('S.season.sp.lg'), alvo = h.r(`S.teams.findIndex(t=>t.lg!=='${lg}'&&t.lg!=='LPL')`); h.r(`mgrStart(${alvo})`);
  T(h.r('S.season.sp.lg') === h.r('mgrT().lg') && h.r('S.season.sp.rounds.some(r=>JSON.stringify(r).includes(String(S.mgr.tid)))') && h.r('S.season.sp.rec[S.mgr.tid]!=null'), 'tecnico que muda de liga passa a ter jogos na liga nova');
  h.r('anda(function(){return S.phase>0})'); T(h.r("S.season.res.s1.length") === 6 && h.r("new Set(S.season.res.s1.map(x=>x.lg)).size") === 6, 'e cada liga tem um campeao so');
});
B('M2: ninguem e negociado duas vezes na mesma janela', () => {
  let rep = 0, tot = 0;
  for (let s = 0; s < 6; s++) {
    const g = novo(); g.r('ano();S.tf=[]');
    const L = J(g, "(function(){var c=[];var u=S.tf.unshift;for(var d=0;d<11;d++){S.day=1+d;for(var k=0;k<4;k++){S.tf=[];aiMarketDay();faAIDay();S.tf.forEach(function(x){var m=/contrata (.+?)(?: \\(|,)/.exec(x.t);if(m)c.push(m[1])})}}return c})()");
    tot += L.length; rep += L.length - new Set(L).size;
  }
  T(tot > 40 && rep === 0, `${tot} contratacoes em 6 janelas, ${rep} repetidas`);
  const g = novo(); g.r("ano();mgrStart(3);S.mgr.cheat=true;mgrBuy(S.teams[10].pl[2].n);S.mgr.cheat=false;globalThis.v=S.mgr.bench[0].n;mgrSell(v,1,20);for(let d=0;d<200;d++)aiMarketDay()");
  T(g.r('S.teams[20].pl.some(p=>p.n===v)'), 'jogador que voce vendeu fica no comprador ate a janela fechar');
});
B('M4: venda de agente livre mostra o valor que paga', () => {
  const g = novo(); g.r("ano();mgrStart(3);S.mgr.cash=500;var p=FA().slice().sort((a,b)=>b.r-a.r)[0];globalThis.fa=p.n;mgrSign(fa,1.5);S.mgr.offers=[{n:fa,to:20,price:9}];mEnsure()");
  const mostra = g.r('S.mgr.offers[0].price'), antes = g.r('S.mgr.cash'); T(g.r("ngOff(0),JSON.stringify(NGO.msgs)").includes(g.r('fmtM(' + mostra + ')')) && mostra === 1.5, 'proposta aparece por ' + mostra);
  g.r("ngOffAct('up')"); T(g.r('S.mgr.offers[0].price') === 1.5 && /não pagamos mais/.test(g.r('JSON.stringify(NGO.msgs)')), 'pedir mais explica o teto');
  g.r("ngOffAct('acc')"); T(Math.abs(g.r('S.mgr.cash') - antes - mostra) < .05, 'e paga exatamente isso'); T(/1,5/.test(g.r('NGO.res||JSON.stringify(NGO)')), 'mensagem final com o mesmo valor');
});
B('M5: campeao da EWC rebaixado', () => {
  const g = novo(); g.r("ano();anda(function(){return PHASES[S.phase]&&PHASES[S.phase].k==='s3'});globalThis.E=S.season.ewc;globalThis.nm=T(E.champ).name;globalThis.lg=T(E.champ).lg");
  const antes = J(g, 'E.stages.flatMap(s=>s.ms.map(m=>[T(m.a).name,T(m.b).name,T(m.res.w).name]))');
  g.r("S.season.rank['s3'+lg]=S.teams.filter(t=>t.lg===lg&&t.id!==E.champ).map(t=>t.id).concat([E.champ]);S.season.rank['ds3'+lg]=S.d2.filter(t=>t.lg===lg).map(t=>t.id);var up=S.season.rank['ds3'+lg][0];S.season.pom={['s3'+lg]:{a:E.champ,b:up,res:{w:up,wa:1,wb:3}}};promoRel('s3')");
  T(g.r('T(E.champ).name===nm&&T(E.champ).d===2'), 'o titulo continua com o clube rebaixado');
  T(JSON.stringify(antes) === JSON.stringify(J(g, 'E.stages.flatMap(s=>s.ms.map(m=>[T(m.a).name,T(m.b).name,T(m.res.w).name]))')), 'todos os jogos da EWC mantem os clubes');
  g.r("anda(function(){return S.hist.length&&S.hist[S.hist.length-1].y===S.year})"); T(g.r('S.hist[S.hist.length-1].champs.ewc===nm') && g.r("ALLT().find(t=>t.name===nm).yh.slice(-1)[0].ewc") === 'C', 'historico do ano e ficha do clube guardam o titulo');
});
B('M6 e L3: fim de carreira e titulos do jogador', () => {
  const g = novo(); g.r("ano();pcAdopt(S.teams[7].pl[2].n);anda(function(){return S.phase>=PHASES.length});var a=achOf(S.pc.n);a.fs='C';a.ewc='C';a.msi='';a.wc='';a.lg=[];globalThis.n0=S.pc.n;step()");
  T(g.r('S.pc.hist[S.pc.hist.length-1].titles') === 2, 'First Stand e EWC contam como titulos'); g.r("pcRetireNow(false);tab='pc';render()"); T(/Carreira encerrada/.test(g.app()) && !/undefined/.test(g.app()), 'tela de fim de carreira sem "undefined"');
});
B('M7: abas durante a Copa como tecnico da selecao', () => {
  const g = novo(); g.r("mgrStart(3);S.nm={code:'KOR',titles:0,cups:[]};S.opt.draft=1;S.opt.live=1;CUPSIM=1;var z=0;while(PHASES[S.phase].k!=='cg1'&&z++<900)step();CUPSIM=0;S.day=evDay();tab='season';act('step')");
  T(g.r('S.mgr.tid') === 'KOR' && g.r('!!DV'), '(preparo) draft da Copa aberto'); g.r("['mgr','season','teams','events','set','menu','meta','bola','hof'].forEach(t=>act('tab',t))");
  T(!/Ocorreu um erro/.test(g.r('msg')) && g.r('!!DV') && g.r('S.mgr.tid') === 'KOR', 'nenhuma aba da erro nem fecha o draft'); g.r("act('tab','mgr')"); T(/Você está com a seleção/.test(g.app()), 'aba Clube explica');
});
B('M9 e N1: atalhos de simulacao', () => {
  const g = novo(); g.r("ano();mgrStart(3);S.mgr.goal=0;tab='season';render()"); const y = g.r('S.year'); g.r("act('all')");
  T(g.r('S.day') === 1 && /Confirmar: simular até a premiação do ano \(cerca de 11 meses\)/.test(g.app()), 'pede confirmacao e diz quantos meses'); g.r("act('allNo')"); T(!/Confirmar: simular/.test(g.app()), 'cancelar'); g.r("act('all');act('all')");
  T(g.r('S.hist.some(h=>h.y===' + y + ')') && g.r('S.year') === y && g.r('S.day') >= 332, 'um clique (confirmado) chega ao Melhor Jogador do Ano');
  const h = novo(); h.r("ano();mgrStart(3);cevL().forEach(e=>cevSkip(e.id));act('dayTo');act('step');act('spRR')"); const d = h.r('S.day'); T(d > 25 && h.r('S.season.sp.stage') === 'pl', 'resto da fase de grupos avanca a data (dia ' + d + ')');
  h.r("act('spAll')"); T(h.r('S.day') >= 60 && h.r('S.day') <= 72 && h.r('S.phase') > 0, 'resto do split avanca a data (dia ' + h.r('S.day') + ')');
});
B('N2, N8, N10, N7, L5: textos', () => {
  const g = novo(); const src = require('fs').readFileSync(F, 'utf8'); T(!/Série (encerrada: <b class="num">)?\$\{sA\}/.test(src), 'placar da serie sempre do seu lado'); T(!/Worlds\$\{[^}]*'is'/.test(src), 'sem "Worldsis"');
  T(g.r("mStageNm({fr:1})") !== g.r('PHASES[S.phase].l'), 'amistoso nao aparece como fase do Worlds'); 
  g.r("pcCreate({name:'A|b<i>\"',role:2,arch:'eq',nat:'BRA',team:9})"); T(g.r('S.pc.n') === 'Abi', 'nome sem sinais reservados: ' + g.r('S.pc.n'));
});
process.exit(ok ? 0 : 1);
