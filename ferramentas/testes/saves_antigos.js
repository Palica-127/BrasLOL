/* Saves feitos por versoes antigas do jogo (tiradas do historico do git) abrem nesta versao, sem perder a carreira, e seguem jogando.
   node ferramentas/testes/saves_antigos.js            versoes padrao
   node ferramentas/testes/saves_antigos.js 1111301    uma versao especifica */
const { load, run } = require('./harness.js');
const cp = require('child_process'), path = require('path'), fs = require('fs'), os = require('os');
const RAIZ = path.join(__dirname, '..', '..'), ATUAL = path.join(RAIZ, 'index.html'), K = 'lol-bola-de-ouro-v6';
const VERS = process.argv[2] ? [process.argv[2]] : ['4324221', 'a65d514', '791dc48', '44842ef', '2b1d8b6', '1111301', '1662387', '9767a92', 'e3b087b', 'a81cc98', 'fdceb0c'];
let ok = true; const T = (c, m) => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + m); if (!c) ok = false; };
console.error = () => { };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'braslol-'));
const ANDA = "(function(n){for(let i=0;i<n;i++){try{if(typeof CUPSIM!=='undefined')CUPSIM=1;if(S.season.sp&&S.season.sp.ask&&typeof plPick==='function')plPick(S.season.sp.ask[0]);if(S.phase>=PHASES.length)nextSeason();else step()}catch(e){globalThis.ERR=String(e.message)+(e.stack||'').split('\\n').slice(1,4).join(' ')}}})";
const RES = "JSON.stringify({y:S.year,p:S.phase,k:S.phase>=PHASES.length?'fim':PHASES[S.phase].k+(S.phase-PHASES.findIndex(x=>x.k===PHASES[S.phase].k)),h:S.hist.length,m:S.mgr&&S.mgr.tid!=null?T(S.mgr.tid).name+'|'+S.mgr.cash:null,j:S.pc?S.pc.n:null})";
for (const v of VERS) {
  let html; try { html = cp.execFileSync('git', ['show', v + ':index.html'], { cwd: RAIZ, maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { console.log('pulado ' + v + ' (sem historico do git)'); continue; }
  const f = path.join(tmp, v + '.html'); fs.writeFileSync(f, html);
  for (const modo of ['tecnico', 'jogador', 'simulador']) {
    let a; try { a = load(f); if (!run(a, '!!S')) throw 0; run(a, "try{S.opt=S.opt||{};S.opt.draft=0;S.opt.live=0}catch(e){}");
      if (modo === 'tecnico') run(a, 'S.pc=null;mgrStart(3)'); if (modo === 'jogador') run(a, 'pcAdopt(S.teams[5].pl[2].n)'); } catch (e) { console.log('pulado ' + v + ' ' + modo + ' (a versao nao tem esse modo)'); continue; }
    if (modo === 'jogador' && !run(a, '!!S.pc') || modo === 'tecnico' && !run(a, '!!(S.mgr&&S.mgr.tid===3)')) { console.log('pulado ' + v + ' ' + modo); continue; }
    let n = 0, ruim = [], pontos = new Set();
    for (const passos of [0, 3, 6, 9, 12, 7, 11, 5, 16]) {
      run(a, ANDA + '(' + passos + ')');
      const j = run(a, 'JSON.stringify(S)'), antes = JSON.parse(run(a, RES)); pontos.add(antes.y + '/' + antes.p);
      const store = { [K]: j, 'lol-started': '[true,false,false]', 'lol-slot': '0' };
      const b = load(ATUAL, null, { store });
      try {
        run(b, "act('ttlCont')"); const d = JSON.parse(run(b, RES)); n++;
        const cv2 = JSON.parse(j).cv === 2;  /* o calendario mudou na versao 2 e a EWC entrou depois: compara o nome da fase, nao o numero */
        if (d.y !== antes.y || d.h !== antes.h || d.m !== antes.m || d.j !== antes.j || (cv2 && d.k !== antes.k) || store['lol-ruim-0']) { ruim.push(JSON.stringify([antes, d, !!store['lol-ruim-0']])); continue; }
        run(b, 'S.opt=S.opt||{};S.opt.draft=0;S.opt.live=0;ERR=null;' + ANDA + '(25);save();["season","teams","hof","events","mgr","pc","set"].forEach(t=>{tab=t;if((t!=="mgr"||S.mgr)&&(t!=="pc"||S.pc))render()})');
        if (run(b, 'ERR')) ruim.push('erro ao seguir: ' + run(b, 'ERR'));
        if (run(b, "ALLT().some(t=>t.pl.length!==5||t.pl.some(p=>!p||!isFinite(p.r)))")) ruim.push('elenco invalido');
      } catch (e) { ruim.push('excecao ' + e.message + JSON.stringify(antes)); }
    }
    T(!ruim.length && n === 9, `${v} ${modo}: ${n} saves abertos e continuados (${[...pontos].join(' ')})${ruim.length ? ' -> ' + ruim.slice(0, 2).join(' ; ') : ''}`);
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(ok ? 0 : 1);
