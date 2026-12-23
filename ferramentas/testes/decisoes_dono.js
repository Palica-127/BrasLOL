/* Decisoes do dono de 23/12/2026: mapa de 28 min, dispensado fica livre, titulos so da primeira divisao, propostas por desempenho,
   potencias que duram e caem, ano no vermelho, serie retomada ao recarregar e pausa do ao vivo. */
const { load, run } = require('./harness.js');
const F = process.argv[2] || require('path').join(__dirname, '..', '..', 'index.html');
const K = 'lol-bola-de-ouro-v6';
let ok = true; const T = (c, m) => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + m); if (!c) ok = false; };
const B = (n, f) => { console.log('\n' + n); try { f(); } catch (e) { T(false, 'excecao: ' + e.stack.split('\n').slice(0, 3).join(' | ')); } };
const tab = (env, p) => { const c = load(F, p, env || { store: {} }); return { r: x => run(c, x), j: x => JSON.parse(run(c, 'JSON.stringify(' + x + ')')), app: () => c.__app.innerHTML }; };
const TEC = "act('ttlNew','0');act('menuGo','mgr');coF={name:'Teste',nat:'BRA',age:35,sty:'eq',ph:''};act('meCreate');mgrPick=3;act('mgrStart');S.opt=S.opt||{};S.opt.draft=0;S.opt.live=0;S.day=5;";
const ATE = "for(let i=0;i<60&&!mgrMatch();i++){S.day=evDay();step()};S.day=evDay();";/* vai ate a primeira partida do clube */

B('1: mapa ao vivo com 28 minutos em media', () => {
  const g = tab(); const m = g.j(`(function(){S.opt=S.opt||{};S.opt.draft=0;S.opt.live=1;S.opt.km=0;var M=null;mgrMatch=function(){return M};S.mgr={tid:3,dr:null,bench:[],acad:[]};var P=[[3,7],[3,11],[3,40],[0,50],[2,55],[5,6],[8,20],[12,30]],o=[];
   for(var i=0;i<120;i++){var p=P[i%8];S.mgr.tid=p[0];M={a:p[0],b:p[1],n:1,res:null,od:null,dd:0,qa:.5,d:0,pa:.5};lvOpen();lvTacApply('auto');var q=0;while(LV.state==='run'&&q++<3000)lvTick(5);o.push([LV.sec/60,LV.log[0].m/60])}return o})()`);
  const a = m.reduce((s, x) => s + x[0], 0) / m.length;
  T(a > 26 && a < 30, 'duracao media ' + a.toFixed(1) + ' min (120 mapas)');
  T(m.every(x => Math.abs(x[0] - x[1]) < .1), 'a narracao do fim do mapa usa o mesmo relogio');
});

B('2: dispensado fica livre no mercado', () => {
  const g = tab(); g.r(TEC);
  g.r("S.phase=0;S.season.sp=null;S.day=5;mEnsure();var X=S.mgr.bench[0];if(!X){X=FA()[0];S.mgr.cash=99;mgrSign(X.n,0)};var XN=X.n;X.age=24;X.r=66;X.pot=70;mgrRelease(XN)");
  T(g.r("FA().some(p=>p.n===XN&&p.dsp)&&S.pdb[XN].ret==null&&!S.mgr.bench.some(p=>p.n===XN)"), 'sai do elenco, fica livre e nao e aposentado');
  T(/livre no mercado/.test(g.r('msg')), 'a mensagem explica');
  T(g.r("mgrSign(XN,0);S.mgr.bench.some(p=>p.n===XN)"), 'o usuario pode contratar de novo');
  g.r("mgrRelease(XN)");
  T(g.r("(function(){var n=0;for(var i=0;i<200;i++){var t=S.teams.find(x=>x.id!==S.mgr.tid);var p=FA().find(q=>q.n===XN);if(p){n++}faAIDay()}return FA().some(q=>q.n===XN)||ALLT().some(t=>t.pl.concat(t.bn||[]).some(q=>q.n===XN))})()"), 'segue no jogo enquanto os clubes contratam');
  T(g.r(`(function(){var p=FA().find(q=>q.n===XN);if(!p){p=ALLT().flatMap(t=>t.bn||[]).find(q=>q.n!==(S.pc||{}).n);var t=ALLT().find(t=>(t.bn||[]).includes(p));t.bn.splice(t.bn.indexOf(p),1);faRelease(p,t);p.dsp=1;XN=p.n;p.age=24;p.r=66}
    for(var i=0;i<4;i++){S.year++;faYear();p.age=25;p.r=58}return FA().includes(p)&&S.pdb[XN].ret==null})()`), 'quatro anos sem clube e nota baixa: continua livre');
  T(g.r("(function(){var p=FA().find(q=>q.n===XN);p.age=34;faYear();return !FA().includes(p)&&S.pdb[XN].ret!=null})()"), 'aos 34 para pela idade, como qualquer jogador');
});

B('3: titulo da segunda divisao nao conta', () => {
  const g = tab(); g.r(TEC);
  g.r("var t=mgrT(),liga=ACH.find(a=>a[0]==='liga')[3],din=ACH.find(a=>a[0]==='dinastia')[3],lg=CONQ.find(c=>c[0]==='lg1');lg=lg.find(x=>typeof x==='function');t.yh=[];t.tt=[]");
  T(g.r("t.yh.push({y:S.year,d:2,s1:1,s2:1,s3:1},{y:S.year+1,d:2,s1:1,s2:1,s3:1});!liga(S.mgr,t)&&!din(S.mgr,t)&&!lg()"), 'seis titulos na segunda divisao: nenhuma conquista');
  T(g.r("t.yh.push({y:S.year+2,s1:1});t.tt.push({y:S.year+2,k:t.lg+' Split 1'});liga(S.mgr,t)&&lg()&&!din(S.mgr,t)"), 'um titulo da primeira divisao: Primeiro titulo e Campeao da liga');
  T(g.r("[3,4].forEach(i=>{t.yh.push({y:S.year+i,s1:1,s2:1});t.tt.push({y:S.year+i,k:t.lg+' Split 1'},{y:S.year+i,k:t.lg+' Split 2'})});din(S.mgr,t)"), 'cinco titulos: Dinastia');
  T(g.r("t.tt=[];S.mgr.ach=['liga'];try{mAch()}catch(e){};S.mgr.ach.includes('liga')"), 'conquista ja ganha nao e retirada');
});

B('4: propostas para o jogador criado', () => {
  const g = tab(); g.r("act('ttlNew','0');pcCreate({name:'Parado',role:2,arch:'eq',nat:'BRA',team:3});var f=pcFind(),pc=S.pc;f.p.r=80;");
  const n = rt => g.r(`(function(){pc.hist=[{y:S.year-1,rating:${rt},titles:0,top:0}];var s=0;for(var i=0;i<60;i++)s+=pcBids(f,pcForm()).length;return s/60})()`);
  const ruim = n(5), boa = n(8.5); T(boa > ruim + 1, 'nota 8,5 traz mais propostas que nota 5 (' + boa.toFixed(1) + ' x ' + ruim.toFixed(1) + ')');
  g.r("pc.hist=[{y:S.year-1,rating:8.5,titles:1,top:0}];pc.offers=pcBids(f,pcForm());var clube=pcFind().t.name");
  T(/Propostas/.test(g.r("pcSummary()")) && /gostou do seu título/.test(g.r("pcSummary()")), 'a proposta aparece na tela de jogar, com o motivo');
  T(g.r("var q=pc.offers.length;pcDecline(0);pc.offers.length===q-1&&pcFind().t.name===clube"), 'recusar mantem no clube');
  T(g.r("(function(){var b=pcFind().t,r=pc.n,me=pcFind();if(me.bn){var o=b.pl[2];b.bn.splice(b.bn.indexOf(me.p),1);b.pl[2]=me.p;b.bn.push(o)}me.p.r=60;for(var i=0;i<300;i++){S.need={};S.need[b.id]={role:2,target:90,star:'x',depth:0,y:S.year};aiMarketDay()}return pcFind().t===b})()"), 'mercado automatico nunca troca o seu jogador sem voce saber');
  T(g.r("(function(){var o=pcBids(pcFind(),3).concat({tn:S.teams[9].name,k:'T',sal:1,yrs:2});pc.offers=[o[o.length-1]];S.phase=0;S.day=5;S.season.sp=null;pcAccept(0);return pcFind().t.name===S.teams[9].name})()"), 'aceitar muda de clube');
});

B('5: potencias duram, mas caem', () => {
  const g = tab(); g.r("act('ttlNew','0')");
  T(g.r("(function(){var a=S.teams[0],b=S.teams[1];a.lg=b.lg;a.tt=[1,2,3].map(i=>({y:S.year-i,k:'Mundial'}));b.tt=[];b.yh=[];a.yh=[];return forcaOf(a)>forcaOf(b)+.2})()"), 'quem venceu tem mais forca no mercado');
  T(g.r("(function(){var a=S.teams[0],v=forcaOf(a);a.fz={k:'ref',ate:S.year+3};var w=forcaOf(a);S.year+=4;var x=forcaOf(a);S.year-=4;delete a.fz;return w<v-.2&&x<v})()"), 'reformulacao derruba a forca, e titulo antigo pesa menos');
  T(g.r("(function(){S.mgr={tid:0};var n=0;for(var i=0;i<300;i++){S.teams.forEach(t=>{delete t.fz;t.topo=9});forcaYear([]);if(S.teams[0].fz)n++}S.mgr=null;return n===0})()"), 'nunca mexe no clube do usuario');
  T(g.r("S.teams.every(t=>{delete t.fz;delete t.topo;var f=forcaOf(t);return f>=0&&f<=1})"), 'save antigo, sem os campos novos, funciona');
});

B('6: ano no vermelho', () => {
  const g = tab(); g.r(TEC); g.r("mEnsure();var m=S.mgr,t=mgrT(),fim=()=>{t.yh=t.yh.filter(y=>y.y!==S.year);t.yh.push({y:S.year,s1:6,s2:6,s3:6,wc:'-',msi:'-',fs:'-',ewc:'-'});m.sat=90;S.phase=PHASES.length;mgrSeasonEnd()};S.phase=0;m.cash=-200");
  T(/Risco de fechar o ano no vermelho/.test(g.r("finHTML(t,m)")) && /Risco de fechar/.test(g.r("dbCashHTML(t,m)")), 'aviso antes, em Financas e no painel');
  g.r("fim()"); const a = g.j("{cash:m.cash,cut:m.cut,h:m.hist[m.hist.length-1],note:m.log.join(' ')}");
  T(a.cash === 0 && a.cut && a.cut.v > 0, 'caixa volta a zero e a receita seguinte e cortada: ' + (a.cut && a.cut.v) + ' mi');
  T(a.cut.v <= (a.h.gate + a.h.spons) * .4 + .11, 'corte de no maximo 40% da receita garantida');
  T(/Ano no vermelho: faltaram/.test(a.note), 'aviso depois, no registro');
  g.r("S.year=m.cut.y;S.phase=0"); T(/Corte de/.test(g.r("finWarnHTML(t,m)")) && /Corte pelo ano no vermelho/.test(g.r("finHTML(t,m)")), 'no ano seguinte o corte aparece');
  T(g.r("(function(){var c=20,n=0;while(c>0&&n++<30)c=redCut(c,c,30);return n<10&&redCut(500,0,30)<=12})()"), 'clube equilibrado zera a cobranca em poucos anos (sem espiral)');
  T(g.r("(function(){m.cash=200;fim();return m.cut==null})()"), 'ano no azul encerra o corte');
});

/* no Node o mapa roda inteiro de uma vez: depois do primeiro mapa a serie para em 'between' */
const abre = (env) => { const g = tab(env); g.r("act('ttlCont')"); return g; };
const mapa = "if(LV.state==='ckpt')act('lvTac',LV.pc?'sf':'auto');";
B('7: recarregar no meio da serie (tecnico)', () => {
  const env = { store: {} }, a = tab(env); a.r(TEC + ATE + "S.opt.live=1;save();act('step')");
  T(a.r('!!LV'), 'a serie abriu'); a.r("LV.m.n=5");
  a.r("while(LV.state==='run'||LV.state==='ckpt')act('lvTac','auto')"); a.r("if(sdNeed(LV.m,LV.gi,LV.ia))act('lvSide','b')");
  const p = a.j("[LV.me,LV.op,LV.gi,LV.res,LV.state,LV.m.lo]"); T(p[4] === 'between' && p[2] === 1, 'mapa 1 jogado: ' + p[0] + '-' + p[1]);
  const b = abre(env); const q = b.j("LV&&[LV.me,LV.op,LV.gi,LV.res,LV.state,LV.m.lo]");
  T(JSON.stringify(p) === JSON.stringify(q), 'ao recarregar volta com o mesmo placar: ' + JSON.stringify(q));
  T(/Série retomada no mapa 2/.test(b.r('msg')), 'e avisa que continuou');
  b.r("act('lvAll')"); const w = b.j("[LV.me,LV.op,LV.state]"); T(w[2] === 'done' && Math.max(w[0], w[1]) === 3, 'a serie termina: ' + w[0] + '-' + w[1]);
  const c = abre(env); T(JSON.stringify(c.j("LV&&[LV.me,LV.op,LV.state]")) === JSON.stringify(w), 'recarregar no fim mantem o resultado');
  c.r("var M=LV.m,mia=LV.ia;act('lvDone')"); const res = c.j('M.res'); T(!c.r('LV') && Math.max(res.wa, res.wb) === 3 && c.r("(mia?M.res.wa:M.res.wb)") === w[0] && !c.r('!!M.sv'), 'Continuar grava esse placar na tabela');
  const d = abre(env); T(!d.r('LV'), 'depois disso nada reabre');
});
B('7b: mapa em andamento recomeca com o mesmo draft e a mesma semente', () => {
  const env = { store: {} }, a = tab(env); a.r(TEC + ATE + "S.opt.live=1;S.opt.draft=1;save();act('step');dvAll();act('dvGo')");
  const p = a.j("[LV.state,LV.m.lsd[0],S.mgr.dr,LV.m.od]"), b = abre(env), q = b.j("LV&&[LV.state,LV.m.lsd[0],S.mgr.dr,LV.m.od]");
  T(JSON.stringify(p) === JSON.stringify(q) && !b.r('DV'), 'mesmo draft, sem escolher de novo');
  const x = (a.r("lvTac('auto')"), a.j("[LV.res,LV.st.me.k,LV.sec]")), y = (b.r("lvTac('auto')"), b.j("[LV.res,LV.st.me.k,LV.sec]"));
  T(JSON.stringify(x) === JSON.stringify(y), 'jogando igual, o mapa da o mesmo resultado: ' + JSON.stringify(y));
  a.r("play(LV.m)"); T(a.r("(LV.ia?LV.m.res.wa:LV.m.res.wb)>=LV.me&&(LV.ia?LV.m.res.wb:LV.m.res.wa)>=LV.op"), 'resolver direto parte do placar ja feito');
});
B('7c: jogador, amistoso (scrim) e Copa', () => {
  let env = { store: {} }, a = tab(env);
  a.r("act('ttlNew','0');pcCreate({name:'Parado',role:2,arch:'eq',nat:'BRA',team:3});S.opt=S.opt||{};S.opt.draft=0;S.opt.live=1;S.day=5;(function(){var f=pcFind(),t=f.t;if(f.bn){var o=t.pl[2];t.bn.splice(t.bn.indexOf(f.p),1);t.pl[2]=f.p;t.bn.push(o)}})();for(let i=0;i<60&&!pcMatch();i++){S.day=evDay();step()};S.day=evDay();save();act('step')");
  T(a.r('!!LV&&LV.pc'), 'jogador: serie aberta'); a.r("LV.m.n=3;var gd=0;while(LV.gi<1&&gd++<20){if(LV.state==='pick')act('lvPick',pcAuto());else act('lvTac','sf')}");
  let p = a.j("[LV.me,LV.op,LV.gr,LV.used]"), b = abre(env); T(JSON.stringify(p) === JSON.stringify(b.j("LV&&[LV.me,LV.op,LV.gr,LV.used]")), 'placar, notas e campeoes usados mantidos');
  b.r("act('lvAll');act('lvDone')"); T(!b.r('LV'), 'e a serie fecha');
  env = { store: {} }; a = tab(env); a.r(TEC + "S.opt.live=1;S.day=dayNow();sqS().ok={o:S.teams.find(t=>t.id!==3).id};sqStart();while(LV.gi<1)act('lvTac','auto');save()");
  p = a.j("[LV.me,LV.op,S.season.fm.k]"); b = abre(env); T(JSON.stringify(p) === JSON.stringify(b.j("LV&&[LV.me,LV.op,S.season.fm.k]")), 'scrim retomada: ' + JSON.stringify(p));
  b.r("act('lvAll');act('lvDone')"); T(b.r("!LV&&!S.season.fm&&!S.season.fmR&&sqS().h.length===1"), 'scrim registrada uma vez so');
  env = { store: {} }; a = tab(env); a.r(TEC + "var CL=S.mgr.tid;S.opt.live=1;S.year=2026;S.phase=PHASES.findIndex(p=>p.k==='cg1');startCup();S.nm={code:S.season.cup.teams[0].id,titles:0,cups:[]};S.day=evDay();step();while(LV.gi<1)act('lvTac','auto');save()");
  p = a.j("[LV.me,LV.op,S.mgr.tid]"); b = abre(env); T(JSON.stringify(p) === JSON.stringify(b.j("LV&&[LV.me,LV.op,S.mgr.tid]")), 'Copa retomada: ' + JSON.stringify(p));
  b.r("act('lvAll');act('lvDone')"); T(b.r("!LV&&S.mgr&&S.mgr.tid===3&&S.season.cup.gi===1"), 'a rodada da Copa avanca e o clube volta');
});

B('8: pausa', () => {
  const g = tab(null, null); g.r(TEC + ATE + "S.opt.live=1;act('step');LV.state='run';if(!LV.pp)lvInit()");
  g.r("lvPause()"); const s = g.r('LV.sec'); T(g.r('LV.paused===true'), 'pausa'); g.r('lvLoop()');
  T(g.r('LV.sec') === s, 'o relogio nao anda pausado'); T(/Partida pausada/.test(g.r('vLive()')) && /Continuar \(P\)/.test(g.r('vLive()')), 'a tela mostra Pausado e o botao Continuar');
  g.r("LV.km={k:Object.keys(LVKM)[0],rt:Date.now()-1000,rec:lvKmRec(Object.keys(LVKM)[0])};LV.pAt=Date.now()-5000;var r0=LV.km.rt;var _l=lvLoop;lvLoop=function(){};lvPause();lvLoop=_l");
  T(g.r('!LV.paused&&LV.km.rt-r0>=5000'), 'a chamada decisiva nao perde tempo na pausa');
  g.r("lvLoop=function(){};lvPause();lvLoop=_l;act('lvSkip')"); T(g.r('!LV.paused&&LV.sec>0'), 'pular fase volta a andar');
});
console.log(ok ? '\nTODOS PASSARAM' : '\nHOUVE FALHAS'); process.exit(ok ? 0 : 1);
