// pagina.ts — trilingual stage-maquette UI (EN default, PT, ES).
// Coral proscenium: curtain folds frame a miniature stage where each scene
// is a block on the boards; controls sit in the wings, metrics on the apron.

export const DICTIONARIES = {
  en: {
    title: "Theatre Atelier", kicker: "ARA 1349 · stage maquette",
    subtitle: "Sketch a production on a miniature stage: scenes, cast, cues, rehearsal and budget become one honest plan.",
    demoBtn: "Load demo production", planBtn: "Plan this production",
    cast: "Cast size", stageW: "Stage width (m)", stageD: "Stage depth (m)",
    budget: "Budget", weeks: "Rehearsal weeks",
    scenesJson: "Scenes (JSON list)", hint: "Each scene: name, minutes, actors, setPieces, lightingCues, costumeChanges.",
    readiness: "Readiness", minutes: "Stage minutes", evening: "Evening (with breaks)",
    peak: "Peak on stage", utilisation: "Cast utilisation", rehearsal: "Rehearsal estimate",
    cues: "Lighting cues", setPieces: "Set pieces", costumes: "Costume changes",
    budgetSplit: "Budget split", warnings: "Warnings", suggestions: "Suggestions",
    noWarnings: "No warnings — the maquette holds together.", load: "load", min: "min",
    actors: "actors", perWeek: "h/week", verdictReady: "Ready to rehearse",
    verdictWorkable: "Workable, with care", verdictOverloaded: "Overloaded — cut or extend",
    error: "Could not plan: ", local: "Local & private · 127.0.0.1:13490 · nothing leaves this machine",
    limits: "A planning heuristic over your brief. It reads no script and replaces no director, producer or stage manager.",
  },
  pt: {
    title: "Ateliê de Teatro", kicker: "ARA 1349 · maquete de palco",
    subtitle: "Desenhe uma produção numa maquete de palco: cenas, elenco, deixas, ensaio e orçamento viram um plano honesto.",
    demoBtn: "Carregar produção de exemplo", planBtn: "Planejar esta produção",
    cast: "Tamanho do elenco", stageW: "Largura do palco (m)", stageD: "Profundidade do palco (m)",
    budget: "Orçamento", weeks: "Semanas de ensaio",
    scenesJson: "Cenas (lista JSON)", hint: "Cada cena: name, minutes, actors, setPieces, lightingCues, costumeChanges.",
    readiness: "Prontidão", minutes: "Minutos de palco", evening: "Noite (com intervalos)",
    peak: "Pico em cena", utilisation: "Uso do elenco", rehearsal: "Estimativa de ensaio",
    cues: "Deixas de luz", setPieces: "Peças de cenário", costumes: "Trocas de figurino",
    budgetSplit: "Divisão do orçamento", warnings: "Alertas", suggestions: "Sugestões",
    noWarnings: "Sem alertas — a maquete se sustenta.", load: "carga", min: "min",
    actors: "atores", perWeek: "h/semana", verdictReady: "Pronto para ensaiar",
    verdictWorkable: "Viável, com cuidado", verdictOverloaded: "Sobrecarregado — corte ou estenda",
    error: "Não foi possível planejar: ", local: "Local e privado · 127.0.0.1:13490 · nada sai desta máquina",
    limits: "Uma heurística de planejamento sobre o seu roteiro. Não lê texto teatral e não substitui direção, produção ou contrarregra.",
  },
  es: {
    title: "Taller de Teatro", kicker: "ARA 1349 · maqueta de escenario",
    subtitle: "Dibuja una producción en una maqueta de escenario: escenas, elenco, pies de luz, ensayo y presupuesto en un plan honesto.",
    demoBtn: "Cargar producción de ejemplo", planBtn: "Planificar esta producción",
    cast: "Tamaño del elenco", stageW: "Ancho del escenario (m)", stageD: "Profundidad del escenario (m)",
    budget: "Presupuesto", weeks: "Semanas de ensayo",
    scenesJson: "Escenas (lista JSON)", hint: "Cada escena: name, minutes, actors, setPieces, lightingCues, costumeChanges.",
    readiness: "Preparación", minutes: "Minutos en escena", evening: "Velada (con intermedios)",
    peak: "Pico en escena", utilisation: "Uso del elenco", rehearsal: "Estimación de ensayo",
    cues: "Pies de luz", setPieces: "Piezas de escenografía", costumes: "Cambios de vestuario",
    budgetSplit: "Reparto del presupuesto", warnings: "Avisos", suggestions: "Sugerencias",
    noWarnings: "Sin avisos: la maqueta se sostiene.", load: "carga", min: "min",
    actors: "actores", perWeek: "h/semana", verdictReady: "Listo para ensayar",
    verdictWorkable: "Viable, con cuidado", verdictOverloaded: "Sobrecargado: recorta o amplía",
    error: "No se pudo planificar: ", local: "Local y privado · 127.0.0.1:13490 · nada sale de esta máquina",
    limits: "Una heurística de planificación sobre tu propuesta. No lee el texto y no sustituye a dirección, producción ni regiduría.",
  },
} as const;

export function pageHtml(): string {
  const data = JSON.stringify(DICTIONARIES);
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1349 · Theatre Atelier</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#fff3ee;
background:radial-gradient(900px 500px at 50% -10%,#5a1f2b,#1d0f14 65%)}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
.kicker{letter-spacing:.22em;text-transform:uppercase;color:#ffb59d;font-size:12px}
h1{margin:4px 0;font-size:clamp(34px,6vw,58px)} .sub{max-width:640px;color:#ffd9cf;line-height:1.5}
.langs{display:flex;gap:6px}.langs button{cursor:pointer;border:1px solid #ff7a5966;background:#ffffff14;
color:#fff3ee;border-radius:999px;padding:8px 14px;font-weight:700}.langs button.on{background:#ff7a59;color:#2a0e12}
/* proscenium maquette */
.stage{position:relative;margin:22px 0;border-radius:26px;overflow:hidden;border:1px solid #ff7a5955;
background:linear-gradient(#2b1220,#170a10);box-shadow:0 30px 70px #0009}
.curtain{position:absolute;top:0;bottom:0;width:9%;z-index:2;
background:repeating-linear-gradient(90deg,#8e2438 0 14px,#c63a4e 14px 26px,#701b2c 26px 40px)}
.curtain.l{left:0;border-radius:0 0 60% 0}.curtain.r{right:0;border-radius:0 0 0 60%}
.valance{height:54px;background:repeating-linear-gradient(90deg,#8e2438 0 18px,#d64a5c 18px 34px,#701b2c 34px 52px);
border-bottom:4px solid #ffb35c}
.boards{margin:0 10%;padding:26px 10px 34px;min-height:230px;
background:repeating-linear-gradient(0deg,#4a2a1c 0 34px,#5c3624 34px 36px);
transform:perspective(700px) rotateX(7deg);transform-origin:bottom;border-radius:10px}
.blocks{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-end}
.block{border-radius:12px 12px 4px 4px;padding:12px;color:#2a0e12;min-width:128px;flex:1 1 128px;max-width:190px;
background:linear-gradient(160deg,#ffb35c,#ff7a59);box-shadow:0 14px 24px #0008}
.block b{display:block;font-size:15px}.block span{font-size:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.card{background:#ffffff10;border:1px solid #ffffff22;border-radius:20px;padding:18px;backdrop-filter:blur(8px)}
label{display:block;font-size:13px;color:#ffb59d;margin:10px 0 4px}
input,textarea{width:100%;border-radius:12px;border:1px solid #ffffff33;background:#00000055;color:#fff3ee;padding:10px}
textarea{min-height:150px;font-family:ui-monospace,monospace;font-size:12px}
button.act{cursor:pointer;border:0;border-radius:999px;padding:12px 20px;font-weight:800;margin:6px 6px 0 0}
.primary{background:linear-gradient(90deg,#ff7a59,#ffb35c);color:#2a0e12}.ghost{background:#ffffff18;color:#fff3ee}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.metric{background:#ffffff10;border:1px solid #ffffff20;border-radius:18px;padding:14px}
.metric b{font-size:32px;display:block;color:#ffb35c}.metric span{font-size:12px;color:#ffd9cf}
.bar{height:12px;border-radius:99px;background:#ffffff1c;overflow:hidden}.bar i{display:block;height:100%;
background:linear-gradient(90deg,#ff7a59,#ffb35c)}
li{margin:6px 0;line-height:1.45}.foot{color:#ffb59d;font-size:13px;margin:20px 0;line-height:1.6}
@media(max-width:640px){.boards{margin:0 6%}.curtain{width:6%}}
</style></head><body><div class="wrap">
<header><div><div class="kicker" data-i="kicker"></div><h1 data-i="title"></h1><p class="sub" data-i="subtitle"></p></div>
<nav class="langs" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>

<section class="stage" aria-label="stage maquette"><div class="valance"></div>
<div class="curtain l"></div><div class="curtain r"></div>
<div class="boards"><div class="blocks" id="blocks"></div></div></section>

<div class="grid">
<section class="card">
<label data-i="cast"></label><input id="cast" type="number" value="9" min="1">
<label data-i="stageW"></label><input id="stageW" type="number" value="11" step="0.5">
<label data-i="stageD"></label><input id="stageD" type="number" value="8" step="0.5">
<label data-i="budget"></label><input id="budget" type="number" value="42000" step="500">
<label data-i="weeks"></label><input id="weeks" type="number" value="7" min="1">
</section>
<section class="card"><label data-i="scenesJson"></label><textarea id="scenes"></textarea>
<p class="foot" data-i="hint"></p>
<button class="act ghost" id="demoBtn" data-i="demoBtn"></button>
<button class="act primary" id="planBtn" data-i="planBtn"></button>
<p id="err" role="alert"></p></section>
</div>

<section class="card" style="margin-top:16px"><div class="metrics" id="metrics"></div>
<h3 id="verdict"></h3><div class="bar"><i id="readyBar"></i></div>
<h3 data-i="budgetSplit"></h3><ul id="split"></ul>
<h3 data-i="warnings"></h3><ul id="warnings"></ul>
<h3 data-i="suggestions"></h3><ul id="suggestions"></ul></section>
<p class="foot"><span data-i="local"></span><br><span data-i="limits"></span></p>
</div>
<script id="i18n-data" type="application/json">${data}</script>
<script>
const D=JSON.parse(document.getElementById('i18n-data').textContent);
let lang=localStorage.getItem("ara1349-lang") || "en"; if(!D[lang]) lang="en";
let last=null;
const $=id=>document.getElementById(id);
function t(k){return D[lang][k]}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
 if(last) render(last);}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;
 localStorage.setItem("ara1349-lang",lang);apply();});
function render(p){last=p;
 $('blocks').innerHTML=p.scenes.map(s=>'<div class="block" style="min-height:'+(86+s.load)+'px"><b>'+s.name+'</b><span>'
  +s.minutes+' '+t('min')+' · '+s.actors+' '+t('actors')+'<br>'+t('load')+' '+s.load+'/100</span></div>').join('');
 const m=[[p.readiness+'/100',t('readiness')],[p.totalMinutes,t('minutes')],[p.eveningMinutes,t('evening')],
  [p.peakActors,t('peak')],[p.castUtilisationPct+'%',t('utilisation')],
  [p.rehearsalHours+' h · '+p.hoursPerWeek+' '+t('perWeek'),t('rehearsal')],
  [p.totals.lightingCues,t('cues')],[p.totals.setPieces,t('setPieces')],[p.totals.costumeChanges,t('costumes')]];
 $('metrics').innerHTML=m.map(x=>'<div class="metric"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('');
 $('verdict').textContent=p.title+' — '+t(p.verdict==='ready'?'verdictReady':p.verdict==='workable'?'verdictWorkable':'verdictOverloaded');
 $('readyBar').style.width=p.readiness+'%';
 $('split').innerHTML=p.budgetSplit.map(b=>'<li>'+b.area+': '+b.pct+'% · '+b.amount+' '+p.currency+'</li>').join('');
 $('warnings').innerHTML=p.warnings.length?p.warnings.map(w=>'<li>'+(w.scene?w.scene+': ':'')+w.detail+'</li>').join('')
  :'<li>'+t('noWarnings')+'</li>';
 $('suggestions').innerHTML=p.suggestions.map(s=>'<li>'+s+'</li>').join('');}
async function demo(){const r=await fetch('/api/demo');const p=await r.json();render(p);
 $('scenes').value=JSON.stringify(p.scenes.map(({name,minutes,actors,setPieces,lightingCues,costumeChanges})=>({name,minutes,actors,setPieces,lightingCues,costumeChanges})),null,1);}
$('demoBtn').onclick=demo;
$('planBtn').onclick=async()=>{try{$('err').textContent='';
 const body={title:'My production',castSize:+$('cast').value,stageWidthM:+$('stageW').value,stageDepthM:+$('stageD').value,
  budget:+$('budget').value,rehearsalWeeks:+$('weeks').value,scenes:JSON.parse($('scenes').value)};
 const r=await fetch('/api/project',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
 const p=await r.json(); if(!r.ok) throw new Error(p.error||r.status); render(p);
}catch(e){$('err').textContent=t('error')+e.message}};
apply(); demo();
</script></body></html>`;
}
