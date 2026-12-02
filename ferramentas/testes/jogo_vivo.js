/* Jogo mais vivo: card de pós-jogo com coletiva, histórias da semana com nomes do elenco, título de split comemorado e momentos decisivos no mapa ao vivo. */
const {load,run}=require('./harness.js');
const path=require('path');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FALHA ')+m)};
const ctx=load(path.join(__dirname,'..','..','index.html'));
run(ctx,`S.opt=S.opt||{};S.opt.draft=1;S.opt.live=0;var __M=null;mgrMatch=function(){return __M};S.mgr={tid:3,dr:null,bench:[],acad:[],cash:30,mor:60,rep:50,sat:60,fa:[],offers:[],log:[],focus:'eq'};mEnsure();`);
/* pós-jogo */
run(ctx,`mgrT().fm='';__M={a:3,b:40,n:3,res:null};dvOpen();dvAll();dvGo();play(__M);`);
ok(run(ctx,`(S.mgr.pm.big===''&&!pmHTML(S.mgr).includes('Coletiva'))||S.mgr.pm.big!==''`),'jogo comum: card sem coletiva (a não ser clássico/zebra)');
run(ctx,`__M={a:3,b:40,n:5,res:null};dvOpen();dvAll();dvGo();play(__M);`);
ok(run(ctx,`S.mgr.pm.big==='Mata-mata'`),'MD5 conta como jogo importante');
ok(run(ctx,`!!S.mgr.pm&&S.mgr.pm.op===40&&/^[0-3]–[0-3]$/.test(S.mgr.pm.sc)`),'série oficial gera o card de pós-jogo');
ok(run(ctx,`pmHTML(S.mgr).includes('Coletiva de imprensa')&&pmHTML(S.mgr).includes(S.mgr.pm.mvp)`),'card mostra destaque e pergunta da coletiva');
const m0=+run(ctx,'S.mgr.mor'),s0=+run(ctx,'S.mgr.sat');run(ctx,`act('pmAns','0')`);
ok(run(ctx,'S.mgr.pm.a===0')&&(+run(ctx,'S.mgr.mor')!==m0||+run(ctx,'S.mgr.sat')!==s0),'resposta da coletiva mexe em moral/confiança');
run(ctx,`act('pmAns','1')`);ok(run(ctx,'S.mgr.pm.a===0'),'só uma resposta por coletiva');
run(ctx,`__M={a:3,b:40,n:1,res:null,fr:1};dvOpen();dvAll();dvGo();var __pm=S.mgr.pm;frResolve(__M)`);ok(run(ctx,'S.mgr.pm===__pm'),'amistoso/scrim não gera coletiva');
ok(run(ctx,`fmRun('VDVVV').n===3&&fmRun('VDVVV').k==='V'&&fmRun('').n===0`),'sequência de resultados');
/* histórias */
run(ctx,`mgrT().fm='DDD';S.mgr.ev=null;S.mgr.stD=null;var __e=stPick(S.mgr,mgrT())`);
ok(run(ctx,`!!__e&&!!STEV[__e.id]`),'história da semana sorteada');
ok(run(ctx,`(function(){var c=0;for(var d=0;d<40;d++){S.day=d;var e=stPick(S.mgr,mgrT());if(e&&e.id==='st_slump')c++}return c>=10})()`),'derrotas seguidas puxam a história da conversa');
run(ctx,`S.mgr.ev={id:'st_slump',p:'Faker',n:3};`);ok(run(ctx,`evHTML(S.mgr).includes('Faker')&&evHTML(S.mgr).includes('3 derrotas')&&evHTML(S.mgr).includes('História da semana')`),'texto com nome do jogador e contexto');
const mm=+run(ctx,'S.mgr.mor');run(ctx,`act('mgrEv','a')`);ok(+run(ctx,'S.mgr.mor')===Math.min(100,mm+3)&&run(ctx,'S.mgr.ev===null'),'escolha da história tem efeito');
ok(run(ctx,`(function(){S.mgr.ev=null;S.mgr.stD=-99;S.day=50;mgrDay();return !!S.mgr.ev&&S.mgr.stD===50})()`),'uma história garantida a cada 14 dias');
/* título de split */
run(ctx,`cele=null;var __ph=S.phase;S.phase=0;S.mgr.sg=null;sgInit();S.phase=__ph;var __k=Object.keys(S.mgr.sg)[0];mgrT().cs=mgrT().cs||{};mgrT().cs[__k]=1;sgEnd(__k)`);
ok(run(ctx,`!!cele&&/Campeão do/.test(cele.k)`),'título de split comemorado');
/* momentos decisivos */
run(ctx,`S.opt.live=1;__M={a:3,b:40,n:1,res:null};dvOpen();dvAll();dvGo();lvOpen();lvTacApply('auto');for(var i=0;i<100&&LV.state!=='run';i++)lvTick(5);LV.watch=true;var __gg=0;while(LV.state==='run'&&LV.sec<LVCFG.baron+2&&__gg++<5000)lvTick(1);`);
ok(run(ctx,`LV.state!=='run'||(!!LV.km&&LV.km.k==='b')`),'Barão nasce: momento decisivo abre (assistindo)');
ok(run(ctx,`!LV.km||lvKmHTML().includes('Analista sugere')`),'card com a sugestão do analista');
run(ctx,`if(LV.km)lvKmPick(LV.km.rec)`);ok(run(ctx,`LV.state!=='run'||(!!LV.kmc&&lvKmFx('me',Object.keys(LV.kmc.fx).find(k=>LV.kmc.fx[k]>1))>1.02&&lvKmFx('op','obj')===1)`),'chamada certa vale mais, só para o seu time');
run(ctx,`lvDone();__M={a:3,b:40,n:1,res:null};dvOpen();dvAll();dvGo();lvOpen();lvTacApply('auto');var __g2=0;while(LV.state!=='done'&&__g2++<9000){if(LV.state==='ckpt')lvTacApply('auto');else lvTick(5)}`);
ok(run(ctx,`!LV.km`),'sem assistir (simulação), o mapa não pausa');
console.log(`\n${pass} ok, ${fail} falha(s)`);process.exit(fail?1:0);
