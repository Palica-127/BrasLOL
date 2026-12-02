/* Scouting automático: o técnico aprende sozinho com cada confronto (oficial, torneio, scrim), por níveis, e o conhecimento fica salvo nele. */
const {load,run}=require('./harness.js');
const path=require('path');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FALHA ')+m)};
const ctx=load(path.join(__dirname,'..','..','index.html'));
run(ctx,`S.opt=S.opt||{};S.opt.draft=1;S.opt.live=1;var __M=null;mgrMatch=function(){return __M};S.mgr={tid:3,dr:null,bench:[],acad:[],cash:30,mor:60,rep:50,sat:60,fa:[],offers:[],log:[],focus:'eq'};mEnsure();
S.co=S.co||{};var __k=Object.keys(S.co)[0];S.co.tst=JSON.parse(JSON.stringify(S.co[__k]));S.co.tst.u=1;S.co.tst.n='Tester';S.me='tst';`);
ok(run(ctx,`scLvl(scRec(T(40)))===0&&scInfo(T(40)).name==='Desconhecido'`),'sem confrontos: rival desconhecido');
/* série oficial simulada (sem mapa ao vivo) */
run(ctx,`S.opt.live=0;__M={a:3,b:40,n:3,res:null};dvOpen();dvAll();dvGo();play(__M);`);
const g1=+run(ctx,`scRec(T(40)).g`);
ok(g1>=2&&g1<=3,`série MD3 registra cada mapa sozinha (${g1} mapas)`);
ok(run(ctx,`scRec(T(40)).s.of===scRec(T(40)).g`),'mapas contam como partidas oficiais');
ok(run(ctx,`Object.keys(scRec(T(40)).bn).length===5&&Object.keys(scRec(T(40)).fp).length===1`),'bans do rival contra você e first pick registrados');
ok(run(ctx,`(scRec(T(40)).se[0]+scRec(T(40)).se[1])===1`),'série contada no retrospecto');
ok(run(ctx,`scLvl(scRec(T(40)))===(scRec(T(40)).g>=3?2:1)`),'nível sobe com os mapas (3 mapas = Conhecido)');
/* mapa ao vivo */
run(ctx,`S.opt.live=1;__M={a:3,b:40,n:1,res:null};dvOpen();dvAll();dvGo();lvOpen();var __gg=0;while(LV&&LV.state!=='done'&&__gg++<5000){if(LV.state==='ckpt')lvTacApply('auto');else lvTick(5)}var __g=scRec(T(40)).g;lvDone();`);
ok(+run(ctx,'__g')===g1+1,'mapa ao vivo registrado no fim do mapa');
ok(+run(ctx,'scRec(T(40)).g')===g1+1,'série ao vivo não registra o mapa duas vezes');
/* scrims simuladas ensinam com peso menor */
run(ctx,`for(var i=0;i<6;i++){S.day=(S.day||0)+1;scScrimSim(mgrT(),T(40),i%2===0)}`);
ok(run(ctx,`scRec(T(40)).s.sc===6&&Math.abs(scExp(scRec(T(40)))-(scRec(T(40)).s.of+3.6))<1e-9`),'scrims contam com peso 0,6');
/* até a leitura completa */
run(ctx,`S.opt.live=0;for(var k=0;k<6;k++){__M={a:3,b:40,n:3,res:null};dvOpen();dvAll();dvGo();play(__M)}`);
const info=JSON.parse(run(ctx,`JSON.stringify((function(){var o=scInfo(T(40));return{lv:o.lv,style:o.style,bans:(o.bans||[]).length,best:!!o.best,counter:o.counter,ban:o.ban}})())`));
ok(info.lv===4,'muitos confrontos: leitura completa (nível 4)');
ok(info.style&&info.bans>0&&info.best&&info.counter&&info.ban,'nível 4 revela estilo, bans, campeões perigosos, leitura e ban sugerido');
ok(run(ctx,`(function(){var i=CTY.indexOf(scInfo(T(40)).style),c=CTY.indexOf(scInfo(T(40)).counter);var d=(i-c+5)%5;return d===1||d===2})()`),'leitura do técnico recomenda um estilo que vence o deles');
const h=run(ctx,`(DV=null,__M={a:3,b:40,n:1,res:null},dvOpen(),DV.ct='n',vDraft())`);
ok(h.includes('Leitura completa')&&h.includes('Costumam banir contra você'),'aba Scouting do draft mostra o caderno');
ok(run(ctx,`dossHTML(T(40)).includes('Leitura do técnico')`),'dossiê da próxima partida usa o caderno');
/* bônus de preparação */
ok(run(ctx,`(function(){S.mgr.kn={};S.mgr.rx={};var m={a:3,b:40,n:1};return Math.abs(prepDelta(m)-.009*2.4)<1e-9})()`),'conhecimento máximo dá o bônus de preparação (até +2,2 pontos)');
/* fica no técnico e no save; perde peso na virada do ano */
run(ctx,`save()`);ok(run(ctx,`!!JSON.parse(localStorage.getItem(KEY)).co.tst.sc['40']`),'conhecimento salvo no técnico');
const before=+run(ctx,`Object.values(scRec(T(40)).ch).reduce((a,v)=>a+v[0],0)`);
run(ctx,`scDecay()`);const after=+run(ctx,`Object.values(scRec(T(40)).ch).reduce((a,v)=>a+v[0],0)`);
ok(after<before*.6&&run(ctx,`scRec(T(40)).g>0`),'virada do ano: padrões perdem peso, experiência fica');
/* modo jogador também aprende (no próprio jogador) */
ok(run(ctx,`(function(){var sv=S.mgr;S.mgr=null;S.pc=S.pc||{};var st=scStore();S.mgr=sv;return st===S.pc.sc})()`),'modo jogador: caderno no próprio jogador');
console.log(`\n${pass} ok, ${fail} falha(s)`);process.exit(fail?1:0);
