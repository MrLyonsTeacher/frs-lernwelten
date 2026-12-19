/* FRS Lernwelten – Fortschritt der Lernpfade auf dem Server sichern (Seáns IONOS-Webspace, Skripte in tools/ionos-sync/).
   Datenschutz: Es wird nur ein pseudonymer Schülercode gespeichert (z. B. 5B-07-K3QX), kein Name. Die Zuordnung Code ↔ Kind
   kennt nur die Lehrkraft (Liste auf Papier). Ohne SYNC_URL ist alles aus und die Lernpfade speichern wie bisher nur auf dem Gerät.
   Ablauf: Kind tippt einmal seinen Code ein → nach jedem Schritt wird der Stand hochgeladen → auf einem anderen iPad holt
   derselbe Code den Stand zurück. Der Server nimmt einen kleineren Stand nur an, wenn das Kind bewusst „von vorn“ beginnt. */
(function(){
  const SYNC_URL = "";                      // z. B. "https://www.example.de/frs-sync/api.php" – trägt Claude ein, sobald der Webspace steht
  const CKEY = "frs-sync-code";
  const RE = /^(\d{1,2}[A-Z])-(\d{2})-([A-Z2-9]{4})$/;
  const norm = v => String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^(\d{1,2}[A-Z])(\d{2})([A-Z2-9]{4})$/, "$1-$2-$3");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const code = () => { try{ return localStorage.getItem(CKEY) || ""; }catch(e){ return ""; } };
  let ready = false, status = "", timer = null, pending = null, rerender = null;

  async function call(method, body, qs){
    const r = await fetch(SYNC_URL + (qs ? "?" + new URLSearchParams(qs) : ""), method==="GET" ? { cache:"no-store" } :
      { method:"POST", headers:{ "Content-Type":"text/plain;charset=utf-8" }, body:JSON.stringify(body) });   // text/plain = kein CORS-Preflight
    const j = await r.json().catch(()=>null);
    if(!r.ok || !j || !j.ok) throw new Error((j && j.err) || ("HTTP " + r.status));
    return j;
  }
  function setStatus(s){ status = s; const el = document.getElementById("syncState"); if(el) el.innerHTML = label(); }
  function label(){ return ({ ok:"☁️ saved <small class=\"de\">gespeichert</small>", busy:"⏳ saving … <small class=\"de\">speichert …</small>",
    off:"⚠️ offline – saved on this iPad <small class=\"de\">kein Netz – nur auf diesem iPad gespeichert</small>",
    bad:"⚠️ code not accepted <small class=\"de\">Code ungültig – frag deine Lehrkraft</small>" })[status] || ""; }

  async function flush(){ clearTimeout(timer); const p = pending; pending = null; if(!p) return;
    try{ await call("POST", p); setStatus("ok"); }catch(e){ setStatus(/code/i.test(e.message) ? "bad" : "off"); } }
  /* Seite wird verlassen (Zurück zur Insel, Tab zu, iPad gesperrt): offenen Stand sofort senden */
  function leave(){ if(!pending) return; const p = pending; pending = null; clearTimeout(timer);
    try{ fetch(SYNC_URL, { method:"POST", headers:{ "Content-Type":"text/plain;charset=utf-8" }, body:JSON.stringify(p), keepalive:true }); }catch(e){} }
  addEventListener("pagehide", leave);
  document.addEventListener("visibilitychange", () => { if(document.visibilityState === "hidden") leave(); });

  window.FRS_SYNC = {
    on: () => !!SYNC_URL,
    code,
    /* Beim Start eines Lernpfads: Stand vom Server holen. Ist er weiter als der auf dem Gerät, wird er übernommen. */
    async pull(world, key, localDone, apply){
      rerender = apply; if(!SYNC_URL || !code()){ ready = true; return; }
      /* Gehört der Stand auf dem Gerät einem anderen Code (Leih-iPad), wird er verworfen – nie fremden Fortschritt hochladen. */
      try{ const own = localStorage.getItem(key + "-own");
        if(own && own !== code()){ localStorage.removeItem(key); localStorage.removeItem(key.replace(/-v1$/,"")+"-t0"); localDone = 0; apply && apply(); }
        localStorage.setItem(key + "-own", code()); }catch(e){}
      try{ const j = await call("GET", null, { c:code(), w:world.id });
        if(j.state && (j.sum && j.sum.done || 0) > localDone){ localStorage.setItem(key, JSON.stringify(j.state)); if(j.t0) localStorage.setItem(key.replace(/-v1$/,"")+"-t0", String(j.t0)); ready = true; apply && apply(); }
        setStatus("ok"); }
      catch(e){ setStatus(/code/i.test(e.message) ? "bad" : "off"); }
      ready = true;
    },
    /* Nach jedem Speichern (gebündelt, höchstens alle 3 s) */
    push(world, key, state, sum, reset){
      if(!SYNC_URL || !code() || (!ready && !reset)) return;
      pending = { c:code(), w:world.id, state, sum, reset:!!reset, t0:+localStorage.getItem(key.replace(/-v1$/,"")+"-t0") || 0 };
      clearTimeout(timer); setStatus("busy");
      timer = setTimeout(flush, reset ? 0 : 1500);
    },
    /* Kästchen oben im Lernpfad */
    box(){
      if(!SYNC_URL) return "";
      const c = code();
      return c ? `<div class="panel pf-sync"><span>🔑 <b>${esc(c)}</b></span> <span id="syncState">${label()}</span> <button class="btn alt" data-sync-out>Not me? <small class="de">Nicht mein Code?</small></button></div>`
        : `<div class="panel pf-sync"><label for="syncIn"><b>🔑 Your code</b> <small class="de">Dein Code vom Zettel (z. B. 5B-07-K3QX) – damit ist dein Fortschritt auch auf einem anderen iPad da.</small></label>
           <input id="syncIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="5B-07-K3QX" maxlength="14"> <button class="btn" data-sync-in>OK</button></div>`;
    }
  };
  document.addEventListener("click", async e => {
    if(e.target.closest("[data-sync-in]")){ const v = norm(document.getElementById("syncIn").value);
      if(!RE.test(v)){ document.getElementById("syncIn").classList.add("shake"); setTimeout(()=>document.getElementById("syncIn").classList.remove("shake"),400); return; }
      try{ localStorage.setItem(CKEY, v); }catch(err){} ready = false; status = ""; location.reload(); }
    if(e.target.closest("[data-sync-out]") && confirm("Remove the code from this iPad? / Code von diesem iPad entfernen?")){ try{ localStorage.removeItem(CKEY); }catch(err){} location.reload(); }
  });
})();
