/* pré-temporada como Treinador: o amistoso e o bootcamp de janeiro precisam aparecer de verdade antes do Split 1.
   Avança dia a dia desde o 1º dia do ano novo (como o botão "+1 dia" / "Avançar o tempo"), sem forçar cevChamp. */
const {load,run}=require('./harness.js');
const ctx=load(require('path').join(__dirname,'..','..','index.html'));
const out=run(ctx,`(function(){
 var o=[],bad=0,ok=function(c,t){o.push((c?'ok   ':'FALHA ')+t);if(!c)bad++};
 S.opt=S.opt||{};S.opt.draft=0;S.opt.live=0;mgrStart(3);S.mgr.cash=50;
 var y0=S.year,g=0;while(S.year===y0&&g++<400){step()}/* leva o jogo até a virada: o ano novo começa no dia 1, fase 0 */
 ok(S.phase===0&&S.day===1&&!S.season.sp,'ano novo aberto no dia 1, sem split em andamento');
 /* agenda e "próximo evento" ficam antes do início do Split 1 */
 ['pre','ami','boo'].forEach(function(id){var c=CEVT[id];ok(c.d0>=1&&c.d1<CAL.s1,id+' cabe antes do Split 1 ('+c.d0+'-'+c.d1+' < '+CAL.s1+')')});
 var h0=cevHTML(S.mgr),m=/Próximo evento do calendário: <b>([^<]+)<\\/b> em ([^.]+)\\./.exec(h0);
 ok(!m||CEVT.boo.d0<CAL.s1,'aviso de próximo evento aponta para uma data antes do split'+(m?' ('+m[2]+')':''));
 var seen={ami:0,boo:0},hero=0,card=0,g2=0;
 while(dayNow()<evDay()&&g2++<60){
  if(cevBlock()){
   ok(!cevChamp()&&!S.season.sp,'evento no dia '+S.day+' fora de campeonato');
   var ex=evNow();
   if(ex){seen[ex.id]=S.day;var hh=hubHTML(PHASES[S.phase],'','');if(/evh/.test(hh)&&hh.indexOf(CEVT[ex.id].n)>=0)hero=1;cevGo(ex.id);continue}
   var b=cevL().find(function(x){return x.st===0&&CEVT[x.id].k==='bc'&&S.day>=CEVT[x.id].d0&&S.day<=CEVT[x.id].d1});
   if(b){seen[b.id]=S.day;var hc=cevHTML(S.mgr);if(hc.indexOf('Bootcamp regional')>=0&&hc.indexOf('data-act="cevGo" data-v="boo"')>=0)card=1;cevGo(b.id);continue}
   ok(false,'cevBlock sem evento visível no dia '+S.day);break;
  }
  if(!advDay(1))break;
 }
 ok(seen.ami>0,'amistoso disponível como exibição jogável (dia '+seen.ami+')');
 ok(hero===1,'herói da exibição na tela Hoje (evHeroHTML)');
 ok(seen.boo>0,'bootcamp disponível como card de decisão (dia '+seen.boo+')');
 ok(card===1,'card do bootcamp no "O que mudou" (cevHTML)');
 ok(cevById('ami').st===2&&cevById('boo').st===2,'amistoso e bootcamp concluídos (st '+cevById('ami').st+'/'+cevById('boo').st+')');
 ok(S.day===CAL.s1&&!cevBlock(),'chega ao dia do Split 1 sem nada travado (dia '+S.day+')');
 /* scrims sob pedido continuam funcionando com o split em andamento */
 step();ok(!!S.season.sp,'Split 1 começou');
 var q=sqS(),t=mgrT(),c=sqCands(t);q.ok=null;q.pd=-1;q.rq=[{o:c[0].id,d:S.day}];sqAcc(c[0].id);var n0=q.h.length;sqStart(true);
 ok(q.h.length===n0+1,'scrim sob pedido jogada durante o split');
 return o.join('\\n')+'\\n\\n'+(o.length-bad)+' ok, '+bad+' falha(s)'})()`);
console.log(out);
/* caminho da IA: sem gestor, ninguém trava e os eventos de pré-temporada são resolvidos por cevAI */
const ai=run(ctx,`(function(){S.mgr=null;S.season.sp=null;S.season.cev=null;S.day=1;S.phase=0;S.teams.forEach(function(t){t.pr=0});
 var k=advDay(60);return JSON.stringify({dias:k,dia:S.day,s1:CAL.s1,st:cevL().filter(function(e){return CEVT[e.id].d1<CAL.s1}).map(function(e){return e.id+e.st}).join(' '),pr:S.teams.some(function(t){return t.pr>0})})})()`);
const A=JSON.parse(ai),aiOk=A.dia===A.s1&&/pre3/.test(A.st)&&/ami3/.test(A.st)&&/boo3/.test(A.st)&&A.pr;
console.log((aiOk?'ok   ':'FALHA ')+'sem gestor: eventos resolvidos pela IA '+ai);
if(/FALHA/.test(out)||!aiOk)process.exitCode=1;
