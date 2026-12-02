/* Correções da revisão do agente game-dev: histórias seguem no 2º ano, coletiva só em clássico de verdade, moral sem ganho grátis, caderno de scouting no acesso/rebaixamento e ao criar a ficha, chamadas ao vivo com efeito real, efeitos visíveis sem mouse, números no BAL. */
const {load,run}=require('./harness.js');
const path=require('path');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FALHA ')+m)};
const ctx=load(path.join(__dirname,'..','..','index.html'));
run(ctx,`S.opt=S.opt||{};S.opt.draft=1;S.opt.live=1;mgrStart(3);S.mgr.mor=60;`);
ok(run(ctx,`typeof BAL==='object'&&BAL.call.n===3&&FAMW===BAL.fam.w&&LVKMT===BAL.km.fim`),'números de balanceamento reunidos no BAL');
/* histórias no ano seguinte */
ok(run(ctx,`(function(){var c=0;S.mgr.stD=330;S.mgr.stY=S.year-1;for(var d=1;d<=120;d++){S.day=d;S.mgr.ev=null;mgrDay();if(S.mgr.ev&&STEV[S.mgr.ev.id])c++}return c>=6})()`),'histórias continuam depois da virada do ano');
ok(run(ctx,`(function(){var c=0;S.mgr.stD=null;for(var d=1;d<=140;d++){S.day=d;var had=!!S.mgr.ev;mgrDay();if(!had&&S.mgr.ev&&STEV[S.mgr.ev.id]){c++;}S.mgr.ev=null}return c<=16})()`),'no máximo uma história a cada 7-14 dias');
/* coletiva */
run(ctx,`var __t=mgrT(),__o=S.teams.find(x=>x.id!==__t.id&&!isRival(__t,x)&&Math.abs(baseOvr(x)-baseOvr(__t))<2);`);
ok(run(ctx,`!__o||(function(){var sc=scStore();sc[String(__o.id)]={nm:__o.name,g:12,w:6,s:{of:12,tr:0,sc:0},ty:{},my:{},ch:{},bn:{},fp:{},cv:[0,0,0],n:0};return pmBig({n:3},__t,__o,true,{k:'V',n:1})===''})()`),'muitos mapas contra o mesmo time não viram clássico sozinhos');
/* moral */
ok(run(ctx,`PMQ.w.every(o=>Object.values(o[2]).some(v=>v<0)||Object.values(o[2]).reduce((a,b)=>a+b,0)<=2)&&Object.values(STEV).every(e=>e.o.every(o=>Object.entries(o[2]).filter(([k])=>k!=="fat").reduce((a,[k,b])=>a+Math.max(0,b),0)<=5))`),'respostas sem ganho grande de graça');
ok(run(ctx,`(function(){S.mgr.mor=100;for(var d=0;d<30;d++)mgrDay();return S.mgr.mor<85})()`),'moral volta aos poucos para 60');
ok(run(ctx,`(function(){S.mgr.mor=undefined;S.mgr.ev={id:'st_pw',p:'X'};act('mgrEv','a');return !isNaN(S.mgr.mor)})()`),'moral nunca vira NaN');
ok(run(ctx,`(function(){S.mgr.sy=.44;bApply({sy:4},S.mgr);return S.mgr.sy<=BAL.sy.max})()`),'entrosamento respeita o teto');
/* efeitos visíveis */
run(ctx,`S.mgr.ev={id:'st_slump',p:'Faker',n:3};`);ok(run(ctx,`/<small>moral \\+3/.test(evHTML(S.mgr))`),'efeito escrito embaixo da opção da história');
/* chamadas ao vivo mexem na chance */
run(ctx,`var __M={a:mgrT().id,b:S.teams.find(x=>x.lg===mgrT().lg&&x.id!==mgrT().id).id,n:1,res:null};mgrMatch=function(){return __M};dvOpen();dvAll();dvGo();lvOpen();lvTacApply('auto');var __a0=LV.adj;var __ty=LV.cmp&&LV.cmp.me&&LV.cmp.me.ty;var __k=Object.keys(LVCALL).find(k=>LVCALL[k][2].includes(__ty))||'fo';act('lvCall',__k);`);
ok(run(ctx,`LV.state!=='run'||Math.abs(LV.adj-__a0)>=.007`),'chamada do técnico muda a chance do mapa');
run(ctx,`lvDone()`);
/* caderno: ficha criada depois */
run(ctx,`var __c=meCo();`);
ok(run(ctx,`(function(){var co=meCo();if(!co)return true;S.mgr.sc={'7':{nm:'X',g:3}};co.sc=co.sc||{};scStore();return !S.mgr.sc&&co.sc['7']&&co.sc['7'].g===3})()`),'caderno sem ficha passa para a ficha do técnico');
/* caderno no acesso */
const pr=run(ctx,`(function(){
  var t1=S.teams.find(function(t){return t.lg==='LCK'&&t.id!==mgrT().id}),t2=(S.d2||[]).find(function(t){return t&&t.lg==='LCK'});
  if(!t1||!t2)return 'skip';var sc=scStore();sc[String(t1.id)]={nm:t1.name,g:9,w:5,s:{of:9,tr:0,sc:0},ty:{},my:{},ch:{},bn:{},fp:{},cv:[0,0,0],n:0};delete sc[String(t2.id)];
  var r1=S.teams.filter(function(t){return t.lg==='LCK'}).map(function(t){return t.id});r1.splice(r1.indexOf(t1.id),1);r1.push(t1.id);
  S.season.rank['s1LCK']=r1;S.season.rank['ds1LCK']=[t2.id];S.season.pom=S.season.pom||{};S.season.pom['s1LCK']={res:{w:t2.id,wa:3,wb:1}};
  promoRel('s1');var a=scRec(t1),b=scRec(t2);return JSON.stringify({down:a&&a.g,up:b?b.g:0})})()`);
ok(pr==='skip'||(JSON.parse(pr).down===9&&!JSON.parse(pr).up),'caderno segue o clube no acesso/rebaixamento '+pr);
/* achados do testador */
run(ctx,`__M={a:mgrT().id,b:S.teams.find(x=>x.lg===mgrT().lg&&x.id!==mgrT().id).id,n:1,res:null};dvOpen();var __g=0;while(DV.i<SEQ.length&&SEQ[DV.i][1]!==DV.us&&__g++<30){dvAI();dvAdv()}`);
ok(run(ctx,`(function(){if(DV.i>=SEQ.length||SEQ[DV.i][0]==='ban')return true;var s=dvSug(false);return s.length&&s.every((x,i)=>i===0||s[i-1].e>=x.e)})()`),'sugestões ordenadas pelo efeito estimado do painel');
ok(run(ctx,`!cmpNeeds(cmpOf([]),dmgMix([])).find(x=>x[0]==='Dano misto')[1]`),'dano misto não aparece como ok com a comp vazia');
run(ctx,`DV=null;S.mgr=null;pcAdopt('Faker');S.pc.stD=null;S.pc.evx=null;`);
ok(run(ctx,`(function(){var c=0;for(var d=1;d<=120;d++){S.day=d;pcTick();if(S.pc.evx){c++;S.pc.evx=null}}return c>=5})()`),'modo Jogador: histórias aparecem com frequência (contador de dias)');
console.log(`\n${pass} ok, ${fail} falha(s)`);process.exit(fail?1:0);
