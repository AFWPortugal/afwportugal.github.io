{
const S = JSON.parse(document.getElementById('state').textContent);
/* Cópia do estado tal como está no servidor (base para juntar alterações em caso de gravações simultâneas). */
let BASE_TXT=JSON.stringify(S);
/* Modalidade desta página: 'lig' (vela ligeira) ou 'cru' (cruzeiros), dita pelo index.html (GAS.mod). O servidor é o mesmo.
   Ao receber o estado, o que é da outra modalidade fica posto de lado em OUTRA (não se mostra nem se altera) e volta a ser
   junto ao estado quando se grava, para uma página nunca apagar os dados da outra. Sem «mod» = vela ligeira.
   Etapas, classes e rankings têm «mod»; regatas, inscritos, presenças e ausências seguem a etapa ou a classe; avisos,
   documentos e sinais seguem a etapa e, sem etapa (gerais), o seu próprio «mod». */
const MOD = (window.GAS&&GAS.mod)==='cru'?'cru':'lig';
const modDe = x => x&&x.mod==='cru'?'cru':'lig';
/* Chaves do navegador (rascunhos, vista, posição): nos cruzeiros levam «_cru», para não se misturarem com as da vela ligeira (que não mudam). */
const SK = k => MOD==='cru'?k+'_cru':k;
const NOME_CAMP = 'Windsurf Nacional';
const ASSOC = 'Associação Formula Windsurf Portugal';
const PAGINA = 'https://afwportugal.github.io/';
const LOGO_AFWP = 'data:image/png;base64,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';

const CLS_ORC='cru-orc';
/* Funções só dos cruzeiros (cruzeiros.js, carregado só por essa página); ligadas mais abaixo, antes de desenhar a página. */
let CRU=null;
const cruDe = clsId => CRU&&clsId===CLS_ORC?CRU:null;
function partirMod(T){
  const O={}, stM={}, clM={[CLS_ORC]:'cru'};
  /* Cruzeiros: classe única ORC (os subgrupos são calculados a partir de cada barco, não são classes). */
  if(MOD==='cru'){ if(!(T.classes||[]).some(c=>c&&c.id===CLS_ORC)) (T.classes||(T.classes=[])).push({id:CLS_ORC,name:'ORC',cats:[],mod:'cru'});
    T.entries=T.entries||{}; T.entries[CLS_ORC]=T.entries[CLS_ORC]||[]; }
  (T.stages||[]).forEach(x=>{ if(x&&x.id!=null) stM[x.id]=modDe(x); }); (T.classes||[]).forEach(x=>{ if(x&&x.id!=null) clM[x.id]=modDe(x); });
  const daSt=id=>(stM[id]||'lig')===MOD, daCl=id=>(clM[id]||'lig')===MOD, daItem=x=>x&&x.stage&&stM[x.stage]?stM[x.stage]===MOD:modDe(x)===MOD;
  const arr=(k,f)=>{ if(!Array.isArray(T[k])) return; const a=[],b=[]; T[k].forEach(x=>(f(x)?a:b).push(x)); T[k]=a; if(b.length) O[k]=b; };
  const obj=(k,f)=>{ const v=T[k]; if(!v||typeof v!=='object'||Array.isArray(v)) return; const b={}; let n=0; Object.keys(v).forEach(id=>{ if(!f(id)){ b[id]=v[id]; delete v[id]; n++; } }); if(n) O[k]=b; };
  ['stages','classes','rankings'].forEach(k=>arr(k,x=>modDe(x)===MOD));
  arr('races',r=>daSt(r&&r.stage)); ['notices','docs','sinais'].forEach(k=>arr(k,daItem));
  obj('entries',daCl); obj('present',daSt); obj('insc',daSt);
  if(MOD==='cru'){ O.__season=T.season; T.season=T.seasonCru||T.season;   // nos cruzeiros, a época à vista é a dos cruzeiros
    O.__rules=T.rules; T.rules=regrasCru(T.rulesCru); }   // e os descartes também são os deles (rulesCru)
  return O; }
/* Descartes dos cruzeiros (regulamento): 0 até 3, 1 com 4 ou mais. Na etapa conta por regata; no ranking do Campeonato, por prova. */
function regrasCru(r){ const de=l=>Array.isArray(l)&&l.length?l.slice():[0,0,0,1]; return {etapa:de(r&&r.etapa), ranking:de(r&&r.ranking)}; }
/* Estado completo para gravar: cópia do que está à vista + o que ficou posto de lado. Nos cruzeiros, o que se cria aqui leva mod:'cru'. */
function juntarMod(T){
  if(MOD==='cru'){ const marca=x=>{ if(x&&typeof x==='object'&&!x.mod) x.mod='cru'; };
    ['stages','classes','rankings'].forEach(k=>(T[k]||[]).forEach(marca)); ['notices','docs'].forEach(k=>(T[k]||[]).forEach(x=>{ if(x&&!x.stage) marca(x); })); }
  if('__season' in OUTRA){ T.seasonCru=T.season; T.season=OUTRA.__season; }
  if('__rules' in OUTRA){ T.rulesCru=T.rules; T.rules=OUTRA.__rules; }
  /* Segunda defesa: o que esta página envia leva só o que é desta modalidade; o da outra vem sempre de OUTRA (como chegou do servidor). */
  const stM={}, clM={[CLS_ORC]:'cru'};
  [T.stages,OUTRA.stages].forEach(L=>(L||[]).forEach(x=>{ if(x&&x.id!=null&&!(x.id in stM)) stM[x.id]=modDe(x); }));
  [T.classes,OUTRA.classes].forEach(L=>(L||[]).forEach(x=>{ if(x&&x.id!=null&&!(x.id in clM)) clM[x.id]=modDe(x); }));
  const daSt=id=>(stM[id]||'lig')===MOD, daCl=id=>(clM[id]||'lig')===MOD, daItem=x=>x&&x.stage&&stM[x.stage]?stM[x.stage]===MOD:modDe(x)===MOD;
  let tirados=0;
  const arr=(k,f)=>{ if(!Array.isArray(T[k])) return; const n=T[k].length; T[k]=T[k].filter(f); tirados+=n-T[k].length; };
  const obj=(k,f)=>{ const v=T[k]; if(!v||typeof v!=='object'||Array.isArray(v)) return; Object.keys(v).forEach(id=>{ if(!f(id)){ delete v[id]; tirados++; } }); };
  ['stages','classes','rankings'].forEach(k=>arr(k,x=>modDe(x)===MOD));
  arr('races',r=>daSt(r&&r.stage)); ['notices','docs','sinais'].forEach(k=>arr(k,daItem));
  obj('entries',daCl); obj('present',daSt); obj('insc',daSt);
  if(tirados&&window.console) console.warn('juntarMod: '+tirados+' elemento(s) da outra modalidade não foram enviados');
  Object.keys(OUTRA).forEach(k=>{ if(k==='__season'||k==='__rules') return; const b=OUTRA[k]; if(Array.isArray(b)) T[k]=(Array.isArray(T[k])?T[k]:[]).concat(b); else T[k]=Object.assign({},b,(T[k]&&typeof T[k]==='object')?T[k]:{}); });
  return T; }
let OUTRA=partirMod(S);
/* Histórico desta modalidade. As tabelas de cruzeiros das épocas antigas (Cruzeiros ORC, ORC Sportboat, Cruzeiros NHC, Cruzeiros)
   estão na parte «orc» das épocas da vela ligeira: na vela ligeira tiram-se; nos cruzeiros ficam só elas, juntas na mesma época
   com as entradas novas de cruzeiros (mod:'cru'). Épocas que ficam vazias não aparecem. */
function histDaMod(L){
  const tem=h=>(h.classes||[]).length||(h.orc||[]).length;
  if(MOD==='lig') return L.filter(h=>modDe(h)==='lig').map(h=>(h.orc||[]).length?Object.assign({},h,{orc:[]}):h).filter(tem);
  const P=new Map();
  L.forEach(h=>{ const x=modDe(h)==='cru'?h:{season:h.season,classes:[],orc:h.orc||[]}; if(!tem(x)) return;
    const y=P.get(h.season); if(!y){ P.set(h.season,Object.assign({},x,{classes:[...(x.classes||[])],orc:[...(x.orc||[])]})); return; }
    y.classes.push(...(x.classes||[])); y.orc.push(...(x.orc||[])); });
  return [...P.values()]; }
/* Histórico das épocas anteriores: vem num pedido à parte (?api=historico), só quando é preciso. */
const HIST={p:null, err:false};
function pedirAPI(api,fresco){ return window.pedirGAS ? pedirGAS(api,undefined,fresco) : fetch(GAS.api+'?api='+api,{credentials:'omit',cache:'no-store'}).then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.text(); }); }
function loadHistorico(){
  if(S.history||!window.GAS||!GAS.api) return Promise.resolve();
  if(!HIST.p) HIST.p=pedirAPI('historico').then(t=>{ const H=JSON.parse(t);
    S.history=H.sort((a,b)=>b.season.localeCompare(a.season)); S.history=histDaMod(S.history); HIST.err=false; }).catch(e=>{ HIST.p=null; HIST.err=true; throw e; });
  return HIST.p; }
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = x => x == null ? '' : (Math.round(x*10)/10).toString().replace('.', ',');
const uid = () => Math.random().toString(36).slice(2, 9);
const nowTxt = () => new Date().toLocaleString('pt-PT', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'});
const normSail = s => String(s||'').toUpperCase().replace(/POR|[\s\-–.]/g,'').replace(/^0+(?=\d)/,'');
const CODES = ['DNF','DNS','OCS','UFD','BFD','RET','DSQ','DNE','DGM','DNC','SCP','ZFP','PRP','RDG','RDGa','RDGb'];
const clubName = c => (S.clubs.find(x=>x.code===c)||{}).name || (typeof CLUB_NAME!=='undefined'&&CLUB_NAME[c]) || c;
/* Possíveis organizadores de uma etapa: os clubes da época e todos os clubes do mapa inicial */
const orgCodes = () => { const L=S.clubs.map(k=>k.code); Object.keys(MAP.clubs||{}).forEach(c=>{ if(!L.includes(c)) L.push(c); }); return L; };
const cls = id => S.classes.find(c=>c.id===id);
const stage = id => S.stages.find(s=>s.id===id);
/* Etapas do campeonato pontuam para o ranking; «provas» (prova:true) não pontuam e têm as suas próprias classes:
   as do campeonato (inscritos da época) ou classes só dessa prova (c.prova = id da prova), com lista de inscritos própria. */
const pontua = st => !!st && !st.prova;
/* Organizadores de uma etapa: o clube e, se houver, o 2.º clube */
const ehOrg = (st,c) => !!st && !!c && (st.club===c || st.club2===c);
const orgTxt = st => [st.club,st.club2].filter(Boolean).map(clubName).join(' + ');
const etapas = () => S.stages.filter(pontua);
const nEtapa = st => pontua(st)?etapas().indexOf(st)+1:0;
const nomeEtapa = st => pontua(st)?`Etapa ${nEtapa(st)} · ${st.name}`:st.name;
const clsCampeonato = () => S.classes.filter(c=>!c.prova);
function classesDe(st){ if(typeof st==='string') st=stage(st); if(st&&st.prova) return (st.classes||[]).map(cls).filter(Boolean);
  const L=clsCampeonato(), t=st&&st.clsT; if(!t) return L; return L.filter(c=>t[c.id]&&t[c.id]!=='C').concat(L.filter(c=>t[c.id]==='C')); }
/* Classes de cada etapa do calendário: st.clsT={classe:'NI'|'N'|'I'|'O'|'C'}. Sem clsT entram todas. As convidadas ficam no fim. */
const TIPO_CLS={NI:'Nacional e Ibérico',N:'Nacional',I:'Ibérico',O:'Open',C:'Classe convidada'};
const tipoClsTxt=k=>k==='C'?'Classe convidada':k==='O'?'Open':'Campeonato '+TIPO_CLS[k];
const listaE = L => L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L.join('');
function clsEtapaTxt(st){ if(st&&st.prova){ const n=classesDe(st).map(c=>c.name); return n.length?[[n.length>1?'Classes':'Classe',listaE(n)]]:[]; } if(!st||!st.clsT) return []; const L=classesDe(st);
  return ['NI','N','I','O','C'].map(k=>{ const n=L.filter(c=>st.clsT[c.id]===k).map(c=>c.name); return n.length?[k==='C'?(n.length>1?'Convidadas':'Convidada'):TIPO_CLS[k],listaE(n)]:null; }).filter(Boolean); }
/* Proposta para as etapas ainda sem classes escolhidas: cartaz do Calendário Nacional 2027. */
const CALENDARIO_27=[[/monsaraz/,{fin:'NI',windsurfer:'I',raceboard:'I',foil:'C',iqfoil:'C',divisao:'C',techno:'C'}],[/lagos/,{foil:'NI',iqfoil:'C',wing:'C'}],[/setubal/,{windsurfer:'O'}],[/funchal|madeira|portosanto/,{raceboard:'N',windsurfer:'N',techno:'N',divisao:'N'}]];
const chaveCls = c => { const n=norm(c.name); return /wing/.test(n)?'wing':/iq/.test(n)?'iqfoil':/foil/.test(n)?'foil':/fin$/.test(n)?'fin':/raceboard/.test(n)?'raceboard':/^windsurfer$/.test(n)?'windsurfer':/techno/.test(n)?'techno':/divis/.test(n)?'divisao':''; };
const clsTProposta = st => { const p=String(S.season)==='2027'&&CALENDARIO_27.find(x=>x[0].test(norm(st.name))); if(!p) return null; const o={}; clsCampeonato().forEach(c=>{ const v=p[1][chaveCls(c)]; if(v) o[c.id]=v; }); return o; };
/* Uma classe com regatas ou presenças nessa etapa já não se pode tirar */
const clsPresa = (st,c) => S.races.some(r=>r.stage===st.id&&r.cls===c.id)||(S.entries[c.id]||[]).some(e=>((S.present||{})[st.id]||{})[e.id]);
function cardClsEtapas(){ const E=etapas(), L=clsCampeonato(); if(!E.length||!L.length) return '';
  const val=st=>st.clsT||clsTProposta(st)||{}, nota=st=>st.clsT?'':`<br><span class="badge b-prov">${clsTProposta(st)?'proposta, por gravar':'por escolher'}</span>`;
  return `<div class="card" style="margin-top:18px"><h2>Classes de cada etapa</h2><p class="note">Diga que classes entram em cada etapa e o que cada uma disputa. Só essas aparecem na página da etapa, nas inscrições, na pesagem, nas chegadas e nos protestos. A lista de inscritos da época não muda. Enquanto uma etapa não estiver gravada, entram todas as classes. Uma classe com regatas ou presenças já não se pode tirar da etapa.</p>
   <div class="scroll" style="margin-top:10px"><table><thead><tr><th class="stick">Classe</th>${E.map(st=>`<th>${nEtapa(st)}. ${esc(st.name)}${nota(st)}</th>`).join('')}</tr></thead><tbody>${L.map(c=>`<tr><td class="stick"><b>${esc(c.name)}</b></td>${E.map(st=>{ const v=val(st)[c.id]||'', pr=clsPresa(st,c);
     return `<td><select data-ecl="${esc(st.id)}" data-c="${esc(c.id)}" data-orig="${v}" aria-label="${esc(c.name)} em ${esc(st.name)}">${pr&&v?'':`<option value="">— não entra —</option>`}${Object.entries(TIPO_CLS).map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('')}</select></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="eclgravar">Gravar classes das etapas</button></div></div>`; }
/* Pontuação: descartes (regra geral e por etapa), longa distância e frota conjunta */
function cardPont(){ const G=limiares(S.rules.etapa), P=V.pd||{};
  const cel=(id,T,ph)=>[0,1,2,3].map(k=>`<td><input class="small" type="number" min="0" max="99" inputmode="numeric" style="width:4.6em" data-pd="${esc(id)}" data-k="${k}" value="${esc(P[id]?P[id][k]:T[k]??'')}" placeholder="${ph?ph[k]??'—':'—'}" aria-label="${k+1}.º descarte a partir da regata"></td>`).join('');
  const frota=st=>{ const L=classesDe(st), G0=frotasDe(st).flat(), F=(V.pf||{})[st.id]||G0, corridas=L.filter(c=>S.races.some(r=>r.stage===st.id&&r.cls===c.id)).map(c=>c.id), presa=c=>corridas.includes(c.id)||G0.some(k=>corridas.includes(k));
    return `<div style="margin:8px 0"><b>${esc(st.name)}</b><div style="margin-top:4px">${L.map(c=>`<label class="row" style="gap:6px;display:inline-flex;margin:0 16px 4px 0"><input type="checkbox" data-pfr="${esc(st.id)}" data-c="${esc(c.id)}" ${F.includes(c.id)?'checked':''} ${presa(c)?'disabled':''}>${esc(c.name)}</label>`).join('')}</div></div>`; };
  const linha=st=>{ const pr=st.pont||{};
    const T=pr.desc?(limiares(pr.desc).length?limiares(pr.desc):[0]):[];
    return `<tr><td class="stick"><b>${esc(st.name)}</b><div class="note">${descResumo(descDe(st))}</div></td>${cel(st.id,T,G)}
     <td><select data-pld="${esc(st.id)}" aria-label="${esc(st.name)}: a longa distância conta como"><option value="2">2 regatas</option><option value="1" ${pr.ld===1?'selected':''}>1 regata</option></select></td></tr>`; };
  return `<div class="card" style="margin-top:18px"><h2>Pontuação</h2><p class="note"><b>Descartes</b>: escreva a partir de que regata há 1, 2, 3 e 4 descartes. Uma etapa em branco segue a regra geral; 0 na primeira caixa quer dizer sem descartes.</p>
   <p class="note"><b>Longa distância</b>: conta como 2 regatas, salvo se escolher 1. Como 2, conta duas vezes para o número de regatas e cada metade pode ser descartada em separado. A regata marca-se na folha de chegadas.</p>
   <p class="note"><b>DNF, DNS, OCS, DSQ e DNC</b> valem os inscritos na classe nessa etapa + 1. A lista é a das «Inscrições nas etapas»; fica fixa ao publicar a primeira regata e depois corrige-se em «Chegadas» → «Inscritos na etapa».</p>
   <div class="scroll" style="margin-top:10px"><table><thead><tr><th class="stick">Etapa</th><th>1 descarte</th><th>2 descartes</th><th>3 descartes</th><th>4 descartes</th><th>Longa distância</th></tr></thead><tbody>
   <tr><td class="stick"><b>Regra geral</b><div class="note">${descResumo(S.rules.etapa)}</div></td>${cel('geral',G)}<td></td></tr>${S.stages.map(linha).join('')}</tbody></table></div>
   <h3>Frota conjunta</h3>
   <p class="note">Marque as classes que largam juntas e têm uma só classificação, com a classe numa coluna e um filtro para ver cada classe à parte. Formula Foil e IQFOiL vêm juntas; para as separar numa etapa, desmarque as duas. Escolhe-se antes da primeira regata. Sem nada marcado, cada classe tem a sua classificação.</p>
   ${S.stages.map(frota).join('')}
   <div class="row" style="margin-top:12px"><button class="pri" data-act="pontgravar">Gravar pontuação</button></div></div>`; }
/* Lê o cartão; devolve os erros (as linhas com erro não mudam nada e ficam escritas para corrigir) */
function lerPont(){ const por={}, err=[], P={}, Q={}; document.querySelectorAll('[data-pd]').forEach(i=>{ (por[i.dataset.pd]=por[i.dataset.pd]||[])[+i.dataset.k]=i.value.trim(); }); if(!Object.keys(por).length) return err;
  Object.entries(por).forEach(([id,v])=>{ const st=id==='geral'?null:stage(id); if(id!=='geral'&&!st) return; const nome=st?st.name:'Regra geral', cheias=v.filter(x=>x!=='');
    const n=cheias.map(Number), zero=n.length===1&&n[0]===0, mal=cheias.some((x,k)=>v[k]!==x)||(!zero&&n.some((x,k)=>!Number.isInteger(x)||x<1||x>99||(k&&x<=n[k-1])));
    if(mal){ err.push(`${nome}: os descartes têm de ser seguidos e cada um começar depois do anterior`); P[id]=v; return; }
    const T=zero?[]:n; if(!st){ if(T.join()!==limiares(S.rules.etapa).join()) S.rules.etapa=listaDesc(T); return; }
    const pr=Object.assign({},st.pont||{}); if(!cheias.length) delete pr.desc; else if(!pr.desc||T.join()!==limiares(pr.desc).join()) pr.desc=listaDesc(T);
    const ld=document.querySelector(`[data-pld="${CSS.escape(id)}"]`); if(ld){ if(ld.value==='1') pr.ld=1; else delete pr.ld; }
    const cx=[...document.querySelectorAll(`[data-pfr="${CSS.escape(id)}"]`)], F=S.classes.map(c=>c.id).filter(k=>cx.some(i=>i.checked&&i.dataset.c===k));
    if(F.length===1){ err.push(`${nome}: na frota conjunta marque pelo menos duas classes`); Q[id]=F; } else if(cx.length){ const N=F.length?[F]:[]; if(JSON.stringify(N)===JSON.stringify(frotaHabitual(st))) delete pr.frotas; else pr.frotas=N; }
    if(Object.keys(pr).length) st.pont=pr; else delete st.pont; });
  V.pd=Object.keys(P).length?P:null; V.pf=Object.keys(Q).length?Q:null; return err; }
const pontMal = () => { const e=V.pontErr||[]; if(!e.length) return false; V.msg=['err','Não foi gravado. '+e.join('. ')+'.']; render(); return true; };
/* tudo=false: só as etapas em que se mexeu (os outros botões da página não gravam uma proposta sem se dar por isso) */
function lerClsEtapas(tudo){ const por={}; document.querySelectorAll('[data-ecl]').forEach(i=>{ const o=por[i.dataset.ecl]=por[i.dataset.ecl]||{m:0,t:{}}; if(i.value!==i.dataset.orig) o.m=1; if(i.value) o.t[i.dataset.c]=i.value; });
  const falta=[]; Object.entries(por).forEach(([id,o])=>{ const st=stage(id); if(!st||!(tudo||o.m)) return; clsCampeonato().forEach(c=>{ if(!o.t[c.id]&&clsPresa(st,c)) falta.push(`${c.name} (${st.name})`), o.t[c.id]='C'; }); if(Object.keys(o.t).length) st.clsT=o.t; else delete st.clsT; }); return falta; }

const stagesDaCls = c => S.stages.filter(st=>classesDe(st).some(k=>k.id===c.id));
const clsNome = c => c.prova?`${c.name} (${stage(c.prova)?.name||'prova'})`:c.name;
function usaCls(list){ if(list.length&&!list.some(c=>c.id===V.cls)){ V.cls=list[0].id; V.cat=''; } return list; }

/* ---------- pontuação do windsurf: regras de cada etapa ---------- */
/* Frota conjunta (ex.: Formula Foil e IQFOiL): largam e classificam-se juntas; Formula Foil e IQFOiL por defeito, o resto em st.pont.frotas. Cada classe guarda a sua
   regata, com o mesmo número e a ordem comum em «o»: assim o júri, os prazos e o servidor continuam a trabalhar classe a classe. */
const frotaHabitual = st => { const F=classesDe(st).filter(c=>['foil','iqfoil'].includes(chaveCls(c))).map(c=>c.id), o=S.classes.map(c=>c.id).filter(k=>F.includes(k)); return o.length>1?[o]:[]; };
const frotasDe = st => !st?[]:((st.pont||{}).frotas||frotaHabitual(st));
function frotaDe(st,c){ if(typeof st==='string') st=stage(st); const F=frotasDe(st).find(f=>f.includes(c)); if(!F) return [c];
  const tem=classesDe(st), L=F.filter(k=>tem.some(x=>x.id===k)); return L.length>1&&L.includes(c)?L:[c]; }
const nomeFrota = (st,c) => frotaDe(st,c).map(k=>(cls(k)||{}).name||k).join(' + ');
const entsFrota = (st,c) => frotaDe(st,c).flatMap(k=>S.entries[k]||[]);
const clsDoAtleta = (c,id) => (S.entries[c]||[]).some(e=>e.id===id)?c:(entIdx(id)||[c])[0];
/* As classes da etapa, com as da frota conjunta numa só linha (a primeira dá o id) */
function clsJuntas(st){ const visto=new Set(); return classesDe(st).flatMap(c=>{ if(visto.has(c.id)) return []; const F=frotaDe(st,c.id); F.forEach(k=>visto.add(k));
  return F.length>1?[Object.assign({},cls(F[0]),{name:nomeFrota(st,c.id)})]:[c]; }); }
function usaFrotas(st){ V.cls=frotaDe(st,V.cls)[0]; return usaCls(clsJuntas(st)); }
const catsFrota = (c,st) => { const F=st?frotaDe(st,c):[c], u=[...new Set(F.flatMap(k=>(cls(k)||{}).cats||[]))]; return F.length>1?[...F.map(k=>'@'+k),...u]:u; };
const catNome = k => String(k||'')[0]==='@'?(cls(k.slice(1))||{}).name||'':k;
/* Regatas de uma classe na etapa; na frota conjunta, as das classes juntas pela ordem de chegada comum */
function regatasDe(clsId,stId){ const F=frotaDe(stId,clsId); if(F.length<2) return racesOf(clsId,stId);
  const R=F.map(c=>racesOf(c,stId)), N=[...new Set(R.flat().map(r=>+r.n))].sort((a,b)=>a-b), o=x=>x.o==null?1e9:x.o;
  return N.map(n=>{ const L=R.map(x=>x.find(r=>+r.n===n)).filter(Boolean); return Object.assign({},L[0],{cls:F[0],status:L.every(r=>r.status==='confirmada')?'confirmada':'provisoria',results:L.flatMap(r=>r.results||[]).sort((a,b)=>o(a)-o(b))}); }); }
/* Inscritos na etapa (é o que conta para os pontos de DNF): até à 1.ª regata, os das «Inscrições nas etapas»; ao publicar a 1.ª regata
   a lista fica guardada nela (r.ins), para quem se inscreva mais tarde na época não mudar os pontos desta etapa. Quem tem resultado conta sempre. */
const inscCls = (stId,c) => { const r=racesOf(c,stId).find(x=>x.ins), tem=new Set((S.entries[c]||[]).map(e=>e.id)); return r?r.ins.filter(x=>tem.has(x)):stageList(stId,c).map(e=>e.id); };
const comResultado = (clsId,stId) => new Set(regatasDe(clsId,stId).flatMap(r=>(r.results||[]).map(x=>x.e)).filter(Boolean));
const inscDe = (clsId,stId) => new Set([...frotaDe(stId,clsId).flatMap(c=>inscCls(stId,c)),...comResultado(clsId,stId)]);
function guardaInsc(q){ const a=S.races.find(x=>x.id===q.id); if(a&&a.ins) q.ins=a.ins; else if(!racesOf(q.cls,q.stage).some(x=>x.ins)) q.ins=stageList(q.stage,q.cls).map(e=>e.id); }
/* Longa distância: conta como 2 regatas (decisão do Rui), salvo se a etapa disser 1. Como 2, são duas colunas iguais (a e b), que se descartam uma a uma. */
const ldConta = st => ((st&&st.pont)||{}).ld===1?1:2;
const rotR = r => 'R'+r.n+(r.meia||'');
function regTxt(T){ const n=T.races.length, L=[...new Set(T.races.filter(r=>r.ld).map(r=>'R'+r.n))], dois=T.races.some(r=>r.meia);
  return `${n} regata${n===1?'':'s'}`+(L.length?` (${listaE(L)}: longa distância, conta${L.length>1?'m':''} como ${dois?2:1}${L.length>1?' cada':''})`:''); }
/* Descartes: a lista é a do Sailwave (posição n = descartes com n regatas); mostra-se e escreve-se por limiares. */
const descDe = st => ((st&&st.pont)||{}).desc||S.rules.etapa;
const limiares = L => [1,2,3,4].map(k=>L.findIndex(x=>x>=k)+1).filter(x=>x>0);
const listaDesc = T => Array.from({length:Math.max(15,...T)},(_,i)=>T.filter(x=>x<=i+1).length);
function descResumo(L){ const T=limiares(L); if(!T.length) return 'sem descartes'; const P=[[1,0],...T.map((x,i)=>[x,i+1])].filter((x,i,a)=>!a[i+1]||a[i+1][0]>x[0]);
  return P.map(([de,k],i)=>{ const ate=P[i+1]?P[i+1][0]-1:0; return `${ate===de?de:ate?de+' a '+ate:de+' ou mais'}: ${k}`; }).join(' · '); }
/* Formato por voltas: ordena-se primeiro pelo número de voltas e depois pela ordem de chegada */
const voltasCls = c => !!c&&(c.voltas!=null?!!c.voltas:['fin','foil','iqfoil'].includes(chaveCls(c)));
const porVoltas = (st,c) => frotaDe(st,c).some(k=>voltasCls(cls(k)));
/* Chegadas de uma regata (L = linhas pela ordem da folha, vt = voltas da regata; x.v só existe em quem fez menos) → [{x,lugar,tie,v}].
   Empate: «tie» liga a linha à anterior da folha. Se a anterior foi desclassificada ou fez outras voltas, o empate deixa de existir. */
function ordemChegada(L,vt){ let g=0; const f=[]; vt=+vt||0;
  (L||[]).forEach(x=>{ if(!x.tie) g++; if((!x.code||FIN_CODES.has(x.code))&&!(vt&&x.v===0)) f.push({x,g,v:vt?(x.v==null?vt:Math.min(x.v,vt)):0}); });
  if(vt) f.sort((a,b)=>b.v-a.v);
  f.forEach((a,i)=>{ a.tie=i>0&&f[i-1].g===a.g&&f[i-1].v===a.v; a.lugar=a.tie?f[i-1].lugar:i+1; }); return f; }
/* Pontos de quem chegou com penalização. PRP = penalização pós-regata: 30% do DNF, no máximo metade da diferença até ao DNF. */
const finPontos = (x,lugar,dnf) => x.code==='PRP'?dec1(lugar+Math.min(dec1(.3*dnf),Math.floor((dnf-lugar)*5+1e-9)/10)):FIN_CODES.has(x.code)?Math.min(dec1(lugar+penPontos(x,dnf)),dnf):lugar;

/* ---------- motor de pontuação (Apêndice A) ----------
   inscritos=true (etapas): DNF, DNS, OCS, DSQ… = inscritos na classe + 1 (na frota conjunta, inscritos nas classes juntas + 1). */
const PEN_RACE=new Set(['DNF','DNS','OCS','UFD','BFD','DSQ','RET','DNE','DGM']), FIN_CODES=new Set(['SCP','ZFP','PRP']), NO_DISC=new Set(['DNE','DGM']);
function discardsFor(list,n){ if(!n||!list||!list.length) return 0; return list[Math.min(n,list.length)-1]||0; }
/* SCP/ZFP (RRV 2025-2028, 44.3(c)): soma aos pontos a % indicada (por defeito 20%) da pontuação de DNF, arredondada à décima (0,05 para cima); nunca pior que DNF */
const scpPct = x => { const v=parseFloat(String(x?.pct??'').replace(',','.')); return x?.code==='SCP'&&v>0&&v<=100?v:20; };
const dec1 = v => Math.floor(v*10+0.5+1e-9)/10;
const penPontos = (x,dnf) => dec1(scpPct(x)/100*dnf);
function scoreSeries(entries,races,discList,porEtapa=false,inscritos=false){
  const N=entries.length, ids=new Set(entries), T={}, redress=[];
  entries.forEach(e=>T[e]={id:e,pts:[],codes:[],vlt:[]});
  /* Ranking (porEtapa): quem não tem nenhum resultado numa etapa leva DNC = atletas do ranking + 1;
     quem tem pelo menos 1 resultado na etapa e falha/não termina uma regata leva DNF = atletas da etapa + 1. */
  const naEtapa={};
  if(porEtapa) races.forEach(r=>{ const set=naEtapa[r.stage]||(naEtapa[r.stage]=new Set()); (r.results||[]).forEach(x=>{ if(ids.has(x.e)&&x.code!=='DNC') set.add(x.e); }); });
  races.forEach((r,ri)=>{
    const P=porEtapa?naEtapa[r.stage]:null;
    const res=(r.results||[]).filter(x=>ids.has(x.e)&&(!P||P.has(x.e)));
    const boats=inscritos?N:P?P.size:new Set(res.filter(x=>x.code!=='DNC').map(x=>x.e)).size;
    const got={}; let place=0,i=0; const fin=ordemChegada(res,r.vt);
    while(i<fin.length){ let j=i+1; while(j<fin.length&&fin[j].tie) j++;
      const avg=(place+1+place+(j-i))/2;
      for(let k=i;k<j;k++){ const x=fin[k].x; if(got[x.e]) continue; got[x.e]={p:finPontos(x,avg,boats+1),c:x.code||'',v:+r.vt&&fin[k].v<+r.vt?fin[k].v:null}; }
      place+=j-i; i=j; }
    for(const x of res){ if(got[x.e]) continue;
      if(x.code==='DNC') got[x.e]=P&&!inscritos?{p:boats+1,c:'DNF'}:{p:N+1,c:'DNC'};
      else if(x.code==='RDG') got[x.e]={p:+x.pts||N+1,c:'RDG'};
      else if(x.code==='RDGa'||x.code==='RDGb'){ got[x.e]={p:null,c:x.code}; redress.push([x.e,ri,x.code]); }
      else got[x.e]={p:boats+1,c:x.code||'DNF'}; }
    for(const e of entries){ const g=got[e]||(P&&P.has(e)?{p:boats+1,c:'DNF'}:{p:N+1,c:'DNC'}); T[e].pts.push(g.p); T[e].codes.push(g.c); T[e].vlt.push(g.v==null?null:g.v); }
  });
  for(const [e,ri,c] of redress){ const t=T[e], pool=t.pts.filter((p,i)=>i!==ri&&p!=null&&!(races[i].meia&&races[i].id===races[ri].id)&&(c==='RDGa'||i<ri));
    t.pts[ri]=pool.length?Math.round(10*pool.reduce((a,b)=>a+b,0)/pool.length)/10:N+1; }
  const nd=discardsFor(discList,races.length);
  const rows=Object.values(T).map(t=>{ const idx=t.pts.map((p,i)=>i).filter(i=>!NO_DISC.has(t.codes[i])).sort((a,b)=>t.pts[b]-t.pts[a]||a-b);
    const ds=new Set(idx.slice(0,nd)); t.disc=t.pts.map((p,i)=>ds.has(i));
    t.total=t.pts.reduce((a,b)=>a+b,0); t.nett=t.pts.reduce((a,p,i)=>a+(ds.has(i)?0:p),0);
    t.kept=t.pts.filter((p,i)=>!ds.has(i)).sort((a,b)=>a-b); return t; });
  /* Windsurf (Apêndice B, A8): 1.º os resultados descartados, do melhor para o pior; 2.º todos os resultados, incluindo os descartados,
     do melhor para o pior; 3.º a última regata, a penúltima… Nas outras contas fica o Apêndice A. */
  const asc=L=>L.slice().sort((x,y)=>x-y), dif=(x,y)=>{ for(let i=0;i<Math.min(x.length,y.length);i++) if(Math.abs(x[i]-y[i])>1e-9) return x[i]-y[i]; return 0; };
  if(inscritos) rows.forEach(t=>{ t.fora=asc(t.pts.filter((p,i)=>t.disc[i])); t.kept=asc(t.pts); });
  const cmp=(a,b)=>{ if(Math.abs(a.nett-b.nett)>1e-9) return a.nett-b.nett;
    if(inscritos){ const d=dif(a.fora,b.fora); if(d) return d; }
    for(let i=0;i<Math.min(a.kept.length,b.kept.length);i++) if(a.kept[i]!==b.kept[i]) return a.kept[i]-b.kept[i];
    for(let i=a.pts.length-1;i>=0;i--) if(a.pts[i]!==b.pts[i]) return a.pts[i]-b.pts[i]; return 0; };
  rows.sort(cmp); rows.forEach((r,i)=>r.rank=(i&&cmp(rows[i-1],r)===0)?rows[i-1].rank:i+1);
  return {rows,discards:nd};
}
const stageOrder = id => S.stages.findIndex(s=>s.id===id);
function racesOf(clsId, stageId){
  return S.races.filter(r=>r.cls===clsId && (!stageId||r.stage===stageId)).sort((a,b)=>stageOrder(a.stage)-stageOrder(b.stage)||a.n-b.n);
}
function raceLabel(r){ if(r.prova) return stage(r.stage)?.code||stage(r.stage)?.name||''; if(!pontua(stage(r.stage))) return (stage(r.stage)?.code||'')+String(r.n).padStart(2,'0'); const all=racesOf(r.cls).filter(x=>pontua(stage(x.stage))); const i=all.findIndex(x=>x.id===r.id); return (stage(r.stage)?.code||'')+String(i+1).padStart(2,'0'); }
function entriesWithResult(rs){ const s=new Set(); rs.forEach(r=>r.results.forEach(x=>{ if(x.e&&x.code!=='DNC') s.add(x.e); })); return s; }
function etapaTable(clsId, stageId, grupo){
  if(cruDe(clsId)) return CRU.etapa(stageId,grupo);
  const st=stage(stageId), rs=regatasDe(clsId,stageId); if(!rs.length) return null;
  const ids=inscDe(clsId,stageId);
  const R=ldConta(st)===2?rs.flatMap(r=>r.ld?[Object.assign({},r,{meia:'a'}),Object.assign({},r,{meia:'b'})]:[r]):rs;
  return {races:R, frota:frotaDe(stageId,clsId), ...scoreSeries([...ids], R, descDe(st), true, true)};
}
const entryById = (clsId,id) => (S.entries[clsId]||[]).find(e=>e.id===id) || (entIdx(id)||[])[1] || {name:'?',sail:'',club:'',cats:[]};

/* ---------- estado da sessão ---------- */
const V = {route:'inicio', cls:(S.classes[0]||{}).id, cat:'', stage:null, hseason:0, hcls:null, role:'public', club:null, sec:'chegadas', editor:null, msg:null};
const CAP = {user:null, artifact:null, assets:null, sample:null, me:null, names:{}};
function stageStatus(st){ const rs=S.races.filter(r=>r.stage===st.id); if(!rs.length) return st.imported?'b-none':'b-none';
  return rs.every(r=>r.status==='confirmada')?'b-conf':'b-prov'; }
function stageStatusTxt(st){ const rs=S.races.filter(r=>r.stage===st.id); if(!rs.length) return st.note||'Por realizar';
  return rs.every(r=>r.status==='confirmada')?'Confirmada':'Provisória'; }
V.stage = ((S.stages.find(s=>S.races.some(r=>r.stage===s.id))||S.stages[0])||{}).id;

/* ---------- vistas públicas ---------- */
function header(){
  const items=[['inicio','Início'],['etapas','Etapas'],['documentos','Documentos'],['historico','Histórico']];
  if(V.role!=='public'||CAP.gas) items.push(['clubes','A minha conta']);
  return `${window.APPM&&APPM.troca?APPM.troca():''}<header class="top"><div class="wrap"><a class="home" href="#inicio" title="Página inicial" onclick="if((location.hash||'#inicio')==='#inicio')window.scrollTo(0,0)"><img src="${S.logo||LOGO_AFWP}" alt="AFWP"><div class="brand">${NOME_CAMP}<small>${ASSOC}</small></div></a>
  <nav>${items.map(([h,t])=>`<a href="#${h}" ${V.route===h?'aria-current="page"':''}>${t}</a>`).join('')}${window.APPM&&APPM.botao?APPM.botao():''}</nav>${CAP.gas&&CAP.code&&V.role!=='public'?`<div class="sess"><span>${esc(CAP.me||'')}</span>${['admin','club','coach','juiz','athlete'].includes(V.role)?'<button type="button" data-act="contau">Dados da conta</button>':''}<button type="button" data-act="gassair">Terminar sessão</button></div>`:''}</div></header>`;
}
/* Clubes que podem organizar sem estarem na lista do servidor (nenhum). */
const MAP={clubs:{}};
/* Mapa de Portugal: distritos, Madeira e Açores (Natural Earth, domínio público; feito por ferramentas/mapa.py).
   b = oeste, este, sul, norte; ZONA diz onde cada região é desenhada no mapa de 400 x 628. */
const GEO={"cont":{"b":[-9.95,-5.95,36.72,42.35],"c":0.7712358813700451,"s":129.66201705029235,"W":400,"H":730,"d":[{"n":"Évora","p":"M272.4 464.7L268 468.4L267.8 468.9L266.9 470.6L266.6 471.5L265.9 476L265.7 478.9L265.8 480.3L265.9 481.3L266.4 482.1L267.1 482.5L267.6 482.9L268 483.9L267.4 485.7L263.2 491.9L261.4 498.4L260.4 500L261.6 501.7L261.5 503.2L260.5 504.6L259.1 506.2L260.4 506.9L263.3 509L273.9 522.9L274.3 523.6L274.9 525.3L275.4 526.1L276.1 526.9L277.8 528.2L278.3 528.8L282.3 539.3L283.3 540.2L282.8 540.4L282.2 540.9L281.3 541.3L279.8 541.1L278.6 540.3L277.7 539.4L276.8 537.5L276.5 536.6L275.4 533.9L275.3 533L275 532.1L274.4 531.4L271.8 530.2L269.8 528.1L269.3 527.2L269.2 526.3L268.9 525.3L268.5 524.4L268 523.7L267.6 523.1L267.4 522.7L267.3 522L267.2 521.7L266.9 521.1L266.2 521L265.4 521.1L262.8 522.2L262.2 522.2L261.4 522.5L258.1 524.2L255 525.2L254.8 526L254.7 526.9L254.3 528.1L253.6 529.3L252.6 530.1L252.2 530.7L250.6 531.5L250.4 532L247.5 533.5L245.9 535.3L244.6 537.5L244.4 538.3L243.3 538.6L238.8 538.4L236.6 537.7L234.6 537.3L228.1 537.1L226.6 536.7L220.3 533L217.7 532L212.6 531.5L204.1 527.6L201.9 524.8L199 523.6L198.1 523.4L197 523.3L194.7 524.5L193.9 524.4L193 524.2L192 523.4L190.7 522.1L190.2 521.8L188.8 521.6L186.6 521.8L179.2 521.7L178.8 522.9L175 519.9L173.1 519.2L172.3 519.2L171.3 519L170.4 518.7L168.3 517.5L167 516.3L164.8 515.5L164.2 515.1L164.2 514.2L165.8 511.2L166.1 508.9L165.6 507.9L164.9 507.3L163.5 506.7L163 506L163 505.3L163.4 504.8L163.4 504.1L162.1 500.5L162 499.7L161.9 499.3L161.9 499.2L161.9 499.1L161.4 498.4L160.1 497L158.1 494.6L157.3 494.1L155.4 494.6L153.1 496.1L151.7 496.6L148.8 496.7L147.6 496.2L146.7 495.6L146.1 495L145.8 494.3L145.1 493.8L144.1 493.7L143.7 494.2L143.9 494.8L144.1 495.6L144 496.3L143.3 496.7L140.9 495.9L138 495.4L134.1 493.1L131.2 492.7L130.6 489.5L130.3 488.5L129.9 487.7L129.8 486.5L129.8 485.4L133.5 480.7L141.8 474.8L143.4 472.8L144.2 471.6L144.4 470L144.3 469.1L145.4 467.1L145.1 465.8L144.5 465.4L140.3 464.6L145.1 460.5L149.6 459.6L150.6 458.8L152.7 456.7L153.7 456.4L154.8 456.6L155.6 456.3L156.2 456L156.6 455.5L157.1 454.8L157.3 454.1L157.5 453.5L158.2 453.4L159.9 454.1L161.2 454.2L162.4 453.7L163.3 453.7L163.9 453.9L164.5 453.5L164.7 452.9L165.1 452.3L165.7 452.3L166.4 452.9L169.1 455.7L170 456.4L173.1 457.1L174.2 457.5L174.8 458.1L175.2 458.9L175.3 459.7L175.7 460.2L176.2 460.3L176.7 460.1L177.2 460.5L177.8 462.1L178.2 462.7L179.8 463.6L181.6 461.9L182.1 460.1L181.9 459L181.3 458.3L180.5 457.9L179.7 457.8L178.1 456L177.4 454.9L177.5 453.9L178 451.7L177.5 450.7L177.1 450.3L175.9 450.1L170.7 447.7L170 447.2L169.2 446.6L169 445.5L169.3 444.7L169.9 444L170.5 443.2L170.9 442L171.1 440.7L171.2 438.6L171.5 437.4L172 436.6L172.5 436.4L173.8 436.4L174.4 435.9L175.3 434.3L177.3 432.4L178.9 431.8L179.7 431.3L180.4 431.1L183.2 430.9L184.7 431.5L184.7 432.2L184.4 433L184.1 434.7L184.5 436.5L185.2 437.2L185.8 437L186 436.3L186 435.4L186.2 434.8L186.3 434.5L186.4 434.4L186.5 434.3L187.6 433.8L189.2 433.6L190.1 433.9L190.6 434.1L190.7 434.3L192.9 436.7L193.1 437.8L193.2 439.7L193.1 441.2L193.5 441.4L195.9 441.8L196.8 441.6L197.6 441.1L198.3 440.5L198.9 439.8L200.5 438.6L202.7 438.2L203.8 439.1L208.3 445.4L211.2 447.3L212.2 447.5L213.3 447.5L214.2 447.4L216.3 447.5L219.5 446.3L220.5 445.2L222.1 443.2L222.9 443.3L224.4 444.3L225.2 444.5L226.2 444L227.2 443.9L228.2 444.1L230.4 445L231.2 444.8L231.7 444.6L232.1 444.1L232.6 443.2L233.3 442.2L234.8 441L236.2 440.5L238.3 440.1L239.8 439.4L240.7 438.8L241.1 437.9L241.1 437L240.8 436.3L240.1 435.3L241.4 434.4L241.9 434.4L242.2 434.3L242.3 434.3L242.8 435.5L246.8 437.2L248.4 438.8L249 440.1L249.3 442.4L249.5 443.1L249.6 444.5L251.8 446.5L252.6 449.1L252.8 450.8L254.2 452.9L253.7 454.9L254.4 455.9L255.7 458.4L256.6 459.2L258.1 460.1L259.9 460.1L260.3 460.3L261.8 459.8L263.8 457.6L266 455.8L268.9 454.8L270.7 454.7L272 455.2L273.2 456.1L273.5 457L273.6 458.7L273.4 459.6L271.9 461.9L271.7 462.6L271.6 463.8L272.4 464.6Z","l":[209.7,485.3]},{"n":"Portalegre","p":"M284.5 456.8L279.9 457.8L278.9 458.6L278.4 459.9L277 461.5L275.4 462.9L273.8 463.5L272.4 464.7L272.4 464.6L271.6 463.8L271.7 462.6L271.9 461.9L273.4 459.6L273.6 458.7L273.5 457L273.2 456.1L272 455.2L270.7 454.7L268.9 454.8L266 455.8L263.8 457.6L261.8 459.8L260.3 460.3L259.9 460.1L258.1 460.1L256.6 459.2L255.7 458.4L254.4 455.9L253.7 454.9L254.2 452.9L252.8 450.8L252.6 449.1L251.8 446.5L249.6 444.5L249.5 443.1L249.3 442.4L249 440.1L248.4 438.8L246.8 437.2L242.8 435.5L242.3 434.3L242.2 434.3L241.9 434.4L241.4 434.4L240.1 435.3L240.8 436.3L241.1 437L241.1 437.9L240.7 438.8L239.8 439.4L238.3 440.1L236.2 440.5L234.8 441L233.3 442.2L232.6 443.2L232.1 444.1L231.7 444.6L231.2 444.8L230.4 445L228.2 444.1L227.2 443.9L226.2 444L225.2 444.5L224.4 444.3L222.9 443.3L222.1 443.2L220.5 445.2L219.5 446.3L216.3 447.5L214.2 447.4L213.3 447.5L212.2 447.5L211.2 447.3L208.3 445.4L203.8 439.1L202.7 438.2L200.5 438.6L198.9 439.8L198.3 440.5L197.6 441.1L196.8 441.6L195.9 441.8L193.5 441.4L193.1 441.2L193.2 439.7L193.1 437.8L192.9 436.7L190.7 434.3L190.6 434.1L190.1 433.9L189.2 433.6L187.6 433.8L186.5 434.3L186.4 434.4L186.3 434.5L186.2 434.8L186 435.4L186 436.3L185.8 437L185.2 437.2L184.5 436.5L184.1 434.7L184.4 433L184.7 432.2L184.7 431.5L183.2 430.9L180.4 431.1L179.7 431.3L178.9 431.8L177.3 432.4L175.3 434.3L170.9 432.8L169.5 431.6L169.3 430.7L169 429.7L168.3 428.3L167.2 427.3L166.6 426.3L166.2 425.3L165.9 424L165 423.1L163.9 422.4L161.6 421.3L161.6 419.2L164.5 414.5L165.9 413.1L171.4 409.1L177.3 403.6L179.7 401.7L180.8 398.9L182.1 397.7L183.1 397.4L185 397.8L186.5 397.4L187.2 396.7L187.6 396.2L188 395.5L190.4 392.7L191.8 390.4L192.3 389.4L192.6 387.7L193.3 387.1L198.1 383.8L200.1 380.6L200 379.8L199.5 378.9L197.9 377.7L194 373.6L196.1 367.9L198.2 364.8L200 363.1L201.3 362.6L203.2 363.1L207.3 365.4L208.7 366.7L208.8 366.9L209.3 366.6L209.8 366.3L211.7 363.9L212.4 363.4L214.5 362.1L216 360.6L217.4 358.5L219 356.8L221 356L221.6 355.1L222.6 353.1L223.8 351L225.5 349.7L227.7 349.9L229.4 350.8L231.1 351.1L233.4 349.3L234.7 348L236.4 346.9L238.4 346.1L239.4 346.5L239.4 346.6L240.2 348.4L243.4 357.4L245.2 359L248.2 363L249.9 364.6L253.2 366.4L254.1 367.5L255.1 370.4L256.6 371.6L258.7 372.6L262.9 373.8L263.6 375.1L263.6 377.8L263.1 380.8L262.3 382.7L261.8 384.5L261.9 387.4L262.3 390.1L263.1 391.6L265 393.1L269.9 399.3L268.6 401.6L268.4 404.4L269.2 407L270.6 409L273.1 410.4L275.8 411.1L278.2 412.2L279.4 414.7L279.2 416L278.1 418.6L278.3 419.7L279.3 420.7L280.7 421.5L282.3 421.7L283.5 421.3L285.9 419.8L288.5 419.5L291.1 420.2L293.4 421.8L295 423.4L296.4 425.7L297.1 428.3L296.4 430.5L297.5 431.4L297.7 432.6L297.1 433.9L296.1 435.2L292.8 441.8L290.5 444.9L288.4 446.7L289.8 449.3L289.3 451.3L289.4 453.1L288.6 453.7L287.3 454.7L286.1 456Z","l":[231.9,409.3]},{"n":"Viana do Castelo","p":"M172.8 25.5L173.7 26.7L174.6 28.7L174.3 34.3L174.6 36.4L175.9 37.3L177.4 36.9L179.2 36.1L181.2 35.9L183.2 36.7L184.7 38.1L185.5 40.1L185.3 42.3L184.2 44L182.6 45.3L179.7 47.1L176.8 49.9L172.9 55.4L172 57.7L171.8 60.2L173 62.5L176.5 63.8L177.3 64.9L177.5 66.6L177.1 69.7L177 69.7L176.6 69.8L175.4 69.8L165.9 74.9L163.5 75.7L154.7 76.1L153.2 76.5L151.8 77L151.1 77.5L149.3 78.9L147.6 79.6L146.8 79.6L146 79.4L145.2 79.6L144.7 79.9L143.9 80.8L143.6 81.7L143.4 82.7L143.2 84.7L143 85.7L142.7 86.5L141.8 87.4L141.3 88.3L141.1 89L141.6 90.5L139.8 93.5L139.1 93.4L138.2 93.2L137.1 92.6L135.1 92.2L132.1 91.2L131.3 90.6L130.8 91L130.5 91.5L129.7 92.2L128.9 92.4L123.7 92.6L116.4 95.2L115.5 95.3L113.5 95L113 94.9L113 93.3L112.1 91L111.9 88L112.3 86.5L114.5 85.7L120.7 84.7L122.4 83.9L124 82.7L125.4 81.4L114.3 84.7L112 85L110.7 84.8L108.9 83.7L107 79.5L107 75.8L107.8 69.9L107.1 66.3L107.5 64.9L108.2 63.6L115.3 57.9L118.7 54.2L119.9 49.4L121 48.6L123.3 47.5L125.9 46.7L127.9 45.4L128.7 44.1L129.7 41.3L130.6 40L132.3 38.8L134.1 38.4L137.7 38.3L139.6 37.6L143 35.3L144.9 34.6L160.3 32.2L162 31.3L164.6 29.1L165.5 28.5L166.2 28.3L167.9 28.3L169.8 27.5Z","l":[143.9,60.8]},{"n":"Castelo Branco","p":"M300.8 271.6L299.5 271.9L295.2 274.7L293.4 275.5L292.5 276.7L291.5 279.7L290.7 281.2L291.5 283.1L292.2 287.5L293.4 289.3L294.6 289.6L297.3 290L298.4 290.4L299.4 291.4L300.8 293.5L303 296.3L307 303.5L305.3 306.4L304.8 307.8L305 309.2L304.6 310.3L304 313.5L303.7 314L302.8 314.8L302.5 315.3L302.5 316.1L302.8 317.4L302.8 318L302.7 319.2L302.6 321.4L302.2 322.6L299.7 326.4L298.8 326.9L296.5 327.9L295.7 328.6L295 330.3L295.1 331.7L295.5 332.9L295.7 334L295.3 335.2L294.1 337.3L293.7 338.6L293.6 339.8L293.9 340.6L294 341.6L292.9 344.4L291.4 345L276.7 346.8L273.6 346.7L271.4 345.4L269.7 345.9L265.7 345.8L263.9 346.2L262.2 346.9L260.9 347.3L239.3 346.2L239.4 346.6L239.4 346.5L238.4 346.1L236.4 346.9L234.7 348L233.4 349.3L231.1 351.1L229.4 350.8L227.7 349.9L225.5 349.7L223.8 351L222.6 353.1L221.6 355.1L221 356L219 356.8L217.4 358.5L216 360.6L214.5 362.1L213.6 360.9L212.9 358.6L212.5 357.6L210.4 354.4L208.3 351.9L206.5 350.8L205 349.5L203 348.8L201.7 348.7L200.7 348.4L200 348L199.7 346.9L199.9 344.9L199.8 342.9L199.6 342L199.6 341L199.4 340.1L199.1 339.3L198.5 338.7L196 338.7L192.9 337.5L190.8 337.9L190.3 338.9L189.1 345.5L188.4 346.8L187.9 348.5L188 349.9L188.7 351.9L188.8 352.7L188.8 353.4L186.7 354.2L183.2 354.6L181.1 354.5L178.5 352.7L173 350.5L172.1 348.9L171.7 344.2L171.7 341.8L172.4 340.6L172.2 338.2L172.3 337.6L172.2 336.9L172.1 336.3L171.8 335.5L171.1 334.8L170 334.3L168.7 334L167.7 333.3L167.1 331.3L166.6 329.9L166.6 329.2L167.3 328.1L168 327.6L168 326.8L167.9 326.1L168.5 325.4L169 324.8L173.5 323.4L174.4 323.6L175 323.1L175.8 321.9L176.7 320.9L177.7 320.5L178.5 320.3L179.4 319.7L180.4 318.8L182.4 314.9L184 313.3L184.2 312.5L184.9 312L185.4 311.8L186.8 311.6L187.8 310.3L190.1 309.7L191.8 309.8L192.1 309.3L192.3 308.6L192.4 307.9L192.9 307.7L194.4 307.6L194.9 307L195.4 306.8L196.3 306.5L197 306.6L197.6 306.8L198 307.1L198.5 306.7L199.8 304.8L200.6 304.3L201.3 304.2L203.3 304.1L204.2 303.5L204.4 302.8L203.9 301L204.3 299.9L205.5 298.6L207.9 297.4L209.3 297.2L210.5 297.2L211.4 297.4L212.3 297.8L214.3 299.4L214.6 296.8L214.4 294.7L214.9 293.9L215.4 293.6L215.9 293.7L216 294.1L216.4 294.6L217.1 294.8L218.1 294.7L220.1 293.3L221 292.5L221.4 291.8L221.4 291L221.4 290.3L221.3 289.4L220.8 288.1L218.1 286.2L216.4 284.1L215.4 283.2L214.8 282.3L214.3 280.7L214.6 279.7L216.8 274.6L218.7 273.8L220.4 273.6L221.6 273L225.4 270.3L228.1 269.1L230.7 267.5L232.9 265.2L234.8 262.3L237.3 263.3L240.7 262.6L241.6 261.8L242.3 260.9L243.1 259.1L243.2 258.2L244.6 255.9L249.6 251.1L253.6 254.3L255.9 255.1L257 254.9L260.2 254.1L262.4 251.6L263.2 251.5L264.2 251.2L265.9 251L266.7 251L267.9 251.6L267 259.3L265.8 262.7L265 263.7L264.1 264.6L263.1 266L262.9 267L263 267.7L263.3 268.1L264 268.5L264.7 268.6L265.7 269L267.8 269.5L270.3 270.1L274.8 268.4L279.6 268.4L280.9 267.9L281.6 267.2L281.8 266.3L282.3 265.2L282.9 264.3L284 263.3L284.6 263.5L285.2 264.1L285.6 265L286.6 266.8L287.5 267.6L289.7 268L292 267.9L293.6 267.5L294.7 267.6L295.3 267.7L297.8 268.9L299.3 270L300.3 271.1L300.8 271.6Z","l":[244.1,310.5]},{"n":"Guarda","p":"M307.5 268.5L307.5 269.5L307.2 270.3L305.4 271.6L303.4 271.7L301.5 271.5L300.8 271.6L300.3 271.1L299.3 270L297.8 268.9L295.3 267.7L294.7 267.6L293.6 267.5L292 267.9L289.7 268L287.5 267.6L286.6 266.8L285.6 265L285.2 264.1L284.6 263.5L284 263.3L282.9 264.3L282.3 265.2L281.8 266.3L281.6 267.2L280.9 267.9L279.6 268.4L274.8 268.4L270.3 270.1L267.8 269.5L265.7 269L264.7 268.6L264 268.5L263.3 268.1L263 267.7L262.9 267L263.1 266L264.1 264.6L265 263.7L265.8 262.7L267 259.3L267.9 251.6L266.7 251L265.9 251L264.2 251.2L263.2 251.5L262.4 251.6L260.2 254.1L257 254.9L255.9 255.1L253.6 254.3L249.6 251.1L244.6 255.9L243.2 258.2L243.1 259.1L242.3 260.9L241.6 261.8L240.7 262.6L237.3 263.3L234.8 262.3L232.9 265.2L230.7 267.5L228.1 269.1L225.4 270.3L221.6 273L220.4 273.6L218.7 273.8L216.8 274.6L215.3 272.4L212.5 270.8L213.7 268.3L214.2 266.2L214.9 264.9L215.7 263.9L218 262.3L218.3 261.4L217.9 260.7L216.5 259.4L215.8 258.4L215 253.7L215.1 252.6L214.5 252L212.8 251.6L211.9 251.1L211.2 249.8L211.5 248.9L212.2 248.3L213.1 247.9L213.9 247.5L214.5 246.7L214.9 245.5L214.8 244.5L214.2 243.6L213.6 243.1L212.5 240.2L213.5 239.2L216.5 238.7L217.6 238.4L220.2 236.5L223.2 235.5L226.3 233.2L230.6 231.6L237.2 230.5L236.8 227.8L239.2 220.7L240.5 219.1L241 215.8L239.3 213.6L237.1 212.1L236.1 210.2L237.2 208.8L237.4 208.1L237.4 207.2L237.1 206.3L236.6 205.5L234.1 203.5L233.3 202.5L233.1 201.6L233.5 200.7L234.6 199.2L235.7 197.1L236.8 193.6L237.3 193L238 192.3L239.2 191.7L241.7 191.9L242.7 192.3L244.2 193.4L247.5 197L248.1 197.5L248.8 198.4L250.4 198.4L251.5 197L253.7 191.8L253.8 190.4L253.5 189.1L253.1 188.4L252.7 185.8L253.9 185.1L257.7 186L260.9 183.1L261.7 180.9L261.8 179.5L261.6 178.5L261.1 177.7L260.2 177.3L259.3 176.8L258.4 176L257.7 174.5L257.6 173.8L257.9 173.2L260.4 173.4L261.6 172.5L261.2 169L261.5 166.6L262.4 162.8L264.9 154.4L272.8 153.7L276 154.7L278 154.6L278.9 153.3L282.7 150.6L283.7 150.1L282.8 152.9L282.4 153.7L282.8 154.3L283.4 154.8L284 155.2L284.8 155.3L285.7 155.7L285.7 156.6L285.2 157.8L285.1 159L285.6 160.7L286.4 162.4L287.5 163.8L296.3 168.2L300.5 168.4L302.2 168.8L302.3 168.8L302.2 168.8L301.8 171.3L300.8 173L301 174.6L301.9 176.1L305.1 179.4L306.5 181.7L308.6 186.9L309.5 189.7L310.3 190.7L311.8 191.1L312.9 191.9L313.4 193.6L313 195.2L311.3 195.8L311.2 199L311.3 199.9L311.6 201.3L311.5 202L311.3 202.7L311.1 204L311.1 206.5L311.3 208.3L312.6 212.6L313.4 216.9L313.6 219.2L313.6 220.8L312.9 223L310.6 227.2L310 229.2L310.2 231.5L311 232.8L312.1 234L313.2 235.7L313.7 238L313.5 239.5L311.1 242.8L309.3 247.4L309.9 251.6L312.2 255.4L315.6 258.5L313.8 261.6L312.9 262.5L308.6 265.7L308 266.4L307.6 267.4Z","l":[271.7,220.6]},{"n":"Bragança","p":"M346.8 135.8L345.4 136.8L339.6 139.3L338.7 139.9L332.1 140L330.3 140.3L329.2 141.6L325.6 146.9L324.9 148.8L324.3 149.8L320.8 152.8L319.5 154.4L319.1 155.4L319.3 158.6L318.5 160.9L314.6 166.7L313.2 168L310.5 168.3L304.3 167.8L302.3 168.8L302.2 168.8L300.5 168.4L296.3 168.2L287.5 163.8L286.4 162.4L285.6 160.7L285.1 159L285.2 157.8L285.7 156.6L285.7 155.7L284.8 155.3L284 155.2L283.4 154.8L282.8 154.3L282.4 153.7L282.8 152.9L283.7 150.1L282.7 150.6L278.9 153.3L278 154.6L276 154.7L272.8 153.7L264.9 154.4L262.4 154.6L259 153.5L257.8 152.4L254.8 148.1L253.3 147.1L251.8 147L252.4 145.3L252.6 144.7L253 143.9L253.9 143.5L255.3 143.3L255.7 143.1L255.5 142.4L255.5 141.6L255.5 140.5L256 138.8L256.9 137.6L257.8 136.5L258.1 136L257.9 135.2L258.1 133.9L259.8 132L263.3 130.9L260.9 129.5L260 128.5L259.4 126.8L258.8 124.1L258.8 117.7L262.1 115.3L263 115L263.8 114.5L264.7 113.4L265.4 111.3L266.6 109.1L267.5 108L268.5 107.6L269.4 107.6L270.3 107.3L271 107L271.4 106.3L271.2 105.5L270.8 104.6L270.3 103.8L269.8 102.9L269.5 101.8L269.3 100.1L269.7 96.7L273 85.9L275.5 80.7L276.4 79.9L276.9 79.6L277.5 78.9L277.7 78.1L277.7 76.3L277.6 75.3L275.8 72.8L274.9 70.5L274.6 69.2L274.4 66.9L274.6 64.3L274.8 63L274.3 60.4L274.1 59.8L275.2 58.2L275.4 56.1L274.8 51.9L275 50.1L275.7 49.3L277.3 48.2L279 47.2L280.5 47L283.7 49L286.7 51.5L289.9 52.9L293.4 51.4L295.8 49.7L296.7 50.2L298 50.9L300.5 52.7L303.3 53.3L309.5 52.8L311.9 51.4L312.5 47.5L315.6 48L319.2 53.5L322.2 54.3L329.3 54.1L332.7 53L334.1 50.3L336.5 51.3L337.8 52.8L338.2 55L337.4 60.6L338.2 61.5L340 61.7L342.6 62.6L341.4 65L339 75.6L338.6 76.8L337.8 77.9L337.3 79.1L337.6 80.3L338.2 81.4L338.7 82.6L339 85L339.5 87.5L340.8 89.6L343.7 90.6L344.7 90.4L346.2 89.6L347.6 88.7L348.2 87.9L348.9 87.3L350.3 87.4L358.4 89L363.3 90.7L367.8 93.6L372 97.9L373.4 99.8L374.4 101.1L369.6 107.9L367 110.6L366.4 111.9L366.5 112.9L366.8 113.8L366.7 114.7L362.9 120.6L362.9 121.8L359.8 122L358.4 122.5L357.1 123.5L357.4 123.6L357.4 124.4L357.3 125.4L357.1 126.1L356.7 126.2L355.5 126L355 126.1L351.9 131.1L348.7 134.3Z","l":[308.4,108.0]},{"n":"Vila Real","p":"M190 69.2L190.1 69.2L193.4 65.9L194.4 64.3L195.6 63.1L197.1 62.4L198.7 62.7L200.5 62.6L201.5 60.9L202 58.8L202.4 57.3L204.4 56.6L204.7 60.1L205.3 63.8L208.5 63.8L209.2 63L209.6 62.2L210 61.5L211.1 61.2L213.8 61.3L220 59.9L222.8 58.4L224.4 58.8L227.1 60.8L228.9 61.6L234.3 61.8L232.7 65.9L232.8 67.1L234.4 68L236.2 68.2L238.3 67.9L240.3 67.2L241.8 66.1L242.4 65.2L242.5 64.3L242.7 63.5L243.4 62.9L244.2 62.9L245.7 63.9L246.7 64L248.1 64.5L249.3 66.2L250.3 68.5L250.7 70.5L252 69.4L254.5 66.8L255.8 65.9L257.3 65.6L260.9 65.7L262.8 65.4L269.9 63.1L273.1 61.1L274.1 59.8L274.3 60.4L274.8 63L274.6 64.3L274.4 66.9L274.6 69.2L274.9 70.5L275.8 72.8L277.6 75.3L277.7 76.3L277.7 78.1L277.5 78.9L276.9 79.6L276.4 79.9L275.5 80.7L273 85.9L269.7 96.7L269.3 100.1L269.5 101.8L269.8 102.9L270.3 103.8L270.8 104.6L271.2 105.5L271.4 106.3L271 107L270.3 107.3L269.4 107.6L268.5 107.6L267.5 108L266.6 109.1L265.4 111.3L264.7 113.4L263.8 114.5L263 115L262.1 115.3L258.8 117.7L258.8 124.1L259.4 126.8L260 128.5L260.9 129.5L263.3 130.9L259.8 132L258.1 133.9L257.9 135.2L258.1 136L257.8 136.5L256.9 137.6L256 138.8L255.5 140.5L255.5 141.6L255.5 142.4L255.7 143.1L255.3 143.3L253.9 143.5L253 143.9L252.6 144.7L252.4 145.3L251.8 147L240 151.3L235.3 152L231.1 151.5L230.9 151.5L229.1 151.7L227.7 152.4L224.8 154.4L223.1 155L221.2 155.3L219.3 155.2L217.6 154.7L216.4 153.8L214 151.5L212.7 150.9L210.7 151.1L205.4 154.4L205.9 151.4L206.1 148.2L207.5 143L207 142.8L205.7 141.9L204.1 138.9L203.6 136.9L204.1 135.3L201.3 133.3L199.9 132.5L199.2 131.4L199 130.3L199.1 129.1L197.4 127.1L198.3 124.8L198.3 124.1L198.1 123.2L198.3 122.7L198.6 122.6L199.1 122.3L199.4 121.3L200.8 119L201.1 118L201.3 117.4L200.8 116.4L201.7 113.4L202.6 112.1L203.2 111.8L203.6 111.7L204.4 111.9L205.5 111L206 109.4L206.3 109L208.2 108.2L209.4 106.9L213.4 101L213.6 99.5L212 96.5L211.4 96L210.4 95.5L208.3 97.7L205.4 98.6L204.1 98.5L200.3 97.7L199.3 97.4L198.3 96.9L197.2 96.7L195.2 95.8L195.5 90L195.8 88.8L196.2 87.1L195.9 86.4L195.4 85.9L192.8 84.3L192.1 84L191.5 84L189.6 84.8L188.9 84.9L188 84.8L187.2 84.8L186.5 84.9L185.8 85.1L184.6 85.3L183.2 85.3L185.5 82.7L186 81.9L186.5 80.7L187.4 77.9L188.3 76.3L189 72.6L189.5 71.7L190.1 70.9L190.2 70.2L190.2 69.5Z","l":[232.1,102.6]},{"n":"Braga","p":"M177.1 69.7L177 69.9L185.7 70.4L190 69.2L190.2 69.5L190.2 70.2L190.1 70.9L189.5 71.7L189 72.6L188.3 76.3L187.4 77.9L186.5 80.7L186 81.9L185.5 82.7L183.2 85.3L184.6 85.3L185.8 85.1L186.5 84.9L187.2 84.8L188 84.8L188.9 84.9L189.6 84.8L191.5 84L192.1 84L192.8 84.3L195.4 85.9L195.9 86.4L196.2 87.1L195.8 88.8L195.5 90L195.2 95.8L197.2 96.7L198.3 96.9L199.3 97.4L200.3 97.7L204.1 98.5L205.4 98.6L208.3 97.7L210.4 95.5L211.4 96L212 96.5L213.6 99.5L213.4 101L209.4 106.9L208.2 108.2L206.3 109L206 109.4L205.5 111L204.4 111.9L203.6 111.7L203.2 111.8L202.6 112.1L201.7 113.4L200.8 116.4L201.3 117.4L201.1 118L200.8 119L199.4 121.3L199.1 122.3L198.6 122.6L198.3 122.7L198.1 123.2L198.3 124.1L198.3 124.8L197.4 127.1L197.1 128.4L196.9 128.9L196.5 129.5L196.1 130L195.6 130.3L194.8 130.9L194.4 131.4L193.9 131.9L193.2 132.5L192.4 132.9L191.4 132.9L190.3 132L188.1 130.8L187 131.1L183.8 129.7L180.3 127.1L180.5 125.9L180.1 125.1L178 123.1L173.1 121.3L171.6 123.5L169.6 124.9L166.5 126.4L165.8 126.6L163.4 127.5L162.8 127.5L161.4 126.5L160.6 126.3L156.5 126.8L153.4 127.6L150.9 127.2L150.2 126.7L149.5 126.3L148.2 126.3L146.5 126.7L144.6 127.8L143.9 128.4L143.1 129.1L142.3 129.2L141.5 129.5L135.9 129.5L134.9 129.7L134.6 129.7L133.8 129.3L133.3 128.4L132.9 126.7L132.7 125.7L133.5 124.7L134.5 124.4L135 124.1L135.4 123.4L135 122.6L134 121.7L132.9 121.5L131.5 120.7L129.8 118.9L129.2 118.2L128.3 117.5L127.3 117.1L124.8 117L122.2 115.8L119.8 114.4L117.5 114.4L117.5 114.3L116.4 111.4L116.2 108.7L115.7 106.9L115.5 104.7L114.2 100.8L113.7 97.8L113.1 95.7L113 94.9L113.5 95L115.5 95.3L116.4 95.2L123.7 92.6L128.9 92.4L129.7 92.2L130.5 91.5L130.8 91L131.3 90.6L132.1 91.2L135.1 92.2L137.1 92.6L138.2 93.2L139.1 93.4L139.8 93.5L141.6 90.5L141.1 89L141.3 88.3L141.8 87.4L142.7 86.5L143 85.7L143.2 84.7L143.4 82.7L143.6 81.7L143.9 80.8L144.7 79.9L145.2 79.6L146 79.4L146.8 79.6L147.6 79.6L149.3 78.9L151.1 77.5L151.8 77L153.2 76.5L154.7 76.1L163.5 75.7L165.9 74.9L175.4 69.8L176.6 69.8L177 69.7Z","l":[163.9,103.0]},{"n":"Faro","p":"M243.5 625.2L244.4 626.5L245.1 627.3L246.9 628.8L247.4 629.6L248.1 632L248.7 635.2L249 638L248.8 639.5L250.5 643.5L251.3 653.8L252.2 658.1L251.6 660.1L252.1 663L253.6 668.7L253.9 669.3L254.1 669.9L254.4 670.3L255 670.5L255 671.3L254.2 672.3L252.6 671L250.4 670.4L248.1 670.3L246 670.5L243.8 671.4L239.8 674.3L238.1 675L232.3 678.9L231.5 680L216.3 690.7L213 693.9L211.6 693.8L210 693.1L207.9 692.7L201.8 692.6L200 691.9L199.2 693.4L198.1 693.2L196.8 692.4L195.9 691.9L196.9 693.5L197.2 694.3L197.3 695.4L195.1 692L191.5 688.8L184.3 684.7L180.3 683.8L177.1 682.3L173.7 682.4L165.7 683.6L162.3 682.4L158.5 681L155.5 682.4L151.1 683L146.8 681.3L146.6 681.5L141.3 678.4L137 677.6L132.3 678L130.8 678.4L129.5 679.4L126.4 682.9L120.2 682.9L119 683.3L116.4 685L115.1 685.6L113.6 685.7L111.3 686.4L109.1 688.4L107.1 687.6L105.3 689.4L104.5 690.1L103.4 690.5L101.4 692.3L100.4 692.7L98.9 692.1L97.8 690.9L96.7 690.2L95.2 690.9L95.9 687.3L96.4 685.5L96.9 684.7L100.8 678.3L102.3 674.7L103.6 671.7L102.7 667.8L104.5 666L106.9 663.5L108.3 657.8L107.5 655.6L106.7 653.5L108.3 650.2L111.1 647L111.7 643.8L113.4 639.5L114.2 635.4L115.4 636.3L117.4 637.6L118.9 638L120.5 639.4L121.4 640.4L122.3 641.3L123.1 641.8L127.1 641.9L129.8 643.2L130.4 643.8L131.3 644L131.9 643.5L132.4 642.8L132.9 642.1L133.7 641.7L137.6 641.1L138.8 641.2L142.6 643.6L144.1 644.3L148.4 645L150.2 644.2L151.9 643.5L152.4 642.3L152.6 641.3L153.2 640.4L153.6 640L157.5 638.6L159.6 638.1L160.7 638.1L161.8 638.3L162.7 637.7L164.4 637.4L166.9 638.2L167.6 639.7L167.9 641.5L168.2 642.3L169.4 643.8L170.9 644.5L177.9 650L181.1 650.9L183.1 650.9L186.9 651.3L187.9 651.3L189.5 650.6L191.7 648.8L195.2 646.8L195.9 646.5L195.9 645.9L195.2 644.9L194.9 644.3L195 643.5L195.4 642.6L196.8 641.6L200 641.2L201.4 641.1L204.1 640.6L205.4 639.8L206 639L206.2 638.2L207.9 637L209.4 636.8L209.6 636L210.2 635.6L211 635.4L212.8 634.4L213.4 634.4L214 633.9L214.7 633.5L216.4 632.2L224.3 628.8L229.5 628.9L230.1 629.2L231.5 629.5L232.2 629.8L233 629.6L234.1 628.7L236.1 626.9L238.2 625.7L241 625.7L243.5 625.2ZM199.4 696.2L204.6 697L206.6 696.2L209 693.6L209.2 694L209.4 694.4L209.7 695.4L209.1 695.8L209 696.2L207.2 697.5L204.6 698.1L201.9 698L199.4 697.2Z","l":[180.8,661.8]},{"n":"Beja","p":"M299.9 538.3L300.2 538.5L299.2 542.2L298.5 544.1L297.1 548.5L295.2 552.4L294.4 556.3L293.4 558L292.6 561.1L290.1 561.4L284.4 559L282.7 558.8L281.8 559.8L280.8 562.5L279.8 563.9L279 564.4L277.7 564.8L276.5 565.5L275.2 565.3L274 564.9L272.7 564.8L271.6 565.6L268.4 566.2L267.7 567L267.8 568.1L268.1 569.3L268.1 570.6L267.6 572.9L265.4 579L264.3 583.4L261.6 588.4L252.4 596.4L250.6 599L249.2 602.9L248.4 609.2L247.8 611.1L247.2 612.2L244.5 615.1L243.6 615.7L243.8 616.5L243.7 617.1L243.5 617.7L243.4 618.4L242.4 619.6L242 620.2L242.1 621.5L242.2 621.7L242.6 621.6L243.2 623.4L243.2 624.3L243.5 625.1L243.5 625.2L241 625.7L238.2 625.7L236.1 626.9L234.1 628.7L233 629.6L232.2 629.8L231.5 629.5L230.1 629.2L229.5 628.9L224.3 628.8L216.4 632.2L214.7 633.5L214 633.9L213.4 634.4L212.8 634.4L211 635.4L210.2 635.6L209.6 636L209.4 636.8L207.9 637L206.2 638.2L206 639L205.4 639.8L204.1 640.6L201.4 641.1L200 641.2L196.8 641.6L195.4 642.6L195 643.5L194.9 644.3L195.2 644.9L195.9 645.9L195.9 646.5L195.2 646.8L191.7 648.8L189.5 650.6L187.9 651.3L186.9 651.3L183.1 650.9L181.1 650.9L177.9 650L170.9 644.5L169.4 643.8L168.2 642.3L167.9 641.5L167.6 639.7L166.9 638.2L164.4 637.4L162.7 637.7L161.8 638.3L160.7 638.1L159.6 638.1L157.5 638.6L153.6 640L153.2 640.4L152.6 641.3L152.4 642.3L151.9 643.5L150.2 644.2L148.4 645L144.1 644.3L142.6 643.6L138.8 641.2L137.6 641.1L133.7 641.7L132.9 642.1L132.4 642.8L131.9 643.5L131.3 644L130.4 643.8L129.8 643.2L127.1 641.9L123.1 641.8L122.3 641.3L121.4 640.4L120.5 639.4L118.9 638L117.4 637.6L115.4 636.3L114.2 635.4L114.6 633.7L115.2 630.2L115.5 624.3L114.9 621.2L113.9 619.1L112.6 617.5L112.3 615.8L113.7 610.1L114.2 606.6L115.1 603.2L116.4 602.6L119.2 602.1L119.8 598.9L119.8 598.4L118.8 599.3L116.6 599.9L114.1 600L113.3 597.7L114 591.1L114.9 586.5L115.8 587.5L116.4 588.3L116.9 588.7L117.6 588.7L118.3 588.3L119.2 587.8L119.9 587.6L121.6 588.2L122.3 589.1L122.7 589.8L125.2 593.1L126.2 594.8L126.6 595.5L127.2 595.4L127.6 594.8L128 594.1L128.6 593.8L129.4 594L130.2 594.4L130.9 595L132.6 595.8L133.7 595.9L135.4 595.3L136 594.4L136.2 593.4L136.3 592.4L137.2 589.5L137.7 588.6L139.4 586.7L139.9 585.8L140.1 584.8L141.1 583.9L142.8 583.1L151.8 581.3L156.1 582.1L158.8 582.2L159.2 582.3L162.1 583.9L163.5 580.3L163.9 579.4L165.1 575.9L165.7 570.2L165.7 566.4L164.7 563.7L164.1 562.4L162.7 561.3L161.4 561.2L160.3 560.9L159 560.3L157.5 558.4L155.6 556.9L155.1 555.6L154.9 554.9L154.9 554.2L155.2 553.3L155.3 552.6L155.6 551.8L155.9 550.8L156.4 549.7L157.1 549.6L157.6 549.9L158.2 550.1L158.7 550.1L159.1 549.5L159.3 549.1L159.8 547.9L159.9 547.2L159.9 546.6L160 546L160.2 545.5L160.9 545.2L161.5 544.6L162.2 544.4L163.2 544.8L163.9 545.4L164.7 545.7L165.4 545.3L166.1 543L166.2 542L166.5 541.2L167.3 540.6L170.8 540.8L171.5 539.7L171.9 538.3L172.7 537.9L176.2 537L178 536.1L181.5 535.1L182 533.6L181.9 532.7L182 531.5L181.2 528.3L178.8 522.9L179.2 521.7L186.6 521.8L188.8 521.6L190.2 521.8L190.7 522.1L192 523.4L193 524.2L193.9 524.4L194.7 524.5L197 523.3L198.1 523.4L199 523.6L201.9 524.8L204.1 527.6L212.6 531.5L217.7 532L220.3 533L226.6 536.7L228.1 537.1L234.6 537.3L236.6 537.7L238.8 538.4L243.3 538.6L244.4 538.3L244.6 537.5L245.9 535.3L247.5 533.5L250.4 532L250.6 531.5L252.2 530.7L252.6 530.1L253.6 529.3L254.3 528.1L254.7 526.9L254.8 526L255 525.2L258.1 524.2L261.4 522.5L262.2 522.2L262.8 522.2L265.4 521.1L266.2 521L266.9 521.1L267.2 521.7L267.3 522L267.4 522.7L267.6 523.1L268 523.7L268.5 524.4L268.9 525.3L269.2 526.3L269.3 527.2L269.8 528.1L271.8 530.2L274.4 531.4L275 532.1L275.3 533L275.4 533.9L276.5 536.6L276.8 537.5L277.7 539.4L278.6 540.3L279.8 541.1L281.3 541.3L282.2 540.9L282.8 540.4L283.3 540.2L284.6 541.5L286.2 541.5L288.7 541L291.1 539.9L292.4 538.1L292.9 538.3L293.2 538.4L295.8 537.5L298.6 537.3Z","l":[200.1,586.0]},{"n":"Setúbal","p":"M114.9 586.5L115.3 584.1L115.1 579.8L114.5 576.8L112.9 573.5L109.6 572.8L105.5 570.2L106 569.1L106.7 568.6L107.5 568.3L108.2 567.5L113.4 556L115.3 546.8L117.6 539.8L117.2 532.8L116.5 524.6L115.5 517.5L112.9 512.3L110.3 509.6L107.2 505.8L103.5 502.7L100.7 501.6L102.3 500L104.5 501L108.2 504.3L112.8 505.9L115 507.1L115.1 508.8L119.3 508.6L129.3 511.4L134.3 509.7L131.3 509.6L128.7 509L121.4 505.4L120.5 504.3L119.9 502.6L119.7 500.8L119.9 499.1L120.4 497.9L121.3 497.3L121.3 496.3L119.9 495.8L118.9 494.3L118.6 492.4L119.2 491L117.7 490.7L115.7 494.8L113.7 495.5L113.7 496.3L115.9 496.6L117 498.5L117 500.6L116.2 501.6L113.8 501.4L111.8 500.9L108.2 499L104.4 497.6L99.5 498.5L95 503.8L95.8 504.5L90.1 506.9L80.4 508.1L78.4 508.9L76.8 510.1L75 510.5L72.4 509.8L71.9 509.7L71.6 509L71.6 508.1L71.9 507.3L72.3 506.9L73 505.8L76 502.8L76.6 498.7L76.6 492.5L74.2 486.6L71.2 481.6L69.7 477.7L71.6 476.7L76.2 476.1L80.5 475.7L82.6 477L83.6 478.6L84.2 478.6L83.6 475.9L85.1 475.1L88.3 474.3L89.8 474.1L89.8 473.3L91.3 471.5L92.9 469.8L95.7 467.6L99.3 464.4L99.7 464.2L100.3 463.6L100.7 463.5L101.8 463.1L102.7 463.2L102.6 464.8L103.1 466.8L103.9 467.7L104.9 468L106 467.9L108.1 467L109.1 466.5L110.8 466L111.9 466.1L112.7 466.5L113.6 467.8L116.4 468.8L117.1 468.9L118.8 468.3L120.3 466.3L120.6 465.3L121.8 461.7L124.7 455.8L125.4 455.6L126.1 456L126.7 456.5L127.9 457.3L130.6 458.3L132.5 457.2L134.2 456.4L134.7 456.7L134.8 457.3L134.6 458.3L134.6 459.2L134.4 460.2L134.4 461.3L134.5 462.4L135.7 463.9L136.8 464.2L137.7 464.1L140.3 464.6L144.5 465.4L145.1 465.8L145.4 467.1L144.3 469.1L144.4 470L144.2 471.6L143.4 472.8L141.8 474.8L133.5 480.7L129.8 485.4L129.8 486.5L129.9 487.7L130.3 488.5L130.6 489.5L131.2 492.7L134.1 493.1L138 495.4L140.9 495.9L143.3 496.7L144 496.3L144.1 495.6L143.9 494.8L143.7 494.2L144.1 493.7L145.1 493.8L145.8 494.3L146.1 495L146.7 495.6L147.6 496.2L148.8 496.7L151.7 496.6L153.1 496.1L155.4 494.6L157.3 494.1L158.1 494.6L160.1 497L161.4 498.4L161.9 499.1L161.9 499.2L161.9 499.3L162 499.7L162.1 500.5L163.4 504.1L163.4 504.8L163 505.3L163 506L163.5 506.7L164.9 507.3L165.6 507.9L166.1 508.9L165.8 511.2L164.2 514.2L164.2 515.1L164.8 515.5L167 516.3L168.3 517.5L170.4 518.7L171.3 519L172.3 519.2L173.1 519.2L175 519.9L178.8 522.9L181.2 528.3L182 531.5L181.9 532.7L182 533.6L181.5 535.1L178 536.1L176.2 537L172.7 537.9L171.9 538.3L171.5 539.7L170.8 540.8L167.3 540.6L166.5 541.2L166.2 542L166.1 543L165.4 545.3L164.7 545.7L163.9 545.4L163.2 544.8L162.2 544.4L161.5 544.6L160.9 545.2L160.2 545.5L160 546L159.9 546.6L159.9 547.2L159.8 547.9L159.3 549.1L159.1 549.5L158.7 550.1L158.2 550.1L157.6 549.9L157.1 549.6L156.4 549.7L155.9 550.8L155.6 551.8L155.3 552.6L155.2 553.3L154.9 554.2L154.9 554.9L155.1 555.6L155.6 556.9L157.5 558.4L159 560.3L160.3 560.9L161.4 561.2L162.7 561.3L164.1 562.4L164.7 563.7L165.7 566.4L165.7 570.2L165.1 575.9L163.9 579.4L163.5 580.3L162.1 583.9L159.2 582.3L158.8 582.2L156.1 582.1L151.8 581.3L142.8 583.1L141.1 583.9L140.1 584.8L139.9 585.8L139.4 586.7L137.7 588.6L137.2 589.5L136.3 592.4L136.2 593.4L136 594.4L135.4 595.3L133.7 595.9L132.6 595.8L130.9 595L130.2 594.4L129.4 594L128.6 593.8L128 594.1L127.6 594.8L127.2 595.4L126.6 595.5L126.2 594.8L125.2 593.1L122.7 589.8L122.3 589.1L121.6 588.2L119.9 587.6L119.2 587.8L118.3 588.3L117.6 588.7L116.9 588.7L116.4 588.3L115.8 587.5Z","l":[129.9,523.5]},{"n":"Lisboa","p":"M100.7 463.5L100.7 462.7L99.7 461L98.6 458.4L98 455.7L98.7 453.7L96.4 453.9L95.3 451.8L94.7 448.7L93.8 445.6L98.1 436.4L100.7 432.4L104.2 429.7L106.2 429.2L110.4 428.8L112.3 428L116 425.2L116.1 425.9L115.9 426.4L115.3 426.8L113.3 429.2L109.6 430.3L109.9 431.4L111 432.3L109 435.2L108.5 436.6L107.6 437.9L106.5 440.1L103.1 449.6L101.6 452.4L100.9 453.4L99.4 455L99.4 456.6L101.2 458.8L101.5 459.4L101.9 460.2L102.7 463.2L101.8 463.1ZM115.8 423.7L111.4 427L102.7 428L101.4 429.1L99.5 432.8L94.6 439.8L89.1 451L86 454.7L85 456.4L84.3 458.5L84.6 461L84.8 465.3L85.2 468.4L83.7 471.4L78.7 473L73 474.1L66.5 473.4L64.7 474.9L62.8 477.1L58.9 474.6L54.5 472.7L52.1 472.3L47.8 472.9L45.8 472.3L45.9 469.7L46.5 467.5L45.3 461.8L45.3 459L45.8 457.8L47 456.3L49.5 453.8L52.7 443.3L52.5 435.5L51.3 430.5L52.3 427.7L52.7 424.2L56.6 417L57.9 413.5L59.9 408.8L60.3 403.9L60.9 399.8L60.2 396.4L61.2 396.4L65 396.4L69.3 393.8L70.1 393.3L71.4 393.5L71.9 393.3L72.6 393.8L73.3 394.8L74.2 396.3L76.5 404.1L78.1 405.7L80.2 404L82.2 401.6L84.5 397.5L86.6 395L87.6 394.3L88.3 394L89.4 393.8L90.9 394.1L92.8 394.9L95.6 395.6L96.8 398.7L96.6 400.6L103.5 402.6L107.5 401.4L108.3 403.3L113.3 408.3L111.9 409.6L110.4 410L107.4 409.9L106.2 410.3L104.7 411.3L104.7 412.1L105.2 412.8L106 413.2L106.7 413.8L107.4 415.4L107.9 416.2L110.8 418.9L111.5 419.4L113.5 420.2L114.2 420.7L114.6 421.3L115 421.9ZM90.9 451.5L91.5 451.2L91.5 452L90.9 453.9L89.5 456L87.7 457.9L87 457.7L87.9 455.4L88.9 453.5L90 452.3L90.6 451.8Z","l":[76.0,433.3]},{"n":"Santarém","p":"M116 425.2L117.5 423.5L118.5 421.7L115.8 423.7L115 421.9L114.6 421.3L114.2 420.7L113.5 420.2L111.5 419.4L110.8 418.9L107.9 416.2L107.4 415.4L106.7 413.8L106 413.2L105.2 412.8L104.7 412.1L104.7 411.3L106.2 410.3L107.4 409.9L110.4 410L111.9 409.6L113.3 408.3L108.3 403.3L107.5 401.4L103.5 402.6L96.6 400.6L96.8 398.7L95.6 395.6L95.3 391.4L94.7 389.1L95.1 387.5L97.3 383.8L99.3 383.3L100.1 382.7L101 381.4L104.2 374.7L105.5 373.3L108.5 372.2L115 371.7L119.9 372.2L121.3 371.2L121.5 370.2L121.7 369.7L121.7 369.5L121.5 369.2L120.8 367.8L120.7 366.8L120.8 365.9L121.2 365.3L122 365.3L122.7 365.7L123.8 365.7L124.6 365.4L127.1 362.1L127.8 361.1L126.6 357.6L126.4 355.2L125.5 351.2L127.7 349.4L128.6 348.9L129.4 348.3L130.2 347.5L130.6 346.3L130.2 344.3L129.4 343.3L128.6 342.6L127.9 341.9L127.6 340.9L127.6 339.4L127.4 337.1L127.3 336.1L127.9 334.9L128.4 334.1L133 332.1L134.8 332.6L136 332.3L137.9 331.4L142.7 327.8L144.1 327.4L145 327.3L146.4 326.3L147.9 325.8L149.3 331.2L149.5 332.6L150.2 335.7L150.4 336.8L150.6 337.5L150.7 338.1L152.5 337.5L156.7 336L157.9 335.7L160.1 334.7L162.1 335L162.6 334.7L162.3 332.2L162.1 331.2L162.2 330.6L162.9 330.9L167.1 331.3L167.7 333.3L168.7 334L170 334.3L171.1 334.8L171.8 335.5L172.1 336.3L172.2 336.9L172.3 337.6L172.2 338.2L172.4 340.6L171.7 341.8L171.7 344.2L172.1 348.9L173 350.5L178.5 352.7L181.1 354.5L183.2 354.6L186.7 354.2L188.8 353.4L188.8 352.7L188.7 351.9L188 349.9L187.9 348.5L188.4 346.8L189.1 345.5L190.3 338.9L190.8 337.9L192.9 337.5L196 338.7L198.5 338.7L199.1 339.3L199.4 340.1L199.6 341L199.6 342L199.8 342.9L199.9 344.9L199.7 346.9L200 348L200.7 348.4L201.7 348.7L203 348.8L205 349.5L206.5 350.8L208.3 351.9L210.4 354.4L212.5 357.6L212.9 358.6L213.6 360.9L214.5 362.1L212.4 363.4L211.7 363.9L209.8 366.3L209.3 366.6L208.8 366.9L208.7 366.7L207.3 365.4L203.2 363.1L201.3 362.6L200 363.1L198.2 364.8L196.1 367.9L194 373.6L197.9 377.7L199.5 378.9L200 379.8L200.1 380.6L198.1 383.8L193.3 387.1L192.6 387.7L192.3 389.4L191.8 390.4L190.4 392.7L188 395.5L187.6 396.2L187.2 396.7L186.5 397.4L185 397.8L183.1 397.4L182.1 397.7L180.8 398.9L179.7 401.7L177.3 403.6L171.4 409.1L165.9 413.1L164.5 414.5L161.6 419.2L161.6 421.3L163.9 422.4L165 423.1L165.9 424L166.2 425.3L166.6 426.3L167.2 427.3L168.3 428.3L169 429.7L169.3 430.7L169.5 431.6L170.9 432.8L175.3 434.3L174.4 435.9L173.8 436.4L172.5 436.4L172 436.6L171.5 437.4L171.2 438.6L171.1 440.7L170.9 442L170.5 443.2L169.9 444L169.3 444.7L169 445.5L169.2 446.6L170 447.2L170.7 447.7L175.9 450.1L177.1 450.3L177.5 450.7L178 451.7L177.5 453.9L177.4 454.9L178.1 456L179.7 457.8L180.5 457.9L181.3 458.3L181.9 459L182.1 460.1L181.6 461.9L179.8 463.6L178.2 462.7L177.8 462.1L177.2 460.5L176.7 460.1L176.2 460.3L175.7 460.2L175.3 459.7L175.2 458.9L174.8 458.1L174.2 457.5L173.1 457.1L170 456.4L169.1 455.7L166.4 452.9L165.7 452.3L165.1 452.3L164.7 452.9L164.5 453.5L163.9 453.9L163.3 453.7L162.4 453.7L161.2 454.2L159.9 454.1L158.2 453.4L157.5 453.5L157.3 454.1L157.1 454.8L156.6 455.5L156.2 456L155.6 456.3L154.8 456.6L153.7 456.4L152.7 456.7L150.6 458.8L149.6 459.6L145.1 460.5L140.3 464.6L137.7 464.1L136.8 464.2L135.7 463.9L134.5 462.4L134.4 461.3L134.4 460.2L134.6 459.2L134.6 458.3L134.8 457.3L134.7 456.7L134.2 456.4L132.5 457.2L130.6 458.3L127.9 457.3L126.7 456.5L126.1 456L125.4 455.6L124.7 455.8L121.8 461.7L120.6 465.3L120.3 466.3L118.8 468.3L117.1 468.9L116.4 468.8L113.6 467.8L112.7 466.5L111.9 466.1L110.8 466L109.1 466.5L108.1 467L106 467.9L104.9 468L103.9 467.7L103.1 466.8L102.6 464.8L102.7 463.2L101.9 460.2L101.5 459.4L101.2 458.8L99.4 456.6L99.4 455L100.9 453.4L101.6 452.4L103.1 449.6L106.5 440.1L107.6 437.9L108.5 436.6L109 435.2L111 432.3L109.9 431.4L109.6 430.3L113.3 429.2L115.3 426.8L115.9 426.4L116.1 425.9Z","l":[147.3,396.2]},{"n":"Leiria","p":"M60.2 396.4L59.6 393.4L58.4 390.8L54.8 387L54.1 385.7L55.2 385.4L59.7 386.7L67.1 381.7L68.9 380.1L71 379.9L72.2 381.4L73.2 381.7L74.4 380.5L73.6 378.8L72 377.2L73.6 374.6L75.9 371.9L76.7 370.5L78.6 369.3L81.4 367.4L82.9 365L83.9 362.9L86 359.3L86.2 357L86 354.5L87.2 351.1L87.8 346.1L95.7 325L104.8 298.6L105.4 298.8L107.9 300L108.8 300.6L110.2 301.3L113.5 302L114.5 301.8L115.6 300.9L118.1 299.9L123.2 300.4L125.2 300.5L127.3 301.1L128.5 301.8L130.2 303.3L131.1 304.7L131.4 304.9L132.1 305.2L133.1 305.1L133.7 304.8L134 304.6L135.5 302L136.2 301.5L136.9 301.1L137.7 301L138.3 301.1L139 301.4L139.6 302.1L140.3 305L140.4 306.2L140.4 308.3L140.6 309.3L141 310L141.5 310.4L142.2 309.8L144 307.5L146.6 305.9L149.9 303.1L151.9 303.3L152.1 302.6L153 302.8L153.7 303.4L155.1 306.1L156 308.6L156.5 310.3L156.3 311.4L155.7 312.3L155 312.8L154.5 313.2L155.2 313.4L156 313.5L160.1 311.9L163.6 307.9L164.6 307.8L166.2 308.5L167.1 308.4L167.7 307.8L167.9 306.7L167.5 305.9L166.3 304.8L165.9 304.4L165.8 303.4L165.7 302.6L167.2 300.2L171.5 296.4L174.5 297.6L177.5 293.5L178.8 294.3L179.5 294.8L180.1 295.8L180.5 296.6L179.8 300.3L180.1 302.5L184.2 309.2L183.1 310.1L182.6 310.6L182.2 312L182.4 312.6L182.6 313.1L182.7 313.3L182.4 314.9L180.4 318.8L179.4 319.7L178.5 320.3L177.7 320.5L176.7 320.9L175.8 321.9L175 323.1L174.4 323.6L173.5 323.4L169 324.8L168.5 325.4L167.9 326.1L168 326.8L168 327.6L167.3 328.1L166.6 329.2L166.6 329.9L167.1 331.3L162.9 330.9L162.2 330.6L162.1 331.2L162.3 332.2L162.6 334.7L162.1 335L160.1 334.7L157.9 335.7L156.7 336L152.5 337.5L150.7 338.1L150.6 337.5L150.4 336.8L150.2 335.7L149.5 332.6L149.3 331.2L147.9 325.8L146.4 326.3L145 327.3L144.1 327.4L142.7 327.8L137.9 331.4L136 332.3L134.8 332.6L133 332.1L128.4 334.1L127.9 334.9L127.3 336.1L127.4 337.1L127.6 339.4L127.6 340.9L127.9 341.9L128.6 342.6L129.4 343.3L130.2 344.3L130.6 346.3L130.2 347.5L129.4 348.3L128.6 348.9L127.7 349.4L125.5 351.2L126.4 355.2L126.6 357.6L127.8 361.1L127.1 362.1L124.6 365.4L123.8 365.7L122.7 365.7L122 365.3L121.2 365.3L120.8 365.9L120.7 366.8L120.8 367.8L121.5 369.2L121.7 369.5L121.7 369.7L121.5 370.2L121.3 371.2L119.9 372.2L115 371.7L108.5 372.2L105.5 373.3L104.2 374.7L101 381.4L100.1 382.7L99.3 383.3L97.3 383.8L95.1 387.5L94.7 389.1L95.3 391.4L95.6 395.6L92.8 394.9L90.9 394.1L89.4 393.8L88.3 394L87.6 394.3L86.6 395L84.5 397.5L82.2 401.6L80.2 404L78.1 405.7L76.5 404.1L74.2 396.3L73.3 394.8L72.6 393.8L71.9 393.3L71.4 393.5L70.1 393.3L69.3 393.8L65 396.4L61.2 396.4L60.2 396.4Z","l":[117.2,341.1]},{"n":"Coimbra","p":"M104.8 298.6L108.2 288.5L109.7 286.7L110.8 288.4L112.5 289.1L116.5 289.3L116.5 288.3L114.9 286.8L113.4 285.7L111.6 285L107.1 284.4L105.4 283.3L104.3 281.4L104.2 278.7L105.4 275L108.5 269L115.1 243.2L116.2 236.9L116.4 237.2L127.5 248.3L130.8 248.7L131.6 247.4L131.9 245.3L134.1 242L138 244.6L137.3 247.7L137.4 249L137.7 251.4L138.4 252.3L139.3 252.5L140.2 252.1L141.8 251L143.3 250.3L144.5 250.2L145 252.8L146.2 255L146.4 255.9L146.2 256.7L145.7 258.6L145.5 259L145.1 259.4L144.8 259.6L144.3 260.1L143.7 260.9L142.9 262.9L142.6 264.3L142.6 265.4L142.8 266.2L143.5 267.1L149.3 267.7L150 267.1L150.9 266.2L151.4 265L153.7 262.2L154.2 261.1L155.1 260.1L155.8 259.9L158 260.1L159.2 258.5L159.1 257.4L160 256.5L161.1 256.9L162.1 257.7L165.2 258.6L167.5 260.2L169.1 261.6L170.7 262.4L171.5 263.1L172.1 263.1L172.3 262.8L172.6 262.2L172.6 261.6L172.9 261L173.3 260.7L177.6 259.9L183.4 260.8L191 255.2L196.4 253L200.8 249.9L202.5 248.9L204.9 245.2L208.3 242.7L209.4 241.4L210.5 240.7L212.5 240.2L213.6 243.1L214.2 243.6L214.8 244.5L214.9 245.5L214.5 246.7L213.9 247.5L213.1 247.9L212.2 248.3L211.5 248.9L211.2 249.8L211.9 251.1L212.8 251.6L214.5 252L215.1 252.6L215 253.7L215.8 258.4L216.5 259.4L217.9 260.7L218.3 261.4L218 262.3L215.7 263.9L214.9 264.9L214.2 266.2L213.7 268.3L212.5 270.8L215.3 272.4L216.8 274.6L214.6 279.7L214.3 280.7L214.8 282.3L215.4 283.2L216.4 284.1L218.1 286.2L220.8 288.1L221.3 289.4L221.4 290.3L221.4 291L221.4 291.8L221 292.5L220.1 293.3L218.1 294.7L217.1 294.8L216.4 294.6L216 294.1L215.9 293.7L215.4 293.6L214.9 293.9L214.4 294.7L214.6 296.8L214.3 299.4L212.3 297.8L211.4 297.4L210.5 297.2L209.3 297.2L207.9 297.4L205.5 298.6L204.3 299.9L203.9 301L204.4 302.8L204.2 303.5L203.3 304.1L201.3 304.2L200.6 304.3L199.8 304.8L198.5 306.7L198 307.1L197.6 306.8L197 306.6L196.3 306.5L195.4 306.8L194.9 307L194.4 307.6L192.9 307.7L192.4 307.9L192.3 308.6L192.1 309.3L191.8 309.8L190.1 309.7L187.8 310.3L186.8 311.6L185.4 311.8L184.9 312L184.2 312.5L184 313.3L182.4 314.9L182.7 313.3L182.6 313.1L182.4 312.6L182.2 312L182.6 310.6L183.1 310.1L184.2 309.2L180.1 302.5L179.8 300.3L180.5 296.6L180.1 295.8L179.5 294.8L178.8 294.3L177.5 293.5L174.5 297.6L171.5 296.4L167.2 300.2L165.7 302.6L165.8 303.4L165.9 304.4L166.3 304.8L167.5 305.9L167.9 306.7L167.7 307.8L167.1 308.4L166.2 308.5L164.6 307.8L163.6 307.9L160.1 311.9L156 313.5L155.2 313.4L154.5 313.2L155 312.8L155.7 312.3L156.3 311.4L156.5 310.3L156 308.6L155.1 306.1L153.7 303.4L153 302.8L152.1 302.6L151.9 303.3L149.9 303.1L146.6 305.9L144 307.5L142.2 309.8L141.5 310.4L141 310L140.6 309.3L140.4 308.3L140.4 306.2L140.3 305L139.6 302.1L139 301.4L138.3 301.1L137.7 301L136.9 301.1L136.2 301.5L135.5 302L134 304.6L133.7 304.8L133.1 305.1L132.1 305.2L131.4 304.9L131.1 304.7L130.2 303.3L128.5 301.8L127.3 301.1L125.2 300.5L123.2 300.4L118.1 299.9L115.6 300.9L114.5 301.8L113.5 302L110.2 301.3L108.8 300.6L107.9 300L105.4 298.8L104.8 298.6Z","l":[161.6,278.2]},{"n":"Aveiro","p":"M116.2 236.9L116.5 235.1L118.4 229.2L119.7 221.6L120 221.2L120.5 220.8L120.6 223.6L120.5 224.4L122.5 221.1L124 220L125.4 220.8L126 220.8L126 220L125.8 219.7L125.4 219L125.1 218.1L125.4 217.4L126.4 216.8L126.9 217.2L127.3 217.9L127.8 218.2L128.8 217.8L129.6 216.9L130.8 214.7L129.3 213.8L128.4 212.2L128.6 210.8L130.5 210.2L132.8 210L134.6 209.3L136.2 208.2L137.7 206.7L136 206.8L133.5 208.1L131.4 208.5L131 208.7L130.5 208.8L128.2 207.8L127.4 206.7L126.6 203.2L130.4 197.9L129.5 195.2L129.3 197.3L128.7 199L127.9 199.5L127.4 197.8L126 200.4L124.9 203.8L124.3 207.4L124 210.7L123.6 212.8L122.5 215.8L121.2 218.5L119.9 220L129.5 175.8L129.5 172.9L130.4 172.6L134.8 172L136.5 173.1L139.6 172L141.2 170.9L142.4 170.9L143.3 171.4L144.1 172.2L145.5 172.9L146.6 172.8L147.3 172.3L148 170.5L148.4 169.8L150.2 167.9L152.2 170L152.7 170.7L153.4 172.1L155.2 173.5L156 173.5L156.4 172.9L156.2 172.1L155.8 171.4L155.7 170.6L155.8 169.9L158.4 168.7L160.4 169.3L165.2 166L165.6 165.7L166 164.2L172 168.1L172.4 168.9L172.7 170.1L172.6 171L172.6 173.8L180.1 177.4L181.3 177.4L182.6 177.2L183.3 175.6L183.6 175.2L183.9 174.8L185.2 173.7L185.9 173.7L186.2 174.2L186.3 174.7L186.3 175.1L186.2 175.2L186.1 175.9L182.9 180.4L182.4 181.8L182.1 183.3L182.2 184.2L182.7 185.9L183.2 189.3L184 191.6L184 193.1L183.5 194L182.6 194.3L181.7 194.2L180.9 193.8L180.1 193.3L179.2 192.9L178.1 193L176.3 193.8L175.1 194L173.9 193.8L173.1 193.5L170 193.8L171.2 197.8L171 198.5L170.1 200L168.1 204.3L165.8 206.9L163.4 208.7L162.5 210.4L162.4 211L162.5 211.6L162.6 212.4L163.1 213.2L164.5 214.7L165.1 215.8L165.4 216.7L165.5 220.3L166.2 222L166.7 222.4L168.5 223.1L170.1 224.4L166.1 226.1L165.4 226.7L164.8 227.7L164.9 228.6L166 231.4L166.6 233.8L167.2 234.6L167.9 235.2L168.5 236L169.7 238L164.2 240.2L161.9 241.9L161.7 242.6L161.9 243.5L162.9 245.3L162.8 247L162.4 248.1L159.6 252.5L160 256.5L159.1 257.4L159.2 258.5L158 260.1L155.8 259.9L155.1 260.1L154.2 261.1L153.7 262.2L151.4 265L150.9 266.2L150 267.1L149.3 267.7L143.5 267.1L142.8 266.2L142.6 265.4L142.6 264.3L142.9 262.9L143.7 260.9L144.3 260.1L144.8 259.6L145.1 259.4L145.5 259L145.7 258.6L146.2 256.7L146.4 255.9L146.2 255L145 252.8L144.5 250.2L143.3 250.3L141.8 251L140.2 252.1L139.3 252.5L138.4 252.3L137.7 251.4L137.4 249L137.3 247.7L138 244.6L134.1 242L131.9 245.3L131.6 247.4L130.8 248.7L127.5 248.3L116.4 237.2Z","l":[148.6,210.8]},{"n":"Porto","p":"M129.5 172.9L129.5 171.1L128.3 162.4L128.4 157.8L130.2 156L130.2 155.2L126.4 154.4L124.5 150.8L123.2 146.3L121.3 142.7L121.8 141L121.5 139.5L121 138.1L120.5 136.5L120.6 132.5L120.1 131.2L119.4 130.9L119 129.5L118.6 128.2L117.2 125.9L116.6 124L116.6 122.4L116.4 118.7L117.5 114.4L119.8 114.4L122.2 115.8L124.8 117L127.3 117.1L128.3 117.5L129.2 118.2L129.8 118.9L131.5 120.7L132.9 121.5L134 121.7L135 122.6L135.4 123.4L135 124.1L134.5 124.4L133.5 124.7L132.7 125.7L132.9 126.7L133.3 128.4L133.8 129.3L134.6 129.7L134.9 129.7L135.9 129.5L141.5 129.5L142.3 129.2L143.1 129.1L143.9 128.4L144.6 127.8L146.5 126.7L148.2 126.3L149.5 126.3L150.2 126.7L150.9 127.2L153.4 127.6L156.5 126.8L160.6 126.3L161.4 126.5L162.8 127.5L163.4 127.5L165.8 126.6L166.5 126.4L169.6 124.9L171.6 123.5L173.1 121.3L178 123.1L180.1 125.1L180.5 125.9L180.3 127.1L183.8 129.7L187 131.1L188.1 130.8L190.3 132L191.4 132.9L192.4 132.9L193.2 132.5L193.9 131.9L194.4 131.4L194.8 130.9L195.6 130.3L196.1 130L196.5 129.5L196.9 128.9L197.1 128.4L197.4 127.1L199.1 129.1L199 130.3L199.2 131.4L199.9 132.5L201.3 133.3L204.1 135.3L203.6 136.9L204.1 138.9L205.7 141.9L207 142.8L207.5 143L206.1 148.2L205.9 151.4L205.4 154.4L201 157.1L188.8 161.3L186 161.6L176 160.9L172.7 161.6L166 164.2L165.6 165.7L165.2 166L160.4 169.3L158.4 168.7L155.8 169.9L155.7 170.6L155.8 171.4L156.2 172.1L156.4 172.9L156 173.5L155.2 173.5L153.4 172.1L152.7 170.7L152.2 170L150.2 167.9L148.4 169.8L148 170.5L147.3 172.3L146.6 172.8L145.5 172.9L144.1 172.2L143.3 171.4L142.4 170.9L141.2 170.9L139.6 172L136.5 173.1L134.8 172L130.4 172.6L129.5 172.9Z","l":[159.0,145.2]},{"n":"Viseu","p":"M235.3 152L240 151.3L251.8 147L253.3 147.1L254.8 148.1L257.8 152.4L259 153.5L262.4 154.6L264.9 154.4L262.4 162.8L261.5 166.6L261.2 169L261.6 172.5L260.4 173.4L257.9 173.2L257.6 173.8L257.7 174.5L258.4 176L259.3 176.8L260.2 177.3L261.1 177.7L261.6 178.5L261.8 179.5L261.7 180.9L260.9 183.1L257.7 186L253.9 185.1L252.7 185.8L253.1 188.4L253.5 189.1L253.8 190.4L253.7 191.8L251.5 197L250.4 198.4L248.8 198.4L248.1 197.5L247.5 197L244.2 193.4L242.7 192.3L241.7 191.9L239.2 191.7L238 192.3L237.3 193L236.8 193.6L235.7 197.1L234.6 199.2L233.5 200.7L233.1 201.6L233.3 202.5L234.1 203.5L236.6 205.5L237.1 206.3L237.4 207.2L237.4 208.1L237.2 208.8L236.1 210.2L237.1 212.1L239.3 213.6L241 215.8L240.5 219.1L239.2 220.7L236.8 227.8L237.2 230.5L230.6 231.6L226.3 233.2L223.2 235.5L220.2 236.5L217.6 238.4L216.5 238.7L213.5 239.2L212.5 240.2L210.5 240.7L209.4 241.4L208.3 242.7L204.9 245.2L202.5 248.9L200.8 249.9L196.4 253L191 255.2L183.4 260.8L177.6 259.9L173.3 260.7L172.9 261L172.6 261.6L172.6 262.2L172.3 262.8L172.1 263.1L171.5 263.1L170.7 262.4L169.1 261.6L167.5 260.2L165.2 258.6L162.1 257.7L161.1 256.9L160 256.5L159.6 252.5L162.4 248.1L162.8 247L162.9 245.3L161.9 243.5L161.7 242.6L161.9 241.9L164.2 240.2L169.7 238L168.5 236L167.9 235.2L167.2 234.6L166.6 233.8L166 231.4L164.9 228.6L164.8 227.7L165.4 226.7L166.1 226.1L170.1 224.4L168.5 223.1L166.7 222.4L166.2 222L165.5 220.3L165.4 216.7L165.1 215.8L164.5 214.7L163.1 213.2L162.6 212.4L162.5 211.6L162.4 211L162.5 210.4L163.4 208.7L165.8 206.9L168.1 204.3L170.1 200L171 198.5L171.2 197.8L170 193.8L173.1 193.5L173.9 193.8L175.1 194L176.3 193.8L178.1 193L179.2 192.9L180.1 193.3L180.9 193.8L181.7 194.2L182.6 194.3L183.5 194L184 193.1L184 191.6L183.2 189.3L182.7 185.9L182.2 184.2L182.1 183.3L182.4 181.8L182.9 180.4L186.1 175.9L186.2 175.2L186.3 175.1L186.3 174.7L186.2 174.2L185.9 173.7L185.2 173.7L183.9 174.8L183.6 175.2L183.3 175.6L182.6 177.2L181.3 177.4L180.1 177.4L172.6 173.8L172.6 171L172.7 170.1L172.4 168.9L172 168.1L166 164.2L172.7 161.6L176 160.9L186 161.6L188.8 161.3L201 157.1L205.4 154.4L210.7 151.1L212.7 150.9L214 151.5L216.4 153.8L217.6 154.7L219.3 155.2L221.2 155.3L223.1 155L224.8 154.4L227.7 152.4L229.1 151.7L230.9 151.5L231.1 151.5Z","l":[208.0,200.0]}],"o":"M112.9 573.5L109.6 572.8L105.5 570.2L106 569.1L106.7 568.6L107.5 568.3L108.2 567.5L113.4 556L115.3 546.8L117.6 539.8L117.2 532.8L116.5 524.6L115.5 517.5L112.9 512.3L110.3 509.6L107.2 505.8L103.5 502.7L100.7 501.6L102.3 500L104.5 501L108.2 504.3L112.8 505.9L115 507.1L115.1 508.8L119.3 508.6L129.3 511.4L134.3 509.7L131.3 509.6L128.7 509L121.4 505.4L120.5 504.3L119.9 502.6L119.7 500.8L119.9 499.1L120.4 497.9L121.3 497.3L121.3 496.3L119.9 495.8L118.9 494.3L118.6 492.4L119.2 491L117.7 490.7L115.7 494.8L113.7 495.5L113.7 496.3L115.9 496.6L117 498.5L117 500.6L116.2 501.6L113.8 501.4L111.8 500.9L108.2 499L104.4 497.6L99.5 498.5L95 503.8L95.8 504.5L90.1 506.9L80.4 508.1L78.4 508.9L76.8 510.1L75 510.5L72.4 509.8L71.9 509.7L71.6 509L71.6 508.1L71.9 507.3L72.3 506.9L73 505.8L76 502.8L76.6 498.7L76.6 492.5L74.2 486.6L71.2 481.6L69.7 477.7L71.6 476.7L76.2 476.1L80.5 475.7L82.6 477L83.6 478.6L84.2 478.6L83.6 475.9L85.1 475.1L88.3 474.3L89.8 474.1L89.8 473.3L91.3 471.5L92.9 469.8L95.7 467.6L99.3 464.4L99.7 464.2L100.3 463.6L100.7 463.5L100.7 462.7L99.7 461L98.6 458.4L98 455.7L98.7 453.7L96.4 453.9L95.3 451.8L94.7 448.7L93.8 445.6L98.1 436.4L100.7 432.4L104.2 429.7L106.2 429.2L110.4 428.8L112.3 428L116 425.2L117.5 423.5L118.5 421.7L115.8 423.7L111.4 427L102.7 428L101.4 429.1L99.5 432.8L94.6 439.8L89.1 451L86 454.7L85 456.4L84.3 458.5L84.6 461L84.8 465.3L85.2 468.4L83.7 471.4L78.7 473L73 474.1L66.5 473.4L64.7 474.9L62.8 477.1L58.9 474.6L54.5 472.7L52.1 472.3L47.8 472.9L45.8 472.3L45.9 469.7L46.5 467.5L45.3 461.8L45.3 459L45.8 457.8L47 456.3L49.5 453.8L52.7 443.3L52.5 435.5L51.3 430.5L52.3 427.7L52.7 424.2L56.6 417L57.9 413.5L59.9 408.8L60.3 403.9L60.9 399.8L60.2 396.4L59.6 393.4L58.4 390.8L54.8 387L54.1 385.7L55.2 385.4L59.7 386.7L67.1 381.7L68.9 380.1L71 379.9L72.2 381.4L73.2 381.7L74.4 380.5L73.6 378.8L72 377.2L73.6 374.6L75.9 371.9L76.7 370.5L78.6 369.3L81.4 367.4L82.9 365L83.9 362.9L86 359.3L86.2 357L86 354.5L87.2 351.1L87.8 346.1L95.7 325L104.8 298.6L108.2 288.5L109.7 286.7L110.8 288.4L112.5 289.1L116.5 289.3L116.5 288.3L114.9 286.8L113.4 285.7L111.6 285L107.1 284.4L105.4 283.3L104.3 281.4L104.2 278.7L105.4 275L108.5 269L115.1 243.2L116.2 236.9L116.5 235.1L118.4 229.2L119.7 221.6L120 221.2L120.5 220.8L120.6 223.6L120.5 224.4L122.5 221.1L124 220L125.4 220.8L126 220.8L126 220L125.8 219.7L125.4 219L125.1 218.1L125.4 217.4L126.4 216.8L126.9 217.2L127.3 217.9L127.8 218.2L128.8 217.8L129.6 216.9L130.8 214.7L129.3 213.8L128.4 212.2L128.6 210.8L130.5 210.2L132.8 210L134.6 209.3L136.2 208.2L137.7 206.7L136 206.8L133.5 208.1L131.4 208.5L131 208.7L130.5 208.8L128.2 207.8L127.4 206.7L126.6 203.2L130.4 197.9L129.5 195.2L129.3 197.3L128.7 199L127.9 199.5L127.4 197.8L126 200.4L124.9 203.8L124.3 207.4L124 210.7L123.6 212.8L122.5 215.8L121.2 218.5L119.9 220L129.5 175.8L129.5 172.9L129.5 171.1L128.3 162.4L128.4 157.8L130.2 156L130.2 155.2L126.4 154.4L124.5 150.8L123.2 146.3L121.3 142.7L121.8 141L121.5 139.5L121 138.1L120.5 136.5L120.6 132.5L120.1 131.2L119.4 130.9L119 129.5L118.6 128.2L117.2 125.9L116.6 124L116.6 122.4L116.4 118.7L117.5 114.4L117.5 114.3L116.4 111.4L116.2 108.7L115.7 106.9L115.5 104.7L114.2 100.8L113.7 97.8L113.1 95.7L113 94.9L113 93.3L112.1 91L111.9 88L112.3 86.5L114.5 85.7L120.7 84.7L122.4 83.9L124 82.7L125.4 81.4L114.3 84.7L112 85L110.7 84.8L108.9 83.7L107 79.5L107 75.8L107.8 69.9L107.1 66.3L107.5 64.9L108.2 63.6L115.3 57.9L118.7 54.2L119.9 49.4L121 48.6L123.3 47.5L125.9 46.7L127.9 45.4L128.7 44.1L129.7 41.3L130.6 40L132.3 38.8L134.1 38.4L137.7 38.3L139.6 37.6L143 35.3L144.9 34.6L160.3 32.2L162 31.3L164.6 29.1L165.5 28.5L166.2 28.3L167.9 28.3L169.8 27.5L172.8 25.5L173.7 26.7L174.6 28.7L174.3 34.3L174.6 36.4L175.9 37.3L177.4 36.9L179.2 36.1L181.2 35.9L183.2 36.7L184.7 38.1L185.5 40.1L185.3 42.3L184.2 44L182.6 45.3L179.7 47.1L176.8 49.9L172.9 55.4L172 57.7L171.8 60.2L173 62.5L176.5 63.8L177.3 64.9L177.5 66.6L177.1 69.7L177 69.9L185.7 70.4L190 69.2L190.1 69.2L193.4 65.9L194.4 64.3L195.6 63.1L197.1 62.4L198.7 62.7L200.5 62.6L201.5 60.9L202 58.8L202.4 57.3L204.4 56.6L204.7 60.1L205.3 63.8L208.5 63.8L209.2 63L209.6 62.2L210 61.5L211.1 61.2L213.8 61.3L220 59.9L222.8 58.4L224.4 58.8L227.1 60.8L228.9 61.6L234.3 61.8L232.7 65.9L232.8 67.1L234.4 68L236.2 68.2L238.3 67.9L240.3 67.2L241.8 66.1L242.4 65.2L242.5 64.3L242.7 63.5L243.4 62.9L244.2 62.9L245.7 63.9L246.7 64L248.1 64.5L249.3 66.2L250.3 68.5L250.7 70.5L252 69.4L254.5 66.8L255.8 65.9L257.3 65.6L260.9 65.7L262.8 65.4L269.9 63.1L273.1 61.1L274.1 59.8L275.2 58.2L275.4 56.1L274.8 51.9L275 50.1L275.7 49.3L277.3 48.2L279 47.2L280.5 47L283.7 49L286.7 51.5L289.9 52.9L293.4 51.4L295.8 49.7L296.7 50.2L298 50.9L300.5 52.7L303.3 53.3L309.5 52.8L311.9 51.4L312.5 47.5L315.6 48L319.2 53.5L322.2 54.3L329.3 54.1L332.7 53L334.1 50.3L336.5 51.3L337.8 52.8L338.2 55L337.4 60.6L338.2 61.5L340 61.7L342.6 62.6L341.4 65L339 75.6L338.6 76.8L337.8 77.9L337.3 79.1L337.6 80.3L338.2 81.4L338.7 82.6L339 85L339.5 87.5L340.8 89.6L343.7 90.6L344.7 90.4L346.2 89.6L347.6 88.7L348.2 87.9L348.9 87.3L350.3 87.4L358.4 89L363.3 90.7L367.8 93.6L372 97.9L373.4 99.8L374.4 101.1L369.6 107.9L367 110.6L366.4 111.9L366.5 112.9L366.8 113.8L366.7 114.7L362.9 120.6L362.9 121.8L359.8 122L358.4 122.5L357.1 123.5L357.4 123.6L357.4 124.4L357.3 125.4L357.1 126.1L356.7 126.2L355.5 126L355 126.1L351.9 131.1L348.7 134.3L346.8 135.8L345.4 136.8L339.6 139.3L338.7 139.9L332.1 140L330.3 140.3L329.2 141.6L325.6 146.9L324.9 148.8L324.3 149.8L320.8 152.8L319.5 154.4L319.1 155.4L319.3 158.6L318.5 160.9L314.6 166.7L313.2 168L310.5 168.3L304.3 167.8L302.3 168.8L302.2 168.8L301.8 171.3L300.8 173L301 174.6L301.9 176.1L305.1 179.4L306.5 181.7L308.6 186.9L309.5 189.7L310.3 190.7L311.8 191.1L312.9 191.9L313.4 193.6L313 195.2L311.3 195.8L311.2 199L311.3 199.9L311.6 201.3L311.5 202L311.3 202.7L311.1 204L311.1 206.5L311.3 208.3L312.6 212.6L313.4 216.9L313.6 219.2L313.6 220.8L312.9 223L310.6 227.2L310 229.2L310.2 231.5L311 232.8L312.1 234L313.2 235.7L313.7 238L313.5 239.5L311.1 242.8L309.3 247.4L309.9 251.6L312.2 255.4L315.6 258.5L313.8 261.6L312.9 262.5L308.6 265.7L308 266.4L307.6 267.4L307.5 268.5L307.5 269.5L307.2 270.3L305.4 271.6L303.4 271.7L301.5 271.5L300.8 271.6L299.5 271.9L295.2 274.7L293.4 275.5L292.5 276.7L291.5 279.7L290.7 281.2L291.5 283.1L292.2 287.5L293.4 289.3L294.6 289.6L297.3 290L298.4 290.4L299.4 291.4L300.8 293.5L303 296.3L307 303.5L305.3 306.4L304.8 307.8L305 309.2L304.6 310.3L304 313.5L303.7 314L302.8 314.8L302.5 315.3L302.5 316.1L302.8 317.4L302.8 318L302.7 319.2L302.6 321.4L302.2 322.6L299.7 326.4L298.8 326.9L296.5 327.9L295.7 328.6L295 330.3L295.1 331.7L295.5 332.9L295.7 334L295.3 335.2L294.1 337.3L293.7 338.6L293.6 339.8L293.9 340.6L294 341.6L292.9 344.4L291.4 345L276.7 346.8L273.6 346.7L271.4 345.4L269.7 345.9L265.7 345.8L263.9 346.2L262.2 346.9L260.9 347.3L239.3 346.2L239.4 346.6L240.2 348.4L243.4 357.4L245.2 359L248.2 363L249.9 364.6L253.2 366.4L254.1 367.5L255.1 370.4L256.6 371.6L258.7 372.6L262.9 373.8L263.6 375.1L263.6 377.8L263.1 380.8L262.3 382.7L261.8 384.5L261.9 387.4L262.3 390.1L263.1 391.6L265 393.1L269.9 399.3L268.6 401.6L268.4 404.4L269.2 407L270.6 409L273.1 410.4L275.8 411.1L278.2 412.2L279.4 414.7L279.2 416L278.1 418.6L278.3 419.7L279.3 420.7L280.7 421.5L282.3 421.7L283.5 421.3L285.9 419.8L288.5 419.5L291.1 420.2L293.4 421.8L295 423.4L296.4 425.7L297.1 428.3L296.4 430.5L297.5 431.4L297.7 432.6L297.1 433.9L296.1 435.2L292.8 441.8L290.5 444.9L288.4 446.7L289.8 449.3L289.3 451.3L289.4 453.1L288.6 453.7L287.3 454.7L286.1 456L284.5 456.8L279.9 457.8L278.9 458.6L278.4 459.9L277 461.5L275.4 462.9L273.8 463.5L272.4 464.7L268 468.4L267.8 468.9L266.9 470.6L266.6 471.5L265.9 476L265.7 478.9L265.8 480.3L265.9 481.3L266.4 482.1L267.1 482.5L267.6 482.9L268 483.9L267.4 485.7L263.2 491.9L261.4 498.4L260.4 500L261.6 501.7L261.5 503.2L260.5 504.6L259.1 506.2L260.4 506.9L263.3 509L273.9 522.9L274.3 523.6L274.9 525.3L275.4 526.1L276.1 526.9L277.8 528.2L278.3 528.8L282.3 539.3L283.3 540.2L284.6 541.5L286.2 541.5L288.7 541L291.1 539.9L292.4 538.1L292.9 538.3L293.2 538.4L295.8 537.5L298.6 537.3L299.9 538.3L300.2 538.5L299.2 542.2L298.5 544.1L297.1 548.5L295.2 552.4L294.4 556.3L293.4 558L292.6 561.1L290.1 561.4L284.4 559L282.7 558.8L281.8 559.8L280.8 562.5L279.8 563.9L279 564.4L277.7 564.8L276.5 565.5L275.2 565.3L274 564.9L272.7 564.8L271.6 565.6L268.4 566.2L267.7 567L267.8 568.1L268.1 569.3L268.1 570.6L267.6 572.9L265.4 579L264.3 583.4L261.6 588.4L252.4 596.4L250.6 599L249.2 602.9L248.4 609.2L247.8 611.1L247.2 612.2L244.5 615.1L243.6 615.7L243.8 616.5L243.7 617.1L243.5 617.7L243.4 618.4L242.4 619.6L242 620.2L242.1 621.5L242.2 621.7L242.6 621.6L243.2 623.4L243.2 624.3L243.5 625.1L243.5 625.2L244.4 626.5L245.1 627.3L246.9 628.8L247.4 629.6L248.1 632L248.7 635.2L249 638L248.8 639.5L250.5 643.5L251.3 653.8L252.2 658.1L251.6 660.1L252.1 663L253.6 668.7L253.9 669.3L254.1 669.9L254.4 670.3L255 670.5L255 671.3L254.2 672.3L252.6 671L250.4 670.4L248.1 670.3L246 670.5L243.8 671.4L239.8 674.3L238.1 675L232.3 678.9L231.5 680L216.3 690.7L213 693.9L211.6 693.8L210 693.1L207.9 692.7L201.8 692.6L200 691.9L199.2 693.4L198.1 693.2L196.8 692.4L195.9 691.9L196.9 693.5L197.2 694.3L197.3 695.4L195.1 692L191.5 688.8L184.3 684.7L180.3 683.8L177.1 682.3L173.7 682.4L165.7 683.6L162.3 682.4L158.5 681L155.5 682.4L151.1 683L146.8 681.3L146.6 681.5L141.3 678.4L137 677.6L132.3 678L130.8 678.4L129.5 679.4L126.4 682.9L120.2 682.9L119 683.3L116.4 685L115.1 685.6L113.6 685.7L111.3 686.4L109.1 688.4L107.1 687.6L105.3 689.4L104.5 690.1L103.4 690.5L101.4 692.3L100.4 692.7L98.9 692.1L97.8 690.9L96.7 690.2L95.2 690.9L95.9 687.3L96.4 685.5L96.9 684.7L100.8 678.3L102.3 674.7L103.6 671.7L102.7 667.8L104.5 666L106.9 663.5L108.3 657.8L107.5 655.6L106.7 653.5L108.3 650.2L111.1 647L111.7 643.8L113.4 639.5L114.2 635.4L114.6 633.7L115.2 630.2L115.5 624.3L114.9 621.2L113.9 619.1L112.6 617.5L112.3 615.8L113.7 610.1L114.2 606.6L115.1 603.2L116.4 602.6L119.2 602.1L119.8 598.9L119.8 598.4L118.8 599.3L116.6 599.9L114.1 600L113.3 597.7L114 591.1L114.9 586.5L115.3 584.1L115.1 579.8L114.5 576.8ZM209.2 694L209.4 694.4L209.7 695.4L209.1 695.8L209 696.2L207.2 697.5L204.6 698.1L201.9 698L199.4 697.2L199.4 696.2L204.6 697L206.6 696.2L209 693.6ZM89.5 456L87.7 457.9L87 457.7L87.9 455.4L88.9 453.5L90 452.3L90.6 451.8L90.9 451.5L91.5 451.2L91.5 452L90.9 453.9Z","es":"M451.2 802.4L451.1 815.2L433.8 822.5L432 818.6L426.1 814.7L423.7 815.6L415.4 812.3L403.3 799.5L396.6 800.4L391.3 798.8L384.5 787L379.1 783.9L376.6 775.3L373.2 771.2L367 757.1L364 754.1L366.1 753.7L369.2 756.7L371.9 762.1L377.1 756.8L372.6 757.1L371.5 748.7L366.7 744L355.5 740.8L351.2 728.3L353.5 723.8L360.4 720.3L361.2 708.8L364.6 705.7L372.7 706.4L375.5 702.5L371 704.9L366.6 703.3L360.5 706.5L360.3 717L356.2 718.6L345 698.9L320.5 680.5L305.7 672.1L303.2 665.8L309.7 655.4L301.9 663.4L298.7 663.4L302.2 671.3L284.9 664.6L282.3 665.8L286.4 666.9L262.2 667.6L256.9 670.4L253.6 668.7L248.1 632L242.1 621.5L243.6 615.7L247.8 611.1L250.6 599L261.6 588.4L264.3 583.4L268.1 570.6L267.7 567L279 564.4L282.7 558.8L292.6 561.1L300.2 538.5L292.4 538.1L284.6 541.5L282.3 539.3L278.3 528.8L263.3 509L259.1 506.2L261.5 503.2L260.4 500L263.2 491.9L268 483.9L265.8 480.3L266.9 470.6L279.9 457.8L289.4 453.1L288.4 446.7L297.7 432.6L296.4 425.7L291.1 420.2L279.3 420.7L278.2 412.2L270.6 409L268.4 404.4L269.9 399.3L262.3 390.1L261.8 384.5L263.6 375.1L255.1 370.4L253.2 366.4L243.4 357.4L239.3 346.2L260.9 347.3L271.4 345.4L276.7 346.8L292.9 344.4L295.7 334L295 330.3L302.2 322.6L302.5 315.3L307 303.5L299.4 291.4L293.4 289.3L290.7 281.2L293.4 275.5L307.2 270.3L308 266.4L315.6 258.5L309.9 251.6L309.3 247.4L313.7 238L310 229.2L313.6 220.8L311.1 206.5L311.3 195.8L313.4 193.6L309.5 189.7L300.8 173L302.2 168.8L304.3 167.8L314.6 166.7L318.5 160.9L319.5 154.4L330.3 140.3L338.7 139.9L345.4 136.8L355 126.1L357.1 126.1L357.1 123.5L362.9 121.8L366.7 114.7L367 110.6L374.4 101.1L367.8 93.6L358.4 89L348.9 87.3L344.7 90.4L340.8 89.6L337.3 79.1L342.6 62.6L337.4 60.6L337.8 52.8L334.1 50.3L332.7 53L322.2 54.3L319.2 53.5L315.6 48L312.5 47.5L311.9 51.4L309.5 52.8L300.5 52.7L295.8 49.7L289.9 52.9L280.5 47L275 50.1L275.2 58.2L273.1 61.1L262.8 65.4L255.8 65.9L250.7 70.5L248.1 64.5L243.4 62.9L240.3 67.2L234.4 68L232.7 65.9L234.3 61.8L228.9 61.6L222.8 58.4L205.3 63.8L204.4 56.6L202.4 57.3L200.5 62.6L195.6 63.1L190.1 69.2L177 69.9L177.3 64.9L173 62.5L172 57.7L176.8 49.9L184.2 44L185.5 40.1L181.2 35.9L174.6 36.4L174.6 28.7L172.8 25.5L160.3 32.2L132.3 38.8L127.9 45.4L119.9 49.4L117.3 53.5L108.5 59.8L106.9 59.2L105.5 29.9L112.3 28.5L112.6 26.2L110.3 24.5L113.4 22.8L114.4 19.8L132.8 5.2L132.4 0.2L127.5 6.6L116.5 11.7L108.2 12.1L109.7 5.9L112.3 6.9L111.9 1.1L117.8 0.9L129.5 -11.8L125.6 -11.6L119.2 -7.4L110.6 -7L108.2 -8.4L106.2 -13.7L100.7 -15.5L106.9 -19L108.9 -17.5L107.6 -15.5L112.3 -14.5L113.7 -19.8L112.7 -28.5L117.4 -33L121.9 -43.9L116.5 -37.7L111 -43.1L109.3 -38.8L110.3 -37.7L108.1 -34.7L105.5 -35L106.1 -36.4L101.4 -33.2L102.8 -31.6L98 -29.7L93.8 -23.4L91.7 -29.6L87.9 -31.9L92 -46.4L105.2 -57.4L106.2 -62.4L104.2 -63.5L103.7 -60.5L99.9 -57.7L90.1 -57.7L90.4 -55.5L88.1 -53.1L85 -52.8L81.5 -60L85 -62.7L80.9 -65.8L80.1 -69.3L81.5 -73.6L75.4 -77.7L75.4 -74.8L72.6 -76.5L67.7 -70.5L65.8 -75L69 -84.3L545 -84.3L545 743.7L542.5 748.1L536.2 749L533.5 754.6L527 758.4L504.7 757.7L495.6 764.1L488.8 764.7L476.3 770L469.6 784.8L465.9 787.4L466.5 789.5L461.6 799L461.1 805.1L454.4 800.1Z"},"mad":{"b":[-17.35,-16.2,32.35,33.17],"c":0.840944582298169,"s":299.86983488772375,"W":290,"H":246,"o":"M208.8 189.1L206.7 186.4L205.1 183.5L204.1 180.4L203.7 176.8L208 180.8L212.7 187.7L216.4 195.8L217.6 203.4ZM137.1 153.9L126.6 157.7L114.5 158.5L94.1 156.8L52.2 139.3L42.7 133.1L34.2 125.8L27.4 117.2L25.2 112L24.7 106.6L26.1 102.4L29.9 100.6L31.5 99.2L37.8 90.4L40 89.1L41.6 88.7L43.5 89.1L46.4 90.4L49 92.6L55 99.2L57.6 100.6L59.1 100.9L64.6 102.6L71.1 106.7L77.9 107.3L84.7 105.8L89.6 102.7L93.3 101L98.9 99.6L108.5 98.6L112.7 100.1L120.3 105.7L123.4 107L136.5 116.9L139.3 118.6L142.3 119.3L151.9 119.7L156.3 120.9L160.5 123.4L163 121.6L165.7 120.9L168.3 121.6L170.8 123.4L166.5 124.5L157.6 128.6L154.4 129.5L151.3 131.8L143.2 142.1L141.5 144.9ZM251.5 37.9L248.6 40.7L245 41.4L240 39L240 37L242.6 36.8L244.6 35.6L246.1 33.5L249.2 23.9L254.4 19.2L260.5 17.8L265.8 20.6L267.5 18.4L267.4 27.2L268.3 30.7L271 32.9L262.1 31.2L258.3 31.2L254.7 33.8Z"},"aco":{"b":[-31.45,-24.95,36.8,39.85],"c":0.7845058662180011,"s":49.02645106652477,"W":250,"H":150,"o":"M246.3 139.2L247 140.1L247.4 141.2L247.6 142.2L247 142.9L245.7 142.8L243.5 142L242.2 142.4L241.6 142.4L241.3 141.9L241 141.3L240.6 140.7L240.3 140.2L240.7 139.7L241.5 139L242.9 138.6L244.4 138.5L245.5 138.7ZM242 98L242.9 99.4L243 101.2L242 102.7L240.6 103.4L235.5 104.1L233.8 104.6L231.9 104.7L230.2 104.7L229.3 104.7L228.6 105.1L227.6 104.4L226.6 104L224.4 103.4L221 103.2L216.3 99.7L215 97.9L215.7 95.3L218.7 95L219.7 95.3L221 96.5L221.2 96.9L221.3 97.4L221.4 97.9L221.6 98.3L221.9 98.4L226.8 99.1L227.4 98.9L228.4 98.2L228.9 98L229.2 98.1L230 98.8L230.4 99.1L231.1 98.7L235 97.5L240.5 97.3ZM130.2 69L130.9 69.5L131.1 70.6L130.6 71.2L129.4 71.2L126.4 70.7L125.6 70.8L124.8 71.1L123.4 72.2L122.9 71.9L122.6 71.3L122.1 70.8L121.3 70.5L115.8 70.4L115 70.8L112.5 68.4L111.6 66.9L111.6 64.8L112.7 63.7L114 63.4L116.7 63.4L118.3 63.7L122.1 66.1L123.5 66.7L123.6 66.8L124 66.9L124.8 67.6L125.2 67.8L126 67.9L128.5 68.8ZM109.8 63.6L109.5 63.7L108.3 64.2L107.9 64.5L108.2 64.7L108.3 64.9L108.4 65L108.7 65.1L108.2 65.4L107.8 65.4L106.9 65.1L106.4 65.1L105.2 65.4L104.7 65.5L103.9 65L102.9 63.5L102.1 62.8L100.3 61.7L100.3 61.3L101.6 61.1L102.7 61L103.2 61L103.7 60.7L104 60.3L104.7 59.4L105 59.1L108.4 60.6L109.2 61.4ZM139.7 62.1L141.2 62.9L141.9 63.8L141.3 64L140.5 64.1L139 64.1L138.4 63.9L137.1 63.2L136 63L135.3 62.7L134.7 62.4L134.1 61.9L133.6 61.6L132.5 61.8L131.9 61.4L131.4 61.8L131 61.6L130.3 60.7L129.8 60.4L125.9 59.1L125.2 58.5L124.4 57.3L124.1 57.1L123.8 57.1L123.7 57.2L123.5 57.2L123.2 57.1L123.1 56.9L123.1 56.7L123.1 56.5L122.8 56.4L122.5 56.2L120.7 54.7L120.5 54.3L120.6 53.7L121.3 54L122.5 54.8L123.1 55L123.7 55.1L131.4 58L136.9 61.1ZM170.2 56.9L169.3 57.2L169.1 57.4L169 57.8L169.2 58.6L169.1 59.1L168.8 59.3L167.7 59.8L166.8 59.4L164.2 59.4L163.3 58.7L162.8 59.3L162.4 59.3L161.4 58.7L160.4 58.5L159.4 58.4L158.6 58L157.6 57.1L156.8 56L156.4 55L156.1 53.5L157 52.3L158.4 51.6L159.7 51.3L165.6 51.7L166.7 52.2L168.3 53.1L169.5 54.2L169.7 55.2L169.6 55.7L169.9 56L170.3 56.2L170.4 56.7ZM132.5 40.9L131.7 40.7L131 40.4L130.3 39.9L129.9 39.1L129.9 38.4L130.6 36.9L131 36.6L131.4 36.5L131.8 36.6L132.2 36.9L132.4 36.5L133 37.4L134.3 38.4L134.9 39.1L135.2 39.9L134.7 40.5L134 40.8L133.3 40.9ZM9.7 17.1L10.1 17.3L10.7 17.4L11.2 17.1L11.9 18L12.2 18.8L12.2 20.9L12 22L11.3 23.4L10.5 24.2L9.9 23.8L9.1 24.1L8.3 24.2L7.5 24.1L7 23.8L6.6 23.1L6.4 22.2L6.3 21.3L6.7 20.8L6.5 19.9L6.7 19.3L7 18.5L7.2 17.6L7.5 16.8L8.1 16.3L8.9 16.1L9.6 16.1L9.3 16.7ZM14.1 6.2L14.2 7.7L13.5 9.1L12.2 9.4L12.2 9.1L11.6 7.5L11.4 7.3L11.6 6.8L11.9 6.3L12.3 6L12.8 6Z"}};
const ZONA={cont:{x:88,y:6,k:.82},aco:{x:12,y:222,k:.43},mad:{x:12,y:446,k:.4667}};
/* Lugar de cada etapa no mapa (o texto é comparado sem acentos nem espaços), pelo nome da etapa (ou, se não disser nada, pelo nome do clube organizador). */
const LOCAIS=[[/monsaraz|alqueva/,38.433,-7.351],[/funchal/,32.645,-16.909],[/portosanto/,32.86,-16.63],[/machico/,32.717,-16.767],[/calheta/,32.72,-17.18],[/madeira/,32.645,-16.909],
  [/pontadelgada|saomiguel/,37.735,-25.67],[/praiadavitoria/,38.73,-27.06],[/angra/,38.655,-27.22],[/horta|faial/,38.535,-28.625],[/acores/,37.735,-25.67],
  [/caminha|moledo/,41.87,-8.86],[/vianadocastelo/,41.69,-8.83],[/esposende|ofir/,41.53,-8.78],[/povoadevarzim/,41.38,-8.77],[/viladoconde/,41.35,-8.75],[/matosinhos|leca/,41.18,-8.70],[/gaia/,41.13,-8.66],[/^porto$/,41.15,-8.65],[/espinho/,41.01,-8.65],
  [/aveiro|torreira|costanova/,40.64,-8.75],[/figueiradafoz/,40.15,-8.86],[/nazare/,39.60,-9.07],[/fozdoarelho|obidos/,39.43,-9.22],[/peniche|baleal/,39.36,-9.38],[/castelodebode/,39.56,-8.30],[/ericeira/,38.96,-9.42],[/cascais|guincho/,38.70,-9.42],[/oeiras/,38.69,-9.31],[/lisboa|alges/,38.70,-9.17],
  [/caparica|almada/,38.64,-9.24],[/lagoadealbufeira/,38.51,-9.17],[/sesimbra/,38.44,-9.10],[/setubal|troia/,38.51,-8.90],[/sines/,37.95,-8.87],[/milfontes/,37.72,-8.79],[/sagres|martinhal/,37.01,-8.93],[/lagos|meiapraia/,37.106,-8.671],[/alvor/,37.13,-8.60],[/portim/,37.12,-8.53],[/albufeira/,37.08,-8.26],[/vilamoura|quarteira/,37.07,-8.12],[/faro/,37.01,-7.95],[/olhao|fuzeta/,37.03,-7.83],[/tavira/,37.12,-7.64],[/vilarealdesantoantonio|montegordo/,37.19,-7.42]];
const localEtapa=st=>{ const t=v=>norm(v||''), f=x=>LOCAIS.find(l=>l[0].test(x)); return f(t(st.name))||f(t(st.club&&clubName(st.club))); };
/* Só o lugar, tirado do nome da prova («Windsurfer Open Regata Setúbal» → «Setúbal»), para caber no mapa */
const lugarNoNome=st=>{ const W=String(st.name).split(/\s+/), l=localEtapa(st); if(l) for(let n=1;n<=W.length;n++) for(let i=0;i+n<=W.length;i++){ const t=W.slice(i,i+n).join(' '); if(l[0].test(norm(t))) return t.replace(/[,;:·–-]+$/,''); } return st.name; };
/* «20–23 mar», «30 set–5 out» */
function datasCurtas(st){ const L=diasEtapa(st).slice().sort(); if(!L.length) return ''; const d=i=>+i.slice(8), m=i=>MESES[+i.slice(5,7)-1], a=L[0], b=L[L.length-1];
  return a===b?`${d(a)} ${m(a)}`:m(a)===m(b)?`${d(a)}–${d(b)} ${m(b)}`:`${d(a)} ${m(a)}–${d(b)} ${m(b)}`; }
const NOME_DIST={'Viana do Castelo':[2,2],Aveiro:[14,0],Leiria:[12,0],'Setúbal':[16,8],'Évora':[-14,0]};
function desenharMapa(box){ if(!box) return; const F='Barlow Semi Condensed,Barlow,sans-serif', nomes=box.clientWidth>=460, logos=Object.assign({},LOGO_BASE,S.logos||{}), usados={};
  const traco='stroke-linejoin="round" vector-effect="non-scaling-stroke"', grupo=(k,h)=>`<g transform="translate(${ZONA[k].x} ${ZONA[k].y}) scale(${ZONA[k].k})">${h}</g>`, c=GEO.cont;
  const ilhas=(k,n)=>{ const z=ZONA[k], g=GEO[k]; return `<rect x="${z.x-5}" y="${z.y-5}" width="${g.W*z.k+10}" height="${g.H*z.k+10}" rx="8" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-opacity=".45"/><text x="${z.x-3}" y="${z.y-11}" fill="#fff" font-size="14" font-weight="700" font-family="${F}">${n}</text>`+grupo(k,`<path d="${g.o}" fill="#f4f8f5" stroke="${k==='aco'?'#f4f8f5':'#06303d'}" stroke-width="1" ${traco}/>`); };
  const marca=st=>{ const l=localEtapa(st); if(!l) return ''; const k=Object.keys(GEO).find(k=>{ const b=GEO[k].b; return l[2]>=b[0]&&l[2]<=b[1]&&l[1]>=b[2]&&l[1]<=b[3]; }); if(!k) return '';
    const g=GEO[k], z=ZONA[k], n=nEtapa(st), r=20, cv=l.join(), des=usados[cv]=(usados[cv]||0)+1; let x=z.x+(l[2]-g.b[0])*g.c*g.s*z.k, y=z.y+(g.b[3]-l[1])*g.s*z.k; if(des>1){ x-=46*(des-1); }
    const lg=st.club&&logos[st.club], nome=String(st.short||(st.prova?lugarNoNome(st):st.name)), cur=datasCurtas(st), o=`text-anchor="middle" stroke="#06303d" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke" fill="#fff" font-family="${F}" font-weight="700"`;
    const s=stageStatus(st), cor=s==='b-conf'?'#fff':s==='b-prov'?'#f4c20d':'#d3121b', ct=s==='b-conf'?'#00713a':s==='b-prov'?'#2b2100':'#fff';
    return `<a href="#etapas" data-gostage="${esc(st.id)}" class="pin" aria-label="${esc(`${n?n+'. ':''}${st.name}, ${st.dates||'datas a definir'}: ver ${n?'etapa':'prova'}`)}"><circle cx="${x}" cy="${y}" r="${r+2.2}" fill="#06303d" fill-opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>${
      lg?`<image href="${esc(lg)}" x="${x-14.5}" y="${y-13}" width="29" height="26" preserveAspectRatio="xMidYMid meet"/>`:`<g transform="translate(${x-10} ${y-13})"><path fill="#00713a" d="M8 0C17 6 20 14 18 20L8 21Z"/><path fill="#d3121b" d="M1 23h20l-3 3H4Z"/></g>`
      }<circle class="ring" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="2.5"/>${n?`<circle cx="${x+15}" cy="${y-15}" r="9" fill="${cor}" stroke="${cor==='#fff'?'#00713a':'#fff'}" stroke-width="1.5"/><text x="${x+15}" y="${y-10.6}" text-anchor="middle" fill="${ct}" font-size="12.5" font-weight="700" font-family="${F}">${n}</text>`:''}<text x="${x}" y="${y+r+15}" font-size="15" ${o}>${esc(nome)}</text>${cur?`<text x="${x}" y="${y+r+31}" font-size="13.5" ${o}>${cur}</text>`:''}</a>`; };
  /* as outras provas entram sem número */
  /* a etapa mais a sul desenha-se por último, para o nome ficar por cima */
  const E=S.stages.filter(localEtapa).sort((a,b)=>localEtapa(b)[1]-localEtapa(a)[1]);
  box.innerHTML=`<svg viewBox="0 0 400 628" role="group" aria-label="Mapa de Portugal por distritos, com Açores e Madeira, e as etapas da época"><defs><linearGradient id="mar" x2="0" y2="1"><stop stop-color="#23808f"/><stop offset="1" stop-color="#0c4152"/></linearGradient></defs><rect width="400" height="628" fill="url(#mar)"/>${grupo('cont',`<path d="${c.es}" fill="#fff" fill-opacity=".1"/><g fill="#f4f8f5" stroke="#a5bfc4" stroke-width=".9">${c.d.map(d=>`<path d="${d.p}" ${traco}><title>${d.n}</title></path>`).join('')}</g><path d="${c.o}" fill="none" stroke="#06303d" stroke-width="1.6" ${traco}/>${nomes?`<g fill="#3f5f66" font-size="11" font-weight="600" text-anchor="middle" font-family="${F}">${c.d.map(d=>`<text x="${d.l[0]+(NOME_DIST[d.n]||[0])[0]}" y="${d.l[1]+(NOME_DIST[d.n]||[0,0])[1]}">${d.n==='Viana do Castelo'?'V. Castelo':d.n}</text>`).join('')}</g>`:''}`)}${ilhas('aco','Açores')}${ilhas('mad','Madeira')}${E.map(marca).join('')}</svg>`; box.dataset.w=nomes; }
const mapaRO=new ResizeObserver(L=>L.forEach(x=>{ if(x.target.dataset.w!==String(x.target.clientWidth>=460)) desenharMapa(x.target); }));
/* logótipos usados no mapa enquanto o clube não tiver logótipo carregado no servidor */
/* Logótipos do CVL, do CTM, do Município de Reguengos de Monsaraz e do Clube de Vela do Sado (enviados pelo Rui); um logótipo gravado na base de dados passa à frente. */
const LOGO_BASE={CVSADO:'data:image/png;base64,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',CVLAGOS:'data:image/png;base64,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',CTM:'data:image/png;base64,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',CMRM:'data:image/png;base64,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'};
const CLUB_NAME={};
const fmtAt = iso => { try{ return new Date(iso).toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}); }catch(e){ return String(iso||''); } };
const fmtAt2 = iso => { try{ const d=new Date(iso), h=hojeISO(), k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'), ont=new Date(Date.now()-864e5), ko=ont.getFullYear()+'-'+String(ont.getMonth()+1).padStart(2,'0')+'-'+String(ont.getDate()).padStart(2,'0'), hr=d.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}); return (k===h?'Hoje':k===ko?'Ontem':d.toLocaleDateString('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric'}))+' '+hr; }catch(e){ return fmtAt(iso); } };
/* «Lido/novo»: guardado só neste dispositivo (sem login). Novo = publicado depois da última vez que abriu o quadro da etapa (máx. 24 h). */
const LIDO={};
function lidoRef(stId){ const k=stId||'geral'; if(LIDO[k]==null){ let g=0; try{ g=+localStorage.getItem('ca_lido_'+k)||0; }catch(e){} LIDO[k]=Math.max(g,Date.now()-864e5); } return LIDO[k]; }
function lidoMarca(stId){ try{ localStorage.setItem('ca_lido_'+(stId||'geral'),String(Date.now())); }catch(e){} }
const ehNovo = n => new Date(n.at||0).getTime()>lidoRef(n.stage);
const sortedNotices = f => (S.notices||[]).filter(f).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
/* ---------- Partilhar no WhatsApp (abre o WhatsApp com o texto escrito; quem envia escolhe o grupo) ---------- */
const podeWa = stId => { const st=stId&&stage(stId); return isAdmin() || !!(st&&(orgDe(st)||isJuizDe(st))); };
function waLink(stId, linhas, destino, rotulo){ const st=stId&&stage(stId), base=location.href.split('#')[0];
  const url=base+(st?'#'+destino+'-'+st.id:'');
  const txt=['*'+NOME_CAMP+(st?' · '+st.name:'')+'*',...linhas.filter(Boolean),'Ver: '+url].join('\n');
  return `<a class="wabtn" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${rotulo||'Enviar para o WhatsApp'}</a>`; }
function waAviso(n){ const t=String(n.text||''); return waLink(n.stage,[n.title, t.length>800?t.slice(0,800)+'…':t, okUrl(n.url)?'Documento: '+n.url:''],'quadro'); }
function noticeList(list, withStage){ return list.length?`<ul class="notices">${list.map(n=>`<li${ehNovo(n)?' class="nt-novo"':''}><div class="nt-meta">${ehNovo(n)?'<span class="nt-tag">NOVO</span> ':''}${esc(fmtAt2(n.at))}${withStage?' · '+esc(n.stage?((stage(n.stage)||{}).name||''):'Geral'):''}</div><b>${esc(n.title)}</b>${n.text?`<p>${esc(n.text).replace(/\n/g,'<br>')}</p>`:''}${okUrl(n.url)?/^nd/.test(n.id)?`<button class="sm" data-act="pedpdfpub" data-id="${esc(n.id.slice(2))}">Descarregar a decisão em PDF ⬇</button>`:`<a href="${esc(n.url)}" target="_blank" rel="noopener">Abrir documento ↗</a>`:''}${podeWa(n.stage)?`<div>${waAviso(n)}</div>`:''}</li>`).join('')}</ul>`:'<p class="mute">Ainda não há avisos.</p>'; }
function noticeBand(){ const l=sortedNotices(()=>true).slice(0,5); if(!l.length) return '';
  return `<section class="band"><div class="wrap"><h2>Quadro de avisos</h2>${noticeList(l,true)}</div></section>`; }
function secNotices(){ const l=sortedNotices(()=>true);
  const stOpt=`<option value="">Campeonato (geral)</option>`+S.stages.map(st=>`<option value="${st.id}">${esc(nomeEtapa(st))}</option>`).join('');
  return `<div class="card" style="margin-top:18px"><h2>Quadro de avisos</h2><p class="note">Os avisos aparecem logo na página pública, com a data e a hora em que são publicados.</p>
   <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:8px"><select id="nStage">${stOpt}</select><input id="nTitle" placeholder="Título (ex.: Aviso 1 – Alteração às Instruções de Regata)" style="min-width:18em"></div>
   <label class="f" style="margin-top:8px">Texto (opcional)<textarea id="nText" rows="3" style="width:100%"></textarea></label>
   <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:8px"><input id="nUrl" placeholder="Link de documento (opcional, https://...)" style="min-width:18em"><button class="pri" data-act="addnotice">Publicar aviso</button></div>
   ${l.length?`<div class="scroll" style="margin-top:12px"><table><thead><tr><th>Data</th><th>Etapa</th><th>Título</th><th></th></tr></thead><tbody>${l.map(n=>`<tr><td>${esc(fmtAt(n.at))}</td><td>${esc(n.stage?((stage(n.stage)||{}).name||''):'Geral')}</td><td>${esc(n.title)}</td><td>${semCom()&&avisoCom(n)?'<span class="mute">das comissões</span>':`<button class="sm ghost" data-act="rmnotice" data-id="${esc(n.id)}">Apagar</button>`} ${waAviso(n)}</td></tr>`).join('')}</tbody></table></div>`:''}</div>`; }
function gasFootLink(){ return CAP.gas&&V.role!=='public'?` · Sessão: ${esc(CAP.me||'')} · <button type="button" class="linkbtn" data-act="gassair">Sair</button><span class="pdfst">${V.pdfStatus?' · '+esc(V.pdfStatus):''}</span>`:''; }
function loginBox(){ return ''; }
function viewLogin(){
  if(V.atlNova) return viewCriarConta();
  if(V.trNova) return viewTreinReg();
  if(V.rec) return viewRecuperar();
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1><div class="card" style="max-width:440px;margin-top:14px"><h2>Entrar</h2><p class="note">Acesso da AFWP, dos clubes, dos treinadores, dos oficiais e dos atletas.</p>${V.loginMsg?`<div class="msg err">${esc(V.loginMsg)}</div>`:''}${V.loginOk&&!V.loginMsg?`<div class="msg ok">${esc(V.loginOk)}</div>`:''}
   <label class="f" style="margin-top:8px">Utilizador<input id="gasUser" autocomplete="username" autocapitalize="off"></label>
   <label class="f" style="margin-top:8px">Palavra-passe<input id="gasPass" type="password" autocomplete="current-password"></label>
   <div class="row" style="margin-top:12px;align-items:flex-start"><span style="display:flex;flex-direction:column;gap:10px;min-width:9em"><button class="pri" type="button" data-act="gasentrar">Entrar</button><button class="pri" type="button" data-act="atlnova">Criar conta</button></span><span style="margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:4px"><button type="button" class="linkbtn" data-act="recinicio">Esqueci-me da palavra-passe</button><button type="button" class="linkbtn" data-act="recuinicio">Esqueci-me do utilizador</button></span></div>
   <p class="note" style="margin-top:16px"><b>Ainda não tem conta?</b> Carregue em «Criar conta» e use a sua licença desportiva e os seus dados pessoais.</p><p class="note">Treinador ou oficial? Crie primeiro a sua conta e, depois de entrar, peça o acesso em «Dados da conta».</p><p class="note">Clubes: peçam a conta à AFWP.</p></div></div></section>`; }
/* Esqueci-me da palavra-passe: código de 6 algarismos enviado para o e-mail registado (válido 30 minutos) */
function viewRecuperar(){ const R=V.rec, msg=R.msg?`<div class="msg ${R.msg[0]}">${esc(R.msg[1])}</div>`:'';
  const cab=`<section class="band"><div class="wrap"><h1>A minha conta</h1><div class="card" style="max-width:440px;margin-top:14px"><h2>${R.modo==='user'?'Nome de utilizador':'Nova palavra-passe'}</h2>`, fim='</div></div></section>';
  if(R.modo==='user'&&R.passo===2) return cab+`<div class="msg ok">Pedido enviado.</div><p class="note">Se houver uma conta com <b>${esc(R.q)}</b> e com e-mail registado, enviámos o nome de utilizador para o e-mail dessa conta. Veja também a pasta de spam ou de lixo. Se não receber nada, fale com a AFWP.</p><p class="note">Depois entre com esse utilizador. Se também não se lembra da palavra-passe, carregue em «Esqueci-me da palavra-passe».</p>
   <div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="recvoltar">Entrar</button><button type="button" data-act="recinicio">Esqueci-me da palavra-passe</button></div>`+fim;
  if(R.modo==='user') return cab+`<p class="note">Escreva a sua licença desportiva ou o e-mail registado na sua conta. Enviamos o seu nome de utilizador para o e-mail registado.</p>${msg}
   <label class="f" style="margin-top:8px">Licença desportiva ou e-mail<input id="recuQ" autocomplete="email" autocapitalize="off" maxlength="80" value="${esc(R.q||'')}"></label>
   <div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="recuenviar">Enviar</button><button class="ghost" type="button" data-act="recvoltar">Voltar</button></div>`+fim;
  if(R.passo==='feito') return cab+`<div class="msg ok">Palavra-passe definida. Já pode entrar com a nova palavra-passe.</div><div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="recvoltar">Entrar</button></div>`+fim;
  if(R.passo===2) return cab+`<p class="note">Se o utilizador <b>${esc(R.user)}</b> existir e tiver e-mail registado, enviámos para esse e-mail um código de 6 algarismos, válido durante 30 minutos. Veja também a pasta de spam ou de lixo. Se não tiver e-mail registado, fale com a AFWP.</p>${msg}
   <label class="f" style="margin-top:8px">Código recebido<input id="recCod" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label>
   <label class="f" style="margin-top:8px">Nova palavra-passe (mínimo 6)<input id="recNova" type="password" autocomplete="new-password"></label>
   <label class="f" style="margin-top:8px">Repita a nova palavra-passe<input id="recNova2" type="password" autocomplete="new-password"></label>
   <div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="recdef">Definir palavra-passe</button><button type="button" data-act="recpedir">Pedir outro código</button><button class="ghost" type="button" data-act="recvoltar">Voltar</button></div>`+fim;
  return cab+`<p class="note">Escreva o seu nome de utilizador. Enviamos um código para o e-mail registado na sua conta, para definir uma nova palavra-passe.</p>${msg}
   <label class="f" style="margin-top:8px">Utilizador<input id="recUser" autocomplete="username" autocapitalize="off" value="${esc(R.user||'')}"></label>
   <div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="recpedir">Enviar código</button><button class="ghost" type="button" data-act="recvoltar">Voltar</button></div>
   <p class="note" style="margin-top:14px">Não se lembra do utilizador? <button type="button" class="linkbtn" data-act="recuinicio">Esqueci-me do utilizador</button></p>`+fim; }
/* Dados da conta: igual para todos (botão junto a «Terminar sessão»). Atleta: contactos, palavra-passe e pedidos de treinador/oficial.
   Clube, treinador, oficial e AFWP: e-mail para recuperar a palavra-passe e mudar a palavra-passe. */
const CU={d:null,busy:false};
function viewMinhaConta(){
  const corpo=isAthlete()?secAtlConta(minhasEnts()):secContaU()+cardJuntarLd()+cardInscreverStaff();
  const voltar=m=>`<div class="row" style="margin:${m}"><button type="button" class="pri" data-act="minhavoltar">← Voltar</button></div>`;
  return `<section class="band"><div class="wrap">${voltar('0 0 12px')}<h1>Dados da conta</h1><p class="note" style="margin-bottom:14px">${esc(CAP.me||'')}</p>
   ${isAthlete()&&V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}${corpo}</div></section>`; }
function secContaU(){
  if(!CU.d&&!CU.busy){ CU.busy=true; gasCall('contaU',CAP.code||'').then(t=>{ CU.d=JSON.parse(t); }).catch(e=>{ CU.d={ok:false,code:String(e&&e.message||e)}; }).finally(()=>{ CU.busy=false; render(); }); }
  const c=CU.d; if(!c) return '<p class="mute">A carregar a conta…</p>';
  if(!c.ok) return `<div class="msg err">Não foi possível ler a conta (${esc(c.code)}).</div>`;
  return `<div class="card" style="max-width:560px"><h2>Conta e contactos</h2><div class="grid2"><div class="fld"><span>Utilizador</span><div>${esc(c.user)}</div></div><div class="fld"><span>Nome</span><div>${esc(c.nome||'')}</div></div></div>
   ${c.email?'':'<div class="msg warn" style="margin-top:8px">Ainda não tem e-mail registado: sem ele não consegue recuperar a palavra-passe.</div>'}
   <label class="f" style="margin-top:8px;max-width:26em">E-mail * (para recuperar a palavra-passe)<input id="cuEmail" type="email" autocomplete="email" value="${esc(c.email||'')}"></label>
   <label class="f" style="margin-top:8px;max-width:26em">Telemóvel (opcional; não aparece ao público)<input id="cuTel" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" value="${esc(c.tel||'')}"></label>
   <label class="f" style="margin-top:8px;max-width:26em">Palavra-passe atual * (para confirmar qualquer alteração)<input id="cuAtual" type="password" autocomplete="current-password"></label>
   <h3 style="margin-top:14px">Mudar a palavra-passe <span class="mute" style="font-weight:400">(opcional)</span></h3>
   <label class="f" style="margin-top:4px;max-width:26em">Nova palavra-passe (mínimo 6)<input id="cuNova" type="password" autocomplete="new-password"></label>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="contaugrav">Gravar</button></div><div id="cuMsg"></div></div>`; }
/* Treinador, oficial ou gestor sem L.D.: junta a sua licença desportiva ao utilizador e passa também a atleta (uma pessoa = um utilizador).
   A L.D. tem de estar numa inscrição; a data de nascimento tem de ser a da inscrição. */
const JLD={msg:null,busy:false};
function cardJuntarLd(){ if(JLD.feito) return '<div class="msg ok" style="max-width:560px;margin-top:14px">Licença adicionada: já é também atleta, com o mesmo utilizador e a mesma palavra-passe.</div>'; if(isAthlete()||!CAP.gas||!CAP.code||String(CAP.ld||'').trim()||['club','admin','chegadas','public'].includes(V.role)) return '';
  return `<div class="card" style="max-width:560px;margin-top:14px"><h2>Adicionar a minha licença desportiva</h2><p class="note">Também é atleta? Indique a sua licença desportiva e a data de nascimento, iguais às da sua inscrição (feita pelo clube). Fica com o mesmo utilizador e a mesma palavra-passe e passa a ter também o separador de atleta.</p>
   <div class="grid2"><label class="f">Licença desportiva *<input id="jldLd" inputmode="numeric" maxlength="12" autocomplete="off"></label><label class="f">Data de nascimento *<input id="jldNasc" type="date" max="${hojeISO()}"></label></div>
   ${JLD.msg?`<div class="msg ${JLD.msg[0]}" style="margin-top:8px">${esc(JLD.msg[1])}</div>`:''}
   <div class="row" style="margin-top:12px"><button class="pri" data-act="jldok" ${JLD.busy?'disabled':''}>${JLD.busy?'A verificar…':'Adicionar a licença'}</button></div></div>`; }
const JLD_ERR={ld:'Licença desportiva inválida.',nascinv:'Indique a data de nascimento.',semins:'Não encontrámos nenhuma inscrição com esta licença. Peça ao seu clube para o inscrever (ou fale com a AFWP).',nasc:'A data de nascimento não é a da inscrição com esta licença. Confirme os dados ou fale com o seu clube.',existe:'Esta licença já está noutro utilizador. Fale com a AFWP.',conta:'Já existe uma conta de atleta com esta licença. Fale com a AFWP para juntar as duas contas.',jatem:'Este utilizador já tem licença desportiva.',bloq:'Demasiadas tentativas. Tente daqui a uma hora.',clube:'As contas de clube não têm licença desportiva.',denied:'A sessão expirou. Entre outra vez.'};
/* Atleta: cria a sua conta. A L.D. e a data de nascimento têm de ser iguais às da inscrição (uma conta por L.D.). */
function viewCriarConta(){ const f=ATL.nova||{}, v=k=>esc(f[k]||'');
  const inp=(k,lab,extra='')=>`<label class="f" style="margin-top:8px">${lab}<input data-an="${k}" value="${v(k)}" ${extra}></label>`;
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1><div class="card" style="max-width:480px;margin-top:14px"><h2>Criar conta</h2>
   <p class="note">É a conta de todos os que têm licença desportiva: atletas, treinadores e oficiais. Treinadores e oficiais pedem depois o acesso em «Dados da conta».</p>
   <p class="note">Pode criar a conta mesmo antes de se inscrever. A conta fica <b>ativa</b> quando houver uma inscrição sua no Windsurf Nacional com a mesma licença desportiva e a mesma data de nascimento; até lá vê o mesmo que o público. Se já está inscrito, a data tem de ser igual à da inscrição (se não estiver certa, fale com o seu clube). Cada licença só pode ter uma conta. Com a conta vê os seus dados e resultados, corrige a vela e os contactos, inscreve-se nas etapas e entrega pedidos aos oficiais sem pôr a data de nascimento.</p>
   ${ATL.err?`<div class="msg err">${esc(ATL.err)}</div>`:''}
   <label class="f" style="margin-top:8px">Licença desportiva <span class="mute">/ Sailing licence</span><select data-an="lt"><option value="">Portuguesa (FPV)</option><option value="x" ${f.lt==='x'?'selected':''}>Estrangeira / Foreign</option></select></label>
   <div data-lt="p" ${f.lt==='x'?'hidden':''}>${inp('ld','Número da licença desportiva *','maxlength="20" inputmode="numeric" autocomplete="off"')}</div>
   <div data-lt="x" ${f.lt==='x'?'':'hidden'}><label class="f" style="margin-top:8px">País da licença * <span class="mute">/ Country</span><select data-an="pais">${paisOpt(f.pais,'escolher / choose')}</select></label>
   ${inp('lic','Número da licença <span class="mute">/ Licence number (letras e números / letters and numbers)</span>','maxlength="24" autocomplete="off" autocapitalize="characters"')}
   <p class="note">Se não tem número de licença, deixe em branco: fica por conferir e mostra-a na confirmação presencial.<br><span lang="en">No licence number? Leave it empty: it will be checked at registration.</span></p></div>
   ${inp('nasc','Data de nascimento *','type="date" max="'+hojeISO()+'"')}
   ${inp('nome','Nome <span class="mute">(primeiro e último; obrigatório se ainda não estiver inscrito)</span>','maxlength="60" autocomplete="name"')}
   ${inp('user','Nome de utilizador * <span class="mute">(3 a 30: letras sem acentos, números, . _ -)</span>','maxlength="30" autocapitalize="off" autocomplete="username"')}
   ${inp('senha','Palavra-passe * <span class="mute">(pelo menos 6 caracteres)</span>','type="password" maxlength="100" autocomplete="new-password"')}
   ${inp('senha2','Repita a palavra-passe *','type="password" maxlength="100" autocomplete="new-password"')}
   ${inp('tel','Telefone do atleta','maxlength="30" inputmode="tel"')}
   ${inp('email','Email * <span class="mute">(do atleta ou do responsável; serve para a AFWP poder enviar mensagens)</span>','maxlength="80" type="email" autocomplete="email"')}
   <div id="anResp"${eMenor(f.nasc)?'':' hidden'}><h3 style="margin-top:14px">Responsável (pai ou mãe)</h3><p class="note">Para menores de 18 anos. Só o próprio atleta altera estes dados, na sua conta.</p>
   ${inp('respNome','Nome do responsável','maxlength="80"')}${inp('respTel','Telefone do responsável','maxlength="30" inputmode="tel"')}${inp('respEmail','Email do responsável','maxlength="80" type="email"')}</div>
   <input data-an="site" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
   <div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="atlcriar" ${ATL.busy?'disabled':''}>${ATL.busy?'A criar…':'Criar conta'}</button><button type="button" class="ghost" data-act="atlvoltar">Voltar</button></div></div></div></section>`; }
document.addEventListener('input', ev=>{ const t=ev.target; if(t&&t.dataset&&t.dataset.an==='lt') document.querySelectorAll('[data-lt]').forEach(d=>{ d.hidden=(d.dataset.lt==='x')!==(t.value==='x'); }); if(t&&t.dataset&&t.dataset.an==='nasc'){ const d=document.getElementById('anResp'); if(d) d.hidden=!eMenor(t.value); } });
const ATL_ERR={pais:'Escolha o país da licença.',resptel:'O telefone do responsável não parece válido.',respemail:'O email do responsável não parece válido.',nome1:'O primeiro nome não pode mudar (pode corrigir os outros nomes). Para outras mudanças, fale com a AFWP.',nascinv:'A data de nascimento não é válida.',nome:'Ainda não está inscrito: escreva o seu nome (primeiro e último).',temconta:'Esta licença desportiva já tem acesso à página (utilizador de clube, treinador ou oficial). Entre com esse utilizador: o separador «Eu, atleta» tem os seus dados. Se não se lembra do utilizador, use «Esqueci-me do utilizador» na página de entrada.',ld:'A licença desportiva deve ter só algarismos (até 12).',nasc:'A data de nascimento não é igual à da inscrição. Confirme a data ou fale com o seu clube.',semnasc:'A sua inscrição ainda não tem a data de nascimento. Peça ao seu clube para a acrescentar e depois crie a conta.',existe:'Já existe uma conta para essa licença desportiva. Se se esqueceu do utilizador ou da palavra-passe, use «Esqueci-me do utilizador» ou «Esqueci-me da palavra-passe» na página de entrada. Se não foi criada por si, fale com a AFWP.',usado:'Esse nome de utilizador já existe. Escolha outro.',user:'O nome de utilizador deve ter 3 a 30 caracteres: letras sem acentos, números, ponto, hífen ou sublinhado.',senha:'A palavra-passe deve ter pelo menos 6 caracteres.',bloq:'Demasiadas tentativas com essa licença. Espere uma hora e tente outra vez.',senhaAtual:'A palavra-passe atual não está certa.',email:'O email é obrigatório e tem de ser válido.',emailclube:'Esse e-mail pertence a uma conta de clube. Use um e-mail pessoal.'};
async function atlCriar(){ const f={}; document.querySelectorAll('[data-an]').forEach(i=>f[i.dataset.an]=i.value.trim()); f.user=(f.user||'').toLowerCase();
  ATL.nova={lt:f.lt,pais:f.pais,lic:f.lic,ld:f.ld,nasc:f.nasc,nome:f.nome,user:f.user,tel:f.tel,email:f.email,respNome:f.respNome,respTel:f.respTel,respEmail:f.respEmail}; ATL.err='';
  if(f.lt==='x'){ f.ld=''; if(!f.pais){ ATL.err='Escolha o país da licença. / Choose the country of your licence.'; render(); return; } if(f.nome.split(/\s+/).length<2){ ATL.err='Escreva o primeiro e o último nome. / Write your first and last name.'; render(); return; } } else { f.pais=''; f.lic=''; }
  if((!f.ld&&!f.pais)||!f.nasc||!f.user||!f.senha||!f.email){ ATL.err='Preencha a licença, a data de nascimento, o utilizador, a palavra-passe e o email.'; render(); return; }
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)){ ATL.err='O email não parece válido.'; render(); return; }
  if(f.senha!==f.senha2){ ATL.err='As duas palavras-passe não são iguais.'; render(); return; }
  delete f.senha2; delete f.lt; ATL.busy=true; render();
  try{ const r=JSON.parse(await gasCall('criarContaAtleta',f));
    if(r.ok){ if(f.pais) await recarregarEstado(); r.user=f.user; ATL.nova={}; V.atlNova=false; gasSessao(r); sesGrav(r); V.sec='meus'; V.msg=['ok','Conta criada com o utilizador «'+f.user+'».'+(r.estado&&r.estado!=='ok'?'':' Já está ativa.')]; }
    else ATL.err=ATL_ERR[r.code]||('Não foi possível criar a conta ('+r.code+').'); }
  catch(e){ ATL.err='Não foi possível criar a conta: '+String(e&&e.message||e); }
  finally{ ATL.busy=false; render(); } }
async function gasEntrar(user, pass){
  V.loginMsg=''; V.loginOk=''; 
  try{ const r=JSON.parse(await gasCall('entrar', user, pass, MOD));
    if(r.ok){ r.user=String(user||'').trim().toLowerCase(); gasSessao(r); sesGrav(r); trazerRascunho(); V.sec=r.tipo==='chegadas'?'chegadas':r.tipo==='juiz'?'juri':r.tipo==='treinador'?'slist':r.tipo==='atleta'?'meus':r.clube==='AFWP'?'admin':'chegadas'; render(); return true; }
    V.loginMsg=r.code==='modal'?'Esta conta não tem acesso a esta página.':r.code==='pendente'?'O seu pedido de acesso ainda aguarda a validação do clube (ou da AFWP).':'Utilizador ou palavra-passe errados.'; render();
  }catch(e){ V.loginMsg='Não foi possível entrar: '+String(e&&e.message||e); render(); }
  return false; }
/* Treinadores: registo, validação pelo clube e mudança de clube */
const TR={clubes:null,lista:null,minha:null,err:'',feito:''};
const TR_ERR={tel:'Telemóvel inválido: use só algarismos e espaços (pode começar por +).',recq:'Escreva a sua licença desportiva (só algarismos) ou o e-mail registado na conta.',user:'O utilizador tem de ter 3 a 30 letras, números, ponto, hífen ou _ (sem espaços).',nome:'Escreva o seu nome completo.',senha:'A palavra-passe tem de ter pelo menos 6 caracteres.',clube:'Escolha o clube.',classes:'Escolha pelo menos uma classe.',existe:'Esse nome de utilizador já existe ou já tem um pedido pendente. Escolha outro.',limite:'Demasiados pedidos agora. Tente mais tarde ou fale com a AFWP.',denied:'Sem permissão ou sessão expirada.',nao:'Já não existe.',idade:'O acesso de treinador a partir da conta de atleta é só para quem tem 18 anos ou mais.',conta:'A sua conta de atleta está bloqueada: a data de nascimento não é igual à da inscrição. Fale com o seu clube.',senhaAtual:'A palavra-passe não está certa.',senhaCurta:'A sua palavra-passe tem mais de 60 caracteres: mude-a primeiro em «Mudar a palavra-passe».',temconta:'Esta licença desportiva já tem um utilizador com acesso. Fale com a AFWP.',area:'Escolha a Comissão de Regatas, a Comissão de Protestos ou as duas.',email:'Escreva um e-mail válido.',expirou:'O código expirou ou já foi usado. Peça outro.',codigo:'O código não está certo.',tentativas:'Demasiadas tentativas. Peça outro código.',senha2:'As duas palavras-passe não são iguais.',emailclube:'Esse e-mail já é usado por outra conta (as contas de clube têm de ter um e-mail só delas, diferente dos e-mails pessoais).'};
const trClsNome = c => (S.classes.find(x=>x.id===c)||{}).name||c;
const trClsBox = (attr,sel,lista) => (lista||clsCampeonato().map(c=>c.id)).map(c=>`<label style="margin-right:14px;white-space:nowrap"><input type="checkbox" ${attr} value="${esc(c)}" ${sel===null||(sel||[]).includes(c)?'checked':''}> ${esc(trClsNome(c))}</label>`).join('');
function viewTreinReg(){
  if(!TR.clubes&&!TR.busyC){ TR.busyC=true; gasCall('treinClubes').then(t=>{ const r=JSON.parse(t); TR.clubes=r.ok?r.clubes:[]; }).catch(()=>{ TR.clubes=[]; }).finally(()=>{ TR.busyC=false; render(); }); }
  if(TR.feito) return `<section class="band"><div class="wrap"><h1>A minha conta</h1><div class="card" style="max-width:520px;margin-top:14px"><h2>Pedido enviado</h2><p>O pedido foi enviado ao clube <b>${esc(clubName(TR.feito))}</b>. Quando o clube o validar, entra com o utilizador e a palavra-passe que escolheu.</p><div class="row" style="margin-top:12px"><button type="button" data-act="trvoltar">Voltar</button></div></div></div></section>`; 
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1><div class="card" style="max-width:560px;margin-top:14px"><h2>Treinador: pedir acesso</h2><p class="note">Escolha o clube onde treina e as classes de que é responsável. O clube tem de validar o pedido antes de poder entrar. Se mudar de clube, pode pedir novo acesso na sua área.</p>${TR.err?`<div class="msg err">${esc(TR.err)}</div>`:''}
   <label class="f" style="margin-top:8px">Nome completo<input id="trNome" autocomplete="name"></label>
   <label class="f" style="margin-top:8px">E-mail (para recuperar a palavra-passe)<input id="trEmail" type="email" autocomplete="email"></label>
   <label class="f" style="margin-top:8px">Utilizador (a escolher)<input id="trUser" autocomplete="username" autocapitalize="off"></label>
   <label class="f" style="margin-top:8px">Palavra-passe (mínimo 6)<input id="trPass" type="password" autocomplete="new-password"></label>
   <label class="f" style="margin-top:8px">Clube<select id="trClube"><option value="">—</option>${(TR.clubes||[]).map(c=>`<option value="${esc(c)}">${esc(clubName(c))}</option>`).join('')}</select></label>
   <div style="margin-top:8px"><b>Classes que treina</b><div style="margin-top:4px">${trClsBox('data-trc',[])}</div></div>
   <input id="trSite" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
   <div class="row" style="margin-top:12px"><button class="pri" type="button" data-act="trreg">Pedir acesso</button><button class="ghost" type="button" data-act="trvoltar">Voltar</button></div></div></div></section>`; }
function secTreinMeu(){
  if(TR.minha===null&&!TR.busyM){ TR.busyM=true; gasCall('treinMinha',CAP.code||'').then(t=>{ const r=JSON.parse(t); TR.minha=r.ok?r:{err:1}; if(r.ok){ V.club=r.clube; CAP.tcls=r.classes; } }).catch(()=>{ TR.minha={err:1}; }).finally(()=>{ TR.busyM=false; render(); }); }
  const m=TR.minha; if(!m||m.err) return `<div class="card"><p class="note">${m?'Não foi possível carregar.':'A carregar…'}</p></div>`;
  const juiz=V.role!=='coach'; const atual=juiz?'<p>Tem acesso de oficial. Se também é treinador, peça aqui para se juntar a um clube: depois de o clube validar, <b>termine a sessão e entre de novo</b> para ver os separadores de treinador. Mantém os acessos de oficial (e de atleta, se os tiver).</p>':m.clube?`<p>Está no clube <b>${esc(clubName(m.clube))}</b>. Classes que treina:</p><div style="margin:6px 0">${trClsBox('data-trk',null,m.classes)}</div><p class="note">Desmarque as classes que deixa de treinar. Para deixar o clube, desmarque todas.</p><div class="row"><button class="ghost" data-act="trsair">Deixar as classes desmarcadas</button></div>`:'<p>De momento não está associado a nenhum clube: não vê atletas nem pode alterar inscrições. Peça para se juntar a um clube aqui em baixo.</p>';
  const pend=m.pend?`<div class="msg warn" style="margin-top:12px">Pedido pendente para o clube <b>${esc(clubName(m.pend.clube))}</b> (${m.pend.classes.map(c=>esc(trClsNome(c))).join(', ')}): aguarda validação. <button class="sm ghost" data-act="trcancel">Cancelar pedido</button></div>`:'';
  return `<div class="card"><h2>O meu clube</h2>${atual}${pend}<h3 style="margin-top:18px">Pedir para se juntar a um clube</h3><p class="note">Serve para mudar de clube ou acrescentar classes. O clube escolhido tem de validar; até lá mantém o acesso atual.</p>
   <label class="f" style="max-width:26em">Clube<select id="trpClube"><option value="">—</option>${(m.clubes||[]).map(c=>`<option value="${esc(c)}">${esc(clubName(c))}</option>`).join('')}</select></label>
   <div style="margin:8px 0"><b>Classes</b><div style="margin-top:4px">${trClsBox('data-trp',[])}</div></div><div class="row"><button class="pri" data-act="trpedir">Pedir acesso</button></div></div>`; }
function secTreins(){
  if(TR.lista===null&&!TR.busyL){ TR.busyL=true; gasCall('treinLista',CAP.code||'').then(t=>{ const r=JSON.parse(t); TR.lista=r.ok?r:{err:1}; }).catch(()=>{ TR.lista={err:1}; }).finally(()=>{ TR.busyL=false; render(); }); }
  const L=TR.lista; if(!L||L.err) return `<div class="card"><p class="note">${L?'Não foi possível carregar os treinadores.':'A carregar…'}</p></div>`;
  const afwp=isAdmin();
  const pend=L.pend.length?L.pend.map(p=>`<div class="card" style="margin:8px 0"><p><b>${esc(p.nome)}</b> (${esc(p.user)}) pede acesso${afwp?' ao clube <b>'+esc(clubName(p.clube))+'</b>':''}${p.atleta?' · atleta (L.D. '+esc(ldV(p.ld))+'): a conta de atleta passa a treinador':p.novo?' · conta nova':' · já é treinador (mudança de clube ou de classes)'}</p><div style="margin:4px 0">${trClsBox('data-trd="'+esc(p.user)+'"',null,p.classes)}</div><div class="row"><button class="pri sm" data-act="trok" data-u="${esc(p.user)}">Validar</button><button class="ghost sm" data-act="trno" data-u="${esc(p.user)}">Rejeitar</button></div></div>`).join(''):'<p class="note">Não há pedidos por validar.</p>';
  const act=L.act.length?L.act.map(a=>`<div class="card" style="margin:8px 0"><p><b>${esc(a.nome)}</b> <span class="mute">(${esc(a.user)})</span>${afwp?' · '+esc(clubName(a.clube)):''}${a.tel?` · <a href="tel:${esc(String(a.tel).replace(/\s/g,''))}">${esc(a.tel)}</a>`:''}</p><div style="margin:4px 0">${trClsBox('data-trx="'+esc(a.user)+'"',a.classes)}</div><div class="row"><button class="pri sm" data-act="trcls" data-u="${esc(a.user)}">Gravar classes</button><button class="ghost sm" data-act="trret" data-u="${esc(a.user)}">Retirar acesso</button></div></div>`).join('')+'<p class="note" style="margin-top:6px">Para mudar as classes de um treinador, marque ou desmarque e carregue em «Gravar classes». Tem de ficar pelo menos uma; para tirar todas, use «Retirar acesso».</p>':'<p class="note">Ainda não há treinadores com acesso.</p>';
  return `<div class="card"><h2>Treinadores</h2><p class="note">Os treinadores pedem acesso ao seu clube na página de entrada. Valide só quem treina mesmo no clube. Pode mudar as classes de um treinador ou retirar-lhe o acesso em qualquer altura (se retirar o acesso, a conta dele fica, sem clube, e pode pedir outro). ${afwp?'A AFWP pode validar, mudar classes e retirar em todos os clubes.':''}</p><h3 style="margin-top:12px">Pedidos por validar</h3>${pend}<h3 style="margin-top:16px">Treinadores com acesso</h3>${act}</div>`; }
/* Sessão guardada no dispositivo (6 h, como no servidor). Em localStorage para o telemóvel não perder a sessão
   quando o navegador descarta o separador (trocar de aplicação, gravar, voltar). */
const SES_H=6*3600*1000;
function sesLer(){ if(window.SEM_REDE) return null; /* sem servidor: só consulta, a sessão fica guardada (index.html) */ try{ const o=JSON.parse(localStorage.getItem('ca_ses')||'null'); if(!o) return null;
    if(o.at&&Date.now()-o.at>SES_H){ sesApagar(); return null; } return o.r||o; }catch(e){ return null; } }
function sesGrav(r){ try{ let at=0; try{ at=(JSON.parse(localStorage.getItem('ca_ses')||'{}')||{}).at||0; }catch(e){}
    if(!at||Date.now()-at>SES_H) at=Date.now();
    localStorage.setItem('ca_ses',JSON.stringify({at:at,r:r})); }catch(e){} }
function sesApagar(){ try{ localStorage.removeItem('ca_ses'); sessionStorage.removeItem('ca_ses'); }catch(e){} }
function gasSessao(r){ OFPV=null; STF.f=null; STF.ins=null; STF.msg=null; PESO.st=null; PESO.kg=null; V.vista=''; V.minha=false; TR.minha=null; NASC.m=null; ATL.ins=null; setTimeout(loadNasc,0); CAP.user=r.user||''; CAP.code=r.token; CAP.semCom=r.semCom?1:0; CAP.me=r.nome; CAP.etapa=r.etapa||''; CAP.nom=r.nomeacoes||{}; CAP.tcls=r.classes||[]; CAP.ldConta=r.ld||''; CAP.atlEstado=r.estado||''; CAP.ld=(r.tipo==='atleta'&&r.estado&&r.estado!=='ok')?'':(r.ld||''); ATL.conta=null; CONF.c=null; CONF.err=''; setTimeout(loadConf,0); if(r.tipo==='chegadas'){ V.role='chegadas'; V.club=null; V.sec='chegadas'; V.stage=CAP.etapa; } else if(r.tipo==='juiz'){ V.role='juiz'; V.club=null; V.sec='juri'; } else if(r.tipo==='atleta'){ V.role='athlete'; V.club=null; } else if(r.tipo==='treinador'){ V.role='coach'; V.club=r.clube; } else if(r.clube==='AFWP'){ V.role='admin'; V.club='AFWP'; } else { V.role='club'; V.club=r.clube; } }
/* Datas de nascimento completas: só com sessão iniciada (nascimentos.json na pasta privada do Drive).
   O estado público (estado.json) só tem o ano. Chave: licença desportiva; sem licença, 'id:'+id do inscrito. */
const NASC={m:null,busy:false};
/* Licença estrangeira: o atleta tem um número interno (99…) e S.lx diz o país e a licença; sem número = por conferir. ldV = o que se mostra. */
const PAISES=Object.fromEntries(`ALG Argélia|AND Andorra|ANG Angola|ARG Argentina|ARU Aruba|AUS Austrália|AUT Áustria|BAR Barbados|BEL Bélgica|BER Bermudas|BLR Bielorrússia|BRA Brasil|BUL Bulgária|CAN Canadá|CHI Chile|CHN China|COL Colômbia|CPV Cabo Verde|CRO Croácia|CUB Cuba|CUW Curaçau|CYP Chipre|CZE Chéquia|DEN Dinamarca|DOM República Dominicana|ECU Equador|EGY Egito|ESP Espanha|EST Estónia|FIN Finlândia|FRA França|GBR Reino Unido|GER Alemanha|GRE Grécia|GUA Guatemala|HKG Hong Kong|HUN Hungria|INA Indonésia|IND Índia|IRL Irlanda|ISL Islândia|ISR Israel|ITA Itália|JPN Japão|KOR Coreia do Sul|LAT Letónia|LTU Lituânia|LUX Luxemburgo|MAR Marrocos|MAS Malásia|MEX México|MLT Malta|MNE Montenegro|MON Mónaco|MOZ Moçambique|MRI Maurícia|NED Países Baixos|NOR Noruega|NZL Nova Zelândia|PER Peru|PHI Filipinas|POL Polónia|PUR Porto Rico|ROU Roménia|RSA África do Sul|RUS Rússia|SEN Senegal|SGP Singapura|SLO Eslovénia|SRB Sérvia|SUI Suíça|SVK Eslováquia|SWE Suécia|THA Tailândia|TPE Taipé Chinês|TUN Tunísia|TUR Turquia|UAE Emirados Árabes Unidos|UKR Ucrânia|URU Uruguai|USA Estados Unidos|VEN Venezuela|ZZZ Outro país / Other`.split('|').map(x=>[x.slice(0,3),x.slice(4)]));
const lxDe = ld => (S.lx||{})[ldN(ld)]||null;
const lxPais = p => p==='ZZZ'?'Estrangeiro':p;
const ldV = ld => { const x=lxDe(ld); return x?lxPais(x.p)+(x.n?' '+x.n:' (licença por conferir)'):String(ld==null?'':ld); };
const paisOpt = (cur,vazio) => (vazio?`<option value="">${vazio}</option>`:'')+Object.entries(PAISES).sort((a,b)=>a[0]==='ZZZ'?1:b[0]==='ZZZ'?-1:a[1].localeCompare(b[1],'pt')).map(([k,n])=>`<option value="${k}" ${k===cur?'selected':''}>${esc(n)}${k==='ZZZ'?'':' ('+k+')'}</option>`).join('');
/* AFWP: licenças estrangeiras, com as que faltam conferir primeiro */
const LIC={msg:null,busy:false};
function cardLicencas(){ if(!isAdmin()||!CAP.gas) return ''; const M=new Map(); clsCampeonato().concat(S.classes.filter(c=>c.prova)).forEach(c=>(S.entries[c.id]||[]).forEach(e=>{ const x=lxDe(e.ld); if(!x) return; const k=ldN(e.ld), r=M.get(k)||{k,x,nome:e.name,cl:[]}; r.cl.push(c.name); M.set(k,r); }));
  const L=[...M.values()].sort((a,b)=>(a.x.n?1:0)-(b.x.n?1:0)||a.nome.localeCompare(b.nome,'pt')); if(!L.length) return ''; const falta=L.filter(r=>!r.x.n).length;
  return `<details class="card" id="licEstr" ${falta||LIC.msg?'open':''}><summary style="cursor:pointer;font-weight:700">Licenças estrangeiras (${L.length})${falta?` · <span class="bad">${falta} por conferir</span>`:''}</summary>
   <p class="note" style="margin-top:8px">Peça a licença ao atleta na confirmação presencial e escreva aqui o número. Pode ter letras e algarismos.</p>
   <div class="scroll"><table><thead><tr><th class="stick">Atleta</th><th>Classes</th><th>País</th><th>N.º da licença</th><th></th></tr></thead><tbody>${L.map(r=>`<tr><td class="stick">${esc(r.nome)}</td><td>${esc(r.cl.join(', '))}</td><td><select data-licp="${r.k}" aria-label="País de ${esc(r.nome)}">${paisOpt(r.x.p)}</select></td><td><input data-licn="${r.k}" value="${esc(r.x.n)}" maxlength="24" placeholder="por conferir" aria-label="Licença de ${esc(r.nome)}"></td><td><button class="sm" data-act="licgravar" data-id="${r.k}" ${LIC.busy?'disabled':''}>Gravar</button></td></tr>`).join('')}</tbody></table></div>
   ${LIC.msg?`<div class="msg ${LIC.msg[0]}" style="margin-top:8px">${esc(LIC.msg[1])}</div>`:''}</details>`; }
async function licGravar(k){ if(DIRTY){ LIC.msg=['err','Grave primeiro as outras alterações desta página.']; render(); return; }
  const p=document.querySelector(`[data-licp="${k}"]`).value, n=document.querySelector(`[data-licn="${k}"]`).value.trim(); LIC.busy=true; LIC.msg=['warn','A gravar…']; render();
  try{ const r=JSON.parse(await gasCall('gravarLicenca',CAP.code||'',k,{p,n})); if(r.ok) await recarregarEstado();
    LIC.msg=r.ok?['ok',n?'Licença gravada.':'Gravado. A licença continua por conferir.']:['err',r.code==='existe'?'Essa licença já está noutro atleta do mesmo país.':r.code==='busy'?'O servidor está ocupado, tente daqui a pouco.':r.code==='denied'?'A sessão terminou: entre outra vez.':'Não foi possível gravar ('+r.code+').']; }
  catch(e){ LIC.msg=['err','Sem resposta do servidor. Atualize a página e confirme se ficou gravado.']; }
  LIC.busy=false; render(); }
const nascKey = e => String(e.ld||'').trim() || 'id:'+e.id;
const nascOf = e => e&&'_nasc' in e ? e._nasc : nascGrav(e);
const nascGrav = e => NASC.m ? (NASC.m[String(e.ld||'').trim()] || NASC.m['id:'+e.id] || '') : '';
const fmtData = d => /^\d{4}-\d{2}-\d{2}$/.test(d||'') ? d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(0,4) : '';
async function loadNasc(){ if(NASC.busy||!CAP.code||V.role==='chegadas') return; NASC.busy=true;
  try{ const r=JSON.parse(await gasCall('nascimentos',CAP.code)); NASC.m=r.ok?(r.nasc||{}):{}; }catch(e){ NASC.m={}; } finally{ NASC.busy=false; render(); } }
/* Pesos (kg) dos homens nas classes com leves e pesados: privados, só para a AFWP e o clube organizador da etapa. */
const PESO={st:null,kg:null,err:'',busy:false};
async function loadPesos(st){ if(PESO.busy) return; PESO.busy=true; PESO.st=st; PESO.kg=null; PESO.err='';
  try{ const r=JSON.parse(await gasCall('pesosEtapa',CAP.code||'',st)); if(r.ok) PESO.kg=r.kg||{}; else PESO.err=r.code; }catch(e){ PESO.err=String(e&&e.message||e); } finally{ PESO.busy=false; render(); } }
const lerPesos=()=>{ const m={}; document.querySelectorAll('[data-peso]').forEach(i=>{ if(!i.disabled&&i.value.trim()!==i.dataset.orig) m[i.dataset.peso]=i.value.trim(); }); return m; };
async function savePesos(st,clsId,m){ const nome=cls(clsId).name; V.msg=['warn','A gravar os pesos…']; render();
  try{ const r=JSON.parse(await gasCall('gravarPesos',CAP.code||'',st,clsId,m));
    if(r.ok){ await recarregarEstado(); PESO.kg=null; V.msg=['ok',r.n?`Gravado. ${nome}: média de ${String(r.media).replace('.',',')} kg (${r.n} atleta${r.n>1?'s':''}).`:'Gravado. Ainda não há pesos nesta classe.']; }
    else V.msg=['err',r.code==='peso'?`Os pesos não foram gravados: confirme o de ${(r.nomes||[]).join(', ')} (entre 25 e 200 kg).`:'Os pesos não foram gravados ('+r.code+'). Tente outra vez.']; }
  catch(e){ V.msg=['err','Os pesos não foram gravados: '+String(e&&e.message||e)]; } render(); }
/* Alterações dos «Inscritos» por gravar: ficam em S (as datas completas em e._nasc, que nunca vai para os dados públicos) até à próxima gravação */
let PEND={}; const ANO0={};
const nascPend=()=>Object.values(S.entries||{}).flatMap(L=>(L||[]).filter(e=>e&&'_nasc' in e));
function lerEnt(i){ const c=V.cls, e=(S.entries[c]||[]).find(x=>x.id===i.dataset.ent), f=i.dataset.f; if(!e||i.disabled) return; const antes=JSON.stringify(e);
  if(f==='cat'){ const on=(e.cats||[]).includes(i.dataset.cat); if(on!==i.checked) e.cats=i.checked?[...(e.cats||[]),i.dataset.cat]:e.cats.filter(k=>k!==i.dataset.cat); }
  else if(f==='nasc'){ const d=i.value, y=birthYear(d); if(d&&!(y>1900)||d===nascOf(e)) return; if(!(e.id in ANO0)) ANO0[e.id]=e.birth;
    if(d===nascGrav(e)){ delete e._nasc; if(ANO0[e.id]) e.birth=ANO0[e.id]; else if(d) e.birth=y; else delete e.birth; } else { e._nasc=d; if(d) e.birth=y; else delete e.birth; } }
  else { const v=f==='name'?i.value.trim().toUpperCase():i.value.trim(); if(v===String(e[f]||'')) return; if(f==='ld'&&!('_nasc' in e)&&nascGrav(e)) e._nasc=nascGrav(e); e[f]=v; }
  if(JSON.stringify(e)!==antes) PEND[c]=1; }
document.addEventListener('change',ev=>{ const t=ev.target; if(t&&t.dataset&&t.dataset.ent&&t.closest('.tabinsc')) lerEnt(t); });
const pendTxt=()=>{ const L=Object.keys(PEND).filter(c=>c!==V.cls&&cls(c)).map(c=>cls(c).name); return L.length?`<div class="msg warn">Tem alterações por gravar em ${esc(listaE(L))}. «Gravar inscritos» grava todas.</div>`:''; };
async function saveNasc(list){
  try{ const r=JSON.parse(await gasCall('gravarNascimentos',CAP.code||'',list));
    if(r.ok){ const no=r.recusados||[]; NASC.m=NASC.m||{}; list.forEach(x=>{ if(no.includes(x.k)) return; if(x.d) NASC.m[x.k]=x.d; else delete NASC.m[x.k]; });
      V.msg=no.length?['warn','Gravado, mas '+no.length+' data(s) de nascimento não foram aceites (atletas de outro clube).']:['ok','Gravado. A data de nascimento completa só se vê com sessão iniciada; na página pública aparece só o ano.']; }
    else V.msg=['err','As datas de nascimento não foram gravadas ('+r.code+').']; }
  catch(e){ V.msg=['err','As datas de nascimento não foram gravadas: '+String(e&&e.message||e)]; }
  render(); }
function nascCell(e,ed){ const d=nascOf(e), y=birthYear(e.birth)||'';
  if(ed) return `<input class="small" type="date" data-ent="${e.id}" data-f="nasc" data-orig="${esc(d)}" value="${esc(d)}" style="width:9.5em"${NASC.m?'':' disabled title="A carregar…"'}>${!d&&y?`<div class="mute">ano ${y}</div>`:''}`;
  return d?esc(fmtData(d)):esc(y); }
function tabAtletasLeitura(clsId){ const ents=(S.entries[clsId]||[]).slice().sort(bySailClub); if(!ents.length) return '<div class="empty">Sem inscritos.</div>';
  return `<div class="scroll"><table><thead><tr><th>Vela</th><th class="stick">Atleta</th><th>Lic. desp.</th><th>Nascimento</th><th>Clube</th></tr></thead><tbody>${ents.map(e=>`<tr><td>${esc(e.sail)}</td><td class="stick">${esc(e.name)}</td><td>${esc(ldV(e.ld))}</td><td>${nascCell(e,false)}</td><td>${esc(e.club)}</td></tr>`).join('')}</tbody></table></div>`; }
/* ---------- Pedidos à Comissão de Protestos ----------
   Público: formulário de entrega (sem login) e quadro (audiências e decisão curta, só números de vela).
   Com sessão: júri nomeado (PCP/MCP) e AFWP gerem audiência e decisão; clubes veem os pedidos dos seus atletas.
   Rascunhos das decisões gravam-se sozinhos no servidor (recuperam-se noutro dispositivo). */
const PED_TIPO={protesto:'Protesto',reparacao:'Pedido de reparação',reabertura:'Pedido de reabertura de audiência',outro:'Outro pedido à Comissão de Protestos',revisao:'Pedido de revisão da classificação',pergunta:'Pergunta aos oficiais',penalizacao:'Declaração de penalização (voltas)',desistencia:'Aviso de desistência (RET)',equipamento:'Pedido de substituição de equipamento',tripulante:'Pedido de substituição de tripulante',naosai:'Declaração: não sai para a água'};
/* Tipos novos: só aparecem quando o servidor publicado os aceita (quadroJuri devolve a lista) */
/* Pedidos por etapa: só a partir do 1.º dia de regatas; depois de a etapa estar confirmada só reparação e reabertura (o servidor decide; null = ainda não sabemos) */
const pedEstado=st=>{ const j=confDe(st); if(!j){ if(!CONF.c&&!CONF.err&&!CONF.busy) loadConf(); return null; } return !j.inicio?'antes':j.fim?'fim':'ativa'; };
const pedAceite=k=>k!=='tripulante'&&k!=='naosai'||k==='naosai'&&((JURI.q&&JURI.q.tipos)||[]).includes(k);
const PED_EST={recebido:'Recebido',agendado:'Audiência marcada',decidido:'Decidido',em_analise:'Em análise',corrigido:'Classificação corrigida',sem_alteracao:'Sem alteração',respondido:'Respondida',registado:'Registada',aprovado:'Aprovado',recusado:'Recusado',retirado:'Retirado',invalido:'Inválido'};
/* Destino dos pedidos: audiências → júri; revisão da classificação → comissão de regatas; perguntas → quem o atleta escolher */
const PED_DEST={cr:'Comissão de regatas',juri:'Comissão de Protestos',ct:'Comissão técnica',org:'Organização (clube organizador)'};
const pedGrupo=t=>t==='pergunta'?'q':t==='revisao'?'r':t==='penalizacao'?'p':t==='equipamento'?'e':t==='desistencia'?'d':t==='naosai'?'n':t==='tripulante'?'s':'a';
/* Aviso de desistência (RET): vai para a comissão de regatas; a CP também vê. O motivo nunca é público. */
const PED_RET={avaria:'Avaria',lesao:'Lesão ou indisposição',infracao:'Infração às regras',outro:'Outro'};
const estTxt=p=>pedGrupo(p.tipo)==='d'&&p.estado==='registado'?'Registado nas classificações':PED_EST[p.estado]||p.estado;
/* Ligação automática: aviso de desistência e pedido à CP sobre o mesmo barco, classe e regata. Só informa. */
const pedVela=v=>String(v||'').toUpperCase().replace(/POR|[\s\-–.]/g,'').replace(/^0+(?=\d)/,'');
function pedCruz(p){ const g=pedGrupo(p.tipo); if(g!=='a'&&g!=='d') return ''; const n=x=>(String(x.race||'').match(/\d+/)||[])[0]; if(!n(p)) return '';
  const velas=x=>[x.de&&typeof x.de==='object'?x.de.sail:x.de,...(x.contra||[]).map(c=>typeof c==='object'?c.sail:c)].map(pedVela).filter(String);
  const todos=new Map(); [...((JURI.q&&JURI.q.pedidos)||[]),...((JURI.full&&JURI.full.pedidos)||[])].forEach(x=>todos.set(x.id,x));
  const L=[...todos.values()].filter(x=>x.id!==p.id&&x.stage===p.stage&&pedGrupo(x.tipo)===(g==='a'?'d':'a')&&!['retirado','invalido'].includes(x.estado)&&familia(p.cls).includes(x.cls)&&n(x)===n(p)&&velas(x).some(v=>velas(p).includes(v)));
  return L.map(x=>`<div class="msg warn">⚠ ${g==='a'?`O barco ${esc(velas(x)[0])} entregou aviso de desistência às <b>${esc(String(x.at).slice(11,16))}</b> (desistência n.º ${x.n}).`:`Há o pedido n.º ${x.n} à Comissão de Protestos (${esc((PED_TIPO[x.tipo]||x.tipo).toLowerCase())}) sobre este barco nesta regata.`}</div>`).join(''); }
/* Substituição de equipamento danificado ou perdido: vai para a comissão de regatas (aprova ou recusa) */
const PED_EQ={casco:'Casco',vela:'Vela',mastro:'Mastro',retranca:'Retranca',leme:'Leme',patilhao:'Patilhão / bolina',outro:'Outro'};
const PED_MOT={danificado:'Danificado',perdido:'Perdido'};
const eqTxt=p=>[PED_EQ[p.equip]||'',PED_MOT[p.motivo]?'('+PED_MOT[p.motivo].toLowerCase()+')':''].filter(String).join(' ');
const PED_PEN={'1':'Uma volta','2':'Duas voltas',ret:'Desistência (RET)',outra:'Outra'};
const PED_COM={cr:'CR',juri:'CP',ct:'Comissão técnica',org:'Organização'};
const pedQuem=p=>p.de&&typeof p.de==='object'?(p.de.sail||p.de.name):(p.de||PED_DEST[p.por]||'');
const pedNum=p=>({d:'Desistência n.º ',q:'Pergunta n.º ',r:'Revisão n.º ',p:'Declaração n.º ',e:'Substituição n.º ',n:'Declaração n.º ',s:'Substituição n.º '}[pedGrupo(p.tipo)]||'N.º ')+p.n;
const PED_EST_GRUPO={d:['recebido','registado','retirado','invalido'],n:['recebido','registado','retirado','invalido'],s:['recebido','aprovado','recusado','retirado','invalido'],q:['recebido','respondido','retirado','invalido'],r:['recebido','em_analise','corrigido','sem_alteracao','retirado','invalido'],p:['recebido','registado','retirado','invalido'],e:['recebido','aprovado','recusado','retirado','invalido'],a:['recebido','agendado','decidido','retirado','invalido']};
const DEC_CURTA=['Improcedente','DSQ','DNE','Penalização em pontos','Reparação concedida','Reparação recusada','Advertência','Outra'];
const JURI={q:null,busy:false,full:null,fbusy:false,form:{},sent:null,sending:false,edit:{},rasc:null,use:{},timers:{},mine:{},cf:null};
const juriStage = id => S.stages.find(s=>s.id===id)||{};
async function loadQuadro(force){ if(JURI.busy||(JURI.q&&!force)) return; JURI.busy=true;
  try{ const r=JSON.parse(await gasCall('quadroJuri')); JURI.q=r.ok?r:{pedidos:[],prazos:{}}; }catch(e){ JURI.q={pedidos:[],prazos:{},err:1}; } finally{ JURI.busy=false; render(); } }
async function loadPedidos(force){ if(JURI.fbusy||(JURI.full&&!force)||!CAP.code) return; JURI.fbusy=true;
  // um pedido de cada vez: dois pedidos simultâneos ao servidor podem ficar pendurados
  try{ const r=JSON.parse(await gasCall('pedidosJuri',CAP.code)); let d={};
    try{ d=JSON.parse(await Promise.race([gasCall('rascunho',CAP.code,'*'), new Promise((_,rej)=>setTimeout(()=>rej(new Error('tempo')),15000))])); }catch(e){}
    JURI.full=r.ok?r:{pedidos:[],prazos:{},err:r.code}; JURI.rasc=(d&&d.ok&&d.r)||{}; }
  catch(e){ JURI.full={pedidos:[],prazos:{},err:String(e&&e.message||e)}; } finally{ JURI.fbusy=false; render(); } }
const fmtDia = d => /^\d{4}-\d{2}-\d{2}/.test(d||'') ? d.slice(8,10)+'/'+d.slice(5,7) : (d||'');
const hojeISO = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
/* Hora limite para protestos: hora de chegada do último barco da última regata do dia de cada frota + 60 min.
   Um prazo escrito à mão na gestão do júri (para esse dia) substitui o automático em todas as classes. */
const PRAZO_MIN=60;
/* Só o protesto e a reparação por incidente têm hora limite ligada à hora limite para protestos (RRV 60.3(b), 61.2). A reabertura tem prazo próprio (63.7(b)); os restantes pedidos não têm hora limite nas regras. */
const FORA_T=t=>t==='protesto'||t==='reparacao';
const prazoMin=stId=>+((S.stages.find(s=>s.id===stId)||{}).prazoMin)||PRAZO_MIN;
function prazoAuto(stId,clsId,dia){ const rs=S.races.filter(r=>r.stage===stId&&r.cls===clsId&&r.dia===dia); if(!rs.length) return '';
  const u=rs.reduce((a,b)=>b.n>a.n?b:a); if(!/^\d{2}:\d{2}$/.test(u.ult||'')) return '';
  const m=Math.min(+u.ult.slice(0,2)*60+ +u.ult.slice(3)+prazoMin(stId),23*60+59); return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); }
/* Prazo manual: «dia|classe» (só essa classe) passa à frente de «dia» (todas as classes), que passa à frente do automático. */
function prazoDe(prz,stId,clsId,dia){ const pz=(prz||{})[stId]||{}; return pz[dia+'|'+clsId]||pz[dia]||prazoAuto(stId,clsId,dia); }
function prazosHoje(prz,stId){ const dia=hojeISO(), pz=(prz||{})[stId]||{}, man=pz[dia];
  const esp=S.classes.some(c=>pz[dia+'|'+c.id]);
  if(man&&!esp) return [{txt:'todas as classes',h:man,man:true}];
  return S.classes.map(c=>({txt:c.name,h:prazoDe(prz,stId,c.id,dia),man:!!(pz[dia+'|'+c.id]||man)})).filter(x=>x.h); }
function prazosTxt(prz,stId){ const L=prazosHoje(prz,stId); if(!L.length) return '';
  return `<p class="note"><b>Hora limite para protestos hoje:</b> ${L.map(x=>`${esc(x.txt)} até às <b>${esc(x.h)}</b>`).join(' · ')}. <span class="mute">(${L.every(x=>x.man)?'Hora marcada pela organização.':(L.some(x=>x.man)?'Hora marcada pela organização ou, nas outras classes, hora':'Hora')+' de chegada do último barco da última regata do dia + '+prazoMin(stId)+' min.'})</span></p>`; }
/* A audiência tem uma hora fixa ou é «a seguir ao protesto n.º X» (aud.apos) */
const audH=a=>a&&a.apos?'a seguir ao protesto n.º '+a.apos:(a&&a.hora)||'';
/* Para ordenar: uma audiência «a seguir» fica logo depois daquela que refere */
function audOrd(p,L,vistos=new Set()){ const a=p.aud||{}; if(!a.apos) return (a.dia||'9999')+(a.hora||'99');
  vistos.add(p.n); const r=L.find(x=>x.stage===p.stage&&String(x.n)===String(a.apos)); return r&&!vistos.has(r.n)?audOrd(r,L,vistos)+'~'+String(p.n).padStart(4,'0'):(a.dia||'9999')+'99'; }
function audTxt(a){ return a&&(a.hora||a.dia||a.apos)?`${esc(fmtDia(a.dia))} ${esc(audH(a))}${a.local?' · '+esc(a.local):''}`:'a marcar'; }

/* Botão vermelho «Protestar» ao lado dos separadores da etapa: abre o formulário dos pedidos já em «Protesto». Só com contorno antes do 1.º dia; sai quando a etapa é confirmada (já não se aceitam protestos). */
function btnProtestar(st){ const j=confDe(st), D=diasEtapa(st), h=hojeISO(), e=!CAP.gas?'fim':j?pedEstado(st):D.length&&h<D[0]?'antes':D.length&&h>D[D.length-1]&&stageStatus(st)==='b-conf'?'fim':'ativa'; /* sem o estado do servidor, pelas datas */ return e==='fim'?'':`<button class="tab protbt${e==='antes'?' cedo':''}" data-act="protestar">Protestar</button>`; }
/* Separador «Pedidos»: só o prazo e o formulário */
function cardPedidosEtapa(st){
  if(!CAP.gas) return '<div class="empty">Os pedidos aos oficiais estão disponíveis na página publicada.</div>';
  if(!JURI.q){ loadQuadro(); }
  return `<div class="card">${JURI.q?prazosTxt(JURI.q.prazos,st.id):''}<p class="note">O estado de cada pedido (audiência, decisão, resposta) aparece no separador «Quadro Oficial de Avisos».</p>
   ${formPedido(st)}</div>`; }
/* Agenda pública de audiências: marcadas e ainda sem decisão, por dia e hora */
function agendaAud(st,A){
  const ord=p=>audOrd(p,A), velas=p=>(p.por?PED_COM[p.por]||p.por:p.de)+((p.contra||[]).length||p.contraCom?' × '+[...(p.contra||[]),...(p.contraCom?[PED_COM[p.contraCom]]:[])].join(', '):'');
  const L=A.filter(p=>p.aud&&(p.aud.dia||p.aud.hora||p.aud.apos)&&['recebido','agendado'].includes(p.estado)).sort((x,y)=>ord(x).localeCompare(ord(y))||x.n-y.n);
  if(!L.length) return '';
  const hoje=hojeISO(), por={}; L.forEach(p=>{ (por[p.aud.dia||'']=por[p.aud.dia||'']||[]).push(p); });
  const wa=podeWa(st.id)?`<p style="margin:8px 0 0">${waLink(st.id,['Audiências da Comissão de Protestos:',...L.map(p=>'*'+(p.aud.dia?fmtDia(p.aud.dia)+' ':'')+audH(p.aud)+'*'+(p.aud.local?' · '+p.aud.local:'')+' — '+velas(p)+' (pedido n.º '+p.n+')')],'quadro','Enviar agenda para o WhatsApp')}</p>`:'';
  return `<div class="agenda"><h3>Agenda de audiências</h3>${Object.keys(por).sort().map(d=>`<p class="ag-dia">${d===hoje?'Hoje · ':''}${esc(d?fmtDia(d):'Data a confirmar')}</p><ul class="ag-l">${por[d].map(p=>`<li><span class="ag-h"${p.aud.apos?' style="white-space:normal;max-width:9em;font-size:13px"':''}>${esc(audH(p.aud)||'—')}</span><span class="ag-s">${p.aud.local?esc(p.aud.local):'Sala a indicar'}</span><span class="ag-v"><b>${esc(velas(p))}</b><small>${esc(PED_TIPO[p.tipo]||p.tipo)} · ${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''} · n.º ${p.n}</small></span></li>`).join('')}</ul>`).join('')}${wa}</div>`; }
/* Quadro público (separador Etapas) */
function cardJuriPublico(st,modo){
  if(!CAP.gas) return '';
  const tit=`Comissão de Protestos e Comissão de Regatas · ${esc(st.name)}`;
  if(!JURI.q){ loadQuadro(); return `<div class="card"><h2>${tit}</h2><p class="mute">A carregar…</p></div>`; }
  const L=(JURI.q.pedidos||[]).filter(p=>p.stage===st.id).sort((a,b)=>a.n-b.n), A=L.filter(p=>pedGrupo(p.tipo)==='a'), R=L.filter(p=>pedGrupo(p.tipo)==='r'), Q=L.filter(p=>pedGrupo(p.tipo)==='q'), P=L.filter(p=>pedGrupo(p.tipo)==='p'), E=L.filter(p=>pedGrupo(p.tipo)==='e'&&p.estado!=='invalido'), D=L.filter(p=>pedGrupo(p.tipo)==='d'&&p.estado!=='invalido'), N=L.filter(p=>pedGrupo(p.tipo)==='n'&&p.estado!=='invalido'), T=L.filter(p=>pedGrupo(p.tipo)==='s'&&p.estado!=='invalido');
  const rows=A.map(p=>`<tr><td>${p.n}</td><td>${esc(PED_TIPO[p.tipo]||p.tipo)}${p.fora&&FORA_T(p.tipo)?` <span class="badge" title="${p.prazo?'Prazo '+esc(p.prazo)+' · entregue '+esc(String(p.at).slice(11,16)):''}">fora de prazo</span>`:''}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de||PED_DEST[p.por]||'')}${p.contra.length||p.contraCom?' × '+esc([...p.contra,...(p.contraCom?[PED_COM[p.contraCom]]:[])].join(', ')):''}</td><td>${audTxt(p.aud)}</td><td>${p.dec?`<b>${esc(p.dec)}</b>`:esc(PED_EST[p.estado]||p.estado)}${p.decTxt?`<div style="margin-top:4px"><button class="sm" data-act="pedpdfpub" data-id="${p.id}">Decisão em PDF ⬇</button></div>`:''}</td></tr>`).join('');
  const rRows=R.map(p=>`<tr><td>${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de)}</td><td>${esc(PED_EST[p.estado]||p.estado)}</td><td>${esc(p.resposta||'')}</td></tr>`).join('');
  return `<div class="card"><h2>${tit}</h2>${JURI.q.err?'<div class="msg warn">Não foi possível carregar os pedidos (o servidor demorou a responder). <button class="sm" data-act="quadroreload">Tentar de novo</button></div>':''}${prazosTxt(JURI.q.prazos,st.id)}
   ${agendaAud(st,A)}
   <h3>Audiências da Comissão de Protestos</h3>
   ${JURI.q.err?'':A.length?`<div class="scroll"><table><thead><tr><th>N.º</th><th>Pedido</th><th>Classe · regata</th><th>Velas</th><th>Audiência</th><th>Decisão</th></tr></thead><tbody>${rows}</tbody></table></div>`:'<p class="mute">Ainda não há pedidos nesta etapa.</p>'}
   ${A.some(p=>p.decTxt)?`<h3 style="margin-top:14px">Decisões publicadas</h3>${A.filter(p=>p.decTxt).map(p=>`<details class="qa"><summary>Pedido n.º ${p.n} · ${esc(p.dec||'')}</summary>${decTxtHtml(p.decTxt)}<button class="sm ghost" data-act="pedpdfpub" data-id="${p.id}">Descarregar a decisão em PDF</button></details>`).join('')}`:''}
   ${otwPublico(st)}
   ${D.length?`<h3 style="margin-top:14px">Desistências (RET)</h3><div class="scroll"><table><thead><tr><th>N.º</th><th>Classe · regata</th><th>Vela</th><th>Entregue</th><th>Estado</th></tr></thead><tbody>${D.map(p=>`<tr><td>${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de)}</td><td>${esc(fmtDia(p.at))} ${esc(String(p.at).slice(11,16))}</td><td>${esc(estTxt(p))}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${N.length?`<h3 style="margin-top:14px">Não saem para a água</h3><div class="scroll"><table><thead><tr><th>N.º</th><th>Classe</th><th>Vela</th><th>Dia</th><th>Estado</th></tr></thead><tbody>${N.map(p=>`<tr><td>${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}</td><td>${esc(p.de)}</td><td>${esc(fmtDia(p.quando))}</td><td>${esc(estTxt(p))}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${T.length?`<h3 style="margin-top:14px">Substituições de tripulante</h3><div class="scroll"><table><thead><tr><th>N.º</th><th>Classe · regata</th><th>Vela</th><th>Estado</th><th>Resposta</th></tr></thead><tbody>${T.map(p=>`<tr><td>${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de)}</td><td>${p.estado==='aprovado'?'<b>Aprovado</b>':esc(PED_EST[p.estado]||p.estado)}</td><td>${esc(p.resposta||'')}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${R.length?`<h3 style="margin-top:14px">Revisões da classificação</h3><div class="scroll"><table><thead><tr><th>N.º</th><th>Classe · regata</th><th>Vela</th><th>Estado</th><th>Resposta</th></tr></thead><tbody>${rRows}</tbody></table></div>`:''}
   ${P.length?`<h3 style="margin-top:14px">Penalizações declaradas</h3><div class="scroll"><table><thead><tr><th>N.º</th><th>Classe · regata</th><th>Vela</th><th>Penalização</th><th>Envolvidos</th></tr></thead><tbody>${P.map(p=>`<tr><td>${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de)}</td><td>${esc(PED_PEN[p.pen]||'')}</td><td>${esc(p.contra.join(', '))}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${E.length?`<h3 style="margin-top:14px">Substituições de equipamento</h3><div class="scroll"><table><thead><tr><th>N.º</th><th>Classe · regata</th><th>Vela</th><th>Equipamento</th><th>Estado</th><th>Resposta</th></tr></thead><tbody>${E.map(p=>`<tr><td>${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de)}</td><td>${esc(eqTxt(p))}${p.subst?'<div class="mute">por: '+esc(p.subst)+'</div>':''}</td><td>${p.estado==='aprovado'?'<b>Aprovado</b>':esc(PED_EST[p.estado]||p.estado)}</td><td>${esc(p.resposta||'')}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${Q.length?`<h3 style="margin-top:14px">Perguntas e respostas</h3>${Q.map(p=>`<div class="qa"><p><b>Pergunta n.º ${p.n}</b> · para ${esc(PED_DEST[p.dest]||'')}${p.cls?' · '+esc(cls(p.cls)?.name||p.cls):''}</p><p style="white-space:pre-wrap">${esc(p.pergunta||'')}</p><p style="white-space:pre-wrap"><b>Resposta:</b> ${esc(p.resposta||'')}</p></div>`).join('')}`:''}
   ${modo==='quadro'?`<div class="row" style="margin-top:12px"><button class="ghost sm" data-act="quadroreload">Atualizar</button><button class="sm" data-etab="pedidos">Entregar pedido ou pergunta →</button></div></div>`:`<div class="row" style="margin-top:12px"><button class="${V.pedForm?'ghost':'pri'}" data-act="pedform">${V.pedForm?'Fechar formulário':'Entregar pedido ou pergunta'}</button><button class="ghost sm" data-act="quadroreload">Atualizar</button></div>
   ${V.pedForm||JURI.sent?formPedido(st):''}</div>`}`;
}
/* Confirmação bem visível depois de entregar um pedido (substitui o formulário até se pedir outro) */
function confPedido(){ const r=JURI.rec; if(!JURI.sent) return '';
  const linhas=r?[['N.º do pedido',r.n],['Entregue em',r.at],['Tipo',r.tipo],['Etapa',r.etapa],r.cls?['Classe',r.cls]:null,r.vela?['Vela',r.vela]:null].filter(Boolean):[];
  return `<div id="pedConf" tabindex="-1" class="msg ok" role="status" style="margin-top:14px;border-width:2px;padding:18px"><h3 style="margin:0 0 6px">✔ Pedido entregue${r?' · n.º '+esc(r.n):''}</h3><p style="margin:0 0 10px">${esc(JURI.sent)}</p>
   ${linhas.length?`<table style="width:auto;margin:0 0 12px"><tbody>${linhas.map(([k,v])=>`<tr><th style="text-align:left;padding:2px 14px 2px 0">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`:''}
   <div class="row"><button class="pri" data-act="pedoutro">Entregar outro pedido</button><button class="ghost" data-act="pedver">${r&&r.conta?'Ver o estado do pedido':'Ver no Quadro de Avisos'}</button><button class="ghost" data-act="pedcopiar">Copiar comprovativo</button></div><div class="mute" id="pedCopiado" style="margin-top:6px"></div></div>`; }
/* Treinador: os seus atletas na etapa (classes que treina, do seu clube, sem os retirados) e a escolha «Pedido de» */
function trAtletasPed(st){ const ids=classesDe(st).map(c=>c.id), out=[];
  coachCls().filter(c=>ids.includes(c.id)).forEach(c=>{ (S.entries[c.id]||[]).filter(e=>e.club===V.club&&!isOut(st.id,e.id)).sort(bySailClub).forEach(e=>out.push({c,e})); });
  return out; }
const trPorId = x => 'a:'+x.c.id+':'+x.e.id;
function trPorPed(f,TA){ let por=f._por||'';
  if((por==='tr'&&f.tipo!=='pergunta')||(por==='eu'&&!temAtletaEm(V.stage))||(por.startsWith('a:')&&!TA.some(x=>trPorId(x)===por))) por=f._por='';
  f._eu=por==='eu'?'1':'0';
  if(f._pset!==por){ const ant=f._pset; f._pset=por; ['cls','sail','ld','nome','nasc','_acls','_emailSet'].forEach(k=>delete f[k]); if(ant!==undefined&&!por) delete f.resp;
    const x=por.startsWith('a:')?TA.find(y=>trPorId(y)===por):null;
    if(x){ f.cls=x.c.id; f.sail=x.e.sail; f.ld=String(x.e.ld||''); f.nome=x.e.name; f.nasc=nascOf(x.e)||''; if(!f.resp) f.resp=CAP.me||''; }
    if(por==='tr') f.resp=CAP.me||''; }
  if((por.startsWith('a:')||por==='tr')&&!f._emailSet){ if(CU.d&&CU.d.ok){ f._emailSet=1; if(!f.email&&CU.d.email) f.email=CU.d.email; if(!f.tel&&CU.d.tel) f.tel=CU.d.tel; }
    else if(!CU.d&&!CU.busy){ CU.busy=true; gasCall('contaU',CAP.code||'').then(t=>{ CU.d=JSON.parse(t); }).catch(e=>{ CU.d={ok:false}; }).finally(()=>{ CU.busy=false; render(); }); } }
  return por; }
/* Barcos protestados / envolvidos: uma linha por barco, com classe (por predefinição a de quem pede) */
const pedLinhas=f=>(f.barcos&&f.barcos.length)?f.barcos:[{sail:'',cls:''}];
/* Lista de inscritos da classe (sem os retirados da etapa), por vela */
const barcosLista=c=>(S.entries[c]||[]).filter(e=>e&&e.sail&&!isOut(V.stage,e.id)).sort((x,y)=>String(x.sail).localeCompare(String(y.sail),'pt',{numeric:true}));
const semAcento=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function barcosOpc(c,b){ if(!c) return '<option value="">escolha primeiro a classe</option>';
  const q=semAcento(b.q).trim(), L=barcosLista(c).filter(e=>e.id===b.ent||!q||semAcento(e.sail+' '+e.name+' '+clubName(e.club)).includes(q));
  return `<option value="">${q&&!L.length?'sem resultados':'— escolha o barco —'}</option>${L.map(e=>`<option value="${esc(e.id)}" ${b.ent===e.id?'selected':''}>${esc(e.sail)} · ${esc(e.name)} · ${esc(clubName(e.club))}</option>`).join('')}<option value="__m" ${b.ent==='__m'?'selected':''}>O barco não está na lista…</option>`; }
function barcosHtml(f,px,C,rot){ const L=pedLinhas(f);
  return `<div class="fld" style="grid-column:1/-1"><span>${rot}</span>${L.map((b,i)=>{ const c=b.cls||f.cls||'', d=`data-${px}b="${i}"`; return `<div class="row" style="margin-bottom:6px;align-items:center"><select ${d} data-k="cls" aria-label="Classe do barco ${i+1}" style="width:auto;flex:0 0 auto">${f.cls?'':'<option value="">Classe</option>'}${C.map(k=>`<option value="${k.id}" ${c===k.id?'selected':''}>${esc(k.name)}</option>`).join('')}</select><input ${d} data-k="q" value="${esc(b.q||'')}" maxlength="40" placeholder="filtrar: vela ou nome" aria-label="Filtrar a lista do barco ${i+1}" style="width:12em;flex:0 0 auto"><select ${d} data-k="ent" aria-label="Barco ${i+1}" style="width:auto;flex:1 1 14em;min-width:0">${barcosOpc(c,b)}</select>${L.length>1?`<button type="button" class="sm ghost" data-act="barco-" data-px="${px}" data-i="${i}" aria-label="Tirar o barco ${i+1}">Tirar</button>`:''}${b.ent==='__m'?`<input ${d} data-k="sail" value="${esc(b.sail||'')}" maxlength="12" placeholder="n.º de vela" aria-label="Vela do barco ${i+1}" style="width:10em;flex:0 0 auto"><span class="note" style="flex:1 1 100%">Se a vela não estiver inscrita nesta classe, esse barco não recebe aviso por e-mail.</span>`:''}</div>`; }).join('')}<div class="row"><button type="button" class="sm ghost" data-act="barco+" data-px="${px}">+ outro barco</button></div></div>`; }
/* Para o servidor: «contra» continua a ser o texto com as velas; «contraCls» leva a classe de cada uma, pela mesma ordem */
function barcosEnvio(f){ const L=(f.barcos||[]).map(b=>{ const cls=b.cls||f.cls||''; let sail=b.sail;
    if(b.ent&&b.ent!=='__m'){ const e=(S.entries[cls]||[]).find(x=>x.id===b.ent); sail=e?e.sail:''; }
    return {sail:String(sail||'').replace(/[\s,;\/+]+/g,''),cls}; }).filter(b=>b.sail); delete f.barcos;
  if(L.length){ f.contra=L.map(b=>b.sail).join(', '); f.contraCls=L.map(b=>b.cls); } else { delete f.contra; delete f.contraCls; } return f; }
/* Protestados a quem o servidor não conseguiu enviar e-mail */
const semContactoTxt=r=>(r.semContacto||[]).length?` Atenção: não foi enviado e-mail ao protestado (vela ${r.semContacto.join(', ')}), porque não há contacto registado. Avise-o por outro meio.`:'';
/* Diagrama do incidente: abre diagrama.html por cima da página; o desenho segue como mais uma fotografia (conta para as 3) */
function diagHtml(){ const d=JURI.diag; return `<div class="fld"><span>Diagrama do incidente (opcional)</span>${d?`<img src="data:image/jpeg;base64,${d.b64}" alt="Diagrama do incidente" style="width:100%;max-width:420px;border-radius:10px;border:1px solid var(--line)">`:''}<div class="row"><button type="button" class="${d?'ghost':''}" data-act="diagabrir">${d?'Alterar o diagrama':JURI.diagR?'Continuar o diagrama':'Desenhar o diagrama'}</button>${d?'<button type="button" class="sm ghost" data-act="diagtirar">Tirar o diagrama</button>':''}</div>${d?'':'<p class="note" style="margin:0">Barcos, boias, vento, corrente e distâncias, com o dedo ou com o rato.</p>'}</div>`; }
/* O resumo escrito entra na descrição uma só vez: ao alterar o diagrama, troca-se o anterior (se ainda lá estiver igual) */
function diagTexto(novo){ const f=JURI.form, ant=JURI.diag&&JURI.diag.txt; let t=String(f.desc||''); if(ant&&t.includes(ant)) t=novo?t.replace(ant,()=>novo):t.replace(ant,'').trim(); else if(novo) t=(t.trim()?t.trim()+'\n\n':'')+novo; f.desc=t.slice(0,4000); }
function diagAbrir(){ if(document.getElementById('diagCx')) return; if(!JURI.diag&&(JURI.anexos||[]).length>=3){ JURI.aerr='Já tem 3 fotografias. Tire uma para poder juntar o diagrama.'; render(); return; }
  const app=document.getElementById('app'), v=((app&&app.src||'').match(/v=([\w.-]+)/)||[])[1]||'', cx=document.createElement('div'), fr=document.createElement('iframe'), f=JURI.form;
  const contra=String(barcosEnvio(Object.assign({},f)).contra||f.contra||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,3);
  cx.id='diagCx'; cx.style.cssText='position:fixed;inset:0;z-index:1000;background:var(--bg);color:var(--ink)';
  cx.innerHTML='<div class="row" style="position:absolute;top:0;left:0;padding:14px;align-items:center"><span>A abrir o diagrama…</span><button type="button" class="sm ghost">Fechar</button></div>';
  let fechado=false; const fecha=()=>{ if(fechado) return; fechado=true; window.removeEventListener('popstate',fecha); document.body.style.overflow=''; cx.remove(); render(); const b=document.querySelector('[data-act="diagabrir"]'); if(b) b.focus(); };
  /* «Voltar» do telemóvel fecha o diagrama em vez de sair do pedido */
  const sai=()=>{ if(!fechado&&history.state&&history.state.diag) history.back(); setTimeout(fecha,0); };
  cx.querySelector('button').onclick=sai;
  fr.title='Diagrama do incidente'; fr.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
  fr.diag={ tema:document.documentElement.dataset.theme||'', letras:MOD==='cru', velas:[f.sail||'',...contra], E:JURI.diagR||(JURI.diag&&JURI.diag.E)||null, comTexto:!!(JURI.diag&&JURI.diag.txt),
    rascunho:E=>{ JURI.diagR=JSON.parse(JSON.stringify(E)); }, fecha:sai,
    usa:d=>{ diagTexto(d.txt); JURI.diag=d; JURI.diagR=null; JURI.aerr=''; sai(); } };
  fr.src='diagrama.html'+(v?'?v='+v:''); cx.append(fr); document.body.append(cx); document.body.style.overflow='hidden';
  history.pushState({diag:1},''); window.addEventListener('popstate',fecha); fr.focus(); }
function formPedido(st){ if(JURI.sent&&JURI.rec) return confPedido(); if(isAthlete()&&!minhasEnts().length) return '<div class="msg warn" style="margin-top:14px">A sua conta de atleta ainda não está ativa, por isso não pode entregar pedidos com ela. Veja «A minha conta».</div>';
  if(isAthlete()&&!minhasEntsEm(st).length){ const n=[...new Set(minhasEnts().map(x=>x.c.name))]; return `<div class="msg warn" style="margin-top:14px">${n.length>1?`As suas classes (${esc(listaE(n))}) não entram`:`A sua classe (${esc(n[0])}) não entra`} na etapa <b>${esc(st.name)}</b>, por isso não pode entregar pedidos nesta etapa.</div>`; }
  const f=JURI.form, v=k=>esc(f[k]||''), TA=isCoach()?trAtletasPed(st):null, por=TA?trPorPed(f,TA):'', PA=por.startsWith('a:')?TA.find(x=>trPorId(x)===por):null;
  const eu=TA?'':temAtletaEm(st)?(f._eu||'1'):'', A=(isAthlete()||eu==='1'||por==='eu')?atlPrefill(f):null, C=A||(PA?[PA.c]:classesDe(st)), g=f.tipo?pedGrupo(f.tipo):'', ro=(A||PA)?' readonly':'';
  const semAtl=TA&&!por, euTr=por==='tr', deAtl=TA&&por!=='eu'&&!euTr, pedeNasc=!A&&!euTr&&!(PA&&f.nasc);
  const inp=(k,lab,extra='')=>`<label class="fld"><span>${lab}</span><input data-pf="${k}" value="${v(k)}" ${extra}></label>`;
  const area=(k,lab,rows=3,extra='')=>`<label class="fld"><span>${lab}</span><textarea data-pf="${k}" rows="${rows}" ${extra}>${v(k)}</textarea></label>`;
  const pe=pedEstado(st);
  if(pe==='antes') return `<div class="msg warn" style="margin-top:14px">Ainda não é possível entregar pedidos para a etapa <b>${esc(st.name)}</b>: só se aceitam a partir do 1.º dia de regatas.</div>`;
  const opt=ks=>ks.filter(k=>pedAceite(k)&&(pe!=='fim'||['reparacao','reabertura'].includes(k))).map(k=>`<option value="${k}" ${f.tipo===k?'selected':''}>${PED_TIPO[k]}</option>`).join('');
  const grp=(l,ks)=>opt(ks)?`<optgroup label="${l}">${opt(ks)}</optgroup>`:'';
  return `<div class="pedform" style="margin-top:14px"><h3>${f.tipo==='protesto'?'Protesto':'Pedido aos oficiais'} · ${esc(st.name)}</h3>
   ${pe==='fim'?'<div class="msg warn">Etapa confirmada: só se aceitam pedidos de reparação e de reabertura de audiência.</div>':''}
   ${eu?`<label class="fld" style="max-width:24em"><span>Entrego como</span><select data-pf="_eu"><option value="1" ${eu==='1'?'selected':''}>Eu próprio (atleta, com a minha sessão)</option><option value="0" ${eu==='0'?'selected':''}>Outro atleta (com a data de nascimento dele)</option></select></label>`:''}
   <p class="note"><b>Protesto ou reparação</b> → Comissão de Protestos (com audiência). <b>Erro na sua classificação</b> → «Revisão da classificação», vai para a comissão de regatas. <b>Equipamento danificado ou perdido</b> → «Substituição de equipamento», vai para a comissão de regatas. <b>Dúvida</b> → «Pergunta», escolhe a quem é dirigida. <b>Desistiu de uma regata</b> → «Aviso de desistência». ${pedAceite('naosai')?'<b>Não vai sair para a água</b> → «Declaração: não sai para a água». ':''}Recebe um número. Os nomes e contactos não ficam públicos.</p>
   ${g==='d'?'<div class="msg warn"><b>Este aviso não substitui a comunicação imediata à Comissão de Regatas</b>, na água ou à chegada a terra.</div>':''}
   <div class="grid2">
    <label class="fld"><span>Tipo de pedido *</span><select data-pf="tipo"><option value="">—</option>${grp('Audiência na Comissão de Protestos',['protesto','reparacao','reabertura','outro'])}${grp('Comissão de regatas e organização',['revisao','equipamento','tripulante','pergunta'])}${grp('Declarações',['naosai','desistencia','penalizacao'])}</select></label>
    ${TA?`<label class="fld"><span>Pedido de *</span><select data-pf="_por"><option value="">— escolha —</option>${temAtletaEm(st)?`<option value="eu" ${por==='eu'?'selected':''}>Eu próprio, como atleta</option>`:''}${f.tipo==='pergunta'?`<option value="tr" ${por==='tr'?'selected':''}>Eu, treinador, em meu nome</option>`:''}<option value="outro" ${por==='outro'?'selected':''}>Outro atleta (preencher tudo)</option>${TA.length?`<optgroup label="Os meus atletas">${TA.map(x=>`<option value="${esc(trPorId(x))}" ${por===trPorId(x)?'selected':''}>${esc(normSail(x.e.sail))} · ${esc(x.e.name)} (${esc(x.c.name)})</option>`).join('')}</optgroup>`:''}</select></label>`:''}
    ${g==='q'?`<label class="fld"><span>A quem é dirigida *</span><select data-pf="dest"><option value="">—</option>${Object.entries(PED_DEST).map(([k,t])=>`<option value="${k}" ${f.dest===k?'selected':''}>${t}</option>`).join('')}</select></label>`:''}
    <label class="fld"><span>Classe *</span><select data-pf="cls"><option value="">—</option>${C.map(c=>`<option value="${c.id}" ${f.cls===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
    ${f.tipo==='reparacao'?`<label class="fld"><span>A reparação é por ação ou omissão de</span><select data-pf="contraCom"><option value="">Outro barco (ou nenhum)</option>${Object.entries(PED_DEST).map(([k,t])=>`<option value="${k}" ${f.contraCom===k?'selected':''}>${t}</option>`).join('')}</select></label>`:''}
    ${g==='p'?`<label class="fld"><span>Penalização que cumpriu *</span><select data-pf="pen"><option value="">—</option>${Object.entries(PED_PEN).filter(([k])=>k!=='ret').map(([k,t])=>`<option value="${k}" ${f.pen===k?'selected':''}>${t}</option>`).join('')}</select></label>`:''}
    ${g==='d'?`<label class="fld"><span>Motivo * <span class="mute">(não é público)</span></span><select data-pf="motivo"><option value="">—</option>${Object.entries(PED_RET).map(([k,t])=>`<option value="${k}" ${f.motivo===k?'selected':''}>${t}</option>`).join('')}</select></label>`:''}
    ${g==='e'?`<label class="fld"><span>Equipamento a substituir *</span><select data-pf="equip"><option value="">—</option>${Object.entries(PED_EQ).map(([k,t])=>`<option value="${k}" ${f.equip===k?'selected':''}>${t}</option>`).join('')}</select></label>
    <label class="fld"><span>Motivo *</span><select data-pf="motivo"><option value="">—</option>${Object.entries(PED_MOT).map(([k,t])=>`<option value="${k}" ${f.motivo===k?'selected':''}>${t}</option>`).join('')}</select></label>
    ${inp('subst','Equipamento novo (n.º de vela, marca, de quem é…)','maxlength="120"')}`:''}
    ${g==='s'?inp('sai','Tripulante que sai (nome) *','maxlength="80"')+inp('subst','Tripulante que entra (nome e L.D.) *','maxlength="120"'):''}
    ${g==='n'?`<label class="fld"><span>Dia em que não sai *</span><input type="date" data-pf="dia" value="${esc(f.dia||hojeISO())}"></label>`:''}
    ${g==='n'?'':inp('race',g==='r'||g==='p'||g==='d'?'Regata * (ex.: R3)':g==='e'?'Regata em que aconteceu (ex.: R3)':g==='s'?'A partir de que regata (ex.: R3)':'Regata (ex.: R3)','maxlength="20"')}${semAtl||euTr?'':`${inp('sail',deAtl?'Vela do atleta *':'A sua vela *','maxlength="12" inputmode="numeric"'+ro)}
    ${lxDe(f.ld)?`<div class="fld"><span>Licença desportiva</span><div>${esc(ldV(f.ld))}</div></div>`:inp('ld',deAtl?'Licença desportiva do atleta':'A sua licença desportiva','maxlength="12" inputmode="numeric"'+ro)}${inp('nome',deAtl?'Nome do atleta *':'O seu nome *','maxlength="80"'+ro)}${pedeNasc?inp('nasc',deAtl?'Data de nascimento do atleta *':'A sua data de nascimento *','type="date" max="'+hojeISO()+'"'):''}`}
    ${g==='d'||g==='n'||semAtl?'':`${euTr?'':inp('resp','Treinador ou encarregado de educação'+(A?'':' *'),'maxlength="80"')}${inp('tel',euTr?'O seu telefone':'Telefone do responsável','maxlength="30" inputmode="tel"')}
    ${inp('email',euTr?'O seu email':'Email do responsável','maxlength="80" type="email"')}`}
    ${g==='r'?inp('pontos','Classificação publicada (lugar ou pontos)','maxlength="40"'):''}
    ${g==='p'?barcosHtml(f,'pf',classesDe(st),'Barcos envolvidos (vela e classe)'):''}
    ${g==='a'||!g?`${barcosHtml(f,'pf',classesDe(st),'Barcos protestados / envolvidos (vela e classe)')}
    ${inp('quando','Quando (hora, perna, marca)','maxlength="200"')}${inp('onde','Onde (local no campo)','maxlength="200"')}
    ${inp('regras','Regras que acha que foram infringidas','maxlength="300" placeholder="ex.: 10, 31"')}${inp('avisou','Como avisou o protestado (grito «Protesto», bandeira…)','maxlength="200"')}`:''}
   </div>
   ${area('desc',g==='d'||g==='n'?'Nota para a comissão de regatas (opcional)':g==='s'?'Motivo da substituição *':g==='q'?'A sua pergunta *':g==='p'?'O que aconteceu (incidente e onde cumpriu a penalização) *':g==='r'?'Qual é o erro? Indique os barcos que chegaram imediatamente à sua frente e atrás *':g==='e'?'O que aconteceu e o que precisa de substituir *':'Descrição do incidente *',g==='q'||g==='d'||g==='n'||g==='s'?3:6,'maxlength="4000"')}
   ${g!=='q'&&g!=='p'&&g!=='e'&&g!=='d'&&g!=='n'&&g!=='s'?inp('testemunhas','Testemunhas (velas ou nomes)','maxlength="300"'):''}
   ${g==='n'?'<p class="note">Entregue logo que saiba que não vai sair. A declaração é dirigida à comissão de regatas.</p>':''}
   ${g==='s'?'<p class="note">A substituição só é permitida depois de a comissão de regatas aprovar por escrito. A resposta aparece no Quadro Oficial de Avisos (sem nomes).</p>':''}
   ${g==='p'?'<p class="note">Para desistir de uma regata use o tipo «Aviso de desistência (RET)».</p>':''}
   ${g==='e'?'<p class="note">Use o equipamento novo só depois de a comissão de regatas aprovar, salvo se as Instruções de Regata disserem outra coisa. Se não houver tempo antes da regata seguinte, entregue o pedido na mesma e avise a comissão de regatas na água ou no secretariado. A resposta aparece no Quadro Oficial de Avisos.</p>':''}
   ${g==='a'||!g?diagHtml():''}
   ${g==='a'||g==='r'||g==='e'||!g?`<label class="fld"><span>Fotografias (opcional, até ${JURI.diag?'2, além do diagrama':'3'}: ${JURI.diag?'':'diagrama em papel, '}folha, danos…)</span><input type="file" accept="image/*" multiple data-pfanexo="1"></label>${(JURI.anexos||[]).length?`<p class="note">${JURI.anexos.length} fotografia(s) pronta(s) para enviar. <button class="sm ghost" data-act="anexoslimpar">Tirar</button></p>`:''}${JURI.abusy?'<p class="note">A preparar as fotografias…</p>':''}${JURI.aerr?`<div class="msg warn">${esc(JURI.aerr)}</div>`:''}`:''}
   <input data-pf="site" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
   ${(()=>{ const pz=f.cls&&(f.tipo==='protesto'||f.tipo==='reparacao')?prazoDe(JURI.q&&JURI.q.prazos,st.id,f.cls,hojeISO()):''; const ag=new Date().toTimeString().slice(0,5);
     return f.tipo==='reabertura'?`<div class="msg ok">Pedido de reabertura: tem de ser entregue até 24 horas depois de a parte ser informada da decisão. No último dia de regatas, até 30 minutos depois de ser informada (ou dentro da hora limite para protestos, se foi informada no dia anterior) — regra 63.7(b).</div>`:pz?`<div class="msg ${ag>pz?'warn':'ok'}">${ag>pz?(f.tipo==='protesto'?`A hora limite para protestos desta classe terminou hoje às <b>${esc(pz)}</b>. Pode entregar na mesma: fica registado com a hora de entrega e a indicação «fora de prazo», e a Comissão de Protestos decide se o aceita.`:`A hora limite para protestos desta classe terminou hoje às <b>${esc(pz)}</b>. Um pedido de reparação por incidente na área de regata pode ainda ser entregue até 2 horas depois do incidente (regra 61.2): a Comissão de Protestos verifica.`):(f.tipo==='protesto'?`Hora limite para protestos desta classe: hoje até às <b>${esc(pz)}</b>.`:`Hora limite para protestos desta classe: hoje até às <b>${esc(pz)}</b>. Para um pedido de reparação por incidente na área de regata, o limite é o mais tardio entre esta hora e 2 horas depois do incidente (regra 61.2).`)}</div>`:''; })()}
   ${semAtl?'<div class="msg warn">Escolha de quem é o pedido: um dos seus atletas (os dados vêm da inscrição), outro atleta'+(f.tipo==='pergunta'?' ou em seu nome':'')+'. Protestos e os outros pedidos são sempre de um barco; só uma pergunta pode ser feita em nome do treinador.</div>':''}
   <p class="note">* obrigatório. ${g==='d'||g==='n'?'':euTr?'Indique o seu telefone ou email. ':'Indique telefone ou email do responsável. '}${euTr?'Pergunta em seu nome, com a sua conta de treinador.':PA?(f.nasc?'Os dados do atleta vêm da inscrição.':'Falta a data de nascimento deste atleta na inscrição: escreva-a para confirmar.'):A?'Entregue com a sua conta de atleta: não precisa da data de nascimento.':'A data de nascimento do atleta serve só para confirmar que é ele (ou o seu responsável) a entregar: é comparada com a inscrição e não fica guardada no pedido.'}</p>
   ${JURI.ferr?`<div class="msg err">${esc(JURI.ferr)}</div>`:''}<div class="row"><button class="pri" data-act="pedenviar" ${JURI.sending||JURI.abusy?'disabled':''}>${JURI.sending?'A entregar…':'Entregar'}</button></div></div>`; }
const PED_ERR={denied:'Sem permissão ou sessão expirada. Saia e entre de novo.',antes:'Ainda não se aceitam pedidos para esta etapa: só a partir do 1.º dia de regatas.',terminada:'A etapa já está confirmada: só se aceitam pedidos de reparação e de reabertura.',conta:'Essa vela não é sua: escolha a sua classe.',etapa:'Etapa inválida.',clsetapa:'Essa classe não entra nesta etapa.',classe:'Escolha a classe.',tipo:'Escolha o tipo de pedido.',vela:'A vela não está inscrita nessa classe. Confirme a vela e a classe.',licenca:'A licença não corresponde a essa vela.',campos:'Faltam campos obrigatórios (nome, responsável, telefone ou email, e a descrição com pelo menos 10 caracteres).',limite:'Limite de pedidos do dia atingido. Fale com a Comissão de Protestos no secretariado.',dest:'Escolha a quem é dirigida a pergunta.',regata:'Indique a regata.',pen:'Escolha a penalização que cumpriu.',anexos:'As fotografias são demasiado grandes ou não são imagens.',nasc:'Indique a data de nascimento do atleta.',nascerr:'Os dados não coincidem com a inscrição. Confirme a vela, a classe e a data de nascimento do atleta.',equip:'Escolha o equipamento a substituir e o motivo.',motivo:'Escolha o motivo da desistência.',jaexiste:'Já há um aviso de desistência deste barco para essa regata.',dia:'Indique o dia em que não sai para a água.',tripulante:'Indique o tripulante que sai e o que entra.',jaexisten:'Já há uma declaração deste barco para esse dia.'};
async function enviarPedido(){ const f=barcosEnvio(Object.assign({},JURI.form,{stage:V.stage})); delete f._acls;
  if(isCoach()){ const por=f._por||''; ['_por','_pset','_emailSet'].forEach(k=>delete f[k]); if(por==='tr'){ f.porTreinador=1; f.tok=CAP.code; ['sail','ld','nome','nasc'].forEach(k=>delete f[k]); } else if(!por){ JURI.ferr='Escolha de quem é o pedido.'; render(); return; } } if(isAthlete()||(isCoach()?f._eu==='1':temAtletaEm(V.stage)&&f._eu!=='0')) f.tok=CAP.code; delete f._eu; if(pedGrupo(f.tipo||'')==='n') f.quando=f.dia||hojeISO(); delete f.dia; { const gA=pedGrupo(f.tipo||''), an=[...(gA==='a'&&JURI.diag?[{b64:JURI.diag.b64,mime:'image/jpeg',name:'diagrama.jpg'}]:[]),...(['a','r','e'].includes(gA)?JURI.anexos||[]:[])]; if(an.length) f.anexos=an; } JURI.sending=true; JURI.sent=null; JURI.rec=null; JURI.ferr=null; V.msg=null; render();
  try{ const r=JSON.parse(await gasCall('entregarPedido',f));
    if(r.ok){ const g=pedGrupo(f.tipo); JURI.rec={n:r.n,at:new Date().toLocaleString('pt-PT',{dateStyle:'short',timeStyle:'short'}),tipo:PED_TIPO[f.tipo]||f.tipo||'Pedido',etapa:(S.stages.find(x=>x.id===V.stage)||{}).name||'',vela:f.sail||'',cls:(cls(f.cls)||{}).name||'',conta:!!f.tok}; JURI.form={}; JURI.anexos=[]; JURI.diag=JURI.diagR=null; JURI.aerr=''; V.pedForm=false; JURI.sent=g==='n'?`Declaração entregue: n.º ${r.n}. A comissão de regatas fica informada de que o barco não sai para a água.`:g==='s'?`Pedido de substituição de tripulante entregue: n.º ${r.n}. Só pode substituir depois de a comissão de regatas aprovar; a resposta aparece no Quadro Oficial de Avisos.`:g==='d'?`Aviso de desistência entregue: n.º ${r.n}. Lembre-se de avisar a comissão de regatas. O estado aparece no Quadro Oficial de Avisos.`:g==='e'?`Pedido de substituição de equipamento entregue: n.º ${r.n}. A comissão de regatas vai analisar; a resposta aparece no Quadro Oficial de Avisos.`:g==='p'?`Declaração entregue: n.º ${r.n}. Fica registada para a Comissão de Protestos e a Comissão de Regatas.`:g==='q'?`Pergunta entregue: n.º ${r.n}. A resposta aparece neste quadro se for publicada; se não, a organização contacta o responsável.`:g==='r'?`Pedido de revisão entregue: n.º ${r.n}. A comissão de regatas vai verificar; o estado aparece neste quadro.`:`Pedido entregue: n.º ${r.n}${r.fora?' (fora do prazo; a Comissão de Protestos decide se o aceita)':''}. Guarde este número. A audiência aparece neste quadro.`; JURI.q=null; JURI.full=null;  JURI.sent+=semContactoTxt(r); }
    else JURI.ferr=PED_ERR[r.code]||('Não foi possível entregar ('+r.code+').'); }
  catch(e){ JURI.ferr='Não foi possível entregar: '+String(e&&e.message||e); }
  finally{ JURI.sending=false; render(); if(JURI.rec&&JURI.sent) setTimeout(()=>{ const el=document.getElementById('pedConf'); if(el){ el.scrollIntoView({behavior:'smooth',block:'center'}); el.focus({preventScroll:true}); } },60); } }

/* Gestão (com sessão) */
function pedVal(p,path){ const e=JURI.edit[p.id], dr=JURI.use[p.id]&&JURI.rasc?.['ped:'+p.id]?.dados;
  if(e&&path in e) return e[path]; if(dr&&path in dr) return dr[path];
  return path.split('.').reduce((o,k)=>o?.[k],p)??''; }
/* Cada comissão vê só o seu: CR = PCR/MCR; CP = PCP/MCP (cargo na etapa). AFWP vê tudo. */
const cargoEm = st => (CAP.nom||{})[st.id]||'';
const ehCP = st => /^[PM]CP$/.test(cargoEm(st));
const ehCR = st => /^[PM]CR$/.test(cargoEm(st));
const orgDe = st => V.role==='club'&&ehOrg(st,V.club);
const COMISSAO = st => ehCP(st)?'Comissão de Protestos':ehCR(st)?'Comissão de Regatas':'Comissões';
const PED_TRATADO=['decidido','respondido','corrigido','sem_alteracao','registado','aprovado','recusado','retirado','invalido'];
/* com: 'cr' (comissão de regatas) ou 'cp' (Comissão de Protestos) separa os pedidos por competência; sem com mostra tudo (clubes). */
const comDe=p=>{ const g=pedGrupo(p.tipo); return (g==='d'||g==='n'||g==='s'||g==='r'||g==='e'||(g==='q'&&p.dest!=='juri'))?'cr':'cp'; };
function secJuriGest(stFilt,semTabs,com,clubMode){
  if(!JURI.full){ loadPedidos(); return '<p class="mute">A carregar os pedidos…</p>'; }
  if(JURI.full.err) return `<div class="msg err">Não foi possível ler os pedidos (${esc(JURI.full.err)}).</div>`;
  if(!JURI.q) loadQuadro();
  const sts=S.stages.filter(stFilt); if(!sts.length) return '<div class="empty">Não tem etapas atribuídas.</div>';
  if(!sts.some(s=>s.id===V.stage)) V.stage=sts[0].id;
  const st=juriStage(V.stage);
  /* Vista dos clubes: sub-abas «Para a organização» (só o clube organizador, pode responder), «Comissão de Regatas» e «Comissão de Protestos» (só leitura) */
  const comX=p=>clubMode&&pedGrupo(p.tipo)==='q'&&p.dest==='org'?'org':comDe(p);
  const org=orgDe(st)||isAdmin(), leitura=clubMode&&isAdmin();
  if(clubMode){ const subs0=[...(org?['org']:[]),'cr','cp']; if(!subs0.includes(V.jsub)) V.jsub=subs0[0]; com=V.jsub; }
  const SUBN={org:'Para a organização',cr:'Comissão de Regatas',cp:'Comissão de Protestos'};
  const subHtml=clubMode?`<div class="subtabs" role="group" aria-label="Pedidos">${[...(org?['org']:[]),'cr','cp'].map(k=>{ const nPend=k==='org'?JURI.full.pedidos.filter(p=>p.stage===st.id&&comX(p)==='org'&&!PED_TRATADO.includes(p.estado)).length:0; return `<button class="tab" data-jsub="${k}" aria-pressed="${com===k}">${SUBN[k]}${nPend?` (${nPend})`:''}</button>`; }).join('')}</div>`:'';
  const ORD={d:-2,n:-1,a:0,r:1,e:2,s:2.5,q:3,p:4}, list=JURI.full.pedidos.filter(p=>p.stage===st.id&&(!com||comX(p)===com)).map(p=>leitura&&com!=='org'?{...p,podeDecidir:false}:p).sort((a,b)=>ORD[pedGrupo(a.tipo)]-ORD[pedGrupo(b.tipo)]||a.n-b.n);
  let gAnt=''; const feitos=list.filter(p=>PED_TRATADO.includes(p.estado)), pend=list.filter(p=>!PED_TRATADO.includes(p.estado));
  const cartoes=L=>{ gAnt=''; return L.map(p=>{ const g=pedGrupo(p.tipo), h=g!==gAnt?`<h3 style="margin:18px 0 6px">${{d:'Avisos de desistência (comissão de regatas)',a:'Audiências (Comissão de Protestos)',r:'Revisões da classificação (comissão de regatas)',e:'Substituições de equipamento (comissão de regatas)',s:'Substituições de tripulante (comissão de regatas)',n:'Barcos que não saem para a água (comissão de regatas)',q:'Perguntas aos oficiais',p:'Declarações de penalização'}[g]}</h3>`:''; gAnt=g; return h+cardPedido(p); }).join(''); };
  const pp=(JURI.full.prazos||{})[st.id]||{}, podePrazo=isAdmin()||isJuizDe(st)||orgDe(st), cpOk=!com||com==='cp', crOk=!com||com==='cr';
  return `${semTabs?'':`<div class="tabs" role="group" aria-label="Etapa">${sts.map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===st.id}">${esc(s.name)}</button>`).join('')}</div>`}
   ${subHtml}${pend.some(p=>pedGrupo(p.tipo)==='d')?`<h3 style="margin:12px 0 6px;color:#b91c1c">⚠ Desistências por tratar</h3>${pend.filter(p=>pedGrupo(p.tipo)==='d').map(cardPedido).join('')}`:''}
   ${cpOk?(prazosTxt(JURI.full.prazos,st.id)||''):''}
   ${cpOk&&!leitura?cardAlertas(st):''}${semTabs?'':(cpOk&&!leitura?cardOTW(st):'')+(clubMode&&com!=='cp'?'':cardConflitos(st))}
   ${semCom()&&clubMode?'<p class="note" style="margin:8px 0">A AFWP consulta os pedidos e responde aos que são para a organização. As decisões são da Comissão de Regatas e da Comissão de Protestos nomeadas para a etapa.</p>':''}${(semCom()?clubMode:isAdmin()&&crOk&&!leitura)?`<p class="note" style="margin:8px 0"><a href="${esc(location.href.split('#')[0])}#tv-${esc(st.id)}" target="_blank" rel="noopener">Abrir o ecrã para a TV do secretariado ↗</a> (audiências, decisões e avisos a passar sozinhos · só com a sessão da AFWP)</p>`:''}
   ${podePedirOficial(st)&&(cpOk||isAdmin())&&!leitura?formOficial(st):''}
   ${JURI.apagOk&&JURI.apagOk.st===st.id?`<div class="msg ok">${esc(JURI.apagOk.txt)}</div>`:''}
   ${!list.length?'<div class="empty">Sem pedidos nesta etapa.</div>':pend.length?cartoes(pend.filter(p=>pedGrupo(p.tipo)!=='d')):'<div class="empty">Nada por tratar.</div>'}
   ${feitos.length?`<div class="row" style="margin:14px 0 6px"><button class="ghost sm" data-act="vertrat" aria-expanded="${!!V.verTrat}">${V.verTrat?'Esconder':'Mostrar'} pedidos já tratados (${feitos.length})</button></div>${V.verTrat?cartoes(feitos):''}`:''}
   <div class="row" style="margin-top:10px"><button class="ghost sm" data-act="pedreload">Atualizar</button></div>${com&&!(clubMode&&com==='org')?'':cardAvisosWa(st)}`; }
/* Aba própria «Hora limite protestos»: edição para AFWP, oficiais da etapa e clube organizador */
function secHoraLimite(stFilt,semTabs){
  if(!JURI.full){ loadPedidos(); return '<p class="mute">A carregar…</p>'; }
  if(JURI.full.err) return `<div class="msg err">Não foi possível ler os dados (${esc(JURI.full.err)}).</div>`;
  if(!JURI.q) loadQuadro();
  const sts=S.stages.filter(stFilt); if(!sts.length) return '<div class="empty">Não tem etapas atribuídas.</div>';
  if(!sts.some(x=>x.id===V.stage)) V.stage=sts[0].id;
  const st=juriStage(V.stage), pp=(JURI.full.prazos||{})[st.id]||{};
  return `${semTabs||sts.length<2?'':`<div class="tabs" role="group" aria-label="Etapa">${sts.map(x=>`<button class="tab" data-stage="${x.id}" aria-pressed="${x.id===st.id}">${esc(x.name)}</button>`).join('')}</div>`}
   <div class="card"><h2>Hora limite para protestos · ${esc(st.name)}</h2>${prazosTxt(JURI.full.prazos,st.id)}<p class="note">Automático: hora de chegada do último barco da última regata do dia de cada classe + ${prazoMin(st.id)} min (preenchida no editor da regata). A hora manual abaixo substitui a automática: pode ser só de uma classe ou de todas ao mesmo tempo («Aplicar a todas»).</p>${Object.keys(pp).length?`<p>${Object.keys(pp).sort().map(k=>`${esc(fmtDia(k.split('|')[0]))}${k.includes('|')?' · '+esc((cls(k.split('|')[1])||{}).name||k.split('|')[1]):''} até às <b>${esc(pp[k])}</b>`).join(' · ')}</p>`:'<p class="mute">Sem hora marcada.</p>'}
   ${formPrazos(st,pp)}</div><div class="row" style="margin-top:10px"><button class="ghost sm" data-act="pedreload">Atualizar</button></div>`; }
function cardAvisosWa(st){ const l=podeWa(st.id)?sortedNotices(n=>n.stage===st.id):[];
  return l.length?`<div class="card noticecard"><h2>Avisos publicados · ${esc(st.name)}</h2>${noticeList(l,false)}</div>`:''; }
const anexosHtml=p=>(p.anexos||[]).length?`<p class="note">Anexos: ${p.anexos.map(x=>`<button class="sm ghost" data-act="docopen" data-id="${esc(x.id)}">📎 ${esc(x.name)}</button>`).join(' ')}</p>`:'';
/* Pedidos feitos pelos oficiais: protesto/reparação pela CR, júri ou comissão técnica; reabertura pelo júri */
const PED_POR={cr:'Comissão de regatas',juri:'Comissão de Protestos',ct:'Comissão técnica'};
function podePedirOficial(st){ return isTudo()||!!(CAP.nom||{})[st.id]||(V.role==='club'&&ehOrg(st,V.club)); }
function pedPorDe(st){ if(isAdmin()||orgDe(st)) return Object.keys(PED_POR); return ehCP(st)?['juri']:ehCR(st)?['cr']:[]; }
function formOficial(st){ const f=JURI.of||{}, v=k=>esc(f[k]||''), por=pedPorDe(st);
  if(por.length===1) (JURI.of=JURI.of||{}).por=por[0]; else if(f.por&&!por.includes(f.por)) f.por='';
  if(!V.pedOf) return `<div class="row" style="margin:8px 0"><button class="sm" data-act="pedof">+ Pedido da comissão (protesto, reparação ou reabertura)</button></div>`;
  const inp=(k,lab,extra='')=>`<label class="fld"><span>${lab}</span><input data-po="${k}" value="${v(k)}" ${extra}></label>`;
  return `<div class="card"><h3>Pedido da comissão · ${esc(st.name)}</h3><div class="grid2">
   <label class="fld"><span>Feito por *</span><select data-po="por">${por.length>1?'<option value="">—</option>':''}${por.map(k=>`<option value="${k}" ${(JURI.of||{}).por===k?'selected':''}>${PED_POR[k]}</option>`).join('')}</select></label>
   <label class="fld"><span>Tipo *</span><select data-po="tipo"><option value="">—</option>${['protesto','reparacao','reabertura'].map(k=>`<option value="${k}" ${f.tipo===k?'selected':''}>${PED_TIPO[k]}</option>`).join('')}</select></label>
   <label class="fld"><span>Classe *</span><select data-po="cls"><option value="">—</option>${classesDe(st).map(c=>`<option value="${c.id}" ${f.cls===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
   ${inp('race','Regata (ex.: R3)','maxlength="20"')}${barcosHtml(f,'po',classesDe(st),'Barcos protestados / a considerar (vela e classe)')}${inp('regras','Regras','maxlength="300"')}${inp('quando','Quando / onde','maxlength="200"')}</div>
   <label class="fld"><span>Descrição *</span><textarea data-po="desc" rows="4" maxlength="4000">${v('desc')}</textarea></label>
   ${JURI.oferr?`<div class="msg err">${esc(JURI.oferr)}</div>`:''}<div class="row"><button class="pri" data-act="pedofenviar">Registar pedido</button><button class="ghost" data-act="pedof">Cancelar</button></div></div>`; }
async function enviarOficial(){ const f=barcosEnvio(Object.assign({},JURI.of||{},{stage:V.stage})); JURI.oferr=null;
  try{ const r=JSON.parse(await gasCall('pedidoOficial',CAP.code||'',f));
    if(r.ok){ JURI.of={}; V.pedOf=false; JURI.full=null; JURI.q=null; V.msg=['ok',`Pedido registado: n.º ${r.n}.`+(r.aviso?` Publicado no Quadro de avisos: «${r.aviso}» (regra 60.2(d)).`:'')+semContactoTxt(r)]; if(r.aviso) recarregarEstado().then(render).catch(()=>{}); }
    else JURI.oferr=r.code==='denied'?'Sem permissão para registar pedidos desta comissão nesta etapa.':r.code==='campos'?'Preencha «Feito por», tipo, classe e a descrição (pelo menos 10 caracteres).':'Não foi possível registar ('+r.code+').'; }
  catch(e){ JURI.oferr='Não foi possível registar: '+String(e&&e.message||e); } render(); }
/* Apagar de vez um pedido: botão só na conta do administrador principal (o servidor, apagarPedido, também recusa a todos os outros) */
const btnApagar = p => { if(!isTudo()||!p.podeDecidir) return ''; const x=(JURI.apag||{})[p.id];
  return `<div class="row" style="margin-top:12px;justify-content:flex-end">${x&&x!=='busy'?`<span class="bad">${esc(x)}</span>`:''}<button class="sm ghost" style="color:#b91c1c" data-act="pedapagar" data-id="${p.id}" ${x==='busy'?'disabled':''}>${x==='busy'?'A apagar…':'Apagar pedido'}</button></div>`; };
function apagarPed(id){ const p=((JURI.full&&JURI.full.pedidos)||[]).find(x=>x.id===id); if(!p) return;
  askConfirm(`Apagar de vez o pedido n.º ${p.n} (${PED_TIPO[p.tipo]||p.tipo}, vela ${p.de&&p.de.sail||p.de&&p.de.name||'—'})? Saem também os avisos que publicou e é reposto o que tenha mudado nas classificações. Não se pode anular.`,async()=>{
    const st=p.stage; JURI.apag=JURI.apag||{}; JURI.apag[id]='busy'; JURI.apagOk=null; render();
    try{ const r=JSON.parse(await gasCall('apagarPedido',CAP.code||'',id));
      if(r.ok){ delete JURI.apag[id]; await recarregarEstado(); JURI.full=null; JURI.q=null; JURI.apagOk={st,txt:`Pedido n.º ${r.n} apagado.${r.avisos?' Avisos retirados: '+r.avisos+'.':''}${r.reposto?' Classificações repostas.':''}`}; }
      else JURI.apag[id]=r.code==='fn'?'O servidor ainda não tem esta função: falta fazer «Implementar» no Apps Script.':r.code==='denied'?'Só o administrador principal pode apagar pedidos.':r.code==='naoexiste'?'Este pedido já não existe: carregue em «Atualizar».':'Não foi possível apagar ('+r.code+').'; }
    catch(e){ JURI.apag[id]='Não foi possível apagar: '+String(e&&e.message||e); }
    render(); }); }
function cardPedidoCR(p){ const ed=p.podeDecidir, g=pedGrupo(p.tipo), c=p.contacto, v=k=>esc(pedVal(p,k));
  const sim=k=>`<select data-ped="${p.id}" data-f="${k}"><option value="">Não</option><option value="1" ${pedVal(p,k)?'selected':''}>Sim</option></select>`;
  if(g==='d') return cardDesist(p);
  return `<div class="card pedcard"><h3>${pedNum(p)} · ${esc(PED_TIPO[p.tipo]||p.tipo)}${g==='q'?' · para '+esc(PED_DEST[p.dest]||p.dest||''):''}${g==='p'?' · '+esc(PED_PEN[p.pen]||''):''}${g==='e'?' · '+esc(eqTxt(p)):''}${g==='n'?' · dia '+esc(fmtDia(p.quando)):''} · ${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}${idvTxt(p)}</h3>
   <p class="note">${esc(p.de.sail)} ${esc(p.de.name)} (${esc(p.de.club)}) · entregue ${esc(fmtDia(p.at))} ${esc(String(p.at).slice(11,16))} · <b>${esc(PED_EST[p.estado]||p.estado)}</b></p>
   <p style="white-space:pre-wrap">${esc(p.desc)}</p>
   ${g==='s'?`<p>Sai: <b>${esc(p.sai||'—')}</b> · Entra: <b>${esc(p.subst||'—')}</b></p>`:''}
   ${g==='r'?`<p class="note">Classificação publicada: ${esc(p.pontos||'—')} · Testemunhas: ${esc(p.testemunhas||'—')}</p>`:''}${g==='e'?`<p class="note">Equipamento: <b>${esc(eqTxt(p))}</b> · Novo: ${esc(p.subst||'—')}</p>`:''}${g==='p'&&p.contra.length?`<p class="note">Barcos envolvidos: ${p.contra.map(x=>esc(x.sail)).join(', ')}</p>`:''}${anexosHtml(p)}
   ${c&&(c.resp||c.tel||c.email)?`<p class="note">Responsável: ${esc(c.resp)} · ${esc(c.tel||'')} ${esc(c.email||'')} · Atleta: ${esc(c.nome)}</p>`:''}
   ${!ed&&p.resposta?`<p style="white-space:pre-wrap"><b>Resposta:</b> ${esc(p.resposta)}</p>`:''}
   ${ed?`<div class="grid2"><label class="fld"><span>Estado</span><select data-ped="${p.id}" data-f="estado">${PED_EST_GRUPO[g].map(k=>`<option value="${k}" ${pedVal(p,'estado')===k?'selected':''}>${PED_EST[k]}</option>`).join('')}</select></label>
     ${g!=='p'?`<label class="fld"><span>${g==='q'?'Publicar a pergunta e a resposta no quadro':'Mostrar a resposta no quadro'}</span>${sim('publicar')}</label>`:''}</div>
     <label class="fld"><span>Resposta</span><textarea data-ped="${p.id}" data-f="resposta" rows="3" maxlength="4000">${v('resposta')}</textarea></label>
     ${g==='p'||g==='r'?aplEditor(p):''}
     ${g==='p'?'<p class="note">Aceite a declaração: acrescente a linha (já vem com a regata, o atleta e RET ou SCP), marque «Registada» e grave. A classificação muda sozinha.</p>':''}
     ${g==='e'?'<p class="note">Marque «Aprovado» ou «Recusado», escreva a resposta (condições, se houver) e escolha se aparece no quadro. A substituição aprovada fica no Quadro Oficial de Avisos com a vela e o equipamento.</p>':''}
     ${g==='n'?'<p class="note">Depois de tomar nota, marque «Registada» e grave. Não altera as classificações.</p>':''}
     ${g==='s'?'<p class="note">Marque «Aprovado» ou «Recusado», escreva a resposta (a aprovação por escrito) e escolha se aparece no quadro. Os nomes dos tripulantes não ficam públicos.</p>':''}
     ${g==='r'?'<p class="note">Erro de código (DNF, OCS, RET…): acrescente a linha, marque «Classificação corrigida» e grave. Erro de ordem de chegada: Chegadas → etapa → classe → «Editar» na regata, e depois marque aqui «Classificação corrigida» (ou «Sem alteração») e escreva a resposta.</p>':''}
     <div class="row"><button class="pri" data-act="pedsave" data-id="${p.id}">Gravar</button></div>`:''}${btnApagar(p)}</div>`; }
function cardDesist(p){ const ed=p.podeDecidir, v=k=>esc(pedVal(p,k)), c=p.contacto, aberto=p.estado==='recebido';
  return `<div class="card pedcard"${aberto?' style="border-left:4px solid #dc2626"':''}><h3>${pedNum(p)} · vela ${esc(p.de.sail)} · ${esc(cls(p.cls)?.name||p.cls)} · ${esc(p.race)}${idvTxt(p)}</h3>
   <p class="note">${esc(p.de.name)} (${esc(p.de.club)}) · entregue ${esc(fmtDia(p.at))} <b>${esc(String(p.at).slice(11,16))}</b> · <b>${esc(estTxt(p))}</b></p>
   ${p.motivo?`<p>Motivo: <b>${esc(PED_RET[p.motivo]||p.motivo)}</b></p>`:''}${p.desc?`<p style="white-space:pre-wrap">${esc(p.desc)}</p>`:''}
   ${c&&(c.tel||c.email||c.resp!==c.nome)?`<p class="note">Responsável: ${esc(c.resp)} · ${esc(c.tel||'')} ${esc(c.email||'')}</p>`:''}${pedCruz(p)}
   ${p.estado==='registado'&&ed?`<p class="note">${p.apl?'RET aplicado nas classificações.':'RET ainda não aplicado: entra quando as chegadas da regata forem inseridas (uma decisão de audiência prevalece).'}</p>`:''}
   ${!ed&&p.resposta?`<p style="white-space:pre-wrap"><b>Resposta:</b> ${esc(p.resposta)}</p>`:''}
   ${ed?`${aberto?`<div class="row" style="margin:8px 0"><button class="pri" data-act="retconf" data-id="${p.id}">Confirmar RET nas classificações</button></div>`:''}
     <details ${aberto?'':'open'}><summary>Estado e resposta</summary><div class="grid2"><label class="fld"><span>Estado</span><select data-ped="${p.id}" data-f="estado">${PED_EST_GRUPO.d.map(k=>`<option value="${k}" ${pedVal(p,'estado')===k?'selected':''}>${estTxt({tipo:p.tipo,estado:k})}</option>`).join('')}</select></label></div>
     <label class="fld"><span>Resposta</span><textarea data-ped="${p.id}" data-f="resposta" rows="2" maxlength="4000">${v('resposta')}</textarea></label>
     <div class="row"><button class="sm" data-act="pedsave" data-id="${p.id}">Gravar</button></div></details>`:''}${btnApagar(p)}</div>`; }
/* Identidade de quem entregou: data de nascimento confirmada no servidor; «sem» = o atleta não tem data na inscrição */
const idvTxt=p=>p.por?'':p.idv==='sem'?' <span class="badge" style="background:#fef3c7;color:#92400e" title="O atleta não tem data de nascimento na inscrição: não foi possível confirmar quem entregou">⚠ identidade não verificada</span>':p.idv==='ok'?' <span class="mute" style="font-size:13px;font-weight:400" title="Data de nascimento confirmada com a inscrição">✓ identidade confirmada</span>':'';
/* Alertas: 3 erros seguidos na data de nascimento ao entregar em nome de um atleta (só os oficiais veem; nunca bloqueia) */
function cardAlertas(st){ const L=((JURI.full&&JURI.full.alertas)||[]).filter(a=>a.stage===st.id); if(!L.length) return '';
  return `<div class="card" style="border-left:4px solid #d97706"><h2>⚠ Data de nascimento errada · ${esc(st.name)}</h2><p class="note">Alguém errou 3 vezes seguidas a data de nascimento ao entregar um pedido em nome destes atletas. Esses pedidos não foram aceites. Pode ser engano do próprio ou alguém a tentar entregar em nome de outro. Só os oficiais veem isto.</p>
   <ul>${L.map(a=>`<li>${esc(a.at)} · ${esc(cls(a.cls)?.name||a.cls)} · vela ${esc(a.sail)} ${esc(a.name||'')}${a.club?' ('+esc(a.club)+')':''} <button class="sm ghost" data-act="alertaok" data-id="${esc(a.id)}">Visto</button></li>`).join('')}</ul></div>`; }
function cardPedido(p){ if(pedGrupo(p.tipo)!=='a') return cardPedidoCR(p); const ed=p.podeDecidir, v=k=>esc(pedVal(p,k));
  const cf=conflitosPed(p);
  const c=p.contacto;
  return `<div class="card pedcard"><h3>${pedNum(p)} · ${esc(PED_TIPO[p.tipo]||p.tipo)} · ${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''} ${p.fora&&FORA_T(p.tipo)?`<span class="badge" style="background:#fee2e2;color:#991b1b">fora de prazo${p.prazo?' (prazo '+esc(p.prazo)+', entregue '+esc(String(p.at).slice(11,16))+')':''}</span>`:''}${idvTxt(p)}</h3>
   <p class="note">${p.por?`<b>${esc(p.de.name)}</b>`:`${esc(p.de.sail)} ${esc(p.de.name)} (${esc(p.de.club)})`}${p.contra.length?' × '+p.contra.map(x=>esc(x.sail)+(x.club?' ('+esc(x.club)+')':'')).join(', '):''}${p.contraCom?' × <b>'+esc(PED_DEST[p.contraCom]||p.contraCom)+'</b>':''} · entregue ${esc(fmtDia(p.at))} ${esc(String(p.at).slice(11,16))} · <b>${esc(PED_EST[p.estado]||p.estado)}</b>${p.aud?.hora||p.aud?.apos?' · audiência '+audTxt(p.aud):''}</p>
   <details><summary>Pedido</summary><p style="white-space:pre-wrap">${esc(p.desc)}</p>
    <p class="note">Quando: ${esc(p.quando||'—')} · Onde: ${esc(p.onde||'—')} · Regras: ${esc(p.regras||'—')} · Aviso: ${esc(p.avisou||'—')} · Testemunhas: ${esc(p.testemunhas||'—')}</p>
    ${c?`<p class="note">Responsável: ${esc(c.resp)} · ${esc(c.tel||'')} ${esc(c.email||'')} · Atleta: ${esc(c.nome)}</p>`:''}${anexosHtml(p)}</details>
   ${!ed&&p.dec&&decEst(p.estado)&&(p.dec.curta||p.dec.texto)?`<details><summary>Decisão</summary><p><b>${esc(p.dec.curta)}</b> ${esc(p.dec.velas||'')} ${esc(p.dec.regatas||'')}</p>${decTxtHtml(p.dec)}</details>`:''}
   ${pedCruz(p)}
   ${cf.length?`<div class="msg warn">Conflito de interesse declarado: ${cf.map(esc).join('; ')}</div>`:''}
   ${p.dec&&(p.dec.curta||p.dec.texto)&&(ed||decEst(p.estado))&&!(JURI.painel||{})[p.id]?`<div class="row" style="margin:6px 0"><button class="sm ghost" data-act="pedpdf" data-id="${p.id}">PDF da decisão</button></div>`:''}
   ${ed?pqAcoes(p):''}${btnApagar(p)}</div>`; }
/* ---------- Ações rápidas nos pedidos à Comissão de Protestos: marcar audiência e decidir ---------- */
const PQ_RES={pen:'Penalizar barco(s)',imp:'Improcedente',repc:'Reparação concedida',repr:'Reparação recusada',adv:'Advertência',inv:'Inválido',outra:'Outra'};
const PQ_LINHAS=m=>m==='pen'||m==='repc'||m==='outra';
const PQ_SALA='Sala de protestos';
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
/* Dias de regata a partir do texto das datas da etapa («30 e 31 jan», «31 out e 1 nov») */
function diasEtapa(st){ const txt=String(st.dates||'').toLowerCase().replace(/20\d\d/g,' '), y0=stageYear(st), L=[]; let pend=[];
  let ate=false; const iso=(y,m,d)=>y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  (txt.match(/\d{1,2}|[a-zç]+/g)||[]).forEach(t=>{ if(/^\d/.test(t)){ pend.push([+t,ate]); ate=false; return; } if(t==='a'||t==='até'||t==='ate'){ ate=true; return; }
    if(t.length<3) return; const m=MESES.indexOf(t.slice(0,3)); if(m<0) return;
    const y=yearIn(st.dates)||y0;
    pend.forEach(([d,aq])=>{ const f=iso(y,m,d); if(aq&&L.length){ const x=new Date(L[L.length-1]+'T12:00:00Z'); for(let n=0;n<30;n++){ x.setUTCDate(x.getUTCDate()+1); const v=x.toISOString().slice(0,10); if(v>=f) break; L.push(v); } } L.push(f); }); pend=[]; });
  return L; }
/* Predefinição: hoje; se a etapa ainda não começou, o 1.º dia de regatas */
function pqDiaDef(st){ const h=hojeISO(), D=diasEtapa(st); return D.length&&h<D[0]?D[0]:h; }
function pqHoras(dia){ const hm=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  if(dia!==hojeISO()) return ['09:00','09:30','10:00'];
  const d=new Date(), m=Math.min(Math.ceil((d.getHours()*60+d.getMinutes()+30)/15)*15,22*60+45); return [hm(m),hm(m+30),hm(m+60)]; }
const pqDiaTxt=d=>d===hojeISO()?'hoje':fmtDia(d);
/* Na Comissão de Protestos pode penalizar-se barcos de qualquer classe em prova na etapa; por predefinição a de quem protesta */
const nomeCls=c=>(cls(c)||{}).name||c;
const clsEtapa=p=>{ const tem=new Set([p.cls,...S.races.filter(r=>r.stage===p.stage).map(r=>r.cls)]); return [...new Set([...S.classes.map(c=>c.id).filter(c=>tem.has(c)),p.cls])]; };
/* Classe de uma linha: a escolhida; numa linha já gravada, a da regata (o servidor não guarda a classe) */
const aplCls=(p,x)=>x.cls||(S.races.find(r=>r.id===x.race)||{}).cls||[...familia(p.cls),...clsEtapa(p)].find(c=>(S.entries[c]||[]).some(e=>e.id===x.e))||p.cls;
const aplEnt=(p,x)=>(S.entries[aplCls(p,x)]||[]).find(e=>e.id===x.e);
/* Barcos das partes (protestados primeiro): na frota de quem protesta; se não estiver lá, nas outras classes em prova */
function pqBarcos(p){ const fam=familia(p.cls), outras=clsEtapa(p).filter(c=>!fam.includes(c));
  const acha=(v,papel)=>{ const em=C=>C.flatMap(c=>(S.entries[c]||[]).filter(e=>pedVela(e.sail)===pedVela(v)).slice(0,1).map(e=>({e,c,papel})));
    const f=em(fam).slice(0,1); if(f.length) return f; const o=em(outras); return o.map(x=>Object.assign(x,{duvida:o.length>1})); };
  const exato=x=>{ const e=x.cls&&(S.entries[x.cls]||[]).find(e=>pedVela(e.sail)===pedVela(x.sail)); return e?[{e,c:x.cls,papel:'protestado'}]:null; };
  const L=(p.contra||[]).flatMap(x=>exato(x)||acha(x.sail,'protestado'));
  if(p.de&&p.de.sail) L.push(...acha(p.de.sail,'quem pede'));
  return L.filter((x,i)=>L.findIndex(y=>y.c===x.c&&y.e.id===x.e.id)===i); }
function pqRegata(p,c){ const n=+(String(p.race||'').match(/\d+/)||[])[0]; if(!n) return '';
  const r=S.races.find(x=>x.stage===p.stage&&x.cls===(c||p.cls)&&+x.n===n); return r?r.id:''; }
const pqNovaLinha=(p,b,code)=>({cls:b.c,race:pqRegata(p,b.c),e:b.e.id,code});
function pqModo(p){ const m=(JURI.modo||{})[p.id]; if(m!==undefined) return m;
  const c=pedVal(p,'dec.curta'); if(!c) return p.estado==='invalido'?'inv':'';
  if(c==='Outra') return aplLista(p).some(x=>['DSQ','DNE','SCP','ZFP','DGM'].includes(x.code))?'pen':'outra';
  if(['DSQ','DNE','Penalização em pontos'].includes(c)) return 'pen';
  return Object.keys(PQ_RES).find(k=>PQ_RES[k]===c)||'outra'; }
/* Resumo público calculado a partir das linhas (várias penalizações diferentes → «Outra», com o código de cada vela) */
function pqResumo(p,modo,L){ const F=L.filter(x=>aplEnt(p,x)), fam=familia(p.cls);
  const vela=x=>{ const c=aplCls(p,x); return aplEnt(p,x).sail+(fam.includes(c)?'':' ('+nomeCls(c)+')'); };
  const cod=x=>x.code==='SCP'?'SCP '+(x.pct||20)+'%':x.code==='RDG'&&x.pts?'RDG '+x.pts:x.code;
  const codes=[...new Set(F.map(x=>x.code))];
  let curta=PQ_RES[modo]||'';
  if(modo==='pen') curta=codes.length===1&&(codes[0]==='DSQ'||codes[0]==='DNE')?codes[0]:codes.length&&codes.every(c=>c==='SCP'||c==='ZFP')?'Penalização em pontos':'Outra';
  const por=new Map(); F.forEach(x=>{ const v=vela(x), a=por.get(v)||[]; if(x.code&&!a.includes(cod(x))) a.push(cod(x)); por.set(v,a); });
  let velas=[...por].map(([v,a])=>v+(a.length?' '+a.join('/'):'')).join(', '); if(velas.length>80) velas=[...por.keys()].join(', ').slice(0,80);
  const regatas=[...new Set(F.map(x=>{ const r=S.races.find(k=>k.id===x.race); return r?'R'+r.n:''; }).filter(Boolean))].sort((a,b)=>a.slice(1)-b.slice(1)).join(', ').slice(0,60);
  return {curta,velas,regatas}; }
/* Valor automático só substitui o campo se o júri não o tiver escrito à mão */
function pqAuto(p){ const modo=pqModo(p), L=PQ_LINHAS(modo)?aplLista(p):[], novo=pqResumo(p,modo,L), ant=pqResumo(p,modo,(p.dec&&p.dec.aplicar)||[]), ed=JURI.edit[p.id]||{};
  const escolhe=k=>{ const chave='dec.'+k, v=pedVal(p,chave); return chave in ed||(v&&v!==(p.dec||{})[k])||(v&&v!==ant[k])?v:novo[k]; };
  return {curta:novo.curta,velas:escolhe('velas'),regatas:escolhe('regatas')}; }
/* Comissão de Protestos: os nomeados para a etapa; sem nomeados, os da última decisão */
function pqJuriDef(p){ const N=pqNomeados(p); if(N.length) return N.map(x=>x.nome).join(', '); const L=JURI.full.pedidos.filter(x=>x.stage===p.stage&&x.id!==p.id&&x.dec&&x.dec.juri); return L.length?L[L.length-1].dec.juri:CAP.me||''; }
const pqChip=(on,act,id,v,txt)=>`<button class="tab" style="min-height:40px;padding:6px 14px" data-act="${act}" data-id="${id}" data-v="${esc(v)}" aria-pressed="${!!on}">${esc(txt)}</button>`;
const pqMsg=id=>{ const m=(JURI.pmsg||{})[id]; return m?`<div class="msg ${m[0]}" role="status">${esc(m[1])}</div>`:''; };
const pqLinha=(t,h)=>`<div style="margin:8px 0"><div class="note" style="margin:0 0 4px">${t}</div><div class="row">${h}</div></div>`;
/* Protestos da etapa a que este pode seguir-se; por predefinição o número anterior */
const pqRefs=p=>JURI.full.pedidos.filter(x=>x.id!==p.id&&x.stage===p.stage&&pedGrupo(x.tipo)==='a'&&!['retirado','invalido'].includes(x.estado)).sort((a,b)=>a.n-b.n);
const pqRefDef=p=>{ const R=pqRefs(p), antes=R.filter(x=>x.n<p.n); return String((antes[antes.length-1]||R[0]||{}).n||''); };
/* Se já houver uma audiência anterior marcada nesse dia, propõe «a seguir»; senão, hora fixa */
const pqModoHora=(p,dia)=>{ const n=pqRefDef(p); return pqRefs(p).some(x=>String(x.n)===n&&x.n<p.n&&x.estado==='agendado'&&x.aud&&x.aud.dia===dia)?'apos':'hora'; };
function pqPainelAud(p){ const a=(JURI.aud||{})[p.id], st=juriStage(p.stage), dias=[...new Set([hojeISO(),...diasEtapa(st)])].filter(d=>d>=hojeISO()).sort().slice(0,4);
  const outro=a.outroDia||!dias.includes(a.dia), outraSala=a.local!==PQ_SALA||a.outraSala, velas=x=>[x.de&&x.de.sail,...(x.contra||[]).map(c=>c.sail)].filter(Boolean).map(pedVela);
  const refs=pqRefs(p), apos=a.modo==='apos'&&refs.length;
  const choques=apos?[]:JURI.full.pedidos.filter(x=>x.id!==p.id&&x.stage===p.stage&&x.estado==='agendado'&&x.aud&&x.aud.dia===a.dia&&x.aud.hora===a.hora).map(x=>`Já há outra audiência marcada para essa hora (pedido n.º ${x.n}${velas(x).some(v=>velas(p).includes(v))?', com um dos mesmos barcos':''}).`);
  return `<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:6px"><h3 style="margin:6px 0">Marcar audiência</h3>
   ${pqLinha('Dia',dias.map(d=>pqChip(!outro&&a.dia===d,'pqdia',p.id,d,d===hojeISO()?'Hoje, '+fmtDia(d):fmtDia(d))).join('')+pqChip(outro,'pqdia',p.id,'','Outro')+(outro?`<input type="date" data-pq="dia" data-id="${p.id}" value="${esc(a.dia)}" aria-label="Outro dia">`:''))}
   ${refs.length?pqLinha('Quando',pqChip(!apos,'pqmodo',p.id,'hora','Hora fixa')+pqChip(apos,'pqmodo',p.id,'apos','A seguir ao protesto n.º…')+(apos?`<select data-pq="apos" data-id="${p.id}" aria-label="Número do protesto">${refs.map(x=>`<option value="${x.n}" ${String(x.n)===a.apos?'selected':''}>n.º ${x.n}${x.aud&&(x.aud.hora||x.aud.apos)?' ('+esc(audH(x.aud))+')':' (por marcar)'}</option>`).join('')}</select>`:'')):''}
   ${apos?'':pqLinha('Hora',pqHoras(a.dia).map(h=>pqChip(a.hora===h,'pqhora',p.id,h,h)).join('')+`<input type="time" data-pq="hora" data-id="${p.id}" value="${esc(a.hora)}" aria-label="Outra hora">`)}
   ${pqLinha('Local',pqChip(!outraSala,'pqsala',p.id,PQ_SALA,PQ_SALA)+pqChip(outraSala,'pqsala',p.id,'','Outro')+(outraSala?`<input data-pq="local" data-id="${p.id}" value="${esc(a.local)}" maxlength="80" placeholder="Local" aria-label="Outro local">`:''))}
   ${choques.map(c=>`<div class="msg warn">⚠ ${esc(c)}</div>`).join('')}
   <div class="row" style="margin-top:10px"><button class="pri" data-act="pqmarcar" data-id="${p.id}">Marcar para ${esc(pqDiaTxt(a.dia))}${apos?', a seguir ao protesto n.º '+esc(a.apos):a.hora?' às '+esc(a.hora):''}</button><button class="ghost" data-act="pqfechar" data-id="${p.id}">Cancelar</button></div>${pqMsg(p.id)}</div>`; }
/* ---------- Campos da decisão (modelo «Decisão do Caso») ---------- */
const pqTem=(p,k)=>k in (JURI.edit[p.id]||{})||!!(JURI.use[p.id]&&k in ((JURI.rasc?.['ped:'+p.id]||{}).dados||{}));
/* Pormenores: por predefinição o texto do pedido; a Comissão pode corrigi-lo sem alterar o pedido */
const pqPorm=p=>pqTem(p,'dec.pormenores')?pedVal(p,'dec.pormenores'):p.dec&&(p.dec.modelo||p.dec.pormenores)?p.dec.pormenores||'':p.desc||'';
const pqPub=p=>pqTem(p,'pub')?pedVal(p,'pub'):decEst(p.estado)&&p.dec&&(p.dec.modelo||p.dec.texto||p.dec.factos)?(p.pub==='completa'?'completa':'resumo'):'completa';
/* Comissão de Protestos nomeada para a etapa (presidente primeiro) */
const pqNomeados=p=>((JURI.full&&JURI.full.cp)||{})[p.stage]||[];
const pqJuriLista=t=>String(t||'').split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
function pqJuriTxt(p){ return pqTem(p,'dec.juri')?pedVal(p,'dec.juri'):(p.dec&&p.dec.juri)||pqJuriDef(p); }
function pqAssina(p){ if(pqTem(p,'dec.assina')) return pedVal(p,'dec.assina'); if(p.dec&&(p.dec.modelo||p.dec.assina)) return p.dec.assina||''; const n=pqNomeados(p).find(x=>x.cargo==='PCP'); return n?n.nome:''; }
const pqJL=p=>{ JURI.jl=JURI.jl||{}; return JURI.jl[p.id]=JURI.jl[p.id]||pqJuriLista(pqJuriTxt(p)); };
const pqJuriPoe=id=>{ (JURI.edit[id]=JURI.edit[id]||{})['dec.juri']=JURI.jl[id].map(x=>x.replace(/[,;\n]+/g,' ').trim()).filter(Boolean).join(', '); rascAgendar(id); };
document.addEventListener('input', ev=>{ const t=ev.target; if(!t.dataset||!t.dataset.pqj) return; const L=(JURI.jl||{})[t.dataset.pqj]; if(!L) return; L[+t.dataset.i]=t.value; pqJuriPoe(t.dataset.pqj); });
function pqJuriHtml(p){ const L=pqJL(p), N=pqNomeados(p).filter(n=>!L.some(x=>decNorm(x)===decNorm(n.nome)));
  return `<div class="fld"><span>Composição da Comissão de Protestos</span><p class="note" style="margin:0 0 6px">${pqNomeados(p).length?'Vem com os nomeados para esta etapa.':'Não há nomeados para esta etapa: escreva os nomes.'} Pode alterar, tirar e acrescentar membros só para este caso.</p>
   ${L.map((x,i)=>`<div class="row" style="margin:4px 0"><input data-pqj="${p.id}" data-i="${i}" value="${esc(x)}" maxlength="80" placeholder="Nome" aria-label="Membro ${i+1}" style="flex:1 1 200px"><button class="sm ghost" data-act="pqjdel" data-id="${p.id}" data-v="${i}" aria-label="Tirar o membro ${i+1}">Tirar</button></div>`).join('')}
   <div class="row" style="margin:6px 0"><button class="sm" data-act="pqjadd" data-id="${p.id}" data-v="">+ Acrescentar membro</button>${N.map(n=>`<button class="sm ghost" data-act="pqjadd" data-id="${p.id}" data-v="${esc(n.nome)}">+ ${esc(n.nome)}</button>`).join('')}</div></div>`; }
/* Nada de nomes nem idades de quem está em prova: procura nomes de inscritos, contactos e idades no texto antes de publicar */
const decNorm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function pqNomes(p,textos){ const orig=textos.join('\n'), t=' '+decNorm(orig)+' ', achou=new Set(), liga=/^(de|da|do|das|dos|e)$/;
  const tk=n=>decNorm(n).split(' ').filter(x=>x.length>1&&!liga.test(x)), sem=' '+tk(orig).join(' ')+' ';
  const partes=n=>String(n||'').split(/\s*[\/&+]\s*|\s+e\s+(?=[A-ZÀ-Ý]\S+\s+[A-ZÀ-Ý])/).filter(Boolean);
  const nomes=[]; clsEtapa(p).forEach(c=>(S.entries[c]||[]).forEach(e=>[p.cls==='cru-orc'?'':e.name,e.crew,e.skipper].forEach(n=>{ if(typeof n==='string') nomes.push(...partes(n)); })));
  nomes.forEach(n=>{ const k=tk(n); if(k.length<2) return; const pares=[k[0]+' '+k[k.length-1],...k.slice(1).map((x,i)=>k[i]+' '+x)]; if(pares.some(x=>sem.includes(' '+x+' '))) achou.add(n.trim()); });
  const c=p.contacto||{}, velas=[p.de&&p.de.sail,...(p.contra||[]).map(x=>x.sail)].filter(Boolean).map(pedVela), meus=[p.cls==='cru-orc'?'':p.de&&p.de.name,c.nome,c.resp];
  clsEtapa(p).forEach(k=>(S.entries[k]||[]).forEach(e=>{ if(velas.includes(pedVela(e.sail))) meus.push(k==='cru-orc'?e.skipper:e.name); }));
  /* das partes basta o primeiro ou o último nome, escrito com maiúscula */
  const mai=new Set((orig.match(/[A-ZÀ-Ý][\wÀ-ÿ]+/g)||[]).map(decNorm)), comum=/^(vela|vento|norte|sul|este|oeste|costa|praia|rio|mar|barco|regata|comissao|protestos)$/;
  if(!p.por) meus.forEach(n=>{ const k=tk(n); [k[0],k[k.length-1]].forEach(x=>{ if(x&&x.length>2&&!comum.test(x)&&mai.has(x)) achou.add(String(n).trim()); }); });
  if(/\b\d{1,2}\s+anos\b/i.test(orig)) achou.add('uma idade («… anos»)'); if(/\S@\S+\.\S/.test(orig)) achou.add('um e-mail'); if(/(^|\D)9\d{2}\s?\d{3}\s?\d{3}(\D|$)/.test(orig)) achou.add('um telemóvel');
  return [...achou].slice(0,6); }
/* Frase da decisão a partir do resultado escolhido, para quando a Comissão não escreve outra */
function pqFrase(p,modo){ const f={imp:p.tipo==='protesto'?'Protesto improcedente.':'Pedido improcedente.',repr:'Reparação recusada.',adv:'Advertência.',inv:p.tipo==='protesto'?'O protesto é inválido.':'O pedido é inválido.'}[modo]; if(f) return f;
  const C={DSQ:'é desclassificada (DSQ)',DNE:'é desclassificada, sem poder descartar o resultado (DNE)',DGM:'é desclassificada por má conduta (DGM)',ZFP:'recebe uma penalização de 20% (ZFP)'};
  return !PQ_LINHAS(modo)?'':aplLista(p).map(x=>{ const e=aplEnt(p,x), r=S.races.find(k=>k.id===x.race); if(!e||!r||!x.code) return '';
    const t=x.code==='SCP'?`recebe uma penalização de ${x.pct||20}% (SCP)`:x.code==='RDG'?`recebe reparação${x.pts?' de '+String(x.pts).replace('.',',')+' pontos':''} (RDG)`:x.code==='RDGa'?'recebe reparação com a média das outras regatas (RDGa)':x.code==='RDGb'?'recebe reparação com a média das regatas anteriores (RDGb)':C[x.code]||x.code;
    return `A vela ${e.sail}${familia(p.cls).includes(aplCls(p,x))?'':' ('+nomeCls(aplCls(p,x))+')'} ${t} na regata ${r.n}.`; }).filter(Boolean).join('\n'); }
function pqPainelDec(p){ const modo=pqModo(p), L=aplLista(p), a=modo?pqAuto(p):null, prot=p.tipo==='protesto';
  const area=(k,lab,val,rows,ph)=>`<label class="fld"><span>${lab}</span><textarea data-ped="${p.id}" data-f="${k}" rows="${rows||3}" maxlength="4000" placeholder="${esc(ph||'')}">${esc(val===undefined?pedVal(p,k):val)}</textarea></label>`;
  const fld=(k,lab,val,max,x)=>`<label class="fld"><span>${lab}</span><input data-ped="${p.id}" data-f="${k}" value="${esc(val)}" maxlength="${max}" ${x||''}></label>`;
  const usados=new Set(L.map(x=>aplCls(p,x)+'|'+x.e)), atalhos=pqBarcos(p).filter(b=>!usados.has(b.c+'|'+b.e.id)), pub=pqPub(p);
  return `<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:6px"><h3 style="margin:6px 0">Decisão do caso n.º ${p.n}</h3>
   <div class="msg warn" style="margin:6px 0">Não escreva nomes nem idades de quem está em prova. Identifique cada um pelo número de vela e pela função, por exemplo «o timoneiro da vela 1111».</div>
   <p class="note">Escreva um ponto por linha: o PDF numera-os sozinho.</p>
   ${area('dec.pormenores',(prot?'Pormenores do protesto':'Pormenores do pedido')+' (vem do pedido; pode corrigir)',pqPorm(p),4)}
   ${area('dec.processuais','Questões processuais',undefined,4,'Representantes e observadores\nObjeções aos membros da Comissão\nValidade\nTestemunhas e outras provas')}
   ${area('dec.factos','Factos apurados',undefined,5)}${area('dec.conclusoes',modo==='inv'?'Conclusão (motivo de ser inválido) *':'Conclusão')}${fld('dec.regras','Regra(s) aplicável(eis)',pedVal(p,'dec.regras'),300,'placeholder="ex.: RRV 10, 14"')}
   <div class="fld"><span>Resultado</span></div><div class="row" role="group" aria-label="Decisão" style="margin:0 0 8px">${Object.entries(PQ_RES).map(([k,t])=>pqChip(modo===k,'pqres',p.id,k,t)).join('')}</div>
   ${PQ_LINHAS(modo)?aplEditor(p,modo,atalhos):''}
   ${area('dec.texto','Decisão',undefined,2,modo?pqFrase(p,modo):'')}${modo&&!String(pedVal(p,'dec.texto')).trim()&&pqFrase(p,modo)?'<p class="note" style="margin:0 0 6px">Se deixar em branco, fica a frase sugerida.</p>':''}
   ${pqJuriHtml(p)}
   <div class="grid2">${fld('dec.assina','Quem assina (nome)',pqAssina(p),80)}${fld('dec.cargo','Cargo de quem assina',pqTem(p,'dec.cargo')?pedVal(p,'dec.cargo'):(p.dec&&p.dec.cargo)||DEC_CARGO,80,'list="pqcargos"')}</div><datalist id="pqcargos"><option value="${DEC_CARGO}"><option value="Membro da Comissão de Protestos"><option value="Presidente do painel"></datalist>
   ${modo?`${a?`<p class="note">No quadro público: <b>${esc(a.curta)}</b>${modo!=='inv'&&a.velas?' · '+esc(a.velas):''}${modo!=='inv'&&a.regatas?' · '+esc(a.regatas):''}</p>`:''}
   <details data-pqmais="${p.id}" ${(JURI.mais||{})[p.id]?'open':''}><summary>Mais campos (velas, regatas, publicação)</summary><div class="grid2">
   ${fld('dec.velas','Velas afetadas (pública)',a?a.velas:pedVal(p,'dec.velas'),80)}${fld('dec.regatas','Regatas afetadas (pública)',a?a.regatas:pedVal(p,'dec.regatas'),60)}
   <label class="fld"><span>Publicar no quadro</span><select data-ped="${p.id}" data-f="pub"><option value="completa" ${pub==='completa'?'selected':''}>Decisão completa e PDF</option><option value="resumo" ${pub!=='completa'?'selected':''}>Só o resumo (sem PDF público)</option></select></label></div></details>`
   :'<p class="note">Escolha um resultado antes de publicar.</p>'}
   <div class="row" style="margin-top:10px"><button class="pri" data-act="pqpublicar" data-id="${p.id}">${decEst(p.estado)?'Gravar correção':'Publicar decisão'}</button><button data-act="pedpdf" data-id="${p.id}">PDF da decisão</button><button class="ghost" data-act="pqfechar" data-id="${p.id}">Guardar rascunho e fechar</button></div>${pqMsg(p.id)}</div>`; }
function pqAcoes(p){ const aberto=(JURI.painel||{})[p.id], bq=p.bloq&&p.bloq.user!==CAP.user?p.bloq:null, b=(act,t,cl='')=>`<button class="${cl}" data-act="${act}" data-id="${p.id}">${t}</button>`;
  const r=JURI.rasc?.['ped:'+p.id];
  if(bq) return `<div class="msg warn">Em edição por <b>${esc(bq.nome)}</b> desde ${esc(bq.desde||'')}. <button class="sm" data-act="pedforcar" data-id="${p.id}">Assumir a edição</button></div>`;
  if(aberto) return aberto==='aud'?pqPainelAud(p):pqPainelDec(p);
  const e=p.estado, bts=e==='recebido'?b('pqaud','Marcar audiência','pri')+b('pqdec','Decidir já')+b('pqret','Retirado','ghost sm')+b('pqinv','Inválido','ghost sm')
    :e==='agendado'?b('pqdec','Abrir decisão','pri')+b('pqaud','Remarcar audiência')+b('pqret','Retirado','ghost sm')+b('pqinv','Inválido','ghost sm')
    :e==='decidido'?b('pqdec','Corrigir decisão','sm'):(e==='invalido'?b('pqdec','Corrigir decisão','sm'):'')+b('pqreab','Voltar a «Recebido»','sm');
  return `${r&&!JURI.use[p.id]&&!JURI.edit[p.id]?`<div class="msg warn">Tem um rascunho de ${esc(r.at)}. <button class="sm" data-act="rascusar" data-id="${p.id}">Recuperar</button> <button class="sm ghost" data-act="rascdel" data-id="${p.id}">Descartar</button></div>`:''}<div class="row" style="margin:10px 0 0">${bts}</div>${pqMsg(p.id)}`; }
async function pqAbrir(id,qual){ JURI.painel=JURI.painel||{}; JURI.pmsg=JURI.pmsg||{}; delete JURI.pmsg[id];
  await pedBloq(id,'pegar'); if(!JURI.mine[id]) return; const p=JURI.full.pedidos.find(x=>x.id===id);
  if(qual==='aud'){ JURI.aud=JURI.aud||{}; const dia=p.aud?.dia||pqDiaDef(juriStage(p.stage)); JURI.aud[id]={dia,hora:p.aud?.hora||pqHoras(dia)[0],local:p.aud?.local||PQ_SALA,apos:p.aud?.apos||pqRefDef(p),modo:p.aud?.apos?'apos':p.aud?.hora?'hora':pqModoHora(p,dia),fixo:!!(p.aud?.apos||p.aud?.hora)}; }
  if(JURI.jl) delete JURI.jl[id]; JURI.painel[id]=qual; render(); }
async function pqFechar(id){ delete JURI.painel[id]; await rascFlushAll(); await pedBloq(id,'largar'); }
/* Grava e mostra o resultado junto do pedido; só fecha o painel se correu bem */
async function pqGravar(id){ JURI.pmsg=JURI.pmsg||{}; JURI.pmsg[id]=['warn','A gravar…']; render();
  const antes=JURI.full.pedidos.find(x=>x.id===id); await pedGravar(id);
  const ok=V.msg&&V.msg[0]==='ok'; JURI.pmsg[id]=V.msg; V.msg=null;
  if(ok){ delete (JURI.painel||{})[id]; delete (JURI.modo||{})[id]; const p=JURI.full.pedidos.find(x=>x.id===id); if(p&&PED_TRATADO.includes(p.estado)) V.verTrat=true; }   // o cartão fica à vista, com a confirmação
  else if(antes) JURI.mine[id]=true;
  render(); }
async function pqAcao(a,t){ const id=t.dataset.id, v=t.dataset.v, p=JURI.full&&JURI.full.pedidos.find(x=>x.id===id); if(!p) return;
  const ed=()=>JURI.edit[id]=JURI.edit[id]||{}, au=(JURI.aud||{})[id];
  if(a==='pqaud') return pqAbrir(id,'aud'); if(a==='pqdec') return pqAbrir(id,'dec'); if(a==='pqfechar') return pqFechar(id);
  if(a==='pqinv'){ await pqAbrir(id,'dec'); if((JURI.painel||{})[id]==='dec'){ (JURI.modo=JURI.modo||{})[id]='inv'; render(); } return; }
  if(a==='pqjadd'||a==='pqjdel'){ const L=pqJL(p); if(a==='pqjdel') L.splice(+v,1); else L.push(v||''); pqJuriPoe(id); render(); if(a==='pqjadd'&&!v){ const q=document.querySelectorAll(`[data-pqj="${id}"]`); if(q.length) q[q.length-1].focus(); } return; }
  if(a==='pqdia'){ au.outroDia=!v; if(v){ au.dia=v; au.hora=pqHoras(v)[0]; if(!au.fixo) au.modo=pqModoHora(p,v); } return render(); }
  if(a==='pqmodo'){ au.modo=v; au.fixo=true; return render(); }
  if(a==='pqhora'){ au.hora=v; return render(); }
  if(a==='pqsala'){ au.outraSala=!v; au.local=v; return render(); }
  if(a==='pqmarcar'){ const apos=au.modo==='apos'&&pqRefs(p).length?String(au.apos):'';
    if(!au.dia||!(apos||au.hora)){ (JURI.pmsg=JURI.pmsg||{})[id]=['err','Indique o dia e a hora.']; return render(); }
    Object.assign(ed(),{'aud.dia':au.dia,'aud.hora':apos?'':au.hora,'aud.apos':apos,'aud.local':au.local||PQ_SALA,estado:'agendado'}); await pqGravar(id);
    const g=JURI.full.pedidos.find(x=>x.id===id); if(apos&&!(JURI.painel||{})[id]&&g&&!(g.aud||{}).apos){ JURI.pmsg[id]=['err','O servidor ainda não guarda «a seguir ao protesto»: falta implementar a versão nova no Apps Script.']; render(); } return; }
  if(a==='pqres'){ (JURI.modo=JURI.modo||{})[id]=v;
    if(PQ_LINHAS(v)){ let L=aplLista(p).map(x=>Object.assign({},x));
      if(v==='repc') L=L.map(x=>Object.assign(x,{code:x.code&&x.code.startsWith('RDG')?x.code:'RDG'}));
      else if(v==='pen') L=L.map(x=>Object.assign(x,{code:x.code&&x.code.startsWith('RDG')?'DSQ':x.code}));
      if(!L.length){ const b=pqBarcos(p), alvo=v==='repc'?b.find(x=>x.papel==='quem pede'):v==='pen'&&p.tipo==='protesto'?b.find(x=>x.papel==='protestado'):null;
        if(alvo&&!alvo.duvida) L.push(pqNovaLinha(p,alvo,v==='repc'?'RDG':'DSQ')); }
      ed()['dec.aplicar']=L; }
    rascAgendar(id); return render(); }
  if(a==='pqbarco'){ aplSet(id,(L,p)=>{ const b=pqBarcos(p).find(b=>b.c+'|'+b.e.id===v); if(b) L.push(pqNovaLinha(p,b,pqModo(p)==='repc'?'RDG':'DSQ')); }); return render(); }
  if(a==='pqpublicar'){ const modo=pqModo(p), falha=m=>{ (JURI.pmsg=JURI.pmsg||{})[id]=['err',m]; render(); };
    if(!modo) return falha('Escolha uma das opções da decisão (penalizar, improcedente, etc.).');
    const L=PQ_LINHAS(modo)?aplLista(p).filter(x=>x.e||x.race):[];
    if(L.some(x=>!x.e||!x.race)) return falha('Há uma linha sem barco ou sem regata: complete-a ou carregue em «Tirar».');
    if(new Set(L.map(x=>x.e+'|'+x.race)).size<L.length) return falha('O mesmo barco aparece duas vezes na mesma regata.');
    if((modo==='pen'||modo==='repc')&&!L.length) return falha('Acrescente pelo menos um barco.');
    if(L.some(x=>x.code==='RDG'&&!String(x.pts||'').trim())) return falha('Indique os pontos da reparação (RDG).');
    const res=pqAuto(p), inv=modo==='inv', g=k=>pedVal(p,k), corr=decEst(p.estado); if(inv) res.velas=res.regatas='';
    if(!JURI.full.decModelo) return falha('O servidor ainda não guarda os campos novos da decisão: falta implementar a versão nova no Apps Script. O texto fica no rascunho.');
    if(inv&&!String(g('dec.conclusoes')).trim()) return falha('Escreva na conclusão o motivo de o pedido ser inválido.');
    const cg=(pqTem(p,'dec.cargo')?g('dec.cargo'):(p.dec&&p.dec.cargo)||DEC_CARGO).trim()||DEC_CARGO, porm=pqPorm(p), pub=pqPub(p);
    const nm=pqNomes(p,[porm,...['dec.processuais','dec.factos','dec.conclusoes','dec.regras','dec.texto'].map(g),res.velas]);
    const txt=`${nm.length?'ATENÇÃO: o texto parece ter dados pessoais: '+nm.join('; ')+'. Deve cancelar e trocar pelo número de vela. Se não for o caso, pode continuar. ':''}${corr?'Gravar a correção':'Publicar a decisão'} do pedido n.º ${p.n}? ${res.curta}${res.velas?' · '+res.velas:''}${res.regatas?' · '+res.regatas:''}. ${L.length?'As classificações são alteradas.':'Sem alteração nas classificações.'} ${pub==='completa'?'A decisão completa e o PDF ficam públicos no quadro de avisos.':'Só o resumo fica público, sem PDF.'}`;
    askConfirm(txt,()=>{ Object.assign(ed(),{'dec.aplicar':L,'dec.curta':res.curta,'dec.velas':res.velas,'dec.regatas':res.regatas,'dec.juri':pqJuriTxt(p),'dec.pormenores':porm,'dec.assina':String(pqAssina(p)).trim(),'dec.cargo':cg,'dec.texto':String(g('dec.texto')).trim()||pqFrase(p,modo),'dec.modelo':1,pub,estado:inv?'invalido':'decidido'}); return pqGravar(id); }); return; }
  const est={pqret:'retirado',pqreab:'recebido'}[a];
  if(est){ askConfirm(`Passar o pedido n.º ${p.n} a «${PED_EST[est]}»?`,async()=>{ await pedBloq(id,'pegar'); if(!JURI.mine[id]) return; ed().estado=est; return pqGravar(id); }); } }
document.addEventListener('change', ev=>{ const t=ev.target; if(!t.dataset||!t.dataset.pq) return; const a=(JURI.aud||{})[t.dataset.id]; if(!a) return; a[t.dataset.pq]=t.value; render(); });
document.addEventListener('toggle', ev=>{ const t=ev.target; if(t.dataset&&t.dataset.pqmais) (JURI.mais=JURI.mais||{})[t.dataset.pqmais]=t.open; }, true);
const APL_COD={DSQ:'DSQ · desclassificado',DNE:'DNE · desclassificado (não descartável)',DGM:'DGM · desclassificado por má conduta',SCP:'SCP · penalização em % (por defeito 20%)',ZFP:'ZFP · penalização 20%',RDG:'RDG · reparação (pontos fixos)',RDGa:'RDGa · reparação (média de todas as regatas)',RDGb:'RDGb · reparação (média das regatas anteriores)','':'Repor (tirar código)'};
const APL_COD_P={RET:'RET · retirou-se (desistência)',SCP:'SCP · penalização em % (por defeito 20%)','':'Repor (tirar código)'};
const APL_COD_R={DNF:'DNF · não terminou',DNS:'DNS · não largou',OCS:'OCS · largada antecipada',UFD:'UFD · bandeira U',BFD:'BFD · bandeira preta',RET:'RET · retirou-se',DNC:'DNC · não compareceu',SCP:'SCP · penalização em %','':'Repor (tirar código)'};
const aplCodigos=p=>({p:APL_COD_P,r:APL_COD_R}[pedGrupo(p.tipo)]||APL_COD);
const aplChave=p=>pedGrupo(p.tipo)==='a'?'dec.aplicar':'aplicar';
function aplLista(p){ const v=pedVal(p,aplChave(p)); return Array.isArray(v)?v:[]; }
/* Linha nova já preenchida a partir do pedido: regata (n.º em «R1» ou «1»), atleta que entregou e código sugerido */
function aplNova(p){ const g=pedGrupo(p.tipo); if(g==='a'){ return {cls:p.cls,race:pqRegata(p),e:'',code:(JURI.modo||{})[p.id]==='repc'?'RDG':'DSQ'}; }
  const n=+(String(p.race||'').match(/\d+/)||[])[0], fam=familia(p.cls);
  const r=n?S.races.find(x=>x.stage===p.stage&&fam.includes(x.cls)&&+x.n===n&&(S.entries[x.cls]||[]).some(e=>String(e.sail)===String(p.de&&p.de.sail))):null;
  const e=r?(S.entries[r.cls]||[]).find(x=>String(x.sail)===String(p.de.sail)):null;
  return {race:r?r.id:'',e:e?e.id:'',code:g==='p'?(p.pen==='ret'?'RET':'SCP'):g==='r'?'':'DSQ'}; }
function aplEditor(p,modo,atalhos){ const L=aplLista(p), cp=pedGrupo(p.tipo)==='a', fam=cp?clsEtapa(p):familia(p.cls), mix=!cp&&fam.length>1;
  // frotas misturadas (ex.: Formula Foil e IQFOiL): mostra as regatas e os atletas das classes da mesma frota
  const rs=S.races.filter(r=>r.stage===p.stage&&fam.includes(r.cls)).sort((a,b)=>a.n-b.n||fam.indexOf(a.cls)-fam.indexOf(b.cls));
  const rLab=r=>`R${r.n}${mix?' · '+esc(cls(r.cls)?.name||r.cls):''}`;
  const entsDe=x=>{ const rc=cp?aplCls(p,x):x.race&&(S.races.find(r=>r.id===x.race)||{}).cls; return (rc?[rc]:fam).flatMap(c=>S.entries[c]||[]).slice().sort((a,b)=>(sailNum(a.sail)-sailNum(b.sail))||String(a.sail).localeCompare(String(b.sail))); };
  const row=(x,i)=>{ const ents=entsDe(x), c=cp?aplCls(p,x):'', rsx=cp?rs.filter(r=>r.cls===c):rs; return `<div class="row" style="margin:4px 0">
    ${cp?`<select data-apl="${p.id}" data-i="${i}" data-k="cls" aria-label="Classe">${fam.map(k=>`<option value="${k}" ${k===c?'selected':''}>${esc(nomeCls(k))}</option>`).join('')}</select>`:''}
    <select data-apl="${p.id}" data-i="${i}" data-k="race" aria-label="Regata"><option value="">${rsx.length?'Regata':'Sem regatas nesta classe'}</option>${rsx.map(r=>`<option value="${r.id}" ${x.race===r.id?'selected':''}>${rLab(r)}</option>`).join('')}</select>
    <select data-apl="${p.id}" data-i="${i}" data-k="e" aria-label="Atleta"><option value="">Atleta</option>${ents.map(e=>`<option value="${e.id}" ${x.e===e.id?'selected':''}>${esc(e.sail)} ${esc(e.name)}</option>`).join('')}</select>
    <select data-apl="${p.id}" data-i="${i}" data-k="code" aria-label="Código">${Object.entries(aplCodigos(p)).map(([k,t])=>`<option value="${k}" ${(x.code??'DSQ')===k?'selected':''}>${t}</option>`).join('')}</select>
    ${x.code==='RDG'?`<input class="small" data-apl="${p.id}" data-i="${i}" data-k="pts" value="${esc(x.pts||'')}" inputmode="decimal" placeholder="pontos">`:''}
    ${x.code==='SCP'?`<input class="small" style="width:4.5em" data-apl="${p.id}" data-i="${i}" data-k="pct" value="${esc(x.pct||20)}" inputmode="decimal" aria-label="Penalização em %"> %`:''}
    <button class="sm ghost" data-act="apldel" data-id="${p.id}" data-i="${i}">Tirar</button></div>`; };
  const ap=(p.aplicado||[]).length;
  if(modo) return `<div class="card" style="margin:10px 0;background:var(--soft)"><h3 style="margin-top:0">${modo==='repc'?'Barcos com reparação':'Barcos penalizados'}</h3>
   ${rs.length?'':'<div class="msg warn">Ainda não há regatas nesta etapa: não é possível alterar classificações.</div>'}
   ${L.map((x,i)=>`<div style="border-bottom:1px solid var(--line);padding-bottom:6px;margin-bottom:6px">${row(x,i)}</div>`).join('')}
   <div class="row" style="margin-top:8px">${atalhos.map(b=>`<button class="sm" data-act="pqbarco" data-id="${p.id}" data-v="${b.c}|${b.e.id}">+ ${esc(b.e.sail)}${b.c===p.cls?'':' · '+esc(nomeCls(b.c))} (${b.papel})</button>`).join('')}<button class="sm" data-act="apladd" data-id="${p.id}">+ Outro barco</button></div>
   ${ap?`<p class="note" style="margin-top:8px">Já aplicado às classificações: ${ap} linha(s).</p>`:''}</div>`;
  return `<div class="card" style="margin:10px 0;background:var(--soft)"><h3 style="margin-top:0">Alterar as classificações</h3>
   <p class="note">Aplica-se quando o estado é «${{p:'Registada',r:'Classificação corrigida'}[pedGrupo(p.tipo)]||'Decidido'}» e carrega em «Gravar». Se mudar ${pedGrupo(p.tipo)==='a'?'a decisão':'o estado ou as linhas'}, a alteração anterior é desfeita. ${mix?'Frota misturada: pode escolher regatas e atletas de '+fam.map(c=>esc(cls(c)?.name||c)).join(' e ')+'. ':''}${rs.length?'':'Ainda não há regatas desta classe nesta etapa.'}</p>
   ${L.map(row).join('')}<button class="sm" data-act="apladd" data-id="${p.id}">+ Acrescentar linha</button>
   ${ap?`<p class="note" style="margin-top:8px">Já aplicado às classificações: ${ap} linha(s).</p>`:''}</div>`; }
function aplSet(id,fn){ const p=JURI.full.pedidos.find(x=>x.id===id); const L=aplLista(p).map(x=>Object.assign({},x)); fn(L,p); (JURI.edit[id]=JURI.edit[id]||{})[aplChave(p)]=L; rascAgendar(id); }
document.addEventListener('change', ev=>{ const t=ev.target; if(!t.dataset||!t.dataset.apl) return; aplSet(t.dataset.apl,L=>{ const x=L[+t.dataset.i]; if(!x) return; x[t.dataset.k]=t.value;
  if(t.dataset.k==='cls'){ x.race=pqRegata(JURI.full.pedidos.find(p=>p.id===t.dataset.apl),t.value); x.e=''; }
  if(t.dataset.k==='race'&&x.e){ const rc=(S.races.find(r=>r.id===x.race)||{}).cls; if(rc&&!(S.entries[rc]||[]).some(e=>e.id===x.e)) x.e=''; } }); if(['code','race','cls','e'].includes(t.dataset.k)) render(); });
function pedCampos(id){ const e=Object.assign({},(JURI.use[id]&&JURI.rasc?.['ped:'+id]?.dados)||{},JURI.edit[id]||{}), p=JURI.full.pedidos.find(x=>x.id===id), g=k=>k in e?e[k]:pedVal(p,k);
  const ap=g('dec.aplicar'); if(pedGrupo(p.tipo)!=='a'){ const o={estado:g('estado'),resposta:g('resposta'),publicar:!!g('publicar')}; if(!['q','e','d','n','s'].includes(pedGrupo(p.tipo))){ const ar=g('aplicar'); o.aplicar=Array.isArray(ar)?ar:[]; } return o; } return {aplicar:Array.isArray(ap)?ap:[],pub:g('pub')==='completa'?'completa':'resumo',aud:{dia:g('aud.dia'),hora:g('aud.hora'),local:g('aud.local'),apos:g('aud.apos')},estado:g('estado'),dec:{curta:g('dec.curta'),velas:g('dec.velas'),regatas:g('dec.regatas'),juri:g('dec.juri'),factos:g('dec.factos'),conclusoes:g('dec.conclusoes'),texto:g('dec.texto'),pormenores:g('dec.pormenores'),processuais:g('dec.processuais'),regras:g('dec.regras'),assina:g('dec.assina'),cargo:g('dec.cargo'),modelo:g('dec.modelo')?1:0}}; }
function rascAgendar(id){ clearTimeout(JURI.timers[id]); JURI.timers[id]=setTimeout(()=>rascGravar(id),4000); }
async function rascGravar(id){ clearTimeout(JURI.timers[id]); delete JURI.timers[id]; const d=Object.assign({},(JURI.use[id]&&JURI.rasc?.['ped:'+id]?.dados)||{},JURI.edit[id]||{});
  if(!CAP.code||!Object.keys(d).length) return; try{ await gasCall('rascunho',CAP.code,'ped:'+id,d); JURI.rasc=JURI.rasc||{}; JURI.rasc['ped:'+id]={at:nowTxt(),dados:d}; JURI.use[id]=true; }catch(e){} }
async function rascFlushAll(){ for(const id of Object.keys(JURI.timers)) await rascGravar(id); }
async function pedGravar(id){ V.msg=['warn','A gravar…']; render();
  try{ const r=JSON.parse(await gasCall('gravarPedido',CAP.code||'',id,pedCampos(id)));
    if(r.ok){ clearTimeout(JURI.timers[id]); delete JURI.timers[id]; delete JURI.edit[id]; delete JURI.use[id]; delete JURI.mine[id]; try{ await gasCall('rascunho',CAP.code,'ped:'+id,null); }catch(e){} if(JURI.rasc) delete JURI.rasc['ped:'+id];
      const i=JURI.full.pedidos.findIndex(x=>x.id===id); JURI.full.pedidos[i]=Object.assign(r.pedido,{podeDecidir:true}); JURI.q=null; V.msg=['ok','Pedido gravado.'+(r.aviso?' Aviso publicado no Quadro de avisos: «'+r.aviso+'».':'')+(r.aplicado?' Classificações alteradas: '+r.aplicado:'')]; if(r.aplicado||r.aviso) await recarregarEstado(); }
    else if(r.code==='ocupado'){ delete JURI.mine[id]; const p=JURI.full.pedidos.find(x=>x.id===id); if(p) p.bloq={user:'?',nome:r.nome,desde:r.desde}; V.msg=['err',`Não gravado: ${r.nome} está a editar este pedido desde ${r.desde}. O seu texto ficou no rascunho.`]; }
    else V.msg=['err',r.code==='denied'?'Sem permissão para tratar este pedido (audiências: PCP/MCP da etapa; revisões: comissão de regatas e clube organizador; AFWP em tudo).':'Não foi possível gravar ('+r.code+').']; }
  catch(e){ V.msg=['err','Não foi possível gravar: '+String(e&&e.message||e)]; } render(); }
async function recarregarEstado(){ try{ const t=await pedirAPI('publico',true); let N=JSON.parse(t); const H=S.history, rem=JSON.stringify(N); if(Object.keys(PEND).length){ const meu=juntarMod(JSON.parse(JSON.stringify(S))), np=nascPend().map(e=>[e.id,e._nasc]); delete meu.history; N=merge3(JSON.parse(BASE_TXT||'{}'),meu,N); N.rev=JSON.parse(rem).rev; Object.values(N.entries||{}).forEach(L=>L.forEach(e=>{ const x=np.find(p=>p[0]===e.id); if(x) e._nasc=x[1]; })); } Object.keys(S).forEach(k=>delete S[k]); BASE_TXT=rem; Object.assign(S,N); if(H&&!N.history) S.history=H; OUTRA=partirMod(S); }catch(e){} }
/* ---------- Júri: bloqueio de edição, decisão em PDF, conflitos de interesse ---------- */
// Bloqueio: «Editar» pede o pedido ao servidor (10 min, renovado enquanto a página está aberta); os outros juízes veem quem está a editar.
async function pedBloq(id,acao){ try{ const r=JSON.parse(await gasCall('bloqueioPed',CAP.code||'',id,acao));
    const p=JURI.full&&JURI.full.pedidos.find(x=>x.id===id);
    if(r.ok){ if(acao==='largar') delete JURI.mine[id]; else { JURI.mine[id]=true; if(p) p.bloq=null; } }
    else if(r.code==='fn'){ if(acao!=='largar') JURI.mine[id]=true; else delete JURI.mine[id]; }   // servidor ainda sem bloqueio: deixa editar
    else if(r.code==='ocupado'){ delete JURI.mine[id]; if(p) p.bloq={user:'?',nome:r.nome,desde:r.desde}; V.msg=['warn',`${r.nome} está a editar este pedido desde ${r.desde}.`]; }
    else V.msg=['err','Não foi possível reservar o pedido ('+r.code+').']; }
  catch(e){ V.msg=['err','Não foi possível reservar o pedido: '+String(e&&e.message||e)]; } render(); }
setInterval(()=>{ if(!CAP.code) return; Object.keys(JURI.mine).forEach(id=>{ gasCall('bloqueioPed',CAP.code,id,'pegar').catch(()=>{}); }); }, 240000);

// Conflitos de interesse declarados pelos juízes que tocam nas partes deste pedido (vela).
function conflitosPed(p){ const C=((JURI.full&&JURI.full.conf)||{})[p.stage]||{}, velas=[p.de&&p.de.sail,...(p.contra||[]).map(x=>x.sail)].filter(Boolean).map(String);
  return Object.values(C).filter(d=>!d.nenhum).map(d=>{ const v=(d.velas||[]).filter(x=>velas.includes(String(x)));
    return v.length?`${d.nome} (${d.cargo}) — ${v.map(x=>'vela '+x).join(', ')}`:''; }).filter(Boolean); }
function cardConflitos(st){ const C=((JURI.full&&JURI.full.conf)||{})[st.id]||{}, eu=C[CAP.user], pode=isTudo()||isJuizDe(st), L=Object.entries(C);
  if(!(pode||isAdmin()||orgDe(st))) return '';
  if(!JURI.cf||JURI.cf.stage!==st.id) JURI.cf={stage:st.id,nenhum:eu?!!eu.nenhum:false,velas:eu?(eu.velas||[]).join(', '):'',texto:eu?eu.texto||'':''};
  const f=JURI.cf, linha=d=>d.nenhum?'Sem conflitos de interesse':[(d.velas||[]).length?'velas '+d.velas.join(', '):'',d.texto].filter(Boolean).map(esc).join(' · ');
  return `<div class="card"><h2>Conflitos de interesse · ${esc(st.name)}</h2>
   <p class="note">Cada membro da Comissão de Regatas e da Comissão de Protestos declara se tem ligação a algum atleta (familiar, treinador…). Os pedidos que tocam nessas velas ficam assinalados. Não é público.</p>
   ${L.length?`<div class="scroll"><table><thead><tr><th>Nome</th><th>Cargo</th><th>Declaração</th><th>Data</th></tr></thead><tbody>${L.map(([u,d])=>`<tr><td>${esc(d.nome)}</td><td>${esc(d.cargo)}</td><td>${linha(d)}</td><td>${esc(d.at)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">Ainda ninguém declarou.</p>'}
   ${pode?`<details ${eu?'':'open'} style="margin-top:8px"><summary>${eu?'Alterar a minha declaração':'Fazer a minha declaração'}</summary>
    <label class="fld" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" data-cf="nenhum" ${f.nenhum?'checked':''} style="width:auto"> <span>Não tenho conflitos de interesse nesta etapa</span></label>
    ${f.nenhum?'':`<div class="grid2"><label class="fld"><span>Velas (atletas) com que tenho ligação</span><input data-cf="velas" value="${esc(f.velas)}" maxlength="120" placeholder="ex.: 2805, 2731"></label>
    <label class="fld"><span>Explicação (opcional)</span><input data-cf="texto" value="${esc(f.texto)}" maxlength="300" placeholder="ex.: pai da vela 2805"></label></div>`}
    <div class="row"><button class="pri sm" data-act="cfgravar" data-stage="${st.id}">Gravar declaração</button>${eu?`<button class="sm ghost" data-act="cfapagar" data-stage="${st.id}">Apagar a minha declaração</button>`:''}</div></details>`:''}</div>`; }
async function cfGravar(stId,apagar){ const f=JURI.cf||{}, d=apagar?{apagar:true}:{nenhum:!!f.nenhum,velas:f.nenhum?'':f.velas,texto:f.nenhum?'':f.texto};
  try{ const r=JSON.parse(await gasCall('gravarConflito',CAP.code||'',stId,d));
    if(r.ok){ JURI.full.conf=JURI.full.conf||{}; JURI.full.conf[stId]=r.conf; JURI.cf=null; V.msg=['ok',apagar?'Declaração apagada.':'Declaração de conflitos gravada.']; }
    else V.msg=['err',r.code==='campos'?'Marque «Não tenho conflitos» ou indique velas ou explicação.':r.code==='denied'?'Só as comissões desta etapa (e a AFWP) fazem esta declaração.':r.code==='fn'?'O servidor ainda não tem esta função (falta a nova implementação do Apps Script).':'Não foi possível gravar ('+r.code+').']; }
  catch(e){ V.msg=['err','Não foi possível gravar: '+String(e&&e.message||e)]; } render(); }
document.addEventListener('change', ev=>{ const t=ev.target; if(!t.dataset) return;
  if(t.dataset.cf==='nenhum'){ JURI.cf.nenhum=t.checked; render(); } });

// Decisão completa, pela ordem do modelo
const decTxtHtml=d=>[['Pormenores',d.modelo?d.pormenores:''],['Questões processuais',d.processuais,1],['Factos apurados',d.factos,1],[d.modelo?'Conclusão':'Conclusões e regras aplicáveis',d.conclusoes,1],['Regra(s) aplicável(eis)',d.regras],['Decisão',d.texto,1],['Comissão de Protestos',d.juri],['Assinatura',d.modelo?[d.assina,d.cargo].filter(Boolean).join(', '):'']].filter(x=>x[1]).map(([t,x,l])=>{ const I=l?decItens(x):[]; return `<p style="margin:6px 0 2px"><b>${t}</b></p>${I.length>1?`<ol style="margin:0 0 6px;padding-left:22px">${I.map(y=>`<li>${esc(y)}</li>`).join('')}</ol>`:`<p style="white-space:pre-wrap;margin:0 0 6px">${esc(x)}</p>`}`; }).join('');
/* ---------- Decisão do caso em PDF ----------
   Mesma disposição da «Case Decision» do Mundial da Juventude de 2026, em português, com os logótipos da AFWP e do clube organizador.
   As pessoas em prova identificam-se só pelo número de vela. Feito no navegador, a partir da decisão gravada: uma correção muda logo o PDF. */
const DEC_CARGO='Presidente da Comissão de Protestos';
const DEC_MES=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'], DEC_DIA=['DOM','SEG','TER','QUA','QUI','SEX','SÁB'];
const decData=iso=>{ const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(String(iso||'')); return m?`${+m[3]} ${DEC_MES[m[2]-1]} ${m[1]}`:''; };
const decItens=t=>String(t||'').split(/\n+/).map(x=>x.replace(/^\s*\d+\s*[.)]\s+/,'').trim()).filter(Boolean);
/* As letras do PDF só têm os caracteres do português e da Europa ocidental */
const decLimpa=t=>String(t==null?'':t).replace(/[\u00a0\u2000-\u200a\u202f\t]/g,' ').replace(/[\u200b-\u200f\ufeff\ufe0f]/g,'').replace(/[\u2010-\u2012\u2212]/g,'-').replace(/\u2192/g,'->').replace(/\u2264/g,'<=').replace(/\u2265/g,'>=').replace(/[^\n\x20-\x7e\u00a1-\u00ff\u20ac\u2013\u2014\u2018-\u201a\u201c-\u201e\u2020-\u2022\u2026\u0152\u0153\u0160\u0161\u0178\u017d\u017e]/g,'');
function decPdf(doc,o0,afwp,clube){
  const o={}; Object.keys(o0).forEach(k=>o[k]=typeof o0[k]==='string'?decLimpa(o0[k]):o0[k]);
  const X0=7.7,X1=202.3,XM=120,FIM=274,CIMA=56; let y=61, y0=61, fim=-1;
  const T=(t,x,yy,s,b,al)=>{ doc.setFont('helvetica',b?'bold':'normal'); doc.setFontSize(s); doc.text(String(t),x,yy,al?{align:al}:undefined); };
  const L=(a,b,c,d,w)=>{ doc.setLineWidth(w||.3); doc.line(a,b,c,d); };
  const lados=()=>{ if(y>y0){ L(X0,y0,X0,y); L(X1,y0,X1,y); } };
  const nova=()=>{ const sec=y===fim; if(!sec) y=FIM; lados(); doc.addPage(); y=y0=CIMA; if(sec) L(X0,y,X1,y,.4); };
  const cabe=h=>{ if(y+h>FIM) nova(); };
  const linhas=(t,w,s,b)=>{ doc.setFont('helvetica',b?'bold':'normal'); doc.setFontSize(s); return doc.splitTextToSize(String(t),w); };
  const risca=()=>{ L(X0,y,X1,y,.4); fim=y; };
  T('CASO N.º '+o.n+(o.tipo?' · '+o.tipo:''),105,59.4,9,1,'center');
  risca();
  const par=(a,b,c,d)=>{ T(a,X0+1,y+4,9,1); const l1=doc.getTextWidth(a), A=linhas(b||'-',XM-X0-l1-4,9); T(c,XM+1,y+4,9,1); const r1=doc.getTextWidth(c), B=linhas(d||'-',X1-XM-r1-4,9), h=Math.max(A.length,B.length)*3.9+2.5;
    A.forEach((t,i)=>T(t,X0+2+l1,y+4+i*3.9,9)); B.forEach((t,i)=>T(t,XM+2+r1,y+4+i*3.9,9)); L(XM,y,XM,y+h); y+=h; risca(); };
  par('Classe:',o.classe,'Regata:',o.regata); par(o.prot?'Parte que protesta:':'Parte que pede:',o.parte,o.prot?'Protestado:':'Parte visada:',o.visada);
  if(o.pormenores!=null){ const t=o.prot?'Pormenores do protesto:':'Pormenores do pedido:'; T(t,X0+1,y+4,9,1); const w=doc.getTextWidth(t)+2, W=X1-X0-3; let prim=true; y+=4;
    const P=o.pormenores.split(/\n+/).filter(x=>x.trim());
    P.forEach((par,k)=>{ if(k) y+=3.6; let lin=''; const sai=()=>{ if(y>FIM-1.5){ y-=.01; nova(); y+=4; } T(lin,prim?X0+1+w:X0+1,y,9); prim=false; y+=3.9; lin=''; };
      par.trim().split(/\s+/).forEach(p=>{ linhas(p,W-w,9).forEach(q=>{ doc.setFont('helvetica','normal'); doc.setFontSize(9); const j=lin?lin+' '+q:q; if(lin&&doc.getTextWidth(j)>(prim?W-w:W)){ sai(); lin=q; } else lin=j; }); }); if(lin) sai(); });
    if(!P.length) y+=3.9; y-=1.6; risca(); }
  const lista=(tit,txt)=>{ const I=decItens(txt); cabe(20); T(tit,X0+1,y+4,9,1); y+=I.length?14:7;
    I.forEach((x,i)=>{ const P=linhas(x,X1-X0-17,9.5), h=P.length*4.9; if(h<150) cabe(h); if(y===CIMA) y+=4.5; T((i+1)+'.',X0+11.5,y,9.5,0,'right'); P.forEach(t=>{ if(y>FIM-1.5){ nova(); y+=4.5; } T(t,X0+14.3,y,9.5); y+=4.9; }); }); y-=.9; risca(); };
  if(o.processuais!=null) lista('Questões processuais:',o.processuais);
  lista('Factos apurados:',o.factos);
  const bloco=(tit,txt,s,fecha)=>{ const I=decItens(txt), P=I.flatMap((x,i)=>linhas((I.length>1?(i+1)+'. ':'')+x,X1-X0-8,s)); cabe(Math.min(9+P.length*4.7,60)); T(tit,X0+1,y+4,9,1); y+=9.3; P.forEach(t=>{ if(y>FIM-1.5){ nova(); y+=4.5; } T(t,X0+4,y,s); y+=4.7; }); if(fecha){ y-=.6; risca(); } };
  bloco(o.regras!=null?'Conclusão:':'Conclusão e regras aplicáveis:',o.conclusoes,10,1);
  if(o.regras!=null) bloco('Regra(s) aplicável(eis):',o.regras,9,1);
  cabe(58); bloco('Decisão:',o.decisao,10.5); bloco('Comissão de Protestos:',o.juri,9); y+=4; risca();
  cabe(24.5); T('Assinatura:',X0+1,y+8.5,9,1); L(X0+20,y+8.8,X0+92,y+8.8,.25); T(o.emitida?`Decisão emitida: ${decData(o.emitida)}    Hora: ${o.emitida.slice(11,16)}`:'Decisão emitida: ____________    Hora: ______',X0+97,y+8.5,9);
  if(o.corrigida) T(`Corrigida: ${decData(o.corrigida)}    Hora: ${o.corrigida.slice(11,16)}`,X0+97,y+13.5,9);
  { const cg=o.cargo||DEC_CARGO, pr=o.assina?o.assina+',  ':''; let s=7; doc.setFont('helvetica','normal'); for(;s>5;s-=.5){ doc.setFontSize(s); if(doc.getTextWidth(pr+cg)<=74) break; }
    T(pr,X0+20,y+13,s); const px=X0+20+doc.getTextWidth(pr); T(cg,px,y+13,s); L(px,y+13.6,px+doc.getTextWidth(cg),y+13.6,.15); }
  y+=24.5; risca(); lados();
  if(y>263) doc.addPage();
  L(X0,266,X1,266); L(X0,274,X1,274); L(X0,266,X0,274); L(X1,266,X1,274); T('Legenda:',X0+1,269.2,7,1); T('N.º',X0+1,272.8,7,1); T('Número',X0+10,272.8,7);
  const n=doc.getNumberOfPages(), img=(g,x,yy,W,H,al)=>{ if(!g) return; const k=Math.min(W/g.w,H/g.h), w=g.w*k, h=g.h*k; try{ doc.addImage(g.url,'PNG',al==='r'?x-w:x,yy+(H-h)/2,w,h,undefined,'FAST'); }catch(e){} };
  for(let i=1;i<=n;i++){ doc.setPage(i); img(afwp,X0,7.5,34,25); img(clube,X1,7.5,34,25,'r');
    let yt=11; [o.camp,o.etapa].forEach(t=>linhas(t,118,9.5,1).slice(0,2).forEach(x=>{ T(x,105,yt,9.5,1,'center'); yt+=5; })); if(o.marca) T(o.marca,105,yt+3,9,1,'center');
    L(X0,34.7,X1,34.7,.25); T('Decisão do Caso',105,40.3,11.5,1,'center'); T('Em '+o.em,105,50,9,0,'center');
    L(X0,277.3,X1,277.3,.25); T('Caso n.º '+o.n,X0,279.6,6); T('Relatório criado em '+o.em,105,279.6,6,0,'center'); T(`Página ${i}/${n}`,X1,279.6,6,0,'right'); img(afwp,clube?102:112,281.3,20,10,'r'); if(clube){ L(105,282,105,291,.15); img(clube,108,281.3,20,10); } }
  return doc; }
const decEst=e=>e==='decidido'||e==='invalido';
async function pedPdf(o){ const st=juriStage(o.stage), c=cls(o.cls), d=new Date(), dd=n=>String(n).padStart(2,'0');
  const op=Object.assign({},o,{camp:st.prova?st.name:`${NOME_CAMP} ${S.season||''}`, etapa:[st.prova?'':st.name,st.club?clubName(st.club):''].filter(Boolean).join(' · '),
    em:`${DEC_DIA[d.getDay()]} ${dd(d.getDate())} ${DEC_MES[d.getMonth()]} ${d.getFullYear()} às ${dd(d.getHours())}:${dd(d.getMinutes())}`, classe:c?.name||o.cls, regata:o.race, prot:o.tipo==='protesto', tipo:o.tipo==='protesto'?'':PED_TIPO[o.tipo]||''});
  try{ const JP=await pdfLib(), [afwp,clube]=await Promise.all([irLogoPng(LOGO_AFWP),irLogoPng(st.club&&Object.assign({},LOGO_BASE,S.logos||{})[st.club])]);
    const doc=decPdf(new JP({unit:'mm',format:'a4'}),op,afwp,clube); doc.setProperties({title:`Decisão do caso n.º ${o.n} · ${st.name||''}`});
    doc.save(`Decisao caso ${o.n} ${String(st.name||'').normalize('NFD').replace(/[^\w -]/g,'').trim()}${o.marca?' rascunho':''}.pdf`); }
  catch(e){ V.msg=['err','Não foi possível criar o PDF. Verifique a ligação à internet e tente de novo.']; render(); } }
const decVela=v=>v?'Vela '+v:'';
/* PDF da Comissão: com o que está escrito no ecrã. Sem publicar, ou com alterações por gravar, sai marcado «RASCUNHO». */
function pedPdfGest(id){ const p=JURI.full.pedidos.find(x=>x.id===id); if(!p) return; const g=k=>pedVal(p,k), d=p.dec||{}, aberto=(JURI.painel||{})[id]==='dec', novo=aberto||!!d.modelo, a=aberto&&pqModo(p)?pqAuto(p):{curta:g('dec.curta'),velas:g('dec.velas'),regatas:g('dec.regatas')};
  const pub=decEst(p.estado)&&!Object.keys(JURI.edit[id]||{}).length&&!JURI.use[id];
  pedPdf({stage:p.stage,n:p.n,tipo:p.tipo,cls:p.cls,race:p.race,parte:p.por?PED_POR[p.por]||p.de.name:decVela(p.de.sail),visada:[...(p.contra||[]).map(x=>decVela(x.sail)),...(p.contraCom?[PED_DEST[p.contraCom]]:[])].join(', '),
    pormenores:novo?pqPorm(p):null,processuais:novo?g('dec.processuais'):null,factos:g('dec.factos'),conclusoes:g('dec.conclusoes'),regras:novo?g('dec.regras'):null,
    decisao:g('dec.texto')||(aberto&&pqFrase(p,pqModo(p)))||[a.curta,a.velas,a.regatas].filter(Boolean).join(' · '),juri:aberto?pqJuriTxt(p):g('dec.juri'),assina:aberto?pqAssina(p):g('dec.assina'),cargo:g('dec.cargo'),emitida:pub?d.emitida||'':'',corrigida:pub?d.corrigida||'':'',marca:pub?'':'RASCUNHO, não publicado'}); }
async function quadroPronto(){ for(let i=0;i<120&&(JURI.busy||!JURI.q);i++){ if(!JURI.busy&&!JURI.q) loadQuadro(); await new Promise(r=>setTimeout(r,500)); } return JURI.q; }
async function pedPdfPub(id){ let q=JURI.q; if(!q||q.err||!(q.pedidos||[]).some(x=>x.id===id&&x.decTxt)){ V.msg=null; if(!JURI.busy) JURI.q=null; q=await quadroPronto(); }
  const p=(q&&q.pedidos||[]).find(x=>x.id===id); if(!p||!p.decTxt){ V.msg=['err',q&&!q.err?'Esta decisão já não está publicada.':'Não foi possível ler a decisão. Tente de novo dentro de momentos.']; render(); return; }
  const d=p.decTxt, m=!!d.modelo; return pedPdf({stage:p.stage,n:p.n,tipo:p.tipo,cls:p.cls,race:p.race,parte:p.por?PED_POR[p.por]:decVela(p.de),visada:[...(p.contra||[]).map(decVela),...(p.contraCom?[PED_DEST[p.contraCom]]:[])].join(', '),
    pormenores:m?d.pormenores||'':null,processuais:m?d.processuais||'':null,factos:d.factos,conclusoes:d.conclusoes,regras:m?d.regras||'':null,decisao:d.texto||p.dec,juri:d.juri,assina:d.assina,cargo:d.cargo,emitida:d.emitida||'',corrigida:d.corrigida||''}); }
/* Página aberta pela ligação do e-mail ou do aviso (#decisao-<etapa>-<pedido>) */
function cardDecisao(st){ if(!V.decId) return ''; const cab=t=>`<div class="card" style="border-left:4px solid #00713a"><h2>${t}</h2>`, fecha='<button class="ghost sm" data-act="decfechar">Fechar</button>';
  if(!JURI.q){ loadQuadro(); return cab('Decisão da Comissão de Protestos')+'<p class="mute">A carregar…</p></div>'; }
  const p=(JURI.q.pedidos||[]).find(x=>x.id===V.decId&&x.stage===st.id);
  if(!p||!p.decTxt) return cab('Decisão da Comissão de Protestos')+(JURI.q.err?'<div class="msg warn">Não foi possível carregar a decisão. <button class="sm" data-act="quadroreload">Tentar de novo</button></div>':'<p>Esta decisão já não está publicada.</p>')+fecha+'</div>';
  return cab(`Decisão do caso n.º ${p.n}`)+`<p class="note">${esc(PED_TIPO[p.tipo]||p.tipo)} · ${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''} · <b>${esc(p.dec||'')}</b></p><div class="row" style="margin:8px 0 12px"><button class="pri" data-act="pedpdfpub" data-id="${p.id}">Descarregar a decisão em PDF</button>${fecha}</div>${decTxtHtml(p.decTxt)}</div>`; }


/* ---------- Penalizações na água (Apêndice P) ----------
   Os juízes da etapa registam cada penalização dada na água; a página conta sozinha 1.ª, 2.ª, 3.ª… por vela na etapa. */
const otwKey=x=>(x.dia||'')+' '+(x.hora||'99:99')+' '+(x.at||'');
function otwOrd(list,x){ const v=normSail(x.sail); return list.filter(y=>y.stage===x.stage&&normSail(y.sail)===v&&otwKey(y)<=otwKey(x)).length; }
const ordTxt=n=>n+'.ª';
/* Cumpriu / não cumpriu → código sugerido (a comissão pode mudar) */
const OTW_CUMP={'':'Por confirmar',sim:'Cumpriu',nao:'Não cumpriu'}, OTW_COD={'':'Sem alteração',RET:'RET · retirou-se',DSQ:'DSQ · desclassificado',DNE:'DNE · não descartável'};
const otwSugere=(n,c)=>!c?'':c==='sim'?(n>=2?'RET':''):(n>=2?'DNE':'DSQ');
const otwOpts=(o,v)=>Object.entries(o).map(([k,t])=>`<option value="${k}" ${(v||'')===k?'selected':''}>${t}</option>`).join('');
/* Já está na classificação? (a regata pode ainda não ter sido inserida) */
function otwFeito(x){ const n=+(String(x.race).match(/\d+/)||[])[0], v=normSail(x.sail);
  return S.races.some(r=>r.stage===x.stage&&+r.n===n&&(r.results||[]).some(l=>l.code===x.code&&(S.entries[r.cls]||[]).some(e=>e.id===l.e&&normSail(e.sail)===v))); }
const otwEstadoTxt=x=>x.code?(otwFeito(x)?'<div class="note">nas classificações</div>':'<div class="note">pendente: aplica-se quando a regata for inserida</div>'):'';
function otwNOrd(f){ const L=((JURI.full&&JURI.full.otw)||[]), v=normSail(f.sail||''); return v?L.filter(y=>y.stage===V.stage&&normSail(y.sail)===v).length+1:1; }
function otwTabela(list,todos,comApagar){ const L=list.slice().sort((a,b)=>otwKey(b).localeCompare(otwKey(a)));
  return `<div class="scroll"><table><thead><tr><th>Dia</th><th>Hora</th><th>Classe · regata</th><th>Vela</th><th>Regra</th><th>Penalização</th><th>Cumpriu</th><th>Classificação</th>${comApagar?'<th></th>':''}</tr></thead><tbody>${L.map(x=>{ const n=otwOrd(todos,x);
    return `<tr><td>${esc(fmtDia(x.dia))}</td><td>${esc(x.hora||'')}</td><td>${esc(cls(x.cls)?.name||x.cls||'')}${x.race?' · '+esc(x.race):''}</td><td><b>${esc(x.sail)}</b></td><td>${esc(x.regra||'42')}</td><td><b${n>=2?' style="color:#b91c1c"':''}>${ordTxt(n)}</b>${x.obs?`<div class="note">${esc(x.obs)}</div>`:''}</td>${comApagar
      ?`<td><select data-otwr="${esc(x.id)}" data-k="cumpriu" aria-label="Cumpriu">${otwOpts(OTW_CUMP,x.cumpriu)}</select></td><td><select data-otwr="${esc(x.id)}" data-k="code" aria-label="Código na classificação">${otwOpts(OTW_COD,x.code)}</select>${otwEstadoTxt(x)}</td>`
      :`<td>${x.cumpriu?OTW_CUMP[x.cumpriu]:'—'}</td><td>${x.code?esc(x.code):'—'}${otwEstadoTxt(x)}</td>`}${comApagar?`<td><button class="sm ghost" data-act="otwdel" data-id="${esc(x.id)}">Apagar</button></td>`:''}</tr>`; }).join('')}</tbody></table></div>`; }
function otwPublico(st){ const todos=(JURI.q&&JURI.q.otw)||[], L=todos.filter(x=>x.stage===st.id); if(!L.length) return '';
  return `<h3 style="margin-top:14px">Penalizações na água (Apêndice P)</h3><p class="note">Penalizações dadas pelos juízes na água. A coluna «Penalização» conta, por vela, as penalizações nesta etapa.</p>${otwTabela(L,todos,false)}`; }
function cardOTW(st){ if(!(isTudo()||ehCP(st))) return ''; const todos=(JURI.full&&JURI.full.otw)||[], L=todos.filter(x=>x.stage===st.id), f=JURI.otwf||{}, v=k=>esc(f[k]||'');
  const hoje=L.filter(x=>x.dia===hojeISO());
  return `<div class="card"><h2>Penalizações na água (Apêndice P) · ${esc(st.name)}</h2><p class="note">Registe cada penalização dada na água. Fica logo no quadro público e no ecrã da TV, com a contagem por vela (1.ª, 2.ª, 3.ª…) nesta etapa.</p>
   <div class="grid2"><label class="fld"><span>Dia</span><input type="date" data-otw="dia" value="${esc(f.dia||hojeISO())}"></label>
    <label class="fld"><span>Classe *</span><select data-otw="cls"><option value="">—</option>${classesDe(st).map(c=>`<option value="${c.id}" ${f.cls===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label class="fld"><span>Regata * (ex.: R3)</span><input data-otw="race" value="${v('race')}" maxlength="20"></label>
    <label class="fld"><span>Vela *</span><input data-otw="sail" value="${v('sail')}" maxlength="12" inputmode="numeric"></label>
    <label class="fld"><span>Hora</span><input type="time" data-otw="hora" value="${v('hora')}"></label>
    <label class="fld"><span>Regra</span><input data-otw="regra" value="${esc(f.regra||'42')}" maxlength="40"></label></div>
   <div class="grid2"><label class="fld"><span>Cumpriu a penalização?</span><select data-otw="cumpriu">${otwOpts(OTW_CUMP,f.cumpriu)}</select></label>
    <label class="fld"><span>Nas classificações</span><select data-otw="code">${otwOpts(OTW_COD,f.code!==undefined?f.code:otwSugere(otwNOrd(f),f.cumpriu))}</select></label></div>
   <p class="note">Sugestão: 1.ª não cumprida → DSQ. 2.ª ou seguinte: retirou-se → RET; não se retirou → DNE.</p>
   <label class="fld"><span>Observações (opcional)</span><input data-otw="obs" value="${v('obs')}" maxlength="200" placeholder="ex.: bombar; penalização não cumprida"></label>
   <div class="row"><button class="pri" data-act="otwadd">Registar penalização</button>${JURI.otwerr?`<span class="bad">${esc(JURI.otwerr)}</span>`:''}</div>
   ${L.length?`<h3 style="margin-top:14px">Registadas nesta etapa (${L.length}${hoje.length?', '+hoje.length+' hoje':''})</h3>${otwTabela(L,todos,true)}`:'<p class="mute" style="margin-top:10px">Ainda não há penalizações registadas nesta etapa.</p>'}</div>`; }
async function otwMudar(id,k,val){ const L=(JURI.full&&JURI.full.otw)||[], x=L.find(y=>y.id===id); if(!x) return;
  const f={id,cumpriu:x.cumpriu||'',code:x.code||''}; f[k]=val; if(k==='cumpriu') f.code=otwSugere(otwOrd(L,x),val);
  V.msg=['warn','A gravar…']; render();
  try{ const r=JSON.parse(await gasCall('gravarOTW',CAP.code||'',x.stage,f));
    if(r.ok){ JURI.full.otw=r.otw; JURI.q=null; if(r.aplicado) await recarregarEstado(); V.msg=['ok','Penalização gravada.'+(r.aplicado?' Classificações alteradas.':'')]; }
    else V.msg=['err','Não gravado ('+r.code+').']; }
  catch(e){ V.msg=['err','Não gravado: '+String(e&&e.message||e)]; } render(); }
document.addEventListener('change',ev=>{ const t=ev.target; if(t.dataset&&t.dataset.otwr) otwMudar(t.dataset.otwr,t.dataset.k,t.value); });
async function otwGravar(){ const f=Object.assign({dia:hojeISO(),regra:'42'},JURI.otwf||{}); JURI.otwerr=null;
  if(!f.cls||!String(f.race||'').trim()||!String(f.sail||'').trim()){ JURI.otwerr='Preencha classe, regata e vela.'; render(); return; }
  if(f.code===undefined) f.code=otwSugere(otwNOrd(f),f.cumpriu);
  try{ const r=JSON.parse(await gasCall('gravarOTW',CAP.code||'',V.stage,f));
    if(r.ok){ JURI.full.otw=r.otw; JURI.q=null; JURI.otwf={dia:f.dia,cls:f.cls,race:f.race,regra:f.regra}; V.msg=['ok',`Penalização registada: vela ${r.item.sail}, ${ordTxt(otwOrd(r.otw,r.item))} nesta etapa.`+(r.item.code?(r.aplicado?` ${r.item.code} aplicado nas classificações.`:` ${r.item.code} fica pendente até a regata ser inserida.`):'')]; if(r.aplicado) await recarregarEstado(); }
    else JURI.otwerr=r.code==='vela'?'Essa vela não está inscrita em nenhuma classe.':r.code==='denied'?'Só a Comissão de Protestos desta etapa (ou a AFWP) pode registar.':'Não gravado ('+r.code+').'; }
  catch(e){ JURI.otwerr='Não gravado: '+String(e&&e.message||e); } render(); }


/* ---------- Documentos oficiais da etapa (IR, aditamentos, AR) ----------
   PDF carregado na página; o servidor guarda-o no Drive do campeonato com ligação pública e regista-o em S.docs.
   Ficam afixados no topo do Quadro de avisos da etapa (e no separador Documentos). Publicam: clube organizador, juízes nomeados e AFWP. */
const DOC_OF=['Anúncio de Regata','Instruções de Regata','Aditamento','Outro'];
const podeDocEtapa=st=>!!CAP.code&&(isAdmin()||(V.role==='club'&&ehOrg(st,V.club))||isJuizDe(st));
const DOC_ACC='.pdf,.jpg,.jpeg,.png,.docx,.xlsx', DOC_SOPDF=DOC_OF.slice(0,3), docAcc=t=>DOC_SOPDF.includes(t)?'.pdf':DOC_ACC;
const docAbre=d=>d.ext?'Abrir ↗':'Abrir PDF ↗';
function docsEtapa(st){ return (S.docs||[]).filter(d=>d.stage===st.id&&okUrl(d.url)&&(d.fileId||DOC_OF.includes(d.type)))
  .sort((a,b)=>(DOC_OF.indexOf(a.type)+1||99)-(DOC_OF.indexOf(b.type)+1||99)||(a.n||0)-(b.n||0)||String(a.at||'').localeCompare(String(b.at||''))); }
function quandoTxt(iso){ if(!iso) return ''; const d=new Date(iso); return isNaN(d)?'':d.toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}); }
function cardDocsEtapa(st){ const L=docsEtapa(st), pode=podeDocEtapa(st), f=JURI.docf||{}, semIR=!isTudo()&&!isJuizDe(st), reservado=t=>semIR&&docCR(t), TIPOS=DOC_OF.filter(t=>!reservado(t));
  if(!L.length&&!pode) return '';
  const novo=d=>d.at&&(Date.now()-new Date(d.at).getTime())<864e5;
  const temIR=L.some(d=>d.type==='Instruções de Regata');
  return `<div class="docsof"><h3 style="margin:0 0 6px">📌 Documentos oficiais da etapa</h3>
   ${L.length?`<ul class="docs">${L.map(d=>`<li class="doc docln"><a href="${esc(d.url)}" target="_blank" rel="noopener"><span class="dt">${esc(d.type)}${d.n?' n.º '+d.n:''}</span><b>${esc(d.title)}</b><span class="note" style="margin:0">${d.at?'publicado '+esc(quandoTxt(d.at)):''}${d.v>1?' · versão '+d.v:''}</span>${novo(d)?'<span class="badge b-prov">novo</span>':''}<span class="go">${docAbre(d)}</span></a>
     ${podeWa(st.id)||(pode&&d.fileId)?`<div class="docbt">${pode&&d.fileId&&!reservado(d.type)?`<label class="btn sm ghost" style="cursor:pointer">Substituir<input type="file" accept="${docAcc(d.type)}" data-docrep="${esc(d.id)}" style="display:none"></label><button class="sm ghost" data-act="docofdel" data-id="${esc(d.id)}">Apagar</button>`:''}${podeWa(st.id)?waLink(st.id,[d.type+(d.n?' n.º '+d.n:'')+': '+d.title,'Documento: '+d.url],'quadro','WhatsApp'):''}</div>`:''}</li>`).join('')}</ul>`:'<p class="mute" style="margin:0">Ainda não foram publicadas as Instruções de Regata.</p>'}
   ${pode?`<details style="margin-top:8px"${JURI.docbusy?' open':''}><summary>Publicar documento</summary>
     <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><select data-docf="type">${TIPOS.map(t=>`<option ${((f.type||(temIR?'Aditamento':'Instruções de Regata'))===t)?'selected':''}>${t}</option>`).join('')}</select>
      <input data-docf="title" value="${esc(f.title||'')}" placeholder="Título (opcional)" style="min-width:14em">
      <label class="btn pri" style="cursor:pointer">${JURI.docbusy?'A carregar…':'Escolher ficheiro e publicar'}<input type="file" accept="${DOC_ACC}" data-docnew="1" style="display:none" ${JURI.docbusy?'disabled':''}></label></div>
     <p class="note">O ficheiro sai do seu computador ou telemóvel e a página guarda-o. O Anúncio, as Instruções e os aditamentos têm de ser PDF; os outros podem ser PDF, imagem (JPG ou PNG), Word ou Excel. Até 15 MB. Fica público logo que é carregado, com a data e a hora. Os aditamentos são numerados sozinhos. ${semIR?'As Instruções de Regata e os aditamentos preparam-se em «Anúncio e Instruções» e são da Comissão de Regatas: quem aprova é o PCR da etapa.':temIR?'Para corrigir as IR use «Substituir».':''}</p></details>`:''}</div>`; }
async function docOfEnviar(st,file,meta){
  if(!file||JURI.docbusy) return; const tipoD=meta.replaceId?((S.docs||[]).find(d=>d.id===meta.replaceId)||{}).type:meta.type, soPdf=DOC_SOPDF.includes(tipoD);
  if(!(soPdf?/\.pdf$/i:/\.(pdf|jpe?g|png|docx|xlsx)$/i).test(file.name)){ V.msg=['err',soPdf?`${tipoD}: tem de ser um ficheiro PDF.`:'Formato não aceite. Use PDF, JPG, PNG, Word (.docx) ou Excel (.xlsx).']; render(); return; }
  meta.nome=file.name.slice(-60);
  if(file.size>15*1048576){ V.msg=['err','O ficheiro tem mais de 15 MB.']; render(); return; }
  JURI.docbusy=true; V.msg=['warn','A carregar '+file.name+'…']; render();
  try{ const b64=u8b64(new Uint8Array(await file.arrayBuffer()));
    const r=JSON.parse(await gasCall('publicarDocEtapa',CAP.code||'',st?st.id:'',meta,b64));
    if(r.ok){ JURI.docf={}; ADOC.title=''; await recarregarEstado(); V.msg=['ok',`Publicado: ${r.doc.type}${r.doc.n?' n.º '+r.doc.n:''} · ${r.doc.title}.`]; }
    else V.msg=['err',r.code==='denied'?'Só o clube organizador, os juízes nomeados para esta etapa e a AFWP podem publicar.':r.code==='aprovacao'?'As Instruções de Regata e os aditamentos publicam-se no separador «Instruções de Regata», com aprovação do PCR da etapa.':r.code==='naopdf'?'Este tipo de documento tem de ser PDF.':r.code==='formato'?'O conteúdo do ficheiro não corresponde a PDF, JPG, PNG, Word (.docx) ou Excel (.xlsx).':!st&&r.code==='etapa'?'O servidor ainda não aceita documentos gerais: falta fazer «Implementar» no Apps Script.':'Não publicado ('+r.code+').']; }
  catch(e){ V.msg=['err','Não publicado: '+String(e&&e.message||e)]; }
  JURI.docbusy=false; render(); }

/* ---------- Fotos de cada prova ----------
   S.fotos[etapa]={url,at,by}: link do álbum. Só muda por gravarFotos (AFWP e clube organizador). Botão no topo da etapa, no cartão da página inicial e, fechada a época, no Histórico. */
const FOTOS={busy:false,ok:'',err:'',txt:null,st:''};
const fotosDe=st=>{ const f=st&&(S.fotos||{})[st.id]; return f&&okUrl(f.url)?f:null; };
const fotosLk=(url,nome,cl,txt)=>okUrl(url)?`<a class="${cl}" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Fotos de ${esc(nome)} (abre noutra página)">📷 ${txt} ↗</a>`:'';
const fotosBt=(st,cl,txt)=>{ const f=fotosDe(st); return f?fotosLk(f.url,st.name,cl,txt):''; };
function cardFotos(st){ if(!podeCartaz(st)) return ''; if(FOTOS.st!==st.id) Object.assign(FOTOS,{ok:'',err:'',txt:null,st:st.id}); const f=fotosDe(st);
  return `<div class="card fotosed"><h2>Fotos da prova · ${esc(st.name)}</h2><p class="note" style="margin-top:0">Cole o link do álbum (Google Fotos, Facebook, Flickr…). Aparece como botão «Fotos da prova» no topo da página da etapa e no cartão da página inicial. Confirme antes que o álbum está partilhado com qualquer pessoa que tenha o link.</p>
   <div class="row" style="gap:8px;flex-wrap:wrap"><input id="fotosUrl" type="url" inputmode="url" aria-label="Link do álbum de fotos" value="${esc(FOTOS.txt!=null?FOTOS.txt:f?f.url:'')}" placeholder="https://…" style="flex:1 1 18em;min-width:0"><button class="pri" data-act="fotosgr" ${FOTOS.busy?'disabled':''}>${FOTOS.busy?'A gravar…':'Gravar link'}</button>${f?`<button class="ghost" data-act="fotosdel" ${FOTOS.busy?'disabled':''}>Retirar</button>`:''}</div>
   ${f?`<p class="note">Gravado ${esc(quandoTxt(f.at))}${f.by?' por '+esc(f.by):''}. ${fotosLk(f.url,st.name,'pdflink','Experimentar o link')}</p>`:''}
   ${FOTOS.err?`<div class="msg err">${esc(FOTOS.err)}</div>`:FOTOS.ok?`<div class="msg ok">${esc(FOTOS.ok)}</div>`:''}</div>`; }
const FOTOS_ERR={denied:'só a AFWP e o clube organizador podem mudar este link.',fn:'o servidor ainda não tem esta função: falta fazer «Implementar» no Apps Script.',link:'o link tem de começar por https:// e não pode ter espaços.',etapa:'esta etapa já não existe.'};
async function fotosGravar(st,url){ if(!st||FOTOS.busy) return; url=url.trim(); FOTOS.ok=FOTOS.err=''; FOTOS.txt=url||null;
  if(url&&!/^[a-z]+:/i.test(url)&&/^[^\s\/]+\.[^\s]+$/.test(url)) FOTOS.txt=url='https://'+url; url=url.replace(/^http:/i,'https:');
  FOTOS.busy=true; render();
  try{ const r=JSON.parse(await gasCall('gravarFotos',CAP.code||'',st.id,url)); if(r.ok){ await recarregarEstado(); FOTOS.txt=null; FOTOS.ok=url?'Link gravado. O botão já aparece na etapa.':'Link retirado.'; } else FOTOS.err='Não gravado: '+(FOTOS_ERR[r.code]||r.code); }
  catch(e){ FOTOS.err='Não gravado: '+String(e&&e.message||e); } FOTOS.busy=false; render(); }

/* ---------- Cartaz de cada prova ----------
   Imagem ou PDF escolhido na página: reduz-se aqui (1600 píxeis e uma miniatura); a grande fica no Drive e a miniatura vem com os dados. Publicam: AFWP e clube organizador. */
const CARTAZ={busy:false,ok:'',err:''};
const cartazDe=st=>st&&(S.cartazes||{})[st.id];
const podeCartaz=st=>!!CAP.code&&(isAdmin()||(V.role==='club'&&ehOrg(st,V.club)));
const cartazBt=(st,cl)=>{ const c=cartazDe(st); return c&&/^data:image\/jpeg;base64,/.test(c.mini||'')?`<button type="button" class="cartaz${cl||''}" data-act="cartazver" data-id="${esc(st.id)}" aria-label="Ver o cartaz de ${esc(st.name)} em grande"><img src="${esc(c.mini)}" alt=""></button>`:''; };
function cartazAbrir(st){ const c=cartazDe(st); if(!c||document.getElementById('cartazCx')) return; const id=encodeURIComponent(c.id), foco=document.activeElement, cx=document.createElement('div');
  cx.id='cartazCx'; cx.className='cartazcx'; cx.setAttribute('role','dialog'); cx.setAttribute('aria-modal','true'); cx.setAttribute('aria-label','Cartaz de '+st.name);
  cx.innerHTML=`<div class="cb"><a class="btn" href="https://drive.google.com/uc?export=download&id=${id}" target="_blank" rel="noopener">Descarregar</a><button type="button" class="pri">Fechar ✕</button></div><img alt="Cartaz de ${esc(st.name)}" src="${esc(c.mini)}">`;
  let fechado=false; const im=cx.querySelector('img'), fecha=()=>{ if(fechado) return; fechado=true; window.removeEventListener('popstate',fecha); document.removeEventListener('keydown',tecla,true); document.body.style.overflow=''; cx.remove(); const b=foco&&foco.isConnected?foco:document.querySelector(`[data-act="cartazver"][data-id="${st.id}"]`); if(b) b.focus({preventScroll:true}); };
  /* «Voltar» do telemóvel fecha o cartaz em vez de sair da página */
  const sai=()=>{ if(!fechado&&history.state&&history.state.cartaz) history.back(); setTimeout(fecha,0); };
  const tecla=ev=>{ if(ev.key==='Escape'){ ev.preventDefault(); ev.stopPropagation(); sai(); } else if(ev.key==='Tab'){ const F=[...cx.querySelectorAll('a,button')]; ev.preventDefault(); F[(F.indexOf(document.activeElement)+(ev.shiftKey?F.length-1:1))%F.length].focus(); } };
  cx.addEventListener('click',ev=>{ if(!ev.target.closest('a,img')) sai(); }); document.addEventListener('keydown',tecla,true); window.addEventListener('popstate',fecha);
  document.body.append(cx); document.body.style.overflow='hidden'; history.pushState({cartaz:1},''); cx.querySelector('button').focus({preventScroll:true});
  /* mostra já a miniatura e troca pela grande quando chegar; se o 1.º endereço do Drive falhar, tenta o 2.º */
  const U=[`https://lh3.googleusercontent.com/d/${id}=w1600`,`https://drive.google.com/thumbnail?id=${id}&sz=w1600`], tenta=i=>{ if(i>=U.length||fechado) return; const g=new Image(); g.onload=()=>{ im.src=g.src; im.dataset.grande='1'; }; g.onerror=()=>tenta(i+1); g.src=U[i]; }; tenta(0); }
function cardCartaz(st){ if(!podeCartaz(st)) return ''; const c=cartazDe(st);
  return `<div class="card cartazed"><h2>Cartaz da prova · ${esc(st.name)}</h2><div class="cartazln">${cartazBt(st,' fl')}<div><p class="note" style="margin-top:0">${c?`Publicado ${esc(quandoTxt(c.at))}${c.by?' por '+esc(c.by):''}. `:''}Aparece na página inicial, no cartão desta prova, e no topo da página da etapa. Quem carregar nele vê-o em grande. Imagem (JPG ou PNG) ou PDF, até 20 MB; do PDF usa-se a 1.ª página.</p>
   <div class="row"><label class="btn pri" style="cursor:pointer">${CARTAZ.busy?'A publicar…':c?'Trocar o cartaz':'Escolher o cartaz e publicar'}<input type="file" accept="image/*,application/pdf" data-cartaz="1" style="display:none" ${CARTAZ.busy?'disabled':''}></label>${c?`<button class="ghost" data-act="cartazdel" ${CARTAZ.busy?'disabled':''}>Apagar cartaz</button>`:''}</div>
   ${CARTAZ.err?`<div class="msg err">${esc(CARTAZ.err)}</div>`:CARTAZ.ok?`<div class="msg ok">${esc(CARTAZ.ok)}</div>`:''}</div></div></div>`; }
async function cartazLer(file){ const b=new Uint8Array(await file.arrayBuffer());
  if(String.fromCharCode(...b.slice(0,5))==='%PDF-'){
    if(!window.pdfjsLib) await loadScript(['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js']);
    pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pg=await (await pdfjsLib.getDocument({data:b}).promise).getPage(1), v0=pg.getViewport({scale:1}), v=pg.getViewport({scale:1600/Math.max(v0.width,v0.height)}), c=document.createElement('canvas'); c.width=Math.round(v.width); c.height=Math.round(v.height);
    await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise; return c; }
  const u=URL.createObjectURL(file); try{ const im=new Image(); im.src=u; await im.decode(); return im; } finally{ setTimeout(()=>URL.revokeObjectURL(u),2000); } }
/* Reduz em metades, para a miniatura não ficar serrilhada; fundo branco para os PNG transparentes */
function cartazReduz(o,lado,q){ let w=o.naturalWidth||o.width, h=o.naturalHeight||o.height, s=o; const k=Math.min(1,lado/Math.max(w,h)), W=Math.max(1,Math.round(w*k)), H=Math.max(1,Math.round(h*k));
  for(;;){ const nw=Math.max(W,Math.round(w/2)), nh=Math.max(H,Math.round(h/2)), c=document.createElement('canvas'); c.width=nw; c.height=nh; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,nw,nh); x.imageSmoothingQuality='high'; x.drawImage(s,0,0,nw,nh); s=c; w=nw; h=nh; if(nw===W&&nh===H) return c.toDataURL('image/jpeg',q); } }
const CARTAZ_ERR={denied:'Só a AFWP e o clube organizador podem mudar o cartaz.',fn:'O servidor ainda não tem esta função: falta fazer «Implementar» no Apps Script.',tamanho:'A imagem é demasiado grande.',naoimagem:'O ficheiro não é uma imagem.',etapa:'Esta etapa já não existe.'};
async function cartazEnviar(st,file){ if(!file||CARTAZ.busy) return; CARTAZ.ok=CARTAZ.err='';
  if(file.size>20*1048576){ CARTAZ.err='O ficheiro tem mais de 20 MB.'; render(); return; }
  CARTAZ.busy=true; render();
  try{ let o; try{ o=await cartazLer(file); }catch(e){ throw new Error('não foi possível abrir este ficheiro. Use JPG, PNG ou PDF.'); }
    const g=cartazReduz(o,1600,.86), m=cartazReduz(o,420,.74), r=JSON.parse(await gasCall('publicarCartaz',CAP.code||'',st.id,g.split(',')[1],m));
    if(r.ok){ await recarregarEstado(); CARTAZ.ok='Cartaz publicado. Já aparece na página inicial.'; } else CARTAZ.err='Não publicado: '+(CARTAZ_ERR[r.code]||r.code); }
  catch(e){ CARTAZ.err='Não publicado: '+String(e&&e.message||e); }
  CARTAZ.busy=false; render(); }
function cartazApagar(st){ askConfirm(`Apagar o cartaz de ${st.name}? Deixa de aparecer na página (o ficheiro vai para o lixo do Drive).`,async()=>{ CARTAZ.ok=CARTAZ.err=''; CARTAZ.busy=true; render();
  try{ const r=JSON.parse(await gasCall('apagarCartaz',CAP.code||'',st.id)); if(r.ok){ await recarregarEstado(); CARTAZ.ok='Cartaz apagado.'; } else CARTAZ.err='Não apagado: '+(CARTAZ_ERR[r.code]||r.code); }catch(e){ CARTAZ.err='Não apagado: '+String(e&&e.message||e); } CARTAZ.busy=false; render(); }); }

/* ---------- Sinais em terra (painel «Sinais da CR» no topo da etapa) ----------
   Lista S.sinais = [{id,stage,at,cod,text,by,fim,cls}] (cls = ids das classes; sem cls = todas). Içar = publicar; arriar = marcar o fim. Publicam: AFWP, clube organizador e membros nomeados da CR (PCR/MCR). */
const SIN_PRE=[['Delta','Sair para a água.'],['AP','Regatas adiadas. Aguardar em terra.'],['AP sobre nº','Regatas adiadas por 1 hora. Aguardar em terra.'],['AP sobre H','Regatas adiadas. Novos sinais em terra em breve.'],['AP sobre A','Regatas adiadas. Não há mais regatas hoje.'],
  ['N','Regatas anuladas.'],['N sobre H','Regatas anuladas. Novos sinais em terra em breve.'],['N sobre A','Regatas anuladas. Não há mais regatas hoje.'],
  ['L','Há um aviso novo no Quadro Oficial de Avisos.'],['Y','Uso obrigatório de colete salva-vidas (regra 40).'],['Outro','']];

/* Bandeiras do Código Internacional de Sinais desenhadas em SVG (A, D, H, L, N, Y e o galhardete de resposta AP). */
let SIN_ID=0;
const COR={r:'#d52b1e',b:'#0a3a8c',y:'#fbee3b',k:'#111',w:'#fff'};

const NUMF={'0':'<path fill="#ffd100" d="M0,0L157.5,17.5V162.5L0,180Z"/><path fill="#c8102e" d="M157.5,17.5L315,35V145L157.5,162.5Z"/><path fill="#ffd100" d="M315,35L540,60V120L315,145Z"/>',
 '1':'<path fill="#f5f5f5" d="M0,0L540,60V120L0,180Z"/><circle fill="#c8102e" cx="135" cy="90" r="45"/>',
 '2':'<path fill="#005eb8" d="M0,0L540,60V120L0,180Z"/><circle fill="#f5f5f5" cx="135" cy="90" r="45"/>',
 '3':'<path fill="#c8102e" d="M0,0L157.5,17.5V162.5L0,180Z"/><path fill="#f5f5f5" d="M157.5,17.5L315,35V145L157.5,162.5Z"/><path fill="#005eb8" d="M315,35L540,60V120L315,145Z"/>',
 '4':'<path fill="#f5f5f5" d="M198,22V158L162,162V18ZM0,72H540V108H0Z"/><path fill="#c8102e" d="M0,0V72H162V18ZM198,22V72H540V60ZM198,158V108H540V120ZM0,180V108H162V162Z"/>',
 '5':'<path fill="#ffd100" d="M0,0L225,25V155L0,180Z"/><path fill="#005eb8" d="M225,25L540,60V120L225,155Z"/>',
 '6':'<path fill="#2d2926" d="M0,0V90H540V60Z"/><path fill="#f5f5f5" d="M0,180V90H540V120Z"/>',
 '7':'<path fill="#ffd100" d="M0,0V90H540V60Z"/><path fill="#c8102e" d="M0,180V90H540V120Z"/>',
 '8':'<path fill="#c8102e" d="M198,22V158L162,162V18ZM0,72H540V108H0Z"/><path fill="#f5f5f5" d="M0,0V72H162V18ZM198,22V72H540V60ZM198,158V108H540V120ZM0,180V108H162V162Z"/>',
 '9':'<path fill="#f5f5f5" d="M0,0V90H225V25Z"/><path fill="#2d2926" d="M225,25V90H540V60Z"/><path fill="#ffd100" d="M225,155V90H540V120Z"/><path fill="#c8102e" d="M0,180V90H225V155Z"/>'};
function bandeiraSvg(l,h){ const W=44,H=32,id='sf'+(++SIN_ID); l=String(l||'').toUpperCase(); let c='', w=W, hh=H;
  if(NUMF[l]) return `<svg class="sinfl" viewBox="0 0 540 180" height="${Math.round(h*.8)}" width="${Math.round(h*.8*3)}" role="img" aria-label="Galhardete ${esc(l)}">${NUMF[l]}<path d="M0,0L540,60V120L0,180Z" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="4"/></svg>`;
  if(l==='AP'){ w=64; hh=28; const t=w/5; c=`<clipPath id="${id}"><polygon points="0,0 ${w},${hh*.36} ${w},${hh*.64} 0,${hh}"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${hh}" fill="${COR.w}"/>${[0,2,4].map(i=>`<rect x="${i*t}" width="${t}" height="${hh}" fill="${COR.r}"/>`).join('')}</g>`; }
  else if(l==='A'){ c=`<clipPath id="${id}"><polygon points="0,0 ${W},0 ${W-11},${H/2} ${W},${H} 0,${H}"/></clipPath><g clip-path="url(#${id})"><rect width="${W/2}" height="${H}" fill="${COR.w}"/><rect x="${W/2}" width="${W/2}" height="${H}" fill="${COR.b}"/></g>`; }
  else if(l==='H'){ c=`<rect width="${W/2}" height="${H}" fill="${COR.w}"/><rect x="${W/2}" width="${W/2}" height="${H}" fill="${COR.r}"/>`; }
  else if(l==='D'){ c=`<rect width="${W}" height="${H}" fill="${COR.y}"/><rect y="${H/4}" width="${W}" height="${H/2}" fill="${COR.b}"/>`; }
  else if(l==='L'){ c=`<rect width="${W}" height="${H}" fill="${COR.k}"/><rect width="${W/2}" height="${H/2}" fill="${COR.y}"/><rect x="${W/2}" y="${H/2}" width="${W/2}" height="${H/2}" fill="${COR.y}"/>`; }
  else if(l==='N'){ const cw=W/4, ch=H/4; c=`<rect width="${W}" height="${H}" fill="${COR.w}"/>`+[0,1,2,3].map(i=>[0,1,2,3].filter(j=>(i+j)%2===0).map(j=>`<rect x="${j*cw}" y="${i*ch}" width="${cw}" height="${ch}" fill="${COR.b}"/>`).join('')).join(''); }
  else if(l==='Y'){ w=32; const t=w*.2, per=w*.4; c=`<clipPath id="${id}"><rect width="${w}" height="${H}"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${H}" fill="${COR.y}"/>${[0,1,2,3,4,5].map(k=>{ const a=w*.2+k*per; return `<polygon points="${a},0 ${a+t},0 ${a+t-H},${H} ${a-H},${H}" fill="${COR.r}"/>`; }).join('')}</g>`; }
  else return '';
  return `<svg class="sinfl" viewBox="0 0 ${w} ${hh}" height="${h}" width="${Math.round(h*w/hh)}" role="img" aria-label="Bandeira ${esc(l)}">${c}${l==='AP'?`<polygon points="0,0 ${w},${hh*.36} ${w},${hh*.64} 0,${hh}" fill="none" stroke="rgba(0,0,0,.4)"/>`:l==='A'?`<polygon points="0,0 ${W},0 ${W-11},${H/2} ${W},${H} 0,${H}" fill="none" stroke="rgba(0,0,0,.4)"/>`:`<rect x=".5" y=".5" width="${w-1}" height="${hh-1}" fill="none" stroke="rgba(0,0,0,.35)"/>`}</svg>`; }
// "AP sobre H" → duas bandeiras, a primeira por cima; "Delta" → D; "Outro" → nada
function sinFlagArr(cod,h){ const L={DELTA:'D'}; return String(cod||'').split(/\s+sobre\s+/i).map(x=>{ x=x.trim().toUpperCase(); return L[x]||x; }).map(x=>bandeiraSvg(x,h)).filter(Boolean); }
function sinBandeiras(cod,h){ const sv=sinFlagArr(cod,h||34); return sv.length?`<span class="sinfls">${sv.join('')}</span>`:''; }

/* Sinais por classe. AP, N e Delta substituem-se uns aos outros dentro da mesma classe; L, Y e «Outro» somam-se. */
const sinCls=(st,x)=>{ const L=classesDe(st).map(c=>c.id), k=(x&&x.cls)||[]; return k.length?L.filter(id=>k.includes(id)):L; };
const sinNomes=ids=>ids.map(id=>(cls(id)||{}).name||id).join(', ');
const sinPara=(st,x)=>(x.cls||[]).length?sinNomes(x.cls):'Todas as classes';
const sinDeEstado=cod=>/^(Delta|AP|N)(\s|$)/.test(String(cod||''));
// sinais içados que o novo sinal (para as classes «alvo») vem substituir
const sinChoques=(st,cod,alvo)=>sinDeEstado(cod)?sinDaEtapa(st).filter(x=>!x.fim&&!x.anul&&sinDeEstado(x.cod)).map(x=>({x,com:sinCls(st,x).filter(id=>alvo.includes(id))})).filter(o=>o.com.length):[];

/* Imagem dos sinais ativos (para partilhar no WhatsApp: o texto da ligação não leva imagens) */
function sinQuebra(t,n){ const out=[]; let l=''; String(t||'').split(/\s+/).forEach(w=>{ if((l+' '+w).trim().length>n){ if(l) out.push(l); l=w; } else l=(l+' '+w).trim(); }); if(l) out.push(l); return out; }
function sinSvgImagem(st,at){ const W=720, fh=64; let y=96, corpo='';
  at.forEach(x=>{ const fl=sinFlagArr(x.cod,fh); let fy=y;
    fl.forEach(f=>{ const m=f.match(/^<svg[^>]*?height="(\d+)"[^>]*?width="(\d+)"/), hh=m?+m[1]:fh, ww=m?+m[2]:fh; corpo+=`<svg x="36" y="${fy}" width="${ww}" height="${hh}">${f}</svg>`; fy+=hh+8; });
    const altF=Math.max(fy-y,fh), pl=(x.cls||[]).length?sinQuebra('Para: '+sinNomes(x.cls),34):['Todas as classes'], tl=sinQuebra(x.text,30), tx=230, py=y+68+tl.length*34+6, hy=py+pl.length*30;
    corpo+=`<text x="${tx}" y="${y+30}" font-family="Arial,Helvetica,sans-serif" font-size="32" font-weight="700" fill="#04512b">${esc(x.cod)}</text>`+tl.map((l,i)=>`<text x="${tx}" y="${y+68+i*34}" font-family="Arial,Helvetica,sans-serif" font-size="27" fill="#111">${esc(l)}</text>`).join('')+pl.map((l,i)=>`<text x="${tx}" y="${py+i*30}" font-family="Arial,Helvetica,sans-serif" font-size="24" font-weight="700" fill="#b4540a">${esc(l)}</text>`).join('')+`<text x="${tx}" y="${hy}" font-family="Arial,Helvetica,sans-serif" font-size="22" fill="#666">Içado às ${esc(sinHora(x.at))}</text>`;
    y+=Math.max(altF,68+tl.length*34+30+pl.length*30)+26; corpo+=`<line x1="36" x2="${W-36}" y1="${y-14}" y2="${y-14}" stroke="#e5c9a0"/>`; });
  const H=y+50;
  return {W,H,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff7ec"/><rect x="3" y="3" width="${W-6}" height="${H-6}" rx="18" fill="none" stroke="#d9822b" stroke-width="6"/><text x="36" y="58" font-family="Arial,Helvetica,sans-serif" font-size="30" font-weight="700" fill="#04512b">Sinais em terra · ${esc(st.name)}</text>${corpo}<text x="36" y="${H-24}" font-family="Arial,Helvetica,sans-serif" font-size="20" fill="#666">${NOME_CAMP} · AFWP · ${esc(new Date().toLocaleDateString('pt-PT'))}</text></svg>`}; }
async function sinImagemBlob(st,at){ const {W,H,svg}=sinSvgImagem(st,at); const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  try{ const im=new Image(); await new Promise((ok,ko)=>{ im.onload=ok; im.onerror=ko; im.src=u; }); const c=document.createElement('canvas'); c.width=W*2; c.height=H*2; const g=c.getContext('2d'); g.scale(2,2); g.drawImage(im,0,0,W,H); return await new Promise(r=>c.toBlob(r,'image/png')); } finally{ URL.revokeObjectURL(u); } }
async function sinPartilharImagem(st){ const at=sinDaEtapa(st,true).filter(x=>!x.fim); if(!at.length) return;
  const txt='Sinais em terra · '+st.name+'\n'+location.href.split('#')[0]+'#sinais-'+st.id;
  try{ const blob=await sinImagemBlob(st,at.slice().reverse()), f=new File([blob],'sinais-'+st.id+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.clipboard.writeText(txt); V.msg=['ok','Mensagem com a ligação copiada: se o WhatsApp não a trouxer, cole-a na legenda da imagem.']; render(); }catch(e){} await navigator.share({files:[f],text:txt}); return; }
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=f.name; document.body.append(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },60000); V.msg=['ok','Imagem descarregada. Junte-a à mensagem no WhatsApp.']; render(); }
  catch(e){ if(e&&e.name==='AbortError') return; V.msg=['err','Não foi possível criar a imagem: '+String(e&&e.message||e)]; render(); } }
const podeSinal=st=>!!CAP.code&&!!st&&(isAdmin()||orgDe(st)||ehCR(st));
const sinDaEtapa=(st,gest)=>(S.sinais||[]).filter(x=>x.stage===st.id&&(!x.anul||(gest&&podeSinal(st)))).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
const sinHoje=x=>new Date(x.at).toDateString()===new Date().toDateString();
const sinHora=iso=>{ try{ return new Date(iso).toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return ''; } };
function cardSinais(st,gest){ const L=sinDaEtapa(st,gest), at=L.filter(x=>!x.fim), pode=!!gest&&podeSinal(st), hist=L.filter(x=>x.fim&&sinHoje(x)), f=SIN.f||{};
  const cod0=f.cod||SIN_PRE[0][0], isN=cod0==='AP sobre nº', nh=f.n||'1', codEf=isN?'AP sobre '+nh:cod0, txtDef=isN?`Regatas adiadas por ${nh} ${nh==='1'?'hora':'horas'}. Aguardar em terra.`:((SIN_PRE.find(x=>x[0]===cod0)||[])[1]||'');
  if(!at.length&&!hist.length&&!pode) return '';
  return `<div class="sinais${at.length?' ativo':''}"><h2>🚩 Sinais da CR</h2>
   ${at.length?at.map(x=>`<div class="sin"><div class="sin-fl">${sinBandeiras(x.cod,34)}<span class="sin-cod">${esc(x.cod)}</span></div><div><b>${esc(x.text||'')}</b><div class="sin-para">${esc(sinPara(st,x))}</div><div class="note" style="margin:2px 0 0">Içado às ${esc(sinHora(x.at))}${x.by?' · '+esc(x.by):''}</div></div>${pode?`<div class="sin-bt"><button class="sm ghost" data-act="sinarriar" data-id="${esc(x.id)}">Arriar</button><button class="sm ghost" data-act="sinanular" data-id="${esc(x.id)}" title="Foi engano: remove o sinal para o público">Cancelar</button></div>`:''}</div>`).join(''):'<p class="mute" style="margin:4px 0">Sem sinais em terra neste momento.</p>'}
   ${hist.length?`<details style="margin-top:6px"><summary>Histórico de hoje (${hist.length})</summary><ul class="sinhis">${hist.map(x=>`<li${x.anul?' class="sin-anul"':''}>${sinBandeiras(x.cod,16)} <b>${esc(x.cod)}</b> ${esc(x.text||'')} <span class="mute">· ${esc(sinPara(st,x))} · ${x.anul?'anulado às '+esc(sinHora(x.anul))+' (engano)':'das '+esc(sinHora(x.at))+' às '+esc(sinHora(x.fim))}</span></li>`).join('')}</ul></details>`:''}
   ${pode&&at.length?`<p style="margin:8px 0 0"><button class="sm sinwa" data-act="sinimg">Partilhar imagem no WhatsApp</button></p>`:''}
   ${pode&&etapaConfirmada(st.id)?'<p class="note" style="margin-top:8px">Etapa confirmada: já não se içam sinais. Para içar de novo, reabra a etapa em «Chegadas».</p>':''}
   ${pode&&!etapaConfirmada(st.id)?`<details style="margin-top:8px"${SIN.busy||SIN.open?' open':''}><summary>Içar um sinal</summary>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><span class="sin-prev">${sinBandeiras(codEf,30)}</span><select data-sinf="cod">${SIN_PRE.map(([c])=>`<option ${((f.cod||SIN_PRE[0][0])===c)?'selected':''}>${esc(c)}</option>`).join('')}</select>
     ${isN?`<select data-sinf="n" aria-label="Horas de adiamento">${[1,2,3,4,5,6,7,8,9].map(k=>`<option value="${k}" ${String(nh)===String(k)?'selected':''}>${k} h</option>`).join('')}</select>`:''}<input data-sinf="text" value="${esc(f.text!==undefined?f.text:txtDef)}" placeholder="Mensagem curta" maxlength="160" style="min-width:18em;flex:1">
     ${SIN.q?'':`<button class="pri" data-act="sinicar" ${SIN.busy?'disabled':''}>${SIN.busy?'A gravar…':'Içar'}</button>`}</div>
    ${formSinCls(st)}${perguntaSin(st)}
    <p class="note">Aparece logo na página da etapa, com a hora. Se o sinal tiver valor formal (alteração às IR, por exemplo), publique também no Quadro de avisos.</p></details>`:''}</div>`; }
const SIN={f:{},busy:false,q:null};
function formSinCls(st){ const L=classesDe(st), sel=(SIN.f||{}).cls||[]; if(L.length<2) return '';
  const chip=(v,nome,on)=>`<button type="button" class="chip" data-act="sincls" data-id="${esc(v)}" aria-pressed="${on}">${esc(nome)}</button>`;
  return `<div class="row sin-cls" role="group" aria-label="Classes a que o sinal se aplica"><span>Para:</span>${chip('','Todas as classes',!sel.length)}${L.map(c=>chip(c.id,c.name,sel.includes(c.id))).join('')}</div>`; }
function perguntaSin(st){ const q=SIN.q; if(!q||q.stage!==st.id) return '';
  const oque=sinChoques(st,q.cod,q.alvo).map(o=>`o ${o.x.cod} para ${sinNomes(o.com)}`).join(' e ');
  return `<div class="msg warn sin-q" role="alert"><b>Arriar ${esc(oque)}?</b><div class="row" style="margin-top:8px"><button class="pri" data-act="sinsim">Sim, arriar e içar ${esc(q.cod)}</button><button class="sm ghost" data-act="sinnao">Não, içar e manter os dois</button><button class="sm ghost" data-act="sincancela">Voltar atrás</button></div></div>`; }
async function sinIcar(st,q,tirar){ SIN.f={}; SIN.q=null; SIN.open=false; await sinCall('publicarSinal',st.id,q.cod,q.tx,q.cls,tirar); }
function secSinais(semTabs){ const ok=S.stages.filter(podeSinal); if(!ok.length) return '<div class="empty">Não tem etapas em que possa içar sinais.</div>';
  if(!ok.some(s=>s.id===V.stage)) V.stage=ok[0].id; const st=stage(V.stage);
  return `${ok.length>1&&!semTabs?stageSelect(podeSinal):''}<p class="note" style="margin:8px 0">Os sinais içados aparecem logo na página da etapa, para todos, com a bandeira e a hora.</p>${cardSinais(st,true)}<p><a href="#sinais-${esc(st.id)}">Ver como o público vê ↗</a></p>`; }
async function sinCall(fn,...a){ SIN.busy=true; render(); try{ const r=JSON.parse(await gasCall(fn,CAP.code||'',...a)); if(r.ok){ await recarregarEstado(); } else V.msg=['err',r.code==='fechada'?'A etapa está confirmada: já não aceita sinais.':r.code==='limite'?'Demasiados sinais em pouco tempo. Aguarde uns minutos.':r.code==='denied'?'Só a AFWP, o clube organizador e a Comissão de Regatas da etapa podem içar sinais.':'Não gravado ('+r.code+').']; }
  catch(e){ V.msg=['err','Não gravado: '+String(e&&e.message||e)]; } SIN.busy=false; render(); }
// Quem está na página da etapa vê os sinais a mudar sem recarregar (a cada 45 s, só com o separador visível)
setInterval(()=>{ if(document.hidden||!(V.route==='etapas'||(V.route==='clubes'&&/(^|_)sinais$/.test(V.sec||'')))||SIN.busy) return; const a=document.activeElement; if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)) return; recarregarEstado().then(()=>render()).catch(()=>{}); },45000);

/* ---------- Ecrã para a TV do secretariado (#tv-<etapa>) ---------- */
// Passa sozinho: audiências, decisões, penalizações declaradas e avisos da etapa. Atualiza os dados de minuto a minuto.
const TV={i:0,tick:null,dados:null,at:null};
function tvArrancar(){ if(TV.tick) return; TV.i=0; clearInterval(TV.ler);
  TV.tick=setInterval(()=>{ if(V.route!=='tv'){ clearInterval(TV.tick); TV.tick=null; return; } TV.i++; render(); }, 12000);
  const ler=async()=>{ if(V.route!=='tv') return; try{ await recarregarEstado(); }catch(e){} JURI.q=null; await loadQuadro(true); TV.at=new Date(); render(); };
  ler(); TV.ler=setInterval(()=>{ if(V.route!=='tv'){ clearInterval(TV.ler); return; } ler(); }, 60000); }
function viewTV(){
  // Por agora só com a sessão da AFWP (o ecrã abre num separador novo a partir da gestão, com a mesma sessão).
  if(!(CAP.code&&isAdmin())) return `<div class="tvw"><h1>Ecrã para TV</h1><p class="tvvazio">Disponível só com a sessão da AFWP. Inicie sessão em «A minha conta» e abra o ecrã a partir da gestão da Comissão de Protestos da etapa.</p><p><a class="tvbtn" href="#inicio">Voltar à página</a></p></div>`;
  const st=S.stages.find(s=>s.id===V.tvStage);
  if(!st) return `<div class="tvw"><h1>Ecrã para TV</h1><p>Escolha a etapa:</p><p>${S.stages.map(s=>`<a class="tvbtn" href="#tv-${esc(s.id)}">${esc(s.name)}</a>`).join(' ')}</p></div>`;
  tvArrancar();
  const L=((JURI.q&&JURI.q.pedidos)||[]).filter(p=>p.stage===st.id), A=L.filter(p=>pedGrupo(p.tipo)==='a');
  const ord=p=>audOrd(p,(JURI.q&&JURI.q.pedidos)||[]), velas=p=>esc(p.por?PED_COM[p.por]||p.por:p.de)+((p.contra||[]).length||p.contraCom?' × '+esc([...(p.contra||[]),...(p.contraCom?[PED_COM[p.contraCom]]:[])].join(', ')):'');
  const aud=A.filter(p=>p.estado==='recebido'||p.estado==='agendado').sort((a,b)=>ord(a).localeCompare(ord(b))||a.n-b.n);
  const dec=A.filter(p=>['decidido','retirado','invalido'].includes(p.estado)).sort((a,b)=>b.n-a.n);
  const pen=L.filter(p=>pedGrupo(p.tipo)==='p'&&p.estado!=='invalido').sort((a,b)=>b.n-a.n);
  const avs=sortedNotices(n=>n.stage===st.id).slice(0,4);
  const tab=(cab,rows)=>`<table class="tvt"><thead><tr>${cab.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
  const POR=8, pag=(tit,arr,fn,cab)=>{ const n=Math.max(1,Math.ceil(arr.length/POR)); return [...Array(n)].map((_,k)=>({tit:tit+(n>1?` (${k+1}/${n})`:''),html:arr.length?tab(cab,arr.slice(k*POR,k*POR+POR).map(fn)):'<p class="tvvazio">Nada por agora.</p>'})); };
  const slides=[
    ...pag('Audiências da Comissão de Protestos',aud,p=>`<tr><td class="tvn">${p.n}</td><td>${esc(PED_TIPO[p.tipo]||p.tipo)}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${velas(p)}</td><td class="tvh">${p.aud&&(p.aud.hora||p.aud.apos)?`${p.aud.dia===hojeISO()?'Hoje':esc(fmtDia(p.aud.dia))} ${esc(audH(p.aud))}`:'a marcar'}${p.aud&&p.aud.local?`<div class="tvl">${esc(p.aud.local)}</div>`:''}</td></tr>`,['N.º','Pedido','Classe · regata','Velas','Audiência']),
    ...pag('Decisões da Comissão de Protestos',dec,p=>`<tr><td class="tvn">${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${velas(p)}</td><td><b>${esc(p.dec||PED_EST[p.estado]||p.estado)}</b></td></tr>`,['N.º','Classe · regata','Velas','Decisão'])];
  const otwT=((JURI.q&&JURI.q.otw)||[]), otwL=otwT.filter(x=>x.stage===st.id).sort((a,b)=>otwKey(b).localeCompare(otwKey(a)));
  if(otwL.length) slides.push(...pag('Penalizações na água (Apêndice P)',otwL,x=>{ const n=otwOrd(otwT,x); return `<tr><td>${x.dia===hojeISO()?'Hoje':esc(fmtDia(x.dia))} ${esc(x.hora||'')}</td><td>${esc(cls(x.cls)?.name||x.cls||'')}${x.race?' · '+esc(x.race):''}</td><td class="tvn">${esc(x.sail)}</td><td>${esc(x.regra||'42')}</td><td class="tvh"${n>=2?' style="color:#f87171"':''}>${ordTxt(n)}</td></tr>`; },['Quando','Classe · regata','Vela','Regra','Penalização']));
  { const sa=sinDaEtapa(st).filter(x=>!x.fim); if(sa.length) slides.unshift({tit:'Sinais em terra',html:sa.map(x=>`<div class="tvav"><div class="tvl">Içado às ${esc(sinHora(x.at))} · ${esc(sinPara(st,x))}</div>${sinBandeiras(x.cod,110)}<div><b style="font-size:1.6em">${esc(x.cod)}</b> · ${esc(x.text||'')}</div></div>`).join('')}); }
  if(pen.length) slides.push(...pag('Penalizações declaradas',pen,p=>`<tr><td class="tvn">${p.n}</td><td>${esc(cls(p.cls)?.name||p.cls)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.de)}</td><td>${esc(PED_PEN[p.pen]||'')}</td></tr>`,['N.º','Classe · regata','Vela','Penalização']));
  if(avs.length) slides.push({tit:'Quadro de avisos',html:avs.map(n=>`<div class="tvav"><div class="tvl">${esc(new Date(n.at).toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))}</div><b>${esc(n.title)}</b>${n.text?`<div style="white-space:pre-wrap">${esc(n.text)}</div>`:''}</div>`).join('')});
  const s=slides[TV.i%slides.length], prz=prazosHoje(JURI.q&&JURI.q.prazos,st.id), prazo=prz.length?prz.map(x=>(prz.length>1||x.txt!=='todas as classes'?x.txt+' ':'')+x.h).join(' · '):'';
  return `<div class="tvw"><div class="tvtop"><div><div class="tvl">${NOME_CAMP} ${esc(S.season)} · ${esc(st.name)}</div><h1>${s.tit}</h1></div>
   <div class="tvclock">${new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'})}${prazo?`<div class="tvl">Hora limite para protestos: ${esc(prazo)}</div>`:''}</div></div>
   ${JURI.q?s.html:'<p class="tvvazio">A carregar…</p>'}
   <div class="tvfoot">${slides.map((_,k)=>`<span class="${k===TV.i%slides.length?'on':''}"></span>`).join('')}<span class="tvl" style="margin-left:auto">${TV.at?'Atualizado às '+TV.at.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}):''}</span></div></div>`; }
const TV_CSS=`body.tv{background:#06190f;color:#e8f3ec;overflow:hidden}.tvw{box-sizing:border-box;min-height:100vh;padding:3vh 4vw;display:flex;flex-direction:column;font-size:2.4vh}
 .tvtop{display:flex;justify-content:space-between;align-items:flex-start;gap:2vw;margin-bottom:2vh}.tvw h1{font-size:6vh;margin:.5vh 0;line-height:1.1}.tvl{color:#a3bbad;font-size:2.2vh}
 .tvclock{font-size:6vh;font-weight:700;text-align:right}.tvt{width:100%;border-collapse:collapse;font-size:3.1vh}.tvt th{background:#0c2a1a;color:#a3bbad;text-align:left;padding:1vh 1vw;font-size:2.3vh;position:static}
 .tvt td{padding:1.3vh 1vw;border-bottom:1px solid #1d4530;vertical-align:top}.tvn{font-weight:700;color:#f4c20d;width:5vw}.tvh{font-weight:700;white-space:nowrap}
 .tvav{background:#0c2a1a;border-radius:1vh;padding:1.6vh 1.6vw;margin-bottom:1.6vh;font-size:3vh}.tvvazio{font-size:3.4vh;color:#a3bbad;margin-top:6vh}
 .tvfoot{margin-top:auto;display:flex;gap:.8vw;align-items:center;padding-top:2vh}.tvfoot span:not(.tvl){width:1.4vh;height:1.4vh;border-radius:50%;background:#1d4530}.tvfoot span.on{background:#f4c20d}
 .tvbtn{display:inline-block;margin:.6vh;padding:1.4vh 2vw;border-radius:1vh;background:#0c2a1a;color:#e8f3ec;text-decoration:none;font-size:3vh}`;
/* Prazo manual por classe, com «Todas as classes» na 1.ª linha e o botão «Aplicar a todas». */
function formPrazos(st,pp){ const dia=V.przDia||hojeISO(), CL=classesDe(st);
  const hr=(id,val)=>`<input type="time" data-prz="${esc(id)}" value="${esc(val||'')}">`;
  return `<div class="prazos-ed" style="margin-top:10px"><div class="row"><label class="fld"><span>Dia</span><input type="date" id="przDia" value="${esc(dia)}"></label><button class="sm ghost" type="button" data-act="przver">Ver este dia</button></div>
   <div class="scroll"><table><thead><tr><th>Classe</th><th>Hora limite (manual)</th><th>Automático</th></tr></thead><tbody>
   <tr><td><b>Todas as classes</b></td><td>${hr('*',pp[dia])} <button class="sm" type="button" data-act="przaplicar">Aplicar a todas</button></td><td class="mute">—</td></tr>
   ${CL.map(c=>`<tr><td>${esc(c.name)}</td><td>${hr(c.id,pp[dia+'|'+c.id])}</td><td class="mute">${esc(prazoAuto(st.id,c.id,dia)||'sem hora do último barco')}</td></tr>`).join('')}
   </tbody></table></div>
   <div class="row" style="margin-top:8px"><button class="sm" type="button" data-act="przsave">Gravar prazos</button><span class="mute">Hora vazia = usa o automático.</span></div></div>`; }
async function prazoGravar(){ const dia=($('#przDia')||{}).value||'', hora=(document.querySelector('[data-prz="*"]')||{}).value||''; const mapa={};
  document.querySelectorAll('[data-prz]').forEach(x=>{ if(x.dataset.prz!=='*') mapa[x.dataset.prz]=x.value||''; });
  try{ const r=JSON.parse(await gasCall('gravarPrazo',CAP.code||'',V.stage,dia,hora,mapa)); if(r.ok){ V.przDia=dia; JURI.full.prazos=r.prazos; JURI.q=null; V.msg=['ok','Prazos gravados.']; } else V.msg=['err','Prazo não gravado ('+r.code+').']; }
  catch(e){ V.msg=['err','Prazo não gravado: '+String(e&&e.message||e)]; } render(); }
document.addEventListener('input', ev=>{ const t=ev.target;
  if(t.dataset&&(t.dataset.pfb||t.dataset.pob)){ const of_=!!t.dataset.pob, f=of_?(JURI.of=JURI.of||{}):JURI.form, i=+(of_?t.dataset.pob:t.dataset.pfb);
    f.barcos=pedLinhas(f).map(b=>({...b})); const x=f.barcos[i], k=t.dataset.k; if(x[k]===t.value) return; x[k]=t.value;
    if(k==='q'){ const sel=t.parentElement.querySelector('[data-k="ent"]'); if(sel) sel.innerHTML=barcosOpc(x.cls||f.cls||'',x); return; }
    if(k==='cls'){ x.q=''; if(x.ent!=='__m'){ x.ent=''; x.sail=''; } render(); }
    if(k==='ent'){ const e=(S.entries[x.cls||f.cls]||[]).find(e=>e.id===t.value); x.sail=e?e.sail:''; render(); }
    return; }
  if(t.dataset&&t.dataset.pf){ JURI.form[t.dataset.pf]=t.value; if(t.dataset.pf==='_eu'){ ['cls','sail','ld','nome','_acls'].forEach(k=>delete JURI.form[k]); }
    if(t.dataset.pf==='tipo'||t.dataset.pf==='cls'||t.dataset.pf==='_eu'||t.dataset.pf==='_por') render(); return; }
  if(t.dataset&&t.dataset.ed&&V.editor){ V.editor[t.dataset.ed]=t.value; return; }
  if(t.dataset&&t.dataset.sinf){ SIN.f=SIN.f||{}; if(t.dataset.sinf==='cod'){ SIN.f={cod:t.value,cls:(SIN.f||{}).cls}; SIN.q=null; SIN.open=true; render(); } else if(t.dataset.sinf==='n'){ SIN.f={cod:'AP sobre nº',n:t.value,cls:(SIN.f||{}).cls}; SIN.q=null; SIN.open=true; render(); } else SIN.f.text=t.value; return; }
  if(t.dataset&&t.dataset.docf){ JURI.docf=JURI.docf||{}; JURI.docf[t.dataset.docf]=t.value; return; }
  if(t.dataset&&t.dataset.otw){ JURI.otwf=JURI.otwf||{}; const k=t.dataset.otw; JURI.otwf[k]=t.value; if(k==='cumpriu'||k==='sail'){ delete JURI.otwf.code; const c=document.querySelector('[data-otw="code"]'); if(c) c.value=otwSugere(otwNOrd(JURI.otwf),JURI.otwf.cumpriu); } return; }
  if(t.dataset&&t.dataset.po){ JURI.of=JURI.of||{}; JURI.of[t.dataset.po]=t.value; if(t.dataset.po==='cls') render(); return; }
  if(t.dataset&&(t.dataset.cf==='velas'||t.dataset.cf==='texto')){ JURI.cf[t.dataset.cf]=t.value; return; }
  if(t.dataset&&t.dataset.ped){ const id=t.dataset.ped; (JURI.edit[id]=JURI.edit[id]||{})[t.dataset.f]=t.value; rascAgendar(id); } });
function cartaoEtapa(s){ const ct=cartazBt(s); return `<div class="stagecx${ct?' tem':''}">${ct}<a class="stage" href="#etapas" data-gostage="${s.id}"><b>${pontua(s)?nEtapa(s)+'. ':''}${esc(s.name)}</b>
   <div class="meta">${esc(orgTxt(s)||'Clube a definir')}</div><div class="meta">${esc(s.dates||'Datas a definir')}</div>${(L=>L.length?`<div class="clsl">${L.map(([t,n])=>`<div><span>${t}:</span> ${esc(n)}</div>`).join('')}</div>`:'')(clsEtapaTxt(s))}
   <div class="row" style="margin-top:6px"><span class="badge ${stageStatus(s)}">${esc(stageStatusTxt(s))}</span>${s.prova?'<span class="badge b-par">Outra prova</span>':''}</div><span class="go">${S.races.some(r=>r.stage===s.id)?'Ver classificações →':s.prova?'Ver prova →':'Ver etapa →'}</span></a>${fotosBt(s,'fotoslk','Fotos')}</div>`; }
function viewInicio(){
  return `<section class="hero band"><div class="wrap"><h1>${NOME_CAMP} ${esc(S.season)}</h1>
   <p>Classificações publicadas no fim de cada regata, primeiro como provisórias e confirmadas no fim do dia.</p>
   <div class="inimapa"><div class="mapa" id="mapa"></div><div><h2>Calendário</h2><div class="stages">${S.stages.filter(s=>!s.prova).map(cartaoEtapa).join('')}</div></div></div></div></section>${noticeBand()}
  ${S.stages.some(s=>s.prova)?`<section class="band"><div class="wrap">`:''}${S.stages.some(s=>s.prova)?`<h2 style="margin:0">Outras provas</h2><div class="stages outras" style="margin-top:10px">${S.stages.filter(s=>s.prova).map(cartaoEtapa).join('')}</div></div></section>`:''}`;
}
function descTxt(list,un='regatas'){ const f=list.findIndex(x=>x>0); if(f<0) return 'sem descartes';
  return `1 descarte a partir de ${f+1} ${un}`; }
/* O ranking conta regatas na vela ligeira e provas nos cruzeiros */
const UN_RK = MOD==='cru'?'provas':'regatas';
function clsTabs(cur, attr='data-cls', list=clsCampeonato()){ return `<div class="tabs" role="group" aria-label="Classe">${list.map(c=>`<button class="tab" ${attr}="${c.id}" aria-pressed="${c.id===cur}">${esc(c.name)}</button>`).join('')}</div>`; }
function catChips(clsId,st){ if(cruDe(clsId)) return CRU.chips(V.cat,false); const L=catsFrota(clsId,st); if(V.cat&&!L.includes(V.cat)) V.cat=''; if(!L.length) return ''; return `<div class="tabs" role="group" aria-label="Categoria"><button class="chip" data-cat="" aria-pressed="${!V.cat}">Geral</button>${L.map(k=>`<button class="chip" data-cat="${k}" title="${esc(CAT_TXT[k]||'')}" aria-pressed="${V.cat===k}">${esc(catNome(k))}</button>`).join('')}</div>`; }
/* Categorias por idade: contam os anos que o atleta faz no ano em que a etapa se realiza.
   No ranking conta o ano da etapa mais recente. Sem ano de nascimento, usa as categorias marcadas à mão. */
/* Idade = ano da etapa − ano de nascimento. Cada atleta fica numa só categoria de idade: até aos 39, a mais nova das que a classe
   tem marcadas e em que cabe; dos 40 em diante, a mais velha. Assim, sem «Super Legend», o «Legend» não tem limite. */
const AGE_CATS={'Sub 13':{max:12},'Sub 15':{max:14},'Sub 17':{max:16},'Sub 19':{max:18},'Sénior':{max:39},'Master':{min:40,max:49},'Grand Master':{min:50,max:59},'Legend':{min:60},'Super Legend':{min:70}};
/* Leves e pesados: média dos pesos dos homens da classe em cada etapa. Os quilos são privados (servidor); S.pesos só tem L ou P. */
const PESO_CATS=['Leves','Pesados'];
const CAT_TXT={FEM:'Feminino, acumula com a idade','Sub 13':'até aos 12 anos','Sub 15':'até aos 14 anos','Sub 17':'Júnior, até aos 16 anos','Sub 19':'Youth, até aos 18 anos','Sénior':'menos de 40 anos','Master':'40 a 49 anos','Grand Master':'50 a 59 anos','Legend':'60 anos ou mais','Super Legend':'70 anos ou mais','Leves':'homens abaixo da média dos pesos','Pesados':'homens na média dos pesos ou acima'};
const catIdade=(tem,a)=>{ const L=Object.keys(AGE_CATS).filter(k=>tem.includes(k)), R=AGE_CATS;
  return a<40?L.find(k=>R[k].min==null&&a<=R[k].max)||'':L.reverse().find(k=>R[k].min!=null&&a>=R[k].min&&(R[k].max==null||a<=R[k].max))||''; };
/* O que se propõe numa classe ainda sem categorias */
const catsProposta=c=>{ const n=norm(c&&c.name); if(/techno/.test(n)) return ['FEM','Sub 13','Sub 15','Sub 17'];
  const b=['FEM','Sub 17','Sub 19','Sénior','Master','Grand Master','Legend']; return /windsurfer|raceboard/.test(n)?[...b,'Super Legend',...PESO_CATS]:b; };
const yearIn = t => { const m=String(t||'').match(/(20\d\d)/); return m?+m[1]:null; };
function stageYear(st){ if(!st) return null; const i=S.stages.indexOf(st);
  for(let k=i;k>=0;k--){ const y=yearIn(S.stages[k].dates); if(y) return y; }
  for(let k=i+1;k<S.stages.length;k++){ const y=yearIn(S.stages[k].dates); if(y) return y; }
  return +String(S.season).slice(0,4)||new Date().getFullYear(); }
function entCats(clsId,e,year,stId){ const tem=cls(clsId)?.cats||[], c=(e.cats||[]).filter(k=>!PESO_CATS.includes(k)), by=birthYear(e.birth), out=by&&year?c.filter(k=>!AGE_CATS[k]):c.slice();
  if(by&&year){ const k=catIdade(tem,year-by); if(k) out.push(k); }
  const p=stId&&((S.pesos||{})[stId]||{})[e.id]; if(p&&tem.includes('Leves')&&!c.includes('FEM')) out.push(PESO_CATS[p==='P'?1:0]);
  return out; }
/* Idade por classe (inscrição): idade = ano da etapa − ano de nascimento. A AFWP define a idade máxima em «Classes e categorias»;
   sem valor gravado: sem limite. Igual no servidor (idadeOk_ / idadeNovas_).
   Inscreve-se quem ainda cabe na classe numa etapa deste ano ou seguinte; nas etapas em que já passou da idade fica «fora de idade». */
const idadeMax = c => { if(!c) return 0; if(c.idadeMax!=null&&c.idadeMax!=='') return +c.idadeMax||0; return 0; };
const anoMinIdade = () => { const h=new Date().getFullYear(), A=S.stages.map(st=>stageYear(st)).filter(a=>a>=h); return A.length?Math.min(...A):h; };
const idadeOk = (c,nasc) => { const m=idadeMax(c), a=birthYear(nasc); return !m||!a||anoMinIdade()-a<=m; };
const foraIdadeSt = (st,clsId,e) => { const m=idadeMax(cls(clsId)), a=birthYear(e&&e.birth); return !!(st&&m&&a&&stageYear(st)-a>m); };
let IDX=null, IDXsrc=null;
function entIdx(eid){ if(IDXsrc!==S.entries||!IDX||!IDX[eid]){ IDX={}; IDXsrc=S.entries; Object.keys(S.entries||{}).forEach(c=>(S.entries[c]||[]).forEach(e=>{ if(e&&e.id) IDX[e.id]=[c,e]; })); } return IDX[eid]; }
const foraIdade = (stId,eid) => { const x=entIdx(eid); return !!x&&foraIdadeSt(stage(stId),x[0],x[1]); };
const foraDesde = (clsId,e) => { const c=cls(clsId); return c?stagesDaCls(c).find(st=>foraIdadeSt(st,clsId,e))||null:null; };
function idadeAviso(clsId,e){ const st=foraDesde(clsId,e); if(!st) return ''; const c=cls(clsId), primeira=stagesDaCls(c)[0]===st;
  return `<div><span class="badge" style="background:#fef3c7;color:#92400e" title="${esc(c.name)}: até aos ${idadeMax(c)} anos, contados no ano da etapa">⚠ ${primeira?'idade acima do limite da classe':'fora de idade a partir de '+esc(nomeCurto(st.name))+': inscrever na classe seguinte'}</span></div>`; }
const limitesTxt = () => clsCampeonato().filter(c=>idadeMax(c)).map(c=>`${c.name}: até aos ${idadeMax(c)} anos`).join('; ');
/* Inscritos novos (ou com o ano de nascimento mudado) que não cabem na classe: os nomes, para não gravar */
function idadeNovas(antes,novo){ const A={}, out=[], cl={}; [...(antes.classes||[]),...(novo.classes||[])].forEach(c=>{ if(c&&c.id) cl[c.id]=c; });
  Object.keys(antes.entries||{}).forEach(c=>(antes.entries[c]||[]).forEach(e=>{ if(e&&e.id) A[c+'|'+e.id]=e; }));
  Object.keys(novo.entries||{}).forEach(c=>(novo.entries[c]||[]).forEach(e=>{ if(!e||!e.id) return; const a=A[c+'|'+e.id]; if(a&&String(a.birth||'')===String(e.birth||'')) return;
    if(!idadeOk(cl[c],e.birth)) out.push(e.name||e.sail||e.id); }));
  return out; }
const idadeMsg = n => `Não foi gravado: pela idade, ${n.slice(0,5).join(', ')}${n.length>5?' e outros':''} não ${n.length>1?'podem':'pode'} ficar nessa classe (${limitesTxt()}, contados no ano da etapa). Mude a classe ou corrija o ano de nascimento.`;
const tableYear = T => stageYear(stage(T.races[T.races.length-1]?.stage));
const refYear = () => { const done=S.stages.filter(st=>S.races.some(r=>r.stage===st.id)); return stageYear(done[done.length-1]||S.stages[0])||new Date().getFullYear(); };
function resultTable(clsId, T, labelFn){
  if(cruDe(clsId)) return CRU.tabela(T,labelFn);
  let rows=T.rows; const ent=id=>entryById(clsId,id), yr=tableYear(T), one=T.races.every(r=>r.stage===T.races[0]?.stage)?T.races[0]?.stage:null, junta=(T.frota||[]).length>1, ecats=id=>{ const k=clsDoAtleta(clsId,id), L=entCats(k,ent(id),yr,one); return junta?['@'+k,...L]:L; }, vis=id=>ecats(id).filter(k=>k[0]!=='@').join(' · ');
  if(V.cat) rows=rows.filter(r=>ecats(r.id).includes(V.cat));
  if(!rows.length) return '<div class="empty">Ninguém nesta categoria.</div>';
  const heads=T.races.map(r=>`<th class="n" title="${esc(stage(r.stage)?.name)}${r.prova?'':' · regata '+r.n}${r.ld?' · longa distância'+(r.meia?', conta como 2':''):''}${r.status!=='confirmada'?' · provisória':''}">${esc(labelFn(r))}${r.status!=='confirmada'?'*':''}</th>`).join('');
  return `<div class="scroll"><table><thead><tr><th class="n">${V.cat?'Cat.':'Pos.'}</th>${V.cat?'<th class="n">Geral</th>':''}<th class="stick">Atleta</th><th>Vela</th>${junta?'<th>Classe</th>':''}<th>Clube</th><th>Cat.</th>${heads}<th class="n">Total</th><th class="n">Líq.</th></tr></thead><tbody>
   ${rows.map((r,i)=>{ const e=ent(r.id); return `<tr class="${r.rank<=3&&!V.cat?'top3':''}"><td class="n pos">${V.cat?i+1:r.rank}</td>${V.cat?`<td class="n">${r.rank}</td>`:''}<td class="stick big">${esc(e.name)}</td><td>${esc(sailAt(e,one))}</td>${junta?`<td>${esc(cls(clsDoAtleta(clsId,r.id)).name)}</td>`:''}<td>${esc(e.club)}</td><td>${esc(vis(r.id))}</td>
     ${r.pts.map((p,k)=>`<td class="r ${r.disc[k]?'d':''}">${r.disc[k]?'('+fmt(p)+')':fmt(p)}${r.codes[k]?`<span class="c">${esc(r.codes[k])}</span>`:''}${r.vlt&&r.vlt[k]!=null?`<span class="c">${r.vlt[k]}v</span>`:''}</td>`).join('')}<td class="n">${fmt(r.total)}</td><td class="n big">${fmt(r.nett)}</td></tr>`; }).join('')}
   </tbody></table></div>${rows.some(r=>(r.vlt||[]).some(v=>v!=null))?'<p class="note">1v, 2v…: voltas completas de quem fez menos voltas do que a regata tinha. Fica atrás de quem fez mais.</p>':''}`;
}


/* ---------- Exportar para o Sailwave (.blw) — só com sessão ----------
   O cabeçalho (configuração do Sailwave, códigos, colunas) vem de sailwave-modelo.blw, copiado dos ficheiros 2025/26.
   Atletas, regatas e resultados saem da página, já pontuados; o Sailwave recalcula ao abrir e deve dar o mesmo. */
let SW_MODELO=null;
function swModelo(){ if(!SW_MODELO) SW_MODELO=fetch('sailwave-modelo.blw',{cache:'no-store'}).then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.text(); }).catch(e=>{ SW_MODELO=null; throw e; }); return SW_MODELO; }
const swq=v=>'"'+String(v==null?'':v).replace(/"/g,"'").replace(/[\r\n]+/g,' ')+'"', swl=(k,v,c='',r='')=>[k,v,c,r].map(swq).join(',');
const swn=x=>x==null?'0':String(Math.round(x*10)/10);
/* Quem pode descarregar: a AFWP tudo (etapas e ranking); cada clube só as etapas que organiza. */
const podeBlw=o=>!!CAP.code&&(isAdmin()||(!!o.stage&&V.role==='club'&&ehOrg(stage(o.stage),V.club)));
function blwBtn(o){ if(MOD==='cru'||!podeBlw(o)) return ''; return `<button class="sm ghost" data-act="blw" data-bcls="${esc(o.cls)}" data-bstage="${esc(o.stage||'')}" data-bpar="${o.par?1:''}" type="button" title="Ficheiro para abrir no Sailwave">Sailwave (.blw)</button>`; }
async function blwTexto(clsId,stId,par){
  const T=etapaTable(clsId,stId); if(!T) return null;
  const c=cls(clsId), st=stId?stage(stId):null, si=st?nEtapa(st):0, yr=tableYear(T), prov=T.races.some(r=>r.status!=='confirmada');
  const ent=id=>entryById(clsId,id), lbl=r=>stId?rotR(r)+(r.ld?' LD':''):raceLabel(r), junta=T.frota.length>1;
  const ev=stId?(pontua(st)?`WINDSURF NACIONAL ${S.season} · ETAPA ${si} · ${st.name.toUpperCase()}`:`${st.name.toUpperCase()} · ${S.season}`):'';
  const tit=(prov?'CLASSIFICAÇÕES PROVISÓRIAS':'CLASSIFICAÇÕES')+(stId?'':` APÓS ${new Set(T.races.map(r=>r.stage)).size} ETAPAS`);
  // lugares de chegada (como o motor: por ordem, empates com a mesma posição; SCP/ZFP contam o lugar)
  const ids=new Set(T.rows.map(r=>r.id)), chegada=T.races.map(r=>{ const m={}; ordemChegada((r.results||[]).filter(x=>ids.has(x.e)),r.vt).forEach(f=>{ if(!(f.x.e in m)) m[f.x.e]=f.lugar; }); return m; });
  // SCP/ZFP: passam como penalização fixa em pontos (código SCP2_4 = +2,4 pontos), já calculada pela página com os barcos da etapa;
  // no ranking o Sailwave usaria os atletas de todas as etapas e daria outro número.
  const pens=new Map();
  const comps=[], res=[];
  T.rows.forEach((t,i)=>{ const e=ent(t.id), cid=String(i+1), cats=entCats(clsDoAtleta(clsId,t.id),e,yr,stId);
    comps.push(swl('comptotal',swn(t.total),cid), swl('compnett',swn(t.nett),cid), swl('comprank',t.rank,cid), swl('compsailno',sailAt(e,stId),cid));
    if(String(e.ld||'').trim()) comps.push(swl('compaltsailno',lxDe(e.ld)?ldV(e.ld).replace(' (licença por conferir)',''):String(e.ld).trim(),cid));
    if(junta) comps.push(swl('compclass',cls(clsDoAtleta(clsId,t.id)).name,cid));
    comps.push(swl('compclub',e.club,cid)); if(cats.length) comps.push(swl('compdivision',cats.join(' / '),cid));
    comps.push(swl('compexclude','0',cid), swl('compalias','0',cid), swl('compmedicalflag','0',cid), swl('comphelmname',e.name,cid), swl('comphigh','0',cid));
    T.races.forEach((r,k)=>{ const rid=String(k+1), p=t.pts[k], cd=t.codes[k]||'', rp=T.rows.filter(o=>o.pts[k]<p-1e-9).length+1, ch=chegada[k][t.id];
      let code=cd; if(FIN_CODES.has(cd)&&ch){ const pen=Math.max(0,Math.round((p-ch)*10)/10); code=cd+String(pen).replace('.','_'); pens.set(code,pen); }
      if(code) res.push(swl('rcod',code,cid,rid));
      res.push(swl('rpts',swn(p),cid,rid), swl('rpos',rp,cid,rid), swl('rdisc',t.disc[k]?'1':'0',cid,rid));
      if(ch&&(!cd||FIN_CODES.has(cd))) res.push(swl('rrecpos',ch,cid,rid));
      res.push(swl('rrestyp',cd?'3':'1',cid,rid), swl('srat','0',cid,rid), swl('rrset','0',cid,rid)); }); });
  const races=[]; T.races.forEach((r,k)=>{ const rid=String(k+1); races.push(swl('racerank',k+1,'',rid), swl('racesailed','1','',rid), swl('racename',lbl(r),'',rid), swl('racestart','||Place|Start 1|||0||0|0||||1','',rid)); });
  const subs={serevent:ev, servenue:nomeFrota(st,clsId), sertitle:tit, scrdiscardlist:descDe(st).join(',')};
  const head=[]; (await swModelo()).split(/\r?\n/).forEach(l=>{ if(!l.trim()) return; const m=l.match(/^"([^"]*)","([^"]*)","([^"]*)","([^"]*)"$/);
    if(m&&m[1] in subs) head.push(swl(m[1],subs[m[1]],m[3],m[4])); else head.push(junta&&m&&/^1\|Class\|/.test(m[2])?swl(m[1],'1|Class|9|Yes|Yes|70|CLASSE|',m[3],m[4]):l);
    if(m&&m[1]==='scrcode'&&/^DPI1\|/.test(m[2])) [...pens.keys()].sort().forEach(cd=>{ const n=pens.get(cd), z=/^ZFP/.test(cd), pr=/^PRP/.test(cd);
      head.push(swl('scrcode',m[2].replace(/^DPI1\|[^|]*\|[^|]*\|/,`${cd}|Fixed penalty|${n}|`).replace(/\|[^|]*$/,`|${z?'20% penalty under rule 30.2':pr?'Post-race penalty':'Scoring penalty under rule 44.3'} (+${n} pontos)`),m[3],m[4])); }); });
  const nome=(stId?`${nomeEtapa(st)} ${nomeFrota(st,clsId)}`.replace(' · ',' '):'').replace(/[\\/:*?"<>|]+/g,'-')+'.blw';
  return {nome, txt:[...head,...comps,...races,...res].join('\r\n')+'\r\n'}; }
/* Histórico → Sailwave: os pontos de cada regata ficam fixos (como foram publicados); códigos passam a «pontos à mão». */
async function blwHistTexto(hi,cid){
  const H=S.history&&S.history[hi], c=H&&H.classes.find(x=>x.id===cid); if(!c) return null;
  const parse=v=>{ if(Array.isArray(v)) return {p:parseFloat(String(v[0]).replace(',','.'))||0,code:v[1]||'',d:!!v[2]}; v=String(v||'').trim(); const d=v[0]==='('; const t=d?v.slice(1,-1):v, i=t.indexOf(' '); const p=parseFloat((i<0?t:t.slice(0,i)).replace(',','.'))||0; return {p,code:i<0?'':t.slice(i+1).trim(),d}; };
  const kDisc=(()=>{ const m={}; c.rows.forEach(r=>{ const k=r.r.filter(v=>String(v).startsWith('(')).length; m[k]=(m[k]||0)+1; }); return +Object.keys(m).sort((a,b)=>m[b]-m[a])[0]||0; })();
  const M=c.races.length, codes=new Set(), comps=[], res=[];
  c.rows.forEach((t,i)=>{ const cid2=String(i+1), [helm,crew]=String(t.name).split(' / ');
    comps.push(swl('comptotal',t.total,cid2), swl('compnett',t.nett,cid2), swl('comprank',t.rank,cid2), swl('compsailno',t.sail,cid2), swl('compclub',t.club,cid2));
    if((t.cats||[]).length) comps.push(swl('compdivision',t.cats.join(' / '),cid2));
    comps.push(swl('compexclude','0',cid2), swl('compalias','0',cid2), swl('compmedicalflag','0',cid2), swl('comphelmname',helm,cid2));
    if(crew) comps.push(swl('compcrewname',crew,cid2));
    comps.push(swl('comphigh','0',cid2));
    t.r.forEach((v,k)=>{ const rid=String(k+1), x=parse(v), rp=c.rows.filter(o=>parse(o.r[k]).p<x.p-1e-9).length+1;
      if(x.code){ codes.add(x.code); res.push(swl('rcod',x.code,cid2,rid)); }
      res.push(swl('rpts',swn(x.p),cid2,rid), swl('rpos',rp,cid2,rid), swl('rdisc',x.d?'1':'0',cid2,rid));
      if(!x.code) res.push(swl('rrecpos',Math.round(x.p),cid2,rid));
      res.push(swl('rrestyp',x.code?'3':'1',cid2,rid), swl('srat','0',cid2,rid), swl('rrset','1',cid2,rid)); }); });
  const races=[]; c.races.forEach((r,k)=>{ const rid=String(k+1); races.push(swl('racerank',k+1,'',rid), swl('racesailed','1','',rid), swl('racename',r,'',rid), swl('racestart','||Place|Start 1|||0||0|0||||1','',rid)); });
  const subs={serevent:`WINDSURF NACIONAL ${H.season} · CLASSIFICAÇÃO FINAL`, servenue:c.name, sertitle:'CLASSIFICAÇÃO FINAL (HISTÓRICO)', scrdiscardlist:[...Array(M)].map((_,i)=>i===M-1?kDisc:0).join(',')};
  const head=[], vistos=new Set(); (await swModelo()).split(/\r?\n/).forEach(l=>{ if(!l.trim()) return; const m=l.match(/^"([^"]*)","([^"]*)","([^"]*)","([^"]*)"$/);
    if(m&&m[1] in subs){ head.push(swl(m[1],subs[m[1]],m[3],m[4])); return; }
    if(m&&m[1]==='scrcode'){ const cd=m[2].split('|')[0]; if(codes.has(cd)){ vistos.add(cd); head.push(swl('scrcode',m[2].replace(/^([^|]*)\|[^|]*\|[^|]*\|/,'$1|Set points by hand||'),m[3],m[4])); return; } }
    head.push(l); });
  [...codes].filter(cd=>!vistos.has(cd)).forEach(cd=>head.push(swl('scrcode',`${cd}|Set points by hand||Yes|Yes|||spare|spare|spare|spare|Yes|Yes|Yes|8||${cd}`,'8','')));
  return {nome:`Histórico ${H.season} ${c.name}`.replace(/[\\/:*?"<>|]+/g,'-')+'.blw', txt:[...head,...comps,...races,...res].join('\r\n')+'\r\n'}; }
function blwDescarregar(f){ if(!f) return; const txt=f.txt, b=new Uint8Array(txt.length);
  for(let i=0;i<txt.length;i++){ const ch=txt.charCodeAt(i); b[i]=ch<256?ch:63; }
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([b],{type:'application/octet-stream'})); a.download=f.nome; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },2000); }
async function exportBlw(clsId,stId,par){
  const f=await blwTexto(clsId,stId,par); if(!f) return; const txt=f.txt, nome=f.nome, b=new Uint8Array(txt.length);
  for(let i=0;i<txt.length;i++){ const ch=txt.charCodeAt(i); b[i]=ch<256?ch:63; }   // o Sailwave lê ISO-8859-1
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([b],{type:'application/octet-stream'})); a.download=nome; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },2000); }

/* ---------- PDF ---------- */
function pdfBtn(meta){ V.pdf=meta; if(meta.antigo) return `<button class="sm pdfbtn" data-act="pdfhist" type="button">Descarregar PDF</button>`; if(CAP.downloads) return `<button class="sm pdfbtn" data-act="pdf" type="button">Descarregar PDF</button>`;
  const id=(S.pdfFiles||{})[pdfName(meta.file)];
  if(id&&/^[\w-]+$/.test(id)) return `<a class="pdflink" href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener">Abrir PDF ↗</a>`;
  return /^https:\/\//.test(S.pdfLink||'')?`<a class="pdflink" href="${esc(S.pdfLink)}" target="_blank" rel="noopener">PDF das classificações ↗</a>`:''; }
let PDFJS=null;
function loadScript(urls){ return new Promise((res,rej)=>{ let i=0; const next=()=>{ if(i>=urls.length) return rej(new Error('load')); const sc=document.createElement('script'); sc.src=urls[i++]; sc.onload=()=>res(); sc.onerror=()=>{ sc.remove(); next(); }; document.head.appendChild(sc); }; next(); }); }
function pdfLib(){ if(!PDFJS) PDFJS=(async()=>{
    if(!window.jspdf?.jsPDF) await loadScript(['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js']);
    if(!window.jspdf.jsPDF.API.autoTable) await loadScript(['https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js','https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js']);
    return window.jspdf.jsPDF; })().catch(e=>{ PDFJS=null; throw e; });
  return PDFJS; }
const cellTxt = (c,sep=' ') => [...c.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join(sep);
const pdfName = t => t.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'')+'.pdf';
function tableData(table){
  const hc=[...table.tHead.rows[0].cells], head=hc.map(c=>cellTxt(c)), num=hc.map(c=>c.classList.contains('n'));
  const wide=head.length>11; return {head,num,body:[...table.tBodies[0].rows].map(r=>[...r.cells].map(c=>cellTxt(c,wide?'\n':' ')))};
}
function htmlTable(html){ const t=document.createElement('template'); t.innerHTML=html; return t.content.querySelector('table'); }
const orgCods=st=>[st&&st.club,st&&st.club2].filter(Boolean), logosOrg=L=>{ const B=Object.assign({},LOGO_BASE,S.logos||{}); return (L||[]).map(c=>B[c]).filter(Boolean).slice(0,3); };
function buildPdf(jsPDF,M,{head,num,body}){
  const nc=head.length, wide=nc>11, nameIdx=head.findIndex(h=>h==='Atleta'||h==='Embarcação');
  const FIX={'Pos.':8,'Vela':16,'Clube':24,'Classe':22,'Cat.':21,'Total':12,'Líq.':12,'Skipper':30,'Pontos':12,'Líquido':12};
  const fixed=head.reduce((a,h,i)=>a+(i===nameIdx?40:(FIX[h]||0)),0), nr=head.filter((h,i)=>i!==nameIdx&&!FIX[h]).length;
  const big=wide&&nr&&(297-24-fixed)/nr<6.5;
  const doc=new jsPDF({orientation:wide?'landscape':'portrait',unit:'mm',format:big?'a3':'a4'});
  const W=doc.internal.pageSize.getWidth(), H=doc.internal.pageSize.getHeight();
  const rw=nr?Math.min(14,(W-24-fixed)/nr):0;
  try{ const lp=doc.getImageProperties(S.logo||LOGO_AFWP), lh=Math.min(17,24*lp.height/lp.width); doc.addImage(S.logo||LOGO_AFWP,'PNG',12,7.5,lh*lp.width/lp.height,lh); }catch(e){}
  let lw=0; for(const lg of (M.logos||[]).slice().reverse()){ try{ const ip=doc.getImageProperties(lg), h=15, w=Math.min(26,h*ip.width/ip.height), hh=w<h*ip.width/ip.height?w*ip.height/ip.width:h; doc.addImage(lg,ip.fileType||'PNG',W-12-lw-w,8+(15-hh)/2,w,hh,undefined,'FAST'); lw+=w+4; }catch(e){} }
  doc.setFont('helvetica','bold'); doc.setFontSize(13); doc.setTextColor(0,113,58); doc.text(`${NOME_CAMP} ${M.season||S.season}`,40,12.5);
  doc.setFontSize(11.5); doc.setTextColor(16,36,26); { let fs=11.5; while(fs>8&&doc.getTextWidth(M.title)>W-52-lw){ fs-=.5; doc.setFontSize(fs); } } doc.text(M.title,40,18.5); doc.setFontSize(11.5);
  doc.setFont('helvetica','normal'); doc.setFontSize(8.5); doc.setTextColor(79,101,88); doc.text(doc.splitTextToSize(M.sub,W-52-lw),40,23.5);
  doc.autoTable({head:[head],body,startY:31,margin:{left:12,right:12,bottom:14},theme:'grid',
    styles:{font:'helvetica',fontSize:big?6.5:nc>24?6:nc>16?6.5:wide?7.2:8.5,cellPadding:wide?.8:1.3,lineColor:[216,228,220],lineWidth:.15,textColor:[16,36,26],overflow:'linebreak',valign:'middle'},
    headStyles:{fillColor:[0,113,58],textColor:255,fontStyle:'bold'},
    alternateRowStyles:{fillColor:[242,246,243]},
    columnStyles:Object.fromEntries(head.map((h,i)=>[i,{halign:num[i]?'right':'left',cellWidth:!wide?(i===nameIdx?'auto':'wrap'):i===nameIdx?'auto':(FIX[h]||rw)}])),
    didParseCell:d=>{ if(d.section==='head'&&num[d.column.index]) d.cell.styles.halign='right';
      if(d.section!=='body') return; const t=String(d.cell.raw||'');
      if(d.column.index===nameIdx||d.column.index===nc-1) d.cell.styles.fontStyle='bold';
      if(t.startsWith('(')) d.cell.styles.textColor=[140,150,160]; }});
  const n=doc.internal.getNumberOfPages(), when=new Date().toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  for(let i=1;i<=n;i++){ doc.setPage(i); doc.setFontSize(7.5); doc.setTextColor(79,101,88);
    doc.text(`${ASSOC} · ${NOME_CAMP} ${M.season||S.season} · gerado em ${when}`,12,H-7); doc.text(`Página ${i} de ${n}`,W-12,H-7,{align:'right'}); }
  return doc;
}
function btnDone(btn,label){ return t=>{ btn.textContent=t; setTimeout(()=>{ btn.textContent=label; btn.disabled=false; },3000); }; }
async function makePdf(btn){
  const M=V.pdf, table=document.querySelector('main table'); if(!M||!table||!CAP.downloads) return;
  const label=btn.textContent, done=btnDone(btn,label); btn.disabled=true; btn.textContent='A preparar…';
  let doc; try{ doc=buildPdf(await pdfLib(),M,tableData(table)); }catch(e){ console.log('pdf',e); return done('Sem ligação. Tente de novo.'); }
  try{ await CAP.downloads.save({filename:pdfName(M.file),data:doc.output('blob')}); done('Descarregado'); }
  catch(e){ done(e?.code==='declined'?label:'Não foi possível descarregar'); }
}
/* zip sem compressão (PDF já vem comprimido) */
const CRCT=(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; t[n]=c>>>0; } return t; })();
function crc32(b){ let c=~0; for(let i=0;i<b.length;i++) c=CRCT[(c^b[i])&255]^(c>>>8); return (~c)>>>0; }
function zipStore(files){
  const enc=new TextEncoder(), parts=[], central=[]; let off=0;
  for(const f of files){ const nm=enc.encode(f.name), crc=crc32(f.data), sz=f.data.length;
    const h=new DataView(new ArrayBuffer(30)); h.setUint32(0,0x04034b50,true); h.setUint16(4,20,true); h.setUint16(6,0x0800,true); h.setUint16(12,0x21,true); h.setUint32(14,crc,true); h.setUint32(18,sz,true); h.setUint32(22,sz,true); h.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(h.buffer),nm,f.data);
    const c=new DataView(new ArrayBuffer(46)); c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true); c.setUint16(8,0x0800,true); c.setUint16(14,0x21,true); c.setUint32(16,crc,true); c.setUint32(20,sz,true); c.setUint32(24,sz,true); c.setUint16(28,nm.length,true); c.setUint32(42,off,true);
    central.push(new Uint8Array(c.buffer),nm); off+=30+nm.length+sz; }
  const cs=central.reduce((a,b)=>a+b.length,0), e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,cs,true); e.setUint32(16,off,true);
  return new Blob([...parts,...central,new Uint8Array(e.buffer)]);
}
/* PDFs públicos: gerados por quem edita, guardados como ficheiros da página */
function fnv(str){ let h=0x811c9dc5; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,0x01000193); } return (h>>>0).toString(16); }
const etapaConfirmada=id=>{ const rs=S.races.filter(r=>r.stage===id); return rs.length>0&&rs.every(r=>r.status==='confirmada'); };
function pdfJobs(){
  const keep={route:V.route,stage:V.stage,cls:V.cls,cat:V.cat,hseason:V.hseason,hcls:V.hcls,hprova:V.hprova,hcat:V.hcat,pdf:V.pdf,etab:V.etab,etabStage:V.etabStage,etabPedido:V.etabPedido,dl:CAP.downloads}, jobs=[];
  const grab=fn=>{ V.pdf=null; const html=fn(); const tb=V.pdf&&htmlTable(html); if(tb&&V.pdf) jobs.push({M:V.pdf,data:tableData(tb)}); };
  CAP.downloads=CAP.downloads||{};
  try{
    // PDFs só de etapas confirmadas (todas as regatas «Confirmada»); com regatas provisórias não se gera nada
    for(const st of S.stages) if(etapaConfirmada(st.id)) for(const c of clsJuntas(st)) if(regatasDe(c.id,st.id).length)
      for(const k of ['',...catsFrota(c.id,st)]){ V.stage=st.id; V.cls=c.id; V.cat=k; V.etab='class'; V.etabStage=st.id; grab(viewEtapas); }   // a tabela só existe no separador «Classificações»
    V.cat='';
    V.hcat=''; (S.history||[]).forEach((H,hi)=>{ if(H.antigo) return; V.hseason=hi; [...H.classes,...(H.orc||[])].forEach(x=>{ V.hcls=x.id; grab(viewHistorico); }); });
  } finally { CAP.downloads=keep.dl; Object.assign(V,{route:keep.route,stage:keep.stage,cls:keep.cls,cat:keep.cat,hseason:keep.hseason,hcls:keep.hcls,hprova:keep.hprova,hcat:keep.hcat,pdf:keep.pdf,etab:keep.etab,etabStage:keep.etabStage,etabPedido:keep.etabPedido}); }
  jobs.forEach(j=>j.sig=fnv(JSON.stringify([j.M.title,j.M.sub,j.data.head,j.data.body])));
  return jobs;
}
function pdfPath(M){ const season=S.season.replace('/','-'), [t,a,b]=M.key.split(':');
  if(t==='et'){ const st=stage(a); return `${season}/${pontua(st)?'Etapa '+nEtapa(st):'Prova'} - ${st.name}/${pdfName(M.file)}`; }
  return `${a.replace('/','-')}/${pdfName(M.file)}`; }
if(window.__CA_EXPORT) window.__caExport=async()=>{ await loadHistorico(); const jsPDF=await pdfLib(); return pdfJobs().map(j=>{ const u=new Uint8Array(buildPdf(jsPDF,j.M,j.data).output('arraybuffer')); let b=''; for(let i=0;i<u.length;i+=8192) b+=String.fromCharCode(...u.subarray(i,i+8192)); return {path:pdfPath(j.M),sig:j.sig,b64:btoa(b)}; }); };
/* PDFs no Drive: quem tem sessão gera no navegador e o Apps Script guarda na pasta pública (só os que mudaram) */
function u8b64(u){ let b=''; for(let i=0;i<u.length;i+=8192) b+=String.fromCharCode(...u.subarray(i,i+8192)); return btoa(b); }
let pdfTimer=null, pdfBusy=false, pdfAgain=false;
function pdfStatus(t){ V.pdfStatus=t; document.querySelectorAll('.pdfst').forEach(el=>el.textContent=t?' · '+t:''); }
function agendarPdfs(){ if(!CAP.gas||!CAP.code||V.role==='chegadas'||(V.role==='coach'&&!S.stages.some(ehCR))) return; clearTimeout(pdfTimer); pdfTimer=setTimeout(()=>publicarPdfsDrive(),4000); }
async function publicarPdfsDrive(){
  if(!CAP.gas||!CAP.code) return; if(pdfBusy){ pdfAgain=true; return; } pdfBusy=true; pdfStatus('A atualizar os PDFs no Drive…');
  try{
    try{ await loadHistorico(); }catch(e){}
    const r=JSON.parse(await gasCall('pdfsAssinaturas',CAP.code)); if(!r.ok) throw new Error(r.code);
    const jobs=pdfJobs().map(j=>Object.assign(j,{path:pdfPath(j.M)})).filter(j=>r.sigs[j.path]!==j.sig);
    if(!jobs.length){ pdfStatus('Os PDFs no Drive já estão atualizados.'); return; }
    const jsPDF=await pdfLib(); let n=0, err=[];
    for(let i=0;i<jobs.length;i+=6){
      const lote=jobs.slice(i,i+6).map(j=>({path:j.path,sig:j.sig,b64:u8b64(new Uint8Array(buildPdf(jsPDF,j.M,j.data).output('arraybuffer')))}));
      const q=JSON.parse(await gasCall('publicarPdfs',lote,CAP.code)); if(!q.ok) throw new Error(q.code);
      n+=q.feitos; err=err.concat(q.erros||[]); pdfStatus(`A atualizar os PDFs no Drive… ${n} de ${jobs.length}`); }
    pdfStatus(err.length?`PDFs atualizados: ${n}. Falharam ${err.length}.`:`PDFs no Drive atualizados (${n}).`); if(err.length) console.log('pdfs',err);
  }catch(e){ pdfStatus('Não foi possível atualizar os PDFs no Drive ('+String(e&&e.message||e)+').'); }
  finally{ pdfBusy=false; if(pdfAgain){ pdfAgain=false; agendarPdfs(); } }
}
async function exportZip(btn){
  const st=stage($('#pdfStage').value); if(!st||!CAP.downloads) return;
  const label=btn.textContent, done=btnDone(btn,label); btn.disabled=true; btn.textContent='A gerar PDFs…';
  const keep={cls:V.cls,cat:V.cat}, files=[];
  try{
    const jsPDF=await pdfLib();
    for(const c of clsJuntas(st)){
      const cats=['',...catsFrota(c.id,st)]; V.cls=c.id;
      const T=etapaTable(c.id,st.id);
      if(T) for(const k of cats){ V.cat=k; const tb=htmlTable(resultTable(c.id,T,rotR)); if(!tb) continue;
        const M={title:`${nomeEtapa(st)} · ${c.name}${k?' · '+catNome(k):''}`,sub:`${orgTxt(st)||'Clube a definir'} · ${st.dates||'datas a definir'} · Classificação ${stageStatusTxt(st).toLowerCase()} · ${regTxt(T)} · ${T.discards} descarte(s)`,file:`${pontua(st)?'Etapa '+nEtapa(st)+' ':''}${st.name} ${c.name} ${catNome(k)}`,logos:logosOrg(orgCods(st))};
        files.push({name:pdfName(M.file),data:new Uint8Array(buildPdf(jsPDF,M,tableData(tb)).output('arraybuffer'))}); }
    }
  }catch(e){ console.log('zip',e); Object.assign(V,keep); return done('Erro ao gerar. Tente de novo.'); }
  Object.assign(V,keep);
  if(!files.length) return done('Sem resultados nesta etapa');
  try{ await CAP.downloads.save({filename:pdfName(`PDFs ${st.name} ${S.season}`).replace(/\.pdf$/,'.zip'),data:zipStore(files)}); done(`${files.length} PDFs descarregados`); }
  catch(e){ done(e?.code==='declined'?label:'Não foi possível descarregar'); }
}
/* ---------- Inscritos por etapa ---------- */
const stageStarted = st => S.races.some(r=>r.stage===st.id);
function nextStage(){ const L=etapas(), i=L.findIndex(st=>!stageStarted(st)); if(i<0) return null;
  const prev=L.slice(0,i).filter(stageStarted); const last=prev[prev.length-1];
  if(last&&!S.races.filter(r=>r.stage===last.id).every(r=>r.status==='confirmada')) return null; return L[i]; }
/* Etapas ainda por começar. Na gestão, a AFWP e o clube organizador veem também as que já começaram (por causa do «Pago»). */
const abertas = () => S.stages.filter(st=>!stageStarted(st));
const slLista = () => S.stages.filter(st=>!stageStarted(st)||isAdmin()||orgDe(st));
const slStage = () => { const L=slLista(); return L.find(x=>x.id===V.slStage)||L.find(x=>!stageStarted(x))||L[0]||null; };
/* S.insc[etapa][id]: só está na etapa quem se inscreveu nela */
const isOut = (stId,eid) => !((S.insc||{})[stId]||{})[eid] || foraIdade(stId,eid);
const stageList = (stId,clsId) => (S.entries[clsId]||[]).filter(e=>!isOut(stId,e.id));
const sailAt = (e,stId) => (stId&&e.sailHist&&e.sailHist[stId])||e.sail;
const sailNum = x => { const m=String(x||'').match(/\d+/); return m?+m[0]:Infinity; };
const bySailClub = (a,b) => String(a.club).localeCompare(String(b.club))||(sailNum(a.sail)-sailNum(b.sail))||String(a.sail).localeCompare(String(b.sail))||String(a.name).localeCompare(String(b.name));
function listaInscritos(st,clsId){
  if(cruDe(clsId)) return CRU.lista();
  const yr=stageYear(st); let L=stageList(st.id,clsId).slice().sort(bySailClub);
  if(V.cat) L=L.filter(e=>entCats(clsId,e,yr,st.id).includes(V.cat));
  if(!L.length) return '<div class="empty">Ainda não há inscritos nesta classe para esta etapa.</div>';
  return `<div class="notebar"><p class="note"><b>Lista de inscritos</b> · ${L.length} atleta(s). </p></div>
   <div class="scroll"><table><thead><tr><th class="n">#</th><th>Vela</th><th class="stick">Atleta</th><th>Clube</th><th>Cat.</th></tr></thead><tbody>${L.map((e,i)=>`<tr><td class="n">${i+1}</td><td>${esc(e.sail)}</td><td class="stick big">${esc(e.name)}</td><td>${esc(e.club)}</td><td>${esc(entCats(clsId,e,yr,st.id).join(' · '))}</td></tr>`).join('')}</tbody></table></div>`;
}
const canStageList = st => isAdmin() || (V.role==='club' && (ehOrg(st,V.club) || !stageStarted(st)));
/* Confirmação das inscrições: o servidor diz se a janela de cada etapa está aberta (abre 7 dias antes do 1.º dia, fecha 1 h antes do 1.º sinal de advertência;
   a organização pode abrir/fechar à mão). Depois do fecho só a organização e a AFWP alteram. Sem resposta do servidor, vale a regra antiga (até à 1.ª regata). */
const CONF={c:null,busy:false,err:'',t:0};
function loadConf(){ if(CONF.busy||!CAP.gas||!CAP.code) return; CONF.busy=true; CONF.err='';
  gasCall('confEstado',CAP.code||'').then(t=>{ const r=JSON.parse(t); if(r.ok){ CONF.c=r.c; } else CONF.err='x'; }).catch(()=>{ CONF.err='x'; }).finally(()=>{ CONF.busy=false; CONF.t=Date.now(); render(); }); }
const confDe = st => (CONF.c&&CONF.c[st.id])||null;
const confAberta = st => { const j=confDe(st); return j?!!j.aberta:!stageStarted(st); };
/* Velas congeladas: do fecho até a etapa terminar. Não vale para a AFWP nem para o clube organizador dessa etapa. */
const velaGelada = () => !isAdmin() && !!CONF.c && S.stages.some(st=>CONF.c[st.id]&&CONF.c[st.id].gelada&&!orgDe(st));
const confFmt = x => x?`${x.slice(8,10)}/${x.slice(5,7)} às ${x.slice(11,16)}`:'';
const canOutEntry = (st,e) => isAdmin() || (V.role==='club' && (ehOrg(st,V.club) || (e.club===V.club && confAberta(st)))) || (isCoach() && e.club===V.club && (CAP.tcls||[]).includes(V.cls) && confAberta(st));
/* Treinador: um clube e as classes que treina (escolhidos pela AFWP em Utilizadores). Inscreve/retira os seus atletas nas etapas,
   vê os dados deles e os pedidos que os envolvem. Não tem os poderes do clube (chegadas, presenças, gestão da etapa). */
const isCoach = () => V.role==='coach';
const coachCls = () => clsCampeonato().filter(c=>(CAP.tcls||[]).includes(c.id));
/* «Pago»: privado, só a AFWP e o clube organizador da etapa. Grava-se logo ao marcar. */
const PG={st:null,m:null,err:'',busy:false};
const vePago = st => !!CAP.gas&&(isAdmin()||orgDe(st));
function pagoLer(st){ if(PG.st===st.id&&(PG.m||PG.err||PG.busy)) return; PG.st=st.id; PG.m=null; PG.err=''; PG.busy=true;
  gasCall('pagosEtapa',CAP.code||'',st.id).then(t=>{ const r=JSON.parse(t); if(PG.st!==st.id) return; if(r.ok) PG.m=r.pagos; else PG.err=r.code; }).catch(()=>{ if(PG.st===st.id) PG.err='x'; }).finally(()=>{ if(PG.st===st.id){ PG.busy=false; readStageList(); render(); } }); }
const pagoTxt = (st,cid) => { const L=stageList(st.id,cid), n=L.filter(e=>(PG.m||{})[e.id]).length; return `${n} de ${L.length} inscritos com pagamento`; };
document.addEventListener('change',async ev=>{ const t=ev.target; if(!t||!t.dataset||!t.dataset.pago) return; const id=t.dataset.pago, on=t.checked, st=stage(PG.st), nota=t.parentNode.querySelector('.mute'); if(!st) return; t.disabled=true; nota.textContent='a gravar…';
  try{ const r=JSON.parse(await gasCall('gravarPago',CAP.code||'',st.id,id,on)); if(!r.ok) throw r; PG.m=PG.m||{}; if(on) PG.m[id]=r.pago; else delete PG.m[id]; nota.textContent=on?confFmt(r.pago.at):''; nota.title=on?r.pago.by:''; const c=document.getElementById('pagoN'); if(c) c.textContent=pagoTxt(st,V.cls); }
  catch(e){ t.checked=!on; nota.textContent=e&&e.code==='denied'?'sem permissão: entre outra vez':'não gravou: tente outra vez'; }
  t.disabled=false; });
function secInscEtapa(){
  const st=slStage(); if(!st) return '';
  const cs=isCoach()?coachCls().filter(c=>classesDe(st).includes(c)):null; if(cs&&!cs.length) return '<div class="empty">Não tem classes atribuídas nesta etapa. Fale com a AFWP.</div>';
  const CL=usaCls(cs||classesDe(st)); if(!CL.length) return '<div class="empty">Esta prova ainda não tem classes.</div>';
  const yr=stageYear(st), pg=vePago(st), ini=stageStarted(st), mine=e=>isAdmin()||e.club===V.club||(!cs&&ehOrg(st,V.club)); if(pg) pagoLer(st);
  const rows=S.entries[V.cls].filter(mine).sort((a,b)=>isOut(st.id,a.id)-isOut(st.id,b.id)||bySailClub(a,b)), n=rows.filter(e=>!isOut(st.id,e.id)).length;
  const pago=e=>{ const p=(PG.m||{})[e.id]; return `<td style="white-space:nowrap">${PG.m?`<input type="checkbox" data-pago="${e.id}" ${p?'checked':''} aria-label="${esc(e.name)}: pago"> <span class="mute" style="font-size:.85em" title="${p?esc(p.by):''}">${p?esc(confFmt(p.at)):''}</span>`:PG.err?'<span class="bad">?</span>':'…'}</td>`; };
  return `${clsTabs(V.cls,'data-cls',CL)}<div class="card"><h2>${esc(cls(V.cls).name)} · ${esc(st.name)}</h2>
   <p class="note"><b>${n}</b> ${n===1?'inscrito':'inscritos'} nesta etapa. ${ini?'A etapa já começou: os inscritos corrigem-se em «Chegadas» → «Inscritos na etapa».':`Marque quem participa e carregue em «Gravar inscrições». A lista tem os atletas ${isAdmin()||(!cs&&ehOrg(st,V.club))?'da época':'do seu clube'} nesta classe; ${cs?'para acrescentar um atleta novo, use «Os meus atletas»':'para acrescentar um atleta novo, use o separador «Inscritos»'}.`}${pg?` <b>Pago</b> grava-se logo ao marcar e só o veem a AFWP e o clube organizador: <span id="pagoN">${PG.m?pagoTxt(st,V.cls):PG.err?'não foi possível ler os pagamentos':'a carregar…'}</span>.`:''}</p>
   ${rows.length?`<div class="scroll"><table><thead><tr><th>Inscrito</th>${pg?'<th>Pago</th>':''}<th>Vela</th><th class="stick">Atleta</th><th>Clube</th><th>Cat.</th></tr></thead><tbody>
   ${rows.map(e=>{ const fi=foraIdade(st.id,e.id), ed=!fi&&!ini&&canOutEntry(st,e), eds=ed&&canSail(st,e)&&!velaGelada(); return `<tr${isOut(st.id,e.id)?' class="mute"':''}><td><input type="checkbox" data-sl="${e.id}" data-f="in" ${isOut(st.id,e.id)?'':'checked'} ${ed?'':'disabled'} aria-label="${esc(e.name)}: inscrito">${fi?' <span class="mute" title="Passou da idade desta classe no ano desta etapa">fora de idade</span>':''}</td>${pg?pago(e):''}
     <td>${eds?`<input class="sail" data-sl="${e.id}" data-f="sail" value="${esc(e.sail)}">`:esc(sailAt(e,st.id))}</td><td class="stick">${esc(e.name)}</td><td>${esc(e.club)}</td><td>${esc(entCats(V.cls,e,yr,st.id).join(' · '))}</td></tr>`; }).join('')}
   </tbody></table></div>`:'<div class="empty">Ainda não há atletas nesta classe.</div>'}
   ${ini||!rows.length?'':'<div class="row" style="margin-top:12px"><button class="pri" data-act="saveslist">Gravar inscrições</button></div><div class="nearmsg" data-near="slist"></div>'}</div>`;
}
/* Confirmação das inscrições (clubes, treinadores, AFWP): estado da janela, «Confirmo», painel da organização e a lista de inscritos da etapa */
const confClsDe=st=>{ const L=classesDe(st); return (isCoach()?coachCls().filter(c=>L.some(x=>x.id===c.id)):L.filter(c=>(S.entries[c.id]||[]).some(e=>e.club===V.club))).map(c=>c.id); };
const confDeCl=(j,k,c)=>(j&&j.okc&&j.okc[k]&&j.okc[k][c])||(j&&j.ok&&j.ok[k])||null;
function secConfirma(){
  const st=slStage(); if(!st) return '<div class="empty">Não há nenhuma etapa com inscrições abertas.</div>';
  if(!CONF.c&&!CONF.err&&!CONF.busy) loadConf();
  const j=confDe(st), gere=isAdmin()||orgDe(st); let est;
  if(!j) est=CONF.err?'<div class="msg warn">Não foi possível ler o estado das inscrições. <button class="sm" data-act="confrel">Tentar de novo</button></div>':'<p class="mute">A carregar…</p>';
  else est=`<div class="card"><h2>Inscrições nas etapas · ${esc(st.name)}</h2><p>${j.man==='abre'?'<b>Abertas</b> pela organização.':j.man==='fecha'?'<b>Fechadas</b> pela organização.':j.aberta?`<b>Abertas</b>${j.fecha?' até '+confFmt(j.fecha):' até começar a 1.ª regata'}.`:`<b>Fechadas</b>${j.fecha?' desde '+confFmt(j.fecha):''}.`}</p>
     <p class="note">Cada atleta inscreve-se etapa a etapa. Até ao fecho, o próprio, o clube e o treinador podem inscrever, retirar e corrigir o número de vela. Depois, só o clube organizador e a AFWP. O fecho é 1 hora antes do primeiro sinal de advertência.${j.gelada&&!gere?' Neste momento as velas estão congeladas: só a organização as altera.':''}</p>
     ${gere&&!stageStarted(st)?`<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><button class="sm ${j.man==='abre'?'pri':'ghost'}" data-act="confabre">Abrir agora</button><button class="sm ${j.man==='fecha'?'pri':'ghost'}" data-act="confecha">Fechar agora</button>${j.man?'<button class="sm ghost" data-act="confauto">Voltar ao horário automático</button>':''}</div>`:''}</div>`;
  return slTabs(slLista(),st)+est+secInscEtapa(); }
function slTabs(L,st){ return L.length>1?`<div class="tabs" role="group" aria-label="Etapa ou prova">${L.map(x=>`<button class="chip" data-slst="${x.id}" aria-pressed="${x.id===st.id}">${esc(x.name)}</button>`).join('')}</div>`:''; }
function readStageList(){ const st=slStage(); if(!st) return; S.insc=S.insc||{}; const o=S.insc[st.id]=S.insc[st.id]||{};
  document.querySelectorAll('[data-sl]').forEach(i=>{ if(i.disabled) return; const e=(S.entries[V.cls]||[]).find(x=>x.id===i.dataset.sl); if(!e) return;
    if(i.dataset.f==='in'){ if(i.checked) o[e.id]=true; else delete o[e.id]; }
    else if(i.dataset.f==='sail'&&i.value.trim()&&i.value.trim()!==e.sail) mudaVela(e,i.value.trim()); });
  if(!Object.keys(o).length) delete S.insc[st.id]; }
function viewEtapas(){
  if(!stage(V.stage)) V.stage=(S.stages[0]||{}).id;
  if(!stage(V.stage)) return '<section class="band"><div class="wrap"><h1>Etapas</h1><div class="empty">Ainda não há etapas nesta época.</div></div></section>';
  const st=stage(V.stage), CL=stageStarted(st)?usaFrotas(st):usaCls(classesDe(st)); const cru=cruDe(V.cls); if(cru) V.cat=cru.grupo(V.cat);
  const chips=catChips(V.cls,stageStarted(st)?st:null), T=etapaTable(V.cls,V.stage,V.cat); V.pdf=null; const c=CL.find(x=>x.id===V.cls)||cls(V.cls), Fr=stageStarted(st)?frotaDe(st,V.cls):[V.cls];
  const uns=cru?'barcos':'atletas', catN=cru?(V.cat?cru.nome(V.cat):''):catNome(V.cat);
  const lg=st.club&&Object.assign({},LOGO_BASE,S.logos||{})[st.club];
  const logoBox=lg?`<figure class="stagelogo"><img src="${lg}" alt="Logótipo ${esc(clubName(st.club))}" width="112" height="112"><figcaption>${esc(clubName(st.club))}</figcaption></figure>`:'';
  return `<section class="band"><div class="wrap"><div class="stagehead"><div class="sh-main"><h1>Etapas</h1>
   <div class="tabs" role="group" aria-label="Etapa">${S.stages.filter(pontua).map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${nEtapa(s)}. ${esc(s.name)}</button>`).join('')}</div>
   ${S.stages.some(s=>s.prova)?`<div class="tabs" role="group" aria-label="Outras provas" style="margin-top:-4px"><span class="mute" style="align-self:center;font-size:13px">Outras provas:</span>${S.stages.filter(s=>s.prova).map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${esc(s.name)}</button>`).join('')}</div>`:''}
   <p class="note">${esc(orgTxt(st))} · ${esc(st.dates||'datas a definir')} · <span class="badge ${stageStatus(st)}">${esc(stageStatusTxt(st))}</span></p>${fotosDe(st)?`<p style="margin:8px 0 14px">${fotosBt(st,'btn fotosbt','Fotos da prova')}</p>`:''}</div>${cartazBt(st)||logoBox?`<div class="sh-lado">${cartazBt(st,' fl')}${logoBox}</div>`:''}</div>${patSiteHtml(st)}
   ${cardSinais(st)}${podeSinal(st)?`<p style="margin:-6px 0 10px"><button class="sm ghost" data-act="sinir">Gerir sinais (içar, arriar, cancelar) →</button></p>`:''}
   ${(()=>{ if(V.etabStage!==st.id){ V.etabStage=st.id; V.etab=V.etabPedido||etabInicial(st); V.etabPedido=null; } const nv=novosQuadro(st);
     return `<div class="tabs etabs" role="tablist" aria-label="Secções da etapa">${[['class','Classificações'],['quadro','Quadro Oficial de Avisos'+(nv&&V.etab!=='quadro'?` · ${nv} novo${nv>1?'s':''}`:'')],['pedidos','Pedidos']].map(([k,n])=>`<button class="tab" role="tab" data-etab="${k}" aria-pressed="${V.etab===k}">${n}</button>`).join('')}${btnProtestar(st)}</div>`; })()}
   ${V.etab==='quadro'?`${(()=>{ setTimeout(()=>lidoMarca(st.id),0); return ''; })()}${cardDecisao(st)}<div class="card noticecard"><h2>Quadro Oficial de Avisos · ${esc(st.name)}</h2>${cardDocsEtapa(st)}<h3 style="margin-top:4px">Avisos</h3>${noticeList(sortedNotices(n=>n.stage===st.id||!n.stage),false)}</div>${cardJuriPublico(st,'quadro')}`
    :V.etab==='pedidos'?cardPedidosEtapa(st)
    :`${clsTabs(V.cls,'data-cls',CL)}${Fr.filter(k=>st.clsT&&TIPO_CLS[st.clsT[k]]).map(k=>`<p class="tipocls">${tipoClsTxt(st.clsT[k])} · ${esc(cls(k).name)}</p>`).join('')}${Fr.length>1?'<p class="note">Frota conjunta: estas classes largam juntas e têm uma só classificação. Para ver uma classe, escolha-a abaixo; os pontos são os da frota.</p>':''}${chips}${T&&podeWa(st.id)?`<p>${waLink(st.id,['Classificações ('+stageStatusTxt(st).toLowerCase()+') disponíveis.'],'resultados','Enviar classificações para o WhatsApp')}</p>`:''}${T?`<div class="notebar"><p class="note">${regTxt(T)} · ${T.rows.length} ${uns} · ${T.discards} descarte(s).</p>${pdfBtn({logos:logosOrg(orgCods(st)),title:`${nomeEtapa(st)} · ${c.name}${catN?' · '+catN:''}`,sub:`${orgTxt(st)||'Clube a definir'} · ${st.dates||'datas a definir'} · Classificação ${stageStatusTxt(st).toLowerCase()} · ${regTxt(T)} · ${T.rows.length} ${uns} · ${T.discards} descarte(s)`,file:`${pontua(st)?'Etapa '+nEtapa(st)+' ':''}${st.name} ${c.name} ${catN}`,key:`et:${st.id}:${c.id}:${V.cat}`})}${blwBtn({cls:V.cls,stage:st.id})}</div>${resultTable(V.cls,T,rotR)}`:!stageStarted(st)?listaInscritos(st,V.cls):`<div class="empty">${esc((cru&&cru.semGrupo(st.id,V.cat))||st.note||'Sem resultados desta classe nesta etapa.')}</div>`}`}</div></section>`;
}
/* Separadores da etapa: abre no «Quadro Oficial de Avisos» quando há novidades de hoje (dia de prova), senão nas classificações. */
function novosQuadro(st){ const lim=lidoRef(st.id), rec=x=>{ const t=new Date(x||0).getTime(); return t>lim; };
  return sortedNotices(n=>n.stage===st.id).filter(n=>rec(n.at)).length+docsEtapa(st).filter(d=>rec(d.at)).length; }
function etabInicial(st){ const hoje=hojeISO(); return (novosQuadro(st)||prazosHoje(JURI.q&&JURI.q.prazos,st.id).length||S.races.some(r=>r.stage===st.id&&r.dia===hoje))?'quadro':'class'; }
const HCATS=['Formula Foil','IQFOiL','FEM','Sub 17','Júnior','Youth','Sub 21','Sénior','Senior Plus','Master','Grand Master','Veterano','Legend','Super Legend','Leves','Pesados'];
function viewHistorico(){
  if(!S.history){
    if(!HIST.err) loadHistorico().then(()=>{ if(V.route==='historico') render(); },()=>{ if(V.route==='historico') render(); });
    return `<section class="band"><div class="wrap"><h1>Histórico</h1><div class="empty">${HIST.err?'Não foi possível carregar o histórico. <button type="button" class="linkbtn" data-act="histretry">Tentar de novo</button>':'A carregar o histórico…'}</div></div></section>`; }
  const H=S.history[V.hseason]; if(!H) return '<section class="band"><div class="wrap"><div class="empty">Sem histórico.</div></div></section>';
  const tabs=[...H.classes.map(c=>({id:c.id,name:c.name})),...(H.orc||[]).map(o=>({id:o.id,name:o.name}))];
  const parte=n=>{ const i=String(n).lastIndexOf(' · '); return i<0?[String(n),String(n)]:[n.slice(0,i),n.slice(i+3)]; }, prova=t=>parte(t.name)[0], provas=[...new Set(tabs.map(prova))];
  if(!tabs.some(t=>t.id===V.hcls)) V.hcls=null; if(V.hcls) V.hprova=prova(tabs.find(t=>t.id===V.hcls)); if(!provas.includes(V.hprova)) V.hprova=null;
  const daProva=V.hprova?tabs.filter(t=>prova(t)===V.hprova):[]; if(!V.hcls&&daProva.length) V.hcls=daProva[0].id;
  let body=''; const antigo=!!H.antigo;
  const hc=H.classes.find(c=>c.id===V.hcls), ho=(H.orc||[]).find(o=>o.id===V.hcls); V.pdf=null;
  /* Categorias da classe nessa época (ex.: Feminino, Sub 11, Master): chips como no ranking atual; a ordem segue a da classe atual */
  const hcats=hc?(()=>{ const u=[...new Set(hc.rows.flatMap(r=>r.cats||[]))].filter(Boolean), ord=antigo?HCATS:(cls(hc.id)||{}).cats||[]; return u.sort((a,b)=>{ const x=ord.indexOf(a), y=ord.indexOf(b); return (x<0?99:x)-(y<0?99:y)||String(a).localeCompare(String(b),'pt'); }); })():[];
  if(V.hcat&&!hcats.includes(V.hcat)) V.hcat='';
  const hrows=hc?(V.hcat?hc.rows.filter(r=>(r.cats||[]).includes(V.hcat)):hc.rows):[];
  const hchips=hcats.length?`<div class="tabs" role="group" aria-label="Categoria"><button class="chip" data-hcat="" aria-pressed="${!V.hcat}">Geral</button>${hcats.map(k=>`<button class="chip" data-hcat="${esc(k)}" aria-pressed="${V.hcat===k}">${esc(k)}</button>`).join('')}</div>`:'';
  const hname=(hc||ho)?.name||'', hb=x=>`<div class="notebar">${x}${pdfBtn({season:H.season,title:`Classificação final · ${hname}${V.hcat?' · '+V.hcat:''}`,sub:x.replace(/<[^>]+>/g,''),file:`Classificação final ${H.season} ${hname}${V.hcat?' '+V.hcat:''}`,key:`h:${H.season}:${V.hcls}${V.hcat?':'+V.hcat:''}`,antigo,logos:logosOrg((hc||ho||{}).org)})}${hc&&hc.unit!=='provas'&&isAdmin()&&CAP.code?`<button class="sm ghost" data-act="blwh" data-bh="${V.hseason}" data-bhc="${esc(hc.id)}" type="button" title="Ficheiro para abrir no Sailwave">Sailwave (.blw)</button>`:''}</div>`;
  if(hc) body=`${hb(`<p class="note">${hc.info?esc(hc.info)+'. ':''}${hrows.length} atletas${V.hcat?' ('+esc(V.hcat)+')':''} · ${hc.races.length} ${hc.unit||(hc.races.length===1?'regata':'regatas')} · classificação final${hc.unit||antigo?'':' (Sailwave)'}.</p>`)}<div class="scroll"><table><thead><tr><th class="n">${V.hcat?'Cat.':'Pos.'}</th>${V.hcat?'<th class="n">Geral</th>':''}<th class="stick">Atleta</th><th>Vela</th><th>Clube</th><th>Cat.</th>${hc.races.map(r=>`<th class="n">${esc(r)}</th>`).join('')}<th class="n">Total</th><th class="n">Líq.</th></tr></thead><tbody>
    ${hrows.map((r,i)=>`<tr class="${(V.hcat?i+1:r.rank)<=3?'top3':''}"><td class="n pos">${V.hcat?i+1:r.rank}</td>${V.hcat?`<td class="n">${r.rank}</td>`:''}<td class="stick big">${esc(r.name)}</td><td>${esc(r.sail)}</td><td>${esc(r.club)}</td><td>${esc(r.cats.join(' · '))}</td>${r.r.map(x=>{ if(typeof x==='string'){ const d=x[0]==='(', t=d?x.slice(1,-1):x, i=t.indexOf(' '); x=[i<0?t:t.slice(0,i), i<0?'':t.slice(i+1), d]; } return `<td class="r ${x[2]?'d':''}">${x[2]?'('+esc(x[0])+')':esc(x[0])}${x[1]?`<span class="c">${esc(x[1])}</span>`:''}</td>`; }).join('')}<td class="n">${esc(r.total)}</td><td class="n big">${esc(r.nett)}</td></tr>`).join('')}</tbody></table></div>`;
  if(ho) body=`${hb(`<p class="note">${ho.rows.length} embarcações · ${ho.provas.length} provas · ${esc(ho.name)}.</p>`)}<div class="scroll"><table><thead><tr><th class="n">Pos.</th><th class="stick">Embarcação</th><th>Clube</th><th>Skipper</th>${ho.provas.map(p=>`<th class="n">${esc(p)}</th>`).join('')}<th class="n">Total</th><th class="n">Líq.</th></tr></thead><tbody>
    ${ho.rows.map((r,i)=>`<tr class="${i<3?'top3':''}"><td class="n pos">${i+1}</td><td class="stick big">${esc(r.boat)}</td><td>${esc(r.club)}</td><td>${esc(r.skipper)}</td>${r.cells.map(c=>`<td class="r ${c.disc?'d':''}">${c.disc?'('+fmt(c.v)+')':fmt(c.v)}${(c.code||(c.dnc?'DNC':''))?`<span class="c">${esc(c.code||'DNC')}</span>`:''}</td>`).join('')}<td class="n">${fmt(r.total)}</td><td class="n big">${fmt(r.nett)}</td></tr>`).join('')}</tbody></table></div>`;
  return `<section class="band"><div class="wrap"><h1>Histórico</h1>
   <div class="tabs" role="group" aria-label="Época">${S.history.map((h,i)=>`<button class="tab" data-hseason="${i}" aria-pressed="${i===V.hseason}">${esc(h.season)}</button>`).join('')}</div>
   <div class="hprovas" role="group" aria-label="Provas de ${esc(H.season)}">${provas.map(p=>`<button type="button" class="hprova" data-hprova="${esc(p)}" aria-pressed="${p===V.hprova}" aria-expanded="${p===V.hprova}">${esc(p)}</button>`).join('')}</div>
   ${V.hprova?`<div class="hdentro">${(H.fotos||{})[V.hprova]?`<p style="margin:0 0 10px">${fotosLk(H.fotos[V.hprova],V.hprova,'btn fotosbt','Fotos da prova')}</p>`:''}<div class="tabs" role="group" aria-label="Classe">${daProva.map(t=>`<button class="tab" data-hcls="${t.id}" aria-pressed="${t.id===V.hcls}">${esc(parte(t.name)[1])}</button>`).join('')}</div>${hchips+body}</div>`:'<p class="note">Escolha a prova.</p>'}</div></section>`;
}

/* ---------- área reservada ---------- */
const isAdmin = () => V.role==='admin';
/* Contas da AFWP, menos a do administrador principal: Administração e o que um clube organizador pode, em todas as etapas; sem os acessos da CR e da CP (o servidor impõe o mesmo) */
const semCom = () => isAdmin()&&!!CAP.semCom;
const isTudo = () => isAdmin()&&!CAP.semCom;
const avisoCom = n => /^n([jid]p[0-9a-f]{10}|(ir|av)[0-9a-f]{10}|irh.+)$/.test(String(n.id||''));
const docCR = t => t==='Instruções de Regata'||t==='Aditamento';
const canStage = st => isAdmin() || (V.role==='club' && ehOrg(st,V.club));
const isChegadas = () => V.role==='chegadas';
const canRes = st => canStage(st) || ehCR(st) || (isChegadas() && st.id===CAP.etapa); // chegadas: AFWP, clube organizador e Comissão de Regatas da etapa
const canSail = (st,e) => canEntry(e) || (V.role==='club' && ehOrg(st,V.club));
const listaPropriaMinha = () => { const c=cls(V.cls); return V.role==='club' && !!c && !!c.prova && ehOrg(stage(c.prova),V.club); };
const canEntry = e => isAdmin() || listaPropriaMinha() || (V.role==='club' && e.club===V.club) || (isCoach() && e.club===V.club && (CAP.tcls||[]).includes(V.cls));
/* Abas em duas linhas pela ordem de uso: «Preparar a etapa» e «Dia da prova». rows=[[titulo,[[chave,texto],...]],...]; extra=abas soltas à direita */
function tabRows(rows,sec,extra){ const btn=([k,t])=>`<button class="tab" data-sec="${k}" aria-pressed="${k===sec}">${t}</button>`;
  rows=rows.filter(r=>r[1].length);
  return `<div class="tabrows" role="group" aria-label="Secção">${rows.map(([n,l],i)=>`<div class="tabrow"><span class="tabrow-n">${esc(n)}</span><div class="tabs">${l.map(btn).join('')}${i===rows.length-1&&extra&&extra.length?extra.map(x=>`<span class="tabeu">${btn(x)}</span>`).join(''):''}</div></div>`).join('')}</div>`; }
function viewClubes(){
  if(V.role==='public') return CAP.gas?viewLogin():viewInicio();
  if(V.role==='pending'||V.role==='editor') return viewPedido();
  if(V.minha&&CAP.code&&!isChegadas()) return viewMinhaConta();
  if(isChegadas()) return viewChegadas();
  { const P=papeis(); if(P.length>1){ if(!P.some(([k])=>k===V.vista)) V.vista=V.role==='coach'?'treinador':'oficial';
    if(V.vista==='atleta'&&!/^eu/.test(V.sec||'')) V.sec='eu';
    const h=V.vista==='atleta'?viewAtleta():V.vista==='treinador'?(V.role==='coach'?viewTreinador():viewTreinReq()):viewJuri();
    return h.replace('<div class="wrap">','<div class="wrap">'+rolBar(P)); } }
  if(temAtleta()&&/^eu/.test(V.sec||'')) return viewAtleta();
  if(V.role==='juiz') return viewJuri();
  if(isCoach()) return viewTreinador();
  if(isAthlete()) return viewAtleta();
  const nreg=regsVisible().length;
  /* «Inscrições por verificar» (Google Forms, já fechados): o separador só aparece se ainda houver alguma pendente */
  const _reg=nreg?[['online',`Inscrições por verificar (${nreg})`]]:[]; if(V.sec==='online'&&!nreg) V.sec='inscritos';
  const tabs=[['chegadas','Chegadas'],['presencas','Presenças'],['slist','Inscritos na etapa'],['inscritos','Inscritos'],..._reg];
  if(temAnteriores()) tabs.splice(3,0,['anteriores','Inscrição rápida']);
  if(CAP.gas) tabs.push(['docsp','Documentos das etapas'],['juri','Comissões e pedidos']);
  if(CAP.gas&&!isAdmin()&&S.stages.some(podeSinal)) tabs.splice(1,0,['sinais','Sinais em terra']);
  if(!isAdmin()&&temIRtab()) tabs.push(['ir','Anúncio e Instruções']);
  if(!isAdmin()&&temAvctab()) tabs.push(['avc','Avisos aos concorrentes']);
  if(isAdmin()){ tabs.push(['admin','Administração']); if(CAP.gas) tabs.push(['users','Utilizadores']); }
  if(temAtleta()) tabs.push(['eu','Eu, atleta']);
  const myStages=S.stages.filter(canRes);
  if(!myStages.some(s=>s.id===V.stage) && myStages.length && ['chegadas'].includes(V.sec)) V.stage=myStages[0].id;
  const _pr=[..._reg]; if(temAnteriores()) _pr.push(['anteriores','Inscrição rápida']); _pr.push(['inscritos','Inscritos']); if(CAP.gas) _pr.push(['conf','Inscrições nas etapas']); if(temPesagem()) _pr.push(['pesos','Pesagem']);
  if(temIRtab()) _pr.push(['ir','Anúncio e Instruções']); if(CAP.gas) _pr.push(['docsp','Documentos das etapas']); 
  const _dp=[]; if(CAP.gas&&S.stages.some(podeSinal)) _dp.push(['sinais','Sinais em terra']); _dp.push(['chegadas','Chegadas']); if(CAP.gas&&(isAdmin()||S.stages.some(orgDe))) _dp.push(['hlim','Hora limite protestos']);
  if(temAvctab()) _dp.push(['avc','Avisos aos concorrentes']); if(CAP.gas) _dp.push(['juri','Comissões e pedidos']);
  const rowsClube=[...(CAP.gas?[['O meu clube',[['treins',isAdmin()?'Treinadores':'Treinadores do meu clube'],['catletas','Atletas'],['cpat','Patrocinadores'],...(isAdmin()?[]:[['rankings','Provas do clube']])]]]:[]),['Preparar a etapa',_pr],['Dia da prova',_dp]];
  /* AFWP: grupos por competência, cada um com os mesmos separadores (linhas, nomes e ordem) da conta que faz essa função:
     Clubes = conta de clube; Comissão de Regatas e Comissão de Protestos = conta de oficial; Administração = só AFWP */
  let grupos=null, subtabs='', linhas=null, comSt=null, com='';
  if(isAdmin()){
    const g=CAP.gas;
    if(V.sec==='cr_av') V.sec='adm_avisos';
    const rowsAdm=[['Administração',[['admin','Acessos'],['adm_cal','Calendário e regras'],['adm_cls','Classes e categorias'],['adm_docs','Documentos e PDFs'],['adm_avisos','Quadro de avisos'],...(g?[['users','Utilizadores'],['adm_epoca','Fechar época']]:[])]]];
    grupos=[['clubes','Clubes','inscritos',rowsClube],['cr','Comissão de Regatas',g?'cr_ped':'cr_chegadas',linhasCom('cr_',true,false,true)],
      ...(g?[['cp','Comissão de Protestos','cp_ped',linhasCom('cp_',false,true,true)]]:[]),['adm','Administração','admin',rowsAdm]];
    if(semCom()) grupos=grupos.filter(([k])=>k!=='cr'&&k!=='cp');
    if(temAtleta()) grupos.push(['eu','Eu, atleta','eu',[['Eu, atleta',[['eu','Eu, atleta']]]]]);
    const temK=([,,,r])=>r.some(([,l])=>l.some(([k])=>k===V.sec));
    if(!grupos.some(temK)) V.sec='admin';
    const ga=grupos.find(temK);
    if(ga[0]==='adm') subtabs=`<div class="subtabs" role="group" aria-label="${esc(ga[1])}">${rowsAdm[0][1].map(([k,x])=>`<button class="tab" data-sec="${k}" aria-pressed="${V.sec===k}">${x}</button>`).join('')}</div>`;
    else if(ga[0]!=='eu') linhas=ga[3];
    if(ga[0]==='cr'||ga[0]==='cp'){ com=ga[0];
      if(!V.jIni||!stage(V.stage)){ const nx=nextStage()||S.stages[0]; if(nx) V.stage=nx.id; V.jIni=true; }
      comSt=S.stages.find(x=>x.id===V.stage)||S.stages[0]; }
  }
  if(V.sec==='presencas') V.sec='inscritos'; if(V.sec==='slist') V.sec='conf'; /* «Presenças» retirada; «Inscritos na etapa» passou a «Confirmação de inscrições» */
  let body='';
  if(com) body=comSt?corpoCom(comSt,V.sec.slice(3),com):'<div class="empty">Ainda não há etapas.</div>'; else if(V.sec==='treins'&&CAP.gas) body=secTreins(); else if(V.sec==='catletas'&&CAP.gas) body=secAtletasClube(); else if(V.sec==='cpat'&&temPatTab()) body=secPatrocinadores(); else if(V.sec==='hlim'&&CAP.gas) body=secHoraLimite(isAdmin()?()=>true:orgDe,false); else if(V.sec==='adm_avisos') body=secNotices(); else if(V.sec==='adm_cal') body=secAdmin('cal'); else if(V.sec==='adm_cls'&&isAdmin()) body=secClasses(); else if(V.sec==='adm_docs') body=secAdmin('docs'); else if(false) body=secRankings(); else if(V.sec==='rankings'&&V.role==='club') body=secRankings(); else if(V.sec==='adm_epoca'&&isAdmin()) body=secEpoca(); else if(V.sec==='anteriores') body=secAnteriores();
  else if(V.sec==='avc'&&temAvctab()) body=secAvc(); else if(V.sec==='ir'&&temIRtab()) body=secIR(); else if(V.sec==='sinais') body=secSinais(); else if(V.sec==='chegadas') body=secChegadas(); else if(V.sec==='presencas') body=secPresencas(); else if(V.sec==='inscritos') body=secInscritos(); else if(V.sec==='conf') body=secConfirma(); else if(V.sec==='pesos'&&temPesagem()) body=secPesagem(); else if(V.sec==='online') body=secOnline(); else if(V.sec==='docsp') body=secDocsDaEtapa(canDocs); else if(V.sec==='juri') body=cardNomeacoes(true)+secJuriGest(()=>true,false,undefined,true); else if(V.sec==='users'&&isAdmin()) body=secOficPend()+secUsers(); else body=secAdmin('acessos');
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1><p class="note" style="margin-bottom:14px">${isAdmin()?'Administração AFWP':'Clube: '+esc(clubName(V.club))}${fotoOn()?'':' · leitura de fotografias indisponível nesta vista'}</p>
   ${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}${com?'':draftBanner()}
   ${grupos?`<div class="tabs" role="group" aria-label="Grupo">${grupos.map(([,n,def,r])=>`<button class="tab" data-sec="${def}" aria-pressed="${r.some(([,l])=>l.some(([k])=>k===V.sec))}">${n}</button>`).join('')}</div>${subtabs}${comSt&&S.stages.length>1?stageSelect(()=>true):''}${linhas?tabRows(linhas,V.sec):''}`:tabRows(rowsClube,V.sec,temAtleta()?[['eu','Eu, atleta']]:[])}${body}</div></section>`;
}
/* Separadores de uma comissão (CR e/ou CP). A conta de oficial usa-os sem prefixo; a AFWP com «cr_» ou «cp_».
   Assim a AFWP vê sempre os mesmos separadores que a comissão. */
function linhasCom(px,cr,cp,ir){ const g=CAP.gas, ofic=!px;
  const k={conf:'j_conf',insc:'j_insc',ir:'j_ir',docs:'j_docs',sinais:'sinais',chegadas:'chegadas',hlim:'j_hlim',ped:'juri',agua:'j_agua',avc:'j_avc'};
  const t=(n,l)=>[ofic?k[n]:px+n,l], so=(c,...x)=>c?x:[];
  return [['Preparar a etapa',[...so(g,t('conf','Conflitos de interesse')),t('insc','Inscritos'),...so(g&&ir,t('ir','Anúncio e Instruções')),...so(g,t('docs','Documentos'))]],
    ['Dia da prova',[...so(cr,t('sinais','Sinais em terra'),t('chegadas','Chegadas')),...so(g,t('hlim','Hora limite protestos'),t('ped','Pedidos')),...so(g&&cp,t('agua','Na água')),...so(g,t('avc','Avisos aos concorrentes'))]]]; }
/* Conteúdo de cada separador de comissão, igual para oficiais e AFWP. com ('cr'/'cp') só é usado pela AFWP, que recebe todos os pedidos. */
function corpoCom(st,n,com){
  const so=s=>s.id===st.id;
  if(n==='agua'||n==='conf') return !JURI.full?(loadPedidos(),'<p class="mute">A carregar…</p>'):JURI.full.err?`<div class="msg err">Não foi possível ler os dados (${esc(JURI.full.err)}).</div>`:(n==='agua'?cardOTW(st):cardConflitos(st))+'<div class="row" style="margin-top:10px"><button class="ghost sm" data-act="pedreload">Atualizar</button></div>';
  if(n==='hlim') return secHoraLimite(so,true);
  if(n==='chegadas') return draftBanner()+secChegadas(true);
  if(n==='sinais') return secSinais(!!com);
  if(n==='ir') return secIR(so);
  if(n==='avc') return secAvc(so);
  if(n==='docs') return secDocsDaEtapa(so,true);
  if(n==='insc') return `<div class="card"><h2>Atletas inscritos</h2><p class="note">Só para consulta. A data de nascimento completa só se vê com sessão iniciada.</p>${clsTabs(V.cls,'data-cls',usaCls(classesDe(st)))}${tabAtletasLeitura(V.cls)}</div>`;
  return secJuriGest(so,true,com)+(com&&JURI.full&&!JURI.full.err?cardAvisosWa(juriStage(st.id)):''); }
/* Uma conta pode ter vários papéis (oficial, treinador, atleta): a barra «Vista» escolhe qual se mostra, cada um com as suas opções */
const papeis = () => { const P=[]; if(V.role==='juiz'||(V.role==='coach'&&Object.keys(CAP.nom||{}).length>0)) P.push(['oficial','Oficial']); if(V.role==='coach'||V.role==='juiz') P.push(['treinador','Treinador']); if(temAtleta()) P.push(['atleta','Atleta']); return P; };
const rolBar = P => `<div class="tabs" role="group" aria-label="Vista" style="margin-bottom:12px"><span class="mute" style="align-self:center;margin-right:8px;font-weight:700">Vista:</span>${P.map(([k,l])=>`<button class="tab" data-vista="${k}" aria-pressed="${k===V.vista}">${l}</button>`).join('')}</div>`;
function viewTreinReq(){ return `<section class="band"><div class="wrap"><h1>Treinador</h1><p class="note" style="margin-bottom:14px">${esc(CAP.me||'')}</p>${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}${secTreinMeu()}</div></section>`; }
function viewTreinador(){
  const cs=coachCls(), temNom=Object.keys(CAP.nom||{}).length>0;
  const tabs=[['slist','Inscrições nas etapas'],['atletas','Os meus atletas'],['juri','Pedidos e comissões'],['meu','O meu clube']];
  if(temAnteriores()) tabs.splice(2,0,['anteriores','Inscrição rápida']);
  if(!tabs.some(([k])=>k===V.sec)) V.sec='slist';
  let body='';
  if(V.sec==='slist') body=secConfirma(); else if(V.sec==='chegadas') body=draftBanner()+secChegadas(); else if(V.sec==='sinais') body=secSinais(); else if(V.sec==='meu') body=secTreinMeu(); else if(V.sec==='atletas') body=secAtletasTr(); else if(V.sec==='anteriores') body=secAnteriores(); else if(V.sec==='docsp') body=secDocsDaEtapa(isJuizDe);
  else body=`<p class="note" style="margin-bottom:10px">Aqui aparecem os pedidos (protestos, reparações, revisões, perguntas, declarações, substituições de equipamento) que envolvem os atletas do ${esc(clubName(V.club))} nas classes que treina, com o estado, as audiências e as decisões. O contacto aparece quando o pedido foi entregue por um atleta seu. Para entregar um pedido de um atleta seu (os dados vêm da inscrição) ou uma pergunta em seu nome, use «Entregar pedido ou pergunta» na página da etapa, separador «Pedidos».</p>`+secJuriGest(()=>true);
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1><p class="note" style="margin-bottom:14px">Treinador · ${esc(CAP.me||'')} · ${esc(clubName(V.club))} · ${cs.length?cs.map(c=>esc(c.name)).join(', '):'sem classes atribuídas'}</p>
   ${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}
   <div class="tabs" role="group" aria-label="Secção">${tabs.map(([k,t])=>`<button class="tab" data-sec="${k}" aria-pressed="${V.sec===k}">${t}</button>`).join('')}</div>${body}</div></section>`;
}
/* Os atletas do treinador: vê os dados, a data de nascimento e o que se passou em cada etapa; só corrige o número de vela.
   O resto (nome, L.D., nascimento, categorias, acrescentar/retirar atletas) é com o clube. */
function secAtletasTr(){
  const cs=coachCls(); if(!cs.length) return '<div class="empty">Ainda não tem classes atribuídas. Fale com a AFWP.</div>';
  if(!cs.some(c=>c.id===V.cls)) V.cls=cs[0].id;
  const ents=(S.entries[V.cls]||[]).filter(e=>e.club===V.club).sort(bySailClub), ry=refYear(), comRes={}, N=CAP.gas?trNovos(V.cls):[];
  const SC=stagesDaCls(cls(V.cls)); SC.forEach(st=>{ comRes[st.id]=entriesWithResult(racesOf(V.cls,st.id)); });
  const est=(st,e)=>{ if((S.present[st.id]||{})[e.id]||comRes[st.id].has(e.id)) return '<b title="Esteve presente">P</b>';
    if(foraIdade(st.id,e.id)) return '<span class="mute" title="Fora de idade para esta classe nesta etapa">F</span>'; if(isOut(st.id,e.id)) return '<span class="mute" title="Não inscrito">–</span>';
    return stageStarted(st)?'<span class="mute" title="Não esteve">–</span>':'<span title="Inscrito">I</span>'; };
  const velas=e=>{ const h=e.sailHist||{}, L=S.stages.filter(st=>h[st.id]&&h[st.id]!==e.sail); return L.length?`<div class="mute" style="font-size:.85em">${L.map(st=>esc(nomeCurto(st.name))+': '+esc(h[st.id])).join(' · ')}</div>`:''; };
  return `${clsTabs(V.cls,'data-cls',cs)}<p class="note">${ents.length} atleta(s) do ${esc(clubName(V.club))} nesta classe. Se um atleta mudou de barco, corrija aqui o número de vela: a nova vela vale da próxima etapa em diante (as etapas já feitas ficam com a vela antiga, que aparece por baixo). ${CAP.gas?'Para acrescentar um atleta que nunca foi inscrito, carregue em «+ Novo atleta», preencha a linha e carregue em «Gravar inscritos»: fica na lista do clube; depois marque as etapas em «Inscrições nas etapas». Só o clube ou a AFWP podem corrigir o nome, a L.D. e a data de nascimento. Para corrigir outros dados ou retirar atletas, fale com o clube.':'Para corrigir outros dados ou acrescentar/retirar atletas, fale com o clube.'} Em cada etapa: <b>P</b> presente · <b>I</b> inscrito · <b>F</b> fora de idade · <b>–</b> não inscrito ou não esteve.</p>
   ${ents.length||N.length?`<div class="scroll"><table><thead><tr><th>Vela</th><th class="stick">Atleta</th><th title="Licença desportiva">L.D.</th><th>Nascimento</th><th>Cat.</th>${SC.map(st=>`<th title="${esc(st.name)}" style="text-align:center">${esc(nomeCurto(st.name))}</th>`).join('')}</tr></thead><tbody>${ents.map(e=>`<tr><td><input class="sail" data-ent="${e.id}" data-f="sail" value="${esc(e.sail)}">${velas(e)}</td><td class="stick">${esc(e.name)}</td><td>${esc(ldV(e.ld))}</td><td>${nascCell(e,false)}</td><td>${esc(entCats(V.cls,e,ry).join(' · '))}</td>${SC.map(st=>`<td style="text-align:center">${est(st,e)}</td>`).join('')}</tr>`).join('')}${N.map(x=>trLinhaNova(x,SC)).join('')}</tbody></table></div>
   `:'<div class="empty">Sem atletas do seu clube nesta classe.</div>'}
   <div class="row" style="margin-top:12px">${CAP.gas?'<button data-act="trnovo">+ Novo atleta</button>':''}${ents.length||N.length?'<button class="pri" data-act="savetr">Gravar inscritos</button>':''}</div>`;
}
/* Treinador: atleta que nunca foi inscrito, numa linha nova da tabela (como o «+ Novo atleta» do clube, sem «Retirar»).
   Fica inscrito pelo clube do treinador para toda a época; depois só o clube e a AFWP corrigem nome, L.D. e nascimento ou retiram
   (o servidor, treinInscreverNovo, também recusa ao treinador). */
const trNovos = cid => { V.trNovos=V.trNovos||{}; return V.trNovos[cid]=V.trNovos[cid]||[]; };
function trLinhaNova(x,SC){ const temFem=(cls(V.cls).cats||[]).includes('FEM'), a=f=>`data-trnk="${x.k}" data-trnf="${f}"`;
  return `<tr><td><input class="sail" ${a('sail')} value="${esc(x.sail)}"></td><td class="stick"><input ${a('name')} value="${esc(x.name)}" style="width:16em"></td><td><input class="small" ${a('ld')} value="${esc(x.ld)}" inputmode="numeric"></td>
   <td><input class="small" type="date" ${a('nasc')} value="${esc(x.nasc)}" style="width:9.5em"></td><td>${temFem?`<label class="row" style="gap:4px;display:inline-flex"><input type="checkbox" ${a('fem')} ${x.fem?'checked':''}>FEM</label>`:''}</td>${SC.map(()=>'<td></td>').join('')}</tr>`; }
const TRN_ERR={nome:'escreva o nome completo do atleta (nome e apelido).',ld:'escreva a licença desportiva.',nasc:'escreva uma data de nascimento válida.',vela:'escreva o número de vela.',classe:'só pode inscrever nas classes que treina.',
  ja:'este atleta já está inscrito nesta época (procure-o nas outras classes ou fale com o clube).',anterior:'este atleta já esteve inscrito numa época anterior: inscreva-o no separador «Inscrição rápida».',
  conta:'a data de nascimento não confere com a da conta que o atleta criou na página. Confirme a data ou fale com o clube.',idade:'pela idade, não pode inscrever-se nesta classe.',
  clube:'a sua conta de treinador ainda não tem clube validado.',busy:'o servidor está ocupado, tente daqui a pouco.',denied:'a sessão terminou: entre outra vez.',fn:'o servidor ainda não tem esta função: falta fazer «Implementar» no Apps Script.'};
async function trGravar(){
  const c=cls(V.cls), N=trNovos(V.cls), ents=S.entries[V.cls];
  const vazia=x=>(!x.name.trim()||x.name.trim().toUpperCase()==='NOVO ATLETA')&&!x.ld.trim()&&!x.sail.trim()&&!x.nasc;
  N.splice(0,N.length,...N.filter(x=>!vazia(x)));
  let mud=false;
  document.querySelectorAll('[data-ent][data-f="sail"]').forEach(i=>{ const e=ents.find(x=>x.id===i.dataset.ent), v=i.value.trim(); if(e&&v&&v!==e.sail){ mudaVela(e,v); mud=true; } });
  if(!N.length){ await save(`${c.name}: números de vela corrigidos pelo treinador (${CAP.me||''})`); return; }
  const nomeDe=x=>x.name.trim().replace(/\s+/g,' ').toUpperCase();
  for(const x of N){ const nome=nomeDe(x);
    const falta=nome==='NOVO ATLETA'||nome.split(' ').length<2?'nome':!ldN(x.ld)?'ld':!/^\d{4}-\d{2}-\d{2}$/.test(x.nasc)?'nasc':!x.sail.trim()?'vela':!idadeOk(c,x.nasc)?'idade':'';
    if(falta){ V.msg=['err',`${nome&&nome!=='NOVO ATLETA'?nome:'Linha nova'}: ${TRN_ERR[falta]} Nada foi gravado.`]; render(); return; } }
  if(mud&&!(await save(`${c.name}: números de vela corrigidos pelo treinador (${CAP.me||''})`))) return;
  const feitos=[], erros=[];
  for(const x of N.slice()){ const nome=nomeDe(x);
    V.msg=['warn',`A inscrever ${nome}…`]; render();
    try{ const r=JSON.parse(await gasCall('treinInscreverNovo',CAP.code||'',{nome,ld:x.ld.trim(),nasc:x.nasc,fem:!!x.fem&&(c.cats||[]).includes('FEM'),cls:V.cls,sail:x.sail.trim()}));
      if(!r.ok){ erros.push(`${nome}: ${TRN_ERR[r.code]||'não foi possível inscrever ('+r.code+').'}`); if(r.code==='denied'||r.code==='fn') break; continue; }
      feitos.push(nome); N.splice(N.indexOf(x),1); }
    catch(e){ erros.push(`${nome}: sem resposta do servidor. Atualize a página e veja se ficou inscrito.`); break; } }
  const erro=erros.join(' ');
  if(feitos.length){ await recarregarEstado(); NASC.m=null; }
  const ok=feitos.length?`${feitos.join(', ')} ${feitos.length>1?'ficaram inscritos':'ficou inscrito'} pelo ${clubName(V.club)}. Falta marcar as etapas, em «Inscrições nas etapas».`:'';
  V.msg=erro?['err',(ok?ok+' ':'')+erro]:['ok',ok]; render(); }
/* Mudança de vela: as etapas já começadas ficam com a vela antiga (sailHist), a nova vale daí em diante. */
function mudaVela(e,v){ if(!v||v===e.sail) return; e.sailHist=e.sailHist||{}; S.stages.filter(x=>stageStarted(x)&&!e.sailHist[x.id]).forEach(x=>e.sailHist[x.id]=e.sail); e.sail=v; }
/* ---------- Atleta: conta própria ----------
   Cada atleta cria a sua conta (L.D. + data de nascimento iguais às da inscrição; uma conta por L.D.). Vê os seus dados e resultados;
   corrige a vela, a grafia do nome (o 1.º nome fica) e os contactos; inscreve-se/retira-se da etapa seguinte até começar a 1.ª regata;
   vê os pedidos que o envolvem e entrega pedidos sem pôr a data de nascimento. A L.D. e a data de nascimento não se alteram aqui. */
const isAthlete = () => V.role==='athlete';
/* Utilizadores da tabela (clube, treinador, oficial) com L.D. são também atletas: separador «Eu, atleta» com os seus dados, mesmo login. */
const temAtleta = () => !isAthlete() && V.role!=='public' && !!String(CAP.ld||'').trim() && minhasEnts().length>0;
const velaN = v => String(v||'').toUpperCase().replace(/POR|[\s\-–.]/g,'').replace(/^0+(?=\d)/,'');
const ATL={conta:null,busy:false,nova:{},err:'',ins:null};
const ldN = v => String(v==null?'':v).replace(/\D/g,'').replace(/^0+(?=\d)/,'');
const minhasEnts = () => { const ld=ldN(CAP.ld), out=[]; if(!ld) return out;
  S.classes.forEach(c=>(S.entries[c.id]||[]).forEach(e=>{ if(ldN(e.ld)===ld) out.push({c,e}); })); return out; };
/* As inscrições do atleta nas classes que entram na etapa */
const minhasEntsEm = st => { const ids=classesDe(st).map(c=>c.id); return minhasEnts().filter(x=>ids.includes(x.c.id)); };
const temAtletaEm = st => temAtleta()&&minhasEntsEm(st).length>0;
const primeiroNome = n => norm(String(n||'').trim().split(/\s+/)[0]);
/* Nome mostrado na sessão (topo e rodapé): o da inscrição, ou o da conta enquanto não há inscrição; guardado também na sessão do navegador */
function nomeSessao(nm){ if(!nm||nm===CAP.me) return; CAP.me=nm; { const x=sesLer()||{}; x.nome=nm; sesGrav(x); } }
async function loadConta(){ if(ATL.busy||!CAP.code) return; ATL.busy=true;
  try{ const r=JSON.parse(await gasCall('minhaConta',CAP.code)); ATL.conta=r.ok?r:{err:r.code}; if(r.ok) nomeSessao(((minhasEnts()[0]||{}).e||{}).name||r.nome); }
  catch(e){ ATL.conta={err:String(e&&e.message||e)}; } finally{ ATL.busy=false; render(); } }
/* Formulário de pedido com a conta: só as suas classes; vela, L.D. e nome vêm da inscrição; contactos da conta. */
function atlPrefill(f){ const M=minhasEntsEm(V.stage), cs=[...new Map(M.map(x=>[x.c.id,x.c])).values()];
  if(!cs.some(c=>c.id===f.cls)) f.cls=cs.length===1?cs[0].id:'';
  const m=M.find(x=>x.c.id===f.cls); if(m&&f._acls!==f.cls){ f._acls=f.cls; f.sail=m.e.sail; f.ld=CAP.ld; f.nome=m.e.name; }
  if(ATL.conta){ if(!f.tel&&ATL.conta.tel) f.tel=ATL.conta.tel; if(!f.email&&ATL.conta.email) f.email=ATL.conta.email; } else loadConta();
  return cs; }
function atlEst(st,c,e){ if((S.present[st.id]||{})[e.id]||entriesWithResult(racesOf(c.id,st.id)).has(e.id)) return '<b title="Esteve presente">P</b>';
  if(foraIdade(st.id,e.id)) return '<span class="mute" title="Fora de idade para esta classe nesta etapa">F</span>'; if(isOut(st.id,e.id)) return '<span class="mute" title="Não inscrito">–</span>';
  return stageStarted(st)?'<span class="mute" title="Não esteve">–</span>':'<span title="Inscrito">I</span>'; }
/* Conta de atleta por ativar (sem inscrição, inscrição sem data ou data diferente): só «Conta e contactos», como o público no resto */
const ATL_EST={ok:'Ativa',semins:'À espera da inscrição',semdata:'Inscrição sem data de nascimento',diferente:'⚠ Data de nascimento diferente: bloqueada'};
/* Sem inscrição na época aberta: o atleta inscreve-se com os dados que já conhecemos (nome, L.D. e data fixos) */
function cardInscreverMe(){ if(MOD==='cru') return '<p class="note">A inscrição de barcos está em preparação.</p>'; const a=ATL.conta; if(!a){ loadConta(); return '<p class="mute">A carregar os seus dados…</p>'; }
  const f=a.ficha; if(!f) return '';
  if(!f.pode) return `<div class="msg warn">${f.motivo==='data'?'A data de nascimento da sua conta não é igual à que temos para esta licença desportiva: fale com o seu clube.':'Ainda não temos a sua data de nascimento confirmada, por isso a inscrição tem de ser feita pelo seu clube.'}</div>`;
  const CL=clsCampeonato().filter(c=>idadeOk(c,f.nasc)), x=ATL.ins||(ATL.ins={cls:CL.some(c=>c.id===f.cls)?f.cls:'', ...clubeIni(f.club), sail:f.sail||'', fem:false});
  const opt=(L,cur)=>'<option value="">escolher</option>'+L.map(([v,t])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(t)}</option>`).join('');
  return `<div class="card" style="max-width:560px"><h2>Inscrever-me · ${esc(S.season)}</h2><p class="note">${f.ant?'Já temos os seus dados de épocas anteriores: confirme a classe, o clube e o número de vela.':'Os seus dados vêm da conta: escolha a classe e o clube e escreva o número de vela.'} Se corre em mais do que uma classe, escolha a primeira; a seguir junta as outras.</p>
   <div class="grid2"><div class="fld"><span>Nome</span><div>${esc(f.nome)}</div></div><div class="fld"><span>Licença desportiva</span><div>${esc(ldV(f.ld))}</div></div>
    <div class="fld"><span>Data de nascimento</span><div>${esc(fmtData(f.nasc))}</div></div><span></span>
    <label class="fld"><span>Classe</span><select data-ins="cls">${opt(CL.map(c=>[c.id,c.name]),x.cls)}</select></label>
    <label class="fld"><span>Clube</span><select data-ins="club">${opt([...clubeLista(),['OUTRO','Outro (escrever o nome)']],x.club)}</select></label>${clubeOutro(x,'data-ins')}
    <label class="fld"><span>Número de vela</span><input class="sail" data-ins="sail" value="${esc(x.sail)}" maxlength="20"></label>
    ${f.ant?'':`<label class="fld"><span>Classificação feminina</span><div><input type="checkbox" data-ins="fem" ${x.fem?'checked':''}> sou atleta feminina</div></label>`}</div>
   ${etpCaixa(x.cls,x.et)}
   <div class="row" style="margin-top:12px"><button class="pri" data-act="atlinscrever">Inscrever-me</button></div></div>`; }
/* Etapas à escolha para uma classe: as que têm essa classe e as inscrições abertas */
const etpDe = cid => { const c=cls(cid); return c?abertas().filter(st=>classesDe(st).includes(c)&&confAberta(st)):[]; };
function etpEscolha(cid,sel){ if(!cid) return '<p class="mute">Escolha primeiro a classe.</p>'; const L=etpDe(cid); if(!L.length) return '<p class="mute">Neste momento não há etapas abertas para esta classe. Pode inscrever-se mais tarde.</p>';
  return L.map(st=>`<label class="row" style="gap:10px;padding:6px 0;align-items:center;flex-wrap:nowrap"><input type="checkbox" data-etp value="${esc(st.id)}" ${(sel||[]).includes(st.id)?'checked':''} style="flex:none"><span><b>${esc(st.name)}</b><br><span class="mute">${esc(st.dates||'datas a definir')}</span></span></label>`).join(''); }
const etpCaixa = (cid,sel) => `<div style="margin-top:12px"><b>Em que etapas participa?</b><div data-etpcx>${etpEscolha(cid,sel)}</div></div>`;
const etpLer = () => [...document.querySelectorAll('[data-etp]:checked')].map(i=>i.value);
const etpTxt = L => L.length?': '+listaE(L.map(id=>(stage(id)||{}).name||id)):'';
document.addEventListener('change',ev=>{ const t=ev.target; if(!t||!t.dataset||![t.dataset.ins,t.dataset.sti,t.dataset.out].includes('cls')) return; const cx=t.closest('.card').querySelector('[data-etpcx]'); if(cx) cx.innerHTML=etpEscolha(t.value,etpLer()); });
/* Clube na inscrição: um da lista ou «Outro», com o nome escrito */
const clubeLista = () => S.clubs.filter(k=>k.code!=='AFWP').map(k=>[k.code,clubName(k.code)]).sort((a,b)=>a[1].localeCompare(b[1],'pt'));
function clubeIni(c){ return !c?{club:'',clubTxt:''}:S.clubs.some(k=>k.code===c&&c!=='AFWP')?{club:c,clubTxt:''}:{club:'OUTRO',clubTxt:c==='AFWP'?'':c}; }
const clubeOutro = (x,at) => `<label class="fld" data-cxoutro ${x.club==='OUTRO'?'':'hidden'}><span>Nome do clube *</span><input ${at}="clubTxt" value="${esc(x.clubTxt||'')}" maxlength="40" placeholder="escreva o nome completo"></label>`;
document.addEventListener('change',ev=>{ const t=ev.target; if(!t||!t.dataset||(t.dataset.ins!=='club'&&t.dataset.sti!=='club')) return; const cx=t.closest('.grid2').querySelector('[data-cxoutro]'); if(cx){ cx.hidden=t.value!=='OUTRO'; if(!cx.hidden) cx.querySelector('input').focus(); } });
const faltaClube = x => !x.club?'clube':x.club==='OUTRO'&&norm(x.clubTxt).length<3?'clubTxt':'';
function lerIns(){ const x=ATL.ins; if(x) document.querySelectorAll('[data-ins]').forEach(i=>x[i.dataset.ins]=i.type==='checkbox'?i.checked:i.value.trim()); }
const INS_ERR={etapa:'Escolha pelo menos uma etapa.',nasc:'Escreva a sua data de nascimento (não pode ser no futuro).',semld:'A sua conta não tem licença desportiva: fale com a AFWP.',idade:'Pela sua idade não pode inscrever-se nessa classe. Escolha outra classe.',ja:'Já está inscrito nesta época. Saia e entre outra vez.',dados:'Os seus dados não conferem: a inscrição tem de ser feita pelo seu clube.',classe:'Escolha a classe.',clube:'Escolha o clube ou escreva o nome dele em «Outro».',clubTxt:'Escreva o nome do seu clube.',vela:'Escreva o número de vela.',busy:'O servidor está ocupado, tente daqui a pouco.',denied:'A sessão terminou: entre outra vez.'};
/* Treinador ou oficial (conta sem acesso de atleta, com L.D.): inscrever-se como atleta na época, em «Dados da conta» */
const STF={f:null,busy:false,ins:null,msg:null};
function cardInscreverStaff(){ if(MOD==='cru'||isAthlete()||!CAP.gas||!CAP.code||V.role==='chegadas'||temAtleta()) return '';
  if(!STF.f&&!STF.busy){ STF.busy=true; gasCall('fichaStaff',CAP.code).then(t=>{ const r=JSON.parse(t); STF.f=r.ok?r:{err:1}; }).catch(()=>{ STF.f={err:1}; }).finally(()=>{ STF.busy=false; render(); }); }
  const r=STF.f; if(!r||r.err||r.semld||!r.ficha||r.ficha.ja) return '';
  const f=r.ficha, CL=clsCampeonato().filter(c=>!f.nasc||idadeOk(c,f.nasc)), x=STF.ins||(STF.ins={cls:CL.some(c=>c.id===f.cls)?f.cls:'',...clubeIni(f.club),sail:f.sail||'',fem:false,nasc:''});
  const opt=(L,cur)=>'<option value="">escolher</option>'+L.map(([v,t])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(t)}</option>`).join('');
  return `<div class="card" style="max-width:560px;margin-top:14px"><h2>Inscrever-me como atleta · época ${esc(S.season)}</h2><p class="note">Se vai fazer etapas como atleta, inscreva-se aqui, na classe, no clube e nas etapas que escolher. Depois aparece o separador «Eu, atleta», onde pode mudar as etapas.${f.ant?' Já temos os seus dados de épocas anteriores: confirme a classe, o clube e o número de vela.':''}</p>
   ${STF.msg?`<div class="msg ${STF.msg[0]}">${esc(STF.msg[1])}</div>`:''}
   <div class="grid2"><div class="fld"><span>Nome</span><div>${esc(f.nome)}</div></div><div class="fld"><span>Licença desportiva</span><div>${esc(ldV(f.ld))}</div></div>
    ${f.nasc?`<div class="fld"><span>Data de nascimento</span><div>${esc(fmtData(f.nasc))}</div></div><span></span>`:`<label class="fld"><span>Data de nascimento *</span><input type="date" data-sti="nasc" value="${esc(x.nasc)}" max="${hojeISO()}"></label><span></span>`}
    <label class="fld"><span>Classe *</span><select data-sti="cls">${opt(CL.map(c=>[c.id,c.name]),x.cls)}</select></label>
    <label class="fld"><span>Clube *</span><select data-sti="club">${opt([...clubeLista(),['OUTRO','Outro (escrever o nome)']],x.club)}</select></label>${clubeOutro(x,'data-sti')}
    <label class="fld"><span>Número de vela *</span><input class="sail" data-sti="sail" value="${esc(x.sail)}" maxlength="20"></label>
    ${f.ant?'':`<label class="fld"><span>Classificação feminina</span><div><input type="checkbox" data-sti="fem" ${x.fem?'checked':''}> sou atleta feminina</div></label>`}</div>
   ${etpCaixa(x.cls,x.et)}
   <div class="row" style="margin-top:12px"><button class="pri" data-act="stfinscrever">Inscrever-me</button></div></div>`; }
async function stfInscrever(){ const x=STF.ins, f=STF.f&&STF.f.ficha; if(!x||!f) return;
  document.querySelectorAll('[data-sti]').forEach(i=>x[i.dataset.sti]=i.type==='checkbox'?i.checked:i.value.trim());
  const falta=!f.nasc&&!x.nasc?'nasc':!x.cls?'classe':faltaClube(x)||(!x.sail?'vela':!(x.et=etpLer()).length&&etpDe(x.cls).length?'etapa':''); if(falta){ x.et=etpLer(); STF.msg=['err',INS_ERR[falta]]; render(); return; }
  STF.msg=['warn','A inscrever…']; render();
  try{ const r=JSON.parse(await gasCall('inscreverStaff',CAP.code||'',{cls:x.cls,club:x.club,clubTxt:x.clubTxt||'',etapas:x.et||[],sail:x.sail,fem:!!x.fem,nasc:f.nasc?'':x.nasc}));
    if(!r.ok){ STF.msg=['err',INS_ERR[r.code]||'Não foi possível inscrever ('+r.code+').']; render(); return; }
    await recarregarEstado();
    if(!CAP.ld){ CAP.ld=f.ld; const sv=sesLer(); if(sv){ sv.ld=f.ld; sesGrav(sv); } }
    STF.f=null; STF.ins=null; STF.msg=null; NASC.m=null; setTimeout(loadNasc,0);
    V.minha=false; V.vista='atleta'; V.sec='eu'; V.msg=['ok','Ficou inscrito como atleta'+etpTxt(x.et||[])+'. Para mudar as etapas, use «Inscrição nas etapas».']; render();
  }catch(e){ STF.msg=['err','Sem resposta do servidor. Atualize a página e confirme se ficou inscrito.']; render(); } }
/* Já inscrito na época: juntar outra classe (atleta, ou treinador/oficial/clube com L.D.). Nome, clube e licença são os da inscrição que já existe. */
const OUT={cls:'',sail:'',aberto:false,busy:false};
/* Formula Foil e IQFOiL correm na mesma frota: a mesma pessoa só pode estar numa delas (o servidor confirma) */
const FOIL2='Formula Foil e IQFOiL: só se pode inscrever numa das duas.';
const foilOutra = (c,ids) => { const k=c&&chaveCls(c), o=k==='foil'?'iqfoil':k==='iqfoil'?'foil':''; return !!o&&S.classes.some(x=>ids.has(x.id)&&chaveCls(x)===o); };
const foilMsg = n => `Não foi gravado: ${n.slice(0,5).join(', ')}${n.length>5?' e outros':''} ${n.length>1?'ficavam inscritos':'ficava inscrito'} em Formula Foil e em IQFOiL. Só se pode estar numa das duas: retire a inscrição na outra.`;
function cardOutraClasse(M){ if(!CAP.gas||!CAP.code||!M.length) return ''; const tem=new Set(M.map(x=>x.c.id)), nasc=nascOf(M[0].e)||String(M[0].e.birth||'');
  const L=clsCampeonato().filter(c=>!tem.has(c.id)&&!foilOutra(c,tem)&&idadeOk(c,nasc)), semFoil=clsCampeonato().some(c=>!tem.has(c.id)&&foilOutra(c,tem)); if(!L.length) return '';
  /* classes que correm juntas: a mesma pessoa contaria duas vezes na frota */
  const juntas=[...new Set(S.stages.flatMap(st=>frotasDe(st)).filter(f=>f.some(k=>tem.has(k))&&f.some(k=>L.some(c=>c.id===k))).map(f=>listaE(f.map(k=>cls(k).name))))];
  return `<details class="card" id="outraCls" ${OUT.aberto?'open':''}><summary style="cursor:pointer;font-weight:700;color:var(--ok)">+ Inscrever-me noutra classe</summary>
   <p class="note" style="margin-top:8px">Já está inscrito em ${esc(listaE(M.map(x=>clsNome(x.c))))}. Escolha a outra classe, o número de vela que usa nela e as etapas. O nome, o clube e a licença são os mesmos.</p>${semFoil?`<p class="note">${FOIL2}</p>`:''}${juntas.length?`<p class="note"><b>Atenção:</b> ${esc(juntas[0])} correm na mesma frota. Se se inscrever nas duas, em cada etapa deixe o pisco «participo» só numa delas.</p>`:''}
   <div class="grid2"><label class="fld"><span>Classe</span><select data-out="cls"><option value="">escolher</option>${L.map(c=>`<option value="${c.id}" ${OUT.cls===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label class="fld"><span>Número de vela</span><input class="sail" data-out="sail" value="${esc(OUT.sail||M[0].e.sail||'')}" maxlength="20"></label></div>
   ${etpCaixa(OUT.cls,OUT.et)}
   <div class="row" style="margin-top:12px"><button class="pri" data-act="atloutra" ${OUT.busy?'disabled':''}>${OUT.busy?'A inscrever…':'Inscrever-me nesta classe'}</button></div></details><div class="nearmsg" data-near="outra" style="margin:0 0 12px"></div>`; }
const OUT_ERR={foil:FOIL2+' Para trocar, fale com o seu clube ou com a AFWP.',jaclasse:'Já está inscrito nessa classe.',semins:'Não encontrámos a sua inscrição nesta época. Saia e entre outra vez.',fn:'O servidor ainda não aceita uma segunda classe. Tente mais tarde ou fale com a AFWP.'};
async function atlOutra(){ if(OUT.busy) return; document.querySelectorAll('[data-out]').forEach(i=>OUT[i.dataset.out]=i.value.trim()); OUT.et=etpLer(); OUT.aberto=true;
  const falta=!OUT.cls?'classe':!OUT.sail?'vela':!OUT.et.length&&etpDe(OUT.cls).length?'etapa':''; if(falta){ V.msg=['err',INS_ERR[falta]]; render(); return; }
  const nome=(cls(OUT.cls)||{}).name||OUT.cls; OUT.busy=true; V.msg=['warn','A inscrever…']; render();
  try{ const r=JSON.parse(await gasCall('inscreverOutra',CAP.code||'',{cls:OUT.cls,sail:OUT.sail,etapas:OUT.et}));
    if(r.ok){ await recarregarEstado(); V.msg=['ok',`Ficou inscrito também em ${nome}${etpTxt(OUT.et)}.`]; OUT.cls=OUT.sail=''; OUT.et=[]; OUT.aberto=false; }
    else V.msg=['err',OUT_ERR[r.code]||INS_ERR[r.code]||'Não foi possível inscrever ('+r.code+').']; }
  catch(e){ V.msg=['err','Sem resposta do servidor. Atualize a página e confirme se ficou inscrito.']; }
  OUT.busy=false; render(); }
document.addEventListener('toggle',ev=>{ if(ev.target&&ev.target.id==='outraCls') OUT.aberto=ev.target.open; },true);
document.addEventListener('input',ev=>{ const t=ev.target; if(t&&t.dataset&&t.dataset.out) OUT[t.dataset.out]=t.value; });
async function atlInscrever(){ lerIns(); const x=ATL.ins; if(!x) return; x.et=etpLer();
  const falta=!x.cls?'classe':faltaClube(x)||(!x.sail?'vela':!x.et.length&&etpDe(x.cls).length?'etapa':''); if(falta){ V.msg=['err',INS_ERR[falta]]; render(); return; }
  V.msg=['warn','A inscrever…']; render();
  try{ const r=JSON.parse(await gasCall('inscreverMe',CAP.code||'',{...x,etapas:x.et}));
    if(!r.ok){ V.msg=['err',INS_ERR[r.code]||'Não foi possível inscrever ('+r.code+').']; render(); return; }
    await recarregarEstado();
    const oK=(cls(x.cls)||{}).name||'', eT=etpTxt(x.et); CAP.atlEstado='ok'; CAP.ld=CAP.ldConta; ATL.conta=null; ATL.ins=null; NASC.m=null; setTimeout(loadNasc,0);
    { const x=sesLer()||{}; x.estado='ok'; sesGrav(x); }
    V.sec='meus'; V.msg=['ok','Ficou inscrito em '+oK+eT+'. Se corre noutra classe, junte-a em «+ Inscrever-me noutra classe».']; render();
  }catch(e){ V.msg=['err','Sem resposta do servidor. Atualize a página e confirme se ficou inscrito.']; render(); } }
function viewAtletaPendente(){ const e=CAP.atlEstado&&CAP.atlEstado!=='ok'?CAP.atlEstado:'semins', ld=esc(ldV(CAP.ldConta));
  const txt=e==='semins'?`A sua conta está criada, mas ainda não está ativa: não há nenhuma inscrição com a licença desportiva ${ld} nesta época. Pode inscrever-se aqui em baixo, ou pedir ao seu clube que o inscreva (neste caso a conta fica ativa sozinha, em até 5 minutos; depois saia e entre outra vez).`
    :e==='semdata'?'A sua inscrição ainda não tem a data de nascimento, por isso não conseguimos confirmar que é o atleta. Peça ao seu clube para a acrescentar; a conta fica ativa a seguir (pode demorar até 5 minutos; depois saia e entre outra vez).'
    :'A data de nascimento da sua conta não é igual à da sua inscrição, por isso a conta está bloqueada. Se a inscrição estiver errada, fale com o seu clube; se a conta foi criada com a data errada, peça à AFWP para a apagar e crie-a de novo.';
  V.sec='conta';
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1><p class="note" style="margin-bottom:14px">Atleta · ${esc(CAP.me||'')} · L.D. ${ld} · <b>conta ${e==='diferente'?'bloqueada':'por ativar'}</b></p>
   ${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}<div class="msg ${e==='diferente'?'err':'warn'}">${txt} Até lá vê o mesmo que o público: não pode ver os seus dados privados, inscrever-se nas etapas nem entregar pedidos com a conta.</div>${e==='semins'?cardInscreverMe():''}
   <div class="tabs" role="group" aria-label="Secção"><button class="tab" data-sec="conta" aria-pressed="true">Conta e contactos</button></div>${secAtlConta([])}</div></section>`; }
function viewAtleta(){
  if(isAthlete()&&((CAP.atlEstado&&CAP.atlEstado!=='ok')||!minhasEnts().length)) return viewAtletaPendente();
  if(isAthlete()){ const m0=minhasEnts()[0]; if(m0) nomeSessao(m0.e.name); }
  const M=minhasEnts(), A=isAthlete(), K=A?{meus:'meus',etapas:'etapas',juri:'juri'}:{meus:'eu',etapas:'eu-etapas',juri:'eu-juri'};
  const tabs=[[K.meus,'Os meus dados'],[K.etapas,'Inscrição nas etapas'],[K.juri,'Os meus pedidos']];
  if(!A&&papeis().length<2) tabs.unshift([V.role==='juiz'?'juri':isCoach()?'slist':'chegadas','← '+(V.role==='juiz'?'Comissões':'A minha conta')]);
  if(!tabs.some(([k])=>k===V.sec)) V.sec=K.meus;
  let body='';
  if(V.sec==='conta') body=secAtlConta(M);
  else if(!M.length) body=`<div class="empty">Não encontrámos nenhuma inscrição com a sua licença desportiva (${esc(ldV(CAP.ld))}). Fale com o seu clube.</div>`;
  else if(V.sec===K.etapas) body=secAtlEtapas(M); else if(V.sec===K.juri) body=secAtlPedidos(); else body=secAtlDados(M);
  return `<section class="band"><div class="wrap"><h1>${A?'A minha conta':'Eu, atleta'}</h1><p class="note" style="margin-bottom:14px">Atleta · ${esc(M.length?M[0].e.name:(CAP.me||''))} · L.D. ${esc(ldV(CAP.ld))}${M.length?' · '+esc(clubName(M[0].e.club)):''}</p>
   ${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}
   <div class="tabs" role="group" aria-label="Secção">${tabs.map(([k,t])=>`<button class="tab" data-sec="${k}" aria-pressed="${V.sec===k}">${t}</button>`).join('')}</div>${body}</div></section>`;
}
/* Os meus dados: por classe, a inscrição (vela e nome corrigíveis), o que se passou em cada etapa e o ranking */
function secAtlDados(M){ const ry=refYear();
  const lugar=(T,e)=>{ const r=T&&T.rows.find(x=>x.id===e.id); return r?`<b>${r.rank}.º</b> <span class="mute">de ${T.rows.length} · ${esc(String(Math.round(r.nett*10)/10))} pts</span>`:''; };
  const velas=e=>{ const h=e.sailHist||{}, L=S.stages.filter(st=>h[st.id]&&h[st.id]!==e.sail); return L.length?`<div class="mute" style="font-size:.85em">antes: ${L.map(st=>esc(nomeCurto(st.name))+' '+esc(h[st.id])).join(' · ')}</div>`:''; };
  return cardOutraClasse(M)+M.map(({c,e})=>{ return `<div class="card"><h2>${esc(clsNome(c))}</h2>
     <div class="grid2">
      <label class="fld"><span>Vela</span><input class="sail" data-atl="${c.id}|${e.id}" data-f="sail" value="${esc(e.sail)}" maxlength="20"${velaGelada()?' disabled title="Velas congeladas: a etapa está a decorrer. Fale com a organização."':''}>${velas(e)}</label>
      <label class="fld"><span>Nome</span><input data-atl="${c.id}|${e.id}" data-f="name" value="${esc(e.name)}" maxlength="60"${e.ant?' disabled title="Só a AFWP corrige o nome"':''}></label>
      <div class="fld"><span>Licença desportiva</span><div>${esc(ldV(e.ld))}</div></div>
      <div class="fld"><span>Data de nascimento</span><div>${nascCell(e,false)||'<span class="mute">—</span>'}</div></div>
      <div class="fld"><span>Clube</span><div>${esc(clubName(e.club))}</div></div>
      <div class="fld"><span>Categorias</span><div>${esc(entCats(c.id,e,ry).join(' · ')||'—')}</div></div>
     </div>
     <div class="scroll" style="margin-top:10px"><table><thead><tr><th>Etapa</th><th>Situação</th><th>Vela</th><th>Classificação na etapa</th></tr></thead><tbody>
     ${stagesDaCls(c).map(st=>`<tr><td>${esc(st.name)}</td><td style="text-align:center">${atlEst(st,c,e)}</td><td>${esc(sailAt(e,st.id))}</td><td>${lugar(etapaTable(c.id,st.id),e)||'<span class="mute">—</span>'}</td></tr>`).join('')}
     </tbody></table></div></div>`; }).join('')
   +`<p class="note">Situação em cada etapa: <b>P</b> presente · <b>I</b> inscrito · <b>F</b> fora de idade · <b>–</b> não inscrito ou não esteve. Se mudou de barco, corrija a vela: a nova vale da próxima etapa em diante (as etapas já feitas ficam com a vela antiga). No nome pode corrigir a grafia (acentos, nomes do meio, apelidos), mas o primeiro nome fica. A licença desportiva e a data de nascimento não se alteram aqui: se estiverem erradas, fale com o seu clube.</p>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="atlsave">Gravar</button></div>`; }
/* O atleta marca as etapas em que participa, até ao fecho das inscrições de cada uma */
function secAtlEtapas(M){ if(!CONF.c&&!CONF.err&&!CONF.busy) loadConf(); const L=S.stages.filter(st=>M.some(({c})=>classesDe(st).includes(c))), ab=st=>!stageStarted(st)&&confAberta(st);
  if(!L.length) return '<div class="empty">Ainda não há etapas para as suas classes.</div>'; const alg=L.some(ab);
  return `<div class="card"><h2>Inscrição nas etapas</h2>
   <p class="note">Tem de se inscrever em cada etapa em que participa. Marque as etapas e carregue em «Gravar inscrições». Pode mudar até ao fecho das inscrições de cada etapa.</p>
   ${L.map(st=>{ const j=confDe(st), a=ab(st); return `<div style="border-top:1px solid var(--line);padding:12px 0"><div><b>${esc(st.name)}</b> <span class="mute">· ${esc(st.dates||'datas a definir')}</span></div><div class="mute" style="font-size:.9em">${a?(j&&j.fecha&&!j.man?'Inscrições abertas até '+confFmt(j.fecha):'Inscrições abertas'):'Inscrições fechadas'}</div>
     ${M.filter(({c})=>classesDe(st).includes(c)).map(({c,e})=>a&&!foraIdade(st.id,e.id)?`<label class="row" style="gap:10px;padding:6px 0;align-items:center;flex-wrap:nowrap"><input type="checkbox" data-atlin="${st.id}|${e.id}" ${isOut(st.id,e.id)?'':'checked'} style="flex:none"><span>${esc(clsNome(c))}</span></label>`:`<div style="padding:6px 0">${esc(clsNome(c))}: ${foraIdade(st.id,e.id)?'fora de idade':isOut(st.id,e.id)?'não inscrito':'inscrito'}</div>`).join('')}</div>`; }).join('')}
   <div class="grid2" style="margin:10px 0">${M.map(({c,e})=>`<label class="fld"><span>Vela · ${esc(clsNome(c))}</span><input class="sail" data-atl="${c.id}|${e.id}" data-f="sail" value="${esc(e.sail)}" maxlength="20"${velaGelada()?' disabled title="Velas congeladas: a etapa está a decorrer. Fale com a organização."':''}></label>`).join('')}</div>
   <p class="note">Se mudou de vela, corrija aqui o número: vale da próxima etapa em diante.</p>
   ${alg?'<div class="row" style="margin-top:12px"><button class="pri" data-act="atlslist">Gravar inscrições</button></div>':''}<div class="nearmsg" data-near="atl"></div></div>`; }
function secAtlPedidos(){ const L=S.stages.filter(st=>stageStarted(st)).slice(-1).concat(nextStage()?[nextStage()]:[]).filter((x,i,a)=>x&&a.indexOf(x)===i&&minhasEntsEm(x).length);
  return `<p class="note" style="margin-bottom:10px">Aqui aparecem os pedidos (protestos, reparações, revisões, perguntas, declarações, substituições de equipamento) entregues por si ou que o envolvem, com o estado, as audiências e as decisões. Para entregar um pedido use o formulário da página da etapa: com a sessão iniciada já vem com os seus dados e não pede a data de nascimento.</p>
   ${L.length?`<div class="row" style="margin-bottom:12px">${L.map(st=>`<a class="btnlink" href="#pedidos-${esc(st.id)}">Entregar pedido · ${esc(st.name)}</a>`).join('')}</div>`:''}${isAthlete()?secJuriGest(()=>true):secMeusPedidos(minhasEnts())}`; }
/* Utilizador com L.D.: só os pedidos em que é atleta (entregues por ele ou contra a sua vela), sem os do seu perfil (clube, oficial…) */
function secMeusPedidos(M){ if(!JURI.full){ loadPedidos(); return '<p class="mute">A carregar os pedidos…</p>'; }
  if(JURI.full.err) return `<div class="msg err">Não foi possível ler os pedidos (${esc(JURI.full.err)}).</div>`;
  const vel=new Set(), cl=new Set(); M.forEach(({e})=>{ cl.add(e.club); vel.add(velaN(e.sail)); Object.values(e.sailHist||{}).forEach(x=>vel.add(velaN(x))); });
  const meu=p=>(p.de&&(ldN(p.de.ld)===ldN(CAP.ld)||(cl.has(p.de.club)&&vel.has(velaN(p.de.sail)))))||(p.contra||[]).some(c=>cl.has(c.club)&&vel.has(velaN(c.sail)));
  const L=(JURI.full.pedidos||[]).filter(meu), stN=id=>(S.stages.find(x=>x.id===id)||{}).name||id;
  if(!L.length) return '<div class="empty">Não há pedidos que o envolvam como atleta.</div>';
  return `<div class="scroll"><table><thead><tr><th>Etapa</th><th>N.º</th><th>Pedido</th><th>De</th><th>Contra</th><th>Estado</th></tr></thead><tbody>${L.map(p=>`<tr><td>${esc(stN(p.stage))}</td><td>${esc(p.n)}</td><td>${esc(PED_TIPO[p.tipo]||p.tipo)}${p.race?' · '+esc(p.race):''}</td><td>${esc(p.por?'Comissão':(p.de&&p.de.sail)||'')}</td><td>${esc((p.contra||[]).map(c=>c.sail).join(', '))}</td><td>${esc(estTxt(p))}${p.aud&&p.aud.dia?' · audiência '+esc(p.aud.dia)+' '+esc(audH(p.aud)):''}</td></tr>`).join('')}</tbody></table></div><div class="row" style="margin-top:10px"><button class="ghost sm" data-act="pedreload">Atualizar</button></div>`; }
/* Conta: utilizador, contactos e palavra-passe. A L.D. e a data de nascimento só se veem. */
function secAtlConta(M){ const a=ATL.conta; if(!a){ loadConta(); return '<p class="mute">A carregar a conta…</p>'; }
  if(a.err) return `<div class="msg err">Não foi possível ler a conta (${esc(a.err)}).</div>`;
  const nasc=(M.length?nascOf(M[0].e):'')||a.nasc||'', pend=!!(CAP.atlEstado&&CAP.atlEstado!=='ok');
  return `<div class="card" style="max-width:560px"><h2>Conta e contactos</h2>
   <input type="text" name="username" autocomplete="username" value="${esc(a.user)}" readonly tabindex="-1" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
   <div class="grid2"><div class="fld"><span>Utilizador</span><div>${esc(a.user)}</div></div>${pend?`<label class="fld"><span>Nome <span class="mute">(o primeiro nome fica)</span></span><input data-ac="nome" value="${esc(a.nome||CAP.me||'')}" maxlength="60" autocomplete="off"></label><span></span>`:''}<div class="fld"><span>Licença desportiva</span><div>${esc(ldV(a.ld))}</div></div><div class="fld"><span>Estado da conta</span><div>${esc(ATL_EST[a.estado||CAP.atlEstado||'ok'])}</div></div>
    <div class="fld"><span>Data de nascimento</span><div>${nasc?esc(fmtData(nasc)):'<span class="mute">—</span>'}</div></div><div class="fld"><span>Conta criada em</span><div>${esc(a.em||'')}</div></div>
    <label class="fld"><span>Telefone do atleta</span><input data-ac="tel" value="${esc(a.tel)}" maxlength="30" inputmode="tel" autocomplete="off"></label>
    <label class="fld"><span>Email * (para recuperar a palavra-passe)</span><input data-ac="email" value="${esc(a.email)}" maxlength="80" type="email" autocomplete="off"></label></div>
   ${'respNome' in a&&eMenor(a.nasc||nasc)?`<h3 style="margin-top:14px">Responsável (pai ou mãe)</h3><div class="grid2"><label class="fld"><span>Nome do responsável</span><input data-ac="respNome" value="${esc(a.respNome)}" maxlength="80" autocomplete="off"></label><span></span>
    <label class="fld"><span>Telefone do responsável</span><input data-ac="respTel" value="${esc(a.respTel)}" maxlength="30" inputmode="tel" autocomplete="off"></label>
    <label class="fld"><span>Email do responsável</span><input data-ac="respEmail" value="${esc(a.respEmail)}" maxlength="80" type="email" autocomplete="off"></label></div>`:''}
   <p class="note">Os contactos são vistos pelo seu clube, pela AFWP e pelos oficiais quando entrega um pedido (vêm já preenchidos no formulário). O clube não os pode alterar. A licença desportiva e a data de nascimento não se alteram aqui: se estiverem erradas, fale com o seu clube.</p>
   <h3 style="margin-top:14px">Mudar a palavra-passe <span class="mute" style="font-weight:400">(opcional)</span></h3>
   <div class="grid2"><label class="fld"><span>Palavra-passe atual</span><input data-ac="senhaAtual" type="password" maxlength="100" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')"></label><span></span>
    <label class="fld"><span>Nova palavra-passe</span><input data-ac="senhaNova" type="password" maxlength="100" autocomplete="new-password"></label>
    <label class="fld"><span>Repita a nova</span><input data-ac="senhaNova2" type="password" maxlength="100" autocomplete="new-password"></label></div>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="atlconta">Gravar</button></div></div>`+cardAtlTreinador(a)+cardAtlOficial(a); }
/* Atleta com 18 anos ou mais que começa a treinar: pede acesso de treinador com esta conta. Quando o clube valida, a conta passa a treinador (mesmo utilizador e palavra-passe) e mantém o «Eu, atleta». */
function cardAtlTreinador(a){
  if(!a||(a.estado||CAP.atlEstado||'ok')==='diferente') return '';
  const p=a.trPend, near='<div class="nearmsg" data-near="atltr"></div>';
  if(p) return `<div class="card" style="max-width:560px;margin-top:14px"><h2>Acesso de treinador</h2><p>Pedido enviado ao clube <b>${esc(clubName(p.clube))}</b> (${(p.classes||[]).map(c=>esc(trClsNome(c))).join(', ')})${p.at?', em '+esc(fmtData(String(p.at).slice(0,10))):''}. Falta o clube validar.</p>
   <p class="note">Quando o clube validar, esta conta passa a ser de treinador: entra com o mesmo utilizador e a mesma palavra-passe e continua a ver os seus dados de atleta no separador «Eu, atleta».</p>
   <div class="row" style="margin-top:12px"><button class="ghost" data-act="atltrcanc">Cancelar o pedido</button></div>${near}</div>`;
  if(!a.maior) return '';
  if(!TR.clubes&&!TR.busyC){ TR.busyC=true; gasCall('treinClubes').then(t=>{ const r=JSON.parse(t); TR.clubes=r.ok?r.clubes:[]; }).catch(()=>{ TR.clubes=[]; }).finally(()=>{ TR.busyC=false; render(); }); }
  return `<div class="card" style="max-width:560px;margin-top:14px"><h2>É treinador?</h2>
   <p class="note">Se começou a treinar num clube, pode pedir acesso de treinador com esta conta. O clube tem de validar o pedido. Depois disso, a conta passa a ser de treinador (mesmo utilizador e palavra-passe) e continua a ter os seus dados de atleta no separador «Eu, atleta».</p>
   <label class="f" style="margin-top:8px;max-width:26em">Clube onde treina<select id="atrClube"><option value="">—</option>${(TR.clubes||[]).map(c=>`<option value="${esc(c)}">${esc(clubName(c))}</option>`).join('')}</select></label>
   <div style="margin-top:8px"><b>Classes que treina</b><div style="margin-top:4px">${trClsBox('data-atrc',[])}</div></div>
   <label class="f" style="margin-top:8px;max-width:26em">Palavra-passe atual (para confirmar)<input id="atrPass" type="password" maxlength="100" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')"></label>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="atltrped">Pedir acesso de treinador</button></div>${near}</div>`; }
/* Atleta com 18 anos ou mais pede acesso de oficial (CR e/ou CP); só a AFWP valida. Pode coexistir com o pedido de treinador. */
const ofArea = p => [p.cr?'Comissão de Regatas':'',p.cp?'Comissão de Protestos':''].filter(Boolean).join(' e ');
function cardAtlOficial(a){
  if(!a||(a.estado||CAP.atlEstado||'ok')==='diferente') return '';
  const p=a.ofPend, near='<div class="nearmsg" data-near="atlof"></div>';
  if(p) return `<div class="card" style="max-width:560px;margin-top:14px"><h2>Acesso de oficial</h2><p>Pedido enviado à AFWP: <b>${esc(ofArea(p))}</b>${p.at?', em '+esc(fmtData(String(p.at).slice(0,10))):''}. Falta a AFWP validar.</p>
   <p class="note">Quando a AFWP validar, entra com o mesmo utilizador e a mesma palavra-passe e continua a ver os seus dados de atleta no separador «Eu, atleta». Os cargos em cada etapa são atribuídos pela AFWP.</p>
   <div class="row" style="margin-top:12px"><button class="ghost" data-act="atlofcanc">Cancelar o pedido</button></div>${near}</div>`;
  if(!a.maior) return '';
  return `<div class="card" style="max-width:560px;margin-top:14px"><h2>É oficial?</h2>
   <p class="note">Se faz parte da Comissão de Regatas ou da Comissão de Protestos, pode pedir acesso de oficial com esta conta. A AFWP tem de validar o pedido e é ela que atribui os cargos em cada etapa. Pode pedir também acesso de treinador ao mesmo tempo.</p>
   <div style="margin-top:8px"><b>Comissão</b><div style="margin-top:4px"><label style="margin-right:14px;white-space:nowrap"><input type="checkbox" id="aofCR"> Comissão de Regatas</label><label style="white-space:nowrap"><input type="checkbox" id="aofCP"> Comissão de Protestos</label></div></div>
   <label class="f" style="margin-top:8px;max-width:26em">Palavra-passe atual (para confirmar)<input id="aofPass" type="password" maxlength="100" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')"></label>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="atlofped">Pedir acesso de oficial</button></div>${near}</div>`; }
/* AFWP: pedidos de oficial por validar (no separador Utilizadores) */
const OFP={lista:null,busy:false};
function secOficPend(){
  if(OFP.lista===null&&!OFP.busy){ OFP.busy=true; gasCall('ofLista',CAP.code||'').then(t=>{ const r=JSON.parse(t); OFP.lista=r.ok?r.pend:{err:r.code}; }).catch(e=>{ OFP.lista={err:String(e&&e.message||e)}; }).finally(()=>{ OFP.busy=false; render(); }); }
  const L=OFP.lista;
  const corpo=!L?'<p class="mute">A carregar…</p>':L.err?`<div class="msg err">Não foi possível ler os pedidos (${esc(L.err)}).</div>`:L.length?L.map(p=>`<div class="card" style="margin:8px 0"><p><b>${esc(p.nome)}</b> (${esc(p.user)}) · L.D. ${esc(ldV(p.ld))} · pede acesso de oficial: <b>${esc(ofArea(p))}</b>${p.at?' · '+esc(fmtData(String(p.at).slice(0,10))):''}</p><div class="row"><button class="pri sm" data-act="ofok" data-u="${esc(p.user)}">Validar</button><button class="ghost sm" data-act="ofno" data-u="${esc(p.user)}">Rejeitar</button></div></div>`).join(''):'<p class="note">Não há pedidos por validar.</p>';
  return `<div class="card"><h2>Pedidos de oficial</h2><p class="note">Atletas com 18 anos ou mais podem pedir acesso de oficial. Ao validar, a conta de atleta passa a utilizador «Oficial», com a mesma L.D., o mesmo utilizador e a mesma palavra-passe, ainda sem cargos: atribua-os por etapa na lista abaixo. Se a pessoa já tiver sido validada como treinador, continua treinador e recebe os cargos na mesma lista.</p>${corpo}<div class="nearmsg" data-near="ofp"></div></div>`; }
async function atlGravarConta(){ const f={}; document.querySelectorAll('[data-ac]').forEach(i=>f[i.dataset.ac]=i.value.trim());
  if(f.senhaNova&&f.senhaNova!==f.senhaNova2){ V.msg=['err','As duas palavras-passe novas não são iguais.']; render(); return; }
  if(f.senhaNova&&f.senhaNova.length<6){ V.msg=['err',ATL_ERR.senha]; render(); return; }
  if(!f.email){ V.msg=['err','O email é obrigatório.']; render(); return; }
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)){ V.msg=['err','O email não parece válido.']; render(); return; }
  if(!f.senhaNova) delete f.senhaAtual;
  if('nome' in f){ f.nome=f.nome.replace(/\s+/g,' ').toUpperCase(); if(!f.nome||f.nome===(ATL.conta.nome||'')) delete f.nome; }
  delete f.senhaNova2; V.msg=['warn','A gravar…']; render();
  try{ const r=JSON.parse(await gasCall('gravarConta',CAP.code,f));
    if(r.ok){ ATL.conta=Object.assign({},ATL.conta,{tel:f.tel,email:f.email},f.nome?{nome:f.nome}:{},'respNome' in f?{respNome:f.respNome,respTel:f.respTel,respEmail:f.respEmail}:{});
      if(f.nome) nomeSessao(f.nome);
      if(r.token){ CAP.code=r.token; { const x=sesLer()||{}; x.token=r.token; sesGrav(x); } }
      DIRTY=false; V.msg=['ok',r.token?'Gravado. A palavra-passe foi mudada (as sessões noutros dispositivos terminaram).':'Gravado.']; }
    else V.msg=['err',ATL_ERR[r.code]||(r.code==='denied'?'A sessão expirou. Saia e entre outra vez.':'Não foi possível gravar ('+r.code+').')]; }
  catch(e){ ATL.conta=null; V.msg=['warn',e&&e.code==='tempo'?'O servidor não respondeu a tempo, mas pode ter gravado: os dados abaixo foram lidos outra vez do servidor. Confirme-os.':'Não foi possível gravar: '+String(e&&e.message||e)]; }
  render(); }
/* Grava vela e nome (o nome só se o 1.º nome ficar igual; o servidor confirma) */
async function atlGravarDados(){ const mud=[];
  for(const i of document.querySelectorAll('[data-atl]')){ const [cid,eid]=i.dataset.atl.split('|'), e=(S.entries[cid]||[]).find(x=>x.id===eid);
    if(!e||ldN(e.ld)!==ldN(CAP.ld)) continue;
    if(i.dataset.f==='sail'){ if(i.disabled) continue; const v=i.value.trim(); if(v&&v!==e.sail){ mudaVela(e,v); mud.push('vela'); } }
    else if(i.dataset.f==='name'){ const v=i.value.replace(/\s+/g,' ').trim().toUpperCase(); if(!v||v===e.name) continue;
      const min=Math.min(2,String(e.name||'').trim().split(/\s+/).length);
      if(primeiroNome(v)!==primeiroNome(e.name)||v.split(' ').length<min){ V.msg=['err',`O primeiro nome tem de continuar a ser «${String(e.name).split(/\s+/)[0]}» (pode corrigir a grafia, os nomes do meio e os apelidos). Para outras mudanças, fale com o seu clube.`]; render(); return; }
      e.name=v; mud.push('nome'); } }
  if(!mud.length){ V.msg=['ok','Não há alterações para gravar.']; render(); return; }
  const nm=(minhasEnts()[0]||{}).e; await save(`${nm?nm.name:CAP.me}: ${[...new Set(mud)].join(' e ')} corrigido${mud.length>1?'s':''} pelo atleta`); }
async function atlGravarInscricao(){ S.insc=S.insc||{}; const mud=[], pos=[], neg=[], meus=minhasEnts();
  for(const i of document.querySelectorAll('[data-atl][data-f="sail"]')){ if(i.disabled) continue; const [cid,eid]=i.dataset.atl.split('|'), m=meus.find(x=>x.e.id===eid&&x.c.id===cid); if(!m) continue;
    const v=i.value.trim(); if(v&&v!==m.e.sail){ mudaVela(m.e,v); mud.push(m.c.name); } }
  document.querySelectorAll('[data-atlin]').forEach(i=>{ const [sid,eid]=i.dataset.atlin.split('|'), st=stage(sid), m=meus.find(x=>x.e.id===eid); if(!st||!m||stageStarted(st)||!confAberta(st)) return; const o=S.insc[sid]=S.insc[sid]||{};
    if(i.checked&&!o[eid]){ o[eid]=true; pos.push(`${st.name} (${m.c.name})`); } else if(!i.checked&&o[eid]){ delete o[eid]; neg.push(`${st.name} (${m.c.name})`); } if(!Object.keys(o).length) delete S.insc[sid]; });
  if(!pos.length&&!neg.length&&!mud.length){ V.msg=['ok','Não há alterações para gravar.']; render(); return; }
  const q=[]; if(pos.length) q.push('inscrito em '+listaE(pos)); if(neg.length) q.push('retirado de '+listaE(neg)); if(mud.length) q.push('vela corrigida em '+listaE(mud));
  if(await save(`${meus[0].e.name}: ${q.join('; ')}, pelo atleta`)!==false){ V.msg=['ok','Gravado: '+q.join('; ')+'.']; render(); } }
function viewPedido(){
  const p=S.pending?.[CAP.me];
  return `<section class="band"><div class="wrap"><h1>A minha conta</h1>${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}
   ${p?`<div class="msg warn">Pedido de acesso enviado para ${esc(clubName(p.club))}. A AFWP vai aprovar.</div>`:`<div class="card"><h2>Pedir acesso</h2><p>Escolha o clube que representa. A AFWP aprova o pedido e passa a poder gerir inscrições, presenças e chegadas.</p>
   <div class="row"><select id="reqClub">${S.clubs.filter(c=>c.code!=='AFWP').map(c=>`<option value="${c.code}">${esc(c.name)}</option>`).join('')}</select><button class="pri" data-act="request">Pedir acesso</button></div></div>`}</div></section>`;
}
function stageSelect(filterFn){ const list=S.stages.filter(filterFn); if(!list.length) return '<div class="empty">Não tem etapas atribuídas.</div>';
  return `<div class="tabs" role="group" aria-label="Etapa">${list.map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${esc(s.name)}</button>`).join('')}</div>`; }
/* Utilizador «Chegadas»: só insere/altera as regatas da sua etapa (o servidor impõe o mesmo). */
function viewChegadas(){ V.stage=CAP.etapa; const st=stage(CAP.etapa);
  return `<section class="band"><div class="wrap"><h1>Chegadas</h1><p class="note" style="margin-bottom:14px">${esc(CAP.me||'')} · ${esc(st?st.name:'etapa não encontrada')}. As regatas gravadas ficam logo públicas como provisórias; quem confirma é a Comissão de Regatas.</p>
   ${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}${st?draftBanner()+secChegadas(true):''}</div></section>`; }
/* Criar e retirar utilizadores «Chegadas»: AFWP e clube organizador; o PCR vê e retira. */
const CHG={lista:null,busy:false};
const podeCriarChg = st => !!CAP.gas&&!!CAP.code&&(isAdmin()||(V.role==='club'&&ehOrg(st,V.club)));
const podeVerChg = st => !!CAP.code&&(podeCriarChg(st)||(CAP.nom||{})[st.id]==='PCR');
async function loadChg(){ if(CHG.busy) return; CHG.busy=true;
  try{ const r=JSON.parse(await gasCall('listarChegadas',CAP.code||'')); CHG.lista=r.ok?(r.lista||[]):[]; CHG.erro=!r.ok; }catch(e){ CHG.lista=[]; CHG.erro=true; } finally{ CHG.busy=false; render(); } }
function cardChegadas(st){ if(!podeVerChg(st)) return ''; if(CHG.lista===null){ loadChg(); return '<p class="mute">A carregar utilizadores de chegadas…</p>'; }
  const L=CHG.lista.filter(u=>u.etapa===st.id);
  return `<div class="card" style="margin-top:18px"><h3 style="margin-top:0">Utilizadores «Chegadas» · ${esc(st.name)}</h3><p class="note">Voluntário que só insere, corrige e fotografa as chegadas desta etapa. Não confirma nem apaga regatas.</p>
   ${CHG.erro?'<div class="msg err">Não foi possível ler a lista.</div>':''}
   ${L.length?`<div class="scroll"><table><thead><tr><th>Nome</th><th>Utilizador</th><th>Criado por</th><th></th></tr></thead><tbody>${L.map(u=>`<tr><td>${esc(u.nome)}</td><td>${esc(u.user)}</td><td>${esc(u.por||'')}</td><td><button class="sm ghost" data-act="chgdel" data-id="${esc(u.user)}">Retirar</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">Ainda não há.</p>'}
   ${podeCriarChg(st)?`<div class="grid2"><label class="fld"><span>Nome da pessoa</span><input id="chgNome" maxlength="60"></label><label class="fld"><span>Utilizador (sem espaços nem acentos)</span><input id="chgUser" maxlength="30" autocapitalize="off" autocomplete="off"></label><label class="fld"><span>Palavra-passe (6 ou mais)</span><input id="chgPass" type="password" autocomplete="new-password"></label></div><button class="pri" type="button" data-act="chgnovo">Criar utilizador</button>`:''}</div>`; }
async function chgCriar(){ const val=id=>((document.getElementById(id)||{}).value||'');
  const d={nome:val('chgNome').trim(),user:val('chgUser').trim().toLowerCase(),senha:val('chgPass'),etapa:V.stage};
  if(!d.nome||!/^[a-z0-9._-]{3,30}$/.test(d.user)||d.senha.length<6){ V.msg=['err','Preencha o nome, um utilizador com 3 a 30 letras sem acentos ou números, e uma palavra-passe com 6 ou mais caracteres.']; render(); return; }
  try{ const r=JSON.parse(await gasCall('criarChegadas',d,CAP.code||''));
    V.msg=r.ok?['ok',`Utilizador «${d.user}» criado. Entregue-lhe o nome de utilizador e a palavra-passe.`]:['err',r.code==='existe'?'Esse nome de utilizador já existe.':r.code==='denied'?'Só a AFWP e o clube organizador podem criar. Se a sessão expirou, entre outra vez.':'Não foi possível criar ('+r.code+').'];
    if(r.ok) CHG.lista=null; }catch(e){ V.msg=['err','Não foi possível criar: '+String(e&&e.message||e)]; } render(); }
function chgApagar(user){ askConfirm(`Retirar o utilizador «${user}»? Deixa de poder entrar.`, async()=>{
  try{ const r=JSON.parse(await gasCall('apagarChegadas',user,CAP.code||'')); V.msg=r.ok?['ok','Utilizador retirado.']:['err','Não foi possível retirar ('+r.code+').']; CHG.lista=null; }catch(e){ V.msg=['err','Não foi possível retirar.']; } render(); }); }
function secChegadas(semTabs){
  const st=stage(V.stage); if(!canRes(st)) return stageSelect(canRes);
  if(V.editor) return raceEditor();
  const CL=usaFrotas(st); if(!CL.length) return (semTabs?'':stageSelect(canRes))+'<div class="empty">Esta prova ainda não tem classes (Administração → Calendário e regras).</div>';
  const rs=regatasDe(V.cls,V.stage), nmF=nomeFrota(st,V.cls);
  const conf=S.races.filter(r=>r.stage===st.id); const allConf=conf.length&&conf.every(r=>r.status==='confirmada');
  return `${semTabs?'':stageSelect(canRes)}${clsTabs(V.cls,'data-cls',CL)}
   <div class="row" style="margin:6px 0 14px"><button class="pri" data-act="newrace">+ Nova regata ${esc(nmF)} (R${rs.length+1})</button></div>
   ${rs.length?`<div class="scroll"><table><thead><tr><th>Regata</th><th>Estado</th><th class="n">Linhas</th><th>Publicada</th><th></th></tr></thead><tbody>${rs.map(r=>`<tr><td><b>R${r.n}</b> · ${esc(raceLabel(r))}${r.ld?`<div class="note">longa distância, conta como ${ldConta(st)}</div>`:''}</td><td><span class="badge ${r.status==='confirmada'?'b-conf':'b-prov'}">${r.status==='confirmada'?'Confirmada':'Provisória'}</span></td><td class="n">${r.results.length}</td><td>${esc(r.at||'')}</td><td>${isChegadas()&&r.status==='confirmada'?'':`<button class="sm" data-act="editrace" data-id="${r.id}">Editar</button>`} ${isChegadas()?'':`<button class="sm ghost" data-act="delrace" data-id="${r.id}">Apagar</button>`}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Ainda não há regatas desta classe nesta etapa.</div>'}
   ${rs.length&&!isChegadas()?cardInscEtapa(st,V.cls):''}
   ${isChegadas()?'':`${conf.length&&podeWa(st.id)?`<p style="margin-top:10px">${waLink(st.id,['Classificações ('+stageStatusTxt(st).toLowerCase()+') disponíveis.'],'resultados','Enviar classificações para o WhatsApp')}</p>`:''}
   <div class="card" style="margin-top:18px"><h3 style="margin-top:0">Fim do dia</h3><p>Depois de protestos e correções, confirme a etapa. As classificações passam de provisórias a confirmadas.</p>
   ${conf.length?(allConf?`<button data-act="unconfirm">Reabrir etapa</button>`:`<button class="warn" data-act="confirm">Confirmar todas as regatas de ${esc(st.name)} (${conf.length})</button>`):'<p class="mute">Sem regatas para confirmar.</p>'}</div>${cardChegadas(st)}`}`;
}
function cardInscEtapa(st,c){ const I=inscDe(c,st.id), com=comResultado(c,st.id), F=frotaDe(st,c), L=entsFrota(st,c).slice().sort(bySailClub);
  return `<details class="card" style="margin-top:14px"><summary><b>Inscritos na etapa: ${I.size}</b> · DNF, DNS, OCS, DSQ e DNC valem ${I.size+1} pontos</summary><p class="note">Desmarque quem não se inscreveu nesta etapa. Quem está marcado e não correu aparece no fim da classificação com DNC. Quem já tem resultado conta sempre.</p>
   <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:4px 14px">${L.map(e=>`<label class="row" style="gap:8px;flex-wrap:nowrap"><input type="checkbox" data-ins="${esc(e.id)}" ${I.has(e.id)?'checked':''} ${com.has(e.id)?'disabled':''}><span>${esc(sailAt(e,st.id))} · ${esc(e.name)}${F.length>1?` <span class="mute">${esc(cls(clsDoAtleta(c,e.id)).name)}</span>`:''}</span></label>`).join('')}</div>
   <div class="row" style="margin-top:10px"><button class="pri" data-act="insgrava">Gravar inscritos</button></div></details>`; }
function raceEditor(){
  const E=V.editor, F=frotaDe(E.stage,E.cls), junta=F.length>1, c={name:nomeFrota(E.stage,E.cls)}, ents=entsFrota(E.stage,E.cls), vt=+E.vt||0, st=stage(E.stage);
  const used=new Set(E.lines.map(l=>l.e).filter(Boolean));
  const insc=inscDe(E.cls,E.stage), missing=ents.filter(e=>!used.has(e.id)&&insc.has(e.id)), nIns=new Set([...insc,...used]).size;
  const lug=new Map(ordemChegada(E.lines,vt).map(a=>[a.x,a.lugar]));
  const opt=(l)=>{ const m=ents.filter(e=>normSail(e.sail)===normSail(l.sail)); const list=m.length?m:ents;
    return `<select data-line="${l.k}" data-f="e" aria-label="Atleta"><option value="">${m.length?'— escolher —':'Vela não inscrita — escolher atleta'}</option>${list.map(e=>`<option value="${e.id}" ${e.id===l.e?'selected':''}>${esc(e.sail)} · ${esc(e.name)} (${esc(e.club)})${junta?' · '+esc(cls(clsDoAtleta(E.cls,e.id)).name):''}</option>`).join('')}</select>`; };
  return `<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${esc(c.name)} · ${esc(stage(E.stage).name)} · R${E.n}</h2><button class="ghost" data-act="closeeditor">Fechar sem gravar</button></div>
   <div class="row" style="margin:12px 0 4px;gap:14px;flex-wrap:wrap"><label class="fld" style="margin:0"><span>Dia da regata</span><input type="date" data-ed="dia" value="${esc(E.dia||'')}"></label>
     <label class="fld" style="margin:0"><span>Hora de chegada do último barco</span><input type="time" data-ed="ult" value="${esc(E.ult||'')}"></label>
     <span class="note" style="max-width:34em">A hora limite para protestos desta classe é a hora do último barco da <b>última regata do dia</b> + ${prazoMin(E.stage)} min. Se a hora vier escrita na folha, a leitura da fotografia preenche-a.${E.ultLida?` <b>Lida na folha: ${esc(E.ultLida)}</b> — confirme.`:''}</span></div>
   ${junta?`<p class="note">Frota conjunta: escreva os atletas das duas classes numa só lista, pela ordem de chegada.</p>`:''}
   <div class="row" style="margin:10px 0 4px;gap:14px;flex-wrap:wrap"><label class="row" style="gap:8px"><input type="checkbox" data-edld ${E.ld?'checked':''}> Regata de longa distância</label><span class="note">Nesta etapa conta como ${ldConta(st)} regata${ldConta(st)===2?'s':''}${isAdmin()?' (muda-se em Administração → Calendário e regras)':''}.</span></div>
   ${porVoltas(E.stage,E.cls)||vt?`<div class="row" style="margin:6px 0 4px;gap:14px;flex-wrap:wrap"><label class="fld" style="margin:0"><span>Voltas da regata</span><input class="small" type="number" min="1" max="20" inputmode="numeric" data-ed="vt" value="${vt||''}" placeholder="—" style="width:5em"></label>
     <span class="note" style="max-width:40em">Preencha só se alguém fez menos voltas do que os outros. Aparece então a coluna «Voltas»: mude-a em quem fez menos. Contam primeiro as voltas e depois a ordem da folha. Quem não cortou a linha a tempo escreve-se pela ordem da última passagem no barco da Comissão; com 0 voltas fica DNF.</span></div>`:''}
   ${fotoOn()?`<div class="row" style="margin:14px 0"><label class="btn" for="photoCam">Tirar fotografia</label><input id="photoCam" type="file" accept="image/*" capture="environment" style="display:none"><label class="btn" for="photoIn">Escolher da galeria</label><input id="photoIn" type="file" accept="image/*" style="display:none">
     <label class="row mute" style="gap:6px"><input type="checkbox" id="careful" ${E.careful?'checked':''}> leitura cuidadosa (mais lenta)</label></div>`:'<p class="mute">A leitura automática de fotografias não está disponível aqui; escreva as velas à mão.</p>'}
   ${E.photoUrl?`<p><img class="photo" src="${esc(E.photoUrl)}" alt="Folha de chegadas"></p>`:''}
   ${E.reading?`<div class="msg warn pulse">A ler a folha… ${esc(E.reading)}</div>`:''}
   ${E.notes?`<div class="msg warn">Notas da leitura: ${esc(E.notes)}</div>`:''}
   ${E.sugestao?(()=>{ const g=E.sugestao, nm=esc(cls(g.cls).name); return `<div class="msg warn">Esta folha parece ser de <b>${nm}</b>: ${g.n} das ${g.total} velas lidas estão inscritas nessa classe, e não em ${esc(c.name)}. ${g.publicada?`Esta regata já está publicada em ${esc(c.name)}: feche sem gravar e abra uma regata nova de ${nm}.`:`<button class="pri sm" data-act="mudarfrota">Mudar para ${nm} R${racesOf(g.cls,E.stage).length+1}</button> <button class="sm ghost" data-act="ignorarfrota">Manter em ${esc(c.name)}</button>`}</div>`; })():''}
   ${E.mista?`<div class="msg ok">Folha mista: estes barcos vieram da mesma folha de ${esc(E.mista)}. Os lugares abaixo já são só desta classe.</div>`:''}
   ${E.outras?.length?`<div class="msg warn">Esta folha tem também ${E.outras.map(o=>`<b>${o.lines.length} barco(s) de ${esc(cls(o.cls).name)}</b> (velas ${o.lines.map(l=>esc(l.sail)+(l.code?' '+l.code:'')).join(', ')})`).join(' e ')}. Foram separados desta lista; ${E.lines.length?'depois de publicar esta regata abre-se':'ao carregar em «Publicar provisória» abre-se'} a regata ${E.outras.map(o=>esc(cls(o.cls).name)+' R'+(racesOf(o.cls,E.stage).length+1)).join(' e ')} com esses barcos, pela mesma ordem, para conferir e publicar. <button class="sm ghost" data-act="naoseparar">Não criar (ignorar esses barcos)</button></div>`:''}
   <div class="scroll"><table><thead><tr><th class="n">Lugar</th><th>Vela</th><th>Atleta</th><th>Código</th>${vt?'<th>Voltas</th>':''}${isAdmin()?'<th>Empate</th>':''}<th></th></tr></thead><tbody>
   ${E.lines.map((l,i)=>{ const fin=lug.has(l), ok=!!l.e;
     return `<tr><td class="n">${fin?lug.get(l):'—'}</td><td><input class="sail" data-line="${l.k}" data-f="sail" value="${esc(l.sail)}" inputmode="numeric" aria-label="Vela">${l.doubt?' <span class="bad" title="leitura duvidosa">?</span>':''}</td>
       <td>${opt(l)}${!ok?' <span class="bad">!</span>':''}${l.nota?`<div class="note">${esc(l.nota)}</div>`:''}</td>
       <td><select data-line="${l.k}" data-f="code" aria-label="Código"><option value="">chegou</option>${CODES.map(k=>`<option ${l.code===k?'selected':''}>${k}</option>`).join('')}</select>${l.code==='SCP'?` <input class="small" style="width:4.5em" data-line="${l.k}" data-f="pct" value="${esc(l.pct||20)}" inputmode="decimal" aria-label="Penalização em %" title="Penalização em % dos barcos inscritos (regra 44.3), decidida pela Comissão de Protestos"> %`:''}</td>
       ${vt?`<td>${fin?`<input class="small" type="number" min="0" max="${vt}" inputmode="numeric" style="width:4.5em" data-line="${l.k}" data-f="v" value="${l.v==null?vt:l.v}" aria-label="Voltas completas">`:''}</td>`:''}
       ${isAdmin()?`<td><input type="checkbox" data-line="${l.k}" data-f="tie" ${l.tie?'checked':''} ${i&&fin?'':'disabled'} aria-label="empatado com o anterior" title="Empate na linha de chegada (regra A7)"></td>`:''}
       <td><button class="sm ghost" data-act="up" data-k="${l.k}" aria-label="subir">↑</button><button class="sm ghost" data-act="down" data-k="${l.k}" aria-label="descer">↓</button><button class="sm ghost" data-act="rmline" data-k="${l.k}" aria-label="apagar">✕</button></td></tr>`; }).join('')}
   </tbody></table></div>
   ${E.lines.some(l=>l.code==='PRP')?'<p class="note">PRP: penalização pós-regata. Soma 30% dos pontos de DNF, no máximo metade da diferença até ao DNF.</p>':''}
   <div class="row" style="margin-top:10px"><input class="sail" id="addSail" placeholder="vela" inputmode="numeric"><button data-act="addline">+ Acrescentar chegada</button></div>
   ${isAdmin()?`<details style="margin-top:10px"${E.colar?' open':''}><summary>Colar lista de velas (AFWP)</summary><p class="note">Velas pela ordem de chegada, separadas por espaços, vírgulas ou linhas. Um código (DNF, OCS…) a seguir à vela aplica-se a essa vela${vt?', e «2v» quer dizer que fez 2 voltas':''}.</p>
     <textarea id="listaVelas" rows="3" style="width:100%" placeholder="2805, 3120, 2977, 3301 DNF">${esc(E.colar||'')}</textarea><div class="row" style="margin-top:6px"><button data-act="colarlista">Preencher a partir da lista</button></div></details>`:''}
   ${missing.length?`<h3>Inscritos sem resultado nesta regata (contam ${nIns+1} pontos: inscritos + 1)</h3><div class="row">${missing.map(e=>`<span class="card" style="padding:6px 10px">${esc(e.sail)} ${esc(e.name)} <button class="sm" data-act="addcode" data-e="${e.id}" data-code="DNS">DNS</button><button class="sm" data-act="addcode" data-e="${e.id}" data-code="DNF">DNF</button><button class="sm" data-act="addcode" data-e="${e.id}" data-code="">chegou</button></span>`).join('')}</div>`:''}
   ${(()=>{ const others=ents.filter(e=>!used.has(e.id)&&!missing.includes(e)); return others.length?`<details style="margin-top:10px"><summary>Outros inscritos da classe (${others.length})</summary><div class="row" style="margin-top:8px">${others.map(e=>`<span class="card" style="padding:6px 10px">${esc(e.sail)} ${esc(e.name)} <button class="sm" data-act="addcode" data-e="${e.id}" data-code="">chegou</button><button class="sm" data-act="addcode" data-e="${e.id}" data-code="DNF">DNF</button></span>`).join('')}</div></details>`:''; })()}
   <div class="row" style="margin-top:18px"><button class="pri" data-act="saverace">Publicar provisória</button><span class="note">A página pública atualiza logo. Pode corrigir depois.</span></div></div>`;
}
/* Pesagem: em cada etapa, nas classes com leves e pesados. */
const clsPeso=st=>st?classesDe(st).filter(c=>(c.cats||[]).includes('Leves')):[];
const temPesagem=()=>!!CAP.gas&&MOD!=='cru'&&S.stages.some(st=>canStage(st)&&clsPeso(st).length);
function secPesagem(){
  const ok=st=>canStage(st)&&clsPeso(st).length>0; if(!ok(stage(V.stage))) V.stage=(S.stages.find(ok)||{}).id; const st=stage(V.stage); if(!st) return '';
  const CL=usaCls(clsPeso(st)), L=(S.entries[V.cls]||[]).filter(e=>!isOut(st.id,e.id)).sort(bySailClub), H=L.filter(e=>!(e.cats||[]).includes('FEM'));
  if(!PESO.busy&&(PESO.st!==st.id||(!PESO.kg&&!PESO.err))) setTimeout(()=>loadPesos(st.id),0);
  const okP=PESO.st===st.id&&!!PESO.kg, kg=e=>okP&&PESO.kg[e.id]?String(PESO.kg[e.id]).replace('.',','):'', grupo=e=>({L:'Leves',P:'Pesados'})[((S.pesos||{})[st.id]||{})[e.id]]||'—';
  const T=okP?H.map(e=>+PESO.kg[e.id]).filter(Boolean):[], media=T.length?(T.reduce((a,b)=>a+b,0)/T.length).toFixed(2).replace('.',','):'';
  return `${stageSelect(ok)}${clsTabs(V.cls,'data-cls',CL)}<div class="card"><h2>Pesagem · ${esc(st.name)}</h2>
   <p class="note">Escreva o peso de cada homem, em kg. Ao gravar, a página faz a média da classe: abaixo da média ficam nos leves, na média ou acima ficam nos pesados. As mulheres (FEM) não entram na conta. Os pesos não são públicos, só o grupo. Se depois mudar o FEM ou retirar alguém da etapa, grave outra vez.</p>
   ${PESO.st===st.id&&PESO.err?`<div class="msg err">Não foi possível ler os pesos (${esc(PESO.err)}).</div>`:''}
   ${H.length?`<div class="scroll"><table><thead><tr><th>Vela</th><th class="stick">Atleta</th><th>Clube</th><th>Peso (kg)</th><th>Grupo</th></tr></thead><tbody>${H.map(e=>`<tr><td>${esc(sailAt(e,st.id))}</td><td class="stick">${esc(e.name)}</td><td>${esc(e.club)}</td><td><input class="small" inputmode="decimal" maxlength="5" style="width:5em" data-peso="${e.id}" data-orig="${esc(kg(e))}" value="${esc(kg(e))}" ${okP?'':'disabled'} aria-label="peso de ${esc(e.name)}"></td><td>${grupo(e)}</td></tr>`).join('')}</tbody></table></div>
   <p class="note">${media?`Média: <b>${media} kg</b>, com o peso de ${T.length} dos ${H.length} homens inscritos.`:'Ainda não há pesos gravados.'}</p><div class="row"><button class="pri" data-act="pesogravar" ${okP?'':'disabled'}>Gravar pesos</button></div>`:'<div class="empty">Ainda não há homens inscritos nesta classe.</div>'}</div>`; }
function secPresencas(){
  const st=stage(V.stage), CL=usaCls(classesDe(st)); const pres=S.present[st.id]||{};
  if(!CL.length) return stageSelect(()=>true)+'<div class="empty">Esta prova ainda não tem classes.</div>';
  const ents=S.entries[V.cls].filter(e=>!isOut(st.id,e.id)||pres[e.id]).sort(bySailClub);
  const can=e=>canStage(st)||canEntry(e);
  return `${stageSelect(()=>true)}${clsTabs(V.cls,'data-cls',CL)}<p class="note">Marque quem está inscrito nesta etapa. Quem não estiver marcado e não tiver resultados não conta na classificação da etapa.</p>
   ${canStage(st)?`<div class="row" style="margin-bottom:8px"><button class="sm" data-act="presall">Marcar todos</button><button class="sm ghost" data-act="presnone">Desmarcar todos</button></div>`:''}
   <div class="scroll"><table><thead><tr><th>Presente</th><th class="stick">Atleta</th><th>Vela</th><th>Clube</th><th>Cat.</th></tr></thead><tbody>
   ${ents.map(e=>`<tr><td><input type="checkbox" data-pres="${e.id}" ${pres[e.id]?'checked':''} ${can(e)?'':'disabled'} aria-label="presente"></td><td class="stick">${esc(e.name)}</td><td>${esc(e.sail)}</td><td>${esc(e.club)}</td><td>${esc(entCats(V.cls,e,stageYear(st),st.id).join(' · '))}</td></tr>`).join('')}</tbody></table></div>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="savepres">Gravar presenças</button></div>`;
}
/* Piscos das categorias. Com ano de nascimento, o escalão é calculado e o pisco não se muda à mão (sem data-f: também não é lido ao gravar) */
function catCell(c,e,ed,ry,nasc){ const by=birthYear(nasc), auto=by>1900, k0=auto?catIdade(c.cats,ry-by):'', ks=c.cats.filter(k=>!PESO_CATS.includes(k));
  return `<div class="catsel" style="grid-template-columns:repeat(${Math.max(1,Math.ceil(ks.length/2))},max-content)">${ks.map(k=>auto&&AGE_CATS[k]?`<label class="auto${k===k0?' sim':''}" title="Calculado pela data de nascimento"><input type="checkbox" data-catauto="${k}" tabindex="-1" aria-disabled="true" ${k===k0?'checked':''}>${k}</label>`:`<label><input type="checkbox" data-ent="${e.id}" data-f="cat" data-cat="${k}" ${(e.cats||[]).includes(k)?'checked':''} ${ed?'':'disabled'}>${k}</label>`).join('')}</div>`; }
document.addEventListener('input',ev=>{ const t=ev.target; if(!t||!t.dataset||!t.dataset.ent||t.dataset.f!=='nasc') return; const c=cls(V.cls), e=(S.entries[V.cls]||[]).find(x=>x.id===t.dataset.ent), cx=t.closest('tr')&&t.closest('tr').querySelector('.catsel'); if(!c||!e||!cx) return;
  cx.querySelectorAll('[data-f="cat"]:not([disabled])').forEach(i=>{ e.cats=(e.cats||[]).filter(k=>k!==i.dataset.cat); if(i.checked) e.cats.push(i.dataset.cat); });
  cx.outerHTML=catCell(c,e,true,refYear(),t.value||(t.dataset.orig?'':e.id in ANO0?ANO0[e.id]:e.birth)); });
document.addEventListener('click',ev=>{ if(ev.target&&ev.target.dataset&&ev.target.dataset.catauto) ev.preventDefault(); });
function secInscritos(){
  if(CRU) return CRU.emPreparacao;
  if(!cls(V.cls)) usaCls(clsCampeonato());
  const c=cls(V.cls), ents=S.entries[V.cls].slice().sort(bySailClub), ry=refYear();
  const proprias=S.stages.filter(st=>st.prova&&classesDe(st).some(k=>k.prova)).map(st=>`<p class="note" style="margin:8px 0 2px"><b>${esc(st.name)}</b> · lista própria</p>${clsTabs(V.cls,'data-cls',classesDe(st).filter(k=>k.prova))}`).join('');
  return `${cardLicencas()}${clsTabs(V.cls)}${proprias}${pendTxt()}<p class="note">${ents.length} inscritos. ${isAdmin()?'Pode alterar todos.':'Pode alterar os atletas do seu clube.'} Com a data de nascimento preenchida, a categoria de idade é calculada sozinha em cada etapa, pelos anos que o atleta faz no ano da etapa (aqui mostrada para ${ry}). Sem data, marque-a à mão. FEM marca-se sempre à mão. A data de nascimento completa só se vê com sessão iniciada; na página pública aparece só o ano.</p>
   <div class="scroll tabinsc"><table><thead><tr><th>Vela</th><th class="stick">Atleta</th><th>Lic. desp.</th><th>Nascimento</th><th>Clube</th><th>Categorias</th><th></th></tr></thead><tbody>
   ${ents.map(e=>{ const ed=canEntry(e), fx=!!e.ant&&!isAdmin(); return `<tr><td>${ed&&!velaGelada()?`<input class="sail" data-ent="${e.id}" data-f="sail" value="${esc(e.sail)}">`:esc(e.sail)}</td>
     <td class="stick">${ed&&!fx?`<input data-ent="${e.id}" data-f="name" value="${esc(e.name)}" style="width:12.5em">`:esc(e.name)}${idadeAviso(V.cls,e)}</td>
     <td>${lxDe(e.ld)?esc(ldV(e.ld)):ed&&!(fx&&e.ld)?`<input class="small" data-ent="${e.id}" data-f="ld" value="${esc(e.ld)}">`:esc(e.ld)}</td>
     <td>${nascCell(e,ed&&!(fx&&nascOf(e)))}</td>
     <td>${isAdmin()||listaPropriaMinha()?`<select data-ent="${e.id}" data-f="club">${S.clubs.some(k=>k.code===e.club)?'':`<option value="${esc(e.club)}" selected>${esc(e.club||'—')}</option>`}${S.clubs.map(k=>`<option value="${k.code}" ${k.code===e.club?'selected':''}>${esc(k.code)}</option>`).join('')}</select>`:esc(e.club)}</td>
     <td>${catCell(c,e,ed,ry,e.birth)}</td>
     <td>${ed?`<button class="sm ghost" data-act="delent" data-id="${e.id}">Retirar</button>`:''}</td></tr>`; }).join('')}
   </tbody></table></div>
   <div class="row" style="margin-top:12px"><button data-act="addent">+ Novo atleta</button><button class="pri" data-act="saveents">Gravar inscritos</button></div>`;
}

/* ---------- Atletas do clube (ficha permanente: a AFWP vê todos) ----------
   Os dados são os mesmos dos «Inscritos» (S.entries). Os contactos vêm do servidor, são só de leitura
   (só o próprio atleta os muda, na sua conta) e nunca entram nos dados públicos. */
let CA={tk:null,c:null,err:'',busy:false};
async function loadContactos(){ if(CA.busy) return; CA.busy=true; const tk=CAP.code; let c=null, err='';
  try{ const r=JSON.parse(await gasCall('atletasContactos',tk||'')); if(r.ok) c=r.c||{}; else err=r.code||'erro'; }catch(e){ err=String(e&&e.message||e); }
  CA={tk,c,err,busy:false}; render(); }
const eMenor = nasc => { const d=isoBirth(nasc), h=hojeISO(); return !!d && String(+h.slice(0,4)-18)+h.slice(4) < String(d); };
function caLinhas(){
  const meu=x=>isAdmin()||x.club===V.club, M=new Map();
  const chave=x=>ldN(x.ld)||'n:'+norm(x.name)+'|'+(birthYear(x.birth)||'');
  clsCampeonato().forEach(c=>(S.entries[c.id]||[]).forEach(e=>{ if(!meu(e)) return; const k=chave(e);
    const r=M.get(k)||{k,name:e.name,ld:e.ld,birth:e.birth,club:e.club,ins:[],ant:null}; r.ins.push({c,e}); if(!r.birth) r.birth=e.birth; M.set(k,r); }));
  Object.values(S.anteriores||{}).forEach(a=>{ const k=chave(a), r=M.get(k); if(r){ r.ant=a; return; }
    if(meu(a)&&!antInscrito(a).length) M.set(k,{k,name:a.name,ld:a.ld,birth:a.birth,club:a.club,ins:[],ant:a}); });
  return [...M.values()].sort((a,b)=>String(a.club).localeCompare(String(b.club))||String(a.name).localeCompare(String(b.name),'pt'));
}
function caContactos(r){
  const falta=t=>`<span class="mute">${t}</span>`;
  if(!CA.c) return {conta:falta(CA.err?'—':'…'),tel:'',email:'',resp:'',};
  const x=ldN(r.ld)?CA.c[ldN(r.ld)]:null;
  if(!x) return {conta:'<span class="badge b-prov">sem conta</span>',tel:falta('—'),email:falta('—'),resp:falta('—')};
  if(x.bloq) return {conta:'<span class="badge b-prov" title="A data de nascimento da conta não é igual à da inscrição. Fale com a AFWP.">conta por confirmar</span>',tel:falta('—'),email:falta('—'),resp:falta('—')};
  const tel=v=>v?`<a href="tel:${esc(String(v).replace(/\s/g,''))}">${esc(v)}</a>`:'', mail=v=>v?`<a href="mailto:${esc(encodeURIComponent(v).replace(/%40/g,'@'))}">${esc(v)}</a>`:'';
  const resp=[esc(x.respNome||''),tel(x.respTel),mail(x.respEmail)].filter(Boolean).join('<br>');
  return {conta:'<span class="badge">com conta</span>',tel:tel(x.tel)||'<span class="badge b-prov">em falta</span>',email:mail(x.email)||'<span class="badge b-prov">em falta</span>',
    resp:resp||(x.menor?'<span class="badge b-prov">em falta</span>':falta('—'))};
}
function secAtletasClube(){
  if(CA.tk!==CAP.code&&!CA.busy) { CA={tk:null,c:null,err:'',busy:false}; loadContactos(); }
  if(!CONF.c&&!CONF.err&&!CONF.busy) loadConf();
  const filtro=V.caf||'todos', clube=isAdmin()?(V.cacl||''):'', todos=caLinhas().filter(r=>!clube||r.club===clube);
  const n={todos:todos.length, ins:todos.filter(r=>r.ins.length).length}; n.nao=n.todos-n.ins;
  const L=todos.filter(r=>filtro==='todos'||(filtro==='ins'?r.ins.length:!r.ins.length)), gel=velaGelada(), q=norm(V.caq||'');
  const linha=r=>{ const c=caContactos(r), livres=MOD==='cru'?[]:clsCampeonato().filter(k=>!r.ins.some(x=>x.c.id===k.id)&&idadeOk(k,r.birth));
    const velas=r.ins.map(({c:k,e})=>`<div class="row" style="gap:6px;flex-wrap:nowrap;margin-bottom:4px"><span style="min-width:6em">${esc(k.name)}</span>${gel?esc(e.sail):`<input class="sail" style="width:5.5em" data-cav="${k.id}|${e.id}" value="${esc(e.sail)}" maxlength="20" aria-label="Vela ${esc(k.name)} de ${esc(r.name)}">`}</div>`).join('');
    const nova=livres.length?`<div class="row" style="gap:6px;flex-wrap:nowrap"><select data-cacls="${esc(r.k)}" aria-label="Classe para inscrever ${esc(r.name)}"><option value="">${r.ins.length?'+ outra classe':'classe'}</option>${livres.map(k=>`<option value="${k.id}" ${!r.ins.length&&r.ant&&r.ant.cls===k.id?'selected':''}>${esc(k.name)}</option>`).join('')}</select>${r.ins.length?'':`<input class="sail" style="width:5.5em" data-casail="${esc(r.k)}" value="${esc(r.ant?r.ant.sail:'')}" placeholder="vela" maxlength="20" aria-label="Vela de ${esc(r.name)}">`}<button type="button" class="sm ghost" data-act="cains" data-k="${esc(r.k)}">Inscrever</button></div>`:'';
    const nq=norm(r.name+' '+ldV(r.ld)+' '+r.ins.map(x=>x.e.sail).join(' ')+' '+(r.ins.length||!r.ant?'':r.ant.sail));
    return `<tr data-caq="${esc(nq)}"${q&&!nq.includes(q)?' hidden':''}><td class="stick"><b>${esc(r.name)}</b><div class="mute" style="font-size:.85em">L.D. ${esc(ldV(r.ld)||'em falta')} · ${birthYear(r.birth)||'ano em falta'}${isAdmin()?' · '+esc(r.club):''}</div></td>
     <td>${r.ins.length?'<span class="badge">inscrito</span>':'<span class="badge b-prov">não inscrito</span>'}</td><td>${velas}${nova}</td><td>${c.conta}</td><td>${[c.tel,c.email].filter(Boolean).join('<br>')}</td><td>${c.resp}</td></tr>`; };
  const chips=[['todos','Todos'],['ins','Inscritos'],['nao','Não inscritos']].map(([k,t])=>`<button type="button" class="chip" data-act="caf" data-v="${k}" aria-pressed="${filtro===k}">${t} (${n[k]})</button>`).join('');
  const sel=isAdmin()?`<label class="f">Clube<select id="caClube"><option value="">todos</option>${S.clubs.map(k=>`<option value="${k.code}" ${k.code===clube?'selected':''}>${esc(k.code)}</option>`).join('')}</select></label>`:'';
  const aviso=CA.err?`<div class="msg warn">Não foi possível ler os contactos (${esc(CA.err)}). <button type="button" class="linkbtn" data-act="careler">Tentar outra vez</button></div>`:'';
  return `<div class="card"><h2>Atletas${isAdmin()?'':' do clube'}</h2><p class="note">Todos os atletas, inscritos ou não em ${esc(S.season)}. O que mudar aqui muda também em «Inscritos». O nome, a licença e a data de nascimento só se veem. O telefone, o e-mail e os dados do responsável (nos menores) são preenchidos pelo próprio atleta, na conta dele.${gel?' <b>As velas estão congeladas: a etapa está a decorrer.</b>':''}</p>
   <div class="row" style="align-items:flex-end;margin-bottom:8px"><label class="f">Procurar<input id="caq" type="search" value="${esc(V.caq||'')}" placeholder="nome, L.D. ou vela" autocomplete="off"></label>${sel}</div>
   <div class="tabs" role="group" aria-label="Filtro">${chips}</div>${aviso}
   ${L.length?`<div class="scroll"><table><thead><tr><th class="stick">Atleta</th><th>Época</th><th>Classe · vela</th><th>Conta</th><th>Telefone · e-mail</th><th>Responsável</th></tr></thead><tbody>${L.map(linha).join('')}</tbody></table></div>
   ${L.some(r=>r.ins.length)&&!gel?'<div class="row" style="margin-top:12px"><button type="button" class="pri" data-act="cavsave">Gravar velas</button></div>':''}`:'<div class="empty">Sem atletas.</div>'}</div>`;
}
/* Passa para S.entries as velas alteradas (as etapas já feitas ficam com a vela antiga) */
function caLerVelas(){ let n=0; document.querySelectorAll('[data-cav]').forEach(i=>{ const [cid,eid]=i.dataset.cav.split('|'), e=(S.entries[cid]||[]).find(x=>x.id===eid), v=i.value.trim();
    if(e&&v&&v!==e.sail&&(isAdmin()||e.club===V.club)){ mudaVela(e,v); n++; } }); return n; }
async function caGravar(){ if(!caLerVelas()){ V.msg=['ok','Não há alterações para gravar.']; render(); return; }
  const ok=await save(`${isAdmin()?'AFWP':clubName(V.club)}: velas atualizadas`); if(ok!==false) DIRTY=false; }
async function caInscrever(k){
  const r=caLinhas().find(x=>x.k===k); if(!r) return;
  const sel=document.querySelector(`[data-cacls="${CSS.escape(k)}"]`), inp=document.querySelector(`[data-casail="${CSS.escape(k)}"]`);
  const cid=sel?sel.value:'', c=cid&&cls(cid), base=r.ins[0]&&r.ins[0].e;
  const sail=(inp?inp.value:base?base.sail:'').trim();
  if(!c){ V.msg=['err','Escolha a classe.']; render(); return; }
  if(!sail){ V.msg=['err','Escreva o número de vela.']; render(); return; }
  if(foilOutra(c,new Set(r.ins.map(x=>x.c.id)))){ V.msg=['err',FOIL2]; render(); return; }
  const velas=caLerVelas();
  if(r.ant&&(isAdmin()||r.ant.club===V.club)){
    if(velas&&await save(`${isAdmin()?'AFWP':clubName(V.club)}: velas atualizadas`)===false) return;
    DIRTY=false; await antEnviar([{k:r.ant.k, cls:cid, sail}]); return; }
  if(!base) return;
  const e={id:cid+'-n'+uid(),sail,name:base.name,ld:base.ld,club:base.club,cats:(c.cats||[]).includes('FEM')?(base.cats||[]).filter(x=>x==='FEM'):[]};
  if(base.birth) e.birth=base.birth; if(base.ant){ e.ant=base.ant; if(base.antk) e.antk=base.antk; }
  (S.entries[cid]=S.entries[cid]||[]).push(e);
  const ok=await save(`${c.name}: ${base.name} inscrito também nesta classe`); if(ok!==false){ DIRTY=false; V.msg=['ok',`${base.name} inscrito em ${c.name}.`]; render(); }
}
document.addEventListener('input', ev=>{ const t=ev.target; if(!t) return;
  if(t.id==='caq'){ V.caq=t.value; const q=norm(t.value); document.querySelectorAll('tr[data-caq]').forEach(tr=>tr.hidden=!!q&&!tr.dataset.caq.includes(q)); }
  else if(t.dataset&&t.dataset.cav) DIRTY=true; });
document.addEventListener('change', ev=>{ if(ev.target&&ev.target.id==='caClube'){ V.cacl=ev.target.value; V.msg=null; render(); } });

/* ---------- Fechar a época (só AFWP) ----------
   O histórico é calculado aqui (o motor de pontuação está na página); o servidor faz as cópias de segurança,
   guarda o histórico, abre a época nova (mesmas etapas e clubes, sem inscritos) e guarda a lista de atletas. */
function histTabela(id,nome,clsId,T,labelFn){ const yr=tableYear(T), one=T.races.every(r=>r.stage===T.races[0]?.stage)?T.races[0]?.stage:null;
  return {id, name:nome, races:T.races.map(labelFn), rows:T.rows.map(r=>{ const e=entryById(clsId,r.id), k=clsDoAtleta(clsId,r.id), J=(T.frota||[]).length>1;
    return {rank:r.rank, sail:sailAt(e,one)||'', name:e.name, club:e.club||'', cats:[...(J?[cls(k).name]:[]),...entCats(k,e,yr,one)], total:fmt(r.total), nett:fmt(r.nett),
      r:r.pts.map((p,k)=>{ const t=fmt(p)+(r.codes[k]?' '+r.codes[k]:''); return r.disc[k]?'('+t+')':t; })}; })}; }
const provasComResultados = () => S.stages.filter(st=>st.prova&&stageStarted(st));
/* O fecho desta página é o da vela ligeira: o que for de cruzeiros («mod:'cru'») fica de fora. */
const daLigeira = x => !!x && x.mod!=='cru';
const rkDoFecho = () => rkLista().filter(r=>daLigeira(r)&&rkClasses(r).length);
const rkPorConfirmar = r => rkEtapas(r).some(st=>S.races.some(x=>x.stage===st.id&&x.status!=='confirmada'));
function histRanking(r,nome,k){ const T=rkTabela(r,nome); if(!T) return null;
  return {id:'rk-'+r.id+'-'+k, name:r.nome+' · '+nome, unit:r.contagem==='prova'?'provas':'regatas', races:T.cols, rows:T.rows.map(x=>(
    {rank:x.rank, sail:x.e.sail||'', name:x.e.name, club:x.e.club||'', cats:x.e.cats||[], total:fmt(x.total), nett:fmt(x.nett),
     r:x.pts.map((p,i)=>{ const t=fmt(p)+(x.codes[i]?' '+x.codes[i]:''); return x.disc[i]?'('+t+')':t; })}))}; }
function historicoDaEpoca(provas, rks=[]){
  const out=[];
  /* Não há ranking anual: cada etapa entra por si. */
  etapas().filter(stageStarted).forEach(st=>clsJuntas(st).forEach(c=>{ const T=etapaTable(c.id,st.id); if(T) out.push(Object.assign(histTabela(st.id+'-'+c.id,st.name+' · '+c.name,c.id,T,rotR),{org:orgCods(st)})); }));
  provasComResultados().filter(st=>provas.includes(st.id)).forEach(st=>clsJuntas(st).forEach(c=>{ const T=etapaTable(c.id,st.id); if(T) out.push(Object.assign(histTabela(st.id+'-'+c.id,st.name+' · '+c.name,c.id,T,rotR),{org:orgCods(st)})); }));
  rkDoFecho().filter(r=>rks.includes(r.id)).forEach(r=>rkClasses(r).forEach((nome,k)=>{ const T=histRanking(r,nome,k); if(T) out.push(T); }));
  return {season:S.season, classes:out}; }
const epocaSeguinte = s => { const a=+String(s).slice(0,4); return a?String(a+1):''; };   // a época do windsurf é o ano civil
const porConfirmar = () => S.races.filter(r=>pontua(stage(r.stage))&&daLigeira(stage(r.stage))&&r.status!=='confirmada');
function fechoForm(){ if(!V.fecho||V.fecho.season!==S.season) V.fecho={season:S.season, nova:epocaSeguinte(S.season), provas:{}, rks:{}, et:{}}; return V.fecho; }
/* Classificações antigas: um ficheiro com uma ou mais épocas anteriores à atual. Cada época do ficheiro substitui a que lá estiver. */
const HANT={L:null,busy:false};
async function pdfHist(t){ const tb=document.querySelector('main table'), M=V.pdf, tx=t.textContent; if(!tb||!M) return; t.disabled=true; t.textContent='A gerar…';
  try{ const JP=await pdfLib(), a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([buildPdf(JP,M,tableData(tb)).output('arraybuffer')],{type:'application/pdf'})); a.download=pdfName(M.file); document.body.append(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },2000); t.textContent=tx; }
  catch(e){ t.textContent='Não foi possível gerar'; } t.disabled=false; }
const histLinha=h=>`<b>${esc(h.season)}</b> · ${h.classes.length} ${h.classes.length===1?'classificação':'classificações'}: ${esc(h.classes.map(c=>`${c.name} (${c.rows.length})`).join('; '))}`;
function cardHistAnt(){ if(!CAP.gas) return ''; if(!S.history&&!HIST.err) loadHistorico().then(()=>render(),()=>render());
  const J=(S.history||[]).filter(h=>h.antigo), L=HANT.L;
  return `<div class="card" style="margin-top:18px" id="histant"><h2>Classificações antigas</h2><p class="note">Épocas anteriores a ${esc(S.season)}, para o Histórico. Escolha o ficheiro (.json) com as classificações: vê primeiro o que traz e só depois grava. Se uma época já lá estiver, é substituída. As épocas fechadas nesta página não se mexem por aqui.</p>
   ${J.length?`<ul class="log">${J.map(h=>`<li>${histLinha(h)} <button class="sm ghost" data-act="histdel" data-id="${esc(h.season)}" ${HANT.busy?'disabled':''}>Retirar</button></li>`).join('')}</ul>`:`<p class="mute">${S.history?'Ainda nenhuma.':HIST.err?'Não foi possível carregar o Histórico.':'A carregar…'}</p>`}
   <div class="row"><label class="btn" style="cursor:pointer">Escolher ficheiro<input type="file" accept=".json,application/json" data-histant="1" style="display:none" ${HANT.busy?'disabled':''}></label></div>
   ${L?`<h3>O ficheiro traz</h3><ul class="log">${L.map(h=>`<li>${histLinha(h)}</li>`).join('')}</ul><div class="row"><button class="pri" data-act="histimp" ${HANT.busy?'disabled':''}>${HANT.busy?'A gravar…':'Gravar no Histórico'}</button></div>`:''}</div>`; }
function histValida(L){ if(!Array.isArray(L)||!L.length) return 'O ficheiro não tem épocas.';
  for(const h of L){ if(!h||!/^(19|20)\d\d$/.test(h.season||'')||h.season>=S.season) return `A época «${(h&&h.season)||''}» não serve: tem de ser anterior a ${S.season}.`; if(!Array.isArray(h.classes)||!h.classes.length) return `A época ${h.season} não tem classificações.`;
    for(const c of h.classes) if(!c||!c.id||!c.name||!Array.isArray(c.races)||!Array.isArray(c.rows)||c.rows.some(r=>!r||!r.name||!Array.isArray(r.cats)||!Array.isArray(r.r)||r.r.length!==c.races.length)) return `${h.season}: a classificação «${(c&&c.name)||''}» está incompleta.`; }
  return new Set(L.map(h=>h.season)).size<L.length?'O ficheiro tem épocas repetidas.':''; }
document.addEventListener('change',async ev=>{ const t=ev.target; if(!t||!t.dataset||!t.dataset.histant||!t.files||!t.files[0]) return; HANT.L=null; V.msg=null;
  try{ const L=JSON.parse(await t.files[0].text()), m=histValida(L); if(m) V.msg=['err',m]; else HANT.L=L.sort((a,b)=>b.season.localeCompare(a.season)); }catch(e){ V.msg=['err','Este ficheiro não se consegue ler. Tem de ser o ficheiro .json das classificações.']; } render(); });
const HANT_ERR={denied:'A sessão expirou ou não tem permissão. Saia e entre outra vez.',busy:'O servidor está ocupado. Tente outra vez.',fechada:'Uma dessas épocas foi fechada nesta página e não se substitui por aqui.',ficheiro:'O servidor não aceitou o ficheiro.',fn:'O servidor ainda não tem esta função: falta fazer «Implementar» no Apps Script.'};
function histAccao(a,t){ if(HANT.busy) return; const del=a==='histdel', id=t.dataset.id, L=del?[{season:id,classes:[]}]:HANT.L; if(!L) return;
  askConfirm(del?`Retirar a época ${id} do Histórico?`:`Gravar no Histórico ${L.length===1?'a época '+L[0].season:L.length+' épocas'}? Ficam visíveis para todos.`,async()=>{ HANT.busy=true; V.msg=null; render();
    try{ const r=JSON.parse(await gasCall('importarHistorico',CAP.code||'',L)); HANT.busy=false;
      if(!r.ok) V.msg=['err','Não foi gravado. '+(HANT_ERR[r.code]||r.code)]; else { delete S.history; HIST.p=null; await recarregarEstado(); try{ await loadHistorico(); }catch(e){} HANT.L=null; V.hseason=0; V.hcls=null; V.hcat=''; V.msg=['ok',del?`Época ${id} retirada do Histórico.`:'Gravado. Já está visível em «Histórico».']; } }
    catch(e){ HANT.busy=false; V.msg=['err','Sem resposta do servidor. Atualize a página e veja o Histórico antes de tentar outra vez.']; } render(); }); }
function secEpoca(){
  if(MOD!=='lig') return '<div class="card" style="margin-top:18px"><h2>Fechar a época</h2><p class="note">O fecho da época dos cruzeiros ainda está em preparação.</p></div>';
  const F=fechoForm(), pc=porConfirmar(), H=historicoDaEpoca([]), semRegatas=etapas().filter(st=>daLigeira(st)&&!stageStarted(st));
  const nomes=[...new Set(pc.map(r=>`${stage(r.stage).name} · ${cls(r.cls)?.name} R${r.n}`))];
  const bloqueio=!CAP.gas?'Só disponível com sessão iniciada na página.':pc.length?`Há ${pc.length} regata(s) do campeonato por confirmar: ${nomes.slice(0,8).join('; ')}${nomes.length>8?'…':''}.`:!H.classes.length?'Ainda não há resultados nesta época.':'';
  const provas=provasComResultados().filter(daLigeira), rks=rkDoFecho();
  return `<div class="card"><h2>Fechar a época ${esc(S.season)}</h2>
   <p class="note">Ao fechar: a classificação de cada etapa, e o que marcar abaixo, passa para o Histórico e abre a época nova sem inscritos, regatas, avisos, sinais, documentos das etapas nem pedidos ao júri. Clubes, utilizadores, regras de descarte e documentos gerais mantêm-se. Antes de mexer, é guardada uma cópia de segurança no Drive. <b>Não há botão para voltar atrás.</b></p>
   ${bloqueio?`<div class="msg warn">${esc(bloqueio)}</div>`:''}
   ${semRegatas.length&&!bloqueio?`<div class="msg warn">Atenção: ${semRegatas.length} etapa(s) sem regatas (${esc(semRegatas.map(s=>s.name).join(', '))}).</div>`:''}
   <h3>Vai para o Histórico</h3><p class="note">${H.classes.length?H.classes.map(c=>`${esc(c.name)} (${c.rows.length})`).join(' · '):'Nada por agora.'}</p>
   ${rks.length?`<p class="note">Rankings: marque os que também ficam no Histórico.</p>${rks.map(r=>`<label class="row" style="gap:6px"><input type="checkbox" data-frk="${esc(r.id)}" ${F.rks[r.id]!==false?'checked':''}> ${esc(r.nome)}${rkPorConfirmar(r)?' <span class="mute">(tem regatas por confirmar)</span>':''}</label>`).join('')}`:''}
   ${provas.length?`<p class="note">Outras provas: marque as que também ficam no Histórico.</p>${provas.map(st=>`<label class="row" style="gap:6px"><input type="checkbox" data-fprova="${st.id}" ${F.provas[st.id]?'checked':''}> ${esc(st.name)}</label>`).join('')}`:''}
   <h3>Época nova</h3><label class="f">Época<input id="fNova" value="${esc(F.nova)}" style="width:8em"></label>
   <p class="note">Marque as etapas que se mantêm e escreva as datas (pode deixar em branco e preencher depois, em «Calendário e regras», onde também acrescenta etapas novas).</p>
   <div class="scroll"><table><thead><tr><th>Manter</th><th>Etapa</th><th>Clube</th><th>Datas</th></tr></thead><tbody>
   ${etapas().filter(daLigeira).map(st=>{ const x=F.et[st.id]||{on:true,dates:''}; return `<tr><td><input type="checkbox" data-fet="${st.id}" ${x.on?'checked':''} aria-label="manter"></td><td>${esc(st.name)}</td><td>${esc(st.club||'a definir')}</td><td><input data-fdat="${st.id}" value="${esc(x.dates)}" placeholder="ex.: 20 a 23 de março de 2028" style="width:14em"></td></tr>`; }).join('')}</tbody></table></div>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="fecharepoca" ${bloqueio?'disabled':''}>Fechar a época ${esc(S.season)}</button></div></div>${cardHistAnt()}${cardReabrir()}`;
}
/* Por precaução: desfazer o último fecho, a partir das cópias que o servidor guardou. */
const feitoNaEpoca = () => `${clsCampeonato().reduce((n,c)=>n+(S.entries[c.id]||[]).length,0)} inscrição(ões) e ${S.races.length} regata(s)`;
function cardReabrir(){ if(!S.fechada||!CAP.gas) return '';
  return `<div class="card" style="margin-top:18px"><h2>Reabrir a época ${esc(S.fechada)}</h2><p class="note">Só para corrigir um engano no fecho. Volta tudo ao que estava antes de fechar (regatas, inscritos, calendário, avisos, pedidos ao júri, contas de «Chegadas») e a época ${esc(S.fechada)} sai do Histórico. <b>Perde-se o que foi feito na época ${esc(S.season)}</b> (agora: ${feitoNaEpoca()}); fica uma cópia no Drive.</p>
   <div class="row" style="margin-top:8px"><button class="ghost" data-act="reabrirepoca">Reabrir a época ${esc(S.fechada)}</button></div></div>`; }
async function pedirReabrir(){
  if(MOD!=='lig') return;
  const erro=m=>{ V.msg=['err',m]; render(); };
  await recarregarEstado(); render(); if(!S.fechada) return;
  askConfirm(`Reabrir a época ${S.fechada}? Perde-se o que foi feito na época ${S.season}: ${feitoNaEpoca()}.`, async ()=>{
    V.msg=['warn','A reabrir… não feche a página.']; render();
    try{
      const r=JSON.parse(await gasCall('reabrirEpoca',CAP.code||'',S.rev||0,MOD));
      if(!r.ok) return erro(FECHO_ERR[r.code]||'Não foi possível reabrir ('+r.code+').');
      delete S.history; HIST.p=null; IR.m={}; ADR.m={}; await recarregarEstado();
      V.fecho=null; V.ant=null; V.slStage=null; V.stage=(S.stages[0]||{}).id; V.hseason=0; V.hcls=null;
      V.msg=['ok',`A época ${r.season} está outra vez aberta.`]; render();
    }catch(e){ erro('Sem resposta do servidor. Atualize a página e veja em que época está.'); }
  });
}
function readFecho(){ const F=fechoForm(), n=document.getElementById('fNova'); if(n) F.nova=n.value.trim();
  document.querySelectorAll('[data-fprova]').forEach(i=>F.provas[i.dataset.fprova]=i.checked);
  document.querySelectorAll('[data-frk]').forEach(i=>F.rks[i.dataset.frk]=i.checked);
  document.querySelectorAll('[data-fet]').forEach(i=>{ const d=document.querySelector(`[data-fdat="${i.dataset.fet}"]`); F.et[i.dataset.fet]={on:i.checked, dates:d?d.value.trim():''}; });
  return F; }
const FECHO_ERR={denied:'A sessão expirou ou não tem permissão. Saia e entre outra vez.',busy:'O servidor está ocupado. Tente outra vez.',conflict:'Alguém gravou alterações entretanto. Confirme os dados e carregue outra vez.',epoca:'Escreva a época nova no formato 2028 (posterior à atual).',provisorias:'Há regatas por confirmar.',etapas:'Marque pelo menos uma etapa.',semcopia:'Não há cópia do último fecho para repor.',fn:'O servidor ainda não tem esta função: falta fazer «Implementar» no Apps Script.'};
async function pedirFecho(){
  if(MOD!=='lig') return;
  const F=readFecho(), et=etapas().filter(st=>daLigeira(st)&&F.et[st.id]?.on);
  const erro=m=>{ V.msg=['err',m]; render(); };
  if(!/^20\d\d$/.test(F.nova)||F.nova<=S.season) return erro(FECHO_ERR.epoca);
  if(!et.length) return erro(FECHO_ERR.etapas);
  askConfirm(`Fechar a época ${S.season} e abrir a época ${F.nova} com ${et.length} etapa(s)? Não há botão para voltar atrás.`, async ()=>{
    V.msg=['warn','A fechar a época… não feche a página.']; render();
    try{
      await recarregarEstado();
      const d={rev:S.rev||0, mod:MOD, nova:F.nova, historico:historicoDaEpoca(Object.keys(F.provas).filter(k=>F.provas[k]), rkDoFecho().filter(r=>F.rks[r.id]!==false).map(r=>r.id)), etapas:et.map(st=>({de:st.id, dates:F.et[st.id].dates}))};
      const r=JSON.parse(await gasCall('fecharEpoca',CAP.code||'',d));
      if(!r.ok) return erro(FECHO_ERR[r.code]||'Não foi possível fechar a época ('+r.code+').');
      delete S.history; HIST.p=null; IR.m={}; ADR.m={}; await recarregarEstado();
      V.fecho=null; V.ant=null; V.slStage=null; V.stage=(S.stages[0]||{}).id; V.hseason=0; V.hcls=null;
      V.msg=['ok',`Época ${d.nova} aberta. As classificações de ${d.historico.season} estão no Histórico.`]; render();
    }catch(e){ erro('Sem resposta do servidor. Atualize a página e veja em que época está antes de tentar outra vez.'); }
  });
}

/* ---------- Inscrição rápida: atletas de épocas anteriores ---------- */
const antClasses = () => isCoach()?coachCls():clsCampeonato();
const temAnteriores = () => CAP.gas&&Object.keys(S.anteriores||{}).length>0;
const antInscrito = a => clsCampeonato().filter(c=>(S.entries[c.id]||[]).some(e=>e.antk===a.k||e.id===a.id||(a.ld&&ldN(e.ld)===ldN(a.ld))));
function secAnteriores(){
  if(CRU) return CRU.emPreparacao;
  const CL=antClasses(); if(!CL.length) return '<div class="empty">Ainda não tem classes atribuídas. Fale com a AFWP.</div>';
  const A=V.ant||(V.ant={sel:{},clube:''});
  const todos=Object.values(S.anteriores||{}).filter(a=>isAdmin()?(!A.clube||a.club===A.clube):a.club===V.club).sort((a,b)=>String(a.club).localeCompare(String(b.club))||String(a.name).localeCompare(String(b.name),'pt'));
  const linha=a=>{ const ja=antInscrito(a), x=A.sel[a.k]||{}, cid=x.cls!==undefined?x.cls:(CL.some(c=>c.id===a.cls)?a.cls:''), sail=x.sail!==undefined?x.sail:a.sail;
    return `<tr${ja.length?' class="mute"':''}><td><input type="checkbox" data-ant="${esc(a.k)}" ${x.on?'checked':''} aria-label="inscrever"></td><td class="stick">${esc(a.name)}${ja.length?`<div style="font-size:.85em">✓ inscrito: ${esc(ja.map(c=>c.name).join(', '))}</div>`:''}</td><td>${esc(ldV(a.ld))}</td><td>${esc(birthYear(a.birth)||'')}</td>${isAdmin()?`<td>${esc(a.club)}</td>`:''}
     <td><select data-antcls="${esc(a.k)}"><option value="">escolher</option>${CL.map(c=>`<option value="${c.id}" ${c.id===cid?'selected':''}>${esc(c.name)}</option>`).join('')}</select></td><td><input class="sail" data-antsail="${esc(a.k)}" value="${esc(sail)}"></td></tr>`; };
  const filtro=isAdmin()?`<label class="f">Clube<select id="antClube"><option value="">todos</option>${S.clubs.map(k=>`<option value="${k.code}" ${k.code===A.clube?'selected':''}>${esc(k.code)}</option>`).join('')}</select></label>`:'';
  const lista=todos.length?`<div class="scroll"><table><thead><tr><th>Inscrever</th><th class="stick">Atleta</th><th>Lic. desp.</th><th>Ano</th>${isAdmin()?'<th>Clube</th>':''}<th>Classe</th><th>Vela</th></tr></thead><tbody>${todos.map(linha).join('')}</tbody></table></div>
    <div class="row" style="margin-top:12px"><button class="pri" data-act="antinscrever">Inscrever os marcados</button></div>`:'<div class="empty">Sem atletas de épocas anteriores.</div>';
  const transf=isAdmin()?'':`<div class="card" style="margin-top:18px"><h2>Atleta que veio de outro clube</h2><p class="note">Escreva a licença desportiva e a data de nascimento. Se conferirem, o atleta fica inscrito pelo ${esc(clubName(V.club))}.</p>
    <div class="row"><label class="f">Lic. desportiva<input id="trLd" class="small"></label><label class="f">Data de nascimento<input id="trNasc" type="date"></label>
    <label class="f">Classe<select id="trCls">${CL.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label><label class="f">Vela<input id="trSail" class="sail" placeholder="a anterior"></label></div>
    <div class="row" style="margin-top:8px"><button data-act="anttransf">Inscrever</button></div></div>`;
  return `<div class="card"><h2>Inscrever atletas de épocas anteriores · ${esc(S.season)}</h2><p class="note">Marque quem continua, confirme a classe e o número de vela e carregue em «Inscrever os marcados». O nome, a licença e a data de nascimento vêm da época anterior e só a AFWP os corrige. ${isCoach()?'Só pode inscrever nas classes que treina. Um atleta que nunca foi inscrito acrescenta-se em «Os meus atletas», com «+ Novo atleta».':'Um atleta novo acrescenta-se no separador Inscritos.'}</p>${filtro}${lista}</div>${transf}`;
}
function readAnt(){ const A=V.ant; if(!A) return;
  document.querySelectorAll('[data-ant]').forEach(i=>{ const k=i.dataset.ant, c=document.querySelector(`[data-antcls="${CSS.escape(k)}"]`), v=document.querySelector(`[data-antsail="${CSS.escape(k)}"]`); A.sel[k]={on:i.checked, cls:c.value, sail:v.value.trim()}; }); }
async function antEnviar(lista){
  V.msg=['warn','A inscrever…']; render();
  try{
    const r=JSON.parse(await gasCall('inscreverAnteriores',CAP.code||'',lista));
    if(!r.ok){ V.msg=['err',FECHO_ERR[r.code]||'Não foi possível inscrever ('+r.code+').']; render(); return false; }
    await recarregarEstado();
    const no=r.recusados||[];
    if(V.ant) lista.forEach(x=>{ if(!no.some(n=>n.k===x.k)) delete V.ant.sel[x.k]; });
    V.msg=[no.length?'warn':'ok',`${r.feitos} atleta(s) inscrito(s).${no.length?' Não aceites: '+no.map(n=>n.nome+' ('+n.motivo+')').join('; ')+'.':''}`]; render(); return !no.length;
  }catch(e){ V.msg=['err','Sem resposta do servidor. Atualize a página e confirme quem ficou inscrito.']; render(); return false; } }
async function antAccao(a){
  if(a==='antinscrever'){ readAnt(); const L=Object.entries(V.ant.sel).filter(([,x])=>x.on).map(([k,x])=>({k, cls:x.cls, sail:x.sail}));
    if(!L.length){ V.msg=['err','Marque pelo menos um atleta.']; render(); return; }
    await antEnviar(L); return; }
  readAnt(); const g=id=>(document.getElementById(id)?.value||'').trim(), k=ldN(g('trLd')), nasc=g('trNasc');
  if(!k||!nasc){ V.msg=['err','Escreva a licença desportiva e a data de nascimento.']; render(); return; }
  await antEnviar([{k, nasc, cls:g('trCls'), sail:g('trSail')||undefined}]); }
document.addEventListener('input', ev=>{ if(ev.target&&ev.target.dataset&&ev.target.dataset.ins) lerIns(); });
['input','change'].forEach(t=>document.addEventListener(t, ev=>{ const i=ev.target; if(!i||!i.dataset||!i.dataset.trnk) return;
  Object.values(V.trNovos||{}).forEach(L=>L.forEach(x=>{ if(x.k===i.dataset.trnk) x[i.dataset.trnf]=i.type==='checkbox'?i.checked:i.value; })); }));
document.addEventListener('change', ev=>{ if(ev.target&&ev.target.dataset&&ev.target.dataset.ins) lerIns(); });
document.addEventListener('change', ev=>{ const t=ev.target; if(t&&t.id==='antClube'&&V.ant){ readAnt(); V.ant.clube=t.value; V.msg=null; render(); }
  else if(t&&t.dataset&&(t.dataset.antcls||t.dataset.antsail)){ const k=t.dataset.antcls||t.dataset.antsail, c=document.querySelector(`[data-ant="${CSS.escape(k)}"]`); if(c) c.checked=true; } });

/* ---------- Inscrições online (Wix Forms) ---------- */
const WIXDOCS=['https://dev.wix.com/docs/api-reference/crm/forms/skills/read-forms-and-submissions','https://dev.wix.com/docs/api-reference/crm/forms/form-submissions/query-submissions-by-namespace'];
const regsVisible = () => (S.regs||[]).filter(r=>r.status==='pend' && (isAdmin() || (V.role==='club' && r.club===V.club)));
const norm = t => String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function clubCode(name){ const n=norm(name); const c=S.clubs.find(k=>norm(k.name)===n||norm(k.code)===n); return c?c.code:''; }
function clsId(name){ const n=norm(name); if(!n) return '';
  const c=clsCampeonato().find(k=>norm(k.name)===n||norm(k.id)===n); if(c) return c.id;
  return ''; }
function birthYear(d){ const m=String(d||'').match(/(\d{4})/); return m?+m[1]:null; }
function isoBirth(d){ d=String(d||'').trim(); let m=d.match(/^(\d{4})-(\d{2})-(\d{2})/); if(m) return d.slice(0,10); m=d.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); return m?`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`:d; }
/* Classes e categorias (só a AFWP): categorias de cada classe (FEM e escalões por idade) e idade máxima para a inscrição */
const clsVazia=c=>!(S.entries[c.id]||[]).length&&!S.races.some(r=>r.cls===c.id)&&!(S.regs||[]).some(r=>r.cls===c.id&&r.status!=='rej');
function secClasses(){ const L=clsCampeonato(), ops=['FEM',...Object.keys(AGE_CATS)];
  const cx=(c,k,on,txt,nota)=>`<label class="row" style="gap:8px;align-items:flex-start;flex-wrap:nowrap;padding:4px 0"><input type="checkbox" data-ccls="${esc(c.id)}" data-ccat="${esc(k)}" ${on?'checked':''} style="margin-top:4px;flex:none"><span>${esc(txt)}<br><small class="mute">${esc(nota)}</small></span></label>`;
  return `<div class="card"><h2>Classes e categorias</h2><p class="note">Marque as categorias de cada classe: aparecem como filtro nas classificações. A idade conta-se pelos anos que o atleta faz no ano da etapa, e cada atleta fica numa só categoria de idade. O FEM acumula: uma mulher aparece na classificação feminina da classe e também no seu escalão de idade.</p>
   <p class="note"><b>Leves e pesados</b>: só homens. Os pesos escrevem-se em cada etapa, no separador «Pesagem»; a página faz a média e separa quem está abaixo da média (leves) de quem está na média ou acima (pesados). O peso nunca aparece ao público. Precisa de FEM, para se saber quem não entra na conta.</p>
   <p class="note"><b>Idade máxima</b>: quem passa dessa idade no ano da etapa não se pode inscrever na classe (vazio = sem limite).</p>
   <p class="note"><b>Regatas por voltas</b>: na folha de chegadas aparece o campo das voltas. Ordena-se primeiro pelas voltas completas e depois pela chegada.</p>
   ${L.map(c=>{ const prop=!c.catsOk&&!(c.cats||[]).length, on=prop?catsProposta(c):c.cats||[], fora=on.filter(k=>!ops.includes(k)&&!PESO_CATS.includes(k)); return `<fieldset style="border:1px solid var(--line);border-radius:10px;margin:14px 0;padding:10px 14px"><legend style="font-weight:700;padding:0 6px">${esc(c.name)}${prop?' <span class="badge b-prov">proposta, por gravar</span>':''}</legend>
     <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:2px 14px">${[...ops,...fora].map(k=>cx(c,k,on.includes(k),k,CAT_TXT[k]||'')).join('')}${cx(c,'Leves',on.includes('Leves'),'Leves e pesados','homens, pela média dos pesos')}</div>
     <div class="row" style="margin-top:8px"><label class="row" style="gap:8px">Idade máxima <input class="small" type="number" min="0" max="99" inputmode="numeric" style="width:7.5em" data-cmax="${esc(c.id)}" value="${idadeMax(c)||''}" placeholder="sem limite" aria-label="${esc(c.name)}: idade máxima"></label><label class="row" style="gap:8px"><input type="checkbox" data-cvoltas="${esc(c.id)}" ${voltasCls(c)?'checked':''}> Regatas por voltas</label>${clsVazia(c)?`<button class="sm ghost" data-act="clsdel" data-id="${esc(c.id)}">Retirar classe</button>`:''}</div></fieldset>`; }).join('')}
   <div class="row" style="margin-top:12px"><button class="pri" data-act="clsgravar">Gravar</button></div>
   <h3>Nova classe</h3><p class="note" style="margin:0 0 8px">Depois de criar, diga em que etapas entra: Calendário e regras → Classes de cada etapa.</p><div class="row"><input id="clsNova" maxlength="40" placeholder="nome da classe" aria-label="Nome da nova classe"><button data-act="clsnova">+ Criar classe</button></div></div>`; }
function lerClasses(){ clsCampeonato().forEach(c=>{ const I=[...document.querySelectorAll(`[data-ccls="${CSS.escape(c.id)}"]`)]; if(!I.length) return;
    let k=I.filter(i=>i.checked).map(i=>i.dataset.ccat); if(k.includes('Leves')){ k=k.filter(x=>x!=='Leves').concat(PESO_CATS); if(!k.includes('FEM')) k.unshift('FEM'); } c.cats=k; c.catsOk=1; delete c.junMax; { const i=document.querySelector(`[data-cvoltas="${CSS.escape(c.id)}"]`); if(i) c.voltas=i.checked?1:0; }
    const v=String(document.querySelector(`[data-cmax="${CSS.escape(c.id)}"]`)?.value||'').trim(); c.idadeMax=v===''?0:Math.max(0,Math.min(99,parseInt(v,10)||0)); }); }
function regCats(r){ const c=cls(r.cls); if(!c) return []; const out=[];
  if(r.gender==='F'&&c.cats.includes('FEM')) out.push('FEM');
  return entCats(r.cls,{cats:out,birth:r.birth},refYear()); }
function regFromValues(sub, kind){
  const v=sub.v||{}, pick=re=>{ const k=Object.keys(v).find(k=>re.test(k)); return k?v[k]:''; };
  const base={at:sub.at, kind, email:pick(/^email_/), phone:pick(/^phone_/), status:'pend'};
  if(kind==='ind'){ const g=pick(/^genero_/);
    const r=Object.assign(base,{sid:sub.id, name:String(pick(/^nome_atleta_/)).trim().toUpperCase(), birth:isoBirth(pick(/^data_nascimento_/)), gender:/^f/i.test(g)?'F':/^m/i.test(g)?'M':'',
      ld:String(pick(/^licenca_/)).trim(), sail:String(pick(/^n_vela_/)).trim(), clubTxt:pick(/^clube_/), cls:clsId(pick(/^classe_/)), clsTxt:pick(/^classe_/)});
    r.club=clubCode(r.clubTxt); r.cats=regCats(r); return [r]; }
  const club=pick(/^clube_/), resp=String(pick(/^responsavel_/)).trim();
  return String(pick(/^atletas_/)).split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map((l,i)=>{ const p=l.split(/\s*[;\t]\s*/);
    const r=Object.assign({},base,{sid:sub.id+'#'+i, resp, line:l, name:(p[0]||'').toUpperCase(), ld:p[1]||'', birth:isoBirth(p[2]||''), cls:clsId(p[3]||''), clsTxt:p[3]||'', sail:p[4]||'',
      gender:/^f/i.test(p[5]||'')?'F':/^m/i.test(p[5]||'')?'M':'', clubTxt:club, club:clubCode(club)});
    r.cats=regCats(r); return r; }); }
function regDup(r){ return r.cls && r.ld ? (S.entries[r.cls]||[]).find(e=>String(e.ld).trim()===String(r.ld).trim()) : null; }
function regProblems(r){ const p=[]; if(!r.name) p.push('sem nome'); if(!r.cls) p.push('classe por escolher'); if(!r.club) p.push('clube por escolher'); if(!r.sail) p.push('sem n.º de vela'); if(r.cls&&r.birth&&!idadeOk(cls(r.cls),r.birth)) p.push('idade acima do limite da classe'); return p; }
function payloadOf(res){ let p=res&&res.payload; if(typeof p==='string'){ try{ p=JSON.parse(p); }catch(e){} }
  if(p&&!Array.isArray(p)&&Array.isArray(p.result)) p=p.result; if(p&&!Array.isArray(p)&&typeof p.result==='string'){ try{ p=JSON.parse(p.result); }catch(e){} }
  if(!Array.isArray(p)&&res&&Array.isArray(res.content)){ for(const b of res.content){ if(b.type==='text'){ const m=b.text.match(/\[[\s\S]*\]/); if(m){ try{ p=JSON.parse(m[0]); break; }catch(e){} } } } }
  return Array.isArray(p)?p:null; }
async function wixFetch(){
  const w=S.wix||{}; if(!CAP.mcp){ V.msg=['err','A ligação ao Wix não está disponível nesta vista.']; render(); return; }
  V.busy='wix'; V.msg=['ok','A ler as inscrições no Wix…']; render();
  const ids=[w.indForm,w.teamForm].filter(Boolean);
  const code=`async () => {
  const ids = ${JSON.stringify(ids)};
  const out = [];
  let cursor = null;
  for (let p = 0; p < 20; p++) {
    const first = { query: { filter: { namespace: "wix.form_app.form", formId: { $in: ids } }, sort: [{ fieldName: "createdDate", order: "ASC" }], cursorPaging: { limit: 100 } } };
    const next = { query: { cursorPaging: { limit: 100, cursor: cursor } } };
    const r = await wix.request({ method: "POST", url: "https://www.wixapis.com/form-submission-service/v4/submissions/namespace/query", body: cursor ? next : first });
    for (const s of (r.data.submissions || [])) out.push({ id: s.id, formId: s.formId, at: s.createdDate, status: s.status, v: s.submissions });
    if (!r.data.metadata || !r.data.metadata.hasNext) break;
    cursor = r.data.metadata.cursors.next;
  }
  return out;
}`;
  try{
    const res=await CAP.mcp.callTool('Wix','ExecuteWixAPI',{siteId:w.siteId, reason:'Ler as inscrições recebidas nos formulários Wix, para a lista de inscritos da página.', sourceDocUrls:WIXDOCS, hasMutations:false, code});
    const subs=payloadOf(res); if(!subs) throw {code:'parse', message:'Resposta do Wix inesperada'};
    const seen=new Set([...(S.wixSeen||[]), ...(S.regs||[]).map(r=>r.sid.split('#')[0])]);
    const fresh=subs.filter(x=>!seen.has(x.id));
    const add=[]; fresh.forEach(x=>add.push(...regFromValues(x, x.formId===w.teamForm?'team':'ind')));
    S.regs=(S.regs||[]).concat(add); S.wixSeen=[...seen, ...fresh.map(x=>x.id)]; w.fetchedAt=new Date().toISOString(); S.wix=w; V.busy=null;
    V.msg=['ok', fresh.length?`${add.length} atleta(s) novo(s) em ${fresh.length} inscrição(ões) do Wix.`:'Não há inscrições novas no Wix.'];
    await save(fresh.length?`Inscrições online: ${add.length} atleta(s) recebido(s)`:null);
  }catch(e){ V.busy=null; const c=e&&e.code;
    const txt = c==='server_not_connected'||c==='selection_required' ? 'O Wix não está ligado à sua conta Claude. Ligue-o em Definições → Conectores e volte a tentar.'
      : c==='needs_reauth' ? 'A ligação ao Wix expirou. Volte a ligar o Wix em Definições → Conectores.'
      : c==='not_in_manifest'||c==='approval_required'||c==='consent_required' ? 'É preciso autorizar esta página a usar o Wix. Carregue de novo no botão e escolha Permitir.'
      : c==='server_unavailable'||c==='upstream_error' ? 'O Wix não respondeu. Tente daqui a um minuto.'
      : c==='tool_error' ? 'O Wix recusou o pedido: '+String(e.message||'').slice(0,200)
      : 'Não foi possível ler o Wix ('+(c||'erro')+').';
    V.msg=['err',txt]; render(); } }
function readRegInputs(){ document.querySelectorAll('[data-reg]').forEach(i=>{ const r=(S.regs||[]).find(x=>x.sid===i.dataset.reg); if(!r||i.disabled) return;
  const f=i.dataset.f, val=i.value.trim(); if(f==='name') r.name=val.toUpperCase(); else r[f]=val; if(f==='cls'||f==='gender'||f==='birth') r.cats=regCats(r); }); }
function acceptReg(r){
  const d=regDup(r);
  if(d){ d.sail=r.sail||d.sail; if(isAdmin()) d.club=r.club||d.club; r.status='ok'; r.entry=d.id; r.note='já inscrito: dados atualizados'; return; }
  const e={id:r.cls+'-w'+uid(), sail:r.sail, name:r.name, ld:r.ld, club:r.club, cats:r.cats||[]}; if(r.antk){ e.ant=true; e.antk=r.antk; } if(birthYear(r.birth)) e.birth=birthYear(r.birth); if(r.gender) e.gender=r.gender;
  S.entries[r.cls].push(e); r.status='ok'; r.entry=e.id; }
function secOnline(){
  const w=S.wix||{}, list=regsVisible(), done=(S.regs||[]).filter(r=>r.status!=='pend'&&(isAdmin()||r.club===V.club)).slice(-30).reverse();
  const kindTxt=r=>r.kind==='team'?`Equipa · ${esc(r.resp||'')}`:'Individual';
  const gi=(S.gforms||{}).importedAt;
  const head = `<p class="note">${isAdmin()?'':'Atletas do seu clube. '}As inscrições feitas nos boletins online (Google Forms) entram sozinhas na lista de inscritos nos dias de prova (ao fim do dia) ou quando a AFWP pede a atualização. Aqui só ficam as que têm dados em falta: corrija e aceite.${gi?' Última importação: '+esc(new Date(gi).toLocaleString('pt-PT'))+'.':''}</p>`;
  const opt=(arr,cur,ph)=>`<option value="">${ph}</option>`+arr.map(([v,t])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(t)}</option>`).join('');
  const rows=list.map(r=>{ const pr=regProblems(r), d=regDup(r);
    return `<tr><td>${esc(new Date(r.at).toLocaleDateString('pt-PT'))}<div class="mute">${kindTxt(r)}</div></td>
     <td class="stick"><input data-reg="${esc(r.sid)}" data-f="name" value="${esc(r.name)}" style="width:15em">${r.line?`<div class="mute" title="linha original">${esc(r.line)}</div>`:''}</td>
     <td><input class="sail" data-reg="${esc(r.sid)}" data-f="sail" value="${esc(r.sail)}"></td>
     <td><input class="small" data-reg="${esc(r.sid)}" data-f="ld" value="${esc(r.ld)}"></td>
     <td><input class="small" type="date" data-reg="${esc(r.sid)}" data-f="birth" value="${esc(/^\d{4}-\d{2}-\d{2}$/.test(r.birth||'')?r.birth:'')}" style="width:9.5em">${r.birth&&!/^\d{4}-\d{2}-\d{2}$/.test(r.birth)?`<div class="mute">${esc(r.birth)}</div>`:''}</td>
     <td><select data-reg="${esc(r.sid)}" data-f="gender">${opt([['F','F'],['M','M']],r.gender,'—')}</select></td>
     <td>${isAdmin()?`<select data-reg="${esc(r.sid)}" data-f="club">${opt(S.clubs.filter(k=>k.code!=='AFWP').map(k=>[k.code,k.code]),r.club,'— clube —')}</select>`:esc(r.club)}${r.club?'':`<div class="mute">${esc(r.clubTxt||'')}</div>`}</td>
     <td><select data-reg="${esc(r.sid)}" data-f="cls">${opt(clsCampeonato().map(c=>[c.id,c.name]),r.cls,'— classe —')}</select>${r.cls?'':`<div class="mute">${esc(r.clsTxt||'')}</div>`}</td>
     <td>${esc((r.cats||[]).join(' · '))}</td>
     <td>${pr.length?`<span class="badge b-prov">${esc(pr.join(', '))}</span>`:''}${r.conferir?'<span class="badge b-prov">confirmar: a data de nascimento não confere com a desta L.D.</span>':''}${d?`<span class="badge">já inscrito (vela ${esc(d.sail)})</span>`:''}<div class="mute">${esc(r.email||'')} ${esc(r.phone||'')}</div></td>
     <td><button class="sm pri" data-act="regok" data-id="${esc(r.sid)}">Aceitar</button><button class="sm ghost" data-act="regno" data-id="${esc(r.sid)}">Recusar</button></td></tr>`; }).join('');
  return `${head}${list.length?`<div class="scroll"><table><thead><tr><th>Recebida</th><th class="stick">Atleta</th><th>Vela</th><th>Lic. desp.</th><th>Nascimento</th><th>Género</th><th>Clube</th><th>Classe</th><th>Cat.</th><th>Notas</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="row" style="margin-top:12px"><button class="pri" data-act="regall">Aceitar todas as que estão completas</button></div>
    <p class="note">Ao aceitar, o atleta entra na lista de inscritos da classe (FEM pelo género; a categoria de idade pelo ano de nascimento, em cada etapa; só nas classes que as têm). Se a licença desportiva já estiver inscrita na classe, só atualiza a vela.</p>`
    :'<div class="empty">Sem inscrições por aceitar.</div>'}
   ${done.length?`<details style="margin-top:14px"><summary>Já tratadas (${done.length})</summary><ul class="log">${done.map(r=>`<li><b>${r.status==='ok'?'Aceite':'Recusada'}</b> · ${esc(r.name)} · ${esc(cls(r.cls)?.name||'')} · ${esc(r.club)}${r.note?' · '+esc(r.note):''}</li>`).join('')}</ul></details>`:''}`;
}

const DOCTYPES=['Regulamento','Anúncio de Regata','Calendário','Nomeação','Instruções de Regata','Aditamento','Comunicado','Resultados oficiais','Outro'];
const okUrl = u => /^https:\/\//.test(u||'');
function docItem(d){ return `<li class="doc"><a href="${okUrl(d.url)?esc(d.url):'#'}" target="_blank" rel="noopener"><span class="dt">${esc(d.type||'Documento')}</span><b>${esc(d.title)}</b><span class="go">Abrir ↗</span></a></li>`; }
function viewDocumentos(){
  const docs=(S.docs||[]).filter(d=>okUrl(d.url));
  const groups=[{id:'',name:NOME_CAMP+' '+S.season}].concat(S.stages.map(st=>({id:st.id,name:nomeEtapa(st),sub:st.dates})));
  const body=groups.map(g=>{ const ds=docs.filter(d=>(d.stage||'')===g.id); if(!ds.length) return '';
    ds.sort((a,b)=>DOCTYPES.indexOf(a.type)-DOCTYPES.indexOf(b.type));
    return `<div class="card docgroup"><h2>${esc(g.name)}</h2>${g.sub?`<p class="note">${esc(g.sub)}</p>`:''}<ul class="docs">${ds.map(docItem).join('')}</ul></div>`; }).join('');
  return `<section class="band"><div class="wrap"><h1>Documentos técnicos</h1><p class="note">Regulamento do campeonato, anúncios e instruções de regata de cada etapa, aditamentos e comunicados.</p>
   ${body||'<div class="empty">Os documentos técnicos da época vão ser publicados aqui.</div>'}</div></section>`;
}
/* AFWP: todos os documentos da época, gerais e das etapas. O ficheiro é carregado aqui e o servidor guarda-o. */
const ADOC={type:'Regulamento',title:'',stage:''};
function secDocs(){
  const docs=S.docs||[], tipos=DOCTYPES.map(t=>`<option ${ADOC.type===t?'selected':''}>${t}</option>`).join('');
  return `<div class="card docsadm" style="margin-top:18px"><h2>Documentos técnicos</h2><p class="note">Escolha o ficheiro no computador ou no telemóvel: a página guarda-o e publica-o no separador «Documentos». Não é preciso ter acesso ao Drive.</p>
   ${docs.length?`<div class="scroll"><table><thead><tr><th>Tipo</th><th>Título</th><th>Etapa</th><th>Ficheiro</th><th></th></tr></thead><tbody>${docs.map(d=>`<tr><td>${esc(d.type)}${d.n?' n.º '+d.n:''}</td><td>${esc(d.title)}</td><td>${esc(d.stage?(stage(d.stage)||{}).name||'':'Geral')}</td><td>${okUrl(d.url)?`<a href="${esc(d.url)}" target="_blank" rel="noopener">abrir ↗</a>`:'—'}${d.fileId?'':'<div class="mute">link antigo</div>'}</td><td style="white-space:nowrap">${semCom()&&docCR(d.type)?'<span class="mute">da Comissão de Regatas</span>':d.fileId?`<label class="btn sm ghost" style="cursor:pointer">Substituir<input type="file" accept="${docAcc(d.type)}" data-adocrep="${esc(d.id)}" style="display:none" ${JURI.docbusy?'disabled':''}></label> <button class="sm ghost" data-act="docofdel" data-id="${esc(d.id)}">Apagar</button>`:`<button class="sm ghost" data-act="rmdoc" data-id="${esc(d.id)}">Apagar</button>`}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">Ainda não há documentos.</p>'}
   <h3 style="margin-top:14px">Novo documento</h3><div class="row" style="flex-wrap:wrap;gap:8px"><select data-adoc="type" aria-label="Tipo">${tipos}</select><select data-adoc="stage" aria-label="Etapa"><option value="">Geral (toda a época)</option>${S.stages.map(st=>`<option value="${st.id}" ${ADOC.stage===st.id?'selected':''}>${esc(nomeEtapa(st))}</option>`).join('')}</select><input data-adoc="title" value="${esc(ADOC.title)}" placeholder="Título (opcional)" style="min-width:16em"><label class="btn pri" style="cursor:pointer">${JURI.docbusy?'A carregar…':'Escolher ficheiro e publicar'}<input type="file" accept="${DOC_ACC}" data-adocnew="1" style="display:none" ${JURI.docbusy?'disabled':''}></label></div>
   <p class="note">PDF, imagem (JPG ou PNG), Word ou Excel, até 15 MB. O Anúncio, as Instruções e os aditamentos têm de ser PDF. Fica público logo que é carregado.</p></div>`;
}
function secAdmin(part){
  const pend=Object.entries(S.pending||{}), users=Object.entries(S.users||{});
  const nm=id=>CAP.names[id]||'Utilizador';
  const cAcessos=`<div class="card"><h2>Pedidos de acesso</h2>${pend.length?pend.map(([id,p])=>`<div class="row" style="margin:6px 0"><b>${esc(nm(id))}</b> → ${esc(clubName(p.club))} <button class="sm pri" data-act="approve" data-id="${id}">Aprovar</button><button class="sm ghost" data-act="reject" data-id="${id}">Recusar</button></div>`).join(''):'<p class="mute">Sem pedidos.</p>'}
   <h3>Utilizadores dos clubes</h3>${users.length?users.map(([id,u])=>`<div class="row" style="margin:6px 0">${esc(nm(id))} · ${esc(clubName(u.club))} <button class="sm ghost" data-act="rmuser" data-id="${id}">Retirar acesso</button></div>`).join(''):'<p class="mute">Ainda nenhum. Partilhe a página como Editor com cada clube; ao abrirem, pedem acesso aqui.</p>'}</div>`;
  const cPdfs=`<div class="card" style="margin-top:18px"><h2>PDFs públicos</h2><p class="note">Os PDF das classificações ficam na pasta pública do Google Drive. Sempre que alguém com sessão grava alterações, os PDFs que mudaram são atualizados automaticamente (mantêm o mesmo link). Na página, qualquer pessoa pode também descarregar o PDF de cada classificação.</p>${CAP.gas?`<div class="row" style="margin-top:8px"><button data-act="pdfdrive">Atualizar PDFs no Drive agora</button><span class="note pdfst">${V.pdfStatus?' · '+esc(V.pdfStatus):''}</span></div>`:''}
   <div class="row" style="margin-top:8px">${okUrl(S.pdfLink)?`<a class="pdflink" href="${esc(S.pdfLink)}" target="_blank" rel="noopener">Ver a pasta pública dos PDF ↗</a>`:''}${CAP.downloads?`<select id="pdfStage">${S.stages.filter(x=>S.races.some(r=>r.stage===x.id)).map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select><button data-act="pdfzip">Descarregar .zip da etapa</button>`:''}</div></div>`;
  const cCal=`<div class="card" style="margin-top:18px"><h2>Calendário</h2><div class="scroll"><table><thead><tr><th>#</th><th>Etapa / prova</th><th>Código</th><th>Clube organizador</th><th>Datas</th><th>Nota pública</th><th></th></tr></thead><tbody>
   ${S.stages.map(s=>`<tr><td>${pontua(s)?nEtapa(s):'—'}</td><td><input data-stg="${s.id}" data-f="name" value="${esc(s.name)}" style="width:10em">${s.prova?`<div class="mute" style="font-size:.85em">Outra prova · ${esc(classesDe(s).map(c=>c.name).join(', ')||'sem classes')}</div>`:''}</td><td><input class="small" data-stg="${s.id}" data-f="code" value="${esc(s.code)}" style="width:4em"></td>
     <td><select data-stg="${s.id}" data-f="club"><option value="">a definir</option>${orgCodes().map(c=>`<option value="${c}" ${c===s.club?'selected':''}>${esc(c)}</option>`).join('')}</select><br><select data-stg="${s.id}" data-f="club2" aria-label="2.º clube organizador" style="margin-top:4px"><option value="">sem 2.º clube</option>${orgCodes().map(c=>`<option value="${c}" ${c===s.club2?'selected':''}>${esc(c)}</option>`).join('')}</select></td>
     <td><input data-stg="${s.id}" data-f="dates" value="${esc(s.dates)}" placeholder="ex.: 20 a 23 de março de 2027" style="width:10em"></td>
     <td><input data-stg="${s.id}" data-f="note" value="${esc(s.note||'')}" style="width:14em"></td>
     <td style="white-space:nowrap">${s.prova?`<button class="sm ghost" data-act="provacls" data-id="${s.id}">Classes</button> `:''}${temDados(s)?'':`<button class="sm ghost" data-act="delstage" data-id="${s.id}">Apagar</button>`}</td></tr>`).join('')}</tbody></table></div>
   <div class="row" style="margin-top:12px"><button class="pri" data-act="saveadmin">Gravar calendário e regras</button></div></div>${cardClsEtapas()}${cardPont()}${cardClubes()}${cardNova()}`;
  if(part==='cal') return cCal.replace('style="margin-top:18px"','');
  if(part==='docs') return `${secDocs()}${cPdfs}`;
  return cAcessos;
}

/* ---------- clubes (AFWP): os que podem organizar provas e ter atletas ---------- */
const clubeEmUso = k => k==='AFWP'||S.stages.some(s=>s.club===k||s.club2===k)||Object.values(S.entries||{}).some(L=>(L||[]).some(e=>e.club===k));
function cardClubes(){ return `<div class="card" style="margin-top:18px"><h2>Clubes</h2><p class="note">Os clubes desta lista podem organizar provas, ter contas e ter atletas inscritos.</p>
   <ul class="log">${S.clubs.map(k=>`<li><b>${esc(k.code)}</b> · ${esc(k.name)}${clubeEmUso(k.code)?'':` <button class="sm ghost" data-act="clubdel" data-id="${esc(k.code)}">Retirar</button>`}</li>`).join('')}</ul>
   <h3>Novo clube</h3><div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">Sigla (até 10 letras ou números)<input id="clubSigla" maxlength="10" placeholder="ex.: CVSADO"></label><label class="f">Nome completo<input id="clubNome" maxlength="80" placeholder="ex.: Clube de Vela do Sado"></label><button data-act="clubnovo">+ Acrescentar clube</button></div></div>`; }
async function clubeAccao(a,t){
  if(a==='clubdel'){ const k=S.clubs.find(c=>c.code===t.dataset.id); if(!k||clubeEmUso(k.code)) return; askConfirm(`Retirar «${k.name}» da lista de clubes? Se o clube tiver uma conta, retire-a também em «Utilizadores».`,async()=>{ S.clubs=S.clubs.filter(c=>c.code!==k.code); await save(`Clube retirado: ${k.name}`); }); return; }
  const code=($('#clubSigla').value||'').normalize('NFD').replace(/[^A-Za-z0-9]/g,'').toUpperCase(), name=($('#clubNome').value||'').trim().replace(/\s+/g,' '), erro=m=>{ V.msg=['err',m]; render(); $('#clubSigla').value=code; $('#clubNome').value=name; };
  if(code.length<2||name.length<3) return erro('Escreva a sigla e o nome do clube.');
  if(S.clubs.some(c=>c.code===code||norm(c.name)===norm(name))) return erro('Já existe um clube com essa sigla ou esse nome.');
  readCal(); S.clubs.push({code,name}); await save(`Clube acrescentado: ${name}`); }

/* ---------- nova etapa / prova (AFWP) ---------- */
const CLASSES_PROVA=['Formula Windsurf Fin','Formula Foil','IQFOiL','Raceboard','Windsurfer','Techno 293','Divisão II','Wingfoil'];
/* Com regatas, documentos ou avisos, a etapa já não se pode apagar. */
const temDados = st => stageStarted(st)||(S.docs||[]).some(d=>d.stage===st.id)||(S.notices||[]).some(n=>n.stage===st.id)||(S.sinais||[]).some(x=>x.stage===st.id);
const novaVazia = () => ({name:'',code:'',club:'',club2:'',dates:'',rank:'sim',pos:'',classes:[],sel:'',lista:'epoca',outra:'',edit:''});
function cardNova(){ const N=V.nova||(V.nova=novaVazia()), ed=N.edit?stage(N.edit):null; if(N.edit&&!ed) V.nova=novaVazia();
  const prova=!!ed||N.rank==='nao', daEpoca=clsCampeonato().some(c=>c.id===N.sel);
  const inp=(f,lab,ph='')=>`<label class="f">${lab}<input data-nv="${f}" value="${esc(N[f])}" placeholder="${ph}"></label>`;
  const opt=(v,t,sel)=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(t)}</option>`;
  const classes=`<h3 style="margin-top:14px">Classes da prova</h3>
    ${N.classes.length?`<ul class="log">${N.classes.map((k,i)=>`<li><b>${esc(k.name)}</b> · ${k.epoca?'inscritos da época':'lista de inscritos própria'} <button class="sm ghost" data-act="nvrm" data-i="${i}">Retirar</button></li>`).join('')}</ul>`:'<p class="mute">Ainda nenhuma. Acrescente uma a uma.</p>'}
    <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">Classe<select data-nv="sel">${opt('','— escolher —',N.sel)}<optgroup label="Do campeonato">${clsCampeonato().map(c=>opt(c.id,c.name,N.sel)).join('')}</optgroup><optgroup label="Outras (monotipia)">${CLASSES_PROVA.map(n=>opt('n:'+n,n,N.sel)).join('')}${opt('outra','Outra classe…',N.sel)}</optgroup></select></label>
    ${N.sel==='outra'?inp('outra','Nome da classe'):''}
    ${daEpoca?`<label class="f">Inscritos<select data-nv="lista">${opt('epoca','Os da época',N.lista)}${opt('nova','Lista nova',N.lista)}</select></label>`:''}
    <button data-act="nvadd">+ Acrescentar classe</button></div>`;
  if(ed) return `<div class="card" style="margin-top:18px"><h2>Classes · ${esc(ed.name)}</h2>${classes}<div class="row" style="margin-top:14px"><button class="pri" data-act="nvsave">Gravar classes</button><button class="ghost" data-act="nvcancel">Cancelar</button></div></div>`;
  return `<div class="card" style="margin-top:18px"><h2>Nova etapa ou prova</h2><div class="grid2">
    <label class="f">Tipo<select data-nv="rank">${opt('sim','Etapa do calendário nacional',N.rank)}${opt('nao','Outra prova, com classes próprias',N.rank)}</select></label>
    ${inp('name','Nome',prova?'ex.: Open de Outono':'ex.: Lagos')}
    <label class="f">Clube organizador<select data-nv="club">${opt('','a definir',N.club)}${orgCodes().map(c=>opt(c,c,N.club)).join('')}</select></label>
    <label class="f">2.º clube organizador (opcional)<select data-nv="club2">${opt('','— nenhum —',N.club2)}${orgCodes().map(c=>opt(c,c,N.club2)).join('')}</select></label>
    ${inp('dates','Datas','ex.: 12 e 13 de junho de 2027')}
    ${inp('code','Código curto (nas colunas das regatas)','ex.: REV')}
    <label class="f">Posição no calendário<select data-nv="pos">${opt('','No fim',N.pos)}${S.stages.map(st=>opt(st.id,'Antes de '+st.name,N.pos)).join('')}</select></label></div>
    ${prova?classes:'<p class="note" style="margin-top:10px">Usa os inscritos da época. Depois de criar a etapa, escolha as classes em «Classes de cada etapa».</p>'}
    <div class="row" style="margin-top:14px"><button class="pri" data-act="nvsave">Criar ${prova?'prova':'etapa'}</button></div></div>`; }
function readNova(){ const N=V.nova||(V.nova=novaVazia()); document.querySelectorAll('[data-nv]').forEach(i=>N[i.dataset.nv]=i.value); return N; }
function readCal(){ lerClsEtapas(false); document.querySelectorAll('[data-stg]').forEach(i=>{ const s=stage(i.dataset.stg); if(s) s[i.dataset.f]=i.type==='checkbox'?i.checked:i.value.trim(); });
  V.pontErr=lerPont(); }
function nvAcrescenta(N){ const ep=clsCampeonato().find(c=>c.id===N.sel);
  const name=ep?ep.name:N.sel==='outra'?N.outra.trim():N.sel.replace(/^n:/,'');
  if(!name) return 'Escolha a classe (ou escreva o nome).';
  if(N.classes.some(k=>k.name.toLowerCase()===name.toLowerCase())) return 'Essa classe já está na lista.';
  N.classes.push({name,epoca:!!ep&&N.lista==='epoca',base:ep?ep.id:'',id:''}); N.sel=''; N.outra=''; N.lista='epoca'; return ''; }
/* Passa as classes escolhidas para a prova; as de lista própria são criadas, as retiradas (sem regatas) desaparecem. */
function nvAplica(st,N){ const ids=N.classes.map(k=>{ if(k.epoca) return k.base; if(k.id) return k.id;
    const id='pc'+uid(), base=k.base&&cls(k.base); S.classes.push({id,name:k.name,cats:base?[...(base.cats||[])]:['FEM'],prova:st.id}); S.entries[id]=[]; return id; });
  S.classes.filter(c=>c.prova===st.id&&!ids.includes(c.id)).forEach(c=>{ S.classes.splice(S.classes.indexOf(c),1); delete S.entries[c.id]; });
  st.classes=ids; }
async function nvAccao(a,t){
  if(a==='provacls'){ readCal(); const st=stage(t.dataset.id); V.nova=Object.assign(novaVazia(),{edit:st.id,classes:classesDe(st).map(c=>({name:c.name,epoca:!c.prova,base:c.prova?'':c.id,id:c.prova?c.id:''}))}); V.msg=null; render(); return; }
  if(a==='delstage'){ const st=stage(t.dataset.id); if(!st||temDados(st)) return; readCal();
    const n=S.classes.filter(c=>c.prova===st.id).reduce((x,c)=>x+(S.entries[c.id]||[]).length,0);
    askConfirm(`Apagar «${st.name}» do calendário?${n?` A lista própria com ${n} inscrito(s) também é apagada.`:''}`, async()=>{
      nvAplica(st,{classes:[]}); S.stages.splice(S.stages.indexOf(st),1); delete (S.present||{})[st.id]; delete (S.insc||{})[st.id];
      if(V.stage===st.id) V.stage=(S.stages[0]||{}).id; V.nova=novaVazia(); await save(`${st.name}: retirada do calendário`); }); return; }
  if(a==='nvcancel'){ V.nova=novaVazia(); V.msg=null; render(); return; }
  readCal(); const N=readNova(), erro=m=>{ V.msg=['err',m]; render(); };
  if(a==='nvrm'){ const k=N.classes[+t.dataset.i]; if(N.edit&&k&&S.races.some(r=>r.stage===N.edit&&r.cls===(k.epoca?k.base:k.id))) return erro('Essa classe já tem regatas nesta prova.'); N.classes.splice(+t.dataset.i,1); V.msg=null; render(); return; }
  if(a==='nvadd'){ const m=nvAcrescenta(N); if(m) return erro(m); V.msg=null; render(); return; }
  if(N.edit){ const st=stage(N.edit); if(!N.classes.length) return erro('A prova precisa de pelo menos uma classe.'); nvAplica(st,N); V.nova=novaVazia(); await save(`${st.name}: classes atualizadas`); return; }
  const name=N.name.trim(), prova=N.rank==='nao';
  if(!name) return erro('Escreva o nome da etapa ou prova.');
  if(S.stages.some(x=>x.name.toLowerCase()===name.toLowerCase())) return erro('Já existe uma etapa ou prova com esse nome.');
  if(prova&&!N.classes.length) return erro('Acrescente pelo menos uma classe (botão «+ Acrescentar classe»).');
  const st={id:(prova?'pv':'et')+uid(),name,code:(N.code.trim()||name.normalize('NFD').replace(/[^A-Za-z]/g,'').slice(0,3)).toUpperCase(),club:N.club,dates:N.dates.trim(),note:''};
  if(N.club2&&N.club2!==N.club) st.club2=N.club2;
  if(prova){ st.prova=true; nvAplica(st,N); }
  const i=S.stages.findIndex(x=>x.id===N.pos); S.stages.splice(i<0?S.stages.length:i,0,st); V.nova=novaVazia();
  await save(`${name}: ${prova?'prova':'etapa'} criada no calendário`); }
document.addEventListener('change', ev=>{ const t=ev.target; if(t&&t.dataset&&(t.dataset.nv==='sel'||t.dataset.nv==='rank')){ readCal(); readNova(); V.msg=null; render(); } });

/* ---------- Rankings, gestores e provas dos clubes (fase 1) ----------
   S.rankings = [{id,nome,gestores,desde,ate,contagem,de1,de2}]; st.rks = {idRanking:'ok'|'pend'|'nao'}.
   O Campeonato do Algarve e o PAR não estão nesta lista: continuam como sempre. As operações são validadas no servidor (função «rankings»). */
/* Na vela ligeira os clubes só criam provas: os rankings ficam na administração da AFWP.
   Passar a true para os clubes verem e gerirem os seus rankings (cruzeiros). */
const RK_CLUBES = false;
const rkLista = () => S.rankings||[];
const rkGere = r => isAdmin() || (V.role==='club' && (r.gestores||[]).includes(V.club));
const rkEtapas = r => S.stages.filter(st=>st.rks&&st.rks[r.id]==='ok');
const rkDescartes = r => Array.from({length:100},(_,i)=>(r.de1&&i+1>=r.de1?1:0)+(r.de2&&i+1>=r.de2?1:0));
const rkChave = e => ldN(e.ld) || 'n:'+norm(e.name);
/* Classificação de um ranking numa classe (junta as classes com o mesmo nome; o atleta é reconhecido pela L.D. ou, sem ela, pelo nome) */
function rkTabela(r, nome){
  const etapasR=rkEtapas(r), quem={}, partes=[];
  etapasR.forEach(st=>classesDe(st).filter(c=>c.name===nome).forEach(c=>{
    const rs=racesOf(c.id,st.id); if(!rs.length) return;
    const k=id=>{ const e=(S.entries[c.id]||[]).find(x=>x.id===id); if(!e) return null; const ch=rkChave(e); quem[ch]=e; return ch; };
    partes.push({st,c,rs:rs.map(x=>({stage:x.stage,status:x.status,results:(x.results||[]).map(y=>Object.assign({},y,{e:k(y.e)})).filter(y=>y.e)})),k}); }));
  if(!partes.length) return null;
  let races, cols, T;
  if(r.contagem==='prova'){ /* cada prova vale um resultado: o lugar na classificação da prova */
    races=partes.map(p=>{ const t=etapaTable(p.c.id,p.st.id), com=entriesWithResult(p.rs); let ant=null; /* só pontua quem tem pelo menos 1 resultado que não seja DNC */
      return {stage:p.st.id,results:(t?t.rows:[]).filter(row=>com.has(p.k(row.id))).map(row=>{ const tie=ant===row.rank; ant=row.rank; return {e:p.k(row.id),tie}; }).filter(y=>y.e)}; });
    cols=partes.map(p=>p.st.code||p.st.name);
    T=scoreSeries([...entriesWithResult(races)], races, rkDescartes(r)); }
  else {
    races=partes.flatMap(p=>p.rs); const n={};
    cols=races.map(x=>{ n[x.stage]=(n[x.stage]||0)+1; return (stage(x.stage).code||'')+String(n[x.stage]).padStart(2,'0'); });
    T=scoreSeries([...entriesWithResult(races)], races, rkDescartes(r), true); }
  return {cols, rows:T.rows.map(x=>({...x,e:quem[x.id]})), discards:T.discards};
}
const rkClasses = r => [...new Set(rkEtapas(r).flatMap(st=>classesDe(st).filter(c=>racesOf(c.id,st.id).length).map(c=>c.name)))];
function rkTabelaHtml(r){
  const L=rkClasses(r); if(!L.length) return '<p class="mute">Ainda sem resultados.</p>';
  V.rkCls=V.rkCls||{}; const nome=L.includes(V.rkCls[r.id])?V.rkCls[r.id]:L[0], T=rkTabela(r,nome);
  const tabs=`<div class="tabs" role="group" aria-label="Classe">${L.map(n=>`<button class="tab" data-act="rkcls" data-id="${esc(r.id)}" data-n="${esc(n)}" aria-pressed="${n===nome}">${esc(n)}</button>`).join('')}</div>`;
  return `${tabs}<p class="note">${T.cols.length} ${r.contagem==='prova'?'prova(s)':'regata(s)'} · ${T.rows.length} atletas · ${T.discards} descarte(s).</p>
   <div class="scroll"><table><thead><tr><th class="n">Pos.</th><th class="stick">Atleta</th><th>Vela</th><th>Clube</th>${T.cols.map(c=>`<th class="n">${esc(c)}</th>`).join('')}<th class="n">Total</th><th class="n">Líq.</th></tr></thead><tbody>
   ${T.rows.map(x=>`<tr><td class="n pos">${x.rank}</td><td class="stick big">${esc(x.e.name)}</td><td>${esc(x.e.sail)}</td><td>${esc(x.e.club)}</td>${x.pts.map((p,i)=>`<td class="r ${x.disc[i]?'d':''}">${x.disc[i]?'('+fmt(p)+')':fmt(p)}${x.codes[i]?`<span class="c">${esc(x.codes[i])}</span>`:''}</td>`).join('')}<td class="n">${fmt(x.total)}</td><td class="n big">${fmt(x.nett)}</td></tr>`).join('')}</tbody></table></div>`;
}
const rkPeriodo = r => r.desde||r.ate ? `${r.desde?'de '+r.desde.split('-').reverse().join('/'):''} ${r.ate?'até '+r.ate.split('-').reverse().join('/'):''}`.trim() : 'período por definir';
const rkRegrasTxt = r => `Apêndice A · conta por ${r.contagem==='prova'?'prova':'regata'} · ${r.de1?`1 descarte a partir de ${r.de1}${r.de2?`, 2 a partir de ${r.de2}`:''}`:'sem descartes'}`;
const rkForm = r => { const g=(r&&r.gestores)||[], p=r?r.id:'novo';
  return `<div class="grid2"><label class="f">Nome<input id="rkn_${p}" value="${esc(r?r.nome:'')}" placeholder="ex.: Troféu da Baía"></label>
   <label class="f">De<input type="date" id="rkd_${p}" value="${esc(r?r.desde:'')}"></label><label class="f">Até<input type="date" id="rka_${p}" value="${esc(r?r.ate:'')}"></label></div>
   <p class="note" style="margin:8px 0 2px">Clube(s) gestor(es):</p><div class="row" style="gap:10px;flex-wrap:wrap">${orgCodes().filter(c=>c!=='AFWP').map(c=>`<label class="row" style="gap:4px"><input type="checkbox" data-rkg="${p}" value="${esc(c)}" ${g.includes(c)?'checked':''}> ${esc(c)}</label>`).join('')}</div>`; };
function rkCard(r){
  const gere=rkGere(r), pend=S.stages.filter(st=>st.rks&&st.rks[r.id]==='pend'), ok=rkEtapas(r);
  const linha=(st,extra)=>`<li><b>${esc(st.name)}</b> · ${esc(orgTxt(st)||'clube a definir')} · ${esc(st.dates||'datas a definir')} ${extra}</li>`;
  const btn=(st,sim,t)=>`<button class="sm ghost" data-act="rkdec" data-id="${esc(r.id)}" data-st="${esc(st.id)}" data-sim="${sim?1:''}">${t}</button>`;
  return `<div class="card" style="margin-top:14px"><h2>${esc(r.nome)}</h2>
   <p class="note">Gestor: ${esc((r.gestores||[]).map(clubName).join(' e ')||'AFWP')} · ${esc(rkPeriodo(r))} · ${esc(rkRegrasTxt(r))}</p>
   ${pend.length&&gere?`<h3>À espera da sua decisão</h3><ul class="log">${pend.map(st=>linha(st,btn(st,true,'Aceitar')+' '+btn(st,false,'Rejeitar'))).join('')}</ul><p class="note">Enquanto está pendente não conta.</p>`:pend.length?`<p class="note">À espera do gestor: ${esc(pend.map(s=>s.name).join(', '))}.</p>`:''}
   <h3>Etapas que contam</h3>${ok.length?`<ul class="log">${ok.map(st=>linha(st,gere?btn(st,false,'Retirar'):'')).join('')}</ul>`:'<p class="mute">Ainda nenhuma.</p>'}
   <h3>Classificação</h3>${rkTabelaHtml(r)}
   ${gere?`<h3 style="margin-top:14px">Regras (clube gestor)</h3><div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end">
     <label class="f">Conta por<select id="rkc_${r.id}"><option value="regata" ${r.contagem!=='prova'?'selected':''}>Regata</option><option value="prova" ${r.contagem==='prova'?'selected':''}>Prova</option></select></label>
     <label class="f">1.º descarte a partir de<input type="number" min="0" max="100" id="rk1_${r.id}" value="${r.de1||''}" style="width:6em"></label>
     <label class="f">2.º descarte a partir de<input type="number" min="0" max="100" id="rk2_${r.id}" value="${r.de2||''}" style="width:6em"></label>
     <button data-act="rkregras" data-id="${esc(r.id)}">Gravar regras</button></div>`:''}
   ${isAdmin()?`<details style="margin-top:14px"><summary>Alterar nome, período ou gestores (AFWP)</summary>${rkForm(r)}<div class="row" style="margin-top:10px"><button data-act="rkeditar" data-id="${esc(r.id)}">Gravar</button><button class="ghost" data-act="rkapagar" data-id="${esc(r.id)}">Apagar ranking</button></div></details>`:''}</div>`;
}
/* Cada etapa indica os seus rankings (AFWP: todas; clube: as que organiza) */
function rkEtapasCard(){
  const L=rkLista(), minhas=S.stages.filter(st=>isAdmin()||ehOrg(st,V.club));
  if(!L.length||!minhas.length) return '';
  const est={ok:'conta',pend:'à espera do gestor',nao:'rejeitada'};
  return `<div class="card" style="margin-top:14px"><h2>Rankings de cada etapa</h2><p class="note">Marque os rankings para os quais a etapa conta. Se não gere o ranking, fica um pedido para o clube gestor aceitar.</p>
   <div class="scroll"><table><thead><tr><th class="stick">Etapa / prova</th>${L.map(r=>`<th>${esc(r.nome)}</th>`).join('')}</tr></thead><tbody>
   ${minhas.map(st=>`<tr><td class="stick">${esc(st.name)}</td>${L.map(r=>{ const e=(st.rks||{})[r.id]; return `<td><label class="row" style="gap:4px"><input type="checkbox" data-rkinc="${esc(r.id)}" data-st="${esc(st.id)}" ${e==='ok'||e==='pend'?'checked':''}> <span class="mute">${est[e]||''}</span></label></td>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}
/* Provas criadas pelo clube (nunca etapas do campeonato) */
function rkProvaCard(){
  if(isAdmin()) return '';
  const N=V.rkp||(V.rkp=novaVazia()), minhas=S.stages.filter(st=>st.prova&&ehOrg(st,V.club)); /* o 2.º clube altera; só o criador apaga */
  const inp=(f,lab,ph='')=>`<label class="f">${lab}<input data-rkp="${f}" value="${esc(N[f]||'')}" placeholder="${ph}"></label>`;
  const opt=(v,t,sel)=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(t)}</option>`;
  const daEpoca=clsCampeonato().some(c=>c.id===N.sel);
  return `<div class="card" style="margin-top:14px"><h2>${N.edit?'Alterar prova':'Nova prova do clube'}</h2>
   ${minhas.length?`<ul class="log">${minhas.map(st=>`<li><b>${esc(st.name)}</b> · ${esc(st.dates||'datas a definir')} · ${esc(orgTxt(st))} <button class="sm ghost" data-act="rkped" data-st="${esc(st.id)}">Alterar</button>${temDados(st)||st.criador!==V.club?'':` <button class="sm ghost" data-act="rkpdel" data-st="${esc(st.id)}">Apagar</button>`}</li>`).join('')}</ul>`:''}
   <div class="grid2">${inp('name','Nome','ex.: Travessia da Baía')}${inp('dates','Datas','ex.: 25 e 26 set 2027')}${inp('code','Código curto','ex.: TRV')}
   ${N.edit&&stage(N.edit).criador!==V.club?'':`<label class="f">2.º clube organizador (opcional)<select data-rkp="club2">${opt('','— nenhum —',N.club2)}${orgCodes().filter(c=>c!==V.club&&c!=='AFWP').map(c=>opt(c,c,N.club2)).join('')}</select></label>`}</div>
   <h3>Classes</h3>${N.classes.length?`<ul class="log">${N.classes.map((k,i)=>`<li><b>${esc(k.name)}</b> · ${k.epoca?'inscritos da época':'lista de inscritos própria'} <button class="sm ghost" data-act="rkprm" data-i="${i}">Retirar</button></li>`).join('')}</ul>`:'<p class="mute">Ainda nenhuma. Acrescente uma a uma.</p>'}
   <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">Classe<select data-rkp="sel">${opt('','— escolher —',N.sel)}<optgroup label="Do campeonato">${clsCampeonato().map(c=>opt(c.id,c.name,N.sel)).join('')}</optgroup><optgroup label="Outras (monotipia)">${CLASSES_PROVA.map(n=>opt('n:'+n,n,N.sel)).join('')}${opt('outra','Outra classe…',N.sel)}</optgroup></select></label>
   ${N.sel==='outra'?inp('outra','Nome da classe'):''}${daEpoca?`<label class="f">Inscritos<select data-rkp="lista">${opt('epoca','Os da época',N.lista)}${opt('nova','Lista nova',N.lista)}</select></label>`:''}
   <button data-act="rkpadd">+ Acrescentar classe</button></div>
   <div class="row" style="margin-top:14px"><button class="pri" data-act="rkpgravar">${N.edit?'Gravar prova':'Criar prova'}</button>${N.edit?'<button class="ghost" data-act="rkpcancel">Cancelar</button>':''}</div></div>`;
}
function secRankings(){
  const L=rkLista();
  if(!isAdmin()&&!RK_CLUBES) return rkProvaCard()+ofProvasCard();
  return `${rkProvaCard()}${ofProvasCard()}`;
}
/* Oficiais das provas fora do campeonato: nomeia o clube organizador (nas etapas do campeonato só a AFWP, em «Utilizadores»).
   A lista de contas de oficial vem do servidor (só o nome; sem utilizador nem contactos). */
let OFPV=null, ofpLoading=false;
async function loadOfp(){ if(ofpLoading) return; ofpLoading=true; const tk=CAP.code;
  try{ const r=JSON.parse(await gasCall('oficiaisProva',tk)); if(tk===CAP.code) OFPV=r.ok?{contas:r.contas}:{err:r.code}; }
  catch(e){ if(tk===CAP.code) OFPV={err:String(e&&e.message||e)}; } finally{ ofpLoading=false; render(); } }
function ofProvasCard(){
  if(isAdmin()||!CAP.gas||!CAP.code) return '';
  const provas=S.stages.filter(st=>st.prova&&ehOrg(st,V.club)); if(!provas.length) return '';
  const card=c=>`<div class="card" style="margin-top:14px"><h2>Oficiais das provas</h2>${c}</div>`;
  if(OFPV===null){ loadOfp(); return card('<p class="mute">A carregar…</p>'); }
  if(OFPV.err) return card(`<div class="msg err">${esc(RK_ERR[OFPV.err]||'Não foi possível ler os oficiais ('+OFPV.err+').')}</div><button class="ghost sm" data-act="rkofreload">Tentar outra vez</button>`);
  const ordem=Object.keys(CARGOS);
  return card(`<p class="note">Nas provas fora do campeonato é o clube organizador que nomeia os oficiais. Só aparecem as contas de oficial já validadas pela AFWP. O nomeado vê a prova da próxima vez que entrar.</p>
   ${!OFPV.contas.length?'<p class="mute">Ainda não há contas de oficial.</p>':''}${provas.map(st=>{
    const nom=OFPV.contas.filter(c=>c.noms[st.id]).sort((a,b)=>ordem.indexOf(a.noms[st.id])-ordem.indexOf(b.noms[st.id]));
    return `<h3>${esc(st.name)} <span class="mute">· ${esc(st.dates||'datas a definir')}</span></h3>
     ${nom.length?`<ul class="log">${nom.map(c=>`<li><b>${esc(c.nome)}</b> · ${esc(CARGOS[c.noms[st.id]]||c.noms[st.id])} <button class="sm ghost" data-act="rkofrm" data-st="${esc(st.id)}" data-id="${esc(c.id)}">Retirar</button></li>`).join('')}</ul>`:'<p class="mute">Ainda sem oficiais nomeados.</p>'}
     ${OFPV.contas.length?`<div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">Oficial<select id="ofp_u_${esc(st.id)}"><option value="">— escolher —</option>${OFPV.contas.map(c=>`<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join('')}</select></label>
     <label class="f">Cargo<select id="ofp_c_${esc(st.id)}"><option value="">— escolher —</option>${ordem.map(k=>`<option value="${k}">${esc(CARGOS[k])}</option>`).join('')}</select></label>
     <button data-act="rkofadd" data-st="${esc(st.id)}">Nomear</button></div>`:''}`; }).join('')}`);
}
async function ofNomear(stId,id,cargo){
  V.msg=['warn','A gravar…']; render();
  try{ const r=JSON.parse(await gasCall('nomearOficial',CAP.code,{stage:stId,id,cargo}));
    if(!r.ok) V.msg=['err',RK_ERR[r.code]||'Não foi possível gravar ('+r.code+').'];
    else { OFPV={contas:r.contas}; V.msg=['ok',cargo?'Oficial nomeado.':'Nomeação retirada.']; }
  }catch(e){ V.msg=['err','Não foi possível gravar: '+String(e&&e.message||e)]; }
  render();
}
const RK_ERR={conta:'Essa conta de oficial já não existe. Recarregue a página.',cargo:'Escolha o oficial e o cargo.',denied:'Não tem permissão para esta alteração (ou a sessão expirou).',busy:'O servidor está ocupado. Tente outra vez.',nome:'Escreva o nome.',repetido:'Já existe um com esse nome.',
  descartes:'O 2.º descarte tem de começar depois do 1.º.',classes:'Acrescente pelo menos uma classe (botão «+ Acrescentar classe»).',regatas:'Já há regatas ou documentos: não é possível.',fn:'O servidor ainda não foi atualizado (falta «Implementar» a versão nova).'};
async function rkEnviar(d,ok){
  if(!CAP.gas||!CAP.code){ V.msg=['err','Só disponível com sessão iniciada na página.']; render(); return false; }
  V.msg=['warn','A gravar…']; render();
  try{ const r=JSON.parse(await gasCall('rankings',CAP.code,d));
    if(!r.ok){ V.msg=['err',RK_ERR[r.code]||'Não foi possível gravar ('+r.code+').']; render(); return false; }
    await recarregarEstado(); V.msg=['ok',ok||'Gravado.']; render(); return true;
  }catch(e){ V.msg=['err','Não foi possível gravar: '+String(e&&e.message||e)]; render(); return false; }
}
const rkVal = id => (($('#'+CSS.escape(id))||{}).value||'').trim();
function rkProvaLer(){ const N=V.rkp||(V.rkp=novaVazia()); document.querySelectorAll('[data-rkp]').forEach(i=>N[i.dataset.rkp]=i.value); return N; }
async function rkAccao(a,t){
  const id=t.dataset.id;
  if(a==='rkcls'){ V.rkCls=V.rkCls||{}; V.rkCls[id]=t.dataset.n; render(); return; }
  if(a==='rkcriar'||a==='rkeditar'){ const p=a==='rkcriar'?'novo':id;
    await rkEnviar({op:a==='rkcriar'?'criar':'editar',id,nome:rkVal('rkn_'+p),desde:rkVal('rkd_'+p),ate:rkVal('rka_'+p),gestores:[...document.querySelectorAll('[data-rkg="'+p+'"]:checked')].map(x=>x.value)}); return; }
  if(a==='rkapagar'){ const r=rkLista().find(x=>x.id===id); if(!r) return; askConfirm(`Apagar o ranking «${r.nome}»? As etapas e os resultados ficam.`,()=>rkEnviar({op:'apagar',id},'Ranking apagado.')); return; }
  if(a==='rkregras'){ await rkEnviar({op:'regras',id,contagem:rkVal('rkc_'+id),de1:rkVal('rk1_'+id),de2:rkVal('rk2_'+id)},'Regras gravadas.'); return; }
  if(a==='rkdec'){ await rkEnviar({op:'decidir',id,stage:t.dataset.st,sim:!!t.dataset.sim}); return; }
  if(a==='rkofreload'){ OFPV=null; render(); return; }
  if(a==='rkofadd'){ const u=rkVal('ofp_u_'+t.dataset.st), c=rkVal('ofp_c_'+t.dataset.st); if(!u||!c){ V.msg=['err',RK_ERR.cargo]; render(); return; } await ofNomear(t.dataset.st,u,c); return; }
  if(a==='rkofrm'){ await ofNomear(t.dataset.st,t.dataset.id,''); return; }
  if(a==='rkpcancel'){ V.rkp=novaVazia(); V.msg=null; render(); return; }
  if(a==='rkped'){ const st=stage(t.dataset.st); V.rkp=Object.assign(novaVazia(),{edit:st.id,name:st.name,dates:st.dates||'',code:st.code||'',club2:st.club2||'',classes:classesDe(st).map(c=>({name:c.name,epoca:!c.prova,base:c.prova?'':c.id,id:c.prova?c.id:''}))}); V.msg=null; render(); return; }
  if(a==='rkpdel'){ const st=stage(t.dataset.st); askConfirm(`Apagar a prova «${st.name}»? A lista própria de inscritos também é apagada.`,()=>rkEnviar({op:'apagarProva',stage:st.id},'Prova apagada.')); return; }
  const N=rkProvaLer();
  if(a==='rkprm'){ N.classes.splice(+t.dataset.i,1); V.msg=null; render(); return; }
  if(a==='rkpadd'){ const m=nvAcrescenta(N); V.msg=m?['err',m]:null; render(); return; }
  if(a==='rkpgravar'){ if(await rkEnviar({op:'prova',stage:N.edit,name:N.name,dates:N.dates,code:N.code,club2:N.club2,classes:N.classes},N.edit?'Prova gravada.':'Prova criada.')){ V.rkp=novaVazia(); render(); } }
}
document.addEventListener('change', ev=>{ const t=ev.target; if(!t||!t.dataset) return;
  if(t.dataset.rkp==='sel'){ rkProvaLer(); V.msg=null; render(); return; }
  if(t.dataset.rkinc) rkEnviar({op:'incluir',id:t.dataset.rkinc,stage:t.dataset.st,on:t.checked}); });

/* ---------- rascunho (sobrevive ao recarregamento) ---------- */
function stash(obj){ try{ sessionStorage.setItem(SK('ca_draft'), JSON.stringify(obj)); }catch(e){} }
function readDraft(){ try{ return JSON.parse(sessionStorage.getItem(SK('ca_draft'))||'null'); }catch(e){ return null; } }
function clearDraft(){ try{ sessionStorage.removeItem(SK('ca_draft')); }catch(e){} }
/* Trabalho por gravar ao terminar a sessão.
   - Regata a meio (rascunho): pode ficar guardada neste dispositivo, só para o mesmo utilizador; volta quando ele entrar outra vez.
   - Alterações em tabelas (inscritos, presenças, utilizadores…): avisa para gravar antes de sair. */
let DIRTY=false, LEAVING=false;
document.addEventListener('input', ev=>{ if(ev.target&&ev.target.id==='usrq'){ V.usrQ=ev.target.value; usrFiltra(); } });
document.addEventListener('change', ev=>{ if(ev.target&&ev.target.id==='usrclube'){ readUsers(); V.usrClube=ev.target.value; render(); } });
document.addEventListener('input', ev=>{ const t=ev.target; if(CAP.code&&t.closest&&t.closest('#root')&&(t.dataset.ent||t.dataset.pres||t.dataset.reg||t.dataset.usr||t.dataset.atl||t.dataset.atlin)) DIRTY=true; });
window.addEventListener('beforeunload', ev=>{ if(!LEAVING&&CAP.code&&(DIRTY||V.editor?.lines?.length)){ ev.preventDefault(); ev.returnValue=''; } });
function draftPendente(){ const d=readDraft(); if(!d||!d.race) return null; const r=S.races.find(x=>x.id===d.race.id); return r&&r.at===d.race.at?null:d; }
const rascKey = () => CAP.user?SK('ca_rasc_'+CAP.user):'';
function guardarRascunho(){ const d=draftPendente(), k=rascKey(); if(!d||!k) return; try{ d.savedAt=nowTxt(); localStorage.setItem(k,JSON.stringify(d)); }catch(e){} }
function trazerRascunho(){ const k=rascKey(); if(!k) return; try{ const t=localStorage.getItem(k); if(t){ sessionStorage.setItem(SK('ca_draft'),t); localStorage.removeItem(k); } }catch(e){} }
async function terminarSessao(){ try{ await rascFlushAll(); }catch(e){} const tk=CAP.code; if(tk){ try{ await Promise.race([gasCall('sair',tk), new Promise(r=>setTimeout(r,2500))]); }catch(e){} }
  NASC.m=null; CAP.code=''; CAP.me=null; CAP.user=''; V.role='public'; LEAVING=true;
  sesApagar(); try{ [SK('ca_draft'),SK('ca_view')].forEach(k=>sessionStorage.removeItem(k)); }catch(e){}
  history.replaceState(null,'',location.pathname+'#inicio'); location.reload(); }
function avisoSair(){ const d=draftPendente(); if(V.editor) stash({race:editorToRace(V.editor,true)}); const dd=draftPendente();
  const txt=dd?`Há uma regata por gravar (${esc(cls(dd.race.cls)?.name||'')} R${esc(dd.race.n)}). Pode guardá-la como rascunho neste dispositivo: volta a aparecer quando ${esc(CAP.me||'este utilizador')} entrar outra vez. Mais ninguém a vê.`
    :'Tem alterações nesta página que ainda não foram gravadas. Volte e carregue em «Gravar», ou saia sem gravar.';
  const b=dd?'<button class="pri" data-act="sairrasc">Sair e guardar rascunho</button><button data-act="sairmesmo">Sair sem guardar</button>':'<button data-act="sairmesmo">Sair sem gravar</button>';
  const el=document.createElement('div'); el.className='dlg'; el.id='dlg';
  el.innerHTML=`<div class="card" role="dialog" aria-modal="true"><p>${txt}</p><div class="row">${b}<button class="${dd?'':'pri'}" data-act="dlgno">Voltar</button></div></div>`; document.body.append(el); }
function draftBanner(){ if(V.editor) return ''; const d=readDraft(); if(!d||!d.race) return '';
  const r=S.races.find(x=>x.id===d.race.id); if(r&&r.at===d.race.at){ clearDraft(); return ''; }
  return `<div class="msg warn">Há uma regata que não ficou gravada (${esc(cls(d.race.cls)?.name)} R${d.race.n}). <button class="sm" data-act="restore">Recuperar</button> <button class="sm ghost" data-act="dropdraft">Descartar</button></div>`; }

/* ---------- publicação ---------- */
const HEAD = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Windsurf Nacional · AFWP</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Semi+Condensed:wght@500;600;700&display=swap" rel="stylesheet">';
function buildDoc(st){
  const css=document.getElementById('css').textContent, app=document.getElementById('app').textContent;
  const json=JSON.stringify(st).replace(/</g,'\\u003c');
  return '<!DOCTYPE html>\n<html lang="pt">\n<head>'+HEAD+'<style id="css">'+css+'</style></head>\n<body><div id="root"></div>\n<script type="application/json" id="state">'+json+'<\/script>\n<script id="app">'+app+'<\/script>\n</body></html>';
}
/* Pedidos ao servidor: um de cada vez (dois pedidos em simultâneo podem ficar pendurados para sempre)
   e cada um com limite de tempo, para um pedido preso não bloquear os seguintes. */
let GAS_FILA=Promise.resolve();
function gasCallT(ms,fn,...args){
  const run=()=>{ const ac=new AbortController(), lim=setTimeout(()=>ac.abort(),ms);
    return fetch(GAS.api,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args}),signal:ac.signal})
      .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.text(); })
      .catch(e=>{ throw e&&e.name==='AbortError'?Object.assign(new Error('tempo'),{code:'tempo'}):e; })
      .finally(()=>clearTimeout(lim)); };
  const p=GAS_FILA.then(run,run); GAS_FILA=p.catch(()=>{}); return p; }
const GAS_LEITURAS=['oficiaisProva','atletasContactos','irLer','adrLer','listarChegadas','minhaConta','listarAtletas','pedidosJuri','nascimentos','pesosEtapa','quadroJuri','pdfsAssinaturas','listarUtilizadores','docsEtapa'];
/* Sessão expirada (a cache do servidor esquece-a, ou foi publicada nova versão): uma resposta «denied» com sessão aberta é confirmada no servidor e, se a sessão já não existe, termina-se e pede-se novo login */
let SESS_CHK=false;
function gasCall(fn,...args){ const p=gasCall0(fn,...args);
  if(!window.GAS||!GAS.api||['sair','sessaoValida'].includes(fn)) return p;
  return p.then(t=>{ if(typeof t==='string'&&CAP.code&&!SESS_CHK&&t.indexOf('"denied"')>=0&&t.length<200){ SESS_CHK=true; const tk=CAP.code;
      gasCallT(15000,'sessaoValida',tk).then(x=>{ const r=JSON.parse(x); if(r.ok&&r.valida===false&&CAP.code===tk){ sesApagar(); try{ [SK('ca_draft'),SK('ca_view')].forEach(k=>sessionStorage.removeItem(k)); }catch(e){} CAP.code=''; CAP.me=null; CAP.user=''; V.role='public'; alert('A sua sessão expirou. Entre outra vez.'); LEAVING=true; history.replaceState(null,'',location.pathname+'#inicio'); location.reload(); } }).catch(()=>{}).finally(()=>{ SESS_CHK=false; }); }
    return t; }); }
function gasCall0(fn,...args){
  if(window.GAS&&GAS.api){
    const leitura=GAS_LEITURAS.includes(fn)||(fn==='rascunho'&&args.length<3);
    if(!leitura) return gasCallT(fn==='lerFoto'?75000:60000,fn,...args);
    // leituras: 15 s de limite e até 3 tentativas
    const tentar=n=>gasCallT(15000,fn,...args).catch(e=>{ if(e&&e.code==='tempo'&&n<2) return tentar(n+1); throw e; });
    return tentar(0); }
  return new Promise((res,rej)=>{ google.script.run.withSuccessHandler(res).withFailureHandler(rej)[fn](...args); }); }
/* Junção a 3 vias (base = último estado do servidor que esta página conhecia; local = o que esta página tem;
   remoto = o que o servidor tem agora). Junta as alterações de pessoas diferentes; se as duas mexeram
   exatamente na mesma coisa, fica a desta página (a mais recente). */
const mgObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v), mgEq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const mgKey=x=>mgObj(x)?(x.id??x.sid??x.code??(x.at!=null&&x.txt!=null?x.at+'|'+x.txt:undefined)):undefined;
function merge3(b,l,r){
  if(mgEq(l,b)) return r; if(mgEq(r,b)||mgEq(l,r)) return l;
  if(mgObj(l)&&mgObj(r)){ const o={}, bb=mgObj(b)?b:{};
    new Set([...Object.keys(bb),...Object.keys(l),...Object.keys(r)]).forEach(k=>{
      const inB=k in bb, inL=k in l, inR=k in r;
      if(inB&&!inL){ if(inR&&!mgEq(r[k],bb[k])) o[k]=r[k]; return; }   // apagado aqui; se o outro mudou, fica o dele
      if(inB&&!inR){ if(inL&&!mgEq(l[k],bb[k])) o[k]=l[k]; return; }   // apagado no servidor; se eu mudei, fica o meu
      o[k]=!inL?r[k]:!inR?l[k]:merge3(bb[k],l[k],r[k]); });
    return o; }
  const arrs=[b,l,r].every(x=>x==null||Array.isArray(x)), todos=[...(b||[]),...(l||[]),...(r||[])];
  if(arrs&&todos.length&&todos.every(x=>mgKey(x)!==undefined)){   // listas com id (regatas, inscritos, avisos, registo…)
    const M=a=>new Map((a||[]).map(x=>[String(mgKey(x)),x])), B=M(b), L=M(l), R=M(r), out=[], vistos=new Set();
    const um=id=>{ const bx=B.get(id), lx=L.get(id), rx=R.get(id);
      if(bx&&!lx) return rx&&!mgEq(rx,bx)?rx:null; if(bx&&!rx) return lx&&!mgEq(lx,bx)?lx:null;
      return lx&&rx?merge3(bx,lx,rx):(lx||rx); };
    [...(r||[]),...(l||[])].forEach(x=>{ const id=String(mgKey(x)); if(vistos.has(id)) return; vistos.add(id); const v=um(id); if(v) out.push(v); });
    return out; }
  if(arrs&&todos.every(x=>x===null||typeof x!=='object')){   // listas simples: acrescentos e remoções de cada lado
    const S_=a=>new Set((a||[]).map(String)), bs=S_(b), ls=S_(l), rem=new Set([...bs].filter(x=>!ls.has(x)));
    const out=(r||[]).filter(x=>!rem.has(String(x))); (l||[]).forEach(x=>{ if(!bs.has(String(x))&&!out.some(y=>String(y)===String(x))) out.push(x); }); return out; }
  return l; }
const semPrivados=function(k,v){ return k==='_nasc'||k==='nasc'||(k==='history'&&this===S)?undefined:v; };
async function saveGas(){ const pn=nascPend().map(e=>({k:nascKey(e),d:e._nasc}));
  { let fi=[]; try{ fi=idadeNovas(JSON.parse(BASE_TXT||'{}'),S); }catch(e){} if(fi.length){ V.msg=['err',idadeMsg(fi)]; render(); return false; } }
  V.msg=['warn','A gravar…']; render();
  try{
    for(let tent=0; tent<4; tent++){
      const txt=JSON.stringify(juntarMod(JSON.parse(JSON.stringify(S,semPrivados))));
      const r=JSON.parse(await gasCall('guardarEstado', txt, S.rev||0, CAP.code||'', MOD));
      if(r.ok){ S.rev=r.rev; DIRTY=false; PEND={}; nascPend().forEach(e=>{ delete e._nasc; }); BASE_TXT=JSON.stringify(Object.assign(JSON.parse(txt),{rev:r.rev})); V.msg=['ok','Gravado. Já está visível na página pública.']; if(r.otw){ await recarregarEstado(); V.msg=['ok','Gravado. As penalizações na água foram aplicadas a esta classificação.']; } render(); agendarPdfs(); if(pn.length) await saveNasc(pn); return true; }
      if(r.code==='busy'){ await new Promise(ok=>setTimeout(ok,1500+tent*1500)); continue; }
      if(r.code==='idade'){ V.msg=['err',idadeMsg(r.nomes||[])]; render(); return false; }
      if(r.code==='comissao'){ V.msg=['err','Nada foi gravado: esta alteração mexe numa decisão da Comissão de Protestos, num aviso das comissões ou nas Instruções publicadas, que a AFWP não pode alterar. Atualize a página e repita o resto.']; render(); return false; }
      if(r.code==='foil'){ V.msg=['err',foilMsg(r.nomes||[])]; render(); return false; }
      if(r.code!=='conflict'){ V.msg=['err', r.code==='denied'?'A sessão expirou ou não tem permissão. Saia e entre outra vez.':r.code==='modal'?'Esta conta não pode alterar esta página: nada foi gravado.':'Não foi possível gravar ('+r.code+').']; render(); return false; }
      // Outra pessoa gravou entretanto: vai buscar o estado atual, junta as duas alterações e grava outra vez.
      V.msg=['warn','Outra pessoa gravou ao mesmo tempo. A juntar as alterações…']; render();
      const remoto=JSON.parse(await pedirAPI('publico',true)); delete remoto.history;
      if((MOD==='cru'?(remoto.seasonCru||remoto.season):remoto.season)!==S.season){ V.msg=['err','A época mudou entretanto: as alterações não foram gravadas. Atualize a página.']; render(); return false; }
      const junto=merge3(JSON.parse(BASE_TXT||'{}'), JSON.parse(txt), remoto);
      const H=S.history; Object.keys(S).forEach(k=>delete S[k]); Object.assign(S,junto); if(H) S.history=H; OUTRA=partirMod(S);
      S.rev=remoto.rev; BASE_TXT=JSON.stringify(remoto);
    }
    V.msg=['err','Várias pessoas estão a gravar ao mesmo tempo. Espere uns segundos e carregue outra vez em gravar.']; render(); return false;
  }catch(e){ V.msg=['err','Não foi possível gravar: '+String(e&&e.message||e)]; render(); return false; } }
async function save(logTxt){
  if(CAP.gas){ if(logTxt){ S.log=(S.log||[]).concat([{at:nowTxt(),txt:logTxt}]).slice(-40); } S.updated=new Date().toISOString(); return saveGas(); }
  if(!CAP.artifact){ V.msg=['err','Gravar não está disponível nesta vista.']; render(); return false; }
  if(logTxt){ S.log=(S.log||[]).concat([{at:nowTxt(),txt:logTxt}]).slice(-40); }
  S.updated=new Date().toISOString();
  try{ sessionStorage.setItem(SK('ca_view'),JSON.stringify({route:V.route,sec:V.sec,cls:V.cls,stage:V.stage})); }catch(e){}
  V.msg=['warn','A gravar…']; render();
  try{ await CAP.artifact.publish(buildDoc(juntarMod(JSON.parse(JSON.stringify(S))))); return true; }
  catch(e){
    if(e?.code==='conflict') V.msg=['warn','Outra pessoa gravou ao mesmo tempo. A página vai recarregar com a versão dela; se a sua alteração não aparecer, repita-a.'];
    else if(e?.code==='not_writer'||e?.code==='not_granted') V.msg=['err','Esta conta só pode ver a página. Peça à AFWP acesso de edição.'];
    else if(e?.code==='rate_limited') V.msg=['err','Gravações demasiado seguidas. Espere um minuto e tente outra vez.'];
    else V.msg=['err','Não foi possível gravar ('+(e?.code||'erro')+'). Tente outra vez.'];
    render(); return false; }
}

/* ---------- leitura da fotografia ---------- */
/* Claude (vista artifact) ou, na página do GitHub, o servidor Apps Script (Gemini) com a sessão iniciada. */
const fotoOn=()=>!!(CAP.sample||(CAP.gas&&window.GAS&&GAS.api&&CAP.code));
/* classes que costumam partir juntas e vir misturadas na mesma folha de chegadas */
const FAMILIAS=[];
const familia=id=>[id,...(FAMILIAS.find(f=>f.includes(id))||[]).filter(x=>x!==id&&cls(x)&&S.entries[x])];
const famDe=E=>[...new Set([...frotaDe(E.stage,E.cls),...familia(E.cls)])].filter(id=>classesDe(E.stage).some(c=>c.id===id));
function clsCorresponde(id,ind){ const n=cls(id).name.toLowerCase();
  if(/inf/.test(ind)) return /inf/.test(n); if(/juv/.test(ind)) return /juv/.test(n);
  const d=ind.match(/\d+/); if(d) return new RegExp('(^|\\D)'+d[0]+'(\\D|$)').test(n);
  return n.includes(ind); }
/* depois de publicar uma regata de folha mista, abre a da classe seguinte com os barcos dela */
function abrirOutra(E){ const [o,...resto]=E.outras;
  V.cls=o.cls; V.editor={id:uid(),stage:E.stage,cls:o.cls,n:racesOf(o.cls,E.stage).length+1,lines:o.lines,careful:E.careful,photo:E.photo,photoUrl:E.photoUrl,outras:resto,mista:cls(E.cls).name,dia:E.dia,ult:E.ult,ultLida:E.ultLida};
  stash({race:editorToRace(V.editor,true)});
  V.msg=['ok',`${E.lines.length?cls(E.cls).name+' gravada. ':''}Agora ${cls(o.cls).name}: ${o.lines.length} barco(s) da mesma folha, pela ordem de chegada. Confira e publique.`]; }
async function fotoB64(file){ /* reduz a fotografia para no máximo 1600 px (JPEG) antes de enviar */
  const url=URL.createObjectURL(file);
  try{ const img=await new Promise((ok,ko)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=()=>ko(Object.assign(new Error('img'),{code:'image_rejected'})); i.src=url; });
    const k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight)), c=document.createElement('canvas');
    c.width=Math.round(img.naturalWidth*k); c.height=Math.round(img.naturalHeight*k); c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    const d=c.toDataURL('image/jpeg',0.85); return {b64:d.slice(d.indexOf(',')+1),mime:'image/jpeg'};
  } finally { URL.revokeObjectURL(url); } }
/* cada tentativa tem limite de tempo; se falhar ou demorar, tenta outra vez com o modelo normal (rápido) */
function comLimite(p,ms){ return Promise.race([p,new Promise((_,ko)=>setTimeout(()=>ko(Object.assign(new Error('tempo'),{code:'tempo'})),ms))]); }
async function lerFotoServidor(file,prompt,careful){
  const f=await fotoB64(file), E=V.editor;
  const tentar=async(cuid,ms)=>{ const r=JSON.parse(await comLimite(window.GAS&&GAS.api?gasCallT(ms,'lerFoto',CAP.code||'',f.b64,f.mime,prompt,!!cuid):gasCall('lerFoto',CAP.code||'',f.b64,f.mime,prompt,!!cuid),ms+1000));
    if(!r.ok) throw Object.assign(new Error(r.code),{code:r.code}); return r.out; };
  try{ return await tentar(careful,careful?50000:35000); }
  catch(e){ if(e?.code==='denied'||e?.code==='sem_chave'||e?.code==='chave_invalida') throw e;
    if(E){ E.reading='a primeira tentativa '+(e?.code==='tempo'?'demorou demasiado':'falhou')+'; a tentar outra vez'; render(); }
    return await tentar(false,25000); } }
/* Folhas com só os últimos dígitos (ex.: «4567» para a vela 214567): se não há vela igual, procura inscritas cujo número termina nesses dígitos */
function velaFim(e){ return (normSail(e.sail).match(/\d+$/)||[''])[0]; }
function achaVelas(ids,sail){ const n=normSail(sail);
  const ex=ids.map(id=>({id,m:(S.entries[id]||[]).filter(e=>normSail(e.sail)===n)})).filter(h=>h.m.length);
  if(ex.length||!/^\d{3,6}$/.test(n)) return {hits:ex,fim:false};
  return {hits:ids.map(id=>({id,m:(S.entries[id]||[]).filter(e=>{ const f=velaFim(e); return f.length>n.length&&f.endsWith(n); })})).filter(h=>h.m.length),fim:true}; }
/* distribui as linhas lidas (foto ou lista colada) pelas classes da família, pelo número de vela inscrito */
function separarLinhas(E,lista){
  const junt=frotaDe(E.stage,E.cls), fam=famDe(E), usadas=new Set(), vlt=x=>{ const n=parseInt(x.voltas,10); return n>0?n:null; };
  if(porVoltas(E.stage,E.cls)&&!+E.vt){ const V0=lista.map(vlt).filter(Boolean); if(V0.length&&new Set(V0).size>1) E.vt=Math.max(...V0); }
  const todas=lista.map(x=>{ const sail=String(x.vela??'').trim();
      let code=String(x.codigo||'').trim(); code=CODES.find(k=>k.toUpperCase()===code.toUpperCase())||'';
      let nota=String(x.nota||'').slice(0,140);
      /* classe de cada barco pelo número de vela inscrito; se a vela existir em mais de uma classe, usa a indicação da folha */
      const ach=achaVelas(fam,sail), hits=ach.hits;
      let h=hits.length===1?hits[0]:null;
      /* vela inscrita em duas classes: usa a indicação da folha; senão a 1.ª vez vai para a classe aberta e uma 2.ª vez para a outra. Sem aviso. */
      if(hits.length>1){ const ind=String(x.classe||'').toLowerCase().trim(), quais=ind?hits.filter(z=>clsCorresponde(z.id,ind)):[];
        const livres=hits.filter(z=>!usadas.has(z.id+'|'+normSail(sail)));
        h=quais.length===1?quais[0]:(livres.find(z=>z.id===E.cls)||livres[0]||hits.find(z=>z.id===E.cls)||hits[0]); }
      if(h) usadas.add(h.id+'|'+normSail(sail));
      const m=h?h.m:[];
      const compl=ach.fim&&m.length===1; if(compl) nota=(nota?nota+' · ':'')+'completada: a folha tinha só «'+sail+'»';
      return {cls:h?h.id:E.cls,k:uid(),sail:compl?m[0].sail:sail,e:m.length===1?m[0].id:'',code,doubt:!!x.duvida||m.length!==1,nota,tie:false,...(+E.vt&&!code&&vlt(x)&&vlt(x)<+E.vt?{v:vlt(x)}:{})}; });
    /* o mesmo número duas vezes na folha: marca as duas com ? para conferir */
    const vezes={}; todas.forEach(l=>{ const n=normSail(l.sail); if(n) vezes[n]=(vezes[n]||0)+1; });
    todas.forEach(l=>{ if(vezes[normSail(l.sail)]>1){ l.doubt=true; l.nota=(l.nota?l.nota+' · ':'')+'vela repetida na folha'; } });
    E.lines=todas.filter(l=>junt.includes(l.cls)).map(({cls,...l})=>l);
    E.outras=fam.filter(id=>!junt.includes(id)).map(id=>({cls:id,lines:todas.filter(l=>l.cls===id).map(({cls,...l})=>l)})).filter(o=>o.lines.length);
  /* a folha é de outra frota? conta quantas velas lidas estão inscritas em cada classe */
  E.bruto=lista; E.sugestao=null;
  const conta=id=>lista.filter(x=>achaVelas([id],String(x.vela??'')).hits.length).length;
  const naFam=todas.filter(l=>l.e).length, melhor=classesDe(E.stage).filter(c=>!fam.includes(c.id)).map(c=>({cls:c.id,n:conta(c.id)})).sort((a,b)=>b.n-a.n)[0];
  if(melhor&&melhor.n>naFam&&melhor.n>=Math.max(2,Math.ceil(lista.length*0.4))) E.sugestao={...melhor,total:lista.length,publicada:S.races.some(r=>r.id===E.id)};
  return todas; }
function lerListaColada(txt){ const out=[];
  String(txt||'').split(/[\s,;]+/).forEach(t0=>{ const t=t0.toUpperCase().replace(/[^A-Z0-9:\-]/g,''); if(!t||/:$/.test(t)) return; /* «ILCA 4:» e títulos são ignorados */
    if(/^\d{1,2}V$/.test(t)){ if(out.length) out[out.length-1].voltas=parseInt(t,10); return; }
    const c=CODES.find(k=>k.toUpperCase()===t); if(c){ if(out.length&&!out[out.length-1].codigo) out[out.length-1].codigo=c; return; }
    if(/^[A-Z]{0,3}-?\d+$/.test(t)) out.push({vela:t.replace(/^POR-?/,''),codigo:''}); });
  return out; }
async function readPhoto(file){
  const E=V.editor; if(!E) return;
  E.reading='a enviar a fotografia'; render();
  try{ if(CAP.assets){ const a=await CAP.assets.upload(file); E.photo=a.id; E.photoUrl=a.url; } else { E.photoUrl=URL.createObjectURL(file); } }catch(e){ E.photoUrl=URL.createObjectURL(file); }
  E.reading='a ler as velas na fotografia (pode levar até um minuto)'; render();
  const c={name:nomeFrota(E.stage,E.cls)}, vlt=porVoltas(E.stage,E.cls), fam=famDe(E), multi=fam.length>1, nomes=fam.map(id=>cls(id).name).join(' e ');
  const list=fam.map(id=>(multi?`[${cls(id).name}]\n`:'')+S.entries[id].map(e=>e.sail+' '+e.name).join('\n')).join('\n');
  const prompt=`Estás a ajudar o secretariado de uma regata de windsurf (provas nacionais da AFWP). A imagem é uma folha de chegadas escrita à mão pela Comissão de Regata. Classe: ${multi?nomes+' (podem vir misturadas na mesma folha)':c.name}. Regata: ${E.n} da etapa de ${stage(E.stage).name}.
Lê os números de vela pela ordem de chegada (de cima para baixo, e coluna a coluna se houver várias). Ao lado de alguns números pode haver códigos: DNF, DNS, OCS, UFD, BFD, RET, DSQ, DNC. Barcos com código podem estar no fim da lista.
${multi?`Estas classes partem muitas vezes juntas e a folha pode ter barcos de ${nomes} misturados, mesmo que o cabeçalho só diga uma delas. Lê TODOS os barcos da folha, pela ordem em que estão, seja qual for a classe: a separação por classe é feita depois pelos números de vela. Se a folha indicar a classe de algum barco (coluna, cabeçalho, sigla como INF/JUV ou 4/6), escreve-a em "classe"; senão deixa "classe" vazio.
Se a folha tiver várias regatas, lê só a regata indicada, se a conseguires distinguir; caso contrário lê tudo e explica em "notas".`:`Se a folha tiver várias classes ou regatas, lê só a da classe e regata indicadas, se as conseguires distinguir; caso contrário lê tudo e explica em "notas".`}
Números de vela inscritos (usa-os só para desfazer dúvidas de leitura, nunca para acrescentar barcos que não estão na folha):
${list}
Atenção: em classes com números de vela compridos a folha costuma ter só os últimos 4 dígitos. Nesse caso escreve em "vela" exatamente os dígitos que estão na folha (não acrescentes dígitos); a associação ao barco inscrito é feita depois.
Se um número não estiver na lista, ou se a leitura for incerta, escreve-o como o lês e marca "duvida": true. Não inventes linhas.
Se a folha tiver escrita a hora de chegada do último barco (por exemplo «último 15:42», «fim 15h42», ou a hora ao lado da última chegada), escreve-a em "ultimo" no formato HH:MM (24 horas); se houver horas para várias classes, usa a da classe ${c.name}; se não houver, deixa "ultimo" vazio. Não inventes horas.
${vlt?'Se a folha indicar o número de voltas de cada prancha, escreve-o em "voltas" (número inteiro); senão deixa null.\n':''}Responde só com JSON neste formato: {"linhas":[{"vela":"2805","codigo":"",${vlt?'"voltas":null,':''}${multi?'"classe":"",':''}"duvida":false,"nota":""}],"ultimo":"","notas":""}`;
  try{
    const out=CAP.sample ? await CAP.sample.json(prompt,{images:[file],modelTier:E.careful?'complex':'default'}) : await lerFotoServidor(file,prompt,E.careful);
    const lines=Array.isArray(out?.linhas)?out.linhas:[];
    const todas=separarLinhas(E,lines);
    E.notes=String(out?.notas||'').slice(0,300); E.reading=null;
    { const um=String(out?.ultimo||'').trim().replace(/h/i,':').match(/^(\d{1,2})[:.](\d{2})$/); if(um&&+um[1]<24&&+um[2]<60){ const hh=um[1].padStart(2,'0')+':'+um[2]; E.ultLida=hh; if(!E.ult) E.ult=hh; } }
    const sep=E.outras.map(o=>`${o.lines.length} de ${cls(o.cls).name}`).join(', ');
    if(!todas.length) V.msg=['warn','A leitura não encontrou velas. Escreva-as à mão ou tente outra fotografia.'];
    else V.msg=['ok',`Lidas ${todas.length} linhas${sep?` (${E.lines.length} de ${c.name}, ${sep})`:''}. Confira as marcadas com ? ou ! antes de publicar.`];
  }catch(e){ E.reading=null;
    const t={not_granted:'A leitura com o Claude não foi autorizada nesta conta.',rate_limited:'Limite de utilização do Claude atingido. Escreva as velas à mão ou tente mais tarde.',image_rejected:'A fotografia não foi aceite. Tente outra (JPEG ou PNG).',invalid_json:'A leitura falhou. Tente outra vez ou use a leitura cuidadosa.',sem_chave:'A leitura automática ainda não está configurada no servidor. Escreva as velas à mão.',chave_invalida:'O servidor não conseguiu usar o serviço de leitura (chave recusada). Escreva as velas à mão.',denied:'A sessão expirou. Saia e entre outra vez.',ocupado:'O serviço de leitura está sobrecarregado neste momento. Tente daqui a um minuto ou escreva as velas à mão.',tempo:'A leitura demorou mais de um minuto e foi cancelada. Tente outra vez ou escreva as velas à mão.'};
    V.msg=['err',t[e?.code]||'A leitura falhou ('+(e?.code||'erro')+'). Tente outra vez.']; }
  stash({race:editorToRace(E,true)}); render();
}
function editorToRace(E,draft){ return {id:E.id,stage:E.stage,cls:E.cls,n:E.n,photo:E.photo||null,dia:E.dia||'',ult:/^\d{2}:\d{2}$/.test(E.ult||'')?E.ult:'',status:'provisoria',by:CAP.me||null,at:draft?'draft':nowTxt(),
  results:E.lines.filter(l=>l.e).map(l=>{ const o={e:l.e,sail:l.sail}; if(l.code) o.code=l.code; if(l.tie) o.tie=true; if(l.pts&&l.code==='RDG') o.pts=l.pts; if(l.code==='SCP'&&l.pct&&+l.pct!==20) o.pct=+l.pct; if(l.jury) o.jury=l.jury; if(+E.vt&&l.v!=null&&l.v<+E.vt) o.v=l.v; return o; }), ...(E.ld?{ld:true}:{}), ...(+E.vt?{vt:+E.vt}:{})}; }
function openEditor(r){ const lines=r.results.map(x=>({k:uid(),sail:x.sail||entryById(r.cls,x.e).sail,e:x.e,code:x.code||'',tie:!!x.tie,doubt:false,pts:x.pts,pct:x.pct,jury:x.jury,...(x.v!=null?{v:x.v}:{})}));
  V.editor={id:r.id,stage:r.stage,cls:r.cls,n:r.n,photo:r.photo,photoUrl:r.photo?'/_blob/'+r.photo:null,lines,careful:false,dia:r.dia||'',ult:r.ult||'',ld:!!r.ld,vt:r.vt||''}; }

/* ---------- Júri, documentos das etapas e utilizadores (servidor Google) ---------- */
const CARGOS={PCR:'Presidente da Comissão de Regatas',MCR:'Membro da Comissão de Regatas',PCP:'Presidente da Comissão de Protestos',MCP:'Membro da Comissão de Protestos'};
const isJuizDe = st => !!(CAP.nom||{})[st.id]; // oficial ou clube com cargo acumulado nessa etapa
const canDocs = st => canStage(st) || isJuizDe(st);
/* As minhas nomeações: oficiais e utilizadores de clube com cargos acumulados (soSeTiver: só aparece se houver) */
function cardNomeacoes(soSeTiver){ const nom=CAP.nom||{}, mine=S.stages.filter(st=>nom[st.id]); if(soSeTiver&&!mine.length) return '';
  return `<div class="card"><h2>As minhas nomeações ${esc(S.season)}</h2>${mine.length?`<div class="scroll"><table><thead><tr><th>Etapa</th><th>Datas</th><th>Clube organizador</th><th>Cargo</th></tr></thead><tbody>${mine.map(st=>`<tr><td><b>${esc(st.name)}</b></td><td>${esc(st.dates||'a definir')}</td><td>${esc(clubName(st.club)||'a definir')}</td><td>${esc(CARGOS[nom[st.id]]||nom[st.id])}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">Não tem nomeações nesta época.</p>'}</div>`; }
function viewJuri(){
  const mine=S.stages.filter(isJuizDe);
  if(mine.length&&(!V.jIni||!mine.some(s=>s.id===V.stage))){ const nx=nextStage(); V.stage=(nx&&mine.some(s=>s.id===nx.id)?nx:mine[0]).id; V.jIni=true; }
  const st=mine.find(s=>s.id===V.stage), cp=!!st&&ehCP(st), cr=!!st&&ehCR(st);
  const rowsJ=st?[['Preparar a etapa',[['j_nom','As minhas nomeações'],...linhasCom('',cr,cp,podeEditarIR(st))[0][1]]],linhasCom('',cr,cp,false)[1]]:[];
  const tabs=rowsJ.flatMap(r=>r[1]); if(temAtleta()) tabs.push(['eu','Eu, atleta']); 
  const sec=tabs.some(([k])=>k===V.sec)?V.sec:'juri';
  let body='';
  if(!st) body=cardNomeacoes();
  else if(sec==='j_nom') body=cardNomeacoes();
  else body=corpoCom(st,sec==='juri'?'ped':sec.replace(/^j_/,''));
  return `<section class="band"><div class="wrap"><h1>${st?COMISSAO(st):'Comissões'}</h1><p class="note" style="margin-bottom:14px">${esc(CAP.me||'')}${st?' · '+esc(CARGOS[cargoEm(st)]||cargoEm(st)):''}</p>
   ${V.msg?`<div class="msg ${V.msg[0]}">${esc(V.msg[1])}</div>`:''}
   ${mine.length>1?`<div class="tabs" role="group" aria-label="Etapa">${mine.map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${esc(s.name)} · ${esc(cargoEm(s))}</button>`).join('')}</div>`:st?`<h2>${esc(st.name)}</h2>`:''}
   ${tabs.length?tabRows(rowsJ,sec,temAtleta()?[['eu','Eu, atleta']]:[]):''}${body}</div></section>`;
}
const fmtSize = b => b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
function secDocsDaEtapa(filt,semTabs){
  const list=S.stages.filter(filt); if(!list.length) return '<div class="empty">Não tem etapas atribuídas.</div>';
  if(!list.some(s=>s.id===V.stage)) V.stage=list[0].id;
  const st=stage(V.stage);
  return `${semTabs?'':`<div class="tabs" role="group" aria-label="Etapa">${list.map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${esc(s.name)}</button>`).join('')}</div>`}
   ${cardCartaz(st)}${cardFotos(st)}<div class="card"><h2>Documentos da etapa · ${esc(st.name)}</h2>${cardDocsEtapa(st)||'<p class="mute">Ainda não há documentos nesta etapa.</p>'}</div>`;
}
async function docOpen(id,btn){
  const st=stage(V.stage), w=window.open('','_blank'); const label=btn.textContent; btn.disabled=true; btn.textContent='A abrir…';
  try{ const r=JSON.parse(await gasCall('abrirDoc',st.id,id,CAP.code||'')); if(!r.ok) throw new Error(r.code);
    const bin=atob(r.b64), u8=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
    const url=URL.createObjectURL(new Blob([u8],{type:r.mime||'application/octet-stream'}));
    if(w&&/^(application\/pdf|image\/|text\/)/.test(r.mime||'')) w.location=url;
    else { if(w) w.close(); const a=document.createElement('a'); a.href=url; a.download=r.name||'documento'; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(()=>URL.revokeObjectURL(url),120000); }
  catch(e){ if(w) w.close(); V.msg=['err','Não foi possível abrir o documento ('+String(e&&e.message||e)+').']; render(); }
  finally{ btn.disabled=false; btn.textContent=label; } }
/* Utilizadores: só a AFWP vê e altera (lidos do servidor, nunca ficam nos dados públicos) */
let USERS=null, USERS_V=null, USERS_CEGA=false;   // USERS_CEGA: o servidor não enviou as palavras-passe
const usrNova=u=>!('_s0' in u), usrColSenha=()=>!USERS_CEGA||USERS.some(usrNova);
let usersLoading=false;
async function loadUsers(){ if(usersLoading) return; usersLoading=true;
  try{ const r=JSON.parse(await gasCall('listarUtilizadores',CAP.code||''));
    USERS_V=r.ok?(r.v||null):null; USERS_CEGA=!!r.semSenhas; USERS=r.ok?Object.keys(r.users).sort().map(k=>Object.assign({user:k},r.users[k],{_k0:k,_s0:String(r.users[k].senha||''),_e0:String(r.users[k].email||'')})):{err:r.code}; }
  catch(e){ USERS={err:String(e&&e.message||e)}; } finally{ usersLoading=false; render(); } }
const genPass = () => { const a='abcdefghjkmnpqrstuvwxyz', n='23456789'; let p=''; for(let i=0;i<4;i++) p+=a[Math.floor(Math.random()*a.length)]; p+='-'; for(let i=0;i<4;i++) p+=n[Math.floor(Math.random()*n.length)]; return p; };
const userTipo = u => u.tipo||(u.clube==='AFWP'?'afwp':'clube');
/* Acessos de cada pessoa (escolha múltipla): AFWP (tudo), Clube (gestão de um clube) e Oficial (cargo em cada etapa:
   PCR, MCR, PCP ou MCP — é o cargo da etapa que dá os acessos nessa etapa). Uma pessoa pode ser Oficial e Clube ao mesmo tempo
   (ex.: gestor do clube que é também PCR). Treinador: um clube e as classes que treina (não acumula com Clube, que já tem mais;
   pode acumular com Oficial). Atleta: cria a sua própria conta (L.D. + data de nascimento); na aba «Atletas» a AFWP vê e apaga contas.
   No servidor: AFWP → tipo «afwp»; com Clube → tipo «clube»; com Treinador → tipo «treinador» (+ classes);
   só Oficial → tipo «juiz». Clube e Treinador podem ter cargos de oficial em algumas etapas. */
const USR_ACESSO=[['afwp','AFWP'],['clube','Clube'],['oficial','Oficial (CR ou CP)'],['treinador','Treinador'],['atleta','Atleta',1]];
const userAcs = u => { if(!u.acs){ const t=userTipo(u); u.acs={afwp:t==='afwp',clube:t==='clube',treinador:t==='treinador',oficial:t==='juiz'||!!u.oficial||Object.keys(u.nomeacoes||{}).length>0}; } return u.acs; };
/* Nome curto da etapa para caber numa linha (ex.: «Vila Real de Santo António» → «VRSto António») */
const nomeCurto = n => String(n||'').replace(/^Vila Real de Santo António$/i,'VRSto António');
const clube1 = () => (S.clubs.find(c=>c.code!=='AFWP')||{}).code||'';
/* Abas da lista de utilizadores: quem tem vários acessos aparece em todas as abas desses acessos (é a mesma pessoa, o mesmo registo).
   Quem perde o acesso da aba enquanto se edita fica visível (u._fica) até mudar de aba ou gravar. */
const USR_ABAS=[['todos','Todos'],['afwp','AFWP'],['clube','Clubes'],['oficial','Oficiais'],['treinador','Treinadores'],['atleta','Atletas']];
const usrNaAba = (u,tab) => tab==='todos' || !!userAcs(u)[tab] || u._fica===tab;
const usrTexto = u => norm([u.nome,u.user,u.ld,u.clube,(S.clubs.find(c=>c.code===u.clube)||{}).name].join(' '));
const usrVisivel = (u,tab) => usrNaAba(u,tab) && (!V.usrClube || u.clube===V.usrClube || u._fica) && (!V.usrQ || u._fica || usrTexto(u).includes(norm(V.usrQ)));
function usrFiltra(){ const q=norm(V.usrQ||''); document.querySelectorAll('tr[data-usrrow]').forEach(tr=>{ const u=USERS[+tr.dataset.usrrow]; if(!u) return;
  const ok=!q||u._fica||usrTexto(u).includes(q); tr.hidden=!ok; const sub=tr.nextElementSibling; if(sub&&sub.classList.contains('usrsub')) sub.hidden=!ok; }); }
/* Contas de atleta (criadas pelos próprios atletas): a AFWP vê-as e pode apagá-las (o atleta volta a criar a conta). Sem palavras-passe. */
let ATLS=null, atlsLoading=false;
async function loadAtls(){ if(atlsLoading) return; atlsLoading=true;
  try{ const r=JSON.parse(await gasCall('listarAtletas',CAP.code||'')); ATLS=r.ok?(r.atletas||[]).sort((a,b)=>String(a.nome).localeCompare(String(b.nome))):{err:r.code}; }
  catch(e){ ATLS={err:String(e&&e.message||e)}; } finally{ atlsLoading=false; render(); } }
function cardUsrAtletas(){
  const doLD=ld=>{ const out=[]; S.classes.forEach(c=>(S.entries[c.id]||[]).forEach(e=>{ if(ldN(e.ld)===ldN(ld)) out.push({c,e}); })); return out; };
  const corpo=ATLS===null||atlsLoading&&!Array.isArray(ATLS)?'<p class="mute">A carregar as contas de atleta…</p>':ATLS.err?`<div class="msg err">Não foi possível ler as contas de atleta (${esc(ATLS.err)}).</div>`:!ATLS.length?'<div class="empty">Ainda nenhum atleta criou conta.</div>'
    :`<div class="scroll usrscroll"><table class="usrtab"><thead><tr><th>Nome</th><th title="Licença desportiva">L.D.</th><th>Utilizador</th><th>Estado</th><th>Classes · vela</th><th>Clube</th><th>Contactos</th><th>Criada em</th><th></th></tr></thead><tbody>${ATLS.map(a=>{ const M=doLD(a.ld);
      return `<tr><td>${esc(M.length?M[0].e.name:a.nome)}</td><td>${esc(ldV(a.ld))}</td><td>${esc(a.user)}</td><td>${a.estado==='diferente'?`<b style="color:#b42318">${esc(ATL_EST[a.estado])}</b>`:esc(ATL_EST[a.estado]||'')}</td><td>${M.length?M.map(x=>esc(x.c.name)+' · '+esc(x.e.sail)).join('<br>'):'<span class="badge" title="Nenhum inscrito tem esta L.D. (a inscrição mudou?)">sem inscrição</span>'}</td><td>${esc(M.length?M[0].e.club:'')}</td><td>${esc([a.tel,a.email].filter(Boolean).join(' · '))}${a.respNome||a.respTel||a.respEmail?`<div class="mute">Resp.: ${esc([a.respNome,a.respTel,a.respEmail].filter(Boolean).join(' · '))}</div>`:''}</td><td>${esc(a.em)}</td><td><button class="sm ghost" data-act="atldel" data-u="${esc(a.user)}" title="Apagar a conta">✕</button></td></tr>`; }).join('')}</tbody></table></div>`;
  return `<div class="card"><h2>Utilizadores e palavras-passe</h2><p class="note">Quem tem L.D. na tabela de utilizadores é também atleta (ver abaixo). Os outros atletas criam a sua própria conta em «A minha conta» (botão «Criar conta»), com a licença desportiva e a data de nascimento, que têm de ser iguais às da inscrição. Uma conta por licença. A palavra-passe só o atleta a conhece (nem a AFWP a vê). Se um atleta se esquecer da palavra-passe, ou se a conta foi criada por outra pessoa, apague a conta: ele cria uma nova. A licença e a data de nascimento corrigem-se na inscrição (clube ou AFWP), não na conta.</p>
   <div class="tabs" role="group" aria-label="Utilizadores por acesso" style="margin-bottom:8px">${USR_ABAS.map(([k,l])=>`<button class="tab" data-usrtab="${k}" aria-pressed="${k==='atleta'}">${l} (${k==='todos'?USERS.length:k==='atleta'?(Array.isArray(ATLS)?ATLS.length+USERS.filter(u=>String(u.ld||'').trim()).length:'…'):USERS.filter(u=>userAcs(u)[k]).length})</button>`).join('')}</div>
   ${Array.isArray(ATLS)&&ATLS.some(a=>a.estado==='diferente')?'<div class="msg err">Há contas de atleta com a data de nascimento diferente da inscrição (bloqueadas). Confirme com o clube qual está certa; se a conta estiver errada, apague-a.</div>':''}
   <h3 style="margin-top:4px">Contas de atleta</h3>${corpo}${usrComLD(doLD)}<div class="row" style="margin-top:12px"><button class="ghost" data-act="atlreload">Recarregar</button></div></div>`; }
/* Utilizadores da tabela com L.D.: são também atletas (entram com o seu utilizador; separador «Eu, atleta») */
function usrComLD(doLD){ const L=USERS.filter(u=>String(u.ld||'').trim()); if(!L.length) return '';
  const TIPO={afwp:'AFWP',clube:'Clube',treinador:'Treinador',juiz:'Oficial'};
  return `<h3 style="margin-top:16px">Utilizadores com L.D. (também atletas)</h3><p class="note">Entram com o seu utilizador de AFWP, clube, treinador ou oficial e têm o separador «Eu, atleta» com os seus dados. Não precisam (nem podem criar) conta de atleta com a mesma L.D.</p>
   <div class="scroll usrscroll"><table class="usrtab"><thead><tr><th>Nome</th><th>L.D.</th><th>Utilizador</th><th>Acesso</th><th>Classes · vela</th></tr></thead><tbody>${L.map(u=>{ const M=doLD(u.ld); return `<tr><td>${esc(u.nome)}</td><td>${esc(u.ld)}</td><td>${esc(u.user)}</td><td>${esc(TIPO[userTipo(u)]||userTipo(u))}${userTipo(u)!=='juiz'&&Object.keys(u.nomeacoes||{}).length?' + Oficial':''}</td><td>${M.length?M.map(x=>esc(x.c.name)+' · '+esc(x.e.sail)).join('<br>'):'<span class="mute">não inscrito</span>'}</td></tr>`; }).join('')}</tbody></table></div>`; }
function secUsers(){
  if(USERS===null){ loadUsers(); return '<p class="mute">A carregar utilizadores…</p>'; }
  if(USERS.err) return `<div class="msg err">Não foi possível ler os utilizadores (${esc(USERS.err)}).</div>`;
  const tab=USR_ABAS.some(([k])=>k===V.usrTab)?V.usrTab:'todos';
  if(ATLS===null) loadAtls();
  if(tab==='atleta') return cardUsrAtletas();
  const row=(u,i)=>{ const A=userAcs(u);
    if(!usrVisivel(u,tab)) return '';
    if(u.fixo) return `<tr data-usrrow="${i}"><td><b>${esc(u.nome)}</b></td><td>${esc(u.ld||'')}</td><td>${esc(u.user)}</td><td colspan="${(usrColSenha()?3:2)+USR_ACESSO.length}" class="mute">Administrador principal: só o próprio altera esta conta.</td></tr>`;
    const tambem=tab==='todos'?'':USR_ACESSO.filter(([k,,f])=>!f&&k!==tab&&A[k]).map(([,l])=>l.replace(/ \(.*\)/,''));
    const cx=([k,l,futuro])=>`<td class="rad"><input type="checkbox" data-usr="${i}" data-f="ac" value="${k}" ${(k==='atleta'?!!String(u.ld||'').trim():A[k])?'checked':''} ${futuro?'disabled title="Fica marcado quando tem L.D.: é também atleta (separador «Eu, atleta»). Os outros atletas criam a sua conta em «A minha conta»."':`title="${esc(l)}"`} aria-label="${esc(l)}">${(k==='clube'&&A.clube)||(k==='treinador'&&A.treinador)?`<br><select class="usrsel" data-usr="${i}" data-f="clube" style="margin-top:4px">${u.livre&&!u.clube?'<option value="" selected>— sem clube —</option>':''}${orgCodes().filter(c=>c!=='AFWP').map(c=>`<option value="${c}" ${c===u.clube?'selected':''}>${esc(c)}</option>`).join('')}</select>`:''}</td>`;
    const nomSel=st=>{ const v=(u.nomeacoes||{})[st.id]||'';
      return `<label class="usrnom" title="${esc(st.name)}"><span>${esc(nomeCurto(st.name))}</span><select class="usrsel" data-usr="${i}" data-f="nom" data-st="${st.id}"><option value="">—</option>${Object.keys(CARGOS).map(k=>`<option value="${k}" ${v===k?'selected':''} title="${esc(CARGOS[k])}">${k}</option>`).join('')}</select></label>`; };
    return `<tr data-usrrow="${i}"><td><input data-usr="${i}" data-f="nome" value="${esc(u.nome)}" style="width:12em" placeholder="Nome">${tambem.length?`<div class="mute" style="font-size:12px;margin-top:2px">também ${esc(tambem.join(' + '))}</div>`:''}</td>
     <td>${A.clube&&!A.afwp?'<input value="" style="width:5.5em" disabled placeholder="—" title="As contas de clube não têm L.D.">':`<input data-usr="${i}" data-f="ld" value="${esc(u.ld||'')}" style="width:5.5em" inputmode="numeric" placeholder="L.D." title="Licença desportiva">`}</td>
     <td><input data-usr="${i}" data-f="user" value="${esc(u.user)}" style="width:8.5em" autocomplete="off"></td>
     ${!usrColSenha()?'':USERS_CEGA&&!usrNova(u)?'<td class="mute">escondida</td>':`<td style="white-space:nowrap"><input data-usr="${i}" data-f="senha" type="password" value="${esc(u.senha)}" style="width:8.5em" autocomplete="new-password" data-lpignore="true" readonly onfocus="this.removeAttribute('readonly')" aria-label="Palavra-passe"> <button class="sm ghost" data-act="usrgen" data-i="${i}" title="Gerar nova palavra-passe">↻</button></td>`}
     <td><input data-usr="${i}" data-f="email" type="email" value="${esc(u.email||'')}" style="width:12em" placeholder="obrigatório em contas novas" title="E-mail para recuperar a palavra-passe">${u.tel?`<div class="mute" style="font-size:12px;margin-top:2px" title="Telemóvel (só a própria pessoa o muda, em «Dados da conta»)">${esc(u.tel)}</div>`:''}</td>
     ${USR_ACESSO.map(cx).join('')}
     <td><button class="sm ghost" data-act="usrdel" data-i="${i}" title="Retirar utilizador">✕</button></td></tr>
     ${((A.oficial&&(tab==='todos'||tab==='oficial'))||(A.treinador&&(tab==='todos'||tab==='treinador')))&&!A.afwp?`<tr class="usrsub"><td colspan="${(usrColSenha()?6:5)+USR_ACESSO.length}">${A.treinador&&(tab==='todos'||tab==='treinador')?`<div class="usrnoms"><span class="mute">Classes que<br>treina:</span>${clsCampeonato().map(c=>`<label class="usrnom"><span>${esc(c.name)}</span><input type="checkbox" data-usr="${i}" data-f="cls" value="${esc(c.id)}" ${(u.classes||[]).includes(c.id)?'checked':''} style="width:18px;height:18px;margin:6px 0"></label>`).join('')}</div>`:''}${A.oficial&&(tab==='todos'||tab==='oficial')?`<div class="usrnoms"><span class="mute">Cargo de oficial<br>em cada etapa:</span>${S.stages.map(nomSel).join('')}</div>`:''}</td></tr>`:''}`; };
  return `<div class="card"><h2>${USERS_CEGA?'Utilizadores':'Utilizadores e palavras-passe'}</h2><p class="note">Só a AFWP vê esta lista.${USERS_CEGA?' As palavras-passe só são vistas pelo administrador principal; quem se esquecer da sua usa «Esqueci-me da palavra-passe» na página de entrada. <b>Ao criar uma conta, a palavra-passe só aparece até gravar: copie-a antes, para a entregar.</b>':''} Cada linha é uma pessoa; marque os acessos que ela tem (pode ter mais do que um: por exemplo, o gestor de um clube que também é PCR fica com «Clube» e «Oficial»). «AFWP» já inclui tudo. O oficial tem um cargo por etapa e é esse cargo que lhe dá os acessos nessa etapa (pode ser PCR numa etapa e MCP noutra). Cargos: ${Object.entries(CARGOS).map(([k,v])=>`<b>${k}</b> ${esc(v)}`).join(' · ')}. O treinador tem um clube e as classes que treina: inscreve e retira os atletas do seu clube nessas classes, vê os dados deles e os pedidos que os envolvem (não acumula com «Clube», que já tem tudo isso). Ao mudar a palavra-passe ou retirar um utilizador, a sessão dele termina na ação seguinte.</p>
   <div class="tabs" role="group" aria-label="Utilizadores por acesso" style="margin-bottom:8px">${USR_ABAS.map(([k,l])=>`<button class="tab" data-usrtab="${k}" aria-pressed="${tab===k}">${l} (${k==='todos'?USERS.length:k==='atleta'?(Array.isArray(ATLS)?ATLS.length+USERS.filter(u=>String(u.ld||'').trim()).length:'…'):USERS.filter(u=>userAcs(u)[k]).length})</button>`).join('')}</div>
   <div class="row" style="margin-bottom:10px;gap:8px"><input id="usrq" type="search" value="${esc(V.usrQ||'')}" placeholder="Procurar nome, utilizador, L.D. ou clube" style="flex:1;min-width:14em;max-width:28em">${tab==='afwp'?'':`<select id="usrclube" title="Mostrar só um clube"><option value="">Todos os clubes</option>${S.clubs.filter(c=>c.code!=='AFWP').map(c=>`<option value="${c.code}" ${V.usrClube===c.code?'selected':''}>${esc(c.code)}</option>`).join('')}</select>`}</div>
   <div class="scroll usrscroll"><table class="usrtab"><thead><tr><th>Nome</th><th title="Licença desportiva">L.D.</th><th>Utilizador</th>${usrColSenha()?'<th>Palavra-passe</th>':''}<th>E-mail</th>${USR_ACESSO.map(([k,l,futuro])=>`<th class="rad"${futuro?' title="Os atletas criam a sua conta em «A minha conta» (ver a aba Atletas)"':''}>${esc(l).replace(' (','<br>(')}${futuro?'<br><span class="mute" style="font-weight:400">conta própria</span>':''}</th>`).join('')}<th></th></tr></thead><tbody>${USERS.map(row).join('')}</tbody></table></div>
   <div class="row" style="margin-top:12px"><button data-act="usradd"${tab==='atleta'?' disabled':''}>+ ${({clube:'Novo clube',oficial:'Novo oficial',treinador:'Novo treinador',afwp:'Novo utilizador AFWP'})[tab]||'Novo utilizador'}</button><button class="pri" data-act="usrsave">Gravar utilizadores</button><button class="ghost" data-act="usrreload">Recarregar</button></div></div>`;
}
/* Palavra-passe gerada: mostra-a logo (a AFWP tem de a entregar); as outras ficam escondidas */
function usrRevela(i){ setTimeout(()=>{ const c=document.querySelector(`input[data-usr="${i}"][data-f="senha"]`); if(c&&c.type==='password') c.parentElement.querySelector('.olho')?.click(); },30); }
function readUsers(){ if(!Array.isArray(USERS)) return;
  document.querySelectorAll('[data-usr][data-f="cls"]').forEach(i=>{ const u=USERS[+i.dataset.usr]; if(u) u.classes=[]; });
  document.querySelectorAll('[data-usr]').forEach(i=>{ const u=USERS[+i.dataset.usr]; if(!u) return; const f=i.dataset.f, v=i.value.trim();
  if(f==='ac'){ if(!i.disabled) userAcs(u)[v]=i.checked; }
  else if(f==='cls'){ if(i.checked&&!u.classes.includes(v)) u.classes.push(v); }
  else if(f==='nom'){ u.nomeacoes=u.nomeacoes||{}; if(v) u.nomeacoes[i.dataset.st]=v; else delete u.nomeacoes[i.dataset.st]; }
  else u[f]=v; }); }
/* Uma caixa mudou: AFWP exclui as outras (já tem tudo); Clube sem clube escolhido fica com o primeiro da lista. */
function usrAcMudou(t){ readUsers(); const u=USERS[+t.dataset.usr]; if(!u) return; const A=userAcs(u);
  if(V.usrTab&&V.usrTab!=='todos') u._fica=V.usrTab;
  if(t.value==='afwp'&&t.checked){ A.clube=false; A.oficial=false; A.treinador=false; }
  else if(t.checked){ A.afwp=false; if(t.value==='clube') A.treinador=false; if(t.value==='treinador') A.clube=false; }
  if((A.clube||A.treinador)&&(!u.clube||u.clube==='AFWP'||u.clube==='JURI')) u.clube=clube1(); render(); }
async function saveUsers(){
  readUsers(); const map={}, seen={}, ldDe={};
  for(const u of USERS){ const k=String(u.user||'').trim().toLowerCase(); if(!k){ V.msg=['err','Há um utilizador sem nome de utilizador.']; return render(); }
    if(seen[k]){ V.msg=['err','O utilizador "'+k+'" está repetido.']; return render(); } seen[k]=1;
    if(!(USERS_CEGA&&!usrNova(u))&&String(u.senha||'').length<4){ V.msg=['err','A palavra-passe de "'+k+'" tem de ter pelo menos 4 caracteres.']; return render(); }
    const A=userAcs(u); if(!A.afwp&&!A.clube&&!A.oficial&&!A.treinador){ V.msg=['err','Marque pelo menos um acesso para "'+k+'".']; return render(); }
    const tc=(u.classes||[]).filter(id=>S.classes.some(c=>c.id===id));
    const livre=!A.afwp&&!A.clube&&A.treinador&&!!u.livre&&!u.clube&&!tc.length;
    if(!A.afwp&&!A.clube&&A.treinador&&!tc.length&&!livre){ V.msg=['err','Escolha as classes que "'+k+'" treina.']; return render(); }
    const t=A.afwp?'afwp':A.clube?'clube':A.treinador?'treinador':'juiz', o={senha:u.senha,nome:u.nome||k,tipo:t,clube:t==='afwp'?'AFWP':t==='juiz'?'JURI':(u.clube&&u.clube!=='AFWP'&&u.clube!=='JURI'?u.clube:livre?'':clube1())}; if(livre) o.livre=true;
    o.email=String(u.email||'').trim().toLowerCase().replace(/^mailto:\s*/,''); if(o.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o.email)){ V.msg=['err','O e-mail de "'+k+'" não é válido.']; return render(); }
    if(!('_s0' in u)&&!o.email){ V.msg=['err','Indique o e-mail de "'+k+'": é obrigatório nas contas novas (serve para recuperar a palavra-passe).']; return render(); }
    if('_s0' in u){ o._s0=u._s0; o._e0=u._e0; o._k0=u._k0; }
    o.ld=t==='clube'?'':String(u.ld||'').trim(); const ldk=ldN(o.ld);
    if(ldk&&!u.fixo){ if(ldDe[ldk]){ V.msg=['err',`A L.D. ${o.ld} está em «${ldDe[ldk]}» e em «${k}». Cada pessoa tem uma só L.D. e um só utilizador (com os acessos que precisar): junte as duas linhas numa só.`]; return render(); } ldDe[ldk]=k;
      const ac=Array.isArray(ATLS)&&ATLS.find(x=>ldN(x.ld)===ldk); if(ac){ V.msg=['err',`A L.D. ${o.ld} («${k}») já tem conta de atleta (utilizador «${ac.user}»). Uma pessoa só pode ter um utilizador: apague primeiro essa conta na aba Atletas.`]; return render(); } }
    if(t!=='afwp') o.nomeacoes=A.oficial?(u.nomeacoes||{}):{}; if(A.oficial&&t!=='afwp'&&t!=='juiz') o.oficial=true; if(t==='treinador') o.classes=tc; map[k]=o; }
  V.msg=['warn','A gravar utilizadores…']; render();
  try{ const r=JSON.parse(await gasCall('gravarUtilizadores',map,CAP.code||'',USERS_V));
    V.msg=r.ok?['ok','Utilizadores gravados.']:['err',r.code==='mudou'?'A lista de utilizadores foi alterada entretanto (por exemplo, um treinador ou oficial validado). Nada foi gravado: carregue em «Recarregar» e repita as alterações.':r.code==='lockout'?'Tem de ficar pelo menos um utilizador AFWP (e o seu).':r.code==='ldrepetida'?`A L.D. ${r.ld} está repetida: cada pessoa tem um só utilizador.`:r.code==='ldconta'?`A L.D. ${r.ld} já tem conta de atleta: apague-a primeiro na aba Atletas.`:r.code==='senhanova'?`«${r.user}» é uma conta nova e não tem palavra-passe. Nada foi gravado: recarregue a página e repita.`:r.code==='emailnovo'?`Indique o e-mail de «${r.user}»: é obrigatório nas contas novas.`:r.code==='email'?`O e-mail de «${r.user}» não é válido.`:r.code==='emailclube'?`O e-mail da conta de clube «${r.user}» também está numa conta pessoal (atleta, treinador ou oficial). As contas de clube têm de ter um e-mail só delas.`:r.code==='ldclube'?`«${r.user}» tem licença desportiva (é atleta): não pode passar a conta de clube, perdia a licença.`:'Não foi possível gravar ('+r.code+').'];
    if(r.ok){ USERS=null; DIRTY=false; } }
  catch(e){ V.msg=['err','Não foi possível gravar: '+String(e&&e.message||e)]; }
  render(); }
/* ---------- eventos ---------- */
function lineOf(k){ return V.editor.lines.find(l=>l.k===k); }
document.addEventListener('click', async ev=>{
  const t=ev.target.closest('button,[data-gocls],[data-gostage]'); if(!t) return; V.anc=null;
  if(t.dataset.vista){ V.vista=t.dataset.vista; V.msg=null; V.sec=V.vista==='atleta'?'eu':V.vista==='treinador'?(V.role==='coach'?'slist':'meu'):'juri'; render(); return; }
  if(t.dataset.slst){ V.slStage=t.dataset.slst; V.msg=null; render(); return; }
  if(t.dataset.gocls){ V.cls=t.dataset.gocls; return; }
  if(t.dataset.gostage){ V.stage=t.dataset.gostage; if(location.hash==='#etapas'){ ev.preventDefault(); render(); } return; }
  if(t.dataset.cls){ V.cls=t.dataset.cls; V.cat=''; render(); return; }
  if(t.dataset.usrtab){ readUsers(); V.usrTab=t.dataset.usrtab; if(Array.isArray(USERS)) USERS.forEach(u=>delete u._fica); render(); return; }
  if(t.dataset.cat!==undefined&&t.classList.contains('chip')){ V.cat=t.dataset.cat; render(); return; }
  if(t.dataset.stage){ V.stage=t.dataset.stage; { const m=(location.hash||'').match(/^#(quadro|pedidos|resultados|sinais|decisao)-/); V.decId=null; if(m) history.replaceState(null,'',location.pathname+location.search+'#'+(m[1]==='decisao'?'quadro':m[1])+'-'+V.stage); } render(); return; }
  if(t.dataset.etab){ if(V.etab==='quadro'&&t.dataset.etab!=='quadro') delete LIDO[V.stage]; V.etab=t.dataset.etab; V.etabStage=V.stage; if(V.etab==='pedidos'){ JURI.sent=null; JURI.rec=null; } const id=V.stage; history.replaceState(null,'',location.pathname+location.search+'#'+({class:'resultados',quadro:'quadro',pedidos:'pedidos'}[V.etab])+'-'+id); render(); return; }
  if(t.dataset.hseason){ V.hseason=+t.dataset.hseason; V.hcls=null; V.hprova=null; V.hcat=''; render(); return; }
  if(t.dataset.hprova){ V.hprova=V.hprova===t.dataset.hprova?null:t.dataset.hprova; V.hcls=null; V.hcat=''; render(); return; }
  if(t.dataset.hcls){ V.hcls=t.dataset.hcls; V.hcat=''; render(); return; }
  if(t.dataset.hcat!==undefined&&t.classList.contains('chip')){ V.hcat=t.dataset.hcat; render(); return; }
  if(t.dataset.jsub){ V.jsub=t.dataset.jsub; render(); return; }
  if(t.dataset.sec){ V.sec=t.dataset.sec; V.msg=null; V.editor=null; render(); return; }
  const a=t.dataset.act; if(!a) return; const E=V.editor;
  { const L=[...document.querySelectorAll('[data-act="'+a+'"]')]; V.anc={a,i:L.indexOf(t)}; V.near=V.near&&/^(conf|slist)/.test(V.near)&&(a==='confok'||a==='saveslist')?V.near:null;
    clearTimeout(window._procT); window._procT=setTimeout(()=>{ if(t.isConnected&&!t.disabled&&!t.nextElementSibling?.classList?.contains('procmsg')&&!/^(avc|cartazver)/.test(a)){ const sp=document.createElement('span'); sp.className='note procmsg'; sp.style.margin='0 0 0 8px'; sp.textContent='A processar…'; t.after(sp); } },500); }
  if(a.startsWith('avc')){ avcClick(a,t); return; }
  if(a.startsWith('pat')){ patClick(a,t); return; }
  if(a.startsWith('dd')){ ddClick(a,t); return; }
  if(a==='histretry'){ HIST.err=false; render(); return; }
  if(a==='pdfhist'){ await pdfHist(t); return; }
  if((a==='histimp'||a==='histdel')&&isAdmin()){ histAccao(a,t); return; }
  if(a==='pdf'){ makePdf(t); return; }
  if(a==='pdfzip'){ exportZip(t); return; }
  if(a==='chgnovo'){ await chgCriar(); return; }
  if(a==='sincls'){ const st=stage(V.stage); if(!st) return; const id=t.dataset.id, L=classesDe(st).map(c=>c.id); let k=(SIN.f||{}).cls||[];
    k=!id?[]:k.includes(id)?k.filter(x=>x!==id):[...k,id]; if(k.length===L.length) k=[];
    const tx=(document.querySelector('[data-sinf="text"]')||{}).value; SIN.f={...SIN.f,cls:k}; if(tx!==undefined) SIN.f.text=tx; SIN.q=null; SIN.open=true; render(); return; }
  if(a==='sinicar'){ const st=stage(V.stage); if(!st) return; let cod=(document.querySelector('[data-sinf="cod"]')||{}).value||SIN_PRE[0][0]; if(cod==='AP sobre nº') cod='AP sobre '+((document.querySelector('[data-sinf="n"]')||{}).value||'1'); const tx=((document.querySelector('[data-sinf="text"]')||{}).value||'').trim(); if(!tx){ V.msg=['err','Escreva uma mensagem curta.']; render(); return; }
    const k=(SIN.f||{}).cls||[], q={stage:st.id,cod,tx,cls:k,alvo:sinCls(st,{cls:k})}; V.msg=null;
    if(sinChoques(st,cod,q.alvo).length){ SIN.q=q; SIN.f={...SIN.f,text:tx}; SIN.open=true; render(); return; }
    await sinIcar(st,q,[]); return; }
  if(a==='sinsim'||a==='sinnao'){ const st=stage(V.stage), q=SIN.q; if(!st||!q||q.stage!==st.id) return; await sinIcar(st,q,a==='sinsim'?sinChoques(st,q.cod,q.alvo).map(o=>o.x.id):[]); return; }
  if(a==='sincancela'){ SIN.q=null; render(); return; }
  if(a==='sinir'){ V.sec=isTudo()?'cr_sinais':'sinais'; V.msg=null; V.editor=null; location.hash='#clubes'; return; }
  if(a==='sinimg'){ const st=stage(V.stage); if(st) await sinPartilharImagem(st); return; }
  if(a==='sinanular'){ const st=stage(V.stage); if(!st) return; const id=t.dataset.id; askConfirm('Cancelar este sinal? Use só se foi engano: deixa de aparecer ao público.',async()=>{ await sinCall('anularSinal',st.id,id); }); return; }
  if(a==='sinarriar'){ const st=stage(V.stage); if(!st) return; await sinCall('arriarSinal',st.id,t.dataset.id); return; }
  if(a==='chgdel'){ chgApagar(t.dataset.id); return; }
  if(a==='gasentrar'){ const u=($('#gasUser')||{}).value||'', pw=($('#gasPass')||{}).value||''; if(u.trim()&&pw) await gasEntrar(u.trim(),pw); return; }
  if(a==='pdfdrive'){ publicarPdfsDrive(); return; }
  if(a==='confrel'){ CONF.c=null; CONF.err=''; render(); return; }
  if(a==='confabre'||a==='confecha'||a==='confauto'){ const st=slStage(); if(!st) return; V.near=null;
    try{ const r=JSON.parse(await gasCall('confManual',CAP.code||'',st.id,a==='confabre'?'abre':a==='confecha'?'fecha':'')); if(r.ok){ CONF.c=r.c; V.msg=['ok',a==='confabre'?'Inscrições abertas.':a==='confecha'?'Inscrições fechadas.':'Voltou ao horário automático.']; } else V.msg=['err','Não foi possível alterar ('+(r.code||'erro')+').']; }
    catch(e){ V.msg=['err','Não foi possível alterar: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='saveslist'){ V.near='slist'; readStageList(); const st=slStage(); await save(`Inscritos na etapa ${st?st.name:''} · ${cls(V.cls).name} (${CAP.me||V.club||''})`); return; }
  if(a==='docopen'){ docOpen(t.dataset.id,t); return; }
  if(a==='usradd'){ readUsers(); const tb=V.usrTab||'todos', ac=['afwp','clube','treinador'].includes(tb)?tb:'oficial';
    USERS.push({user:'',senha:genPass(),nome:'',tipo:'juiz',clube:ac==='afwp'?'AFWP':ac==='oficial'?'JURI':clube1(),nomeacoes:{},classes:[],acs:{[ac]:true},_fica:tb}); render();
    const r=[...document.querySelectorAll('tr[data-usrrow]')].pop(); if(r){ r.scrollIntoView({block:'nearest'}); r.querySelector('input')?.focus(); } usrRevela(USERS.length-1); return; }
  if(a==='usrdel'){ readUsers(); USERS.splice(+t.dataset.i,1); render(); return; }
  if(a==='usrgen'){ readUsers(); USERS[+t.dataset.i].senha=genPass(); render(); usrRevela(+t.dataset.i); return; }
  if(a==='usrsave'){ saveUsers(); return; }
  if(a==='usrreload'){ USERS=null; V.msg=null; render(); return; }
  if(a==='recinicio'){ V.rec={passo:1,user:(($('#gasUser')||{}).value||'').trim()}; render(); return; }
  if(a==='recvoltar'){ V.rec=null; render(); return; }
  if(a==='recuinicio'){ V.rec={modo:'user',passo:1,q:''}; render(); return; }
  if(a==='recuenviar'){ const R=V.rec; if(!R) return; R.q=(($('#recuQ')||{}).value||'').trim(); if(!R.q){ R.msg=['err',TR_ERR.recq]; render(); return; }
    R.msg=['warn','A enviar…']; render();
    try{ const r=JSON.parse(await gasCall('recUtilizador',R.q)); if(r.ok){ R.passo=2; R.msg=null; } else R.msg=['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }
    catch(e){ R.msg=['err','Não foi possível enviar: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='recpedir'){ const R=V.rec; if(!R) return; const deNovo=!$('#recUser'); if($('#recUser')) R.user=($('#recUser').value||'').trim().toLowerCase(); if(!R.user){ R.msg=['err','Escreva o seu nome de utilizador.']; render(); return; }
    R.msg=['warn','A enviar…']; render();
    try{ const r=JSON.parse(await gasCall('recPedir',R.user)); if(r.ok){ R.passo=2; R.msg=deNovo?['ok','Pedido enviado. Se o utilizador tiver e-mail registado, recebe um código novo (o anterior deixa de valer).']:null; } else R.msg=['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }
    catch(e){ R.msg=['err','Não foi possível enviar: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='recdef'){ const R=V.rec; if(!R) return; const cod=(($('#recCod')||{}).value||'').replace(/\D/g,''), n1=($('#recNova')||{}).value||'', n2=($('#recNova2')||{}).value||'';
    if(cod.length!==6){ R.msg=['err','Escreva o código de 6 algarismos que recebeu.']; render(); return; } if(n1.length<6){ R.msg=['err',TR_ERR.senha]; render(); return; } if(n1!==n2){ R.msg=['err',TR_ERR.senha2]; render(); return; }
    R.msg=['warn','A definir…']; render();
    try{ const r=JSON.parse(await gasCall('recDefinir',R.user,cod,n1)); if(r.ok){ R.passo='feito'; R.msg=null; } else R.msg=['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }
    catch(e){ R.msg=['err','Não foi possível: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='contau'){ V.msg=null; CU.d=null; if(isAthlete()) ATL.conta=null; if(V.route!=='clubes'){ V.minhaPend=true; location.hash='#clubes'; return; } V.minha=true; render(); window.scrollTo(0,0); return; }
  if(a==='minhavoltar'){ V.minha=false; V.msg=null; render(); window.scrollTo(0,0); return; }
  if(a==='jldok'){ const ld=(($('#jldLd')||{}).value||'').trim(), nasc=(($('#jldNasc')||{}).value||'').trim(); if(!ld||!nasc){ JLD.msg=['err','Indique a licença e a data de nascimento.']; render(); return; }
    JLD.busy=true; JLD.msg=null; render();
    try{ const r=JSON.parse(await gasCall('contaJuntarLd',CAP.code||'',{ld,nasc})); if(r.ok){ CAP.ld=r.ld; { const x=sesLer()||{}; x.ld=r.ld; sesGrav(x); } try{ STF.f=null; NASC.m=null; }catch(e){} JLD.msg=null; JLD.feito=true; if(!DIRTY) await recarregarEstado(); } else JLD.msg=['err',JLD_ERR[r.code]||('Não foi possível ('+r.code+').')]; }
    catch(e){ JLD.msg=['err','Não foi possível: '+String(e&&e.message||e)]; }
    JLD.busy=false; render(); return; }
  if(a==='contaugrav'){ const em=(($('#cuEmail')||{}).value||'').trim(), tel=(($('#cuTel')||{}).value||'').trim(), nova=($('#cuNova')||{}).value||'', atual=($('#cuAtual')||{}).value||'', box=$('#cuMsg'), msg=(c,x)=>{ if(box) box.innerHTML=`<div class="msg ${c}" style="margin-top:8px">${esc(x)}</div>`; };
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ msg('err',TR_ERR.email); return; } if(tel&&!/^\+?[\d\s]{6,20}$/.test(tel)){ msg('err',TR_ERR.tel); return; } if(nova&&nova.length<6){ msg('err',TR_ERR.senha); return; } if(!atual){ msg('err','Escreva a sua palavra-passe atual.'); return; }
    msg('warn','A gravar…');
    try{ const r=JSON.parse(await gasCall('gravarContaU',CAP.code||'',{email:em,tel,senhaNova:nova,senhaAtual:atual}));
      if(!r.ok){ msg('err',TR_ERR[r.code]||('Não foi possível gravar ('+r.code+').')); return; }
      if(nova){ V.minha=false; await terminarSessao(); V.loginMsg=''; V.loginOk='Palavra-passe mudada. Entre de novo com a nova palavra-passe.'; render(); return; }
      if(CU.d){ CU.d.email=em.toLowerCase(); CU.d.tel=tel; } USERS=null; TR.lista=null; msg('ok','Gravado.'); }
    catch(e){ msg('err','Não foi possível gravar: '+String(e&&e.message||e)); } return; }
  if(a==='gassair'){ if(V.editor?.lines?.length||draftPendente()||DIRTY){ avisoSair(); return; } await terminarSessao(); return; }
  if(a==='sairrasc'){ closeDlg(); guardarRascunho(); await terminarSessao(); return; }
  if(a==='protestar'){ if(V.etab==='quadro') delete LIDO[V.stage]; V.etab='pedidos'; V.etabStage=V.stage; V.decId=null; JURI.sent=null; JURI.rec=null; JURI.ferr=null; JURI.form.tipo='protesto'; history.replaceState(null,'',location.pathname+location.search+'#pedidos-'+V.stage); render(); document.querySelector('.pedform')?.scrollIntoView({behavior:'smooth',block:'start'}); return; }
  if(a==='pedform'){ V.pedForm=!V.pedForm; JURI.sent=null; JURI.rec=null; JURI.ferr=null; render(); return; }
  if(a==='pedof'){ V.pedOf=!V.pedOf; JURI.oferr=null; render(); return; }
  if(a==='barco+'||a==='barco-'){ const f=t.dataset.px==='po'?(JURI.of=JURI.of||{}):JURI.form; f.barcos=pedLinhas(f).map(b=>({...b}));
    if(a==='barco+') f.barcos.push({sail:'',cls:''}); else f.barcos.splice(+t.dataset.i,1); render(); return; }
  if(a==='pedofenviar'){ await enviarOficial(); return; }
  if(a==='cartazver'){ cartazAbrir(stage(t.dataset.id)); return; }
  if(a==='fotosgr'){ const v=$('#fotosUrl').value; if(!v.trim()){ FOTOS.ok=''; FOTOS.err='Cole primeiro o link.'; render(); return; } await fotosGravar(stage(V.stage),v); return; }
  if(a==='fotosdel'){ const st=stage(V.stage); askConfirm(`Retirar o link das fotos de ${st.name}?`,()=>fotosGravar(st,'')); return; }
  if(a==='cartazdel'){ cartazApagar(stage(V.stage)); return; }
  if(a==='diagabrir'){ diagAbrir(); return; }
  if(a==='diagtirar'){ diagTexto(''); JURI.diag=JURI.diagR=null; JURI.aerr=''; render(); return; }
  if(a==='anexoslimpar'){ JURI.anexos=[]; JURI.aerr=''; render(); return; }
  if(a==='quadroreload'){ JURI.q=null; render(); return; }
  if(a.startsWith('pq')){ await pqAcao(a,t); return; }
  if(a==='pedforcar'){ const id=t.dataset.id, p=JURI.full.pedidos.find(x=>x.id===id); askConfirm(`Assumir a edição? ${p&&p.bloq?p.bloq.nome:'Outro juiz'} está a editar este pedido; o que ainda não gravou fica só no rascunho dele.`,()=>pedBloq(id,'forcar')); return; }
  if(a==='vertrat'){ V.verTrat=!V.verTrat; render(); return; }
  if(a==='pedpdf'){ pedPdfGest(t.dataset.id); return; }
  if(a==='pedpdfpub'){ t.disabled=true; pedPdfPub(t.dataset.id).finally(()=>{ t.disabled=false; }); return; }
  if(a==='decfechar'){ V.decId=null; history.replaceState(null,'',location.pathname+location.search+'#quadro-'+V.stage); render(); return; }
  if(a==='cfgravar'){ await cfGravar(t.dataset.stage,false); return; }
  if(a==='cfapagar'){ await cfGravar(t.dataset.stage,true); return; }
  if(a==='pedenviar'){ await enviarPedido(); return; }
  if(a==='pedoutro'){ JURI.sent=null; JURI.rec=null; JURI.ferr=null; V.pedForm=true; render(); return; }
  if(a==='pedver'){ const conta=JURI.rec&&JURI.rec.conta; JURI.sent=null; JURI.rec=null; if(conta){ V.sec=isAthlete()?'juri':'eu-juri'; location.hash='#clubes'; render(); } else { V.etab='quadro'; V.pedForm=false; render(); } return; }
  if(a==='pedcopiar'){ const r=JURI.rec||{}, txt=`Pedido n.º ${r.n} entregue em ${r.at}. ${r.tipo}${r.etapa?' · '+r.etapa:''}${r.cls?' · '+r.cls:''}${r.vela?' · vela '+r.vela:''}. ${NOME_CAMP}.`; let ok=false; try{ await navigator.clipboard.writeText(txt); ok=true; }catch(e){} const el=document.getElementById('pedCopiado'); if(el) el.textContent=ok?'Comprovativo copiado.':txt; return; }
  if(a==='pedreload'){ await rascFlushAll(); JURI.full=null; render(); return; }
  if(a==='retconf'){ const id=t.dataset.id; (JURI.edit[id]=JURI.edit[id]||{}).estado='registado'; await pedGravar(id); return; }
  if(a==='pedsave'){ await pedGravar(t.dataset.id); return; }
  if(a==='pedapagar'){ apagarPed(t.dataset.id); return; }
  if(a==='przsave'){ await prazoGravar(); return; }
  if(a==='przver'){ V.przDia=($('#przDia')||{}).value||hojeISO(); render(); return; }
  if(a==='przaplicar'){ const v=(document.querySelector('[data-prz="*"]')||{}).value||''; document.querySelectorAll('[data-prz]').forEach(x=>{ if(x.dataset.prz!=='*') x.value=v; }); return; }
  if(a==='apladd'){ aplSet(t.dataset.id,(L,p)=>L.push(aplNova(p))); render(); return; }
  if(a==='apldel'){ aplSet(t.dataset.id,L=>L.splice(+t.dataset.i,1)); render(); return; }
  if(a==='rascusar'){ JURI.use[t.dataset.id]=true; render(); return; }
  if(a==='blwh'){ try{ blwDescarregar(await blwHistTexto(+t.dataset.bh,t.dataset.bhc)); }catch(e){ V.msg=['err','Não foi possível criar o ficheiro Sailwave: '+String(e&&e.message||e)]; render(); } return; }
  if(a==='blw'){ if(!podeBlw({stage:t.dataset.bstage||null})) return; try{ await exportBlw(t.dataset.bcls,t.dataset.bstage||null,!!t.dataset.bpar); }catch(e){ V.msg=['err','Não foi possível criar o ficheiro Sailwave: '+String(e&&e.message||e)]; render(); } return; }
  if(a==='docofdel'){ const id=t.dataset.id; askConfirm('Apagar este documento? Deixa de aparecer na página (o ficheiro vai para o lixo do Drive).',async()=>{ try{ const r=JSON.parse(await gasCall('apagarDocEtapa',CAP.code||'',id)); if(r.ok){ await recarregarEstado(); V.msg=['ok','Documento apagado.']; } else V.msg=['err','Não apagado ('+r.code+').']; }catch(e){ V.msg=['err','Não apagado: '+String(e&&e.message||e)]; } render(); }); return; }
  if(a==='otwadd'){ await otwGravar(); return; }
  if(a==='otwdel'){ const id=t.dataset.id; askConfirm('Apagar esta penalização na água?',async()=>{ try{ const r=JSON.parse(await gasCall('apagarOTW',CAP.code||'',id)); if(r.ok){ JURI.full.otw=r.otw; JURI.q=null; V.msg=['ok','Penalização apagada.']; if(r.aplicado) await recarregarEstado(); } else V.msg=['err','Não apagada ('+r.code+').']; }catch(e){ V.msg=['err','Não apagada: '+String(e&&e.message||e)]; } render(); }); return; }
  if(a==='alertaok'){ const id=t.dataset.id; try{ const r=JSON.parse(await gasCall('arquivarAlerta',CAP.code||'',id)); if(r.ok){ if(JURI.full) JURI.full.alertas=(JURI.full.alertas||[]).filter(x=>x.id!==id); } else V.msg=['err','Não foi possível arquivar o alerta ('+r.code+').']; }catch(e){ V.msg=['err','Não foi possível arquivar o alerta: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='rascdel'){ const id=t.dataset.id; try{ await gasCall('rascunho',CAP.code,'ped:'+id,null); }catch(e){} if(JURI.rasc) delete JURI.rasc['ped:'+id]; render(); return; }
  if(a==='sairmesmo'){ closeDlg(); await terminarSessao(); return; }
  if(a==='addnotice'){ const ti=$('#nTitle').value.trim(), tx=$('#nText').value.trim(), u=$('#nUrl').value.trim();
    if(!ti){ V.msg=['err','Escreva o título do aviso.']; render(); return; } if(u&&!okUrl(u)){ V.msg=['err','O link tem de começar por https://']; render(); return; }
    S.notices=S.notices||[]; S.notices.push({id:'n'+Date.now().toString(36),at:new Date().toISOString(),stage:$('#nStage').value,title:ti,text:tx,url:u}); await save('Aviso publicado: '+ti); return; }
  if(a==='rmnotice'){ S.notices=(S.notices||[]).filter(n=>n.id!==t.dataset.id); await save(); return; }
  if(a==='rmdoc'){ S.docs=(S.docs||[]).filter(d=>d.id!==t.dataset.id); await save(); return; }
  if(a==='wixfetch'){ await wixFetch(); return; }
  if(a==='regok'||a==='regno'||a==='regall'){ readRegInputs();
    const vis=regsVisible(), pick=a==='regall'?vis.filter(r=>!regProblems(r).length&&!r.conferir):vis.filter(r=>r.sid===t.dataset.id);
    if(!pick.length){ V.msg=['err','Não há inscrições completas para aceitar. Escolha a classe e o clube em falta.']; render(); return; }
    if(a!=='regno'){ const bad=pick.filter(r=>regProblems(r).length); if(bad.length){ V.msg=['err',`${bad[0].name||'Inscrição'}: ${regProblems(bad[0]).join(', ')}.`]; render(); return; }
      if(!isAdmin()&&pick.some(r=>r.club!==V.club)){ V.msg=['err','Só pode aceitar atletas do seu clube.']; render(); return; }
      pick.forEach(acceptReg); V.msg=['ok',`${pick.length} atleta(s) aceite(s).`]; await save(`Inscrições online: ${pick.length} atleta(s) inscrito(s)`); return; }
    askConfirm(`Recusar a inscrição de ${pick[0].name||'este atleta'}?`, async()=>{ pick.forEach(r=>r.status='rej'); await save(); }); return; }
  if(a==='clsgravar'&&isAdmin()){ lerClasses(); await save('Classes e categorias atualizadas'); return; }
  if(a==='clsnova'&&isAdmin()){ const n=($('#clsNova').value||'').trim().replace(/\s+/g,' '); if(n.length<2){ V.msg=['err','Escreva o nome da classe.']; render(); return; }
    if(clsCampeonato().some(c=>norm(c.name)===norm(n))){ V.msg=['err',`Já existe a classe «${n}».`]; render(); return; }
    lerClasses(); const c={id:'c'+uid(),name:n,cats:[]}; c.cats=catsProposta(c); c.catsOk=1; const f=S.classes.findIndex(x=>x.prova); S.classes.splice(f<0?S.classes.length:f,0,c); S.entries[c.id]=[]; await save(`Classe criada: ${n}`); return; }
  if(a==='clsdel'&&isAdmin()){ const c=cls(t.dataset.id); if(!c||!clsVazia(c)) return; lerClasses();
    askConfirm(`Retirar a classe ${c.name}? Não tem inscritos nem regatas.`, async()=>{ S.classes=S.classes.filter(x=>x.id!==c.id); delete S.entries[c.id]; S.stages.forEach(s=>{ if(s.clsT) delete s.clsT[c.id]; }); if(V.cls===c.id) V.cls=(S.classes[0]||{}).id; await save(`Classe retirada: ${c.name}`); }); return; }
  if(a==='request'){ const club=$('#reqClub').value; S.pending=S.pending||{}; S.pending[CAP.me]={club,at:nowTxt()}; await save(); return; }
  if(a==='newrace'){ const n=regatasDe(V.cls,V.stage).length+1; V.editor={id:uid(),stage:V.stage,cls:V.cls,n,lines:[],careful:false,dia:hojeISO(),ult:''}; V.msg=null; render(); return; }
  if(a==='insgrava'){ const st=stage(V.stage), M=new Set([...document.querySelectorAll('[data-ins]')].filter(i=>i.checked).map(i=>i.dataset.ins)); if(!canRes(st)||isChegadas()) return;
    frotaDe(st,V.cls).forEach(k=>{ const R=racesOf(k,st.id), r=R.find(x=>x.ins)||R[0]; if(r) r.ins=(S.entries[k]||[]).map(e=>e.id).filter(x=>M.has(x)); }); await save(`${nomeFrota(st,V.cls)} · ${st.name}: inscritos na etapa atualizados`); return; }
  if(a==='closeeditor'){ V.editor=null; V.msg=null; clearDraft(); render(); return; }
  if(a==='editrace'){ const r=S.races.find(r=>r.id===t.dataset.id); openEditor(regatasDe(r.cls,r.stage).find(x=>+x.n===+r.n)||r); V.msg=null; render(); return; }
  if(a==='delrace'){ const r=S.races.find(x=>x.id===t.dataset.id); const F=frotaDe(r.stage,r.cls), nm=nomeFrota(r.stage,r.cls); askConfirm(`Apagar a regata R${r.n} de ${nm}?`, async()=>{ const I=F.map(k=>[k,inscCls(r.stage,k)]); S.races=S.races.filter(x=>!(x.stage===r.stage&&F.includes(x.cls)&&+x.n===+r.n)); F.forEach(k=>renumber(k,r.stage)); I.forEach(([k,ins])=>{ const L=racesOf(k,r.stage); if(L.length&&!L.some(x=>x.ins)) L[0].ins=ins; }); await save(`${nm} · ${stage(r.stage).name} · regata R${r.n} apagada`); }); return; }
  if(a==='up'||a==='down'){ const L=E.lines, i=L.findIndex(l=>l.k===t.dataset.k), j=a==='up'?i-1:i+1; if(j>=0&&j<L.length){ [L[i],L[j]]=[L[j],L[i]]; } stash({race:editorToRace(E,true)}); render(); return; }
  if(a==='rmline'){ soltaEmpate(E,E.lines.find(l=>l.k===t.dataset.k)); E.lines=E.lines.filter(l=>l.k!==t.dataset.k); render(); return; }
  if(a==='addline'){ const sail=$('#addSail').value.trim(); if(!sail) return; const m=entsFrota(E.stage,E.cls).filter(e=>normSail(e.sail)===normSail(sail));
    const fins=E.lines.filter(l=>!l.code||FIN_CODES.has(l.code)).length; E.lines.splice(fins,0,{k:uid(),sail,e:m.length===1?m[0].id:'',code:'',tie:false,doubt:m.length!==1}); render(); $('#addSail')?.focus(); return; }
  if(a==='addcode'){ const e=entryById(E.cls,t.dataset.e); const l={k:uid(),sail:e.sail,e:e.id,code:t.dataset.code,tie:false};
    if(l.code) E.lines.push(l); else { const fins=E.lines.filter(x=>!x.code||FIN_CODES.has(x.code)).length; E.lines.splice(fins,0,l); } render(); return; }
  if(a==='colarlista'){ if(!isAdmin()) return; const txt=$('#listaVelas').value, l=lerListaColada(txt);
    if(!l.length){ V.msg=['err','Não encontrei números de vela na lista.']; render(); return; }
    const fazer=()=>{ E.colar=''; const todas=separarLinhas(E,l); E.notes='';
      const sep=E.outras.map(o=>`${o.lines.length} de ${cls(o.cls).name}`).join(', ');
      V.msg=['ok',`Preenchidas ${todas.length} linhas${sep?` (${E.lines.length} de ${cls(E.cls).name}, ${sep})`:''}. Confira as marcadas com ! antes de publicar.`];
      stash({race:editorToRace(E,true)}); render(); };
    E.colar=txt; if(E.lines.length) askConfirm(`Substituir as ${E.lines.length} linha(s) que já estão na tabela pela lista colada?`, fazer); else fazer(); return; }
  if(a==='mudarfrota'&&E?.sugestao&&!E.sugestao.publicada){ const novo=E.sugestao.cls; E.cls=novo; V.cls=novo; E.n=racesOf(novo,E.stage).length+1; E.notes='';
    const todas=separarLinhas(E,E.bruto||[]); V.msg=['ok',`Mudado para ${cls(novo).name} R${E.n}: ${todas.length} linhas. Confira as marcadas com ? ou ! antes de publicar.`];
    stash({race:editorToRace(E,true)}); render(); return; }
  if(a==='ignorarfrota'){ E.sugestao=null; render(); return; }
  if(a==='naoseparar'){ E.outras=[]; V.msg=null; render(); return; }
  if(a==='saverace'){
    if(!E.lines.length&&E.outras?.length){ abrirOutra(E); render(); return; }
    const bad=E.lines.filter(l=>!l.e); const dup=E.lines.map(l=>l.e).filter((x,i,arr)=>x&&arr.indexOf(x)!==i);
    if(dup.length){ V.msg=['err','Há um atleta repetido na lista. Corrija antes de publicar.']; render(); return; }
    const go=async()=>{ const r=editorToRace(E,false), F=frotaDe(r.stage,r.cls);
      /* frota conjunta: uma regata por classe, com o mesmo número e a ordem comum */
      const P=F.length<2?[r]:F.map((c,k)=>{ const x=S.races.find(y=>y.stage===r.stage&&y.cls===c&&+y.n===+r.n); return Object.assign({},r,{cls:c,id:x?x.id:k?uid():r.id,results:r.results.map((l,o)=>Object.assign({},l,{o})).filter(l=>clsDoAtleta(c,l.e)===c)}); });
      P.forEach(guardaInsc); P.forEach(q=>{ const i=S.races.findIndex(x=>x.id===q.id); if(i>=0) S.races[i]=q; else S.races.push(q); });
      stash({race:Object.assign({},r,{id:P[0].id})}); V.editor=null; const ok=await save(`${nomeFrota(r.stage,r.cls)} · ${stage(r.stage).name} · regata R${r.n} publicada (provisória)`);
      if(ok&&E.outras?.length){ abrirOutra(E); render(); } };
    const duv=E.lines.filter(l=>l.e&&l.doubt).length;
    const go2=()=> duv ? askConfirm(`${duv} linha(s) com leitura duvidosa (marcadas com ?). Já as conferiu com a folha? Publicar?`, go) : go();
    if(bad.length) askConfirm(`${bad.length} linha(s) sem atleta (vela não inscrita) não vão contar. Publicar assim?`, go2); else await go2(); return; }
  if(a==='confirm'||a==='unconfirm'){ const st=stage(V.stage); S.races.forEach(r=>{ if(r.stage===st.id) r.status=a==='confirm'?'confirmada':'provisoria'; });
    await save(`${st.name}: classificações ${a==='confirm'?'confirmadas':'reabertas'}`); return; }
  if(a==='pesogravar'){ await savePesos(stage(V.stage).id,V.cls,lerPesos()); return; }
  if(a==='presall'||a==='presnone'){ document.querySelectorAll('[data-pres]').forEach(i=>{ if(!i.disabled) i.checked=a==='presall'; }); return; }
  if(a==='savepres'){ const st=stage(V.stage); S.present[st.id]=S.present[st.id]||{}; document.querySelectorAll('[data-pres]').forEach(i=>{ if(!i.disabled){ if(i.checked) S.present[st.id][i.dataset.pres]=true; else delete S.present[st.id][i.dataset.pres]; } });
    await save(`${st.name} · ${cls(V.cls).name}: presenças atualizadas`); return; }
  if(a==='addent'){ readEntryInputs(); DIRTY=true; PEND[V.cls]=1; S.entries[V.cls].push({id:V.cls+'-n'+uid(),sail:'',name:'NOVO ATLETA',ld:'',club:isAdmin()?'':V.club,cats:[]}); render(); return; }
  if(a==='delent'){ readEntryInputs(); const e=entryById(V.cls,t.dataset.id); const used=S.races.some(r=>r.results.some(x=>x.e===e.id));
    if(used){ V.msg=['err',`${e.name} já tem resultados e não pode ser retirado. Fale com a AFWP.`]; render(); return; }
    askConfirm(`Retirar ${e.name} dos inscritos?`, async()=>{ S.entries[V.cls]=S.entries[V.cls].filter(x=>x!==e); await save(`${cls(V.cls).name}: inscrito retirado`); }); return; }
  if(a==='trnova'){ V.trNova=true; TR.err=''; TR.feito=''; render(); return; }
  if(a==='trvoltar'){ V.trNova=false; TR.feito=''; TR.err=''; render(); return; }
  if(a==='trreg'){ const g=id=>(($(id)||{}).value||'').trim(), cl=[...document.querySelectorAll('[data-trc]:checked')].map(x=>x.value), clube=g('#trClube');
    TR.err=''; try{ const r=JSON.parse(await gasCall('registarTreinador',{nome:g('#trNome'),email:g('#trEmail'),user:g('#trUser'),senha:($('#trPass')||{}).value||'',clube,classes:cl,site:g('#trSite')})); if(r.ok) TR.feito=clube; else TR.err=TR_ERR[r.code]||('Não foi possível enviar ('+r.code+').'); }catch(e){ TR.err='Não foi possível enviar: '+String(e&&e.message||e); } render(); return; }
  if(a==='trok'||a==='trno'||a==='trret'){ const u=t.dataset.u, cl=[...document.querySelectorAll('[data-trd="'+u+'"]:checked')].map(x=>x.value);
    const fazer=async()=>{ try{ const r=JSON.parse(await gasCall(a==='trret'?'treinRetirar':'treinDecidir',CAP.code||'',u,...(a==='trret'?[]:[a==='trok',cl]))); V.msg=r.ok?['ok',a==='trok'?'Treinador validado.':a==='trno'?'Pedido rejeitado.':'Acesso retirado.']:['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }catch(e){ V.msg=['err',String(e&&e.message||e)]; } TR.lista=null; USERS=null; render(); };
    if(a==='trok'&&!cl.length){ V.msg=['err','Marque pelo menos uma classe.']; render(); return; }
    if(a==='trok') await fazer(); else askConfirm(a==='trno'?'Rejeitar este pedido de acesso?':'Retirar o acesso a este treinador? A conta fica, sem clube.',fazer); return; }
  if(a==='trcls'){ const u=t.dataset.u, cl=[...document.querySelectorAll('[data-trx="'+u+'"]:checked')].map(x=>x.value);
    if(!cl.length){ V.msg=['err','Marque pelo menos uma classe. Para tirar todas, use «Retirar acesso».']; render(); return; }
    try{ const r=JSON.parse(await gasCall('treinClasses',CAP.code||'',u,cl)); V.msg=r.ok?['ok','Classes gravadas.']:['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }catch(e){ V.msg=['err',String(e&&e.message||e)]; } TR.lista=null; USERS=null; render(); return; }
  if(a==='trsair'){ const keep=[...document.querySelectorAll('[data-trk]:checked')].map(x=>x.value);
    askConfirm(keep.length?'Deixar as classes desmarcadas?':'Deixar o clube? Fica sem acesso aos atletas até outro clube validar o seu pedido.',async()=>{ try{ const r=JSON.parse(await gasCall('treinSair',CAP.code||'',keep)); V.msg=r.ok?['ok','Feito.']:['err',TR_ERR[r.code]||'Não foi possível.']; }catch(e){ V.msg=['err',String(e&&e.message||e)]; } TR.minha=null; render(); }); return; }
  if(a==='trcancel'){ try{ await gasCall('treinCancelar',CAP.code||''); V.msg=['ok','Pedido cancelado.']; }catch(e){ V.msg=['err',String(e&&e.message||e)]; } TR.minha=null; render(); return; }
  if(a==='trpedir'){ const clube=(($('#trpClube')||{}).value||''), cl=[...document.querySelectorAll('[data-trp]:checked')].map(x=>x.value);
    try{ const r=JSON.parse(await gasCall('treinPedir',CAP.code||'',clube,cl)); V.msg=r.ok?['ok','Pedido enviado. Fica pendente até o clube validar.']:['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }catch(e){ V.msg=['err',String(e&&e.message||e)]; } TR.minha=null; render(); return; }
  if(a==='atlnova'){ V.atlNova=true; ATL.err=''; render(); return; }
  if(a==='atlvoltar'){ V.atlNova=false; ATL.err=''; render(); return; }
  if(a==='atlcriar'){ await atlCriar(); return; }
  if(a==='atlsave'&&(isAthlete()||temAtleta())){ await atlGravarDados(); return; }
  if(a==='atlslist'&&(isAthlete()||temAtleta())){ V.near='atl'; await atlGravarInscricao(); return; }
  if(a==='atlconta'&&isAthlete()){ await atlGravarConta(); return; }
  if(a==='atltrped'&&isAthlete()){ V.near='atltr'; const cl=[...document.querySelectorAll('[data-atrc]:checked')].map(x=>x.value), clube=(($('#atrClube')||{}).value||''), senha=(($('#atrPass')||{}).value||'');
    if(!clube){ V.msg=['err',TR_ERR.clube]; render(); return; } if(!cl.length){ V.msg=['err',TR_ERR.classes]; render(); return; } if(!senha){ V.msg=['err','Escreva a sua palavra-passe atual.']; render(); return; }
    V.msg=['warn','A enviar…']; render();
    try{ const r=JSON.parse(await gasCall('treinPedirAtleta',CAP.code||'',{clube,classes:cl,senha})); if(r.ok){ if(ATL.conta) ATL.conta.trPend={clube,classes:cl,at:new Date().toISOString()}; V.msg=['ok','Pedido enviado ao clube '+clubName(clube)+'.']; } else V.msg=['err',TR_ERR[r.code]||('Não foi possível enviar ('+r.code+').')]; }
    catch(e){ V.msg=['err','Não foi possível enviar: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='atlofped'&&isAthlete()){ V.near='atlof'; const cr=!!($('#aofCR')||{}).checked, cp=!!($('#aofCP')||{}).checked, senha=(($('#aofPass')||{}).value||'');
    if(!cr&&!cp){ V.msg=['err',TR_ERR.area]; render(); return; } if(!senha){ V.msg=['err','Escreva a sua palavra-passe atual.']; render(); return; }
    V.msg=['warn','A enviar…']; render();
    try{ const r=JSON.parse(await gasCall('ofPedirAtleta',CAP.code||'',{cr,cp,senha})); if(r.ok){ if(ATL.conta) ATL.conta.ofPend={cr,cp,at:new Date().toISOString()}; V.msg=['ok','Pedido enviado à AFWP.']; } else V.msg=['err',TR_ERR[r.code]||('Não foi possível enviar ('+r.code+').')]; }
    catch(e){ V.msg=['err','Não foi possível enviar: '+String(e&&e.message||e)]; } render(); return; }
  if(a==='atlofcanc'&&isAthlete()){ askConfirm('Cancelar o pedido de acesso de oficial?',async()=>{ V.near='atlof'; V.msg=['warn','A cancelar…']; render();
    try{ const r=JSON.parse(await gasCall('ofCancelar',CAP.code||'')); if(r.ok){ if(ATL.conta) ATL.conta.ofPend=null; V.msg=['ok','Pedido cancelado.']; } else V.msg=['err',TR_ERR[r.code]||('Não foi possível cancelar ('+r.code+').')]; }
    catch(e){ V.msg=['err','Não foi possível cancelar: '+String(e&&e.message||e)]; } render(); }); return; }
  if((a==='ofok'||a==='ofno')&&isAdmin()){ const u=t.dataset.u; const fazer=async()=>{ V.near='ofp'; V.msg=['warn',a==='ofok'?'A validar…':'A rejeitar…']; render();
    try{ const r=JSON.parse(await gasCall('ofDecidir',CAP.code||'',u,a==='ofok')); V.msg=r.ok?['ok',a==='ofok'?'Oficial validado. Atribua-lhe os cargos por etapa na lista de utilizadores.':'Pedido rejeitado.']:['err',TR_ERR[r.code]||('Não foi possível ('+r.code+').')]; }
    catch(e){ V.msg=['err',String(e&&e.message||e)]; } OFP.lista=null; USERS=null; render(); };
    if(a==='ofok') await fazer(); else askConfirm('Rejeitar este pedido de acesso de oficial?',fazer); return; }
  if(a==='atltrcanc'&&isAthlete()){ askConfirm('Cancelar o pedido de acesso de treinador?',async()=>{ V.near='atltr'; V.msg=['warn','A cancelar…']; render();
    try{ const r=JSON.parse(await gasCall('treinCancelar',CAP.code||'')); if(r.ok){ if(ATL.conta) ATL.conta.trPend=null; V.msg=['ok','Pedido cancelado.']; } else V.msg=['err',TR_ERR[r.code]||('Não foi possível cancelar ('+r.code+').')]; }
    catch(e){ V.msg=['err','Não foi possível cancelar: '+String(e&&e.message||e)]; } render(); }); return; }
  if(a==='atlinscrever'&&isAthlete()){ await atlInscrever(); return; }
  if(a==='licgravar'&&isAdmin()){ await licGravar(t.dataset.id); return; }
  if(a==='atloutra'){ V.near='outra'; await atlOutra(); return; }
  if(a==='stfinscrever'&&!isAthlete()){ await stfInscrever(); return; }
  if(a==='atlreload'){ ATLS=null; V.msg=null; render(); return; }
  if(a==='atldel'){ const u=t.dataset.u; askConfirm(`Apagar a conta de atleta «${u}»? A sessão dele termina e ele pode voltar a criar a conta (com a licença e a data de nascimento).`, async()=>{
    try{ const r=JSON.parse(await gasCall('apagarContaAtleta',CAP.code||'',u)); V.msg=r.ok?['ok','Conta «'+u+'» apagada.']:['err','Não foi possível apagar ('+r.code+').']; }catch(e){ V.msg=['err','Não foi possível apagar: '+String(e&&e.message||e)]; }
    ATLS=null; render(); }); return; }
  if(a==='savetr'){ await trGravar(); return; }
  if(a==='trnovo'){ if(isCoach()&&CAP.gas){ trNovos(V.cls).push({k:uid(),sail:'',name:'NOVO ATLETA',ld:'',nasc:'',fem:false}); V.msg=null; render(); } return; }
  if(a==='caf'){ V.caf=t.dataset.v; V.msg=null; render(); return; }
  if(a==='careler'){ CA={tk:null,c:null,err:'',busy:false}; render(); return; }
  if(a==='cavsave'){ await caGravar(); return; }
  if(a==='cains'){ await caInscrever(t.dataset.k); return; }
  if(a==='saveents'){ readEntryInputs(); await save(`${listaE([...new Set([V.cls,...Object.keys(PEND)])].map(c=>(cls(c)||{}).name).filter(Boolean))}: inscritos atualizados`); return; }
  if(a==='approve'){ const p=S.pending[t.dataset.id]; S.users=S.users||{}; S.users[t.dataset.id]={club:p.club}; delete S.pending[t.dataset.id]; await save(); return; }
  if(a==='reject'){ delete S.pending[t.dataset.id]; await save(); return; }
  if(a==='rmuser'){ delete S.users[t.dataset.id]; await save(); return; }
  if(a==='fecharepoca'){ if(isAdmin()) await pedirFecho(); return; }
  if(a==='reabrirepoca'){ if(isAdmin()) await pedirReabrir(); return; }
  if(a==='antinscrever'||a==='anttransf'){ await antAccao(a); return; }
  if(a==='pontgravar'&&isAdmin()){ readCal(); if(pontMal()) return; await save('Pontuação atualizada'); return; }
  if(a==='eclgravar'&&isAdmin()){ const f=lerClsEtapas(true); readCal(); if(pontMal()) return; await save('Classes das etapas atualizadas'+(f.length?'. Já têm regatas ou presenças e ficaram como convidadas: '+f.join(', '):'')); return; }
  if((a==='clubnovo'||a==='clubdel')&&isAdmin()){ await clubeAccao(a,t); return; }
  if(a==='saveadmin'){ readCal(); if(pontMal()) return; await save('Calendário atualizado'); return; }
  if(/^rk(cls|criar|editar|apagar|regras|dec|ped|pdel|pcancel|prm|padd|pgravar|ofreload|ofadd|ofrm)$/.test(a)){ await rkAccao(a,t); return; }
  if(['provacls','delstage','nvadd','nvrm','nvsave','nvcancel'].includes(a)){ if(isAdmin()) await nvAccao(a,t); return; }
  if(a==='restore'){ const d=readDraft(); if(d?.race){ openEditor(d.race); V.sec=isTudo()?'cr_chegadas':'chegadas'; V.stage=d.race.stage; V.cls=d.race.cls; } render(); return; }
  if(a==='dropdraft'){ clearDraft(); render(); return; }
  if(a==='dlgok'){ const f=V.pendingConfirm; V.pendingConfirm=null; closeDlg(); if(f) await f(); return; }
  if(a==='dlgno'){ V.pendingConfirm=null; closeDlg(); return; }
});
document.addEventListener('change', ev=>{
  const t=ev.target;
  if((t.id==='photoIn'||t.id==='photoCam')&&t.files?.[0]){ readPhoto(t.files[0]); return; }
  if(t.dataset&&t.dataset.cartaz&&t.files?.[0]){ cartazEnviar(stage(V.stage),t.files[0]); return; }
  if(t.dataset&&t.dataset.adoc) ADOC[t.dataset.adoc]=t.value;
  if(t.dataset&&t.dataset.adocnew&&t.files?.[0]){ document.querySelectorAll('[data-adoc]').forEach(i=>{ ADOC[i.dataset.adoc]=i.value; }); docOfEnviar(ADOC.stage?stage(ADOC.stage):null,t.files[0],{type:ADOC.type,title:ADOC.title.trim()}); return; }
  if(t.dataset&&t.dataset.adocrep&&t.files?.[0]){ const d=(S.docs||[]).find(x=>x.id===t.dataset.adocrep); if(d) docOfEnviar(d.stage?stage(d.stage):null,t.files[0],{replaceId:d.id}); return; }
  if(t.dataset&&t.dataset.docnew&&t.files?.[0]){ const st=stage(V.stage); const f=JURI.docf||{}; docOfEnviar(st,t.files[0],{type:f.type||(!isTudo()&&!isJuizDe(st)?'Anúncio de Regata':docsEtapa(st).some(d=>d.type==='Instruções de Regata')?'Aditamento':'Instruções de Regata'),title:f.title||''}); return; }
  if(t.dataset&&t.dataset.docrep&&t.files?.[0]){ docOfEnviar(stage(V.stage),t.files[0],{replaceId:t.dataset.docrep}); return; }
  if(t.dataset.usr&&t.dataset.f==='ac'){ usrAcMudou(t); return; }
  if(t.dataset.edld!=null&&V.editor){ V.editor.ld=t.checked; stash({race:editorToRace(V.editor,true)}); return; }
  if(t.dataset.ed==='vt'&&V.editor){ const E=V.editor, n=parseInt(t.value,10); E.vt=n>0&&n<=20?n:''; E.lines.forEach(l=>{ if(!E.vt||l.v>=E.vt) delete l.v; }); stash({race:editorToRace(E,true)}); render(); return; }
  if(t.id==='careful'&&V.editor){ V.editor.careful=t.checked; return; }
  if(t.dataset.line&&V.editor){ const l=lineOf(t.dataset.line); if(!l) return;
    if(t.dataset.f==='sail'){ l.sail=t.value.trim(); const m=entsFrota(V.editor.stage,V.editor.cls).filter(e=>normSail(e.sail)===normSail(l.sail)); l.e=m.length===1?m[0].id:''; l.doubt=m.length!==1; }
    else if(t.dataset.f==='e'){ l.e=t.value; l.doubt=false; }
    else if(t.dataset.f==='code'){ l.code=t.value; delete l.jury; if(l.code&&!FIN_CODES.has(l.code)){ soltaEmpate(V.editor,l); l.tie=false; delete l.v; V.editor.lines=V.editor.lines.filter(x=>x!==l).concat([l]); } }
    else if(t.dataset.f==='tie'){ l.tie=t.checked; }
    else if(t.dataset.f==='v'){ const E=V.editor, vt=+E.vt||0, v=/^\d+$/.test(t.value.trim())?+t.value:-1;
      if(v<0||v>vt) V.msg=['err',`Voltas: escreva um número de 0 a ${vt}.`]; else { V.msg=null; if(v>=vt) delete l.v; else if(v>0) l.v=v; else { soltaEmpate(E,l); l.tie=false; delete l.v; l.code='DNF'; E.lines=E.lines.filter(x=>x!==l).concat([l]); V.msg=['ok',`Vela ${l.sail}: sem nenhuma volta completa, fica DNF.`]; } } }
    else if(t.dataset.f==='pct'){ const v=parseFloat(t.value.replace(',','.')); l.pct=v>0&&v<=100?v:20; }
    stash({race:editorToRace(V.editor,true)}); render(); }
});
function readEntryInputs(){ document.querySelectorAll('[data-ent]').forEach(lerEnt); }
/* Ao tirar uma linha do meio de um empate, a seguinte deixa de estar empatada com a que ficava antes */
function soltaEmpate(E,l){ const i=E.lines.indexOf(l), s=E.lines[i+1]; if(i>=0&&s&&s.tie&&!l.tie) s.tie=false; }
function renumber(clsId,stageId){ racesOf(clsId,stageId).forEach((r,i)=>r.n=i+1); }
function askConfirm(txt,fn){ V.pendingConfirm=fn; const d=document.createElement('div'); d.className='dlg'; d.id='dlg';
  d.innerHTML=`<div class="card" role="dialog" aria-modal="true"><p>${esc(txt)}</p><div class="row"><button class="pri" data-act="dlgok">Sim</button><button data-act="dlgno">Cancelar</button></div></div>`; document.body.append(d); }
function closeDlg(){ $('#dlg')?.remove(); }

/* ---------- Anúncio e Instruções de Regata por etapa (editores) ----------
   Dois documentos com a mesma máquina: k='adr' (Anúncio) e k='ir' (Instruções). Os mesmos campos dão o texto em português e em inglês,
   que saem sempre juntos no mesmo PDF. As Instruções são o Suplemento ao Apêndice S das RRV (IR Padrão da FPV desde 2025).
   O que já está decidido na página (classes, categorias, descartes, longa distância, frota conjunta) não se escreve aqui: vem em d.auto.
   Circuito: rascunho → submetido → publicado (Anúncio: AFWP ou PCR; Instruções: PCR ou administrador principal), ou devolvido com o motivo. As Instruções publicadas mudam por aditamento
   numerado, sem aprovação; o Anúncio publicado muda por versão nova, com aprovação. */
const IR={m:{}}, ADR={m:{}}, DK={ir:IR,adr:ADR};
const DN={ir:{pt:'Instruções de Regata',en:'Sailing Instructions',as:'as Instruções de Regata',dias:15},adr:{pt:'Anúncio de Regata',en:'Notice of Race',as:'o Anúncio de Regata',dias:60}};
/* AFWP, clube organizador e PCR preparam tudo; os restantes nomeados (CR/CP) só aditamentos às IR já publicadas */
const gereIR=st=>!!CAP.code&&!!st&&(isAdmin()||orgDe(st)||cargoEm(st)==='PCR');
const podeEditarIR=st=>gereIR(st)||(!!CAP.code&&!!st&&!!cargoEm(st)&&S.docs.some(d=>d.stage===st.id&&d.type==='Instruções de Regata'));
const irPapel=st=>isAdmin()?'AO':/CR$/.test(cargoEm(st))?'CR':/CP$/.test(cargoEm(st))?'CP':'AO';
const podeAprovarIR=(st,k)=>!!CAP.code&&!!st&&((k==='ir'?isTudo():isAdmin())||cargoEm(st)==='PCR');
const podeAviso=st=>!!CAP.code&&!!st&&(isAdmin()||orgDe(st)||!!cargoEm(st));
const temAvctab=()=>!!CAP.gas&&S.stages.some(podeAviso);
const temIRtab=()=>!!CAP.gas&&S.stages.some(podeEditarIR);
const irCopia=o=>JSON.parse(JSON.stringify(o));
const irFim=t=>String(t||'').trim().replace(/\.+$/,'');
const vz=x=>!String(x==null?'':x).trim();

/* ---- catálogos: tudo o que se escolhe numa lista já tem as duas línguas ---- */
const EV={insc:['Confirmação de inscrições','Registration confirmation'],med:['Medições e inspeções','Measurement and inspection'],abert:['Cerimónia de abertura','Opening ceremony'],reun:['Reunião de concorrentes','Skippers’ meeting'],
  adv:['Sinal de advertência da 1.ª regata do dia','Warning signal of the first race of the day'],jant:['Jantar oficial','Official dinner'],prem:['Entrega de prémios','Prize giving'],outro:['','']};
const FORMAS={cil:['Cilíndrica','Cylindrical'],esf:['Esférica','Spherical'],con:['Cónica','Conical'],barco:['Barco da Comissão','Race committee vessel']};
const CORES_B={am:['Amarela','Yellow',[255,230,0]],verm:['Vermelha','Red',[225,30,30]],rosa:['Rosa','Pink',[250,160,195]],lar:['Laranja','Orange',[255,140,0]],verde:['Verde','Green',[60,170,80]],azul:['Azul','Blue',[50,100,220]],branca:['Branca','White',[255,255,255]],preta:['Preta','Black',[40,40,40]],amp:['Amarela com faixa preta','Yellow with black band',[255,230,0]]};
const BALIZA={lar:['Largada','Starting mark'],per:['Percurso','Course marks'],um:['1A (bolina das restantes classes)','1A (windward mark, other classes)'],alt:['Alteração do percurso','Change mark'],che:['Chegada','Finishing mark']};
const BAND={fw:['Branca com as letras FW','White with the letters FW'],ff:['Branca com as letras FFoil','White with the letters FFoil'],q:['Bandeira «Q» do Código Internacional de Sinais','Flag Q of the International Code of Signals'],ins:['Branca com a insígnia da classe','White with the class insignia']};
const PERC={fw:'START – 1 – 2 – 3S/3P – 1 – 2 – 3P – FINISH',bs:'START – 1A – 3S/3P – 1A – 3P – FINISH',dois:'START – 1 – 2S/2P – 1 – 2P – FINISH'};
const PERC_N={fw:['A · com largo (1 – 2)','A · with reaching leg (1 – 2)'],bs:['B · barlavento/sotavento (1A)','B · windward/leeward (1A)'],dois:['C · barlavento/sotavento com porta 2S/2P','C · windward/leeward with gate 2S/2P']};
const PERC_L={fw:'A',bs:'B',dois:'C'};
const TIPO_EN={NI:'National and Iberian Championship',N:'National Championship',I:'Iberian Championship',O:'Open',C:'Guest class'}, TIPO_PT={NI:'Campeonato Nacional e Ibérico',N:'Campeonato Nacional',I:'Campeonato Ibérico',O:'Open',C:'Classe convidada'};
const CAT_EN={FEM:'Women',Sénior:'Senior',Leves:'Light (men)',Pesados:'Heavy (men)'}, CAT_PT={FEM:'Feminino',Leves:'Leves (homens)',Pesados:'Pesados (homens)'};
const MES_EN=['January','February','March','April','May','June','July','August','September','October','November','December'], IR_MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
/* valores habituais de cada classe (IR de Lagos 2025 e 2022, Europeus de Lagos e Monsaraz 2026) */
function kDefeito(c){ const h=chaveCls(c), R={n:'12',dia:'3',vmin:'4',vmax:'',raj:'',b1:'15',lim:'45',jan:'20',alvo:'25 a 30',band:'q',perc:'bs'};
  if(h==='fin') return Object.assign(R,{dia:'4',vmin:'9',b1:'12',lim:'25',jan:'15',alvo:'18 a 20',band:'fw',perc:'fw'});
  if(h==='foil'||h==='iqfoil') return Object.assign(R,{dia:'4',vmin:'7',vmax:'25',raj:'30',b1:'10',lim:'24',jan:'15',alvo:'18 a 20',band:'ff',perc:'fw'});
  if(h==='wing') return Object.assign(R,{dia:'4',vmin:'7',vmax:'25',raj:'30',b1:'10',lim:'24',jan:'15',alvo:'18 a 20',band:'ins',perc:'bs'});
  return R; }
/* o que a página já sabe, guardado com o documento para os aditamentos darem pela mudança */
function dAuto(st){ return {cls:classesDe(st).map(c=>({id:c.id,n:c.name,t:(st.clsT||{})[c.id]||'',v:voltasCls(c)?1:0,cats:(c.cats||[]).slice(),max:idadeMax(c)||0,h:chaveCls(c)})),desc:limiares(descDe(st)),ld:ldConta(st),fr:frotasDe(st).map(f=>f.slice())}; }
function dSync(st,d){ d.auto=dAuto(st); d.k=d.k||{}; d.auto.cls.forEach(c=>{ d.k[c.id]=Object.assign(kDefeito({name:c.n}),{taxa:c.h==='techno'?'20':'40'},d.k[c.id]||{}); }); return d; }
function nomeProva(st,en){ const G={}; classesDe(st).forEach(c=>{ const t=(st.clsT||{})[c.id]; if(t&&t!=='C') (G[t]=G[t]||[]).push(c.name); });
  const L=['NI','N','I','O'].filter(k=>G[k]).map(k=>en?`${G[k].join(', ')} ${TIPO_EN[k]}`:`${TIPO_PT[k]} de ${listaE(G[k])}`); return (L.length?L.join(' / ')+' – ':(en?'National Windsurfing Event – ':'Prova Nacional de Windsurf – '))+st.name+' '+(stageYear(st)||S.season); }
const dMais=(iso,n)=>{ const x=new Date(iso+'T12:00:00Z'); x.setUTCDate(x.getUTCDate()+n); return x.toISOString().slice(0,10); };
function dDefeito(k,st){ const D=diasEtapa(st).slice().sort(), d1=D[0]||'', d2=D[D.length-1]||'', org=st.club?orgTxt(st):'', P=[];
  if(d1){ P.push({data:d1,h:'10:00',ate:'12:00',ev:'insc'},{data:d1,h:'12:00',ate:'',ev:'reun'},{data:d1,h:'13:00',ate:'',ev:'adv'}); D.slice(1).forEach(x=>P.push({data:x,h:'',ate:'',ev:'adv'})); if(D.length>1) P.push({data:d2,h:'18:00',ate:'',ev:'prem'}); }
  const C={nome:nomeProva(st),nomeEn:nomeProva(st,true),org,apoios:'',campo:'',dia1:d1,dia2:d2,programa:P,ultimaAdv:'16:00',maxSeguidas:'3',minValida:'3',extra:'',extraEn:'',prev:'pt',local:org};
  return k==='adr'?Object.assign(C,{inscLink:PAGINA,inscData:d1?dMais(d1,-7):'',inscHora:'18:00',agravo:'50',pag:'',pagEn:'',irData:d1?dMais(d1,-15):'',premGeral:'3',premCat:'1',seguro:'250000',email:'portugal.windsurf@gmail.com',tel:''})
    :Object.assign(C,{quadroWa:true,mastro:org,sala:org,espera:'',minSR:'45',minD:'45',altHora:'09:00',progHora:'21:00',balizas:[{b:'lar',f:'esf',c:'rosa'},{b:'per',f:'cil',c:'am'},{b:'um',f:'esf',c:'rosa'},{b:'alt',f:'esf',c:'rosa'},{b:'che',f:'cil',c:'am'}],
      seq:'3',prep:'U',dns:'3',verde:true,finSep:true,ldPrev:true,minProtesto:'60',aud:true,prp:false,apP:false,colete:false,saidas:'ld',oficiais:'',oficiaisEn:'',mapa:''}); }
/* campos que as Instruções vão buscar ao Anúncio da mesma etapa */
const D_COMUNS=['nome','nomeEn','org','apoios','campo','dia1','dia2','programa','ultimaAdv','maxSeguidas','minValida','prev','local'];

/* ---- texto, a partir dos mesmos campos ---- */
const dData=(iso,en)=>{ const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(iso||''); if(!m) return en?'(date to be defined)':'(data a definir)'; const w=new Date(iso+'T12:00:00Z').getUTCDay();
  return en?`${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][w]} ${+m[3]} ${MES_EN[+m[2]-1].slice(0,3)}`:`${m[3]}/${m[2]} (${['dom','seg','ter','qua','qui','sex','sáb'][w]})`; };
const dExt=(iso,en)=>{ const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(iso||''); return !m?(en?'(date to be defined)':'(data a definir)'):en?`${+m[3]} ${MES_EN[+m[2]-1]} ${m[1]}`:`${+m[3]} de ${IR_MESES[+m[2]-1]} de ${m[1]}`; };
const dDatas=(a,b,en)=>!b||a===b?(en?'on ':'no dia ')+dExt(a,en):(mesmo=>en?`from ${mesmo?+a.slice(8):dExt(a,1)} to ${dExt(b,1)}`:`de ${mesmo?+a.slice(8):dExt(a)} a ${dExt(b)}`)(!!a&&String(a).slice(0,7)===String(b).slice(0,7));
const irDM=d=>/^\d{4}-\d{2}-\d{2}$/.test(d||'')?d.slice(8)+'/'+d.slice(5,7):'(data a definir)';
const euro=v=>{ const n=Number(String(v).replace(',','.')); return isFinite(n)?String(n).replace('.',',')+' €':String(v); };
const milhar=v=>String(v).replace(/\D/g,'').replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const evTxt=(r,en)=>r.ev==='outro'?(en?r.en||'':r.pt||''):(EV[r.ev]||EV.outro)[en?1:0];
function dProg(d,en){ const t=(p,e)=>en?e:p; return {t:'tab',head:t(['Data','Hora','Acontecimento'],['Date','Time','Event']),rows:(d.programa||[]).slice().sort((a,b)=>String(a.data+(a.h||'10:59')).localeCompare(b.data+(b.h||'10:59'))).map(r=>[dData(r.data,en),r.h?r.h+(r.ate?t(' às ',' to ')+r.ate:''):t('A anunciar','TBA'),evTxt(r,en)])}; }
const alvoEn=v=>String(v||'').replace(/ a /g,' to ');
const lstE=(L,en)=>!en?listaE(L):L.length>1?L.slice(0,-1).join(', ')+' and '+L[L.length-1]:L.join('');
function dPontuacao(d,num,en){ const t=(p,e)=>en?e:p, A=d.auto, L=[], T=A.desc, P=[[1,0],...T.map((x,i)=>[x,i+1])].filter((x,i,a)=>!a[i+1]||a[i+1][0]>x[0]), nome=id=>(A.cls.find(c=>c.id===id)||{}).n||id;
  const cap=t('PONTUAÇÃO','SCORING'); let n=0; const add=(...b)=>L.push({num:num+'.'+(++n),cap,blocos:b}), p=x=>({t:'p',text:x});
  add(p(t(`Aplica-se o sistema de pontuação baixa do Apêndice A das RRV, com as alterações do Apêndice B (regra B8). Cada classe tem a sua classificação${A.fr.length?', salvo o previsto para a frota conjunta':''}.`,`The low point scoring system of RRS Appendix A applies, as changed by Appendix B (rule B8). Each class is scored separately${A.fr.length?', except as stated for the joint fleet':''}.`)));
  A.fr.forEach(f=>{ const N=lstE(f.map(nome),en); add(p(t(`**Frota conjunta:** as classes ${N} largam juntas e têm uma única classificação geral. A classificação de cada uma destas classes é extraída da classificação geral, mantendo os pontos da frota conjunta.`,`**Joint fleet:** the ${N} classes start together and have a single overall classification. The classification of each of these classes is extracted from the overall classification, keeping the points of the joint fleet.`))); });
  add(p(T.length?t('Número de resultados excluídos de cada prancha (altera a regra A2.1):','Number of excluded race scores for each board (this changes rule A2.1):'):t('Nenhum resultado será excluído (altera a regra A2.1).','No race score will be excluded (this changes rule A2.1).')),...(T.length?[{t:'tab',head:t(['Regatas completadas','Resultados excluídos'],['Races completed','Excluded scores']),rows:P.map(([de,k],i)=>{ const ate=P[i+1]?P[i+1][0]-1:0; return [ate===de?String(de):ate?t(`${de} a ${ate}`,`${de} to ${ate}`):t(`${de} ou mais`,`${de} or more`),String(k)]; })}]:[]));
  if(d.ldPrev||num!=='14') add(p(A.ld===2?t('A regata de longa distância, se for realizada, conta como **duas regatas** com os mesmos pontos. Cada uma conta para o número de regatas completadas e pode ser excluída em separado.','The long distance race, if sailed, counts as **two races** with the same points. Each one counts towards the number of races completed and may be excluded separately.'):t('A regata de longa distância, se for realizada, conta como uma regata e pode ser excluída.','The long distance race, if sailed, counts as one race and may be excluded.')));
  add(p(t('Uma prancha que não largue, não chegue, se retire ou seja desclassificada recebe os pontos correspondentes ao número de pranchas inscritas na classe mais um (regra A5.2). Na frota conjunta contam as pranchas inscritas nas classes que a formam. A regra A5.3 não se aplica.','A board that does not start, does not finish, retires or is disqualified is scored points for one more than the number of boards entered in the class (rule A5.2). In a joint fleet, the boards entered in all its classes are counted. Rule A5.3 does not apply.').replace(A.fr.length?'':/ (Na frota conjunta|In a joint fleet)[^.]*\./,A.fr.length?'':'')));
  add(p(t(`Para a prova ser válida, têm de ser completadas pelo menos **${d.minValida||'?'}** regata(s) em cada classe.`,`At least **${d.minValida||'?'}** race(s) must be completed in each class to constitute a series.`)));
  const M=A.cls.map(c=>[c.n,c.t==='N'?t('8 pranchas portuguesas','8 Portuguese boards'):c.t==='I'?t('14 pranchas: 8 portuguesas e 6 espanholas','14 boards: 8 Portuguese and 6 Spanish'):c.t==='NI'?t('Nacional: 8 pranchas portuguesas. Ibérico: 14 pranchas (8 portuguesas e 6 espanholas)','National: 8 Portuguese boards. Iberian: 14 boards (8 Portuguese and 6 Spanish)'):t('5 pranchas','5 boards')]);
  add(p(t('Número mínimo de pranchas participantes, que tenham largado pelo menos numa regata (Regulamentos Desportivos da FPV, artigos 5.4.3 a 5.4.5):','Minimum number of participating boards, having started at least one race (FPV Sporting Regulations, articles 5.4.3 to 5.4.5):')),{t:'tab',head:t(['Classe','Mínimo'],['Class','Minimum']),rows:M});
  return L; }
function dClasses(d,en){ return {t:'tab',head:en?['Class','Title']:['Classe','Título em disputa'],rows:d.auto.cls.map(c=>[c.n,(en?TIPO_EN:TIPO_PT)[c.t]||'–'])}; }
const dRisco=en=>en?'RRS 3 states that the responsibility for a boat’s decision to participate in a race or to continue to race is hers alone. Windsurfing involves risks. By taking part in the event, each competitor accepts those risks and is responsible for their own safety, their equipment and any damage they cause. The organizing authority accepts no liability for material damage, personal injury or death before, during or after the event.'
  :'Segundo a RRV 3, a decisão de participar numa regata, ou de continuar em regata, é da exclusiva responsabilidade de cada barco. O windsurf envolve riscos. Ao participar na prova, cada concorrente aceita esses riscos e é responsável pela sua segurança, pelo seu equipamento e pelos danos que causar. A autoridade organizadora não aceita responsabilidade por danos materiais, lesões pessoais ou morte, antes, durante ou depois da prova.';
const dPrevalece=(d,en)=>d.prev==='en'?(en?'If there is a conflict between languages, the English text takes precedence.':'Em caso de conflito entre as duas línguas, prevalece o texto em inglês.'):(en?'If there is a conflict between languages, the Portuguese text takes precedence.':'Em caso de conflito entre as duas línguas, prevalece o texto em português.');
function dPre(d,k,en){ const ap=irFim(d.apoios), o=irFim(d.org)||(en?'(organizing club)':'(clube organizador)');
  return {num:'pre',cap:'',blocos:[{t:'p',text:en?`The **Federação Portuguesa de Vela** (FPV), **${o}** and **${ASSOC}** (AFWP) establish ${k==='ir'?'these Sailing Instructions':'this Notice of Race'} for the event **${irFim(d.nomeEn)||'(name)'}**, to be held ${dDatas(d.dia1,d.dia2,1)} at **${irFim(d.campo)||'(venue)'}**${ap?`, with the support of ${ap}`:''}.`
    :`A **Federação Portuguesa de Vela** (FPV), **${o}** e a **${ASSOC}** (AFWP) estabelecem ${k==='ir'?'estas Instruções de Regata':'este Anúncio de Regata'} para a prova **${irFim(d.nome)||'(nome)'}**, a realizar ${dDatas(d.dia1,d.dia2)} no campo de regatas **${irFim(d.campo)||'(por preencher)'}**${ap?`, com o apoio de ${ap}`:''}.`}]}; }
const dExtra=(d,en,num)=>{ const x=String((en?d.extraEn:d.extra)||'').trim(); return x?[{num,cap:en?'ADDITIONAL INFORMATION':'DISPOSIÇÕES ADICIONAIS',blocos:x.split(/\n+/).map(text=>({t:'p',text}))}]:[]; };
function adrSecoes(d,st,en){ const t=(p,e)=>en?e:p, L=[dPre(d,'adr',en)], A=d.auto, p=text=>({t:'p',text}), tab=(head,rows)=>({t:'tab',head,rows}); let g=0,n=0,cap='';
  const sec=(a,b)=>{ g++; n=0; cap=t(a,b); }, add=(...blocos)=>L.push({num:g+'.'+(++n),cap,blocos});
  sec('REGRAS','RULES');
  add(p(t('A prova será disputada de acordo com as regras, tal como definidas nas Regras de Regata à Vela (RRV) 2025-2028, incluindo o Apêndice B, Regras de Regata em Frota para Windsurf.','The event will be governed by the rules as defined in The Racing Rules of Sailing (RRS) 2025-2028, including Appendix B, Windsurfing Fleet Racing Rules.')));
  add(p(t('Aplicam-se os Regulamentos Desportivos da FPV e as regras de cada classe.','The FPV Sporting Regulations and the rules of each class apply.')));
  add(p(t(`As Instruções de Regata são constituídas pelas instruções do Apêndice S das RRV, Instruções de Regata Padrão, e pelo Suplemento que será publicado no Quadro Oficial de Avisos, em ${PAGINA}.`,`The sailing instructions will consist of the instructions in RRS Appendix S, Standard Sailing Instructions, and supplementary sailing instructions that will be on the official notice board located at ${PAGINA}`)+t('',' .').replace(' .','.')));
  add(p(dPrevalece(d,en)));
  sec('CLASSES E TÍTULOS','CLASSES AND TITLES'); add(p(t('A prova está aberta a pranchas das seguintes classes:','The event is open to boards of the following classes:')),dClasses(d,en));
  if(A.cls.some(c=>/I/.test(c.t))) add(p(t('O título de Campeão Ibérico está reservado a velejadores portugueses com licença da FPV e a velejadores espanhóis com licença da federação espanhola.','The Iberian Champion title is reserved for Portuguese sailors with an FPV licence and Spanish sailors with a licence of the Spanish federation.')));
  const CT=A.cls.filter(c=>c.cats.length); if(CT.length) add(p(t('Haverá classificação das seguintes categorias. A idade é a que o concorrente faz no ano da prova. As mulheres são classificadas na categoria Feminino e também na sua categoria de idade.','The following categories will be ranked. Age is the age the competitor reaches in the year of the event. Women are ranked in the Women category and also in their age category.')),tab(t(['Classe','Categorias'],['Class','Categories']),CT.map(c=>[c.n,c.cats.map(k=>(en?CAT_EN:CAT_PT)[k]||k).join(', ')])),
    p(t('Idades: ','Ages: ')+[...new Set(CT.flatMap(c=>c.cats))].filter(k=>AGE_CATS[k]).map(k=>{ const a=AGE_CATS[k], sl=k==='Legend'&&CT.some(c=>c.cats.includes('Super Legend')); return ((en?CAT_EN:CAT_PT)[k]||k)+' '+(a.min==null?(k==='Sénior'?t('menos de 40','under 40'):t('até aos ','up to ')+a.max):a.max?`${a.min}${t(' a ',' to ')}${a.max}`:`${a.min}${t(' ou mais',' or over')}`)+(sl?t(' (até 69 nas classes com Super Legend)',' (up to 69 in classes with Super Legend)'):''); }).join('; ')+'.'));
  sec('INSCRIÇÃO','ENTRY');
  add(p(t(`As inscrições fazem-se em ${irFim(d.inscLink)||'(por preencher)'} até às **${d.inscHora||'?'}** do dia **${dExt(d.inscData)}**.`,`Entries shall be made at ${irFim(d.inscLink)||'(to be filled)'} by **${d.inscHora||'?'}** on **${dExt(d.inscData,1)}**.`)));
  add(p(t(`A autoridade organizadora pode aceitar inscrições depois do prazo${+d.agravo>0?`, com um acréscimo de ${d.agravo}% na taxa de inscrição`:''}.`,`The organizing authority may accept late entries${+d.agravo>0?`, with a ${d.agravo}% increase of the entry fee`:''}.`)));
  add(p(t(`Cada concorrente confirma pessoalmente a inscrição no secretariado da prova (${irFim(d.local)||'por preencher'}), apresentando a licença desportiva válida e o comprovativo do seguro.`,`Each competitor shall confirm the entry in person at the race office (${irFim(d.local)||'to be filled'}), showing a valid sporting licence and proof of insurance.`)));
  sec('TAXAS DE INSCRIÇÃO','ENTRY FEES'); add(p(t('As taxas de inscrição são as seguintes:','Entry fees are as follows:')),tab(t(['Classe','Taxa'],['Class','Fee']),A.cls.map(c=>[c.n,vz(d.k[c.id].taxa)?'?':euro(d.k[c.id].taxa)])));
  if(!vz(en?d.pagEn:d.pag)) add(p(String(en?d.pagEn:d.pag).trim()));
  sec('PROGRAMA','SCHEDULE'); add(p(t('Programa da prova:','Event schedule:')),dProg(d,en));
  add(p(t('Regatas previstas:','Scheduled races:')),tab(t(['Classe','Regatas previstas','Máximo por dia'],['Class','Scheduled races','Maximum per day']),A.cls.map(c=>[c.n,d.k[c.id].n,d.k[c.id].dia])));
  add(p(t(`No último dia de regatas não será feito nenhum sinal de advertência depois das **${d.ultimaAdv||'?'}**.`,`On the last scheduled day of racing no warning signal will be made after **${d.ultimaAdv||'?'}**.`)));
  sec('MEDIÇÕES','EQUIPMENT INSPECTION'); add(p(t('O equipamento tem de cumprir as regras da classe e pode ser inspecionado em qualquer momento. Quando a classe o exigir, o concorrente apresenta um certificado de medição válido.','Equipment shall comply with the class rules and may be inspected at any time. Where the class requires it, the competitor shall produce a valid measurement certificate.')));
  sec('INSTRUÇÕES DE REGATA','SAILING INSTRUCTIONS'); add(p(t(`O Suplemento às Instruções de Regata estará disponível a partir de ${dExt(d.irData)} em ${PAGINA}`,`The supplementary sailing instructions will be available from ${dExt(d.irData,1)} at ${PAGINA}`)));
  L.push(...dPontuacao(d,String(++g),en));
  sec('EMBARCAÇÕES DE APOIO','SUPPORT BOATS'); add(p(t('As embarcações de apoio inscrevem-se no secretariado da prova e usam a identificação indicada nas Instruções de Regata sempre que estiverem na água.','Support boats shall be registered at the race office and shall carry the identification stated in the sailing instructions whenever afloat.')));
  sec('COMUNICAÇÕES','COMMUNICATION'); add(p(t('Salvo em caso de emergência, uma prancha em regata não faz transmissões de voz ou de dados, nem recebe comunicações que não estejam à disposição de todas as pranchas.','Except in an emergency, a board that is racing shall not make voice or data transmissions and shall not receive voice or data communication that is not available to all boards.')));
  sec('PRÉMIOS','PRIZES'); add(p(t(`Serão entregues prémios aos **${d.premGeral||'?'}** primeiros da classificação geral de cada classe${+d.premCat>0?` e ao(s) **${d.premCat}** primeiro(s) de cada categoria`:''}.`,`Prizes will be awarded to the first **${d.premGeral||'?'}** in the overall ranking of each class${+d.premCat>0?` and to the first **${d.premCat}** in each category`:''}.`)));
  A.fr.forEach(f=>{ const N=lstE(f.map(id=>(A.cls.find(c=>c.id===id)||{}).n),en); add(p(t(`Nas classes ${N}, os prémios são entregues pela classificação de cada classe, extraída da frota conjunta.`,`In the ${N} classes, prizes are awarded according to the ranking of each class, extracted from the joint fleet.`))); });
  sec('RESPONSABILIDADE','RISK STATEMENT'); add(p(dRisco(en)));
  sec('SEGURO','INSURANCE'); add(p(t(`Cada concorrente tem de estar coberto por um seguro de responsabilidade civil válido para competições desportivas, no valor mínimo de **${milhar(d.seguro)||'?'} €** por incidente ou o equivalente.`,`Each competitor shall be insured with valid third-party liability insurance covering sporting competitions, with a minimum cover of **€${milhar(d.seguro).replace(/ /g,',')||'?'}** per incident or the equivalent.`)));
  sec('DIREITOS DE IMAGEM','MEDIA RIGHTS'); add(p(t('Ao participar na prova, os concorrentes autorizam a autoridade organizadora, a FPV e os patrocinadores a usar, sem compensação, as imagens recolhidas durante a prova.','By participating in the event, competitors grant the organizing authority, the FPV and the sponsors the right to use, without compensation, images taken during the event.')));
  sec('CONTACTOS','CONTACTS'); add(p(t('Mais informações: ','Further information: ')+[d.email,d.tel].map(irFim).filter(Boolean).join(' · ')));
  return L.concat(dExtra(d,en,String(g+1))); }
function irSecoes(d,st,en){ const t=(p,e)=>en?e:p, L=[dPre(d,'ir',en)], A=d.auto, K=d.k, C=A.cls, p=text=>({t:'p',text}), tab=(head,rows)=>({t:'tab',head,rows});
  let cap=''; const sec=(a,b)=>{ cap=t(a,b); }, add=(num,...blocos)=>L.push({num,cap,blocos}), foil=C.filter(c=>/foil|wing/.test(c.h)), volt=C.filter(c=>c.v), fin=C.filter(c=>c.h==='fin'), nomes=X=>lstE(X.map(c=>c.n),en);
  sec('REGRAS','RULES');
  add('1.1',p(t('As Instruções de Regata são constituídas pelas instruções do Apêndice S das RRV, Instruções de Regata Padrão, e por este Suplemento. As instruções 1 a 13 deste Suplemento completam ou alteram as do Apêndice S com o mesmo número; as seguintes são próprias desta prova. Em caso de conflito, prevalece este Suplemento.','The sailing instructions consist of the instructions in RRS Appendix S, Standard Sailing Instructions, and this Supplement. Instructions 1 to 13 of this Supplement complete or change those with the same number in Appendix S; the following ones are specific to this event. If there is a conflict, this Supplement takes precedence.')));
  add('1.2',p(t('Aplicam-se as Regras de Regata à Vela (RRV) 2025-2028, incluindo o Apêndice B, Regras de Regata em Frota para Windsurf, e os Regulamentos Desportivos da FPV.','The Racing Rules of Sailing (RRS) 2025-2028, including Appendix B, Windsurfing Fleet Racing Rules, and the FPV Sporting Regulations apply.')));
  add('1.3',p(t(`O Apêndice P das RRV ${d.apP?'aplica-se':'não se aplica'}.`,`RRS Appendix P ${d.apP?'applies':'does not apply'}.`)));
  add('1.4',p(t('[DP] indica uma regra cuja penalização fica ao critério da Comissão de Protestos e pode ser inferior à desclassificação. [NP] indica que a infração a essa regra não é motivo para protesto por uma prancha (altera a RRV 60.1).','[DP] denotes a rule for which the penalty is at the discretion of the protest committee and may be less than disqualification. [NP] denotes that a breach of the rule is not grounds for a protest by a board (this changes RRS 60.1).')));
  add('1.5',p(dPrevalece(d,en)));
  sec('AVISOS AOS CONCORRENTES','NOTICES TO COMPETITORS');
  add('2.3',p(t('Locais:','Locations:')),tab(t(['Serviço','Local'],['Service','Location']),[[t('Quadro Oficial de Avisos','Official notice board'),PAGINA],[t('Secretariado da prova','Race office'),irFim(d.local)||'?'],[t('Mastro de sinais','Flagpole'),irFim(d.mastro)||'?'],[t('Sala de audiências','Hearing room'),irFim(d.sala)||'?']]));
  if(d.quadroWa) add('2.4',p(t('Os avisos também serão partilhados no grupo de WhatsApp da prova, apenas para informação. Vale o que estiver no Quadro Oficial de Avisos.','Notices will also be shared in the event’s WhatsApp group, for information only. The official notice board takes precedence.')));
  sec('ALTERAÇÕES ÀS INSTRUÇÕES DE REGATA','CHANGES TO SAILING INSTRUCTIONS');
  add('3.1',p(t(`Qualquer alteração às Instruções de Regata será publicada até às **${d.altHora||'?'}** do dia em que entra em vigor, exceto as alterações ao programa de regatas, publicadas até às **${d.progHora||'?'}** do dia anterior.`,`Any change to the sailing instructions will be posted before **${d.altHora||'?'}** on the day it will take effect, except that any change to the schedule of races will be posted by **${d.progHora||'?'}** on the day before it will take effect.`)));
  sec('SINAIS FEITOS EM TERRA','SIGNALS MADE ASHORE');
  add('4.2',p(t(`Quando o sinal de regata «SR» (diferimento) for exposto em terra, «1 minuto» é substituído por «não menos de **${d.minSR||'?'} minutos**».`,`When flag AP is displayed ashore, ‘1 minute’ is replaced with ‘not less than **${d.minSR||'?'} minutes**’ in the race signal AP.`)));
  add('4.3',p(t(`[DP] [NP] Enquanto a bandeira «D» não for exposta, as pranchas permanecem em terra${irFim(d.espera)?` (${irFim(d.espera)})`:''}. O sinal de advertência não será feito antes de **${d.minD||'?'} minutos** depois de a bandeira «D» ser exposta com um sinal sonoro.`,`[DP] [NP] Until flag D is displayed, boards shall remain ashore${irFim(d.espera)?` (${irFim(d.espera)})`:''}. The warning signal will be made not less than **${d.minD||'?'} minutes** after flag D is displayed with one sound.`)));
  sec('PROGRAMA DE REGATAS','SCHEDULE OF RACES');
  add('5.1',p(t('Programa:','Schedule:')),dProg(d,en),...((d.programa||[]).some(r=>r.ev==='adv'&&!r.h)?[p(t(`As horas «a anunciar» serão publicadas no Quadro Oficial de Avisos até às ${d.progHora||'?'} do dia anterior.`,`Times marked TBA will be posted on the official notice board by ${d.progHora||'?'} on the day before.`))]:[]));
  add('5.3',p(t('Número de regatas:','Number of races:')),tab(t(['Classe','Regatas previstas','Máximo por dia'],['Class','Scheduled races','Maximum per day']),C.map(c=>[c.n,K[c.id].n,K[c.id].dia])),p(t(`Podem ser feitas até **${d.maxSeguidas||'?'}** regatas seguidas.`,`Up to **${d.maxSeguidas||'?'}** races may be sailed back to back.`)));
  add('5.4',p(t(`No último dia de regatas não será feito nenhum sinal de advertência depois das **${d.ultimaAdv||'?'}**.`,`On the last scheduled day of racing no warning signal will be made after **${d.ultimaAdv||'?'}**.`)));
  if(d.ldPrev) add('5.5',p(t('Conforme a previsão do tempo, poderá ser realizada uma regata de longa distância. O percurso e a hora serão publicados no Quadro Oficial de Avisos.','Depending on the forecast, a long distance race may be sailed. The course and the time will be posted on the official notice board.')));
  sec('BANDEIRAS DE CLASSE','CLASS FLAGS'); add('6.1',p(t('As bandeiras de classe são:','The class flags will be:')),tab(t(['Classe','Bandeira'],['Class','Flag']),C.map(c=>[c.n,(BAND[K[c.id].band]||['?','?'])[en?1:0]])));
  sec('PERCURSOS','THE COURSES'); add('7.3',p(t('Os percursos são os do Anexo A deste Suplemento, em vez dos diagramas do Apêndice S:','The courses are those in Annex A of this Supplement, instead of the diagrams in Appendix S:')),tab(t(['Classe','Percurso','Ordem das balizas'],['Class','Course','Order of marks']),C.map(c=>[c.n,PERC_L[K[c.id].perc]||'?',PERC[K[c.id].perc]||'?'])));
  sec('BALIZAS','MARKS'); add('8.1',p(t('As balizas são:','The marks will be:')),tab(t(['Baliza','Forma','Cor'],['Mark','Shape','Colour']),(d.balizas||[]).map(b=>[BALIZA[b.b],FORMAS[b.f],CORES_B[b.c]].map(x=>(x||['?','?'])[en?1:0]))));
  sec('LARGADA','THE START');
  const prep={U:['Bandeira U','Flag U'],P:['Bandeira P','Flag P'],N:['Bandeira negra','Black flag'],UN:['Bandeira U ou bandeira negra','Flag U or black flag'],IUN:['Bandeira I, U ou negra','Flag I, U or black flag']}[d.prep]||['?','?'], s=d.seq==='5'?['5','4']:['3','2'];
  add('9.3',p(t(`As regatas largam com a seguinte sequência${d.seq==='5'?', do Sistema 1 da RRV 26 (Apêndice B)':' (altera a RRV 26, Sistema 1, do Apêndice B)'}:`,`Races will be started using the following sequence${d.seq==='5'?', System 1 of RRS 26 (Appendix B)':' (this changes RRS 26, System 1, of Appendix B)'}:`)),tab(t(['Minutos antes da largada','Sinal visual','Sinal sonoro','Significado'],['Minutes before start','Visual signal','Sound signal','Meaning']),
    [[s[0],t('Bandeira de classe','Class flag'),t('Um','One'),t('Advertência','Warning')],[s[1],prep[en?1:0],t('Um','One'),t('Preparação','Preparatory')],['1',t('Bandeira de preparação retirada','Preparatory flag removed'),t('Um longo','One long'),t('Um minuto','One minute')],['0',t('Bandeira de classe retirada','Class flag removed'),t('Um','One'),t('Largada','Start')]]));
  add('9.4',p(t(`Uma prancha que não largue nos **${d.dns||'?'} minutos** seguintes ao seu sinal de **largada** é pontuada como DNS, sem audiência (altera as RRV A5.1 e A5.2).`,`A board that does not start within **${d.dns||'?'} minutes** after her **starting** signal will be scored DNS without a hearing (this changes RRS A5.1 and A5.2).`)));
  if(d.verde) add('9.5',p(t('Quando for exposta uma bandeira verde antes ou com o sinal de advertência, as pranchas têm de largar amuradas a estibordo.','When a green flag is displayed before or with the warning signal, boards shall start on starboard tack.')));
  if(d.finSep&&fin.length&&C.length>1) add('9.6',p(t(`As largadas da classe ${nomes(fin)} são separadas das largadas das restantes classes.`,`The starts of the ${nomes(fin)} class will be separate from those of the other classes.`)));
  A.fr.forEach(f=>add('9.7',p(t(`As classes ${nomes(C.filter(c=>f.includes(c.id)))} largam juntas.`,`The ${nomes(C.filter(c=>f.includes(c.id)))} classes will start together.`))));
  const vm=C.some(c=>K[c.id].vmax), vr=C.some(c=>K[c.id].raj);
  add('9.8',p(t('Não será dada a largada se o vento, na área de largada, estiver fora destes limites (em nós):','No start will be made if the wind in the starting area is outside these limits (in knots):')),tab([t('Classe','Class'),t('Mínimo','Minimum'),...(vm?[t('Máximo médio','Maximum average')]:[]),...(vr?[t('Rajada máxima','Maximum gust')]:[])],C.map(c=>[c.n,K[c.id].vmin,...(vm?[K[c.id].vmax||'–']:[]),...(vr?[K[c.id].raj||'–']:[])])));
  if(volt.length){ sec('CHEGADA','THE FINISH'); const J=[...new Set(volt.map(c=>K[c.id].jan))].join(' / ');
    add('11.2',p(t(`**Formato por voltas** (${nomes(volt)}). Quando a primeira prancha completar o percurso e chegar, o barco da Comissão de Regatas expõe a bandeira azul com um sinal sonoro. A partir desse momento, todas as pranchas chegam ao cruzar a linha de chegada, seja qual for o número de voltas que tenham completado.`,`**Lap format** (${nomes(volt)}). When the first board sails the course and finishes, the race committee vessel will display the blue flag with one sound. From that moment, every board finishes when she crosses the finishing line, regardless of the number of laps completed.`)),
      p(t(`As pranchas que cruzem a linha de chegada dentro do tempo para chegar (${J} minutos) são ordenadas primeiro pelo número de voltas completadas e depois pela ordem de chegada. As que não a cruzem dentro desse tempo ficam na posição que tinham na última passagem pelo barco da Comissão de Regatas. As que não tenham completado nenhuma volta são pontuadas como DNF, sem audiência. Altera as RRV 28.1, 35, A3, A5.1 e A5.2 e a instrução 12.3 do Apêndice S.`,`Boards crossing the finishing line within the Finishing Window (${J} minutes) are ranked first by the number of laps completed and then by order of finishing. Boards that do not cross it within that time are ranked according to their position at their last passage by the race committee vessel. Boards that have not completed any lap will be scored DNF without a hearing. This changes RRS 28.1, 35, A3, A5.1 and A5.2 and instruction 12.3 of Appendix S.`))); }
  sec('TEMPOS LIMITE','TIME LIMITS'); add('12.1',p(t('Tempos, em minutos:','Times, in minutes:')),tab(t(['Classe','Limite baliza 1','Limite da regata','Tempo para chegar','Tempo alvo'],['Class','Mark 1 limit','Race limit','Finishing window','Target time']),C.map(c=>[c.n,K[c.id].b1,K[c.id].lim,K[c.id].jan,en?alvoEn(K[c.id].alvo):K[c.id].alvo])));
  add('12.4',p(t('O tempo alvo é apenas indicativo. Não o cumprir não é motivo para pedido de reparação (altera a RRV 61.4(b)(1)).','Target times are for guidance only. Failure to meet the target time is not grounds for redress (this changes RRS 61.4(b)(1)).')));
  sec('PROTESTOS E PEDIDOS DE REPARAÇÃO','PROTESTS AND REQUESTS FOR REDRESS');
  add('13.1',p(t(`Os protestos e os pedidos de reparação ou de reabertura são apresentados em ${PAGINA}, dentro do tempo limite. Em caso de falha informática podem ser entregues no secretariado da prova.`,`Protests and requests for redress or reopening shall be delivered at ${PAGINA} within the time limit. If the system fails, they may be delivered to the race office.`)));
  add('13.2',p(t(`Para cada classe, o tempo limite para protestar é de **${d.minProtesto||'?'} minutos** depois de a última prancha chegar na última regata do dia ou de a Comissão de Regatas assinalar que não há mais regatas nesse dia, o que for mais tarde.`,`For each class, the protest time limit is **${d.minProtesto||'?'} minutes** after the last board has finished the last race of the day or the race committee signals no more racing today, whichever is later.`)));
  if(d.aud) add('13.5',p(t('As audiências podem ser presenciais, à distância ou mistas, por decisão da Comissão de Protestos. O formato é comunicado antes da primeira audiência.','Hearings may be held in person, remotely or in a hybrid format, at the discretion of the protest committee. The format will be announced before the first hearing.')));
  if(d.prp) add('13.6',p(t('**Penalização pós-regata:** uma prancha que possa ter infringido uma regra da Parte 2 ou a RRV 31 num incidente em regata pode aceitar uma penalização pós-regata até ao início da audiência sobre esse incidente. A penalização é de 30% dos pontos de DNF, arredondada às décimas, e nunca superior a metade da diferença entre os pontos da prancha antes da penalização e os pontos de DNF. Se causou lesão ou dano grave, ou se obteve uma vantagem significativa, a penalização é retirar-se.','**Post-race penalty:** a board that may have broken a rule of Part 2 or RRS 31 in an incident while racing may take a post-race penalty at any time until the beginning of a hearing about the incident. The penalty is 30% of the score for DNF, rounded to the nearest tenth of a point, but not more than half of the difference between the board’s score before the penalty and the score for DNF. If she caused injury or serious damage or gained a significant advantage, her penalty shall be to retire.')));
  L.push(...dPontuacao(d,'14',en));
  sec('SEGURANÇA [DP] [NP]','SAFETY [DP] [NP]'); let n=0; const ad=(g,...b)=>add(g+'.'+(++n),...b);
  ad(15,p(t('Uma prancha que se retire de uma regata informa a Comissão de Regatas logo que possível.','A board that retires from a race shall notify the race committee as soon as possible.')));
  if(foil.length) ad(15,p(t(`Nas classes ${nomes(foil)} é obrigatório usar, sempre que estiverem na água, colete de flutuação ou de impacto e capacete.`,`In the ${nomes(foil)} classes, a personal flotation device or impact vest and a helmet shall be worn at all times while afloat.`)));
  ad(15,p(d.colete?t('Todos os concorrentes usam colete de flutuação sempre que estiverem na água.','All competitors shall wear a personal flotation device at all times while afloat.'):t('Os concorrentes com menos de 18 anos usam colete de flutuação sempre que estiverem na água.','Competitors under the age of 18 shall wear a personal flotation device at all times while afloat.')));
  if(d.saidas!=='nao'&&(d.saidas==='sempre'||d.ldPrev)) ad(15,p(t(`Controlo de saídas e entradas${d.saidas==='ld'?', só na regata de longa distância':''}: cada concorrente regista a saída antes de ir para a água e a entrada logo que regresse a terra. O local do registo será publicado no Quadro Oficial de Avisos.`,`Check-out and check-in${d.saidas==='ld'?', only for the long distance race':''}: each competitor shall sign out before going afloat and sign in as soon as they return ashore. The place will be posted on the official notice board.`)));
  sec('EQUIPAMENTO [DP] [NP]','EQUIPMENT [DP] [NP]'); n=0;
  ad(16,p(t('O equipamento danificado ou perdido só pode ser substituído com autorização da Comissão Técnica ou, na falta desta, da Comissão de Regatas. O pedido faz-se na primeira oportunidade razoável.','Damaged or lost equipment shall not be replaced unless authorized by the technical committee or, in its absence, the race committee. Requests shall be made at the first reasonable opportunity.')));
  ad(16,p(t('O equipamento pode ser inspecionado em qualquer momento.','Equipment may be inspected at any time.')));
  sec('EMBARCAÇÕES OFICIAIS E DE APOIO','OFFICIAL AND SUPPORT BOATS'); n=0;
  ad(17,p(vz(en?d.oficiaisEn:d.oficiais)?t('Identificação das embarcações oficiais: Comissão de Regatas, bandeira branca com «CR»; Comissão de Protestos, bandeira branca com «JURY»; imprensa, bandeira branca com «PRESS».','Official boats are identified as follows: race committee, white flag with ‘CR’; protest committee, white flag with ‘JURY’; press, white flag with ‘PRESS’.'):t('Identificação das embarcações oficiais: ','Official boats are identified as follows: ')+irFim(en?d.oficiaisEn:d.oficiais)+'.'));
  ad(17,p(t('[DP] [NP] As embarcações de apoio inscrevem-se no secretariado e ficam fora da área de regata desde o sinal de preparação da primeira classe a largar até todas as pranchas chegarem ou se retirarem, ou até a Comissão de Regatas assinalar um diferimento ou uma anulação, salvo para prestar auxílio.','[DP] [NP] Support boats shall be registered at the race office and shall stay outside the racing area from the preparatory signal of the first class to start until all boards have finished or retired, or until the race committee signals a postponement or abandonment, except to give assistance.')));
  sec('COMUNICAÇÕES [DP]','COMMUNICATION [DP]'); add('18.1',p(t('Salvo em caso de emergência, uma prancha em regata não faz transmissões de voz ou de dados, nem recebe comunicações que não estejam à disposição de todas as pranchas.','Except in an emergency, a board that is racing shall not make voice or data transmissions and shall not receive voice or data communication that is not available to all boards.')));
  sec('PRÉMIOS','PRIZES'); add('19.1',p(t('Os prémios são os indicados no Anúncio de Regata.','Prizes will be given as stated in the notice of race.')));
  sec('RESPONSABILIDADE E SEGURO','RISK STATEMENT AND INSURANCE'); add('20.1',p(dRisco(en))); add('20.2',p(t('Cada concorrente tem de estar coberto pelo seguro exigido no Anúncio de Regata.','Each competitor shall hold the insurance required by the notice of race.')));
  return L.concat(dExtra(d,en,'21')); }
const dSecoes=(k,d,st,en)=>k==='adr'?adrSecoes(d,st,en):irSecoes(d,st,en);
const irNomeSec=n=>n==='pre'?'Preâmbulo':'Instrução '+n;
/* Diferenças entre o que está em vigor e o que se vai publicar */
function dAlteracoes(k,antes,depois,st,en){ const A=new Map(dSecoes(k,antes,st,en).map(s=>[s.num,s])), out=[];
  dSecoes(k,depois,st,en).forEach(s=>{ const a=A.get(s.num); if(!a||JSON.stringify(a.blocos)!==JSON.stringify(s.blocos)) out.push({num:s.num,cap:s.cap,blocos:s.blocos,antes:a?a.blocos:null}); A.delete(s.num); });
  A.forEach(s=>out.push({num:s.num,cap:s.cap,fora:true})); return out; }
const irMinOk=x=>{ const n=Number(String(x).trim()); return Number.isInteger(n)&&n>0&&n<=600; };
function dFalta(k,d,st){ const f=[], q=(c,n)=>{ if(vz(d[c])) f.push(n); }, K=d.auto.cls.map(c=>d.k[c.id]);
  [['nome','nome da prova'],['nomeEn','nome da prova em inglês'],['org','clube organizador'],['campo','campo de regatas'],['dia1','1.º dia'],['dia2','último dia'],['local','secretariado'],['ultimaAdv','hora limite do último dia'],['minValida','regatas para validar']].forEach(x=>q(...x));
  if(!st.clsT&&!st.prova) f.push('classes da etapa (Administração → Calendário e regras)');
  const P=d.programa||[]; if(!P.length) f.push('programa'); if(P.some(r=>vz(r.data))) f.push('datas do programa'); if(P.some(r=>r.ev!=='adv'&&vz(r.h))) f.push('horas do programa'); if(P.some(r=>r.ev==='outro'&&(vz(r.pt)||vz(r.en)))) f.push('acontecimentos em português e inglês');
  if(P.some(r=>r.data&&r.ev==='adv'&&(r.data<d.dia1||r.data>d.dia2))) f.push('sinais de advertência dentro dos dias da prova');
  if(!P.some(r=>r.ev==='adv'&&r.data===d.dia1)) f.push('sinal de advertência no 1.º dia');
  if(vz(d.extra)!==vz(d.extraEn)) f.push('disposições adicionais nas duas línguas');
  if(K.some(x=>vz(x.n)||vz(x.dia))) f.push('número de regatas');
  if(k==='adr'){ [['inscLink','endereço das inscrições'],['inscData','data limite de inscrição'],['inscHora','hora limite de inscrição'],['irData','data das Instruções de Regata'],['premGeral','prémios'],['seguro','valor do seguro'],['email','e-mail']].forEach(x=>q(...x)); if(K.some(x=>vz(x.taxa))) f.push('taxas'); if(vz(d.pag)!==vz(d.pagEn)) f.push('pagamento nas duas línguas'); }
  else { [['mastro','mastro de sinais'],['sala','sala de audiências'],['minSR','minutos do SR'],['minD','minutos da bandeira D'],['altHora','hora das alterações'],['progHora','hora das alterações ao programa'],['maxSeguidas','regatas seguidas'],['dns','minutos para DNS']].forEach(x=>q(...x));
    if(!irMinOk(d.minProtesto)) f.push('tempo limite para protestar'); if(K.some(x=>['vmin','b1','lim','jan','alvo'].some(c=>vz(x[c])))) f.push('vento e tempos de cada classe'); if(!(d.balizas||[]).length) f.push('balizas'); if(vz(d.oficiais)!==vz(d.oficiaisEn)) f.push('embarcações oficiais nas duas línguas'); }
  return f; }

/* ---- servidor ---- */
const dEstado=(k,id)=>DK[k].m[id]||(DK[k].m[id]={lido:false,busy:'',rec:null,dados:null,mapaB64:null,novoMapa:false,dirty:false,err:''});
const irEstado=id=>dEstado('ir',id);
const dFn=(k,n)=>k+n;   // irLer, adrLer, irGravar…
/* de uma época para a outra passam os locais e os valores, não as datas nem o texto daquele ano */
function dHerdado(x){ const d=irCopia(x||{}); ['dia1','dia2','programa','inscData','irData','extra','extraEn','nome','nomeEn','auto'].forEach(c=>delete d[c]); return d; }
async function dLer(k,st){ const E=dEstado(k,st.id); if(E.busy) return; E.busy='ler';
  try{ const r=JSON.parse(await gasCall(dFn(k,'Ler'),CAP.code||'',st.id));
    if(!r.ok) E.err=r.code==='fn'||(k==='adr'&&r.code==='denied'&&gereIR(st))?'O servidor ainda não tem o editor do Anúncio de Regata (falta implementar a versão nova no Apps Script).':r.code==='denied'?'Sem permissão para esta etapa, ou a sessão expirou.':'Não foi possível ler ('+r.code+').';
    else { const x=r[k]||null; let base={}; E.deAdr=false;
      if(!x){ if(r.base) base=dHerdado(r.base.dados); if(k==='ir'){ try{ const q=JSON.parse(await gasCall('adrLer',CAP.code||'',st.id)), a=q.ok&&q.adr&&(q.adr.pub||q.adr).dados; if(a&&a.dia1){ D_COMUNS.forEach(c=>{ if(a[c]!=null) base[c]=irCopia(a[c]); }); base.k=Object.assign({},base.k); Object.keys(a.k||{}).forEach(i=>{ base.k[i]=Object.assign({},base.k[i],{n:a.k[i].n,dia:a.k[i].dia}); }); E.deAdr=true; } }catch(e){} } }
      E.rec=x; E.dados=Object.assign(dDefeito(k,st),x?irCopia(x.dados):base); if(!x||x.estado!=='submetido') dSync(st,E.dados);
      E.mapaB64=r.mapa||null; E.base=!x&&r.base?r.base.epoca:''; E.novoMapa=!!(E.base&&E.mapaB64); E.dirty=false; E.err=''; }
  }catch(e){ E.err='Não foi possível ler: '+String(e&&e.message||e); }
  E.lido=true; E.busy=''; render(); }
const irLer=st=>dLer('ir',st);
const IR_ERROS={denied:'Sem permissão, ou a sessão expirou.',ver:'Outra pessoa alterou este documento entretanto. Carregue em «Repor a versão gravada».',estado:'O estado do documento mudou entretanto. Carregue em «Repor a versão gravada».',mapa:'O mapa é demasiado grande.',tamanho:'O PDF é demasiado grande.',numero:'Foi publicado outro aditamento entretanto. Carregue em «Repor a versão gravada».',semalteracoes:'Não há alterações em relação ao que está em vigor.',grande:'O documento tem texto a mais.'};
async function dPedir(k,st,fn,args,okTxt){ const E=dEstado(k,st.id); E.busy=fn; V.msg=['warn','A gravar…']; render();
  let r; try{ r=JSON.parse(await gasCall(dFn(k,fn),CAP.code||'',st.id,...args)); }catch(e){ r={ok:false,code:'erro',msg:String(e&&e.message||e)}; }
  E.busy=''; if(r.ok) V.msg=okTxt?['ok',okTxt]:null; else V.msg=['err',IR_ERROS[r.code]||'Não foi possível ('+(r.msg||r.code)+').']; render(); return r; }
/* o servidor lê do programa das IR a hora do 1.º sinal de advertência, para fechar a confirmação das inscrições */
function dPreparar(d){ (d.programa||[]).forEach(r=>{ r.dia=r.data&&d.dia1?String(Math.round((new Date(r.data+'T12:00:00Z')-new Date(d.dia1+'T12:00:00Z'))/864e5)+1):''; r.hora=r.h||''; r.oque=evTxt(r); }); d.clube=d.org; return d; }
async function dGravar(k,st,silencio){ const E=dEstado(k,st.id); dPreparar(E.dados);
  const r=await dPedir(k,st,'Gravar',k==='ir'?[E.dados,E.rec?E.rec.ver:0,E.novoMapa?E.mapaB64:null]:[E.dados,E.rec?E.rec.ver:0],silencio?'':'Rascunho guardado. Ainda não está público.');
  if(r.ok){ E.rec=r[k]; E.dados=irCopia(r[k].dados); E.novoMapa=false; E.dirty=false; render(); } return r.ok; }
const irMapaMudou=E=>!!(E.rec&&E.rec.pub)&&((E.rec.mapaId||'')!==(E.rec.pub.mapaId||'')||E.dados.mapa!==E.rec.pub.dados.mapa||E.novoMapa);
const irProxAdit=st=>(S.docs||[]).filter(d=>d.stage===st.id&&d.type==='Aditamento').reduce((m,d)=>Math.max(m,+d.n||0),0)+1;
function dResumo(k,alt,mapa){ const n=alt.filter(a=>/^\d/.test(a.num)).map(a=>a.num), p=[]; if(alt.some(a=>a.num==='pre')) p.push('o preâmbulo');
  if(n.length) p.push((k==='ir'?(n.length>1?'as instruções ':'a instrução '):(n.length>1?'os pontos ':'o ponto '))+n.join(', ')); if(mapa) p.push('o Anexo B (campo de regatas)');
  return p.length?'Altera '+p.join(', ').replace(/, ([^,]*)$/,' e $1')+'.':''; }
const dTemAlt=(k,st,E)=>!E.rec||!E.rec.pub||dAlteracoes(k,E.rec.pub.dados,E.dados,st).length>0||(k==='ir'&&irMapaMudou(E));
/* clube: submete. AFWP e PCR: publicam logo. Aditamento às IR: publica quem edita, sem aprovação. */
async function dSubmeter(k,st){ const E=dEstado(k,st.id), falta=dFalta(k,E.dados,st), adit=k==='ir'&&!!(E.rec&&E.rec.pub), logo=adit||podeAprovarIR(st,k);
  if(falta.length){ V.msg=['err','Falta preencher: '+falta.join(', ')+'.']; render(); return; }
  if(!dTemAlt(k,st,E)){ V.msg=['err',IR_ERROS.semalteracoes]; render(); return; }
  if(logo){ const v=k==='adr'&&E.rec&&E.rec.pub; askConfirm(adit?`Publicar o Aditamento n.º ${irProxAdit(st)} da etapa ${st.name}? Fica logo público, sem aprovação.`:`Publicar ${DN[k].as} da etapa ${st.name}? Fica logo público, em português e inglês.${v||docsEtapa(st).some(x=>x.type===DN[k].pt)?' Substitui o PDF que já está publicado.':''}`,async()=>{
      if((E.dirty||!E.rec||E.rec.estado==='publicado')&&!await dGravar(k,st,true)) return;
      if(k==='ir'&&!adit){ const r=await dPedir(k,st,'Submeter',[E.rec.ver]); if(!r.ok) return; E.rec=r.ir; }
      await dPublicar(k,st,adit); }); return; }
  if((E.dirty||!E.rec||E.rec.estado==='publicado')&&!await dGravar(k,st,true)) return;
  const r=await dPedir(k,st,'Submeter',[E.rec.ver],k==='ir'?'Submetido. Aguarda aprovação do Presidente da Comissão de Regatas da etapa.':'Submetido. Aguarda aprovação da AFWP ou do Presidente da Comissão de Regatas.'); if(r.ok){ E.rec=r[k]; render(); } }
async function dPublicar(k,st,adit,resumo){ const E=dEstado(k,st.id); if(!E.rec) return; V.msg=['warn','A criar o PDF…']; E.busy='pdf'; render();
  try{ await recarregarEstado(); const n=adit?irProxAdit(st):0, d=E.rec.dados, P=E.rec.pub, alt=P?dAlteracoes(k,P.dados,d,st):[], mm=k==='ir'&&irMapaMudou(E), txt=resumo||dResumo(k,alt,mm);
    const op={assina:CAP.me||'',cargo:isAdmin()?'AFWP':CARGOS[cargoEm(st)]||'Clube organizador'};
    const bytes=adit?await irAviso(await irLibs(),st,E,d,Object.assign(op,{aditamento:n,alteracoes:alt,alteracoesEn:dAlteracoes(k,P.dados,d,st,true),mapaMudou:mm,papel:irPapel(st)})):await dPdf(k,st,E,d,Object.assign(op,{versao:k==='adr'&&P?(+P.v||1)+1:1}));
    E.busy=''; const r=await dPedir(k,st,'Publicar',k==='ir'?[E.rec.ver,u8b64(bytes),n,adit?txt:'']:[E.rec.ver,u8b64(bytes),txt],adit?`Aditamento n.º ${n} publicado nos documentos e no quadro de avisos.`:`Publicado: ${DN[k].pt} nos documentos e no quadro de avisos.`);
    if(r.ok){ E.rec=r[k]; E.dados=irCopia(r[k].dados); await recarregarEstado(); render(); } return r.ok;
  }catch(e){ E.busy=''; V.msg=['err','Não foi possível criar o PDF: '+String(e&&e.message||e)]; render(); } }
/* Hora «a anunciar»: entra no programa e sai logo como aditamento */
const dSemHora=d=>(d.programa||[]).filter(r=>r.ev==='adv'&&!r.h&&r.data);
async function dHora(st,data,h){ const E=irEstado(st.id); if(dTemAlt('ir',st,E)||E.dirty){ V.msg=['err','Há outras alterações por publicar nas Instruções. Publique-as ou descarte-as primeiro.']; render(); return; }
  E.dados.programa.filter(r=>r.ev==='adv'&&r.data===data&&!r.h).forEach(r=>r.h=h); if(!await dGravar('ir',st,true)) return;
  await dPublicar('ir',st,true,`Sinal de advertência da 1.ª regata de ${irDM(data)} às ${h} (instrução 5.1).`); }
async function dPrever(k,st){ const E=dEstado(k,st.id), w=navigator.pdfViewerEnabled===false?null:window.open('','_blank'); V.msg=['warn','A criar a pré-visualização…']; render();
  try{ const adit=k==='ir'&&!!(E.rec&&E.rec.pub), P=E.rec&&E.rec.pub, nm=(k==='ir'?'IR':'Anuncio')+'_previsualizacao.pdf';
    const bytes=adit?await irAviso(await irLibs(),st,E,E.dados,{aditamento:irProxAdit(st),alteracoes:dAlteracoes(k,P.dados,E.dados,st),alteracoesEn:dAlteracoes(k,P.dados,E.dados,st,true),mapaMudou:irMapaMudou(E),papel:irPapel(st),previa:true}):await dPdf(k,st,E,E.dados,{previa:true});
    const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})); if(w) w.location=url; else { const a=document.createElement('a'); a.href=url; a.download=nm; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(()=>URL.revokeObjectURL(url),600000); V.msg=w?null:['ok','Pré-visualização descarregada: '+nm+'.']; }
  catch(e){ if(w) w.close(); V.msg=['err','Não foi possível criar o PDF: '+String(e&&e.message||e)]; }
  render(); }

/* ---- PDF ---- */
const irWin=s=>String(s==null?'':s).replace(/[‑‒]/g,'-').replace(/[^\n\x20-\x7e\xa0-\xff–—‘’“”•…€]/g,'');
const irLibs=async()=>({jsPDF:await pdfLib()});
/* só os avisos com PDF anexo precisam da pdf-lib */
const pdfJunta=()=>window.PDFLib?Promise.resolve():loadScript(['https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js','https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js']);
/* parágrafo com negritos (**…**), com mudança de página; devolve o novo y (mm) */
function irPara(doc,ctx,text,x,w,size,center){
  doc.setFontSize(size); const lh=size*0.43;
  const palavras=[]; irWin(text).split('**').forEach((seg,i)=>seg.split(/(\s+)/).forEach(p=>{ if(!p) return; if(/^\s+$/.test(p)) palavras.push({sp:true}); else if(/https?:/.test(p)) p.split(/(?<=[^:\/]\/)(?!\/)/).forEach((q,j)=>{ if(j) palavras.push({br:true}); palavras.push({p:q,b:i%2===1}); }); else palavras.push({p,b:i%2===1}); }));
  const larg=o=>{ doc.setFont('helvetica',o.b?'bold':'normal'); return doc.getTextWidth(o.p); };
  doc.setFont('helvetica','normal'); const esp=doc.getTextWidth(' ');
  const linhas=[]; let l=[], lw=0, sp=false, br=false; /* br: um endereço pode mudar de linha depois de uma barra */
  palavras.forEach(o=>{ if(o.sp){ sp=true; return; } if(o.br){ br=true; return; }
    let ow=larg(o); const add=(l.length&&sp?esp:0)+ow;
    if(l.length&&(sp||br)&&lw+add>w){ linhas.push({l,lw}); l=[]; lw=0; }
    const gap=l.length&&sp?esp:0;
    if(ow>w){ doc.setFont('helvetica',o.b?'bold':'normal'); doc.splitTextToSize(o.p,w).forEach(t=>{ if(l.length){ linhas.push({l,lw}); } const q={p:t,b:o.b,g:0}; l=[q]; lw=larg(q); }); }
    else { l.push({p:o.p,b:o.b,g:gap}); lw+=gap+ow; }
    sp=false; br=false; });
  if(l.length) linhas.push({l,lw});
  linhas.forEach((ln,i)=>{ ctx.cabe(lh); let cx=center?x+(w-ln.lw)/2:x; const n=ln.l.filter(o=>o.g).length, extra=!center&&n&&i<linhas.length-1?(w-ln.lw)/n:0; ln.l.forEach(o=>{ cx+=o.g?o.g+extra:0; doc.setFont('helvetica',o.b?'bold':'normal'); doc.setFontSize(size); doc.text(o.p,cx,ctx.y); cx+=doc.getTextWidth(o.p); }); ctx.y+=lh; });
}
function irTabela(doc,ctx,b,x,w){ ctx.cabe(14);
  doc.autoTable({head:[b.head.map(irWin)],body:b.rows.map(r=>r.map(irWin)),startY:ctx.y-2.5,margin:{left:x,right:210-x-w,top:20,bottom:297-(ctx.fim||272)},theme:'grid',tableWidth:w,
    styles:{font:'helvetica',fontSize:9,cellPadding:1.2,valign:'middle',textColor:[20,30,24],lineColor:[190,205,196],lineWidth:.15},headStyles:{fillColor:[0,113,58],textColor:255,fontStyle:'bold'},rowPageBreak:'avoid'});
  ctx.y=doc.lastAutoTable.finalY+5; }
function irCaixa(doc,ctx,linhas,size){ const h=linhas.length*size*0.5+3; ctx.cabe(h); doc.setFillColor(0,113,58); doc.rect(15,ctx.y-4,180,h,'F'); doc.setFont('helvetica','bold'); doc.setFontSize(size); doc.setTextColor(255); linhas.forEach((t,i)=>doc.text(irWin(t),105,ctx.y+0.5+i*size*0.5,{align:'center'})); doc.setTextColor(0); ctx.y+=h+3; }
/* Diagrama de um percurso: balizas com as cores escolhidas, vento de cima */
function dPercurso(doc,x0,y0,tipo,d,en){ const cor=b=>(CORES_B[((d.balizas||[]).find(r=>r.b===b)||{}).c]||CORES_B.am)[2], per=cor('per'), larg=cor('lar');
  const X=u=>x0+u, Y=v=>y0+v, f=(t,x,y,s=8,al='center')=>{ doc.setFont('helvetica','bold'); doc.setFontSize(s); doc.setTextColor(0); doc.text(irWin(t),X(x),Y(y),{align:al}); };
  const bal=(t,x,y,c)=>{ doc.setFillColor(...c); doc.setDrawColor(60); doc.setLineWidth(.25); doc.roundedRect(X(x)-4.5,Y(y)-4,9,8,1.8,1.8,'FD'); f(t,x,y+1.2); };
  const seta=(a,b,c,e)=>{ doc.setDrawColor(40,90,160); doc.setFillColor(40,90,160); doc.setLineWidth(.45); doc.line(X(a),Y(b),X(c),Y(e)); const g=Math.atan2(e-b,c-a), p=(r,k)=>[X(c)-r*Math.cos(g+k),Y(e)-r*Math.sin(g+k)], [p1,p2]=[p(2.6,.42),p(2.6,-.42)]; doc.triangle(X(c),Y(e),p1[0],p1[1],p2[0],p2[1],'F'); };
  doc.setFillColor(0,113,58); doc.triangle(X(4),Y(12),X(1.5),Y(7),X(6.5),Y(7),'F'); doc.setDrawColor(0,113,58); doc.setLineWidth(.8); doc.line(X(4),Y(0),X(4),Y(8)); f('VENTO / WIND',-5,16,6,'left');
  const P=tipo==='dois'?['2S','2P']:['3S','3P'], cima=tipo==='bs'?['1A',46,22,cor('um')]:['1',46,8,per];
  if(tipo==='fw'){ bal('2',24,13,per); seta(41,9,29.5,12); seta(24,18.5,28,60); } else seta(41,cima[2]+3,33,60);
  bal(...[cima[0],cima[1],cima[2],cima[3]]); bal(P[0],24,68,per); bal(P[1],46,68,per); seta(38,84,45,cima[2]+6); seta(51,64,51,cima[2]+6);
  doc.setLineDashPattern([1.2,1],0); doc.setDrawColor(30); doc.setLineWidth(.4); doc.line(X(26),Y(90),X(43),Y(90)); doc.line(X(46),Y(73),X(46),Y(83)); doc.setLineDashPattern([],0);
  doc.setFillColor(...larg); doc.setDrawColor(60); doc.setLineWidth(.25); doc.circle(X(23),Y(90),2.6,'FD'); doc.setFillColor(120,130,126); doc.ellipse(X(46),Y(89),3,6,'FD'); doc.setTextColor(255); doc.setFont('helvetica','bold'); doc.setFontSize(6.5); doc.text('CR',X(46),Y(90),{align:'center'}); doc.setTextColor(0);
  f('START',34,95,7); f('FINISH',50,79,7,'left'); }
async function dPdf(k,st,E,d,op){ const {jsPDF}=await irLibs(), doc=new jsPDF({unit:'mm',format:'a4'}), logo=await irLogoPng(st.club&&Object.assign({},LOGO_BASE,S.logos||{})[st.club]), afwp=await irLogoPng(LOGO_AFWP), PI=await patPdfLogos(st), faixa=!!(PI&&PI.onde&&PI.onde.ir&&PI.logos.length), fim=faixa?265:281;
  const ctx={y:20,fim,cabe(h){ if(this.y+h>fim){ doc.addPage(); this.y=20; } }}, lingua=[];
  const poe=(l,x,w,h,al)=>{ if(!l) return; const q=Math.min(w/l.w,h/l.h), a=l.w*q, b=l.h*q; doc.addImage(l.url,'PNG',al?x-a:x,10+(h-b)/2,a,b); };
  const parte=en=>{ if(en) doc.addPage(); lingua.push(doc.internal.getNumberOfPages()); poe(afwp,15,26,24); poe(logo,195,26,24,1); const T=(t,y,s,c,st2='bold')=>{ doc.setFont('helvetica',st2); doc.setFontSize(s); doc.setTextColor(...c); const L=doc.splitTextToSize(irWin(t),122); doc.text(L,105,y,{align:'center'}); return y+L.length*s*.42; };
    let y=T((en?DN[k].en:DN[k].pt).toUpperCase(),17,17,[0,113,58]); if(k==='ir') y=T(en?'Supplement to RRS Appendix S':'Suplemento ao Apêndice S das RRV',y,10,[70,80,75],'normal'); y=T(en?d.nomeEn:d.nome,y+1.5,11.5,[20,30,24]); y=T((en?dDatas(d.dia1,d.dia2,1).replace(/^(from|on) /,''):dDatas(d.dia1,d.dia2).replace(/^(de|no dia) /,''))+(d.campo?' · '+irFim(d.campo):''),y+.5,9.5,[70,80,75],'normal');
    y=Math.max(y,36); doc.setDrawColor(211,18,27); doc.setLineWidth(.8); doc.line(15,y,195,y); doc.setTextColor(0); ctx.y=y+7; if(!en){ ctx.nota=[doc.internal.getNumberOfPages(),y+3.6]; ctx.y+=3; }
    let cap=null; dSecoes(k,d,st,en).forEach(s=>{ if(s.num==='pre'){ s.blocos.forEach(b=>irPara(doc,ctx,b.text,15,180,10.5)); ctx.y+=2; return; }
      if(s.cap!==cap){ cap=s.cap; ctx.y+=2.5; ctx.cabe(s.blocos.some(b=>b.t==='tab')?46:20); doc.setTextColor(0,113,58); doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.text(irWin(parseInt(s.num,10)+'  '+cap),15,ctx.y); doc.setTextColor(0); ctx.y+=6; }
      ctx.cabe(s.blocos.some(b=>b.t==='tab')?34:12); doc.setTextColor(0); if(s.num.includes('.')){ doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.text(s.num,15,ctx.y); }
      s.blocos.forEach(b=>{ if(b.t==='p'){ irPara(doc,ctx,b.text,27,168,10); ctx.y+=1.8; } else irTabela(doc,ctx,b,27,168); }); }); };
  parte(false); if(op.assina){ ctx.y+=5; ctx.cabe(14); irPara(doc,ctx,`Publicado por ${op.assina}${op.cargo&&op.cargo!==op.assina?` (${op.cargo})`:''} em ${new Date().toLocaleString('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}.`,15,180,9); }
  parte(true);
  if(k==='ir'){ doc.addPage(); ctx.y=20; irCaixa(doc,ctx,['ANEXO A · PERCURSOS / ANNEX A · COURSES'],12); const U=[...new Set(d.auto.cls.map(c=>d.k[c.id].perc))].filter(x=>PERC[x]); const y=ctx.y+4, w=180/Math.max(U.length,2);
    U.forEach((u,i)=>{ const x=15+i*w+(w-60)/2+(U.length===1?w/2:0); dPercurso(doc,x,y,u,d); }); ctx.y=y+106;
    U.forEach(u=>{ irPara(doc,ctx,`**${PERC_N[u].join(' / ')}**`,15,180,10); irPara(doc,ctx,PERC[u],15,180,10); irPara(doc,ctx,d.auto.cls.filter(c=>d.k[c.id].perc===u).map(c=>c.n).join(', '),15,180,10); ctx.y+=3; });
    if(d.ldPrev) irPara(doc,ctx,'Longa distância: percurso publicado no Quadro Oficial de Avisos. / Long distance: course posted on the official notice board.',15,180,10);
    const img=E.mapaB64&&d.mapa?'data:image/jpeg;base64,'+E.mapaB64:null; if(img){ doc.addPage(); ctx.y=20; irCaixa(doc,ctx,['ANEXO B · CAMPO DE REGATAS / ANNEX B · RACING AREA'],12); const ip=doc.getImageProperties(img); let a=180,h=a*ip.height/ip.width; if(h>fim-ctx.y){ h=fim-ctx.y; a=h*ip.width/ip.height; } doc.addImage(img,'JPEG',105-a/2,ctx.y,a,h); } }
  const n=doc.internal.getNumberOfPages(); doc.setPage(ctx.nota[0]); doc.setFont('helvetica','italic'); doc.setFontSize(8.5); doc.setTextColor(70,80,75); doc.text(`English version: page ${lingua[1]}`,195,ctx.nota[1],{align:'right'});
  for(let i=1;i<=n;i++){ doc.setPage(i); if(faixa) patFaixa(doc,PI.logos,268,11); doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(79,101,88); doc.text(irWin(`${ASSOC} · ${i>=lingua[1]?DN[k].en:DN[k].pt} · ${st.name}${op.versao>1?` · versão ${op.versao}`:''}`),15,288); doc.text(`${i} / ${n}`,195,288,{align:'right'});
    if(op.previa){ doc.saveGraphicsState(); doc.setGState(new doc.GState({opacity:.2})); doc.setTextColor(204,26,26); doc.setFont('helvetica','bold'); doc.setFontSize(28); doc.text('PRÉ-VISUALIZAÇÃO – NÃO APROVADO',38,222,{angle:45}); doc.restoreGraphicsState(); } }
  return new Uint8Array(doc.output('arraybuffer')); }
/* Logótipo do clube em PNG (o jsPDF não aceita todos os formatos) */
function irLogoPng(src){ return new Promise(ok=>{ if(!src) return ok(null); const im=new Image(); im.crossOrigin='anonymous';
  im.onload=()=>{ try{ const c=document.createElement('canvas'), k=Math.min(1,600/Math.max(im.width,im.height)); c.width=Math.round(im.width*k)||300; c.height=Math.round(im.height*k)||300; c.getContext('2d').drawImage(im,0,0,c.width,c.height); ok({url:c.toDataURL('image/png'),w:c.width,h:c.height}); }catch(e){ ok(null); } };
  im.onerror=()=>ok(null); im.src=src; }); }
/* Aditamento no formato de «Aviso aos Concorrentes» */
async function irAviso(lib,st,E,d,op){
  const doc=new lib.jsPDF({unit:'mm',format:'a4'}), logo=await irLogoPng(st.club&&Object.assign({},LOGO_BASE,S.logos||{})[st.club]), afwp=await irLogoPng(LOGO_AFWP);
  const B=(t,x,y,size,al,estilo='bold')=>{ doc.setFont('helvetica',estilo); doc.setFontSize(size); doc.text(irWin(t),x,y,al?{align:al}:undefined); };
  doc.setDrawColor(0); doc.setTextColor(0); doc.setLineWidth(.25);
  const poe=(l,cx,cy,maxW,maxH)=>{ if(!l) return; const k=Math.min(maxW/l.w,maxH/l.h), w=l.w*k, h=l.h*k; doc.addImage(l.url,'PNG',cx-w/2,cy-h/2,w,h); };
  poe(afwp,37,42,46,30); poe(logo,177,42,32,32);
  B(NOME_CAMP,109,40,21,'center'); B(`Etapa ${st.name}`,109,52,21,'center');
  const marca={CP:1,CR:2}[op.papel]||0; ['Autoridade Organizadora','Comissão de Protestos','Comissão de Regatas'].forEach((n,i)=>{ const y=73+i*5.5; doc.rect(28,y,7.5,5.5); if(i===marca) B('x',31.75,y+3.9,11,'center'); B(n,37.5,y+4,11); });
  B('AVISO AOS',129,83,24,'center'); B('CONCORRENTES',129,98,24,'center'); B('NOTICE TO COMPETITORS',129,105,9.5,'center','normal');
  doc.setFillColor(0,113,58); doc.rect(171,73,27,26,'F'); doc.setTextColor(255); B(String(op.aditamento),184.5,91,40,'center','normal'); doc.setTextColor(0);
  B('Assunto:',25,120,11); doc.rect(45,115.2,127,6.4); B(op.livre?op.livre.assunto:'Alteração às Instruções de Regata / Change to Sailing Instructions',47,119.9,10.5);
  const ctx={y:130, cabe(h){ if(this.y+h>272){ doc.addPage(); this.y=22; } }};
  const bloco=b=>{ if(b.t==='p'){ irPara(doc,ctx,b.text,36,160,11); ctx.y+=2; return; }
    if(!b.solta||(b.head||[]).some(h=>String(h||'').trim())){ irTabela(doc,ctx,b,36,160); return; } /* linhas alteradas de uma tabela com cabeçalho levam sempre o cabeçalho */
    doc.autoTable({body:b.rows.map(r=>r.map(irWin)),startY:ctx.y-4,margin:{left:36,right:14,top:22,bottom:25},theme:'plain',styles:{font:'helvetica',fontSize:11,cellPadding:{top:1,bottom:1,left:0,right:3},textColor:[0,0,0]},rowPageBreak:'avoid'}); ctx.y=doc.lastAutoTable.finalY+5; };
  if(op.livre){ String(op.livre.texto||'').split(/\n+/).filter(t=>t.trim()).forEach(t=>{ irPara(doc,ctx,t.trim(),36,160,11); ctx.y+=3; }); }
  else ctx.y+=2;
  const parteAv=(L,en)=>{ let cap=null; if(en&&L.length){ ctx.y+=4; ctx.cabe((L[0].blocos||[]).some(b=>b.t==='tab')?62:40); irPara(doc,ctx,'**ENGLISH VERSION**',36,160,11); ctx.y+=3; }
    L.forEach(a=>{ ctx.cabe((a.blocos||[]).some(b=>b.t==='tab')?40:26); if(a.cap!==cap){ cap=a.cap; if(cap) irPara(doc,ctx,`**${parseInt(a.num,10)}. ${cap}**`,36,160,11); ctx.y+=2; }
      irPara(doc,ctx,a.num==='pre'?(en?'**Preamble**':'**Preâmbulo**'):`**${a.num}** ${a.fora?(en?'– deleted.':'– eliminada.'):(en?'is changed to:':'passa a ter a seguinte redação:')}`,36,160,11); ctx.y+=2; (a.blocos||[]).forEach(bloco); ctx.y+=2; }); };
  parteAv(op.alteracoes,false); parteAv(op.alteracoesEn||[],true);
  if(op.mapaMudou){ ctx.cabe(20); irPara(doc,ctx,'**Anexo B / Annex B**',36,160,11); ctx.y+=3; irPara(doc,ctx,d.mapa?'O mapa é substituído pelo que segue em anexo. / The map is replaced by the attached one.':'O mapa é retirado. / The map is deleted.',36,160,11); }
  ctx.y+=14; ctx.cabe(16); const agora=new Date();
  if(op.assina){ B(op.assina,36,ctx.y,11,null,'normal'); ctx.y+=6; if(op.cargo){ B(op.cargo,36,ctx.y,11,null,'normal'); ctx.y+=6; } B(agora.toLocaleDateString('pt-PT',{day:'2-digit',month:'2-digit',year:'numeric'})+' às '+agora.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}),36,ctx.y,11,null,'normal'); }
  const img=op.mapaMudou&&(E.mapaB64&&d.mapa?'data:image/jpeg;base64,'+E.mapaB64:null);
  if(img){ doc.addPage(); const ctx2={y:20,cabe(){}}; irCaixa(doc,ctx2,['ANEXO B · CAMPO DE REGATAS / ANNEX B · RACING AREA'],12);
    const ip=doc.getImageProperties(img); let w=180, h=w*ip.height/ip.width; if(h>265-ctx2.y){ h=265-ctx2.y; w=h*ip.width/ip.height; }
    doc.addImage(img,'JPEG',105-w/2,ctx2.y,w,h); }
  (op.livre?op.livre.imgs||[]:[]).forEach(u=>{ doc.addPage(); const ip=doc.getImageProperties(u); let w=180, h=w*ip.height/ip.width; if(h>262){ h=262; w=h*ip.width/ip.height; } doc.addImage(u,'JPEG',105-w/2,15,w,h); });
  const PI=await patPdfLogos(st), faixa=!!(PI&&PI.onde&&PI.onde.ir&&PI.logos.length);
  const n=doc.internal.getNumberOfPages();
  for(let i=1;i<=n;i++){ doc.setPage(i); doc.setTextColor(0); if(faixa) patFaixa(doc,PI.logos,274,10); if(n>1) B(`Página ${i} de ${n}`,196,287,8,'right','normal');
    if(op.previa){ doc.saveGraphicsState(); doc.setGState(new doc.GState({opacity:.22})); doc.setTextColor(204,26,26); doc.setFont('helvetica','bold'); doc.setFontSize(28); doc.text('PRÉ-VISUALIZAÇÃO – NÃO APROVADO',38,222,{angle:45}); doc.restoreGraphicsState(); } }
  return new Uint8Array(doc.output('arraybuffer'));
}

/* ---- Avisos aos concorrentes (texto, imagens e PDF; sem aprovação) ---- */
const AVC={m:{}};
const avcEstado=id=>AVC.m[id]||(AVC.m[id]={assunto:'',texto:'',imgs:[],pdfs:[],busy:false});
function avcImagem(file){ return new Promise((ok,no)=>{ const fr=new FileReader(); fr.onerror=()=>no(new Error('Não foi possível ler a imagem.')); fr.onload=()=>{ const im=new Image(); im.onerror=()=>no(new Error('Imagem inválida.')); im.onload=()=>{ const k=Math.min(1,1800/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); ok(c.toDataURL('image/jpeg',.82)); }; im.src=fr.result; }; fr.readAsDataURL(file); }); }
function avcPdfFicheiro(file){ return new Promise((ok,no)=>{ const fr=new FileReader(); fr.onerror=()=>no(new Error('Não foi possível ler o PDF.')); fr.onload=()=>ok({nome:file.name,b64:String(fr.result).split(',')[1]||''}); fr.readAsDataURL(file); }); }
function secAvc(filt){
  const list=S.stages.filter(s=>podeAviso(s)&&(!filt||filt(s)));
  if(!list.length) return '<div class="empty">Não tem etapas para publicar avisos.</div>';
  if(!list.some(s=>s.id===V.stage)){ const nx=nextStage(); V.stage=(nx&&list.some(s=>s.id===nx.id)?nx:list[0]).id; }
  const st=stage(V.stage), e=avcEstado(st.id), dis=e.busy?'disabled':'';
  const tabs=list.length>1&&!filt?`<div class="tabs" role="group" aria-label="Etapa">${list.map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${esc(s.name)}</button>`).join('')}</div>`:'';
  const E=irEstado(st.id); if(!E.lido&&!E.err){ irLer(st); return tabs+'<p class="mute">A carregar…</p>'; }
  const pub=!E.err&&E.rec&&E.rec.pub, opts=[...(pub&&dSemHora(pub.dados).length&&gereIR(st)?[['hora','Hora da 1.ª regata do dia']]:[]),...(!E.err&&(gereIR(st)||pub)?[['ir','Alteração às Instruções de Regata']]:[]),['outro','Outro assunto']];
  const tipo=opts.some(o=>o[0]===e.tipo)?e.tipo:'outro';
  const sel=`<h2 style="margin:4px 0 10px">Avisos aos concorrentes · ${esc(st.name)}</h2><div class="card" style="margin-bottom:14px"><label class="fld" style="margin:0"><span>Assunto do aviso · ${esc(st.name)}</span><select data-avc="tipo" ${dis}>${opts.map(([k,n])=>`<option value="${k}" ${k===tipo?'selected':''}>${n}</option>`).join('')}</select></label></div>`;
  if(tipo==='hora') return tabs+sel+irHoraCard(st,E);
  if(tipo==='ir') return tabs+sel+secIR(s=>s.id===st.id,true);
  return tabs+sel+`<div class="card">
    <p class="note">Para qualquer assunto que não seja a hora da 1.ª regata do dia nem uma alteração aos campos das Instruções de Regata: informações da Comissão de Protestos, ajustes ao programa, notas com imagem, etc. É publicado <b>logo</b>, sem aprovação, nos documentos e no Quadro Oficial de Avisos, como <b>n.º ${irProxAdit(st)}</b> (a mesma numeração dos aditamentos).</p>
    <label class="fld"><span>Assunto (título do aviso)</span><input data-avc="assunto" maxlength="80" value="${esc(e.assunto)}" placeholder="ex.: Alteração ao programa" ${dis}></label>
    <label class="fld"><span>Texto (uma linha em branco separa parágrafos; **negrito** com asteriscos duplos)</span><textarea data-avc="texto" rows="8" ${dis}>${esc(e.texto)}</textarea></label>
    <div class="grid2"><div><span class="note">Imagens (JPG ou PNG; seguem em páginas a seguir ao aviso)</span><br><input type="file" accept="image/*" multiple data-avcimg="1" ${dis}>
      ${e.imgs.map((u,i)=>`<div class="row" style="gap:8px;margin-top:6px"><img src="${u}" alt="" style="height:48px;border:1px solid #ccc"><button class="sm ghost" data-act="avcdel" data-k="imgs" data-i="${i}" aria-label="Remover imagem" ${dis}>✕</button></div>`).join('')}</div>
    <div><span class="note">PDF anexo (junta-se ao aviso)</span><br><input type="file" accept="application/pdf" multiple data-avcpdf="1" ${dis}>
      ${e.pdfs.map((f,i)=>`<div class="row" style="gap:8px;margin-top:6px"><span>${esc(f.nome)}</span><button class="sm ghost" data-act="avcdel" data-k="pdfs" data-i="${i}" aria-label="Remover PDF" ${dis}>✕</button></div>`).join('')}</div></div>
    <div class="row" style="margin-top:12px"><button data-act="avcprever" ${dis}>Pré-visualizar PDF</button><button class="pri" data-act="avcpub" ${dis}>Publicar aviso</button></div></div>`;
}
async function avcPdf(st,e,previa){
  if(e.pdfs.length) await pdfJunta(); const lib=await irLibs(), {PDFDocument}=window.PDFLib||{}, n=irProxAdit(st);
  const base=await irAviso(lib,st,{},{},{aditamento:n,alteracoes:[],livre:{assunto:e.assunto.trim(),texto:e.texto,imgs:e.imgs},assina:previa?'':CAP.me||'',cargo:isAdmin()?'AFWP':CARGOS[cargoEm(st)]||'Clube organizador',papel:irPapel(st),previa});
  if(!e.pdfs.length) return base;
  const out=await PDFDocument.load(base);
  for(const f of e.pdfs){ let src; try{ src=await PDFDocument.load(Uint8Array.from(atob(f.b64),c=>c.charCodeAt(0))); }catch(x){ throw new Error('O PDF «'+f.nome+'» não pôde ser lido (protegido ou danificado).'); }
    (await out.copyPages(src,src.getPageIndices())).forEach(pg=>out.addPage(pg)); }
  return await out.save();
}
function avcValida(e){ if(!e.assunto.trim()) return 'Indique o assunto.'; if(!e.texto.trim()&&!e.imgs.length&&!e.pdfs.length) return 'Escreva o texto ou junte uma imagem ou um PDF.'; return ''; }
async function avcClick(a,t){
  const st=stage(V.stage); if(!st) return; const e=avcEstado(st.id);
  if(a==='avcdel'){ e[t.dataset.k].splice(+t.dataset.i,1); render(); return; }
  const erro=avcValida(e); if(erro){ V.msg=['err',erro]; render(); return; }
  if(a==='avcprever'){ const w=navigator.pdfViewerEnabled===false?null:window.open('','_blank'); V.msg=['warn','A criar a pré-visualização…']; render();
    try{ const bytes=await avcPdf(st,e,true), url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      if(w) w.location=url; else { const l=document.createElement('a'); l.href=url; l.download='Aviso_previsualizacao.pdf'; document.body.appendChild(l); l.click(); l.remove(); }
      setTimeout(()=>URL.revokeObjectURL(url),600000); V.msg=null; }
    catch(x){ if(w) w.close(); V.msg=['err','Não foi possível criar o PDF: '+String(x&&x.message||x)]; }
    render(); return; }
  if(a==='avcpub'){ askConfirm(`Publicar o Aviso n.º ${irProxAdit(st)} da etapa ${st.name}? Fica logo público, sem aprovação.`,async()=>{
    V.msg=['warn','A criar o PDF…']; e.busy=true; render();
    try{ await recarregarEstado(); const n=irProxAdit(st), bytes=await avcPdf(st,e,false);
      let r; try{ r=JSON.parse(await gasCall('irAvisoPub',CAP.code||'',st.id,u8b64(bytes),n,e.assunto.trim(),e.texto.replace(/\s+/g,' ').trim().slice(0,300))); }catch(x){ r={ok:false,code:'erro',msg:String(x&&x.message||x)}; }
      e.busy=false;
      if(r.ok){ delete AVC.m[st.id]; await recarregarEstado(); V.msg=['ok',`Publicado o Aviso n.º ${n} nos documentos e no quadro de avisos.`]; }
      else V.msg=['err',IR_ERROS[r.code]||'Não foi possível ('+(r.msg||r.code)+').']; }
    catch(x){ e.busy=false; V.msg=['err','Não foi possível criar o PDF: '+String(x&&x.message||x)]; }
    render(); }); }
}
document.addEventListener('input',ev=>{ const t=ev.target; if(t.dataset&&t.dataset.avc&&V.stage) avcEstado(V.stage)[t.dataset.avc]=t.value; });
document.addEventListener('change',async ev=>{ const t=ev.target; if(t.dataset&&t.dataset.avc==='tipo'&&V.stage){ V.msg=null; render(); return; } if(!t.dataset||!(t.dataset.avcimg||t.dataset.avcpdf)||!V.stage) return; const e=avcEstado(V.stage);
  try{ for(const f of [...t.files]){ if(t.dataset.avcimg) e.imgs.push(await avcImagem(f)); else { if(f.size>8e6) throw new Error('O PDF «'+f.name+'» é demasiado grande (máx. 8 MB).'); e.pdfs.push(await avcPdfFicheiro(f)); } } V.msg=null; }
  catch(x){ V.msg=['err',String(x&&x.message||x)]; }
  render(); });

/* ---- ecrã ---- */
const irRico=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const irBlocoHtml=b=>b.t==='p'?`<p style="margin:4px 0">${irRico(b.text)}</p>`:`<div class="scroll" style="margin:4px 0"><table><thead><tr>${b.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td style="white-space:normal">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const IR_EST={rascunho:['b-prov','Rascunho, por publicar'],submetido:['b-prov','Submetido: aguarda aprovação'],devolvido:['b-prov','Devolvido ao clube'],publicado:['b-conf','Publicado']};
function irHoraCard(st,E){ const pub=E.rec&&E.rec.pub, L=pub?dSemHora(pub.dados):[]; if(!L.length||!gereIR(st)) return ''; if(!L.some(r=>r.data===E.horaDia)) E.horaDia=(L.find(r=>r.data>hojeISO())||L[0]).data;
  return `<div class="card" style="margin-bottom:14px" data-doc="ir"><h3 style="margin-top:0">Hora da 1.ª regata do dia</h3><p class="note">Publica logo, em português e inglês, o aditamento com a hora que estava «a anunciar». Não precisa de aprovação.</p>
    <div class="row"><select data-dhora="horaDia" aria-label="Dia">${L.map(r=>`<option value="${r.data}" ${r.data===E.horaDia?'selected':''}>${esc(dData(r.data))}</option>`).join('')}</select><input type="time" data-dhora="hora2" aria-label="Hora do sinal de advertência" value="${esc(E.hora2||'')}"><button class="pri" data-act="ddhora" ${E.busy?'disabled':''}>Publicar aditamento</button></div></div>`; }
function secIR(filt,soIR){
  const list=S.stages.filter(s=>podeEditarIR(s)&&(!filt||filt(s))); if(!list.length) return '<div class="empty">Não tem etapas para preparar estes documentos.</div>';
  if(!list.some(s=>s.id===V.stage)){ const nx=nextStage(); V.stage=(nx&&list.some(s=>s.id===nx.id)?nx:list[0]).id; }
  const st=stage(V.stage), g=gereIR(st), k=soIR||!g?'ir':V.dk==='ir'?'ir':'adr', E=dEstado(k,st.id), N=DN[k];
  const tabs=(list.length>1&&!filt?`<div class="tabs" role="group" aria-label="Etapa">${list.map(s=>`<button class="tab" data-stage="${s.id}" aria-pressed="${s.id===V.stage}">${esc(s.name)}</button>`).join('')}</div>`:'')+(soIR||!g?'':`<div class="tabs" role="group" aria-label="Documento">${['adr','ir'].map(x=>`<button class="tab" data-act="ddqual" data-k="${x}" aria-pressed="${x===k}">${DN[x].pt}</button>`).join('')}</div>`);
  if(!E.lido){ dLer(k,st); return tabs+'<p class="mute">A carregar…</p>'; }
  if(E.err) return tabs+`<div data-doc="${k}"><div class="msg err">${esc(E.err)}</div><button class="sm" data-act="ddrecarregar">Recarregar</button></div>`;
  if(!g&&!(E.rec&&E.rec.pub)) return tabs+'<div class="empty">Pode preparar aditamentos depois de as Instruções de Regata desta etapa serem publicadas pelo editor.</div>';
  const rec=E.rec, estado=rec?rec.estado:'', fechado=estado==='submetido', pub=rec&&rec.pub, d=fechado?E.dados:dSync(st,E.dados), dis=fechado||E.busy?'disabled':'', adit=k==='ir'&&!!pub, aprova=podeAprovarIR(st,k), K=d.auto.cls;
  const inp=(c,l,x='')=>`<label class="fld"><span>${l}</span><input data-d="${c}" value="${esc(d[c]==null?'':d[c])}" ${x} ${dis}></label>`, area=(c,l,r,ph='')=>`<label class="fld"><span>${l}</span><textarea data-d="${c}" rows="${r}" placeholder="${esc(ph)}" ${dis}>${esc(d[c]||'')}</textarea></label>`;
  const cx=(c,l)=>`<label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" data-d="${c}" ${d[c]?'checked':''} ${dis} style="width:20px;height:20px;min-height:0;flex:none"><span>${l}</span></label>`, sel=(c,v,O,l)=>`<select data-d="${c}" aria-label="${esc(l)}" ${dis} style="${/^k\./.test(c)?'max-width:14em':''}">${O.map(([a,b])=>`<option value="${a}" ${a===v?'selected':''}>${esc(b)}</option>`).join('')}</select>`;
  const fsel=(c,l,O)=>`<label class="fld"><span>${l}</span>${sel(c,d[c],O,l)}</label>`, num='type="number" min="0" inputmode="numeric" style="max-width:8em"', dup=(c,l,r)=>`<div class="grid2">${area(c,l+' (português)',r)}${area(c+'En',l+' (inglês)',r)}</div>`;
  const O=x=>Object.entries(x).map(([a,b])=>[a,Array.isArray(b)?b[0]:b]);
  const porClasse=C=>`<div class="scroll"><table><thead><tr><th class="stick">Classe</th>${C.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${K.map(c=>`<tr><td class="stick"><b>${esc(c.n)}</b></td>${C.map(([f,l,op,w])=>`<td>${op?sel(`k.${c.id}.${f}`,d.k[c.id][f],op,l+' '+c.n):`<input class="small" style="width:${w||'5em'}" data-d="k.${esc(c.id)}.${f}" value="${esc(d.k[c.id][f]||'')}" aria-label="${esc(l+' '+c.n)}" ${dis}>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const prog=`<div class="scroll"><table><thead><tr><th>Dia</th><th>Hora</th><th>Até</th><th>Acontecimento</th><th></th></tr></thead><tbody>${(d.programa||[]).map((r,i)=>`<tr><td><input type="date" data-d="programa.${i}.data" value="${esc(r.data||'')}" aria-label="Dia" ${dis}></td><td><input type="time" data-d="programa.${i}.h" value="${esc(r.h||'')}" aria-label="Hora" ${dis}>${r.ev==='adv'&&!r.h?'<div class="note">a anunciar</div>':''}</td><td><input type="time" data-d="programa.${i}.ate" value="${esc(r.ate||'')}" aria-label="Até" ${dis}></td><td>${sel(`programa.${i}.ev`,r.ev,O(EV).map(([a,b])=>[a,b||'Outro…']),'Acontecimento')}${r.ev==='outro'?`<div style="margin-top:4px"><input data-d="programa.${i}.pt" value="${esc(r.pt||'')}" placeholder="em português" aria-label="Acontecimento em português" ${dis}> <input data-d="programa.${i}.en" value="${esc(r.en||'')}" placeholder="em inglês" aria-label="Acontecimento em inglês" ${dis}></div>`:''}</td><td><button class="sm ghost" data-act="dddel" data-k="programa" data-i="${i}" aria-label="Remover linha" ${dis}>✕</button></td></tr>`).join('')}</tbody></table></div><button class="sm ghost" data-act="ddadd" data-k="programa" ${dis}>+ Linha</button><p class="note">Um sinal de advertência sem hora sai como «A anunciar». Nas Instruções publicadas, a hora publica-se depois com um botão.</p>`;
  const alvoD=d.dia1?dMais(d.dia1,-N.dias):'', tarde=alvoD&&alvoD<hojeISO();
  const cima=`<div class="card" style="margin-bottom:14px"><h2 style="margin-bottom:6px">${N.pt} · ${esc(st.name)}</h2><p style="margin:0"><span class="badge ${(IR_EST[estado]||['b-none'])[0]}">${(IR_EST[estado]||['','Por preencher (valores habituais)'])[1]}</span>${pub?` <span class="note">Em vigor desde ${esc(quandoTxt(pub.at))}${(rec.ads||[]).length?` · ${rec.ads.length} aditamento(s)`:''}${pub.v>1?` · versão ${pub.v}`:''}</span>`:''}</p>
    ${!pub&&alvoD?`<p class="note">Os Regulamentos da FPV pedem a publicação ${N.dias} dias antes da prova: até <b>${esc(dExt(alvoD))}</b>${tarde?' (já passou)':''}.</p>`:''}
    <p class="note">Escreve-se uma vez e sai em português e em inglês, no mesmo PDF. As classes, as categorias, os descartes, a longa distância e a frota conjunta vêm da Administração.${k==='ir'?' Este documento completa o Apêndice S das RRV, que são as Instruções Padrão da FPV.':''}</p>
    ${!st.clsT&&!st.prova?'<div class="msg warn">As classes desta etapa ainda não estão gravadas, por isso aparecem todas. Grave-as em Administração → Calendário e regras.</div>':''}
    ${!rec&&E.deAdr?'<div class="msg ok">Nome, datas, programa e número de regatas vieram do Anúncio de Regata desta etapa.</div>':''}${!rec&&E.base?`<div class="msg warn">Vem preenchido com os valores da época <b>${esc(E.base)}</b>. Confirme tudo antes de publicar.</div>`:''}
    ${estado==='devolvido'?`<div class="msg warn"><b>Motivo da devolução:</b> ${esc(rec.motivo||'')}</div>`:''}
    ${adit&&!fechado?`<p class="note">As Instruções já estão publicadas. O que mudar aqui sai como <b>Aditamento n.º ${irProxAdit(st)}</b>, logo público e sem aprovação.</p>`:''}
    ${rec&&(rec.hist||[]).length?`<details><summary>Histórico</summary><ul class="log">${rec.hist.slice().reverse().map(h=>`<li>${esc(h.at)} · ${esc(h.by)} · ${esc(h.txt)}</li>`).join('')}</ul></details>`:''}</div>`;
  const imgMapa=E.mapaB64&&d.mapa?'data:image/jpeg;base64,'+E.mapaB64:'';
  const comum=`<h3 style="margin-top:0">Prova</h3>${inp('nome','Nome da prova (português)')}${inp('nomeEn','Nome da prova (inglês)')}<div class="grid2"><div>${inp('org','Clube organizador')}${inp('campo','Campo de regatas','placeholder="ex.: Baía de Lagos"')}${inp('local','Secretariado da prova')}</div><div>${inp('dia1','1.º dia de regatas','type="date"')}${inp('dia2','Último dia','type="date"')}${inp('apoios','Apoios (nomes, separados por vírgulas)')}</div></div><h3>Programa</h3>${prog}`;
  const fecho=`<h3>Disposições adicionais (opcional)</h3>${dup('extra','Texto, um parágrafo por linha',3)}${fsel('prev','Se as duas línguas não disserem o mesmo, vale o texto em',[['pt','português'],['en','inglês']])}`;
  const form=k==='adr'?`<div class="card" style="margin-bottom:14px">${comum}
    <h3>Classes: regatas e taxas</h3>${porClasse([['n','Regatas'],['dia','Máx. por dia'],['taxa','Taxa (€)']])}<div class="grid2">${inp('ultimaAdv','No último dia, sem sinal de advertência depois das','type="time"')}${inp('minValida','Regatas para a prova ser válida',num)}</div>
    <h3>Inscrição</h3>${inp('inscLink','Endereço das inscrições')}<div class="grid2">${inp('inscData','Data limite','type="date"')}${inp('inscHora','Hora limite','type="time"')}${inp('agravo','Acréscimo fora de prazo (%)',num)}</div>${dup('pag','Pagamento (opcional: IBAN, prazo)',2)}
    <h3>Prémios, seguro e contactos</h3><div class="grid2">${inp('premGeral','Premiados na geral de cada classe',num)}${inp('premCat','Premiados em cada categoria (0 = nenhum)',num)}${inp('seguro','Seguro mínimo (€)','inputmode="numeric"')}${inp('irData','Instruções disponíveis a partir de','type="date"')}${inp('email','E-mail','type="email"')}${inp('tel','Telefone (opcional)','type="tel"')}</div>${fecho}</div>`
  :`<div class="card" style="margin-bottom:14px">${comum}
    <h3>Locais e avisos</h3><div class="grid2">${inp('mastro','Mastro de sinais')}${inp('sala','Sala de audiências')}${inp('espera','4.3 Bandeira D: esperar em terra, em… (opcional)')}</div>${cx('quadroWa','Avisos também no grupo de WhatsApp, só para informação')}<div class="grid2">${inp('altHora','3.1 Alterações às IR até às','type="time"')}${inp('progHora','3.1 Alterações ao programa até às (véspera)','type="time"')}${inp('minSR','4.2 SR em terra: minutos',num)}${inp('minD','4.3 Bandeira D: minutos',num)}</div>
    <h3>Regatas de cada classe</h3>${porClasse([['n','Regatas'],['dia','Máx. por dia'],['band','Bandeira',O(BAND)],['perc','Percurso',Object.keys(PERC).map(x=>[x,PERC_N[x][0]])]])}
    <h3>Vento (nós) e tempos (minutos)</h3>${porClasse([['vmin','Vento mín.'],['vmax','Máx. médio'],['raj','Rajada máx.'],['b1','Baliza 1'],['lim','Regata'],['jan','Após o 1.º'],['alvo','Alvo',null,'7em']])}
    <div class="grid2">${inp('maxSeguidas','Regatas seguidas, no máximo',num)}${inp('ultimaAdv','5.4 No último dia, sem sinal de advertência depois das','type="time"')}${inp('minValida','Regatas para a prova ser válida',num)}</div>${cx('ldPrev','Pode haver regata de longa distância')}
    <h3>Balizas</h3><div class="scroll"><table><thead><tr><th>Baliza</th><th>Forma</th><th>Cor</th><th></th></tr></thead><tbody>${(d.balizas||[]).map((b,i)=>`<tr><td>${sel(`balizas.${i}.b`,b.b,O(BALIZA),'Baliza')}</td><td>${sel(`balizas.${i}.f`,b.f,O(FORMAS),'Forma')}</td><td>${sel(`balizas.${i}.c`,b.c,O(CORES_B),'Cor')}</td><td><button class="sm ghost" data-act="dddel" data-k="balizas" data-i="${i}" aria-label="Remover linha" ${dis}>✕</button></td></tr>`).join('')}</tbody></table></div><button class="sm ghost" data-act="ddadd" data-k="balizas" ${dis}>+ Linha</button>
    <h3>Largada</h3><div class="grid2">${fsel('seq','Sequência',[['3','3 – 2 – 1 – 0 minutos'],['5','5 – 4 – 1 – 0 minutos']])}${fsel('prep','Bandeira de preparação',[['U','U'],['UN','U ou negra'],['IUN','I, U ou negra'],['N','Negra'],['P','P']])}${inp('dns','DNS a quem não largar em (minutos)',num)}</div>${cx('verde','Bandeira verde: largar amurado a estibordo')}${cx('finSep','Largadas da Formula Fin separadas das restantes classes')}
    <h3>Protestos e segurança</h3><div class="grid2">${inp('minProtesto','13.2 Tempo limite para protestar (minutos)',num)}${fsel('saidas','Controlo de saídas e entradas',[['ld','Só na longa distância'],['sempre','Sempre'],['nao','Não há']])}</div>${cx('aud','Audiências presenciais, à distância ou mistas')}${cx('prp','Penalização pós-regata de 30% (PRP)')}${cx('apP','Aplica-se o Apêndice P (regra 42)')}${cx('colete','Colete de flutuação obrigatório para todos')}
    ${dup('oficiais','Identificação das embarcações oficiais, se for diferente da habitual',2)}${fecho}
    <h3>Mapa do campo de regatas (Anexo B, opcional)</h3>${imgMapa?`<img class="photo" src="${imgMapa}" alt="Mapa do campo de regatas">`:'<p class="mute">Sem mapa.</p>'}${fechado?'':`<div class="row"><label class="btn" style="cursor:pointer">${imgMapa?'Trocar a imagem':'Escolher uma imagem'}<input type="file" accept="image/*" data-dmapa="1" style="display:none"></label><button type="button" data-act="ddmapa">Criar no mapa</button>${imgMapa?'<button type="button" class="ghost" data-act="ddsemmapa">Retirar</button>':''}</div>`}</div>`;
  const alt=pub?dAlteracoes(k,pub.dados,d,st):[], mm=k==='ir'&&irMapaMudou(E), ler=(en,n)=>`<details style="margin-top:8px"><summary>${n}</summary>${dSecoes(k,d,st,en).map(s=>`<p style="margin:10px 0 2px"><b>${s.num==='pre'?'':esc(s.num+(s.cap?' · '+s.cap:''))}</b></p>${s.blocos.map(irBlocoHtml).join('')}`).join('')}</details>`;
  const altBox=pub&&(alt.length||mm)?`<div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">Alterações em relação ao que está em vigor</h3>${alt.map(a=>`<p style="margin:8px 0 2px"><b>${a.num==='pre'?'Preâmbulo':esc(a.num+' · '+a.cap)}</b>${a.fora?' – eliminado':''}</p>${(a.blocos||[]).map(irBlocoHtml).join('')}`).join('')}${mm?'<p><b>Anexo B</b> – mapa</p>':''}</div>`:'';
  const acoes=`<div class="card"><h3 style="margin-top:0">Rever e publicar</h3>${ler(false,'Ler o texto em português')}${ler(true,'Ler o texto em inglês')}<div class="row" style="margin-top:12px"><button data-act="ddprever" ${E.busy?'disabled':''}>Pré-visualizar PDF</button>
    ${!fechado?`<button data-act="ddgravar" ${E.busy?'disabled':''}>Guardar rascunho</button><button class="pri" data-act="ddsubmeter" ${E.busy?'disabled':''}>${adit?'Publicar aditamento':aprova?(pub?'Publicar versão nova':'Publicar'):'Submeter para aprovação'}</button>`:`<button class="ghost" data-act="ddretirar" ${E.busy?'disabled':''}>Retirar o pedido (voltar a editar)</button>`}
    ${pub&&!fechado&&(alt.length||mm||estado!=='publicado')?'<button class="ghost" data-act="dddescartar">Descartar alterações</button>':''}<button class="ghost" data-act="ddrecarregar">Repor a versão gravada</button></div>
    ${fechado&&aprova?`<hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><h3 style="margin-top:0">Aprovação</h3><div class="row"><button class="pri" data-act="ddaprovar" ${E.busy?'disabled':''}>Aprovar e publicar</button></div><label class="fld" style="margin-top:12px"><span>Motivo (obrigatório para devolver)</span><textarea data-dmotivo="1" rows="2">${esc(E.motivo||'')}</textarea></label><button class="warn" data-act="dddevolver" ${E.busy?'disabled':''}>Devolver ao clube</button>`:''}
    ${fechado&&!aprova?`<p class="note">Aguarda a aprovação ${k==='ir'?'':'da AFWP ou '}do Presidente da Comissão de Regatas da etapa.</p>`:''}</div>`;
  return tabs+`<div data-doc="${k}">`+cima+(k==='ir'&&!soIR&&!fechado?irHoraCard(st,E):'')+(g&&k==='ir'?patCartao(st):'')+(fechado?'':form)+altBox+acoes+'</div>'; }
const dDoc=t=>{ const e=t.closest&&t.closest('[data-doc]'), k=e?e.dataset.doc:''; return k?{k,E:DK[k].m[V.stage]}:null; };
function ddClick(a,t){ if(a==='ddqual'){ V.dk=t.dataset.k; V.msg=null; render(); return; }
  const st=stage(V.stage), x=dDoc(t); if(!st||!x) return; const {k}=x, E=dEstado(k,st.id), N=DN[k];
  if(a==='ddrecarregar'){ const go=()=>{ delete DK[k].m[st.id]; V.msg=null; render(); }; if(E.dirty) askConfirm('Há alterações por guardar. Repor a versão gravada e perdê-las?',go); else go(); return; }
  if(!E.lido||!E.dados) return;
  if(a==='ddadd'){ const L=E.dados[t.dataset.k]=E.dados[t.dataset.k]||[]; L.push(t.dataset.k==='balizas'?{b:'per',f:'cil',c:'am'}:{data:(L[L.length-1]||{}).data||E.dados.dia1||'',h:'',ate:'',ev:'outro',pt:'',en:''}); E.dirty=true; render(); return; }
  if(a==='dddel'){ E.dados[t.dataset.k].splice(+t.dataset.i,1); E.dirty=true; render(); return; }
  if(a==='ddgravar'){ dGravar(k,st); return; } if(a==='ddsubmeter'){ dSubmeter(k,st); return; } if(a==='ddprever'){ dPrever(k,st); return; }
  if(a==='ddmapa'){ irMapaAbrir(st); return; } if(a==='ddsemmapa'){ E.dados.mapa=''; E.dirty=true; render(); return; }
  if(a==='ddaprovar'){ askConfirm(`Aprovar e publicar ${N.as} da etapa ${st.name}? Fica logo público, em português e inglês.${docsEtapa(st).some(q=>q.type===N.pt)?' Substitui o PDF que já está publicado.':''}`,()=>dPublicar(k,st,k==='ir'&&!!E.rec.pub)); return; }
  if(a==='dddevolver'){ const m=(E.motivo||'').trim(); if(!m){ V.msg=['err','Escreva o motivo da devolução.']; render(); return; } dPedir(k,st,'Devolver',[E.rec.ver,m],'Devolvido ao clube, com o motivo.').then(r=>{ if(r.ok){ E.rec=r[k]; E.motivo=''; render(); } }); return; }
  if(a==='ddretirar'){ dPedir(k,st,'Retirar',[E.rec.ver],'Pedido retirado. Pode voltar a editar.').then(r=>{ if(r.ok){ E.rec=r[k]; render(); } }); return; }
  if(a==='dddescartar'){ askConfirm('Descartar as alterações e voltar ao que está em vigor?',async()=>{ const r=await dPedir(k,st,'Descartar',[],'Alterações descartadas.'); if(r.ok){ delete DK[k].m[st.id]; render(); } }); return; }
  if(a==='ddhora'){ const h=E.hora2||'', dia=E.horaDia; if(!/^\d{2}:\d{2}$/.test(h)){ V.msg=['err','Indique a hora.']; render(); return; } askConfirm(`Publicar o Aditamento n.º ${irProxAdit(st)}: sinal de advertência da 1.ª regata de ${irDM(dia)} às ${h}? Fica logo público.`,()=>{ E.hora2=''; dHora(st,dia,h); }); } }
function dValor(t){ const x=dDoc(t); if(!x||!x.E) return; const E=x.E; if(t.dataset.dmotivo){ E.motivo=t.value; return; } if(t.dataset.dhora){ E[t.dataset.dhora]=t.value; return; }
  if(!t.dataset.d||!E.dados) return; const p=t.dataset.d.split('.'), u=p.pop(); let o=E.dados; p.forEach(c=>{ o=o[c]=o[c]||{}; }); o[u]=t.type==='checkbox'?t.checked:t.value; E.dirty=true; }
document.addEventListener('input',ev=>{ if(ev.target.dataset) dValor(ev.target); });
document.addEventListener('change',async ev=>{ const t=ev.target; if(!t.dataset) return;
  if(t.dataset.dmapa){ const E=IR.m[V.stage], f=t.files&&t.files[0]; if(!E||!f) return; try{ const r=await fotoB64(f); E.mapaB64=r.b64; E.novoMapa=true; E.dados.mapa='imagem'; E.dirty=true; }catch(e){ V.msg=['err','Não foi possível ler a imagem. Use JPG ou PNG.']; } render(); return; }
  if(t.dataset.d){ dValor(t); if(/\.ev$|programa\.\d+\.h$/.test(t.dataset.d)) render(); } });
window.addEventListener('beforeunload',ev=>{ if(Object.values(DK).some(x=>Object.values(x.m).some(E=>E.dirty))){ ev.preventDefault(); ev.returnValue=''; } });

/* ---------- Patrocinadores (vela ligeira e cruzeiros) ----------
   Cada clube tem a sua biblioteca de logótipos (separador «Patrocinadores» em O meu clube), a mesma nas duas modalidades.
   Em cada prova, quem a gere escolhe quais entram e onde. Cruzeiros (no editor do AdR): rodapé de cada página do AdR, última
   página do AdR, página da prova no site, IR e avisos. Vela ligeira (no editor das IR): página da etapa no site; nas IR uma
   página «Patrocinadores» no fim (o modelo das IR não tem espaço no rodapé) e rodapé dos aditamentos e avisos.
   Os logótipos guardam-se reduzidos (até 400 px) no servidor; patProva é pública. */
const PAT={lib:{}, prova:{}, ed:{}, busy:'', clube:''};
const PAT_ONDE=MOD==='cru'?[['rodape','Rodapé de cada página do Anúncio de Regata'],['ultima','Última página do Anúncio de Regata'],['site','Página da prova no site'],['ir','Instruções de Regata e avisos aos concorrentes']]
  :[['site','Página da etapa no site'],['ir','Rodapé do Anúncio, das Instruções, dos aditamentos e dos avisos aos concorrentes']];
const patClubeEd=st=>orgDe(st)?V.club:st.club; /* clube que está a editar (para a AFWP ou o PCR, o organizador) */
const temPatTab=()=>!!CAP.gas&&!!CAP.code&&(isAdmin()||V.role==='club');
const PAT_ERROS={denied:'Sem permissão, ou a sessão expirou.',nome:'Escreva o nome do patrocinador.',img:'A imagem não serve: use PNG ou JPG.',muitos:'O clube já tem 60 patrocinadores. Apague algum antes de juntar outro.',id:'Este patrocinador já não existe. Recarregue a página.',fn:'O servidor ainda não tem os patrocinadores (falta implementar a versão nova no Apps Script).'};
async function patCall(fn,...a){ let r; try{ r=JSON.parse(await gasCall(fn,...a)); }catch(e){ r={ok:false,code:'erro',msg:String(e&&e.message||e)}; } return r; }
const patErro=r=>PAT_ERROS[r.code]||'Não foi possível ('+(r.msg||r.code)+').';
async function patLib(cl,forcar){ if(!cl) return []; if(PAT.lib[cl]&&!forcar) return PAT.lib[cl].L||[]; if(PAT.lib[cl]&&PAT.lib[cl].p) return PAT.lib[cl].p;
  const p=(async()=>{ const r=await patCall('patLer',CAP.code||'',cl); PAT.lib[cl]=r.ok?{L:r.lib||[]}:{L:[],err:patErro(r)}; render(); return PAT.lib[cl].L; })(); PAT.lib[cl]={L:(PAT.lib[cl]||{}).L||[],p}; return p; }
/* Escolha publicada de uma prova (pública), com os logótipos */
async function patDaProva(stId){ if(PAT.prova[stId]&&!PAT.prova[stId].p) return PAT.prova[stId];
  if(PAT.prova[stId]&&PAT.prova[stId].p) return PAT.prova[stId].p;
  const p=(async()=>{ const r=await patCall('patProva',stId); PAT.prova[stId]=r.ok?{ids:r.ids||[],onde:r.onde||{},logos:r.logos||[]}:{ids:[],onde:{},logos:[]}; render(); return PAT.prova[stId]; })();
  PAT.prova[stId]={p}; return p; }
/* Logótipo reduzido em data URL (PNG se a imagem tiver transparência possível, senão JPEG) */
function patImagem(file){ return new Promise((ok,no)=>{ const u=URL.createObjectURL(file), im=new Image();
  im.onload=()=>{ try{ const k=Math.min(1,400/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=Math.max(1,Math.round(im.width*k)); c.height=Math.max(1,Math.round(im.height*k));
      const g=c.getContext('2d'), png=/png|gif|svg|webp/i.test(file.type); if(!png){ g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); } g.drawImage(im,0,0,c.width,c.height);
      let d=c.toDataURL(png?'image/png':'image/jpeg',.88); if(d.length>400000) d=c.toDataURL('image/jpeg',.8); URL.revokeObjectURL(u); d.length>400000?no(new Error('grande')):ok(d); }catch(e){ no(e); } };
  im.onerror=()=>{ URL.revokeObjectURL(u); no(new Error('img')); }; im.src=u; }); }

/* Separador «Patrocinadores» (biblioteca do clube) */
function secPatrocinadores(){
  const afwp=isAdmin(), clubes=S.clubs.filter(k=>k.code!=='AFWP');
  if(!PAT.clube) PAT.clube=afwp?((clubes[0]||{}).code||''):V.club;
  const cl=PAT.clube, B=PAT.lib[cl]; if(!B) patLib(cl);
  const L=(B&&B.L)||[], n=PAT.novo||{};
  return `<div class="card"><h2>Patrocinadores${afwp?'':' do clube'}</h2>
   <p class="note">Os logótipos ficam guardados no clube. Em cada prova, no Anúncio de Regata, escolhe quais entram e onde aparecem.</p>
   ${afwp?`<label class="fld" style="max-width:24em"><span>Clube</span><select data-patclube="1">${clubes.map(k=>`<option value="${esc(k.code)}" ${k.code===cl?'selected':''}>${esc(clubName(k.code))}</option>`).join('')}</select></label>`:''}
   ${B&&B.err?`<div class="msg err">${esc(B.err)}</div>`:''}
   ${!B||B.p?'<p class="mute">A carregar…</p>':L.length?`<div class="patgrid" style="display:flex;flex-wrap:wrap;gap:12px;margin:10px 0">${L.map(p=>`<div class="card" style="width:170px;padding:10px;margin:0;text-align:center"><div style="height:70px;display:flex;align-items:center;justify-content:center;background:#fff"><img src="${esc(p.img)}" alt="${esc(p.nome)}" style="max-width:150px;max-height:66px"></div>
      <input data-patnome="${esc(p.id)}" value="${esc(p.nome)}" aria-label="Nome do patrocinador" style="width:100%;margin:6px 0"><div class="row" style="justify-content:center;gap:6px"><button class="sm" data-act="patrenomear" data-id="${esc(p.id)}" ${PAT.busy?'disabled':''}>Gravar nome</button><button class="sm ghost" data-act="patapagar" data-id="${esc(p.id)}" ${PAT.busy?'disabled':''} aria-label="Apagar ${esc(p.nome)}">✕</button></div></div>`).join('')}</div>`:'<p class="mute">Ainda não há patrocinadores.</p>'}
   <h3>Juntar patrocinador</h3><div class="grid2"><label class="fld"><span>Nome</span><input data-patnovo="nome" value="${esc(n.nome||'')}" placeholder="ex.: Marina de Lagos"></label>
   <div><label class="btn" style="cursor:pointer;margin-top:22px">${n.img?'Trocar o logótipo':'Escolher o logótipo (PNG ou JPG)'}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-patficheiro="1" style="display:none"></label>${n.img?` <img src="${n.img}" alt="Pré-visualização do logótipo" style="max-height:48px;vertical-align:middle;margin-left:8px;background:#fff">`:''}</div></div>
   <div class="row"><button class="pri" data-act="patjuntar" ${PAT.busy?'disabled':''}>Juntar</button></div></div>`;
}
/* Cartão de escolha dentro do editor do Anúncio de Regata */
function patCartao(st){
  const cl=patClubeEd(st), B=PAT.lib[cl]; if(!B) patLib(cl);
  let E=PAT.ed[st.id]; if(!E){ const P=PAT.prova[st.id]; if(!P) { patDaProva(st.id); return '<div class="card" style="margin-bottom:14px"><p class="mute">A carregar os patrocinadores…</p></div>'; } if(P.p) return '<div class="card" style="margin-bottom:14px"><p class="mute">A carregar os patrocinadores…</p></div>';
    E=PAT.ed[st.id]={ids:P.ids.slice(),onde:Object.assign({rodape:MOD==='cru',ultima:false,site:true,ir:true},P.onde&&Object.keys(P.onde).length?P.onde:{}),dirty:false}; }
  const L=(B&&B.L)||[];
  return `<div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">Patrocinadores desta prova</h3>
   ${!B||B.p?'<p class="mute">A carregar…</p>':L.length?`<p class="note">Escolha os patrocinadores do clube que entram nesta prova (${esc(st.name)}).</p><div style="display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 10px">${L.map(p=>`<label style="display:flex;flex-direction:column;align-items:center;gap:4px;width:130px;border:1px solid var(--line);border-radius:8px;padding:8px;cursor:pointer"><span style="height:50px;display:flex;align-items:center;background:#fff"><img src="${esc(p.img)}" alt="" style="max-width:110px;max-height:48px"></span><span style="font-size:13px;text-align:center"><input type="checkbox" data-patsel="${esc(p.id)}" ${E.ids.includes(p.id)?'checked':''} style="width:18px;height:18px;min-height:0;vertical-align:middle"> ${esc(p.nome)}</span></label>`).join('')}</div>`
     :`<p class="mute">O clube ainda não tem patrocinadores. Junte-os em O meu clube → Patrocinadores.</p>`}
   <p style="margin:6px 0 4px"><b>Onde aparecem</b></p>${PAT_ONDE.map(([k,t])=>`<label style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="checkbox" data-patonde="${k}" ${E.onde[k]?'checked':''} style="width:20px;height:20px;min-height:0">${t}</label>`).join('')}
   <div class="row"><button data-act="patselgravar" ${PAT.busy||!E.dirty?'disabled':''}>Guardar os patrocinadores</button>${E.dirty?'<span class="note">Por guardar. Na pré-visualização já aparecem.</span>':''}</div></div>`;
}
/* Logótipos a usar nos PDF de uma prova: os escolhidos no editor (se abertos) ou os publicados */
async function patPdfLogos(st){
  const P=await patDaProva(st.id), E=PAT.ed[st.id];
  if(!E) return P;
  const L=(PAT.lib[patClubeEd(st)]||{}).L||[], todos=Object.fromEntries(L.concat(P.logos||[]).map(p=>[p.id,p]));
  return {onde:E.onde, logos:E.ids.map(id=>todos[id]).filter(Boolean)};
}
/* Faixa de logótipos centrada entre x0 e x1, com altura h (mm); devolve false se não houver logótipos */
function patFaixa(doc,logos,y,h,x0=15,x1=195){
  if(!logos||!logos.length) return false;
  const gap=4, ims=logos.map(p=>{ try{ const ip=doc.getImageProperties(p.img); return {p,r:ip.width/ip.height}; }catch(e){ return null; } }).filter(Boolean);
  if(!ims.length) return false;
  let hh=h, tot=ims.reduce((s,o)=>s+o.r*hh,0)+gap*(ims.length-1); const larg=x1-x0;
  if(tot>larg){ hh=hh*(larg-gap*(ims.length-1))/(tot-gap*(ims.length-1)); tot=larg; }
  let x=x0+(larg-tot)/2; ims.forEach(o=>{ const w=o.r*hh; doc.addImage(o.p.img,/^data:image\/png/.test(o.p.img)?'PNG':'JPEG',x,y+(h-hh)/2,w,hh); x+=w+gap; });
  return true;
}
/* Faixa no site (página da prova) */
function patSiteHtml(st){
  const P=PAT.prova[st.id]; if(!P){ patDaProva(st.id); return ''; } if(P.p||!P.onde||!P.onde.site||!(P.logos||[]).length) return '';
  return `<div class="card" style="margin:0 0 14px;padding:10px 14px"><p class="note" style="margin:0 0 6px">Patrocinadores</p><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center">${P.logos.map(p=>`<img src="${esc(p.img)}" alt="${esc(p.nome)}" title="${esc(p.nome)}" style="max-height:56px;max-width:160px">`).join('')}</div></div>`;
}
async function patClick(a,t){
  if(a==='patjuntar'){ const n=PAT.novo||{}; if(!String(n.nome||'').trim()){ V.msg=['err',PAT_ERROS.nome]; render(); return; } if(!n.img){ V.msg=['err','Escolha o logótipo.']; render(); return; }
    PAT.busy='1'; V.msg=['warn','A gravar…']; render(); const r=await patCall('patGravar',CAP.code||'',PAT.clube,{nome:n.nome.trim(),img:n.img}); PAT.busy='';
    if(r.ok){ PAT.lib[PAT.clube]={L:r.lib}; PAT.novo={}; V.msg=['ok','Patrocinador juntado.']; } else V.msg=['err',patErro(r)]; render(); return; }
  if(a==='patrenomear'){ const i=document.querySelector(`[data-patnome="${CSS.escape(t.dataset.id)}"]`), nome=i?i.value.trim():''; if(!nome){ V.msg=['err',PAT_ERROS.nome]; render(); return; }
    PAT.busy='1'; render(); const r=await patCall('patGravar',CAP.code||'',PAT.clube,{id:t.dataset.id,nome}); PAT.busy='';
    if(r.ok){ PAT.lib[PAT.clube]={L:r.lib}; V.msg=['ok','Nome gravado.']; } else V.msg=['err',patErro(r)]; render(); return; }
  if(a==='patapagar'){ askConfirm('Apagar este patrocinador da biblioteca do clube? Deixa de aparecer nas provas onde estava escolhido.',async()=>{ PAT.busy='1'; render(); const r=await patCall('patApagar',CAP.code||'',PAT.clube,t.dataset.id); PAT.busy='';
      if(r.ok){ PAT.lib[PAT.clube]={L:r.lib}; PAT.prova={}; V.msg=['ok','Patrocinador apagado.']; } else V.msg=['err',patErro(r)]; render(); }); return; }
  if(a==='patselgravar'){ const st=stage(V.stage), E=st&&PAT.ed[st.id]; if(!E) return;
    PAT.busy='1'; V.msg=['warn','A gravar…']; render(); const r=await patCall('patSel',CAP.code||'',st.id,E.ids,E.onde); PAT.busy='';
    if(r.ok){ E.dirty=false; delete PAT.prova[st.id]; V.msg=['ok','Patrocinadores desta prova guardados.']; } else V.msg=['err',patErro(r)]; render(); return; }
}
document.addEventListener('change',async ev=>{ const t=ev.target; if(!t.dataset) return;
  if(t.dataset.patclube){ PAT.clube=t.value; render(); return; }
  if(t.dataset.patficheiro&&t.files&&t.files[0]){ try{ PAT.novo=Object.assign(PAT.novo||{},{img:await patImagem(t.files[0])}); }catch(e){ V.msg=['err',PAT_ERROS.img]; } render(); return; }
  const st=stage(V.stage), E=st&&PAT.ed[st.id];
  if(E&&t.dataset.patsel){ E.ids=E.ids.filter(x=>x!==t.dataset.patsel); if(t.checked) E.ids.push(t.dataset.patsel); E.dirty=true; render(); return; }
  if(E&&t.dataset.patonde){ E.onde[t.dataset.patonde]=t.checked; E.dirty=true; render(); return; }
});
document.addEventListener('input',ev=>{ const t=ev.target; if(t.dataset&&t.dataset.patnovo){ PAT.novo=Object.assign(PAT.novo||{},{[t.dataset.patnovo]:t.value}); } });

/* ---- mapa do campo de regatas (Anexo A) feito na página: OpenStreetMap + circunferência ---- */
const IRM_C=[[/lagos/i,37.095,-8.650],[/monsaraz/i,38.433,-7.351],[/porto\s*santo/i,33.045,-16.335],[/set[uú]bal/i,38.500,-8.910],[/funchal|madeira/i,32.640,-16.910]];
const IRM_N=1200, IRM_K=1.5, IRM_MN=1852, IRM_R=0.8*IRM_MN; /* raios em metros por dentro, em milhas náuticas no ecrã */
/* raios que o cursor percorre: de 0,05 em 0,05 até 0,3 MN e depois de 0,1 em 0,1 até 2 MN */
const IRM_RAIOS=[.1,.15,.2,.25,.3,.4,.5,.6,.7,.8,.9,1,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2];
const irmPos=r=>IRM_RAIOS.reduce((m,v,i)=>Math.abs(v-r/IRM_MN)<Math.abs(IRM_RAIOS[m]-r/IRM_MN)?i:m,0);
const irmX=(lon,z)=>(lon+180)/360*256*2**z, irmY=(lat,z)=>(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*256*2**z;
const irmLon=(x,z)=>x/(256*2**z)*360-180, irmLat=(y,z)=>Math.atan(Math.sinh(Math.PI*(1-2*y/(256*2**z))))*180/Math.PI;
function irMapaAbrir(st){
  const E=irEstado(st.id), g=E.dados.campoMapa, def=IRM_C.find(c=>c[0].test(st.name))||[null,38.60,-9.35];
  const M={z:g?g.z:13, lat:g?g.vlat:def[1], lon:g?g.vlon:def[2], campos:g&&g.campos&&g.campos.length?g.campos.map(c=>Object.assign({},c)):[{r:IRM_R}], sel:0, tiles:new Map()};
  const el=document.createElement('div'); el.className='dlg';
  el.innerHTML=`<div class="card" role="dialog" aria-modal="true" aria-label="Mapa do campo de regatas" style="max-width:640px;max-height:96vh;overflow:auto">
    <p style="margin:0 0 8px"><b>Campo de regatas</b> · arraste para mover o mapa e toque no sítio onde fica o centro do campo. Pode marcar até três (A, B e C).</p>
    <div class="row" data-m="campos" role="group" aria-label="Campo a marcar" style="margin-bottom:8px"></div>
    <canvas width="${IRM_N}" height="${IRM_N}" style="width:100%;max-width:60vh;display:block;margin:0 auto;touch-action:none;cursor:crosshair;background:#aad3df"></canvas>
    <div class="row" style="margin:8px 0;align-items:center"><button type="button" data-m="mais" aria-label="Aproximar">＋</button><button type="button" data-m="menos" aria-label="Afastar">－</button>
      <label style="display:flex;gap:8px;align-items:center;flex:1">Raio <input type="range" min="0" max="${IRM_RAIOS.length-1}" step="1" value="${irmPos(IRM_R)}" style="flex:1"> <b data-m="raio" style="min-width:5em"></b></label></div>
    <p class="note" data-m="aviso" role="status"></p>
    <div class="row"><button type="button" class="pri" data-m="usar">Usar este mapa</button><button type="button" data-m="fechar">Cancelar</button></div></div>`;
  document.body.appendChild(el);
  const cv=el.querySelector('canvas'), x=cv.getContext('2d'), q=s=>el.querySelector(`[data-m=${s}]`), aviso=t=>{ q('aviso').textContent=t||''; };
  const tile=(base,z,tx,ty)=>{ const u=`${base}/${z}/${tx}/${ty}.png`; let t=M.tiles.get(u);
    if(!t){ t=new Image(); t.crossOrigin='anonymous'; t.onload=()=>{ t.ok=true; desenha(); }; t.onerror=()=>{ t.falhou=true; desenha(); }; t.src=u; M.tiles.set(u,t); } return t; };
  /* posição no mapa -> ponto da imagem */
  const ponto=(lat,lon)=>[IRM_N/2+(irmX(lon,M.z)-irmX(M.lon,M.z))*IRM_K, IRM_N/2+(irmY(lat,M.z)-irmY(M.lat,M.z))*IRM_K];
  const texto=(t,px,py,size,al)=>{ x.font=`bold ${size}px Arial,sans-serif`; x.textAlign=al||'center'; x.lineJoin='round'; x.lineWidth=size/4; x.strokeStyle='#fff'; x.strokeText(t,px,py); x.fillStyle='#000'; x.fillText(t,px,py); };
  let falta=0, falhas=0, mar=false;
  function desenha(){
    if(!el.isConnected) return;
    x.fillStyle='#aad3df'; x.fillRect(0,0,IRM_N,IRM_N); falta=0; falhas=0; mar=false;
    const lado=256*IRM_K, x0=irmX(M.lon,M.z)-IRM_N/2/IRM_K, y0=irmY(M.lat,M.z)-IRM_N/2/IRM_K, max=2**M.z;
    for(const [base,principal] of [['https://tile.openstreetmap.org',true],['https://tiles.openseamap.org/seamark',false]])
      for(let tx=Math.floor(x0/256);tx*256<x0+IRM_N/IRM_K;tx++) for(let ty=Math.floor(y0/256);ty*256<y0+IRM_N/IRM_K;ty++){
        if(ty<0||ty>=max) continue; const t=tile(base,M.z,((tx%max)+max)%max,ty);
        if(t.ok){ x.drawImage(t,(tx*256-x0)*IRM_K,(ty*256-y0)*IRM_K,lado+.5,lado+.5); if(!principal) mar=true; }
        else if(principal){ if(t.falhou) falhas++; else falta++; } }
    M.campos.forEach((c,i)=>{ if(c.lat==null) return;
      const [cx,cy]=ponto(c.lat,c.lon), rp=c.r/(156543.03392*Math.cos(c.lat*Math.PI/180)/2**M.z)*IRM_K;
      x.save(); x.beginPath(); x.arc(cx,cy,rp,0,2*Math.PI); x.fillStyle='rgba(255,230,0,.35)'; x.fill(); x.clip();
      x.strokeStyle='rgba(20,60,140,.55)'; x.lineWidth=3; for(let d=-2*rp;d<2*rp;d+=22){ x.beginPath(); x.moveTo(cx+d-rp,cy+rp); x.lineTo(cx+d+rp,cy-rp); x.stroke(); } x.restore();
      x.beginPath(); x.arc(cx,cy,rp,0,2*Math.PI); x.strokeStyle='#c00'; x.lineWidth=5; x.stroke();
      texto(M.campos.length>1?'CAMPO '+'ABC'[i]:'ÁREA DE REGATA',cx,Math.max(40,cy-rp-16),34); });
    /* norte, escala e origem do mapa */
    x.fillStyle='#000'; x.beginPath(); x.moveTo(IRM_N-60,30); x.lineTo(IRM_N-38,92); x.lineTo(IRM_N-60,78); x.lineTo(IRM_N-82,92); x.closePath(); x.fill(); texto('N',IRM_N-60,130,32);
    const mpp=156543.03392*Math.cos(M.lat*Math.PI/180)/2**M.z/IRM_K, mn=[2,1,.5,.25,.1,.05].find(v=>v*IRM_MN/mpp<=300)||.05, w=mn*IRM_MN/mpp;
    x.fillStyle='#000'; x.fillRect(30,IRM_N-40,w,8); x.fillRect(30,IRM_N-52,4,20); x.fillRect(26+w,IRM_N-52,4,20); texto(String(mn).replace('.',',')+' MN',30+w/2,IRM_N-58,26);
    texto('© OpenStreetMap'+(mar?' · OpenSeaMap':''),IRM_N-14,IRM_N-14,22,'right');
    q('raio').textContent=String(+(M.campos[M.sel].r/IRM_MN).toFixed(2)).replace('.',',')+' MN';
    aviso(falhas?'Parte do mapa não carregou. Verifique a ligação à internet e aproxime ou afaste para tentar de novo.':'');
  }
  const zoom=d=>{ const z=Math.max(10,Math.min(16,M.z+d)); if(z===M.z) return; M.z=z; for(const [u,t] of M.tiles) if(t.falhou) M.tiles.delete(u); desenha(); };
  /* botões dos campos A, B e C */
  function botoes(){
    const g=q('campos'); g.innerHTML=M.campos.map((c,i)=>`<button type="button" class="${i===M.sel?'pri':''}" aria-pressed="${i===M.sel}" data-c="${i}">Campo ${'ABC'[i]}</button>`).join('')
      +(M.campos.length<3?'<button type="button" data-c="mais">+ campo</button>':'')+(M.campos.length>1?`<button type="button" data-c="menos">Remover ${'ABC'[M.sel]}</button>`:'');
    g.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const k=b.dataset.c;
      if(k==='mais'){ M.campos.push({r:M.campos[M.sel].r}); M.sel=M.campos.length-1; }
      else if(k==='menos'){ M.campos.splice(M.sel,1); M.sel=Math.max(0,M.sel-1); }
      else M.sel=+k;
      el.querySelector('input').value=irmPos(M.campos[M.sel].r); botoes(); desenha(); });
  }
  let p=null;
  cv.addEventListener('pointerdown',ev=>{ p={x:ev.clientX,y:ev.clientY,mx:irmX(M.lon,M.z),my:irmY(M.lat,M.z),moveu:false}; cv.setPointerCapture(ev.pointerId); });
  cv.addEventListener('pointermove',ev=>{ if(!p) return; const dx=ev.clientX-p.x, dy=ev.clientY-p.y; if(Math.hypot(dx,dy)>6) p.moveu=true; if(!p.moveu) return;
    const k=IRM_N/cv.getBoundingClientRect().width/IRM_K; M.lon=irmLon(p.mx-dx*k,M.z); M.lat=irmLat(p.my-dy*k,M.z); desenha(); });
  cv.addEventListener('pointerup',ev=>{ if(p&&!p.moveu){ const b=cv.getBoundingClientRect(), k=IRM_N/b.width/IRM_K;
      Object.assign(M.campos[M.sel],{lat:irmLat(irmY(M.lat,M.z)+((ev.clientY-b.top)-b.height/2)*k,M.z), lon:irmLon(irmX(M.lon,M.z)+((ev.clientX-b.left)-b.width/2)*k,M.z)}); desenha(); } p=null; });
  cv.addEventListener('pointercancel',()=>{ p=null; });
  cv.addEventListener('wheel',ev=>{ ev.preventDefault(); zoom(ev.deltaY<0?1:-1); },{passive:false});
  el.querySelector('input').addEventListener('input',ev=>{ M.campos[M.sel].r=IRM_RAIOS[+ev.target.value]*IRM_MN; desenha(); });
  const fechar=()=>{ el.remove(); removeEventListener('hashchange',fechar); removeEventListener('keydown',tecla); };
  const tecla=ev=>{ if(ev.key==='Escape') fechar(); };
  addEventListener('hashchange',fechar); addEventListener('keydown',tecla);
  el.querySelector('input').value=irmPos(M.campos[M.sel].r); botoes();
  q('mais').onclick=()=>zoom(1); q('menos').onclick=()=>zoom(-1); q('fechar').onclick=fechar;
  q('usar').onclick=()=>{ const vazio=M.campos.findIndex(c=>c.lat==null);
    if(vazio>=0){ aviso(M.campos.length>1?`Falta marcar no mapa o centro do Campo ${'ABC'[vazio]} (ou remova-o).`:'Toque primeiro no mapa para marcar o centro do campo de regatas.'); return; }
    desenha(); if(falta){ aviso('O mapa ainda está a carregar. Aguarde um momento e carregue de novo.'); return; }
    if(falhas) return;
    let b64; try{ b64=cv.toDataURL('image/jpeg',.85).split(',')[1]; }catch(e){ aviso('Não foi possível criar a imagem neste navegador.'); return; }
    E.mapaB64=b64; E.novoMapa=true; E.dados.mapa='imagem'; E.dados.campoMapa={campos:M.campos,z:M.z,vlat:M.lat,vlon:M.lon}; E.dirty=true; fechar(); render(); };
  desenha();
}

/* ---------- arranque ---------- */
function render(){
  const r=V.route; document.body.classList.toggle('tv',r==='tv');
  if(r==='tv'){ if(!document.getElementById('tvcss')){ const c=document.createElement('style'); c.id='tvcss'; c.textContent=TV_CSS; document.head.append(c); } $('#root').innerHTML=viewTV(); return; } const v=r==='etapas'?viewEtapas():r==='historico'?viewHistorico():r==='documentos'?viewDocumentos():r==='clubes'?viewClubes():viewInicio();
  $('#root').innerHTML=header()+loginBox()+'<main>'+v+'</main>'+`<footer class="band"><div class="wrap">${ASSOC} · ${NOME_CAMP} ${esc(S.season)}. ${S.updated?'Atualizado: '+esc(new Date(S.updated).toLocaleString('pt-PT')):''}${gasFootLink()}${window.APPM?APPM.rodape():''}</div></footer>`;
  { const mz=document.getElementById('mapa'); mapaRO.disconnect(); if(mz){ desenharMapa(mz); mapaRO.observe(mz); } }
  if(V.msg){ let sl=V.near?document.querySelector('.nearmsg[data-near="'+V.near+'"]'):null, ref=null;
    if(!sl&&V.anc){ const b=document.querySelectorAll('[data-act="'+V.anc.a+'"]')[V.anc.i]; if(b&&b.closest('main')){ ref=b.closest('.row')||b; } }
    if(sl||ref){ document.querySelectorAll('main .msg,main .nearmsg2').forEach(m=>{ if((!sl||!sl.contains(m))&&m.textContent===V.msg[1]) m.remove(); });
      const h='<div class="msg '+V.msg[0]+'" role="status">'+esc(V.msg[1])+'</div>';
      if(sl) sl.innerHTML=h; else { const d=document.createElement('div'); d.className='nearmsg2'; d.innerHTML=h; ref.after(d); } } }
  try{ sessionStorage.setItem(SK('ca_pos'),JSON.stringify({stage:V.stage,cls:V.cls,cat:V.cat,etab:V.etab,etabStage:V.etabStage,sec:V.sec,hseason:V.hseason,hcls:V.hcls,hprova:V.hprova})); }catch(e){}
}
function route(){ V.minha=!!V.minhaPend; V.minhaPend=false; const h=(location.hash||'#inicio').slice(1); if(h==='tv'||h.startsWith('tv-')){ V.route='tv'; V.tvStage=h.slice(3); TV.i=0; render(); return; }
  const md=h.match(/^decisao-(.+)-(p[0-9a-z]+)$/); V.decId=null; if(md&&S.stages.some(s=>s.id===md[1])){ V.route='etapas'; V.stage=V.etabStage=md[1]; V.etab='quadro'; V.decId=md[2]; render(); window.scrollTo(0,0); return; }
  const m=h.match(/^(quadro|pedidos|resultados|sinais)-(.+)$/);
  if(m&&S.stages.some(s=>s.id===m[2])){ V.route='etapas'; V.stage=m[2]; V.etab={quadro:'quadro',pedidos:'pedidos',resultados:'class',sinais:'class'}[m[1]]; V.etabStage=m[2]; render(); window.scrollTo(0,0); return; }
  V.route=['inicio','etapas','historico','documentos','clubes'].includes(h)?h:'inicio'; render(); window.scrollTo(0,0); }
window.addEventListener('hashchange', route);
if(MOD==='cru'&&window.CRUZEIROS) CRU=window.CRUZEIROS({S,esc,fmt,stage,stageYear,etapas,racesOf,entriesWithResult,scoreSeries});
let POS=null, CA_POS=null; try{ CA_POS=sessionStorage.getItem(SK('ca_pos')); }catch(e){}
route();
/* Atualizar a página (F5) mantém a etapa, o separador e a classe em que estava (só neste separador do navegador) */
try{ const p=JSON.parse(CA_POS||'null'), h=(location.hash||'').slice(1);
  if(p&&!sessionStorage.getItem(SK('ca_view'))){ const espec=/^(quadro|pedidos|resultados|sinais|decisao)-/.test(h);
    if(!espec&&p.stage&&S.stages.some(s=>s.id===p.stage)){ V.stage=p.stage; if(p.etab&&p.etabStage===p.stage){ V.etab=p.etab; V.etabStage=p.etabStage; } }
    if(p.cls&&S.classes.some(c=>c.id===p.cls)) V.cls=p.cls;
    if(typeof p.cat==='string') V.cat=p.cat;
    if(p.sec) V.sec=p.sec; if(p.stage) V.jIni=true; POS=p; if(p.hseason!=null) V.hseason=p.hseason; if(p.hcls) V.hcls=p.hcls; if(p.hprova) V.hprova=p.hprova;
    render(); } }catch(e){}
try{ const sv=JSON.parse(sessionStorage.getItem(SK('ca_view'))||'null'); if(sv){ sessionStorage.removeItem(SK('ca_view')); Object.assign(V,{sec:sv.sec,cls:sv.cls,stage:sv.stage}); V.backTo=sv.route; } }catch(e){}
/* Arranque com a cópia guardada no navegador (index.html): quando chegam os dados do servidor, troca-os e volta a desenhar.
   Se a pessoa estiver a escrever numa caixa, espera que saia dela para não perder o que escreveu. */
if(window.DADOS_FRESCOS){ window.DADOS_FRESCOS.then(t=>{ const aplicar=()=>{ const a=document.activeElement; if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)){ setTimeout(aplicar,1000); return; }
    try{ let N=JSON.parse(t); const H=S.history, rem=JSON.stringify(N); if(Object.keys(PEND).length){ const meu=juntarMod(JSON.parse(JSON.stringify(S))), np=nascPend().map(e=>[e.id,e._nasc]); delete meu.history; N=merge3(JSON.parse(BASE_TXT||'{}'),meu,N); N.rev=JSON.parse(rem).rev; Object.values(N.entries||{}).forEach(L=>L.forEach(e=>{ const x=np.find(p=>p[0]===e.id); if(x) e._nasc=x[1]; })); } Object.keys(S).forEach(k=>delete S[k]); BASE_TXT=rem; Object.assign(S,N); if(H&&!N.history) S.history=H; OUTRA=partirMod(S); render(); }catch(e){} };
  aplicar(); }).catch(()=>{}); }
/* App instalada (app-movel.js): voltar a desenhar quando o botão «Instalar» muda; ao voltar à app, sem sessão, ir buscar os dados. Nunca com a pessoa a escrever. */
const appLivre=()=>{ const a=document.activeElement; return !(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)); };
window.APP_LIGA={ desenha:()=>{ if(V.route==='inicio'&&appLivre()) render(); },
  volta:()=>{ const pode=()=>!CAP.code&&!V.pedForm&&['inicio','etapas','documentos'].includes(V.route)&&!(V.route==='etapas'&&V.etab==='pedidos')&&appLivre();
    if(pode()) recarregarEstado().then(()=>{ if(pode()) render(); }); } };
if(window.GAS){ CAP.gas=true;
  CAP.downloads={save:async({filename,data})=>{ const u=URL.createObjectURL(data); const a=document.createElement('a'); a.href=u; a.download=filename; a.target='_blank'; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(u); a.remove(); },60000); }};
  // Chegadas à mão: «Enter» na caixa da vela faz o mesmo que «+ Acrescentar chegada».
  document.addEventListener('keydown',ev=>{ if(ev.key==='Enter'&&ev.target&&ev.target.id==='addSail'){ ev.preventDefault(); document.querySelector('[data-act="addline"]')?.click(); } });
  document.addEventListener('keydown',ev=>{ if(ev.key==='Enter'&&ev.target&&(ev.target.id==='gasPass'||ev.target.id==='gasUser')){ ev.preventDefault(); const u=($('#gasUser')||{}).value||'', pw=($('#gasPass')||{}).value||''; if(u.trim()&&pw) gasEntrar(u.trim(),pw); } });
  try{ const r0=sesLer(); if(r0&&r0.token&&!(r0.modal&&r0.modal!==MOD)){ gasSessao(r0); if(POS){ if(POS.sec) V.sec=POS.sec; if(POS.stage&&S.stages.some(s=>s.id===POS.stage)&&!/^(quadro|pedidos|resultados|sinais|decisao)-/.test((location.hash||'').slice(1))){ V.stage=POS.stage; V.jIni=true; } } } }catch(e){}
  render();
}
(async()=>{ try{ if(!window.claude?.use) return; const d=await claude.use('downloads');
  if(d){ CAP.downloads=d; if(['etapas','historico'].includes(V.route)||(V.route==='clubes'&&V.sec==='admin')) render(); } }catch(e){} })();
(async()=>{
  try{
    if(!window.claude?.use) return;
    const user=await claude.use('user'); if(!user) return;
    CAP.user=user;
    const canEdit=await user.canEdit().catch(()=>false); if(!canEdit) return;
    CAP.me=await user.id().catch(()=>null);
    const owner=await user.isOwner().catch(()=>false); const u0=S.users?.[CAP.me];
    CAP.artifact=await claude.use('artifact'); CAP.assets=await claude.use('assets'); CAP.sample=await claude.use('sample');
    if(owner||u0?.admin){ try{ CAP.mcp=await claude.use('mcp'); }catch(e){ CAP.mcp=null; } }
    if(CAP.sample){ const lim=await CAP.sample.limits().catch(()=>null); if(!lim?.images) CAP.sample=null; }
    const u=S.users?.[CAP.me];
    if(owner||u?.admin){ V.role='admin'; V.club='AFWP'; }
    else if(u){ V.role='club'; V.club=u.club; }
    else V.role=S.pending?.[CAP.me]?'pending':'editor';
    if(V.role==='admin'){ const ids=[...Object.keys(S.pending||{}),...Object.keys(S.users||{})];
      if(ids.length){ const ps=await user.profiles(ids).catch(()=>({})); ids.forEach(id=>CAP.names[id]=ps?.[id]?.name||''); } }
    if(V.backTo==='clubes'||readDraft()?.race) V.route='clubes';
    render();
  }catch(e){ console.log('capabilities', e); }
})();

/* Fotografias anexas ao pedido (público): reduzidas a 1600 px antes de enviar; até 3 */
/* (dentro do bloco: fora dele não se vê JURI nem fotoB64, e as fotografias perdiam-se) */
document.addEventListener('change', async ev=>{ const t=ev.target; if(!t.dataset||!t.dataset.pfanexo) return;
  JURI.anexos=JURI.anexos||[]; const L=[...(t.files||[])], livres=Math.max(0,3-JURI.anexos.length-(JURI.diag?1:0)), fs=L.slice(0,livres), mau=[]; if(!L.length) return;
  JURI.aerr=''; JURI.abusy=true; render();
  for(const x of fs){ try{ const r=await fotoB64(x); JURI.anexos.push({b64:r.b64,mime:r.mime,name:(x.name||'foto').replace(/\.[^.]+$/,'')+'.jpg'}); }catch(e){ mau.push(x.name||'fotografia'); } }
  JURI.abusy=false; JURI.aerr=[mau.length?`Não foi possível ler: ${mau.join(', ')}. Use uma fotografia em JPG ou PNG.`:'', L.length>livres?(JURI.diag?'Só podem seguir 2 fotografias além do diagrama':'Só podem seguir 3 fotografias')+': as restantes não foram juntas.':''].filter(Boolean).join(' '); render(); });
}

/* «Olhinho» nos campos de palavra-passe (início de sessão, registo, conta): carregar mostra ou esconde. */
(function(){ let t=0;
  function olhos(){ t=0; document.querySelectorAll('input[type=password]:not([data-olho])').forEach(i=>{ i.dataset.olho='1'; if(!i.parentNode) return;
    const w=document.createElement('span'); w.className='olho-w'; i.parentNode.insertBefore(w,i); w.appendChild(i);
    const b=document.createElement('button'); b.type='button'; b.className='olho'; b.setAttribute('aria-label','Mostrar palavra-passe'); b.title='Mostrar palavra-passe'; b.setAttribute('aria-pressed','false'); const AB='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>', FE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9c2.5 4.5 6 6.5 10 6.5S19.5 13.5 22 9"/><path d="M12 15.5V19M6 14l-2 3M18 14l2 3"/></svg>'; b.innerHTML=FE;
    b.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); const ver=i.type==='password'; i.type=ver?'text':'password'; b.setAttribute('aria-pressed',String(ver)); b.setAttribute('aria-label',ver?'Esconder palavra-passe':'Mostrar palavra-passe'); b.title=b.getAttribute('aria-label'); b.classList.toggle('on',ver); b.innerHTML=ver?AB:FE; });
    w.appendChild(b); }); }
  new MutationObserver(()=>{ if(!t) t=setTimeout(olhos,0); }).observe(document.body,{childList:true,subtree:true}); olhos();
})();
