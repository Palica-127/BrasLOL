/* Bugs da super revisão: série recomeça limpa depois de recarregar, técnicos seguem o clube no acesso/rebaixamento, erro inesperado limpa telas abertas, cor do clube e forma recente. */
const {load,run}=require('./harness.js');
const path=require('path');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FALHA ')+m)};
const ctx=load(path.join(__dirname,'..','..','index.html'));
run(ctx,`S.opt=S.opt||{};S.opt.draft=1;S.opt.live=1;mgrStart(3);`);
/* série interrompida: campos parciais somem, série terminada fica intacta */
run(ctx,`var __a={a:1,b:2,n:5,res:null,lo:['a'],sd:[0,1],fl:{a:['Ahri'],b:['Zed'],g:[{a:['Ahri'],b:['Zed']}]},dd:1,od:['x'],bans:{b:[],r:[]}};var __b={a:1,b:2,n:3,res:{wa:2,wb:0,w:1},lo:['a','a']};S.season.__t=[__a,__b];var __n=seriesReset();delete S.season.__t;`);
ok(run(ctx,`__n>=1&&!__a.lo&&!__a.fl&&!__a.dd&&!__a.sd&&!__a.od&&__a.n===5`),'série sem resultado volta limpa ao recarregar');
ok(run(ctx,`__b.lo&&__b.lo.length===2`),'série encerrada não é tocada');
/* técnicos no play-off de acesso */
const pr=run(ctx,`(function(){
  var t1=S.teams.find(function(t){return t.lg==='LCK'&&t.co&&S.co[t.co]}),t2=(S.d2||[]).find(function(t){return t&&t.lg==='LCK'&&t.co&&S.co[t.co]});
  if(!t1||!t2)return 'skip';
  var c1=t1.co,c2=t2.co;S.season.rank=S.season.rank||{};
  var r1=S.teams.filter(function(t){return t.lg==='LCK'}).map(function(t){return t.id});r1.splice(r1.indexOf(t1.id),1);r1.push(t1.id);
  S.season.rank['s1LCK']=r1;S.season.rank['ds1LCK']=[t2.id];
  S.season.pom=S.season.pom||{};S.season.pom['s1LCK']={res:{w:t2.id,wa:3,wb:1}};
  promoRel('s1');
  return JSON.stringify({up:!!coOf(t2)&&coOf(t2).n===c2,down:!!coOf(t1)&&coOf(t1).n===c1})})()`);
ok(pr==='skip'||(JSON.parse(pr).up&&JSON.parse(pr).down),'técnicos continuam nos seus clubes depois do acesso/rebaixamento '+pr);
/* erro inesperado */
run(ctx,`save();DV={x:1};PHO={app:'home'};NGO={k:'x'};act0=(function(o){return function(a,v){if(a==='__boom')throw new Error('boom');return o(a,v)}})(act0);act('__boom')`);
ok(run(ctx,`DV===null&&PHO===null&&NGO===null&&LOAD===null`),'erro inesperado fecha draft, celular e negociação');
/* visual */
ok(run(ctx,`/^#/.test(teamTint(T(0)))&&teamTint({name:'??'})==='#E0BA62'`),'cor do clube com reserva dourada');
ok(run(ctx,`(function(){var h=fmChips({fm:'VVDVVDV'});return (h.match(/<i /g)||[]).length===5&&h.includes('class="l"')})()`),'forma recente mostra os 5 últimos');
console.log(`\n${pass} ok, ${fail} falha(s)`);process.exit(fail?1:0);
