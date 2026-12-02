/* Decisões da revisão: pausas do ao vivo desligáveis, troca de titulares derruba o scouting, IA lê a comp conforme o técnico rival, coletiva só em jogos importantes, modo Jogador com entrevista e histórias pessoais. */
const {load,run}=require('./harness.js');
const path=require('path');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FALHA ')+m)};
const ctx=load(path.join(__dirname,'..','..','index.html'));
run(ctx,`S.opt=S.opt||{};S.opt.draft=1;S.opt.live=1;mgrStart(3);`);
/* 1. momentos decisivos desligados */
run(ctx,`act('kmOpt','0')`);ok(run(ctx,`S.opt.km===0&&!kmOn()`),'opção salva nos Ajustes');
run(ctx,`var __M={a:mgrT().id,b:S.teams.find(x=>x.lg===mgrT().lg&&x.id!==mgrT().id).id,n:1,res:null};mgrMatch=function(){return __M};dvOpen();dvAll();dvGo();lvOpen();lvTacApply('auto');LV.watch=true;var __g=0;while(LV.state==='run'&&LV.sec<LVCFG.baron+2&&__g++<5000)lvTick(1);`);
ok(run(ctx,`LV.state!=='run'||(!LV.km&&!!LV.kmc)`),'desligado: sem pausa, o analista decide sozinho');
run(ctx,`lvDone();act('kmOpt','1')`);ok(run(ctx,`kmOn()`),'religar volta a pausar');
/* 2. troca de titulares no rival */
run(ctx,`var __op=S.teams.find(x=>x.id!==mgrT().id);for(var i=0;i<8;i++)scMap(__op,{op:__op.pl.map(()=>'Ahri'),me:mgrT().pl.map(()=>'Zed'),ob:['Azir'],fp:'Ahri',won:i%2==0,src:'of'});var __e0=scExp(scRec(__op));`);
run(ctx,`__op.pl[0]=Object.assign({},__op.pl[0],{n:'Novato1'});__op.pl[1]=Object.assign({},__op.pl[1],{n:'Novato2'});var __info=scInfo(__op);`);
ok(run(ctx,`scExp(scRec(__op))<__e0*.7&&__info.rc===2`),'2 titulares novos derrubam o conhecimento (−40%)');
ok(run(ctx,`scHTML(__op).includes('Elenco renovado')`),'aviso de elenco renovado no scouting');
run(ctx,`var __e1=scExp(scRec(__op));scInfo(__op);`);ok(run(ctx,`scExp(scRec(__op))===__e1`),'a perda acontece uma vez só');
/* 3. IA conforme o técnico */
ok(run(ctx,`dvRead({name:'x',co:null})===.25`),'time sem técnico quase não lê a comp');
ok(run(ctx,`(function(){var t=ALLT().find(x=>coOf(x)&&coLvl(coOf(x).n)>=.9);return !t||dvRead(t)>1.1})()`),'técnico lendário lê quase tudo');
/* 4. coletiva */
run(ctx,`var __t=mgrT(),__o=S.teams.find(x=>x.id!==__t.id&&Math.abs(baseOvr(x)-baseOvr(__t))<2&&!(S.rv&&S.rv[rvKey(__t,x)]&&S.rv[rvKey(__t,x)].n>=8));`);
ok(run(ctx,`!__o||pmBig({n:3},__t,__o,true,{k:'V',n:1})===''`),'jogo comum não tem coletiva');
ok(run(ctx,`pmBig({n:5},__t,__t,true,{k:'V',n:1})==='Mata-mata'`),'MD5 tem coletiva');
ok(run(ctx,`!__o||pmBig({n:3},__t,__o,true,{k:'V',n:3})==='Sequência'`),'sequência de 3 tem coletiva');
run(ctx,`S.mgr.pm={y:S.year,d:dayNow(),op:__t.id===0?1:0,w:true,sc:'2–0',mvp:__t.pl[0].n,mr:0,run:1,rk:'V',ms:'',q:'w',a:null,big:''};`);
ok(run(ctx,`!pmHTML(S.mgr).includes('Coletiva')&&pmHTML(S.mgr).includes('Vitória')`),'card aparece sem a coletiva');
const m0=run(ctx,'S.mgr.mor');run(ctx,`act('pmAns','0')`);ok(run(ctx,'S.mgr.mor')===m0,'sem coletiva, nada muda');
/* 5. modo Jogador */
run(ctx,`S.mgr=null;pcAdopt('Faker');var __f=pcFind();var __ot=S.teams.find(x=>x.id!==__f.t.id);`);
run(ctx,`pcIvRec({a:__f.t.id,b:__ot.id,n:5,res:{w:__f.t.id,wa:3,wb:1}})`);
ok(run(ctx,`!!S.pc.pi&&S.pc.pi.big==='Mata-mata'&&pcIvHTML().includes('Entrevista pós-jogo')`),'entrevista pós-jogo em MD5');
const tr0=+run(ctx,'S.pc.tr');run(ctx,`act('pcIv','0')`);ok(+run(ctx,'S.pc.tr')>tr0&&run(ctx,'S.pc.pi.a===0'),'resposta mexe na confiança do técnico');
run(ctx,`S.pc.pi=null;pcIvRec({a:__f.t.id,b:__f.t.id===0?1:0,n:1,res:{w:__f.t.id,wa:1,wb:0},fr:1})`);ok(run(ctx,`!S.pc.pi`),'amistoso não tem entrevista');
run(ctx,`__f.t.fm='DDD';var __s=null;for(var i=0;i<60&&(!__s||__s.id!=='pc_slump');i++){S.day=10+i;__s=pcStPick()}`);
ok(run(ctx,`!!__s&&__s.id==='pc_slump'&&pcStTxt(__s).includes('3 derrotas')`),'história pessoal com contexto (fase ruim)');
run(ctx,`S.pc.evx=__s;S.pc.ev=null;`);const tr1=+run(ctx,'S.pc.tr');run(ctx,`act('pcStEv','a')`);ok(+run(ctx,'S.pc.tr')>tr1&&run(ctx,'!S.pc.evx'),'escolha da história tem efeito');
run(ctx,`var __n=0;for(var i=0;i<60;i++){S.day=10+i;var e=pcStPick();if(e&&e.id==='pc_duel'&&e.p)__n++}`);ok(run(ctx,'__n>0||!nextMatches().some(x=>!x.res&&(x.a===__f.t.id||x.b===__f.t.id))'),'duelo de rota usa o rival da próxima partida');
console.log(`\n${pass} ok, ${fail} falha(s)`);process.exit(fail?1:0);
