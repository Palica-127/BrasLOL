/* Salvamentos: nenhuma carreira se perde (espaco ocupado, duas abas, navegador cheio, save estragado, backup ruim ou adulterado). */
const { load, run } = require('./harness.js');
const F = process.argv[2] || require('path').join(__dirname, '..', '..', 'index.html');
const K = ['lol-bola-de-ouro-v6', 'lol-bola-de-ouro-v6-s2', 'lol-bola-de-ouro-v6-s3'];
let ok = true; const T = (c, m) => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + m); if (!c) ok = false; };
const B = (n, f) => { console.log('\n' + n); try { f(); } catch (e) { T(false, 'excecao: ' + e.message); } };
const quiet = Object.assign({}, console); console.error = () => { };
const tab = env => { const c = load(F, null, env); return { r: x => run(c, x), app: () => c.__app.innerHTML, on: c.__on }; };
const NOVO = "act('ttlNew','0');act('menuGo','mgr');coF={name:'Teste',nat:'BRA',age:35,sty:'eq',ph:''};act('meCreate');mgrPick=3;act('mgrStart');S.opt=S.opt||{};S.opt.draft=0;S.opt.live=0;save();";
const ANDA = n => `for(let i=0;i<${n};i++){act('day','7');act('step')}`;
const sv = (st, i) => JSON.parse(st[K[i || 0]]);

B('G1: espaco com save esta ocupado', () => {
  const store = {}, a = tab({ store }); a.r(NOVO); a.r("act('slot','1')"); a.r("act('step')");
  T(a.r('ttlUsed().join()') === '0,1', 'carreira comecada pelos Ajustes aparece em Continuar');
  const b = tab({ store }); b.r("act('ttlGo','new')"); const antes = store[K[1]];
  b.r("act('ttlNew','1')");
  T(store[K[1]] === antes && b.r('TITLE') === 'new', 'Novo jogo sem confirmar nao apaga');
  T(/Confirmar: apagar o slot 2[\s\S]{0,60}Será apagado: 20\d\d/.test(b.app()), 'a confirmacao diz o que sera apagado');
  b.r("act('ttlNew','1')");
  T(store[K[1]] !== antes && b.r('TITLE') === null, 'depois de confirmar, comeca o jogo novo');
  const c = tab({ store }); c.r("act('ttlCont');act('ttlLoad','0')"); c.r("act('slotDel','1')");
  T(!!store[K[1]], 'apagar sem confirmar nao apaga'); c.r("act('slotDel','1')"); T(!store[K[1]], 'apagar confirmado apaga');
  T(!!store[K[0]], 'e so apaga aquele espaco');
});
B('G2: duas abas', () => {
  const store = {}, a = tab({ store }); a.r(NOVO); const b = tab({ store }); b.r("act('ttlCont')");
  T(a.r('STALE') === false && (a.r("act('snd','1')"), a.r('STALE')) === false, 'abrir uma segunda aba nao trava a primeira');
  b.r("act('ttlCont')"); a.r(ANDA(12)); const novo = store[K[0]];
  b.r("act('day','1')");
  T(store[K[0]] === novo, 'clique na aba antiga nao grava por cima da nova');
  T(b.r('STALE') === true && /aberta em outra aba/.test(b.app()), 'a aba antiga avisa');
  b.r("act('step');act('reset');act('resetOk')"); T(store[K[0]] === novo, 'nada mais grava enquanto o aviso esta na tela');
  b.r("act('stLoad')"); T(b.r('S.phase') === a.r('S.phase') && b.r('S.day') === a.r('S.day') && !b.r('STALE'), 'abrir a versao mais nova');
  b.r("act('day','1')"); a.on.storage({ key: K[0], newValue: store[K[0]] }); T(a.r('STALE') === true, 'a outra aba e avisada na hora');
  const c = tab({ store }); b.r(ANDA(3)); c.r("act('ttlGo','opt');act('snd','0')");
  T(sv(store).phase === b.r('S.phase') && sv(store).opt.snd === 0, 'opcao mudada no menu inicial nao volta a carreira no tempo');
  const d = tab({ store }); b.r("act('stLoad')"); b.r(ANDA(3)); d.r("act('ttlCont')"); T(d.r('S.phase') === b.r('S.phase'), 'Continuar abre a versao mais nova');
});
B('G3: navegador cheio', () => {
  const env = { store: {} }, a = tab(env); a.r(NOVO); env.limit = env.store[K[0]].length + 3000;
  a.r(ANDA(40)); const f = a.r('S.phase+"/"+S.day+"/"+S.year');
  T(a.r('UNS') === true && /não está sendo gravado/.test(a.app()), 'aviso fixo de que nao esta gravando');
  a.r("act('slot','1')"); T(a.r('SLOT') === 0 && a.r('S.phase+"/"+S.day+"/"+S.year') === f, 'trocar de carreira e recusado, nada se perde');
  T(/coube|cheio/.test(a.r('msg')), 'e explica o motivo');
  a.r("act('ttlOpen')"); T(/não está sendo gravado/.test(a.app()), 'aviso tambem no menu inicial');
  a.r("act('ttlNew','1')"); T(a.r('S.phase+"/"+S.day+"/"+S.year') === f && a.r('SLOT') === 0, 'jogo novo em outro espaco e recusado');
  a.r("act('ttlCont')"); T(a.r('S.phase+"/"+S.day+"/"+S.year') === f, 'Continuar volta para a carreira da memoria');
  a.r("BOOMX=step;step=()=>{S.teams=[];throw new Error('x')};S.day=evDay();act('step');step=BOOMX"); T(a.r('S.year+""') === f.split('/')[2], 'erro com o navegador cheio nao volta ao save velho');
  const e2 = { store: {} }, b = tab(e2); b.r(NOVO); e2.limit = e2.store[K[0]].length + 9000; const g = b.r('S.mgr.tid');
  b.r("act('slot','1')"); T(b.r('SLOT') === 0 && b.r('S.mgr&&S.mgr.tid') === g && !e2.store[K[1]], 'se o jogo novo nao cabe, a carreira anterior continua aberta');
  b.r("act('day','1')"); T(b.r('UNS') === false && sv(e2.store).day === b.r('S.day'), 'e continua gravando');
});
B('G4: save estragado', () => {
  for (const [n, j] of [['cortado', '{"year":2031,"teams":[{"tru'], ['vazio {}', '{}'], ['null', 'null'], ['lista', '[]']]) {
    const store = { [K[0]]: j, 'lol-started': '[true,false,false]' }, a = tab({ store });
    T(store['lol-ruim-0'] === '0|' + j && !store[K[0]], n + ': guardado a parte, inteiro');
    T(/não abriu, guardado à parte/.test(a.app()) && /Baixar arquivo/.test(a.app()), n + ': aviso com opcao de baixar');
    a.r("act('snd','0')"); a.r("act('ttlNew','0')"); T(store['lol-ruim-0'] === '0|' + j && !!store[K[0]], n + ': jogar de novo nao toca nele');
    a.r("act('ttlOpen')"); a.r("act('badDel','0')"); T(!!store['lol-ruim-0'], n + ': apagar pede confirmacao'); a.r("act('badAsk','0');act('badDel','0')"); T(!store['lol-ruim-0'], n + ': e apaga so depois');
  }
  const j = '{"year":2031,' + 'x'.repeat(5000), env = { store: { [K[0]]: j }, limit: 6000 }, a = tab(env);
  T(env.store[K[0]] === j && a.r('ttlUsed().join()') === '0', 'sem espaco para a copia: fica no lugar, ocupado');
  a.r("act('snd','0');act('ttlCont');act('ttlNew','0')"); T(env.store[K[0]] === j && a.r('TITLE') === 'new', 'e nada grava por cima sem confirmar');
});
B('G5: backup no meio da partida da Copa', () => {
  const store = {}, a = tab({ store }); a.r(NOVO);
  a.r("S.opt.draft=1;S.opt.live=1;S.nm={code:'KOR',titles:0,cups:[]};CUPSIM=1;let g9=0;while(PHASES[S.phase].k!=='cg1'&&g9++<500)step();CUPSIM=0;if(!mgrT())mgrStart(3);S.mgr.cash=77;tab='season';S.day=evDay();save();act('step')");
  T(a.r('S.mgr.tid') === 'KOR', '(preparo) a selecao esta no lugar do clube'); a.r('save()'); const bk = store[K[0]];
  const b = tab({ store: {} }); b.r(NOVO); b.r('tab="set";dBackup=' + JSON.stringify(bk)); b.r("act('loadBk');act('loadBkOk')");
  T(b.r('S.mgr&&S.mgr.tid') === 3 && b.r('S.mgr.cash') === 77 && b.r('!!S.season.fm') === false, 'o clube volta com o backup');
  const c = tab({ store }); c.r("act('ttlCont')"); T(c.r('S.mgr&&S.mgr.tid') === 3, 'recarregar a pagina no meio tambem');
});
B('G6 e M11: backup conferido antes de substituir', () => {
  const mk = () => { const store = {}, a = tab({ store }); a.r(NOVO); a.r("tab='set'"); return { store, a }; };
  const { store, a } = mk(), antes = store[K[0]], imp = o => a.r('dBackup=' + JSON.stringify(typeof o === 'string' ? o : JSON.stringify(o)) + ";act('loadBk')");
  const ruins = { 'sem season': o => delete o.season, 'sem hist': o => delete o.hist, 'time sem jogadores': o => o.teams[4].pl = [], 'sem times': o => o.teams = [], 'fase 999': o => o.phase = 999, 'fase texto': o => o.phase = 'x' };
  for (const n in ruins) { const o = JSON.parse(antes); ruins[n](o); imp(o); const m = a.r('msg'); a.r("act('loadBkOk')"); T(store[K[0]] === antes && /nada foi alterado/.test(m), 'recusa backup ' + n); }
  imp('{"cortado'); T(store[K[0]] === antes, 'recusa backup cortado');
  const o = JSON.parse(antes); o.mgr.cash = 123; o.uph = { Teste: '"><img src=x onerror=alert(1)>', Bom: 'data:image/jpeg;base64,AAAA' }; o.co.Teste.ph = 'data:image/svg+xml,<svg onload=alert(1)>'; o.teams[3].name = 'A<img src=x onerror=alert(1)>'; o.pdb['x"><b>'] = { role: 1, seasons: [], tl: [] };
  imp(o); T(store[K[0]] === antes && /Substituir a carreira do slot 1/.test(a.r('vSet()') + (a.r('setOpen.adv=true'), a.r('vSet()'))), 'backup bom pede confirmacao');
  a.r("act('loadBkNo')"); T(store[K[0]] === antes, 'cancelar nao muda nada'); imp(o); a.r("act('loadBkOk')");
  T(a.r('S.mgr.cash') === 123 && sv(store).mgr.cash === 123, 'confirmar substitui e grava');
  T(!/[<>]/.test(store[K[0]]) && a.r("uPh('Teste')") === '' && a.r("uPh('Bom')") !== '' && a.r('S.co.Teste.ph') === '', 'codigo escondido em foto, nome ou chave e removido; foto boa fica');
  T(!Object.keys(sv(store).pdb).some(k => /["<>]/.test(k)), 'chaves limpas');
});
B('L2: trocar de carreira fecha a partida aberta', () => {
  const store = {}, a = tab({ store }); a.r(NOVO); a.r("S.opt.draft=1;S.opt.live=1;act('dayTo');act('step');for(let i=0;i<30&&!DV&&!LV;i++){act('dayTo');cevL().forEach(e=>{if(e.st===0)cevSkip(e.id)});act('step')}");
  T(a.r('!!(DV||LV)'), '(preparo) draft aberto'); a.r("act('slot','1')"); T(a.r('SLOT') === 1 && !a.r('!!(DV||LV)'), 'draft fechado na carreira nova');
});
process.exit(ok ? 0 : 1);
