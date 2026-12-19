/* Lernwelt – Spiel-Engine für alle Themen.
   Eine Welt wird mit LW.start({...}) gestartet. Spieltypen:
   memory · quiz · swipe · sortieren · rush · zeitstrahl · satzbau · schaetzen · lueckentext
   Der Ergebnis-Code ist kein Level, sondern eine eigene Seite (#fertig), erreichbar über den Fertig-Knopf. */
(function(){
"use strict";
const LW_BASE = (document.currentScript && document.currentScript.src || "").replace(/lernwelt\/lernwelt\.js.*$/,"");   // Basis für lokale Dateien (Fotos)
const fotoLocal = n => LW_BASE + "fotos/" + String(n).replace(/[^A-Za-z0-9.\-]+/g,"_").replace(/\.[^.]*$/,"").slice(0,90) + ".jpg";

const TXT = {
  de:{map:"Übersicht",pts:"Punkte",stars:"Sterne",next:"Weiter",check:"Prüfen",again:"Nochmal",nextLvl:"Nächstes Spiel",
      toMap:"Übersicht",right:"Richtig!",wrong:"Leider falsch.",correctIs:"Richtig wäre:",forExample:"Zum Beispiel:",timeUp:"Zeit abgelaufen!",
      start:"Los geht’s",record:"Neuer Bestwert!",best:"Bestwert",open:"noch offen",result:"Auswertung",
      saved:"Dein Fortschritt wird nur auf diesem Gerät gespeichert.",reset:"Alles zurücksetzen",
      resetQ:"Wirklich alles zurücksetzen? Alle Punkte und dein Kürzel werden gelöscht.",
      levelOf:(a,b)=>`${a} von ${b}`,moves:n=>n===1?"1 Zug":`${n} Züge`,correctN:n=>`${n} richtig`,
      pair:"Paar gefunden",grey:"Grauzone – beide Antworten zählen.",undo:"Antippen zum Zurücklegen.",
      orderCheck:"Reihenfolge prüfen",orderInfo:"Du kannst nur einmal prüfen.",correctOrder:"Richtige Reihenfolge",
      estOk:"Schätzung abgeben",bull:"Volltreffer!",close:"Knapp daneben!",off:"Daneben.",yours:"Deine Schätzung:",
      tapGap:"Tippe auf eine Lücke.",chooseFor:"Wähle für Lücke",
      time:"Zeit",score:"Treffer",rushGoal:(z,s)=>`Ziel: ${z} richtige Antworten in ${s} Sekunden`,
      tiles:"Tippe die Wörter in der richtigen Reihenfolge an.",solution:"Lösung:",
      finishBtn:"Fertig? Dann klick hier",finishSub:"Erstelle deinen Ergebnis-Code für deine Lehrkraft.",finishPill:"Fertig?",
      codeTitle:"Dein Ergebnis-Code",codeHow:"Trag dein **Kürzel** ein und tippe auf **Code erstellen**. Zeig den QR-Code dann deiner Lehrkraft.",
      initials:"Dein Kürzel",initialsPh:"z. B. LeMü",create:"Code erstellen",update:"Code aktualisieren",
      codeShow:"Zeig diesen Code deiner Lehrkraft.",codeLater:"Spielst du weiter, komm danach wieder hierher – der Code passt sich an.",
      total:"Gesamt",noQR:"QR-Code konnte nicht erstellt werden. Zeig deiner Lehrkraft den Text darunter.",
      german:"Auf Deutsch",showGerman:"Aufgabe auf Deutsch anzeigen",close:"Schließen",tip:"Tipp:",
      island:"Welt",medalNames:["Noch keine Medaille","Bronze-Medaille","Silber-Medaille","Gold-Medaille","Platin-Medaille"],
      medalNext:(n,p,name)=>`Noch ${n} ${p} bis ${name}`,medalTop:"Höchste Medaille erreicht!",
      medalWon:"Du hast eine neue Medaille gewonnen!",medalOk:"Super!",perfect:"PERFEKT!",platinum:"PLATIN!",
      newFlags:n=>n===1?"+1 neue Flagge":`+${n} neue Flaggen`,noNew:"Keine neuen Flaggen – diese hattest du schon richtig.",thisRound:"Diese Runde",
      platHint:"Platin gibt es nur, wenn jedes Spiel beim ersten Versuch fehlerfrei war.",platGame:"Platin: beim ersten Versuch fehlerfrei!",
      rankNew:"Neuer Rang!",allRanks:"Alle Ränge",rankNext:(n,name)=>`noch ${n} bis ${name}`,rankTop:"Höchster Rang!",today:"heute",rankOk:"Weiter!",
      review:"Lerne aus deinen Fehlern",gap:"Lücke",learn:"Erst lernen",learnAgain:"Infos nochmal ansehen",cardsHow:"Lies die Infokarten in Ruhe durch. Tipp: Tippe auf **Abspielen** und **Vorlesen**.",cardsHead:"Infokarten",gamesHead:"Spiele",cardsN:n=>`${n} Karten`,cardsDone:"✓ Fertig",cardsRead:"gelesen",cardsNew:"noch nicht gelesen",startGame:"Zum Spiel ▸",read:"Vorlesen",auto:"Abspielen",pause:"Pause",prev:"Zurück",
      capHint:"🔠 **Achte auf Groß- und Kleinschreibung!** Sie zählt hier.",capMiss:"Fast! Die Großschreibung zählt – so ist es richtig:",almost:"Fast richtig – achte auf die Rechtschreibung! Kein Punkt. Richtig ist:",
      pfadNext:"Nächster Schritt",pfadBack:"Zurück zum Lernpfad",videoNote:"Das Video liegt bei YouTube. Mit dem Klick öffnet sich YouTube (Google) in einem neuen Tab.",videoExt:"Du verlässt jetzt diese Seite: Das Video liegt bei YouTube (Google).",learnFirst:"Schau dir zuerst die Infos an – danach startet das Spiel. Tipp: **Abspielen** und **Vorlesen** antippen."},
  en:{map:"Games",pts:"points",stars:"stars",next:"Next",check:"Check",again:"Play again",nextLvl:"Next game",
      toMap:"All games",right:"Correct!",wrong:"Not quite.",correctIs:"Correct answer:",forExample:"For example:",timeUp:"Time’s up!",
      start:"Start",record:"New best score!",best:"Best",open:"not played yet",result:"See results",
      saved:"Your progress is only saved on this device.",reset:"Start again from zero",
      resetQ:"Delete all points and your initials?",
      levelOf:(a,b)=>`${a} of ${b}`,moves:n=>n===1?"1 move":`${n} moves`,correctN:n=>`${n} correct`,
      pair:"Pair found",grey:"Grey area – both answers count.",undo:"Tap to put it back.",
      orderCheck:"Check the order",orderInfo:"You can only check once.",correctOrder:"Correct order",
      estOk:"Lock in my guess",bull:"Spot on!",close:"Close!",off:"Not close.",yours:"Your guess:",
      tapGap:"Tap a gap.",chooseFor:"Choose for gap",
      time:"Time",score:"Score",rushGoal:(z,s)=>`Goal: ${z} correct answers in ${s} seconds`,
      tiles:"Tap the words in the right order.",solution:"Answer:",
      finishBtn:"If you’re finished, click here",finishSub:"Create your result code for your teacher.",finishPill:"Finished?",
      codeTitle:"Your result code",codeHow:"Type your **initials** and tap **Create code**. Then show the QR code to your teacher.",
      initials:"Your initials",initialsPh:"e.g. LM",create:"Create code",update:"Update code",
      codeShow:"Show this code to your teacher.",codeLater:"If you play more, come back here – the code updates.",
      total:"Total",noQR:"The QR code could not be created. Show your teacher the text below.",
      german:"Auf Deutsch",showGerman:"Aufgabe auf Deutsch anzeigen",close:"Schließen",tip:"Tipp:",
      island:"World",medalNames:["No medal yet","Bronze medal","Silver medal","Gold medal","Platinum medal"],
      medalNext:(n,p,name)=>`${n} more ${p} for the ${name.toLowerCase()}`,medalTop:"Top medal – well done!",
      medalWon:"You won a new medal!",medalOk:"Great!",perfect:"PERFECT!",platinum:"PLATINUM!",
      newFlags:n=>n===1?"+1 new flag":`+${n} new flags`,noNew:"No new flags – you already had these right.",thisRound:"This round",
      platHint:"Platinum only if every game was perfect on the first try.",platGame:"Platinum: perfect on the first try!",
      rankNew:"New rank!",allRanks:"All ranks",rankNext:(n,name)=>`${n} more to ${name}`,rankTop:"Top rank!",today:"today",rankOk:"Keep going!",
      review:"Learn from your mistakes",gap:"Gap",learn:"Learn first",learnAgain:"Learn again",cardsHow:"Read the cards in your own time. Tip: tap **Play** and **Read aloud**.",cardsHead:"Learn the facts",gamesHead:"Games",cardsN:n=>`${n} cards`,cardsDone:"✓ Done",cardsRead:"read",cardsNew:"not read yet",startGame:"Start the game ▸",read:"Read aloud",auto:"Play",pause:"Pause",prev:"Back",
      capHint:"🔠 **Capital letters count here!** · Achte auf Groß- und Kleinschreibung.",capMiss:"Almost! Capital letters count – it is written:",almost:"Almost! Check your spelling – no point this time. Correct:",
      pfadNext:"Next step",pfadBack:"Back to the lesson path",videoNote:"The video is on YouTube. Clicking opens YouTube (Google) in a new tab.",videoExt:"You are leaving this page: the video is on YouTube (Google).",learnFirst:"First learn the facts – then play the game. Tip: tap **Play** and **Read aloud**."}
};

/* ---------- Medaillen ---------- */
const TIERS = [0.5, 0.75, 0.9];                  // Bronze ab 50 %, Silber ab 75 %, Gold ab 90 %
function tierOf(pts, max){ let t=0; if(max) TIERS.forEach((p,i)=>{ if(pts/max >= p-1e-9) t=i+1; }); return t; }
let MEDAL_UID = 0;
function medalSvg(t, size){
  const C = [["#EEF1F5","#C9D0DA","#9AA3AF"],["#F7C9A0","#C27A45","#7E441C"],["#FBFCFE","#B4BCC8","#6E7887"],["#FFE68A","#E3A51A","#9A6500"],["#FFFFFF","#BFE6F5","#4F8FB0"]][t];
  const id = "mg"+(++MEDAL_UID), cx=50, cy=78;
  const star = Array.from({length:10},(_,i)=>{ const r=i%2?7.5:17, a=-Math.PI/2+i*Math.PI/5; return (cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1); }).join(" ");
  return `<svg class="medal" viewBox="0 0 100 120" width="${size}" height="${size*1.2}" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".55" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs>
    ${t?`<path d="M28 0 L48 52 L35 58 L15 5 Z" fill="${t===4?"#6B4FD8":"#2F5DA8"}"/><path d="M72 0 L52 52 L65 58 L85 5 Z" fill="${t===4?"#2BB3C8":"#E0362C"}"/>`:`<path d="M28 0 L48 52 L35 58 L15 5 Z M72 0 L52 52 L65 58 L85 5 Z" fill="#D5DAE2"/>`}
    <circle cx="${cx}" cy="${cy}" r="36" fill="url(#${id})" stroke="${C[2]}" stroke-width="4" ${t?"":'stroke-dasharray="7 6"'}/>
    <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
    ${t===4?`<circle cx="${cx}" cy="${cy}" r="40" fill="none" stroke="#9FE7FF" stroke-width="2" stroke-dasharray="3 5"/>`:""}
    ${t?`<polygon points="${star}" fill="#fff" fill-opacity=".9" stroke="${C[2]}" stroke-width="2.5" stroke-linejoin="round"/>`:`<text x="50" y="90" text-anchor="middle" font-size="34" font-weight="800" fill="#9AA3AF" font-family="system-ui,sans-serif">?</text>`}
  </svg>`;
}
const FLAG_DE = `<svg viewBox="0 0 5 3" aria-hidden="true"><rect width="5" height="1" fill="#000"/><rect width="5" height="1" y="1" fill="#DD0000"/><rect width="5" height="1" y="2" fill="#FFCE00"/></svg>`;

/* ---------- Echte Sprachaufnahmen (z. B. Akzente): Knöpfe zum Anhören ---------- */
// h = [{src:"../audio/accents/x.mp3", label:"A woman from Sydney"}], txt = optionaler Text zum Aufklappen
let HEAR = null, STOPREAD = null;
function stopAllAudio(){ hearStop(); try{ STOPREAD && STOPREAD(); }catch(e){} try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} }
function hearStop(){ if(HEAR){ try{ HEAR.a.pause(); }catch(e){} HEAR.b && HEAR.b.classList.remove("on"); HEAR = null; } }
function hearBtn(x){ return `<button type="button" class="hb" data-hear="${esc(x.src)}"><span class="hb-i" aria-hidden="true">▶</span>${esc(x.label||"Listen")}</button>`; }
function hearRow(h, txt){ h = [].concat(h); const rows = h.some(Array.isArray); return `<div class="ln-hear${rows?" rows":""}">${rows ? h.map(r=>`<div class="hb-row">${[].concat(r).map(hearBtn).join("")}</div>`).join("") : h.map(hearBtn).join("")}</div>${txt?`<details class="ln-de hear-t"><summary>📄 ${W && W.sprache==="en" ? "What do they read?" : "Text"}</summary><p>${rich(txt)}</p></details>`:""}`; }
function hearClick(b){
  const same = HEAR && HEAR.b === b; stopAllAudio(); if(same) return;
  const a = new Audio(b.dataset.hear); HEAR = {a, b}; b.classList.add("on");
  a.onended = a.onerror = a.onpause = () => { if(HEAR && HEAR.a===a) hearStop(); };
  const pr = a.play(); if(pr && pr.catch) pr.catch(()=>hearStop());
}

let W, T, S, KEY, APP, MAX = 0, cleanups = [], CUR = null, RUN = 0, RUNGAIN = 0, TIER0 = 0, RANKED = false, RANK_I = 0;
const LV = () => W.levels;
const $ = (s, el=document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// In Inhalten: **fett**, *kursiv*, ~~durchgestrichen~~
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/~~(.+?)~~/g, "<s>$1</s>");
function shuffle(a){ const b=a.slice(); for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b; }
// Antwortreihenfolge mischen, aber die richtige Antwort nie dreimal hintereinander an derselben Stelle (A, B, C …) – hist merkt sich die letzten Stellen
function orderFor(n, c, hist){ let o; for(let t=0;t<40;t++){ o=shuffle([...Array(n).keys()]); const p=o.indexOf(c), h=hist.length;
    if(!(h>=2 && hist[h-1]===p && hist[h-2]===p) && !(t<20 && h>=1 && hist[h-1]===p && Math.random()<.35)) break; }
  hist.push(o.indexOf(c)); return o; }
// Reihenfolge mit höchstens max gleichen Werten (key) hintereinander, z. B. bei Wischkarten oder Sortierkörben
function noRuns(a, key, max){ let b=shuffle(a); for(let t=0;t<60;t++){ let run=1, ok=true; for(let i=1;i<b.length && ok;i++){ run = key(b[i])===key(b[i-1]) ? run+1 : 1; if(run>max) ok=false; } if(ok) return b; b=shuffle(a); } return b; }
const fmt = (v,d) => Number(v).toLocaleString(W.sprache==="en"?"en-GB":"de-DE",{minimumFractionDigits:d,maximumFractionDigits:d});
const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Punkte ---------- */
const EXTMAX = {};   // Höchstpunktzahl für eigene Spieltypen (LW.addGame)
function maxOf(lv){
  switch(lv.typ){
    case "memory": return lv.paare.length;
    case "quiz": return lv.fragen.length*(lv.punkte||1);
    case "swipe": return lv.karten.length;
    case "sortieren": return lv.items.length;
    case "rush": return lv.ziel;
    case "zeitstrahl": return lv.items.length;
    case "satzbau": return lv.saetze.length*(lv.punkte||2);
    case "schaetzen": return lv.fragen.length*2;
    case "lueckentext": return (lv.text.match(/\[\[/g)||[]).length;
    case "eingabe": return lv.fragen.length*(lv.punkte||1);
    case "auftrag": return lv.punkte===0 ? 0 : (lv.punkte||1);
    case "tippbau": return lv.saetze.length*2;
  }
  if(EXTMAX[lv.typ]) return EXTMAX[lv.typ](lv);
  return 0;
}
// Punkte pro Aufgabe: S.lv[id].it = {aufgabe: punkte}. Eine Aufgabe zählt nur einmal – Wiederholen bringt nur Flaggen für vorher falsche Aufgaben.
const lvById = id => LV().find(l=>l.id===id);
function lvRec(id){ const r = S.lv[id] || (S.lv[id] = {best:0, runs:0, it:{}}); if(!r.it) r.it = {}; return r; }
function best(id){ const r = S.lv[id]; if(!r) return 0; const l = lvById(id), m = l ? maxOf(l) : Infinity;
  const sum = Object.values(r.it||{}).reduce((a,b)=>a+b,0); return Math.min(m, Math.max(r.legacy||0, sum, r.it ? 0 : (r.best||0))); }
const played = id => !!(S.lv[id] && (S.lv[id].runs || Object.keys(S.lv[id].it||{}).length || S.lv[id].legacy));
const platGame = id => !!(S.lv[id] && S.lv[id].pf);
// Medaille der Lernwelt: Bronze/Silber/Gold nach Punkten, Platin nur wenn jedes Spiel beim ersten Versuch fehlerfrei war
function topicTier(){ const t = tierOf(total(), MAX); return (t===3 && LV().every(l=>platGame(l.id))) ? 4 : t; }
const total = () => LV().reduce((a,l)=>a+best(l.id),0);
// Live-Stand: Es zählt pro Spiel der beste Versuch. Während eines Spiels zählt der laufende Versuch mit, sobald er den Bestwert übertrifft.
// Fehler sammeln: am Ende eines Spiels als Lern-Box zeigen
let MISS = [];
function miss(q, a, e){ if(!CUR) return; q=String(q??""); if(q && MISS.some(m=>m.q===q)) return; MISS.push({q, a:String(a??""), e:e||""}); }
function liveTotal(){ return total(); }
function starsFor(pts,max){ if(!max) return 0; const p=pts/max; return p>=.9?3:p>=.6?2:pts>0?1:0; }
const starHtml = n => `<span class="stars" aria-label="${n} von 3">${[0,1,2].map(i=>i<n?"★":`<span class="off">★</span>`).join("")}</span>`;

function load(){
  S = {lv:{}, name:"", done:false, seen:{}};
  try{ const r = JSON.parse(localStorage.getItem(KEY)); if(r){ S.lv=r.lv||{}; S.name=r.name||""; S.done=!!(r.done || (r.ab && r.ab.done)); S.seen=r.seen||{}; } }catch(e){}
  // ältere Spielstände (nur Bestwert pro Spiel) übernehmen
  for(const id in S.lv){ const r = S.lv[id]; if(!r.it){ r.it = {}; r.legacy = r.best || 0; } }
}
// Reset: auch die Namen/Kürzel aller anderen Welten und der Insel löschen, damit beim „Finish“ kein früherer Name erscheint
function clearNames(){ try{ for(const k of Object.keys(localStorage)){
  if(/^insel-.*-name$/.test(k)) localStorage.removeItem(k);
  else if(/^lw-.*-v1$/.test(k)){ try{ const r = JSON.parse(localStorage.getItem(k)); if(r && r.name){ r.name = ""; localStorage.setItem(k, JSON.stringify(r)); } }catch(e){} }
} }catch(e){} }
function save(reset){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){}
  if(W && W.pfad && window.FRS_SYNC) try{ FRS_SYNC.push(W, KEY, S, { done:pfadCur(), total:pfadSteps().length, pts:total(), max:MAX }, reset); }catch(e){} }   // Lernpfade: Stand auf dem Server sichern (sync.js)

/* ---------- Effekte ---------- */
function pop(el, text){
  if(!el) return;
  const r = el.getBoundingClientRect(), d = document.createElement("div");
  d.className="pop"; d.textContent=text; d.style.left=(r.left+r.width/2)+"px"; d.style.top=(r.top+8)+"px";
  document.body.appendChild(d); setTimeout(()=>d.remove(), 950);
}
const RK = () => (W && (W.rang || W.insel) || {}).k;   // Rang-Welt: Englisch über die Insel, Sport über W.rang
const todayN = () => RANKED ? UH.today(RK()) : 0;
function chipInner(){
  if(!RANKED) return `<span class="chip-ic" aria-hidden="true">${W.sammel||"⭐"}</span><span id="ptsNum">${liveTotal()}</span><span class="chip-max">/${MAX}</span>`;
  const n = todayN(), r = UH.rank(RK(), n);
  return `<span class="chip-ic" aria-hidden="true">${W.sammel||"⭐"}</span><span id="ptsNum">${n}</span>
    <span class="rk-ic" aria-hidden="true">${r.icon}</span><span class="rk" title="${esc(r.top?T.rankTop:T.rankNext(r.toNext, r.nextName))}"><span class="rk-n">${esc(r.name)}</span><span class="rk-bar"><i style="width:${Math.round(r.pct*100)}%"></i></span></span>`;
}
function updateChip(bump){
  const c=$("#ptsChip"); if(!c) return;
  const old = +(($("#ptsNum")||{}).textContent||0);
  c.innerHTML = chipInner();
  const v = +(($("#ptsNum")||{}).textContent||0);
  if(bump && v>old && c.animate) c.animate([{transform:"scale(1)"},{transform:"scale(1.18)"},{transform:"scale(1)"}],{duration:320});
  if(RANKED){ const r = UH.rank(RK(), todayN()); if(r.i > RANK_I){ RANK_I = r.i; if(bump) setTimeout(()=>rankPop(r), 350); } }
}
document.addEventListener("click", e=>{ if(RANKED && e.target.closest("#ptsChip")) UH.rankSheet(RK(), todayN(), W.sprache==="en"); });
document.addEventListener("keydown", e=>{ if(RANKED && (e.key==="Enter"||e.key===" ") && e.target.closest && e.target.closest("#ptsChip")){ e.preventDefault(); UH.rankSheet(RK(), todayN(), W.sprache==="en"); } });
function rankPop(r){
  if(document.querySelector(".medal-pop")) { setTimeout(()=>rankPop(r), 1200); return; }
  if(r.hidden && UH.godCard){ UH.godCard(RK(), W.sprache==="en"); confetti(200); return; }
  const d=document.createElement("div"); d.className="medal-pop rank-pop"; d.setAttribute("role","dialog"); d.setAttribute("aria-label", T.rankNew);
  d.innerHTML = `<div class="mp-card"><div class="rk-big" aria-hidden="true">${r.icon}</div>
    <p class="rk-kicker">${T.rankNew}</p><h2 class="disp">${esc(r.name)}</h2>
    <p class="mp-pts">${W.sammel||"⭐"} ${todayN()} ${T.today}</p>
    <p class="rk-next">${r.top ? T.rankTop : T.rankNext(r.toNext, r.nextIcon+" "+esc(r.nextName))}</p>
    <button class="btn big">${T.rankOk}</button></div>`;
  document.body.appendChild(d); confetti(120);
  const b=d.querySelector(".btn"); b.focus({preventScroll:true}); b.onclick=()=>{ d.remove(); if(r.top && !r.hidden && RK()) UH.rankSheet(RK(), todayN(), W.sprache==="en", {reveal:true}); };
}
function fly(fromEl, onLand){
  const to = $("#ptsChip");
  if(!fromEl || !to || reduced() || !document.body.animate){ onLand && onLand(); return; }
  const a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect();
  const x0=a.left+a.width/2, y0=a.top+a.height/2, dx=b.left+b.width/2-x0, dy=b.top+b.height/2-y0;
  const outer=document.createElement("div"), inner=document.createElement("div");
  outer.className="flyer"; outer.style.cssText=`position:fixed;left:${x0}px;top:${y0}px;z-index:55;pointer-events:none;`;
  inner.style.cssText=`font-size:2.2rem;line-height:1;transform:translate(-50%,-50%)`;
  inner.innerHTML = W.sammel || "⭐";
  outer.appendChild(inner); document.body.appendChild(outer);
  outer.animate([{transform:"translateX(0)"},{transform:`translateX(${dx}px)`}],{duration:700,easing:"linear",fill:"forwards"});
  inner.animate([{transform:"translate(-50%,-50%) scale(1)"},{transform:`translate(-50%,calc(-50% + ${Math.min(dy,0)-90}px)) scale(1.25)`,offset:.45},{transform:`translate(-50%,calc(-50% + ${dy}px)) scale(.5)`}],
    {duration:700,easing:"cubic-bezier(.3,.7,.6,1)",fill:"forwards"});
  setTimeout(()=>{ outer.remove(); onLand && onLand(); }, 700);
}
function confetti(n){
  if(reduced()) return; n = n || 120;
  const c=document.createElement("canvas"); c.id="confetti"; document.body.appendChild(c);
  const x=c.getContext("2d"), dpr=window.devicePixelRatio||1; c.width=innerWidth*dpr; c.height=innerHeight*dpr; x.scale(dpr,dpr);
  const cols = W.konfetti || ["#F26A1B","#FFC233","#2E9E66","#2F5DA8"];
  const P = Array.from({length:n},()=>({x:innerWidth/2+(Math.random()-.5)*160,y:innerHeight*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*12-4,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[Math.floor(Math.random()*cols.length)]}));
  let t=0;(function f(){ x.clearRect(0,0,innerWidth,innerHeight);
    P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore();});
    if(++t<110 && c.isConnected) requestAnimationFrame(f); else c.remove(); })();
}
// Punkte gutschreiben: "+n" zeigen, Symbol zum Zähler fliegen lassen, Zähler beim Ankommen erhöhen
function score(el, n){ if(!n) return; pop(el, "+"+n); fly(el, ()=>updateChip(true)); }
// Aufgaben gutschreiben: list = [[aufgabe, punkte], …]. Flaggen gibt es nur für Punkte, die diese Aufgabe vorher noch nicht hatte.
function award(list, el){
  if(!CUR) return 0;
  const r = lvRec(CUR.id), before = best(CUR.id);
  list.forEach(([k,p])=>{ if(p > (r.it[k]||0)) r.it[k] = p; });
  const gain = best(CUR.id) - before, any = list.some(([k,p])=>p>0);
  if(gain > 0){ RUNGAIN += gain; r.best = best(CUR.id); save(); if(RANKED) UH.addToday(RK(), gain); score(el, gain); }
  else if(any && el) pop(el, "✓");
  return gain;
}

/* ---------- Untere Leiste (Feedback + Weiter) ---------- */
function closeSheet(){ clearTimeout(autoT); const s=$("#sheet"); if(s) s.remove(); const a=$("#area"); if(a) a.style.paddingBottom=""; }
function bar(cls, html){
  closeSheet();
  const d=document.createElement("div"); d.id="sheet"; d.className="sheet "+cls; d.innerHTML=`<div class="sheet-in">${html}</div>`;
  document.body.appendChild(d);
  const a=$("#area"); if(a) a.style.paddingBottom=(d.offsetHeight+10)+"px";
  return d;
}
// Richtige Antwort: kurze Rückmeldung, dann geht es von selbst weiter (Antippen beschleunigt).
// Falsche Antwort: Lösung/Erklärung bleibt stehen, bis man auf "Weiter" tippt.
let autoT = null;
function sheet(kind, head, body, label, onNext){
  clearTimeout(autoT);
  if(false && kind==="ok" && onNext){
    const words = String(body||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length, ms = words ? Math.min(4200, 1300 + words*170) : 950;
    const d = bar(kind+" auto", `<div class="sheet-t" role="status"><b>${head}</b>${body?`<div>${body}</div>`:""}</div><div class="auto-bar" aria-hidden="true"><i style="animation-duration:${ms}ms"></i></div>`);
    let done = false; const go = () => { if(done) return; done = true; clearTimeout(autoT); onNext(); };
    autoT = setTimeout(()=>{ if(d.isConnected) go(); }, ms); d.onclick = go;
    return d;
  }
  const d = bar(kind, `<div class="sheet-t" role="status"><b>${head}</b>${body?`<div>${body}</div>`:""}</div>${label?`<button class="btn big">${esc(label)}</button>`:""}`);
  const b = d.querySelector(".btn"); if(b){ b.onclick = e => { stopAllAudio(); onNext && onNext(e); }; setTimeout(()=>b.focus({preventScroll:true}), 30); }
  return d;
}

/* ---------- Gerüst ---------- */
// Wohin führt "Fertig"? In einer Klasseninsel zur Insel, sonst zur eigenen Code-Seite
const finTarget = () => W.insel ? `data-href="${esc(W.insel.href)}#fertig"` : `data-go="fertig"`;
function topbar(o){
  o = o || {};
  const lv = o.lvl;
  // „Alles zurücksetzen“ steht ganz links – weit weg vom Fertig-Knopf, damit man es nicht aus Versehen erwischt
  return `<div class="topbar">
    ${o.pill && !o.back?`<button class="pill-reset" title="${esc(T.reset)}" aria-label="${esc(T.reset)}"><span aria-hidden="true">↺</span><span class="bl"> ${T.reset}</span></button>`:""}
    ${o.back?`<button class="back" data-go="" aria-label="${T.map}"><span aria-hidden="true">←</span><span class="bl"> ${T.map}</span></button>`:""}
    ${o.island?`<button class="back" data-href="${esc(W.insel.href)}" aria-label="${T.island}"><span aria-hidden="true">${W.insel.icon||"🗺️"}</span><span class="bl"> ${T.island}</span></button>`:""}
    ${o.title?`<div class="tb-title"><span class="ic" aria-hidden="true">${o.icon||"🎯"}</span><div style="min-width:0">${o.art?`<p class="tb-art">${esc(o.art)}</p>`:""}<h1 class="disp">${esc(o.title)}</h1></div></div>`:`<span class="sp"></span>`}
    ${o.pill?`<button class="pill-fin" ${finTarget()}><span aria-hidden="true">🏁</span> ${T.finishPill}</button>`:""}
    ${RANKED && UH.prefsHTML ? UH.prefsHTML(W.rang ? {nurGeschlecht:true} : null) : ""}
    <span class="chip${RANKED?" rchip":""}" id="ptsChip"${RANKED?` role="button" tabindex="0" aria-label="${esc(T.allRanks)}"`:""}>${chipInner()}</span></div>`;
}
function howBox(text, de, tip, extra){
  if(!text) return "";
  return (W.thema?`<div class="topic-strip"><span aria-hidden="true">📘</span> <b>${esc(W.thema)}</b></div>`:"")+`<div class="how"><div class="how-t">${rich(text)}</div>${extra||""}${de?`
    <button class="flag" data-tr aria-label="${T.showGerman}" aria-expanded="false">${FLAG_DE}</button>
    <div class="tr-pop" hidden role="dialog" aria-label="${T.german}">
      <button class="tr-x" data-trx aria-label="${T.close}">×</button>
      <p class="tr-h"><span class="tr-flag">${FLAG_DE}</span> ${T.german}</p>
      <p>${rich(de)}</p>${tip?`<p class="tr-tip"><b>${T.tip}</b> ${rich(tip)}</p>`:""}
    </div>`:""}</div>`;
}
function fit(){
  const a=$("#area"); if(!a) return;
  const top = a.getBoundingClientRect().top + window.scrollY;
  const v = Math.max(150, Math.round(window.innerHeight - top - 14));
  document.documentElement.style.setProperty("--avail", v+"px");
}

function decks(){ const seen = new Set(), out = []; LV().forEach(l=>{ const D = deckOf(l); if(!D || !D.folien || !D.folien.length) return; const k = deckKey(l); if(seen.has(k)) return; seen.add(k); out.push({k, D, l}); }); return out; }
function home(){
  if(W.pfad) return pfadHome();
  const dk = decks();
  const lvls = LV();
  const st = lvls.reduce((a,l)=>a+starsFor(best(l.id),maxOf(l)),0);
  const tier = topicTier(), nextP = TIERS[tier] !== undefined ? Math.ceil(TIERS[tier]*MAX - 1e-9) - total() : 0;
  return topbar({island:!!W.insel, pill:true}) + `<header class="hero">${W.hero}</header>
  <div class="stats">
    <div class="panel stat"><b>${total()}<small> / ${MAX}</small></b><span>${T.pts}</span><div class="meter"><i style="width:${Math.round(total()/MAX*100)}%"></i></div></div>
    <div class="panel stat"><b>${st}<small> / ${lvls.length*3}</small></b><span>${T.stars}</span><div class="meter"><i style="width:${Math.round(st/(lvls.length*3)*100)}%"></i></div></div>
    <div class="panel stat medal-stat${tier?" has":""}">${medalSvg(tier, 46)}<div><b class="m-name">${T.medalNames[tier]}</b>
      <span>${tier>=4 ? T.medalTop : tier===3 ? T.platHint : T.medalNext(nextP, T.pts, T.medalNames[tier+1])}</span></div></div>
  </div>
  ${dk.length ? `<h2 class="sec-h">📖 ${T.cardsHead}</h2><div class="levels decks">${dk.map(({k,D,l})=>`<button class="panel lvl deck${S.seen[k]?" read":""}" data-go="cards=${esc(l.id)}">
      <span class="ic" aria-hidden="true">📖</span><span class="t">${esc(D.titel||l.titel)}</span>
      <span class="k">${T.cardsN(D.folien.length)}</span><span class="s"><span>${S.seen[k]?"✓ "+T.cardsRead:T.cardsNew}</span></span></button>`).join("")}</div>
  <h2 class="sec-h">🎮 ${T.gamesHead}</h2>` : ""}
  <div class="levels">${lvls.map(l=>{
    const m=maxOf(l), b=best(l.id);
    return `<button class="panel lvl" data-go="l=${esc(l.id)}">
      <span class="ic" aria-hidden="true">${l.icon||"🎯"}</span>
      <span class="t">${esc(l.titel)}</span>
      <span class="k">${deckOf(l)?"📖 ":""}${esc(l.art||"")}${l.ab?" · 📒":""}</span>
      <span class="s"><span>${played(l.id)?`${b}/${m}`:T.open}</span>${platGame(l.id)?`<span class="plat-b" title="${esc(T.platGame)}">${medalSvg(4,16)}</span>`:""}${starHtml(starsFor(b,m))}</span></button>`;}).join("")}</div>
  <div class="foot"><span>${T.saved}</span><button id="lwReset">${T.reset}</button></div>`;
}

function render(){
  cleanups.forEach(f=>{ try{f();}catch(e){} }); cleanups=[];
  document.querySelectorAll("#confetti,.pop,.flyer,.medal-pop").forEach(x=>x.remove());
  closeSheet(); CUR=null; RUN=0; RUNGAIN=0; MISS=[]; stopAllAudio(); STOPREAD = null;
  try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
  const h = location.hash.slice(1);
  if(h==="fertig" && W.insel){ location.replace(W.insel.href+"#fertig"); return; }
  if(h==="fertig"){
    APP.innerHTML = topbar({back:true, title:T.codeTitle, icon:"🏁"}) + howBox(T.codeHow, W.sprache==="en"?TXT.de.codeHow:null) + `<div id="area"></div>`;
    document.title = T.codeTitle+" – "+W.titel; fit(); finale($("#area")); return;
  }
  if(W.pfad && h && !pfadOpenHash(h)){ location.replace(location.pathname+location.search+"#"); return; }
  const lm = h.match(/^learn=(.+)$/), ll = lm && LV().find(x=>x.id===decodeURIComponent(lm[1]));
  if(ll && deckOf(ll)){ learnScreen(ll); return; }
  const cm = h.match(/^cards=(.+)$/), cl = cm && LV().find(x=>x.id===decodeURIComponent(cm[1]));
  if(cl && deckOf(cl)){ learnScreen(cl, true); return; }
  const m = h.match(/^l=(.+)$/), l = m && LV().find(x=>x.id===decodeURIComponent(m[1]));
  if(!l){ APP.innerHTML = home(); document.title = W.titel; return; }
  CUR = l; TIER0 = topicTier();
  const again = deckOf(l) ? (!S.seen[deckKey(l)] ? `<button class="ln-again new" data-go="learn=${esc(l.id)}" title="${T.learnAgain}">📖 ${T.learn}</button>` : `<button class="ln-again" data-go="learn=${esc(l.id)}" aria-label="${T.learnAgain}" title="${T.learnAgain}">📖</button>`) : "";
  APP.innerHTML = topbar({back:true, title:l.titel, icon:l.icon, art:l.art, pill:true}) + (W.pfad ? "" : howBox(l.anleitung, l.anleitungDe, l.tipp, again)) + `<div id="area"></div>`;
  document.title = l.titel+" – "+W.titel;
  fit();
  const A = $("#area");
  GAMES[l.typ](l, A, (pts, info, pf)=>finish(l, A, pts, info, pf));
  if(W.pfad && l.typ!=="auftrag" && l.anleitung){   // Lernpfad: Anweisung steht immer oben auf der Spielkarte (Spiele bauen ihre Karte oft neu)
    const put = () => { if(A.querySelector(".pf-how") || A.querySelector(".res-wrap")) return; const t = A.querySelector(".panel"), h = pfHow(l);
      if(t) t.insertAdjacentHTML("afterbegin", h); else A.insertAdjacentHTML("afterbegin", h); };
    put(); const mo = new MutationObserver(put); mo.observe(A, {childList:true}); cleanups.push(()=>mo.disconnect()); }
}
function pfHow(l){ return `<div class="pf-how"><p class="pf-how-t"><span aria-hidden="true">📋</span> ${rich(l.anleitung)}</p>${l.anleitungDe?deBtn():""}
  ${l.anleitungDe?`<p class="de pf-how-de">${rich(l.anleitungDe)}${l.tipp?`<br><b>${T.tip}</b> ${rich(l.tipp)}`:""}</p>`:""}</div>`; }
const deBtn = () => `<button type="button" class="de-b" data-detoggle aria-pressed="${document.body.classList.contains("de-on")}" title="Deutsch anzeigen" aria-label="Deutsch anzeigen">${FLAG_DE}</button>`;

/* ---------- Erst lernen: animierte Info-Folien vor einem Spiel ---------- */
// level.lernen = { titel, folien:[{bild, jahr, titel, text, de} | {video:"YouTube-ID", titel, text, de}] }
// oder ein Name aus W.lernen (dann teilen sich mehrere Spiele dieselben Folien).
const deckOf = l => !l || !l.lernen ? null : (typeof l.lernen === "string" ? (W.lernen||{})[l.lernen] : l.lernen);
const deckKey = l => typeof l.lernen === "string" ? l.lernen : l.id;
const yearNum = j => { const t = String(j||"").replace(/\b(c\.|AD|BC)\s*/gi,"").trim(); if(!/^\d[\d,]*s?$/.test(t)) return null; const n = +t.replace(/[,s]/g,""); return /BC/i.test(j) ? -n : n; };
const plain = t => String(t||"").replace(/\*\*|~~|\*/g, "");
function learnScreen(l, fromHome){
  const D = deckOf(l), F = D.folien, key = deckKey(l), seen = !!S.seen[key];
  APP.innerHTML = topbar({back:true, title:D.titel || l.titel, icon:"📖", pill:true, art:fromHome?T.cardsHead:T.learn}) + howBox(fromHome?T.cardsHow:T.learnFirst, W.sprache==="en"?TXT.de[fromHome?"cardsHow":"learnFirst"]:null) + `<div id="area"></div>`;
  document.title = (D.titel || l.titel)+" – "+W.titel; fit();
  const A = $("#area"), hasTTS = "speechSynthesis" in window && window.SpeechSynthesisUtterance, canSpeak = !!(W.audio || hasTTS);
  let player = null;
  A.innerHTML = `<div class="learn">
    <div class="panel ln-stage" id="lnStage"></div>
    <div class="ln-track"><span class="ln-line"><i id="lnFill"></i></span>${F.map((f,k)=>`<button class="ln-dot" data-k="${k}" aria-label="${k+1}"><i>${f.video?"▶":""}</i>${f.jahr?`<small>${esc(f.jahr)}</small>`:""}</button>`).join("")}</div>
    <div class="ln-ctrl">
      <button class="btn alt ln-b" id="lnPrev" aria-label="${T.prev}">◀</button>
      <button class="btn alt ln-b" id="lnAuto" aria-pressed="false">▶ ${T.auto}</button>
      ${canSpeak?`<button class="btn alt ln-b" id="lnVoice" aria-pressed="false">🔊 ${T.read}</button>`:""}
      <button class="btn alt ln-b" id="lnNext" aria-label="${T.next}">${T.next} ▸</button>
      <span class="sp"></span>
      <button class="btn big" id="lnGo" ${seen||(fromHome&&!W.pfad)?"":"disabled"}>${fromHome?T.cardsDone:T.startGame}</button>
    </div></div>`;
  let i = -1, auto = false, voice = false, tm = null, raf = null, ENDREACHED = false;
  const hush = () => { hearStop(); if(player){ player.onended = player.onerror = null; try{ player.pause(); }catch(e){} player = null; } try{ hasTTS && speechSynthesis.cancel(); }catch(e){} };
  const stop = () => { clearTimeout(tm); cancelAnimationFrame(raf); hush(); };
  cleanups.push(stop);
  STOPREAD = () => { if(auto) setAuto(false); clearTimeout(tm); if(player){ player.onended = player.onerror = null; try{ player.pause(); }catch(e){} player = null; } };
  // Stimme: zuerst die vorbereitete Audiodatei (natürliche Stimme), sonst die beste Systemstimme mit passendem Akzent
  const ACC = W.akzent || (W.sprache==="en" ? "en-GB" : "de-DE");
  function voiceFor(){ try{ const v = speechSynthesis.getVoices().filter(x=>x.lang && x.lang.replace("_","-").toLowerCase().startsWith(ACC.slice(0,2).toLowerCase()));
    const same = v.filter(x=>x.lang.replace("_","-").toLowerCase()===ACC.toLowerCase()), pool = same.length ? same : v;
    const score = x => (/premium|enhanced|natural|neural/i.test(x.name)?100:0) + (/google|siri|daniel|serena|kate|arthur|martha|samantha|ava|allison|evan|nathan|zoe|aaron|nicky/i.test(x.name)?20:0) + (x.localService?0:5) - (/compact|eloquence|novelty|whisper|bad news|bells|boing|jester|organ|zarvox|trinoids|albert|fred|junior|ralph/i.test(x.name)?100:0);
    return pool.sort((a,b)=>score(b)-score(a))[0] || null; }catch(e){ return null; } }
  function sayTTS(f, then){
    if(!hasTTS){ then && then(); return; }
    try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain((f.titel?f.titel+". ":"")+(f.text||"")+(f.bsp?" "+f.bsp.join(" "):"")));
      const v = voiceFor(); if(v) u.voice = v; u.lang = v ? v.lang : ACC; u.rate = .92;
      u.onend = () => then && then(); speechSynthesis.speak(u); }catch(e){ then && then(); }
  }
  function say(f, then){
    hush(); if(f.video){ then && then(); return; }
    if(W.audio){
      const a = new Audio(`${W.audio}${encodeURIComponent(key)}-${F.indexOf(f)}.mp3`); player = a;
      let fell = false; const fallback = () => { if(fell || player!==a) return; fell = true; player = null; sayTTS(f, then); };
      a.onended = () => { if(player===a){ player = null; then && then(); } }; a.onerror = fallback;
      const p = a.play(); if(p && p.catch) p.catch(fallback); return;
    }
    sayTTS(f, then);
  }
  function schedule(){
    clearTimeout(tm); const f = F[i];
    if(!auto) { if(voice && !f.video) say(f); return; }
    if(f.video){ setAuto(false); return; }
    const go = () => { if(!auto) return; if(i < F.length-1) show(i+1); else setAuto(false); };
    if(voice) say(f, ()=>{ tm = setTimeout(go, 900); });
    else tm = setTimeout(go, Math.max(4500, plain(f.titel+" "+f.text).split(/\s+/).length*360));
  }
  function setAuto(on){ auto = on; const b=$("#lnAuto"); if(b){ b.setAttribute("aria-pressed", on); b.textContent = on ? "⏸ "+T.pause : "▶ "+T.auto; } if(on) schedule(); else { clearTimeout(tm); } }
  function countYear(el, from, to, label){
    if(from===null || to===null || from===to || reduced()){ el.textContent = label; return; }
    const t0 = performance.now(), dur = 1000;
    const step = now => { const k = Math.min(1,(now-t0)/dur), e = 1-Math.pow(1-k,3), n = Math.round(from+(to-from)*e);
      el.textContent = k<1 ? (n<0 ? `${-n} BC` : String(n)) : label; if(k<1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  function show(k){
    const prev = F[i]; i = k; const f = F[i]; cancelAnimationFrame(raf); hush(); hearStop();
    const vb = $("#lnVoice"); if(vb) vb.hidden = !!f.video;
    const st = $("#lnStage");
    // Regel-Folie (Grammatik): Formel als Bausteine, Beispiele mit ✔, typischer Fehler mit ✘, kurze deutsche Regel immer sichtbar
    const ruleSlide = !f.video && (f.formel || f.bsp);
    if(ruleSlide){ const chips = row => `<div class="rl-f">${row.split(/\s*\|\s*/).map((c,n)=> /^(\+|→|=)$/.test(c) ? `<span class="rl-p">${c}</span>` : `<span class="rl-c rl-c${n%4}">${rich(c)}</span>`).join("")}</div>`;
      st.innerHTML = `<div class="rl">
        <h2 class="disp ln-t"><span class="rl-i" aria-hidden="true">${f.bild||"📌"}</span>${rich(f.titel||"")}</h2>
        ${f.text?`<p class="rl-x">${rich(f.text)}</p>`:""}
        ${[].concat(f.formel||[]).map(chips).join("")}
        ${f.bsp?`<ul class="rl-b">${f.bsp.map(b=>`<li><span class="rl-ok" aria-hidden="true">✔</span><span>${rich(b)}</span></li>`).join("")}${[].concat(f.falsch||[]).map(b=>`<li class="no"><span class="rl-no" aria-hidden="true">✘</span><span>${rich(b)}</span></li>`).join("")}</ul>`:""}
        ${f.de?(W.pfad?`<details class="ln-de"><summary>${FLAG_DE} Deutsch</summary><p>${rich(f.de)}</p></details>`:`<p class="rl-de">${FLAG_DE}<span>${rich(f.de)}</span></p>`):""}</div>`; }
    else st.innerHTML = f.video
      ? `<div class="ln-video"><div class="ln-vbox" id="lnV"><button class="ln-play" data-yt="${esc(f.video)}" aria-label="Play video">▶</button><p>${T.videoNote}</p></div>
          <div class="ln-body"><h2 class="disp ln-t">${rich(f.titel||"")}</h2><p class="ln-x">${rich(f.text||"")}</p>${f.de?`<details class="ln-de"><summary>${FLAG_DE} Deutsch</summary><p>${rich(f.de)}</p></details>`:""}</div></div>`
      : `<div class="ln-art">${f.foto ? `<figure class="ln-foto"><img src="${fotoLocal(f.foto)}" alt="${esc(plain(f.titel||""))}" loading="eager" onerror="this.closest('figure').outerHTML='<span>${(f.bild||"📌").replace(/'/g,"")}</span>'"><figcaption>${f.fotoText?`<span class="ln-cap">${rich(f.fotoText)}</span>`:""}<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.foto)}" target="_blank" rel="noopener">📷 Wikimedia Commons</a></figcaption></figure>` : `<span>${f.bild||"📌"}</span>`}</div>
         <div class="ln-body">${f.jahr?`<div class="ln-year" id="lnYear">${esc(f.jahr)}</div>`:""}<h2 class="disp ln-t">${rich(f.titel||"")}</h2><p class="ln-x">${rich(f.text||"")}</p>${f.hoeren?hearRow(f.hoeren, f.hoerText):""}
           ${f.de?`<details class="ln-de"><summary>${FLAG_DE} Deutsch</summary><p>${rich(f.de)}</p></details>`:""}</div>`;
    st.insertAdjacentHTML("beforeend", `<span class="ln-n">${i+1} / ${F.length}</span>`);
    if(f.jahr) countYear($("#lnYear"), prev && prev.jahr ? yearNum(prev.jahr) : null, yearNum(f.jahr), f.jahr);
    A.querySelectorAll(".ln-dot").forEach((d,n)=>{ d.classList.toggle("on", n===i); d.classList.toggle("done", n<i); });
    $("#lnFill").style.width = (F.length>1 ? i/(F.length-1)*100 : 100)+"%";
    $("#lnPrev").disabled = i===0; $("#lnNext").disabled = i===F.length-1;
    if(i===F.length-1){ $("#lnGo").disabled = false; ENDREACHED = true; }
    schedule();
  }
  A.onclick = e => {
    const d = e.target.closest("[data-k]"); if(d){ show(+d.dataset.k); return; }
    if(e.target.closest("#lnPrev") && i>0){ show(i-1); return; }
    if(e.target.closest("#lnNext") && i<F.length-1){ show(i+1); return; }
    if(e.target.closest("#lnAuto")){ if(!auto && i===F.length-1) show(0); setAuto(!auto); return; }
    if(e.target.closest("#lnVoice")){ voice = !voice; const b=$("#lnVoice"); b.setAttribute("aria-pressed", voice); if(voice){ if(!F[i].video) say(F[i], auto ? ()=>{ tm=setTimeout(()=>{ if(auto) (i<F.length-1 ? show(i+1) : setAuto(false)); }, 900); } : null); } else { hush(); if(auto) schedule(); } return; }
    const y = e.target.closest("[data-yt]");
    if(y){ setAuto(false); const id = encodeURIComponent(y.dataset.yt);   // Datenschutz: kein Einbetten, erst nach bewusstem Klick öffnet sich YouTube in einem neuen Tab
      $("#lnV").innerHTML = `<div class="ln-vbox"><p>${T.videoExt}</p><a class="ln-play" style="text-decoration:none;display:inline-grid;place-items:center" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">▶ YouTube</a></div>`; return; }
    if(e.target.closest("#lnGo")){ stop(); if(!fromHome || ENDREACHED || W.pfad) S.seen[key] = 1; save(); location.hash = fromHome ? (W.pfad ? pfadNextHash("c:"+l.id) : "") : "l="+encodeURIComponent(l.id); }
  };
  show(0);
}

function finish(l, A, pts, info, perfectRun){
  closeSheet();
  const m = maxOf(l), r = lvRec(l.id), first = !r.runs;
  const perfect = perfectRun !== undefined ? !!perfectRun : (m>0 && pts>=m);
  if(first) r.pf = perfect;
  r.runs = (r.runs||0) + 1; r.best = best(l.id); save();
  const plat = first && perfect, tierAfter = topicTier(), gain = RUNGAIN;
  CUR = null; RUN = 0; updateChip(false);
  const lvScore = best(l.id), st = starsFor(lvScore, m), idx = LV().indexOf(l), nx = W.pfad ? null : LV()[idx+1], pnx = W.pfad ? pfadNextStep("l:"+l.id) : null;
  const msg = (W.lob||{})[starsFor(pts, m)] || "", rv = MISS.slice(0, 40);
  const rvHtml = rv.length ? `<section class="panel review" aria-label="${T.review}"><h3 class="rv-h">📚 ${T.review}</h3><ul class="rv-list">${rv.map(x=>`<li>${x.q?`<span class="rv-q">${rich(x.q)}</span>`:""}<span class="rv-a">✔ ${rich(x.a)}</span>${x.e?`<span class="rv-e">${rich(x.e)}</span>`:""}</li>`).join("")}</ul></section>` : "";
  A.innerHTML = `<div class="res-wrap${rv.length?" has-rv":""}"><div class="panel result" role="status">
    ${plat?`<div class="stamp plat" aria-hidden="true">${T.platinum}</div>`:perfect?`<div class="stamp" aria-hidden="true">${T.perfect}</div>`:""}
    <div class="bigstars">${starHtml(st)}${platGame(l.id)?`<span class="plat-b big" title="${esc(T.platGame)}">${medalSvg(4,34)}</span>`:""}</div>
    <p class="pts">${lvScore} / ${m}</p>
    <p class="res-gain${gain?"":" none"}">${gain ? `${W.sammel||"⭐"} ${T.newFlags(gain)}` : T.noNew}</p>
    <p class="res-info">${T.thisRound}: ${pts} / ${m}${info?` · ${esc(info)}`:""}</p>
    ${msg?`<p class="res-msg">${esc(msg)}</p>`:""}
    ${l.ab?`<div class="res-ab"><span class="res-ab-i" aria-hidden="true">📒</span><div><b>${esc(W.abTitel||"Jetzt aufs Arbeitsblatt")}</b><span>${rich(l.ab)}</span></div></div>`:""}
    <div class="row">${nx?`<button class="btn big" data-go="l=${esc(nx.id)}">${T.nextLvl}: ${esc(nx.titel)}</button>`:""}${pnx?`<button class="btn big" data-go="${esc(pnx.hash)}">${esc(T.pfadNext)}: ${esc(pnx.titel)}</button>`:W.pfad?`<button class="btn big" data-go="">🧭 ${esc(T.pfadBack)}</button>`:""}
      <button class="btn alt" data-again>${T.again}</button><button class="btn alt" data-go="">${T.toMap}</button></div></div>${rvHtml}</div>`;
  if(plat || perfect || st===3) confetti(plat?200:140); else if(gain && st===2) confetti(45);
  if(tierAfter > TIER0) setTimeout(()=>medalPop(tierAfter), perfect||st===3 ? 1300 : 600);
}
function medalPop(t){
  const d=document.createElement("div"); d.className="medal-pop"; d.setAttribute("role","dialog"); d.setAttribute("aria-label", T.medalNames[t]);
  d.innerHTML = `<div class="mp-card"><div class="mp-medal">${medalSvg(t, 150)}</div>
    <h2 class="disp">${T.medalNames[t]}</h2><p>${T.medalWon}</p><p class="mp-pts">${W.sammel||"⭐"} ${total()} / ${MAX}</p>${t===4?`<p class="mp-plat">${T.platHint}</p>`:""}
    <button class="btn big">${T.medalOk}</button></div>`;
  document.body.appendChild(d); confetti(160);
  const b=d.querySelector(".btn"); b.focus({preventScroll:true}); b.onclick=()=>{ d.remove(); if(r.top && !r.hidden && RK()) UH.rankSheet(RK(), todayN(), W.sprache==="en", {reveal:true}); };
}

function progressBar(arr, cur){ return `<div class="progress" aria-hidden="true">${arr.map((v,i)=>`<i class="${v===true?"ok":v===false?"no":v==="mid"?"mid":i===cur?"cur":""}"></i>`).join("")}</div>`; }
const fill = (res, n) => res.concat(Array(Math.max(0,n-res.length)).fill(null));

/* ---------- Spiele ---------- */
const GAMES = {};

GAMES.memory = (l, A, done) => {
  const cards = shuffle(l.paare.flatMap((p,i)=>[{i,t:p.a,term:true},{i,t:p.b,term:false}]));
  const cols = 4, rows = Math.ceil(cards.length/cols);
  let open=[], found=new Set(), moves=0, lock=false;
  A.innerHTML = `<div class="mem" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">${cards.map((c,k)=>`<button class="mcard" data-k="${k}" aria-label="Karte ${k+1}">
    <span class="in"><span class="f" aria-hidden="true">${W.kartenSymbol||"?"}</span><span class="b${c.term?" term":""}">${esc(c.t)}</span></span></button>`).join("")}</div>
    <p id="memInfo" class="mem-info" aria-live="polite">${T.moves(0)}</p>`;
  A.onclick = e => {
    const b = e.target.closest(".mcard"); if(!b || lock) return;
    const k = +b.dataset.k; if(found.has(cards[k].i) || open.includes(k)) return;
    b.classList.add("open"); b.setAttribute("aria-label", cards[k].t); open.push(k);
    if(open.length<2) return;
    moves++; const [x,y] = open;
    if(cards[x].i===cards[y].i){
      found.add(cards[x].i); [x,y].forEach(z=>A.querySelector(`[data-k="${z}"]`).classList.add("done")); open=[];
      const p = l.paare[cards[x].i];
      $("#memInfo").innerHTML = `<b>${T.pair}:</b> ${esc(p.a)} – ${esc(p.b)} · ${T.moves(moves)}`;
      if(found.size===l.paare.length){
        const N=l.paare.length; award([["m"+cards[x].i,1]], b);
        lock=true; setTimeout(()=>done(N, T.moves(moves), moves <= N + Math.ceil(N/2)), 1100);
      } else award([["m"+cards[x].i,1]], b);
    } else {
      lock=true; $("#memInfo").textContent = T.moves(moves);
      setTimeout(()=>{ [x,y].forEach(z=>A.querySelector(`[data-k="${z}"]`).classList.remove("open")); open=[]; lock=false; }, 1100);
    }
  };
};

GAMES.quiz = (l, A, done) => {
  const qs = l.mischen===false ? l.fragen.slice() : shuffle(l.fragen), P = l.punkte||1, res = [], hist = [];
  let i=0, pts=0, tId=null, answered=false, capMissQ=false;
  cleanups.push(()=>clearInterval(tId));
  function show(){
    closeSheet(); answered=false; capMissQ=false; stopAllAudio();
    const q = qs[i], order = (q.fest||l.fest) ? q.o.map((_,j)=>j) : orderFor(q.o.length, q.c, hist);
    A.innerHTML = progressBar(fill(res,qs.length), i) +
      `<div class="panel qpanel">
        ${l.zeit?`<div class="timer" id="tm"><i></i></div>`:""}
        ${q.szene?`<p class="scene"><span class="scene-n">${esc(l.szenenLabel||"")} ${i+1}/${qs.length}</span>${rich(q.szene)}</p>`:""}
        ${q.hoeren?hearRow(q.hoeren):""}${q.sprich?sayBtn(q.sprich, l.textVersteckt):""}<p class="q">${rich(q.q)}</p>
        ${q.tippen ? `${q.hilfe?`<p class="hint">${rich(q.hilfe)}</p>`:""}${q.gross?capHintHTML():""}<div class="row type-row"><input id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Answer" placeholder="…"><button class="btn big" id="chk">${T.check}</button></div>`
          : `<div class="opts g2">${order.map(j=>`<button class="opt" data-j="${j}">${esc(q.o[j])}</button>`).join("")}</div>`}</div>`;
    if(q.tippen){ const inp=$("#ans"); setTimeout(()=>inp.focus({preventScroll:true}),40); inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); $("#chk").click(); } }); }
    if(l.zeit){
      const end = Date.now()+l.zeit*1000, b=$("#tm i"), box=$("#tm");
      tId = setInterval(()=>{ const left=(end-Date.now())/1000; b.style.width=Math.max(0,left/l.zeit*100)+"%";
        if(left<l.zeit*.25) box.classList.add("low"); if(left<=0) answer(-1); }, 80);
    }
  }
  function answer(j){
    if(answered) return; answered=true; clearInterval(tId);
    const q = qs[i], ok = j===q.c, tip = A.querySelector("#ans");
    if(tip){ tip.disabled=true; tip.classList.add(ok?"ok":"no"); }
    A.querySelectorAll(".opt").forEach(b=>{ const k=+b.dataset.j; b.disabled=true; if(k===q.c) b.classList.add("right"); else if(k===j) b.classList.add("wrong"); });
    res.push(ok);
    if(ok){ pts+=P; award([["q"+l.fragen.indexOf(q), P]], tip || A.querySelector(`.opt[data-j="${q.c}"]`)); } else { A.querySelector(".qpanel").classList.add("shake"); miss((q.szene?q.szene+" – ":"")+q.q, q.o[q.c], q.e||l.regel); }
    const head = ok ? `${l.richtigText||T.right} +${P}` : capMissQ ? `${T.capMiss} „${q.o[q.c]}“` : `${j===-1?T.timeUp:T.wrong} ${T.correctIs} „${q.o[q.c]}“`;
    sheet(ok?"ok":"no", esc(head), rich(q.e||l.regel||""), i<qs.length-1?T.next:T.result, ()=>{ i++; if(i<qs.length) show(); else done(pts, T.correctN(res.filter(Boolean).length)+" / "+qs.length); });
  }
  A.onclick = e => { const o = e.target.closest(".opt"); if(o){ answer(+o.dataset.j); return; }
    if(e.target.closest("#chk") && !answered){ const q=qs[i], v=$("#ans").value.trim(); if(!v){ $("#ans").classList.add("shake"); setTimeout(()=>$("#ans").classList.remove("shake"),400); return; }
      const acc = [String(q.o[q.c])].concat(q.alt||[]); let good = same(v, acc, q.strict); capMissQ = !!(good && q.gross && !capOk(v, acc)); if(capMissQ) good = false;
      answer(good ? q.c : -2); } };
  show();
};

GAMES.swipe = (l, A, done) => {
  const cs = l.mischen===false ? l.karten.slice() : noRuns(l.karten, k=>k.r, 3), res=[]; let i=0, pts=0, busy=false;
  function show(){
    closeSheet();
    const c = cs[i], nx = cs[i+1];
    A.innerHTML = progressBar(fill(res,cs.length), i) +
      `<div class="swipe-wrap">${nx?`<div class="panel scard behind" aria-hidden="true">${rich(nx.t)}</div>`:""}
        <div class="panel scard" id="sc"><span class="tag l">${esc(l.links.t)}</span><span class="tag r">${esc(l.rechts.t)}</span><span class="sc-t">${rich(c.t)}</span></div></div>
      <div id="sbtn" class="swipe-btns"><button class="btn l" data-d="l">${l.links.icon||"←"} ${esc(l.links.t)}</button><button class="btn r" data-d="r">${esc(l.rechts.t)} ${l.rechts.icon||"→"}</button></div>`;
    busy=false; drag($("#sc"));
  }
  function drag(el){
    let sx=0, dx=0, on=false;
    el.addEventListener("pointerdown", e=>{ if(busy) return; on=true; sx=e.clientX; el.setPointerCapture(e.pointerId); el.style.transition="none"; });
    el.addEventListener("pointermove", e=>{ if(!on) return; dx=e.clientX-sx; el.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;
      el.querySelector(".tag.l").style.opacity=Math.min(1,Math.max(0,-dx/90)); el.querySelector(".tag.r").style.opacity=Math.min(1,Math.max(0,dx/90)); });
    const up = ()=>{ if(!on) return; on=false; el.style.transition="transform .25s";
      if(Math.abs(dx)>90) decide(dx<0?"l":"r"); else { el.style.transform=""; el.querySelectorAll(".tag").forEach(t=>t.style.opacity=0); } dx=0; };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  }
  function decide(d){
    if(busy) return; busy=true;
    const c=cs[i], el=$("#sc"), ok = c.r==="beide" || c.r===d, btn=$(`#sbtn [data-d="${d}"]`);
    if(ok){ pts++; award([["c"+l.karten.indexOf(c), 1]], btn); }
    res.push(ok);
    el.style.transition="transform .3s, opacity .3s"; el.style.transform=`translateX(${d==="l"?-420:420}px) rotate(${d==="l"?-18:18}deg)`; el.style.opacity="0";
    A.querySelectorAll("#sbtn .btn").forEach(b=>b.disabled=true);
    const corr = c.r==="l"?l.links.t:l.rechts.t;
    if(!ok) miss(c.t, corr, c.e||l.regel);
    const head = c.r==="beide" ? T.grey+" +1" : ok ? T.right+" +1" : `${T.wrong} ${T.correctIs} „${corr}“`;
    sheet(ok?"ok":"no", esc(head), `<span class="quote">„${rich(c.t)}“</span> ${rich(c.e||l.regel||"")}`, i<cs.length-1?T.next:T.result,
      ()=>{ i++; if(i<cs.length) show(); else done(pts, T.correctN(pts)+" / "+cs.length); });
  }
  A.onclick = e => { const b = e.target.closest("[data-d]"); if(b) decide(b.dataset.d); };
  show();
};

GAMES.sortieren = (l, A, done) => {
  const its = noRuns(l.items, x=>x.k, 3), res=[], cnt=l.koerbe.map(()=>0), wrong=new Set(); let i=0, pts=0, lock=false, tm=null;
  cleanups.push(()=>clearTimeout(tm));
  const nextItem = () => { i++; if(i<its.length) show(); else done(pts, T.correctN(pts)+" / "+l.items.length); };
  function show(){
    closeSheet();
    const it = its[i];
    A.innerHTML = progressBar(fill(res,its.length), i) +
      `<div class="panel sort-item" id="si">${esc(it.t)}</div>
      <div class="bins">${l.koerbe.map((k,j)=>`<button class="bin" data-b="${j}"><b>${esc(k.t)}</b>${k.info?`<small>${esc(k.info)}</small>`:""}<span class="cnt">${cnt[j]}</span></button>`).join("")}</div>`;
    lock=false;
  }
  A.onclick = e => {
    const b = e.target.closest("[data-b]"); if(!b || lock) return; lock=true;
    const j=+b.dataset.b, it=its[i], ok = j===it.k || j===it.k2, kk = ok ? j : it.k; cnt[kk]++; res.push(ok);   // k2: zweite richtige Antwort (Grauzone, z. B. Ente = Bauernhof oder wild)
    const right = A.querySelector(`[data-b="${kk}"]`); right.classList.add("hit"); right.querySelector(".cnt").textContent=cnt[kk];
    if(l.bisRichtig && !ok){ wrong.add(it); its.push(it); cnt[kk]--; }   // kommt später nochmal
    if(ok && wrong.has(it)){ sheet("ok", esc(T.right+" ✓"), rich(it.e||l.koerbe[kk].tipp||l.regel||""), T.next, nextItem); return; }   // beim zweiten Versuch richtig: keine Flagge
    if(ok){ pts++; award([["i"+l.items.indexOf(it), 1]], b);
      sheet("ok", esc((it.k2!==undefined?T.grey:T.right)+" +1"), rich(it.e||l.koerbe[kk].tipp||l.regel||""), i<its.length-1?T.next:T.result, nextItem);
    } else {
      b.classList.add("miss","shake"); $("#si").classList.add("shake"); miss(it.t, l.koerbe[it.k].t, it.e||l.koerbe[it.k].tipp||l.regel);
      sheet("no", esc(`${T.wrong} ${T.correctIs} „${l.koerbe[it.k].t}“`), rich(it.e||l.koerbe[it.k].tipp||l.regel||""), i<its.length-1?T.next:T.result, nextItem);
    }
  };
  show();
};

GAMES.rush = (l, A, done) => {
  const dur = l.zeit||60, hist=[]; let pool=[], hits=0, combo=0, left=dur, tId=null, lock=false, cur=null, over=false;
  cleanups.push(()=>clearInterval(tId));
  A.innerHTML = `<div class="panel rush-start"><p class="q">${T.rushGoal(l.ziel, dur)}</p><button class="btn big" id="go">${T.start}</button></div>`;
  function next(){
    if(over || !$("#rq")) return;
    if(!pool.length) pool = l.fest ? noRuns(l.items, x=>x.c, 3) : shuffle(l.items);  // feste Knöpfe: Antworten wechseln trotzdem ab (max. 3 gleiche hintereinander)
    cur = pool.pop(); const order = l.fest ? cur.o.map((_,j)=>j) : orderFor(cur.o.length, cur.c, hist);
    $("#rq").innerHTML = rich(cur.q);
    if(l.tippen){ const inp=$("#rin"); inp.value=""; inp.disabled=false; inp.classList.remove("ok","no"); $("#rfix").textContent=""; { const rc=$("#rcap"); if(rc){ rc.hidden=!cur.gross; rc.innerHTML = cur.gross ? rich(T.capHint) : ""; } } setTimeout(()=>inp.focus({preventScroll:true}),20); }
    else $("#ro").innerHTML = order.map(j=>`<button class="opt" data-j="${j}">${esc(cur.o[j])}</button>`).join("");
    lock=false;
  }
  function tick(){ left--; $("#rt").textContent=left; if(left<=10) $("#rt").classList.add("low"); if(left<=0) end(); }
  function end(){ over=true; clearInterval(tId); lock=true; setTimeout(()=>done(Math.min(hits,l.ziel), T.correctN(hits)+(hits>l.ziel?" 🔥":"")), 750); }
  function play(){
    A.innerHTML = `<div class="rush-top"><div><span class="lbl">${T.time}</span><div class="rush-big" id="rt">${dur}</div></div>
      <div class="combo" id="cb"></div><div style="text-align:right"><span class="lbl">${T.score}</span><div class="rush-big" id="rs">0</div></div></div>
      <div class="timer"><i id="rbar" style="width:0%"></i></div>
      <div class="panel rush-q" id="rq"></div>${l.tippen ? `<div class="row type-row rush-type"><input id="rin" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Answer" placeholder="…"><button class="btn big" id="rok">OK</button></div><p class="hint cap" id="rcap" hidden></p><p class="hint" id="rfix"></p>` : `<div class="opts rush-o" id="ro"></div>`}`;
    if(l.tippen) $("#rin").addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); $("#rok").click(); } });
    next(); tId = setInterval(tick, 1000);
  }
  A.onclick = e => {
    if(e.target.closest("#go")){
      let n=3; A.innerHTML=`<div class="count" id="cd">3</div>`;
      const c = setInterval(()=>{ n--; if(n>0) $("#cd").textContent=n; else { clearInterval(c); play(); } }, 700); cleanups.push(()=>clearInterval(c)); return;
    }
    if(e.target.closest("#rok")){ if(lock || over) return; const inp=$("#rin"), v=inp.value.trim(); if(!v){ inp.classList.add("shake"); setTimeout(()=>inp.classList.remove("shake"),400); return; }
      lock=true; inp.disabled=true; const ans=String(cur.o[cur.c]), strict=cur.o.some((x,k)=>k!==cur.c && normA(x)===normA(ans));
      const accs = ans.split(/\s+\/\s+/).concat(cur.alt||[]), capMiss = !!(cur.gross && same(v, accs, strict) && !capOk(v, accs));
      if(!capMiss && same(v, accs, strict)){ hits++; combo++; inp.classList.add("ok"); if(hits<=l.ziel) award([["hits", hits]], inp); else pop(inp, "🔥");
        $("#rs").textContent=hits; $("#rbar").style.width=Math.min(100,hits/l.ziel*100)+"%"; $("#cb").textContent = combo>=3 ? `🔥 ×${combo}` : ""; setTimeout(next, 300); }
      else { combo=0; $("#cb").textContent=""; inp.classList.add("no","shake"); $("#rfix").innerHTML = capMiss ? `${esc(T.capMiss)} <strong>${esc(ans)}</strong>` : `✔ <strong>${esc(ans)}</strong>`; miss(cur.q, ans, cur.e||l.regel); setTimeout(next, 1500); }
      return; }
    const o = e.target.closest(".opt"); if(!o || lock || over) return; lock=true;
    const j=+o.dataset.j;
    if(j===cur.c){ hits++; combo++; o.classList.add("right");
      if(hits<=l.ziel) award([["hits", hits]], o); else pop(o, "🔥");
      $("#rs").textContent=hits; $("#rbar").style.width=Math.min(100,hits/l.ziel*100)+"%";
      $("#cb").textContent = combo>=3 ? `🔥 ×${combo}` : ""; setTimeout(next, 280);
    } else { combo=0; $("#cb").textContent=""; o.classList.add("wrong","shake"); miss(cur.q, cur.o[cur.c], cur.e||l.regel);
      A.querySelector(`.opt[data-j="${cur.c}"]`).classList.add("right"); setTimeout(next, 900); }
  };
};

GAMES.zeitstrahl = (l, A, done) => {
  const pool = shuffle(l.items.map((_,i)=>i)); let ord=[], checked=false, pts=0;
  function show(){
    const slots = l.items.map((_,k)=>{ const ev=ord[k];
      if(ev===undefined) return `<div class="slot"><span class="n">${k+1}</span><span class="empty">…</span></div>`;
      const st = checked?(ev===k?" ok":" no"):"";
      return `<button class="slot filled${st}" ${checked?"disabled":`data-un="${k}"`}><span class="n">${k+1}</span><span>${esc(l.items[ev].t)}</span>${checked?`<span class="yr">${esc(l.items[ev].j)}</span>`:""}</button>`; }).join("");
    const rest = pool.filter(i=>!ord.includes(i));
    const side = checked
      ? `<div class="panel tl-sol"><p class="tl-h">${T.correctOrder}</p><ol>${l.items.map(x=>`<li><b>${esc(x.j)}</b> ${esc(x.t)}</li>`).join("")}</ol></div>`
      : (rest.length ? `<div class="pool list">${rest.map(i=>`<button class="tile" data-pl="${i}">${esc(l.items[i].t)}</button>`).join("")}</div><p class="hint">${T.undo}</p>`
        : `<div class="panel tl-ready"><button class="btn big" id="chk">${T.orderCheck}</button><p class="hint">${T.orderInfo} ${T.undo}</p></div>`);
    A.innerHTML = `<div class="tl-grid"><div class="slots">${slots}</div><div class="tl-side">${side}</div></div>`;
  }
  A.onclick = e => {
    const p=e.target.closest("[data-pl]"); if(p){ ord.push(+p.dataset.pl); show(); return; }
    const u=e.target.closest("[data-un]"); if(u){ ord.splice(+u.dataset.un,1); show(); return; }
    if(e.target.closest("#chk")){
      checked=true; pts=ord.filter((ev,k)=>ev===k).length; show();
      l.items.forEach((x,k)=>{ if(ord[k]!==k) miss(x.t, x.j, x.e); });
      award(l.items.map((_,k)=>["p"+k, ord[k]===k?1:0]), A.querySelector(".slots"));
      sheet(pts===l.items.length?"ok":"mid", esc(T.levelOf(pts,l.items.length)+" ✓"), "", T.result, ()=>done(pts));
    }
  };
  show();
};

GAMES.satzbau = (l, A, done) => {
  const ss = l.mischen===false ? l.saetze.slice() : shuffle(l.saetze), P=l.punkte||2, res=[]; let i=0, pts=0, picked=[], tiles=[], checked=false;
  const norm = a => a.join(" ").replace(/,/g," ").replace(/\s+/g," ").replace(/\s+([?.!])/g,"$1").trim().toLowerCase();
  function setup(){
    const s=ss[i]; picked=[]; checked=false;
    do { tiles = shuffle(s.w.map((w,k)=>({w,k})).concat((s.extra||[]).map(w=>({w,k:-1})))); } while(s.w.length>2 && tiles.every((t,k)=>t.k===k));
    show();
  }
  function show(){
    closeSheet();
    const s=ss[i], full = picked.length>=s.w.length;
    A.innerHTML = progressBar(fill(res,ss.length), i) +
      `<div class="panel"><p class="q sm">${rich(s.aufgabe||T.tiles)}</p>${s.hint?`<p class="hint${W.pfad?" de":""}">${rich(s.hint)}</p>`:""}
      <div class="answer${checked?(res[i]?" ok":" no"):""}" id="ans">${picked.map((t,p)=>`<button class="tile" ${checked?"disabled":`data-rm="${p}"`}>${esc(tiles[t].w)}</button>`).join("")}</div>
      <div class="pool">${tiles.map((t,k)=>picked.includes(k)?"":`<button class="tile" data-ad="${k}" ${checked?"disabled":""}>${esc(t.w)}</button>`).join("")}</div>
      ${checked?"":`<div class="row" style="margin-top:.8rem"><button class="btn big" id="chk" ${full?"":"disabled"}>${T.check}</button></div>`}</div>`;
  }
  A.onclick = e => {
    if(checked) return;
    const a=e.target.closest("[data-ad]"); if(a){ picked.push(+a.dataset.ad); show(); return; }
    const r=e.target.closest("[data-rm]"); if(r){ picked.splice(+r.dataset.rm,1); show(); return; }
    if(e.target.closest("#chk")){
      const s=ss[i], got=norm(picked.map(k=>tiles[k].w)), okList=[s.w].concat(s.alt||[]).map(norm);
      const ok = okList.includes(got); res.push(ok); checked=true; if(ok) pts+=P; show();
      if(ok) award([["s"+l.saetze.indexOf(s), P]], $("#ans"));
      const sol = s.w.join(" ").replace(/\s+([?.!,])/g,"$1");
      if(!ok) miss(s.hint||s.aufgabe||"", sol, s.e||l.regel);
      sheet(ok?"ok":"no", esc(ok?T.right+" +"+P:T.wrong), `${ok?"":`${T.solution} <strong>${esc(sol)}</strong> `}${(s.e||l.regel)?rich(s.e||l.regel):""}`, i<ss.length-1?T.next:T.result,
        ()=>{ i++; if(i<ss.length) setup(); else done(pts, T.correctN(res.filter(Boolean).length)+" / "+ss.length); });
    }
  };
  setup();
};

GAMES.schaetzen = (l, A, done) => {
  const fs = l.fragen, res=[]; let i=0, pts=0, v=0, locked=false;
  function show(){
    closeSheet();
    const q=fs[i]; v=q.start; locked=false;
    A.innerHTML = progressBar(fill(res,fs.length), i) +
      `<div class="panel"><p class="q">${rich(q.q)}</p>
      <div class="est-val" id="ev">${fmt(v,q.dec)} ${q.unit}</div>
      <input type="range" id="rg" min="${q.min}" max="${q.max}" step="${q.step}" value="${v}" aria-label="${esc(q.q)}">
      <div class="rl"><span>${fmt(q.min,q.dec)} ${q.unit}</span><span>${fmt(q.max,q.dec)} ${q.unit}</span></div>
      <div class="est-row"><button class="step" data-st="-1" aria-label="weniger">−</button><button class="step" data-st="1" aria-label="mehr">+</button><button class="btn big" id="lock">${T.estOk}</button></div></div>`;
    $("#rg").addEventListener("input", e=>{ v=+e.target.value; $("#ev").textContent=`${fmt(v,q.dec)} ${q.unit}`; });
  }
  A.onclick = e => {
    const q=fs[i];
    const s=e.target.closest("[data-st]"); if(s && !locked){ v=Math.min(q.max,Math.max(q.min,+(v+(+s.dataset.st)*q.step).toFixed(3))); $("#rg").value=v; $("#ev").textContent=`${fmt(v,q.dec)} ${q.unit}`; return; }
    if(e.target.closest("#lock") && !locked){
      locked=true; $("#rg").disabled=true; A.querySelectorAll("[data-st],#lock").forEach(b=>b.disabled=true);
      const d=Math.abs(v-q.ans), p = d<=q.tol+1e-9?2 : d<=2*q.tol+1e-9?1 : 0; pts+=p;
      if(p<2) miss(q.q, `${fmt(q.ans,q.dec)} ${q.unit}`, q.e); res.push(p===2?true:p===0?false:null);
      if(p) award([["f"+i, p]], $("#ev"));
      sheet(p===2?"ok":p===1?"mid":"no", esc(`${p===2?T.bull:p===1?T.close:T.off}${p?" +"+p:""} · ${T.yours} ${fmt(v,q.dec)} ${q.unit}`), rich(q.e), i<fs.length-1?T.next:T.result,
        ()=>{ i++; if(i<fs.length) show(); else done(pts); });
    }
  };
  show();
};

// tolerante Prüfung getippter Antworten: Groß/klein, Satzzeichen, Apostrophe, Kurzformen
const normA = v => String(v??"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\bcan't\b/g,"cannot").replace(/\bwon't\b/g,"will not").replace(/\bshan't\b/g,"shall not")
  .replace(/n't\b/g," not").replace(/'m\b/g," am").replace(/'re\b/g," are").replace(/'ve\b/g," have").replace(/'ll\b/g," will").replace(/'d\b/g," would").replace(/\b(it|he|she|that|what|there|who|where|here|how)'s\b/g,"$1 is")
  .replace(/can not/g,"cannot").replace(/[.,!?;:"“”()–—…-]/g," ").replace(/\s+/g," ").trim();
const normS = v => String(v??"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"“”()]/g," ").replace(/\s+/g," ").trim(),
  noArt = v => v.replace(/^(at |in |to |on )?(the |a |an )/,"").replace(/^to /,"");
/* Tippfehler-Erkennung: „fast richtig“ (kleiner Rechtschreibfehler), gibt aber keinen Punkt */
function lev(a, b){ const m=a.length, n=b.length; if(!m) return n; if(!n) return m; let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++) cur[j]=Math.min(prev[j]+1, cur[j-1]+1, prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=cur; } return prev[n]; }
const nearly = (v, ans) => { const x = noArt(normA(v)); if(!x) return false;
  return [].concat(ans).some(a => { const y = noArt(normA(a)); if(y.length < 4 || /^[\d\s.,]+$/.test(y)) return false;
    const d = lev(x, y), tol = y.length >= 10 ? 2 : 1; return d > 0 && d <= tol; }); };
const same = (v, ans, strict) => v!==null && v!==undefined && [].concat(ans).some(a => strict ? normS(a)===normS(v) : (normA(a)===normA(v) || noArt(normA(a))===noArt(normA(v))));

// Groß-/Kleinschreibung: zählt nur bei Aufgaben mit gross:true (Eigennamen, Nationalitäten, Länder …). Der Text stimmt, die Buchstabengröße nicht → „Fast!“, kein Punkt.
const normC = v => String(v??"").replace(/[’‘`´]/g,"'").replace(/[.,!?;:"“”()]/g," ").replace(/\s+/g," ").trim();
const capOk = (v, ans) => [].concat(ans).some(a => normC(a)===normC(v));
const capHintHTML = () => `<p class="hint cap">${rich(T.capHint)}</p>`;

GAMES.eingabe = (l, A, done) => {
  const qs = l.mischen===false ? l.fragen.slice() : shuffle(l.fragen), P = l.punkte||1, res=[]; let i=0, pts=0, locked=false;
  function show(){
    closeSheet(); locked=false; const q=qs[i];
    A.innerHTML = progressBar(fill(res,qs.length), i) + `<div class="panel qpanel">
      ${q.szene?`<p class="scene">${rich(q.szene)}</p>`:""}${q.sprich?sayBtn(q.sprich):""}<p class="q">${rich(q.q)}</p>${q.hilfe?`<p class="hint">${rich(q.hilfe)}</p>`:""}${q.gross?capHintHTML():""}
      <div class="row type-row"><input id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Answer" placeholder="…"><button class="btn big" id="chk">${T.check}</button></div></div>`;
    const inp=$("#ans"); setTimeout(()=>inp.focus({preventScroll:true}),40); inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); $("#chk").click(); } });
  }
  A.onclick = e => { if(!e.target.closest("#chk") || locked) return; const q=qs[i], v=$("#ans").value.trim(); if(!v){ $("#ans").classList.add("shake"); setTimeout(()=>$("#ans").classList.remove("shake"),400); return; }
    locked=true; $("#ans").disabled=true; let ok = (q.re && [].concat(q.re).some(r=>new RegExp(r).test(normA(v)))) || same(v, q.a, q.strict); const capMiss = !!(ok && q.gross && !q.re && !capOk(v, q.a)); if(capMiss) ok = false;
    const near = !ok && !capMiss && !q.keinFast && nearly(v, [].concat(q.a, q.alt||[])), almost = capMiss || near; res.push(ok ? true : almost ? "mid" : false);
    if(ok){ pts+=P; award([["t"+l.fragen.indexOf(q), P]], $("#ans")); } else { if(!almost) A.querySelector(".qpanel").classList.add("shake"); miss(q.q, [].concat(q.a)[0], q.e||l.regel); }
    sheet(ok?"ok":almost?"mid":"no", esc(ok ? T.right+" +"+P : capMiss ? `${T.capMiss} „${[].concat(q.a)[0]}“` : near ? `${T.almost} „${[].concat(q.a)[0]}“` : `${T.wrong} ${q.re?(T.forExample||"e.g."):T.correctIs} „${[].concat(q.a)[0]}“`), rich(q.e||l.regel||""), i<qs.length-1?T.next:T.result,
      ()=>{ i++; if(i<qs.length) show(); else done(pts, T.correctN(res.filter(x=>x===true).length)+" / "+qs.length); }); };
  show();
};

GAMES.lueckentext = (l, A, done) => {
  const parts = l.text.split(/(\[\[[^\]]+\]\])/g), gaps=[];
  { const hist=[]; parts.forEach(p=>{ const m=p.match(/^\[\[(.+)\]\]$/); if(m){ const o=m[1].split("|"); gaps.push({ans:o[0], opts:orderFor(o.length,0,hist).map(j=>o[j])}); } }); }
  const pick = gaps.map(()=>null); let act=0, checked=false, pts=0;
  function story(){
    let g=-1;
    const html = parts.map(p=>{ if(!/^\[\[/.test(p)) return rich(p).replace(/\n/g,"<br>"); g++;
      const v=pick[g], st = checked ? (same(v,gaps[g].ans)?" ok":(l.tippen && nearly(v,gaps[g].ans))?" mid":" no") : (g===act?" act":"");
      return `<button class="gap${v!==null?" filled":""}${st}" data-g="${g}" ${checked?"disabled":""} aria-label="Lücke ${g+1}">${checked&&!same(v,gaps[g].ans)?`<span class="fix">${esc(gaps[g].ans)}</span>`:""}${v!==null?esc(v):"&nbsp;"+(g+1)+"&nbsp;"}</button>`; }).join("");
    A.innerHTML = `<div class="panel">${l.ueberschrift?`<h2 class="disp story-h">${esc(l.ueberschrift)}</h2>`:""}<div class="story">${html}</div></div>`;
  }
  function chooser(){
    const all = pick.every(x=>x!==null);
    const d = bar("choice", `<div class="sheet-t"><p class="ch-l">${act!==null?`${T.chooseFor} ${act+1}:`:T.tapGap}</p>
      ${l.tippen ? (act!==null ? `<div class="row type-row"><input id="tg" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(pick[act]||"")}" aria-label="${T.gap} ${act+1}"><button class="btn" id="tgok">OK</button></div>` : "")
        : `<div class="row">${act!==null?gaps[act].opts.map(o=>`<button class="tile" data-o="${esc(o)}">${esc(o)}</button>`).join(""):""}</div>`}</div>
      <button class="btn big" id="chk" ${all?"":"disabled"}>${T.check}</button>`);
    const tg = d.querySelector("#tg"); if(tg){ setTimeout(()=>tg.focus({preventScroll:true}),30); tg.addEventListener("keydown", ev=>{ if(ev.key==="Enter"){ ev.preventDefault(); d.querySelector("#tgok").click(); } }); }
    d.onclick = e => {
      if(e.target.closest("#tgok") && act!==null){ const v=d.querySelector("#tg").value.trim(); if(!v) return; pick[act]=v;
        const nx = pick.findIndex((x,k)=>x===null && k>act), first = pick.findIndex(x=>x===null); act = nx>=0 ? nx : (first>=0 ? first : null); story(); chooser(); return; }
      const o=e.target.closest("[data-o]"); if(o && act!==null){ pick[act]=o.dataset.o;
        const nx = pick.findIndex((x,k)=>x===null && k>act), first = pick.findIndex(x=>x===null);
        act = nx>=0 ? nx : (first>=0 ? first : null); story(); chooser(); return; }
      if(e.target.closest("#chk")){ checked=true; pts=pick.filter((v,k)=>same(v,gaps[k].ans)).length; story();
        { let g=-1, before=""; parts.forEach(p=>{ if(/^\[\[/.test(p)){ g++; if(!same(pick[g],gaps[g].ans)){ const w=before.replace(/\[\[([^|\]]+)[^\]]*\]\]/g,"$1").split(/\s+/).filter(Boolean).slice(-6).join(" "); miss(`${T.gap} ${g+1}: …${w} ___`, gaps[g].ans, ""); } }
          before += /^\[\[/.test(p) ? gaps[g].ans+" " : p; }); }
        award(gaps.map((g,k)=>["g"+k, same(pick[k],g.ans)?1:0]), A.querySelector(".story"));
        sheet(pts===gaps.length?"ok":"mid", esc(T.levelOf(pts,gaps.length)+" ✓"), l.erklaerung?rich(l.erklaerung):"", T.result, ()=>done(pts)); }
    };
  }
  A.onclick = e => { if(checked) return; const gb=e.target.closest("[data-g]"); if(gb){ act=+gb.dataset.g; story(); chooser(); } };
  story(); chooser();
};

/* ---------- Ergebnis-Code (eigene Seite) ---------- */
function finale(A){
  function draw(){
    const parts = LV().map(x=>best(x.id)), tot = parts.reduce((a,b)=>a+b,0);
    const st = LV().reduce((a,x)=>a+starsFor(best(x.id),maxOf(x)),0);
    let out = "";
    if(S.done && S.name.trim()){
      const code = window.UH ? UH.make(W.id, S.name, tot, MAX, parts) : "";
      const img = window.UH ? UH.qrImage(UH.link ? UH.link(code) : code, 6) : "";
      out = `<div class="fin-grid">
        <div class="code-card">${img?`<img src="${img}" alt="QR-Code">`:`<p><b>${T.noQR}</b></p>`}
          <p class="who">${esc(S.name)}</p>
          <p class="sum"><span class="chip-ic">${W.sammel||"⭐"}</span> <b>${tot} / ${MAX}</b> · ${starHtml(Math.round(st/LV().length))}</p>
          <p class="small">${T.codeShow}</p></div>
        <div class="panel fin-table"><table>${LV().map((x,k)=>`<tr><td><span aria-hidden="true">${x.icon||""}</span> ${esc(x.titel)}</td><td>${starHtml(starsFor(parts[k],maxOf(x)))}</td><td>${parts[k]}/${maxOf(x)}</td></tr>`).join("")}
          <tr class="tot"><td>${T.total}</td><td></td><td>${tot}/${MAX}</td></tr></table>
          <p class="small">${T.codeLater}</p><code>${esc(code)}</code></div></div>`;
    }
    A.innerHTML = `<div class="panel fin-form"><label for="nm">${T.initials}</label>
      <div class="fin-row"><input type="text" id="nm" maxlength="20" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${T.initialsPh}" value="${esc(S.name)}">
      <button class="btn big" id="mk">${S.done?T.update:T.create}</button></div></div>${out}`;
  }
  A.onclick = e => {
    if(e.target.closest("#mk")){
      const inp=$("#nm"), v=inp.value.replace(/\|/g,"").trim();
      if(!v){ inp.classList.add("shake"); inp.focus(); setTimeout(()=>inp.classList.remove("shake"),400); return; }
      S.name=v; S.done=true; save(); draw(); confetti();
    }
  };
  A.onkeydown = e => { if(e.key==="Enter" && e.target.id==="nm"){ e.preventDefault(); $("#mk").click(); } };
  draw();
}

/* Eintippen auf E: Wortstamm als Hinweis bei Lückenfragen (z. B. is swimming / are swimming / swims → „swim…“) */
function gapHint(q){ if(!/_{2,}/.test(q.q||"")) return ""; const FW=/^(the|a|an|you|your|will|won't|would|have|has|had|haven't|hasn't|are|is|am|was|were|wasn't|weren't|isn't|aren't|did|didn't|do|does|don't|doesn't|not|can|can't|could|should|must|more|most|going|been|be|to|of|than|them|they|their|there|this|that|these|those|already|never|ever|just|yet|still|being|really)$/;
  const toks=q.o.map(o=>String(o).toLowerCase().match(/[a-z']+/g)||[]), ans=toks[q.c]||[], qq=String(q.q).toLowerCase();
  for(const t of ans){ if(t.length<3 || FW.test(t)) continue; const p3=t.slice(0,3); if(!toks.every(ts=>ts.some(w=>w.startsWith(p3) && !FW.test(w)))) continue;
    const ws=toks.flatMap(ts=>ts.filter(w=>w.startsWith(p3) && !FW.test(w))); let pre=ws[0]; for(const w of ws){ let k=0; while(k<pre.length && k<w.length && pre[k]===w[k]) k++; pre=pre.slice(0,k); }
    if(pre.length>5 && pre.endsWith("ing")) pre=pre.slice(0,-3); if(pre.length<3 || qq.includes(pre)) return "";
    if(ans.length===1 && ans[0]===pre) return ""; return "💡 " + (ws.includes(pre) ? `**${pre}**` : `**${pre}…**`); }
  return ""; }
function typable(q){ const a=String(q.o[q.c]), w=a.split(/\s+/).length; if(q.hoeren || a.length>28 || w>4 || /[–—]/.test(a)) return false;
  if(q.o.some((o,j)=>j!==q.c && normA(o)===normA(a)) && q.o.some((o,j)=>j!==q.c && normS(o)===normS(a))) return false;
  const gap=/_{2,}/.test(q.q||""), prompt=!/[?.!:]/.test(q.q||"") && String(q.q||"").replace(/\*/g,"").trim().split(/\s+/).length<=2;
  const FWT=/^(have|has|had|haven't|hasn't|is|are|am|was|were|do|does|did|don't|doesn't|didn't|will|won't|would|can|can't|could|must|should|a|an|the|some|any|me|him|her|us|them|my|your|his|its|our|their|mine|yours|hers|ours|theirs|who|what|where|when|why|how|which|whose|in|on|at|to|for|from|by|with|since|ago|than|then|and|but|or|because|if|unless)$/i;
  return (gap && (gapHint(q) || (w===1 && FWT.test(a.replace(/’/g,"'"))))) || (prompt && w<=3); }


/* ---------- Vorlesen einzelner Sätze (Systemstimme, optional – der Text steht immer auch da) ---------- */
function sayBtn(text){ return `<div class="say"><button type="button" class="say-b" data-say="${esc(text)}"><span aria-hidden="true">🔊</span> ${W.sprache==="en"?"Listen":"Anhören"}</button></div>`; }
function sayText(text, btn){
  try{ if(!("speechSynthesis" in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(text)), ACC = W.akzent || "en-GB";
    const vs = speechSynthesis.getVoices().filter(v=>v.lang && v.lang.replace("_","-").toLowerCase().startsWith(ACC.slice(0,2).toLowerCase()));
    const same = vs.filter(v=>v.lang.replace("_","-").toLowerCase()===ACC.toLowerCase()), pool = same.length ? same : vs;
    const sc = v => (/premium|enhanced|natural|neural/i.test(v.name)?100:0) + (/daniel|serena|kate|arthur|martha|google/i.test(v.name)?20:0) - (/compact|novelty|whisper|bells|boing|jester|organ|zarvox|trinoids|albert|fred|junior|ralph/i.test(v.name)?100:0);
    const v = pool.sort((a,b)=>sc(b)-sc(a))[0]; if(v) u.voice = v; u.lang = v ? v.lang : ACC; u.rate = .9;
    if(btn){ btn.classList.add("on"); u.onend = u.onerror = () => btn.classList.remove("on"); }
    speechSynthesis.speak(u); }catch(e){}
}

/* ---------- Auftrag: Arbeit mit Buch / Heft / Partner (Lernpfad) ----------
   { typ:"auftrag", bild:"✏️", buch:"page 10/11", aufgaben:[{en, de}], muster:{titel, zeilen:[…]}, loesung:{titel, zeilen:[…]}, warte:60, punkte:1 }
   „Erledigt“ wird erst nach warte Sekunden aktiv. Danach erscheint (falls vorhanden) die Lösung zum Vergleichen. */
GAMES.auftrag = (l, A, done) => {
  const P = l.punkte===0 ? 0 : (l.punkte||1), again = played(l.id), en = W.sprache==="en";
  let left = again ? 0 : (l.warte||0), tId = null;
  const box = (o, cls) => o ? `<div class="auf-box ${cls}"><b>${rich(o.titel||"")}</b>${o.de?`<small class="de">${rich(o.de)}</small>`:""}<ul>${o.zeilen.map(z=>`<li>${rich(z)}</li>`).join("")}</ul></div>` : "";
  // Heft-Vorlage: links Seite/Aufgabe, Mitte Überschrift, rechts Datum
  const heute = () => { const d = new Date(); return d.toLocaleDateString("en-GB",{weekday:"long"})+", "+d.getDate()+" "+d.toLocaleDateString("en-GB",{month:"long"})+" "+d.getFullYear(); };
  const kopf = l.kopf ? `<div class="heft"><div class="heft-line"><span class="heft-l">${rich(l.kopf.links||"")}</span><span class="heft-m">${rich(l.kopf.mitte||"")}</span><span class="heft-r">${rich((l.kopf.rechts||"{date}").replace("{date}", heute()))}</span></div>` : "";
  // Tabelle aus einem Sortierspiel (l.tabelle = Level-ID): Gruppen als Spalten
  const tl = l.tabelle ? (typeof pfLv==="function" ? pfLv(l.tabelle) : null) : null;
  const tab = tl ? `<table class="heft-tab"><tr>${tl.koerbe.map(k=>`<th>${esc(k.t)}</th>`).join("")}</tr>${(()=>{ const cols = tl.koerbe.map((_,j)=>tl.items.filter(x=>x.k===j).map(x=>x.t)), n = Math.max(...cols.map(c=>c.length));
      return [...Array(n).keys()].map(r=>`<tr>${cols.map(c=>`<td>${esc(c[r]||"")}</td>`).join("")}</tr>`).join(""); })()}</table>` : "";
  const heft = kopf ? kopf + tab + `</div>` : tab ? `<div class="heft">${tab}</div>` : "";
  const label = () => left>0 ? `⏳ ${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}` : `✓ ${en?"Done!":"Erledigt!"}`;
  A.innerHTML = `<div class="panel auf">
    <div class="auf-head"><span class="auf-ic" aria-hidden="true">${l.bild||"📝"}</span><div class="auf-tags">${[].concat(l.material||[]).map(m=>`<span class="auf-tag">${rich(m)}</span>`).join("")}${l.buch?`<span class="auf-tag book">📖 ${rich(l.buch)}</span>`:""}</div>${deBtn()}</div>
    ${l.anleitung?`<p class="auf-how">${rich(l.anleitung)}</p>${l.anleitungDe?`<p class="auf-de de">${rich(l.anleitungDe)}</p>`:""}`:""}
    <ol class="auf-list">${(l.aufgaben||[]).map(a=>`<li><span class="auf-en">${rich(a.en)}</span>${a.de?`<span class="auf-de de">${rich(a.de)}</span>`:""}</li>`).join("")}</ol>
    ${heft}${box(l.muster,"muster")}
    <div class="row auf-row"><button class="btn big" id="aufOk" ${left>0?"disabled":""}>${label()}</button></div>
    ${left>0?`<p class="auf-wait">${en?"Take your time – the button starts when the timer is over.":""}<small class="de"><br>Lass dir Zeit – der Knopf geht an, wenn die Zeit abgelaufen ist.</small></p>`:""}</div>`;
  if(left>0){ tId = setInterval(()=>{ left--; const b=$("#aufOk"); if(!b){ clearInterval(tId); return; } b.textContent = label(); if(left<=0){ clearInterval(tId); b.disabled=false; const w=A.querySelector(".auf-wait"); if(w) w.remove(); } }, 1000); cleanups.push(()=>clearInterval(tId)); }
  A.onclick = e => {
    if(e.target.closest("#aufOk")){ const b=$("#aufOk"); if(b.disabled) return; b.disabled = true;
      if(P===0){   // reiner Info-Schritt: keine Flaggen, keine Auswertung – nur „Los geht’s“ und „Übersicht“
        const r = lvRec(l.id); r.runs = (r.runs||0)+1; save(); CUR = null;
        const nx = W.pfad ? pfadNextHash("l:"+l.id) : "";
        A.querySelector(".auf-row").outerHTML = `<div class="auf-go"><span></span><button class="btn big" data-go="${esc(nx)}">${en?"Let’s go":"Los geht’s"} ▸</button><button class="btn alt" data-go="">${esc(T.map)}</button></div>`;
        return; }
      award([["a",P]], b);
      if(l.loesung){ A.querySelector(".auf-row").outerHTML = box(l.loesung,"loesung") + `<div class="row auf-row"><button class="btn big" id="aufGo">${en?"I checked it – continue":"Verglichen – weiter"} ▸</button></div>`; const lb=A.querySelector(".auf-box.loesung"); if(lb) lb.scrollIntoView({behavior:"smooth", block:"center"}); }
      else setTimeout(()=>done(P), 500); return; }
    if(e.target.closest("#aufGo")) done(P);
  };
};


/* ---------- Tippbau: Satz selbst eintippen; nach 3 Fehlversuchen hintereinander „Need help?“ → Wortbausteine ----------
   { typ:"tippbau", karte:"HTML (z. B. Steckbrief)", saetze:[{ aufgabe, hint (deutsch, nur auf Wunsch), w:[Wörter], alt:["andere richtige Sätze"] }] }
   Selbst getippt = 2 Flaggen, mit Bausteinen = 1 Flagge. Kleine Tippfehler: gelbes „fast richtig“, kein Punkt. */
GAMES.tippbau = (l, A, done) => {
  const ss = l.saetze, en = W.sprache==="en", res = []; let i = 0, pts = 0, fails = 0, help = false, picked = [], tiles = [], checked = false;
  const sol = s => s.w.join(" ").replace(/\s+([?.!,])/g,"$1"), oks = s => [sol(s)].concat(s.alt||[]);
  const card = l.karte ? `<div class="tb-card">${l.karte}</div>` : "";
  function head(s){ return progressBar(fill(res,ss.length), i) + `<div class="panel tb">${card}<p class="q sm">${rich(s.aufgabe||"")}</p>${s.hint?`<p class="hint de">${rich(s.hint)}</p>`:""}`; }
  function showType(){
    closeSheet(); const s = ss[i];
    A.innerHTML = head(s) + `<div class="row type-row"><input id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Answer" placeholder="${en?"Type the sentence …":"Satz eintippen …"}"><button class="btn big" id="chk">${T.check}</button></div>
      ${fails>=3?`<div class="row tb-help"><button class="btn alt" id="help">🆘 ${en?"Need help?":"Hilfe?"}</button></div>`:""}${fails?`<p class="tb-f">${en?`Try ${fails+1}`:`Versuch ${fails+1}`}</p>`:""}</div>`;
    const inp = $("#ans"); setTimeout(()=>inp.focus({preventScroll:true}),40); inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); $("#chk").click(); } });
  }
  function setupTiles(){ const s = ss[i]; picked = []; checked = false; do { tiles = shuffle(s.w.map((w,k)=>({w,k}))); } while(s.w.length>2 && tiles.every((t,k)=>t.k===k)); showTiles(); }
  function showTiles(){
    closeSheet(); const s = ss[i], full = picked.length>=s.w.length;
    A.innerHTML = head(s) + `<p class="hint">🧩 ${en?"Put the words in the right order.":"Bring die Wörter in die richtige Reihenfolge."}</p>
      <div class="answer${checked?(res[i]?" ok":" no"):""}" id="tAns">${picked.map((t,p)=>`<button class="tile" ${checked?"disabled":`data-rm="${p}"`}>${esc(tiles[t].w)}</button>`).join("")}</div>
      <div class="pool">${tiles.map((t,k)=>picked.includes(k)?"":`<button class="tile" data-ad="${k}" ${checked?"disabled":""}>${esc(t.w)}</button>`).join("")}</div>
      ${checked?"":`<div class="row" style="margin-top:.8rem"><button class="btn big" id="tchk" ${full?"":"disabled"}>${T.check}</button></div>`}</div>`;
  }
  const nextS = () => { i++; fails = 0; help = false; if(i<ss.length) showType(); else done(pts, T.correctN(res.filter(Boolean).length)+" / "+ss.length); };
  A.onclick = e => {
    const s = ss[i];
    if(e.target.closest("#help")){ help = true; setupTiles(); return; }
    if(help){
      if(checked) return;
      const a=e.target.closest("[data-ad]"); if(a){ picked.push(+a.dataset.ad); showTiles(); return; }
      const r=e.target.closest("[data-rm]"); if(r){ picked.splice(+r.dataset.rm,1); showTiles(); return; }
      if(e.target.closest("#tchk")){ const got = picked.map(k=>tiles[k].w).join(" "), ok = oks(s).some(x=>normA(x)===normA(got));
        res.push(ok); checked = true; if(ok){ pts += 1; } showTiles(); if(ok) award([["s"+i, 1]], $("#tAns")); else miss(s.aufgabe, sol(s), s.e||"");
        sheet(ok?"ok":"no", esc(ok ? T.right+" +1" : T.wrong), ok ? "" : `${T.solution} <strong>${esc(sol(s))}</strong>`, i<ss.length-1?T.next:T.result, nextS); }
      return; }
    if(!e.target.closest("#chk")) return;
    const inp = $("#ans"), v = inp.value.trim(); if(!v){ inp.classList.add("shake"); setTimeout(()=>inp.classList.remove("shake"),400); return; }
    inp.disabled = true; const ok = same(v, oks(s)), near = !ok && nearly(v, oks(s));
    if(ok){ res.push(true); pts += 2; award([["s"+i, 2]], inp); sheet("ok", esc(T.right+" +2"), "", i<ss.length-1?T.next:T.result, nextS); return; }
    fails++; A.querySelector(".tb").classList.add("shake");
    sheet(near?"mid":"no", esc(near ? (en?"Almost! Check your spelling – no flag yet.":"Fast! Achte auf die Rechtschreibung – noch keine Flagge.") : (en?"Not quite – try again!":"Noch nicht – versuch es nochmal!")),
      fails>=3 ? (en?"Tip: tap **🆘 Need help?** to get the words.":"Tipp: Tippe auf **🆘 Hilfe?**, dann bekommst du die Wörter.").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>") : "", en?"Try again":"Nochmal", showType);
  };
  showType();
};

/* ---------- Lernpfad: Stationen nacheinander, mit Zeitplan (W.pfad) ----------
   W.pfad = [{ titel, de, icon, min, steps:["c:<level-id>" (Infokarten des Spiels), "l:<level-id>" (Spiel/Auftrag)] }]
   W.pfadBonus = ["l:<id>", …] (nach dem Pfad frei), W.pfadLinks = [{icon, titel, untertitel, href}], W.lehrer = HTML für die Lehrkraft */
const pfLv = id => LV().find(x=>x.id===id) || LV().find(x=>x.id===id+"-"+String(W.niveau||"").toLowerCase());
function pfStep(key, st){ const kind = key[0], lv = pfLv(key.slice(2)); if(!lv) return null; const D = deckOf(lv);
  if(kind==="c"){ if(!D) return null; return { key:"c:"+lv.id, kind, lv, st, hash:"cards="+lv.id, titel:D.titel||lv.titel, icon:"📖", art:T.cardsN(D.folien.length), done:!!S.seen[deckKey(lv)] }; }
  return { key:"l:"+lv.id, kind, lv, st, hash:"l="+lv.id, titel:lv.titel, icon:lv.icon||"🎯", art:lv.art||"", done:played(lv.id) }; }
function pfadSteps(){ const out=[]; W.pfad.forEach((s,i)=>s.steps.forEach(k=>{ const x = pfStep(k,i); if(x) out.push(x); })); return out; }
function pfadBonus(){ return (W.pfadBonus||[]).map(k=>pfStep(k,-1)).filter(Boolean); }
function pfadCur(){ const st = pfadSteps(), i = st.findIndex(x=>!x.done); return i<0 ? st.length : i; }
function pfadOpenHash(h){
  const m = h.match(/^(l|cards|learn)=(.+)$/); if(!m) return true;
  const id = decodeURIComponent(m[2]), st = pfadSteps(), cur = pfadCur();
  const i = st.findIndex(x=>x.lv.id===id && (m[1]==="cards" ? x.kind==="c" : m[1]==="learn" ? true : x.kind==="l"));
  if(i>=0) return i<=cur;
  if(pfadBonus().some(x=>x.lv.id===id)) return cur>=st.length;
  return !st.some(x=>x.lv.id===id);
}
function pfadNextStep(key){ const st = pfadSteps(), i = st.findIndex(x=>x.key===key), cur = pfadCur(); const nx = st.slice(i+1).find(x=>!x.done) || (cur>=st.length ? null : st[cur]);
  return nx && nx.key!==key ? nx : null; }
function pfadNextHash(key){ const n = pfadNextStep(key); return n ? n.hash : ""; }
function pfadT0(){ const k = KEY.replace(/-v1$/,"")+"-t0"; let t = 0; try{ t = +localStorage.getItem(k) || 0; if(!t){ t = Date.now(); localStorage.setItem(k, String(t)); } }catch(e){ t = Date.now(); } return t; }
function pfadHome(){
  const st = pfadSteps(), cur = pfadCur(), allDone = cur>=st.length, en = W.sprache==="en";
  const mins = W.pfad.map(s=>s.min||0), cum = mins.map((_,i)=>mins.slice(0,i).reduce((a,b)=>a+b,0)), sum = mins.reduce((a,b)=>a+b,0);
  const el = Math.max(0, Math.floor((Date.now()-pfadT0())/60000)), curSt = allDone ? W.pfad.length : st[cur].st;
  const should = Math.min(W.pfad.length-1, Math.max(0, cum.findIndex((c,i)=>el < c+mins[i])<0 ? W.pfad.length-1 : cum.findIndex((c,i)=>el < c+mins[i])));
  const msg = allDone ? `🎉 <b>${en?"You finished the lesson path!":""}</b> ${en?"Now play the bonus games.":""}<small class="de">Du hast den Lernpfad geschafft! Jetzt kannst du die Bonus-Spiele spielen.</small>`
    : should > curSt ? `⏰ <b>${en?`Hurry up a little – you should be at station ${should+1} now.`:""}</b><small class="de">Ein bisschen schneller – eigentlich solltest du jetzt bei Station ${should+1} sein.</small>`
    : `👍 <b>${en?"You are on time. Keep going!":""}</b><small class="de">Du liegst gut in der Zeit. Weiter so!</small>`;
  const btn = (x, i) => { const open = i<=cur || (x.st<0 && allDone), isCur = i===cur, m = x.kind==="l" ? maxOf(x.lv) : 0, b = x.kind==="l" ? best(x.lv.id) : 0;
    return `<button class="pf-s${x.done?" ok":""}${isCur?" cur":""}" ${open?`data-go="${esc(x.hash)}"`:"disabled"}>
      <span class="pf-ic" aria-hidden="true">${open?x.icon:"🔒"}</span><span class="pf-t"><b>${esc(x.titel)}</b><small>${esc(x.art)}</small></span>
      <span class="pf-r">${x.done ? (x.kind==="l" && x.lv.typ!=="auftrag" ? `${b}/${m} ${starHtml(starsFor(b,m))}` : "✓") : isCur ? `<span class="pf-go">${en?"Start":"Los"} ▸</span>` : ""}</span></button>`; };
  setTimeout(()=>{ const c = document.querySelector(".pf-s.cur"); if(c && c.getBoundingClientRect().top > innerHeight*.7) c.scrollIntoView({behavior:reduced()?"auto":"smooth", block:"center"}); }, 350);
  const bonus = pfadBonus();
  return topbar({island:!!W.insel, pill:true}) + `<header class="hero">${W.hero}</header>
  <div class="panel pf-top">${deBtn()}<div class="pf-clock"><b>⏱ ${el}</b><small>/ ${sum} min</small></div>
    <div class="pf-msg">${msg}</div>
    <div class="pf-prog"><div class="meter"><i style="width:${Math.round(Math.min(cur,st.length)/Math.max(1,st.length)*100)}%"></i></div><small>${Math.min(cur,st.length)} / ${st.length} ${en?"steps":"Schritte"}</small></div></div>
  ${window.FRS_SYNC ? FRS_SYNC.box() : ""}
  <ol class="pf">${W.pfad.map((s,i)=>{ const my = st.map((x,j)=>[x,j]).filter(([x])=>x.st===i), done = my.length && my.every(([x])=>x.done), now = i===curSt, lock = i>curSt;
    return `<li class="pf-st${done?" done":""}${now?" now":""}${lock?" lock":""}"><span class="pf-n" aria-hidden="true">${done?"✓":i+1}</span>
      <div class="pf-b"><h3 class="disp">${s.icon||""} ${esc(s.titel)}</h3><p class="pf-sub">${s.de?`<span class="de">${esc(s.de)} · </span>`:""}<span class="pf-min">⏱ ${s.min} min${i?` · ${en?"from minute":"ab Minute"} ${cum[i]}`:""}</span></p>
      <div class="pf-steps">${my.map(([x,j])=>btn(x,j)).join("")}</div></div></li>`; }).join("")}</ol>
  ${bonus.length || (W.pfadLinks||[]).length ? `<section class="pf-bonus${allDone?"":" lock"}"><h2 class="sec-h">⭐ Bonus${allDone?"":" 🔒"}</h2><p class="pf-sub">${en?"Extra time? Practise the words!":""} <small class="de">Noch Zeit? Übe die Vokabeln!${allDone?"":" (nach der letzten Station)"}</small></p>
    <div class="pf-steps">${bonus.map(x=>btn(x, allDone ? -1 : 1e9)).join("")}${(W.pfadLinks||[]).map(k=>`<button class="pf-s" ${allDone?`data-href="${esc(k.href)}"`:"disabled"}><span class="pf-ic" aria-hidden="true">${allDone?k.icon||"🔗":"🔒"}</span><span class="pf-t"><b>${esc(k.titel)}</b><small>${esc(k.untertitel||"")}</small></span><span class="pf-r"></span></button>`).join("")}</div></section>` : ""}
  ${W.lehrer ? `<details class="panel pf-teach"><summary>👩‍🏫 Info für die Lehrkraft / Vertretung</summary><div class="pf-teach-b">${W.lehrer}</div></details>` : ""}
  <div class="foot"><span>${T.saved}</span><button id="lwReset">${T.reset}</button></div>`;
}

/* ---------- Niveau G/M/E: automatische Anpassung, wenn ein Spiel keine eigene Fassung hat ---------- */
function autoNiveau(l, nv, world){
  const c = JSON.parse(JSON.stringify(l)), cut = (a,n) => a.length<=n ? a : a.filter((_,i)=> i < n);
  const even = (a,n) => { if(a.length<=n) return a; const out=[]; for(let i=0;i<n;i++) out.push(a[Math.round(i*(a.length-1)/(n-1))]); return out; };
  if(nv==="G"){
    switch(c.typ){
      case "quiz": c.fragen = cut(c.fragen, 8).map(q=>{ const keep = q.o.length>=4 ? 3 : 2, d = q.o.map((_,j)=>j).filter(j=>j!==q.c).slice(0, keep-1), idx=[q.c].concat(d).sort((a,b)=>a-b);
          return Object.assign(q, {o: idx.map(j=>q.o[j]), c: idx.indexOf(q.c)}); }); if(c.zeit) c.zeit = Math.round(c.zeit*1.5); break;
      case "lueckentext": c.text = c.text.replace(/\[\[([^\]]+)\]\]/g, (m,x)=>{ const o=x.split("|"); return "[["+o.slice(0,2).join("|")+"]]"; }); break;
      case "memory": c.paare = cut(c.paare, 6); break;
      case "sortieren": { const by = {}; c.items.forEach(x=>(by[x.k]=by[x.k]||[]).push(x)); const ks = Object.keys(by), out=[];
        for(let r=0; out.length<Math.min(8,c.items.length); r++) ks.forEach(k=>{ if(by[k][r] && out.length<8) out.push(by[k][r]); });
        c.items = c.items.filter(x=>out.includes(x)); break; }
      case "swipe": c.karten = cut(c.karten, 8); break;
      case "satzbau": c.saetze = cut(c.saetze, 4); break;
      case "zeitstrahl": c.items = even(c.items, Math.min(c.items.length, 5)); break;
      case "rush": c.ziel = Math.max(5, Math.round(c.ziel*.7)); c.zeit = (c.zeit||60)+15; break;
      case "schaetzen": c.fragen = c.fragen.map(q=>Object.assign(q,{tol:q.tol*1.6})); break;
    }
  }
  if(nv==="E"){
    const kat = world.kat || "";
    switch(c.typ){
      case "lueckentext": c.tippen = true; c.anleitung = "Read the text. Tap a gap and **type** the right word."; c.anleitungDe = "Lies den Text. Tippe auf eine Lücke und **schreibe** das richtige Wort."; break;
      case "quiz": { const ok = c.fragen.every(q => { const a=String(q.o[q.c]); return a.length<=24 && a.split(/\s+/).length<=4; });
        if(ok && kat!=="country"){ c.typ="eingabe"; c.art="Type the answer"; c.fragen = c.fragen.map(q=>({q:q.q, szene:q.szene, sprich:q.sprich, gross:!!q.gross, hilfe: gapHint(q), strict: q.o.some((o,j)=>j!==q.c && normA(o)===normA(q.o[q.c])), a:String(q.o[q.c]).split(/\s+\/\s+/).concat(q.alt||[]), e:q.e}));
          c.anleitung = (c.anleitung||"")+" **Type** the answer – no choices this time!"; c.anleitungDe = (c.anleitungDe||"")+" Schreibe die Antwort selbst – diesmal ohne Auswahl!"; }
        else { let n=0; if(kat!=="country") c.fragen = c.fragen.map(q=>{ if(!typable(q)) return q; n++; return Object.assign({}, q, {tippen:true, hilfe:gapHint(q), strict:q.o.some((o,j)=>j!==q.c && normA(o)===normA(q.o[q.c]))}); });
          if(n){ c.anleitung = (c.anleitung||"")+" Some answers you have to **type** yourself!"; c.anleitungDe = (c.anleitungDe||"")+" Manche Antworten musst du selbst **schreiben**!"; }
          if(c.zeit) c.zeit = Math.max(8, Math.round(c.zeit*(n?1.4:.75))); } break; }
      case "rush": { const ok = kat!=="country" && c.items.every(q=>{ const a=String(q.o[q.c]); return a.length<=26 && a.split(/\s+/).length<=4 && !/[–—]/.test(a) && a.trim()!=="-"; });
        if(ok){ c.tippen=true; c.ziel=Math.max(6, Math.round(c.ziel*.8)); c.zeit=(c.zeit||60)+30; c.art=(c.art||"").replace(/\d+ seconds/, c.zeit+" seconds")+" · type";
          c.anleitung = `**Type** the answer and press Enter. **Goal: ${c.ziel}** in ${c.zeit} seconds.`; c.anleitungDe = `**Schreibe** die Antwort und drücke Enter. **Ziel: ${c.ziel}** in ${c.zeit} Sekunden.`; }
        else c.ziel = Math.round(c.ziel*1.25); break; }
      case "satzbau": { const all = c.saetze.flatMap(x=>x.w);
        c.saetze = c.saetze.map(x=>{ const own = new Set(x.w.map(w=>w.toLowerCase())), pool = all.filter(w=>!own.has(w.toLowerCase()) && !/^[?.!,]$/.test(w));
          const ex = []; for(let k=0;k<pool.length && ex.length<2;k++){ const w = pool[(k*7+x.w.length*3)%pool.length]; if(!ex.includes(w)) ex.push(w); } return Object.assign(x,{extra:ex}); });
        c.anleitung = (c.anleitung||"")+" Careful: two words are **extra**!"; c.anleitungDe = (c.anleitungDe||"")+" Achtung: zwei Wörter sind **zu viel**!"; break; }
      case "schaetzen": c.fragen = c.fragen.map(q=>Object.assign(q,{tol:q.tol*.6})); break;
      case "sortieren": c.koerbe = c.koerbe.map(k=>Object.assign(k,{info:""})); c.anleitung = (c.anleitung||"")+" No examples this time!"; c.anleitungDe = (c.anleitungDe||"")+" Diesmal ohne Beispiele!"; break;
      case "memory": { const de = /german/i.test((c.art||"")+(c.anleitung||"")), Q = p => de ? p.b : p.a, Aw = p => de ? p.a : p.b;
        if((kat!=="country" || de) && c.paare.every(p=>String(Aw(p)).split(/\s+/).length<=4 && String(Aw(p)).length<=24)){
          c.typ="eingabe"; c.art = de ? "German → English · type" : "Type the partner"; c.fragen = c.paare.map(p=>({q:`**${Q(p)}** → …`, gross: !!p.gross && de, strict: normA(Q(p))===normA(Aw(p)), a:String(Aw(p)).split(/\s*\/\s*/).concat(p.alt||[]), e: de ? "" : `${p.a} – ${p.b}`}));
          c.anleitung = de ? "What’s the English word? **Type** it – check your spelling!" : "What belongs to the word? **Type** the partner.";
          c.anleitungDe = de ? "Wie heißt das Wort auf Englisch? **Schreibe** es – achte auf die Rechtschreibung!" : "Was gehört zu dem Wort? **Schreibe** das passende Gegenstück."; } break; }
    }
  }
  return c;
}

/* ---------- Werkzeugkasten für eigene Spieltypen ---------- */
const KIT = { award:(list, el)=>award(list, el), sheet:(...a)=>sheet(...a), miss:(...a)=>miss(...a), closeSheet:()=>closeSheet(),
  shuffle, orderFor, noRuns, esc, rich, progressBar, fill, confetti:n=>confetti(n), pop:(el,t)=>pop(el,t), $, T:()=>T, onCleanup:f=>cleanups.push(f) };

/* ---------- Start ---------- */
const LW = {
  start(world){
    // Niveau G/M/E: Spiele können je Niveau eigene Inhalte haben (l.G / l.E überschreiben Felder, l.G===false blendet ein Spiel aus)
    if(world.insel && window.UH && UH.niv){ const nv = UH.niv(); world.niveau = nv;
      if(nv!=="M") world.levels = world.levels.filter(l => l[nv]!==false).map(l => { let ex = l[nv] && typeof l[nv]==="object" ? l[nv] : null;
        let src = l; if(ex && ex.plus){ const key = {quiz:"fragen", schaetzen:"fragen", swipe:"karten", memory:"paare", sortieren:"items", zeitstrahl:"items", rush:"items", satzbau:"saetze"}[l.typ];
          src = Object.assign({}, l); if(key) src[key] = (l[key]||[]).concat(ex.plus); ex = Object.assign({}, ex); delete ex.plus; ex.auto = ex.auto!==false; }
        const base = (!ex || ex.auto) ? autoNiveau(src, nv, world) : src; const out = Object.assign({}, base, ex||{}, {id: l.id+"-"+nv.toLowerCase()}), arr = out.typ==="memory" ? out.paare : (out.items||out.fragen||out.karten||out.saetze);
        if(out.art && arr) out.art = out.art.replace(/\b\d+(\s+(events|pairs|cards|questions|sentences|words))/, arr.length+"$1"); return out; });
      if(world[nv] && typeof world[nv]==="object") Object.assign(world, world[nv]); }
    W = world; T = Object.assign({}, TXT[W.sprache||"de"], W.punkteName?{pts:W.punkteName}:{}, W.pfad?{map:W.sprache==="en"?"Lesson path":"Lernpfad", toMap:W.sprache==="en"?"Lesson path":"Lernpfad"}:{}); KEY = "lw-"+W.id+"-v1"; APP = document.getElementById("app");
    MAX = W.levels.reduce((a,l)=>a+maxOf(l),0);
    load();
    if(W.pfad && window.FRS_SYNC) FRS_SYNC.pull(W, KEY, pfadCur(), ()=>{ load(); render(); });
    try{ localStorage.setItem("lw-meta-"+W.id+(W.niveau&&W.niveau!=="M"?"-"+W.niveau:""), JSON.stringify({max:MAX, titel:W.titel, ids:W.levels.map(l=>l.id), maxima:W.levels.map(maxOf)})); }catch(e){}
    RANKED = !!(RK() && window.UH && UH.rank); if(RANKED){ RANK_I = UH.rank(RK(), todayN()).i; UH.bindPrefs(); }
    document.addEventListener("click", e=>{
      // Übersetzung
      const tr = e.target.closest("[data-tr]");
      if(tr){ const p=tr.parentElement.querySelector(".tr-pop"), open=p.hidden; p.hidden=!open; tr.setAttribute("aria-expanded", open); return; }
      if(e.target.closest("[data-trx]")){ const p=e.target.closest(".tr-pop"); p.hidden=true; const f=p.parentElement.querySelector("[data-tr]"); f.setAttribute("aria-expanded","false"); f.focus(); return; }
      document.querySelectorAll(".tr-pop:not([hidden])").forEach(p=>{ if(!p.contains(e.target)){ p.hidden=true; p.parentElement.querySelector("[data-tr]").setAttribute("aria-expanded","false"); } });
      const hb = e.target.closest("[data-hear]"); if(hb){ hearClick(hb); return; }
      if(e.target.closest("[data-detoggle]")){ const on = document.body.classList.toggle("de-on"); document.querySelectorAll("[data-detoggle]").forEach(b=>b.setAttribute("aria-pressed", on)); return; }
      const sb = e.target.closest("[data-say]"); if(sb){ sayText(sb.dataset.say, sb); return; }
      const st = e.target.closest("[data-showtxt]"); if(st){ const t = st.parentElement.querySelector(".say-txt"); if(t){ t.hidden = false; st.remove(); } return; }
      // Navigation
      const hr = e.target.closest("[data-href]");
      if(hr){ location.href = hr.dataset.href; return; }
      const g = e.target.closest("[data-go]");
      if(g){ const to=g.dataset.go; if(location.hash.slice(1)===to) render(); else location.hash=to; return; }
      if(e.target.closest("[data-again]")){ render(); window.scrollTo(0,0); return; }
      if(e.target.closest("#lwReset, .pill-reset") && confirm(T.resetQ)){ S={lv:{},name:"",done:false,seen:{}}; save(true); if(window.FREI && FREI.wipe){ FREI.wipe(); FREI.closeTab(); } else { clearNames(); render(); } }
    });
    document.addEventListener("keydown", e=>{ if(e.key==="Escape") document.querySelectorAll(".tr-pop:not([hidden])").forEach(p=>{ p.hidden=true; }); });
    window.addEventListener("hashchange", ()=>{ hearStop(); render(); window.scrollTo(0,0); });
    window.addEventListener("resize", ()=>{ fit(); const s=$("#sheet"), a=$("#area"); if(s&&a) a.style.paddingBottom=(s.offsetHeight+10)+"px"; });
    render();
  },
  maxima(world){ return world.levels.map(maxOf); },
  // Eigene Spieltypen für einzelne Lernwelten (z. B. Skelett zum Antippen): fn(l, A, done, kit), max(l) = Höchstpunktzahl
  addGame(typ, fn, max){ GAMES[typ] = (l, A, done) => fn(l, A, done, KIT); EXTMAX[typ] = max; },
  medal: medalSvg, tierOf, confetti: n => { if(!W) W = {}; confetti(n); }
};
window.LW = LW;
})();
