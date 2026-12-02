/* Novas mecânicas: IA que drafta contra a sua comp, familiaridade com o tipo de comp, dossiê do rival e chamadas do técnico no mapa ao vivo. */
const {load,run}=require('./harness.js');
const path=require('path'),F=path.join(__dirname,'..','..','index.html');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FALHA ')+m)};
const setup=`S.opt=S.opt||{};S.opt.draft=1;S.opt.live=1;var __M=null;mgrMatch=function(){return __M};S.mgr={tid:3,dr:null,bench:[],acad:[],cash:30,mor:60,rep:50,sat:60,fa:[],offers:[],log:[],focus:'eq'};mEnsure();`;
/* 1. IA contra a comp: vantagem média de estilo da IA sobre o seu time, com e sem a regra */
const edge=ctx=>{run(ctx,setup);return +run(ctx,`(function(){var s=0,N=60;for(var k=0;k<N;k++){__M={a:3,b:40,n:1,res:null};dvOpen();dvAll();var us=DV.us,op=us==='b'?'r':'b';s+=cmpEdge(cmpOf(DV.pk[op]),cmpOf(DV.pk[us]));DV=null}return s/N})()`)};
const on=edge(load(F)),off=edge(load(F,h=>h.replace('v+=.2*cmpEdge(','v+=0*cmpEdge(').replace('CTYT[oC.ty].includes(t)))v+=.25','CTYT[oC.ty].includes(t)))v+=0')));
ok(on>off,`IA ganha mais o duelo de estilos quando drafta contra a comp (${on.toFixed(3)} vs ${off.toFixed(3)} sem a regra)`);
const ctx=load(F);run(ctx,setup);
/* 2. familiaridade */
run(ctx,`S.mgr.fam={};for(var i=0;i<5;i++)famAdd(['Leona','Jarvan IV','Orianna','Kai\\'Sa','Gnar'])`);
const ty=run(ctx,`cmpOf(['Leona','Jarvan IV','Orianna','Kai\\'Sa','Gnar']).ty`);
ok(Math.abs(run(ctx,`famOf('${ty}')`)-.3)<1e-9,'familiaridade sobe 6 pontos por mapa com o mesmo tipo');
run(ctx,`famAdd(['Jayce','Nidalee','Xerath','Ezreal','Karma'])`);
ok(run(ctx,`famOf('${ty}')`)<.3,'familiaridade cai devagar quando o time troca de tipo');
const dd=JSON.parse(run(ctx,`(function(){var m={a:3,b:40,n:1,res:null};S.mgr.dr=['Gnar','Jarvan IV','Orianna','Kai\\'Sa','Leona'];var a=draftDelta(m,true).raw;S.mgr.fam={};var b=draftDelta(m,true).raw;return JSON.stringify([a,b])})()`));
ok(dd[0]>dd[1]&&dd[0]-dd[1]<=.0201,`familiaridade pesa no draft (até +2 pontos): ${(dd[0]*100).toFixed(2)}% vs ${(dd[1]*100).toFixed(2)}%`);
/* 3. dossiê */
const ds=run(ctx,`dossHTML(T(40))`);
ok(ds.includes('Ban sugerido')&&ds.includes('Dossiê'),'dossiê do rival com ameaças e ban sugerido');
ok(run(ctx,`S.mgr.kn={};!dossHTML(T(40)).includes('Estilo: <b>'+CTYN[teamCty(T(40))])&&(S.mgr.kn[40]=1,dossHTML(T(40)).includes('Estilo: <b>'+CTYN[teamCty(T(40))]))`),'estilo do rival só aparece com conhecimento de scrims');
/* 4. chamadas do técnico */
run(ctx,`__M={a:3,b:40,n:1,res:null};S.mgr.dr=null;dvOpen();dvAll();dvGo();lvOpen();lvTacApply('auto');for(var i=0;i<60&&LV.state!=='run';i++)lvTick(5);`);
ok(run(ctx,`LV.state==='run'&&lvCallHTML().includes('Chamadas do técnico')`),'barra de chamadas aparece no mapa ao vivo');
const ty2=run(ctx,`LV.cmp.me.ty`);const fit=run(ctx,`Object.keys(LVCALL).find(k=>LVCALL[k][2].includes(LV.cmp.me.ty))`);
run(ctx,`act('lvCall','${fit}')`);
ok(run(ctx,`LV.ncall===1&&LV.call.k==='${fit}'`),'chamada registrada');
run(ctx,`act('lvCall','sp')`);ok(run(ctx,`LV.ncall===1`),'não dá para fazer outra chamada enquanto uma está ativa');
ok(run(ctx,`lvCallFx('me',LVCALL['${fit}'][1][0])===1.04&&lvCallFx('op',LVCALL['${fit}'][1][0])===1`),`chamada que combina com a comp (${ty2}) dá +4% só para o seu time`);
run(ctx,`LV.sec=LV.call.until+1`);ok(run(ctx,`lvCallFx('me',LVCALL['${fit}'][1][0])===1`),'chamada expira');
run(ctx,`act('lvCall','${fit}');act('lvCall','x');LV.call.until=0;act('lvCall','${fit}');LV.call.until=0;act('lvCall','${fit}')`);ok(run(ctx,`LV.ncall===3`),'no máximo 3 chamadas por mapa');
console.log(`\n${pass} ok, ${fail} falha(s)`);process.exit(fail?1:0);
