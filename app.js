(function () {
  "use strict";

  // ---------- Lagring (tål att localStorage saknas) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("adhkar:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("adhkar:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  const $ = (s) => document.querySelector(s);
  const list = $("#list");
  const AUDIO = window.AUDIO || {};
  const NOTES = window.AUDIO_NOTES || { all: {}, s: {}, m: {} };
  const audioNote = (id) => (NOTES[session] && NOTES[session][id]) || (NOTES.all && NOTES.all[id]) || "";

  // ---------- Inställningar ----------
  const settings = Object.assign({ theme: "classic", mode: "focus", showSrc: false, showSv: true, nightTab: false, size: "m", vibrate: true, timeS: "07:00", timeM: "17:00" }, store.get("settings", {}));
  const saveSettings = () => store.set("settings", settings);
  if (!settings.v4) { // källan är dold från början; man kan slå på den i inställningarna
    settings.showSrc = false;
    settings.v4 = true;
    saveSettings();
  }
  if (!settings.v3) { // fokusläge är standard överallt; listan väljs i inställningarna
    settings.mode = "focus";
    settings.v2 = settings.v3 = true;
    saveSettings();
  }
  // Nattens ljud laddas ner för offlinebruk först när nattfliken slås på.
  let nightCached = false;
  function cacheNight() {
    if (nightCached || !("caches" in window)) return;
    nightCached = true;
    const files = [...new Set(window.ADHKAR.filter((x) => x.only === "n").map((x) => window.AUDIO && window.AUDIO[x.id]).filter((f) => typeof f === "string"))];
    caches.open("adhkar-night-1").then((c) => Promise.all(files.map((f) => c.match("audio/" + f).then((hit) => hit || c.add("audio/" + f))))).catch(() => {});
  }
  const SIZES = { s: ["1.5rem", ".95rem"], m: ["1.85rem", "1.02rem"], l: ["2.3rem", "1.15rem"] };
  function applySettings() {
    document.body.classList.toggle("hide-sv", !settings.showSv);
    document.body.classList.toggle("hide-src", !settings.showSrc);
    $("#showSrc").checked = settings.showSrc;
    document.documentElement.style.setProperty("--ar-size", SIZES[settings.size][0]);
    document.documentElement.style.setProperty("--sv-size", SIZES[settings.size][1]);
    $("#showSv").checked = settings.showSv;
    $("#nightTab").checked = settings.nightTab;
    $("#tab-n").hidden = !settings.nightTab;
    $(".tabs").classList.toggle("three", !!settings.nightTab);
    if (settings.nightTab) cacheNight();
    $("#vibrate").checked = settings.vibrate;
    $("#timeS").value = settings.timeS;
    $("#timeM").value = settings.timeM;
    document.querySelectorAll("#sizeSeg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.size === settings.size));
    document.querySelectorAll("#themeSeg button").forEach((b) => b.addEventListener("click", () => { settings.theme = b.dataset.theme; saveSettings(); applySettings(); layoutFocus(); }));
  document.querySelectorAll("#modeSeg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === settings.mode));
    document.body.classList.toggle("focus-mode", settings.mode === "focus");
    if (!["classic", "emerald", "bordeaux", "grafit"].includes(settings.theme)) settings.theme = "classic";
    ["emerald", "bordeaux", "grafit"].forEach((t) => document.body.classList.toggle("t-" + t, settings.theme === t));
    document.querySelectorAll("#themeSeg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.theme === settings.theme));
    layoutFocus();
  }


  // Vibration (fungerar på Android; iPhone tillåter inte vibration från webbappar)
  const canVibrate = typeof navigator.vibrate === "function";
  function buzz(pattern) {
    if (!settings.vibrate || !canVibrate) return;
    try { navigator.vibrate(pattern); } catch (e) {}
  }

  // ---------- Första gången som installerad app ----------
  // Hemskärmsappen delar sparad data med sidan i Chrome. Första gången den öppnas som app
  // börjar vi alltid från början (första du'an) och visar genomgången.
  const isApp = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  let firstAppRun = false;
  if (isApp && !store.get("appSeen", false)) {
    firstAppRun = true;
    store.set("appSeen", true);
    store.set("tourDone", false);
  }

  // ---------- Morgon eller kväll ----------
  // Morgon från kl. 03 till 14:59, annars kväll.
  const h = new Date().getHours();
  let session = store.get("forceSession", null) || (h >= 3 && h < 15 ? "s" : "m");

  // Räkningen nollställs automatiskt varje ny dag och för varje pass.
  // Natten räknas till dagen innan fram till kl. 06, så att räkningen inte nollställs vid midnatt.
  const today = () => { const d = new Date(); if (session === "n" && d.getHours() < 6) d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const progKey = () => "progress:" + today() + ":" + session;
  // Var man senast var i fokusläget, per dag och pass
  const posKey = () => "pos:" + today() + ":" + session;
  let progress = {};

  const items = () => window.ADHKAR.filter((x) => session === "n" ? x.only === "n" : (!x.only || x.only === session));
  const pick = (obj) => obj[session] || obj.a;

  // ---------- Rendera ----------
  function render() {
    progress = store.get(progKey(), {});
    if (session === "n" && !settings.nightTab) session = (h >= 3 && h < 15 ? "s" : "m");
    document.body.classList.toggle("evening", session !== "s");
    document.body.classList.toggle("night", session === "n");
    $("#tab-n").setAttribute("aria-selected", session === "n");
    $("#tab-s").setAttribute("aria-selected", session === "s");
    $("#tab-m").setAttribute("aria-selected", session === "m");
    list.innerHTML = "";
    if (settings.mode === "focus") {
      const all = items();
      const firstOpen = all.findIndex((y) => (progress[y.id] || 0) < y.count);
      const lastPos = all.findIndex((y) => y.id === store.get(posKey(), null));
      focusIdx = firstOpen === -1 ? all.length - 1 : (lastPos >= 0 ? lastPos : firstOpen);
      if (firstAppRun) { firstAppRun = false; focusIdx = 0; renderFocus(); }
      else if (firstOpen === -1) showFinishFocus(); else renderFocus();
    } else {
      items().forEach((x, i) => list.appendChild(card(x, i + 1)));
    }
    updateProgress(false);
  }

  // ---------- Fokusläge: en dhikr i taget, allt på en skärm ----------
  let focusIdx = 0;
  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.8 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'
  };
  function renderFocus(dir) {
    stopAll();
    const all = items();
    focusIdx = Math.max(0, Math.min(all.length - 1, focusIdx));
    const x = all[focusIdx];
    if (!tourEl) store.set(posKey(), x.id);
    const done = (progress[x.id] || 0) >= x.count;
    list.innerHTML = "";
    const el = document.createElement("article");
    el.className = "card fcard" + (done ? " done" : "") + (dir ? " slide-" + dir : "");
    el.id = "c-" + x.id;
    const times = x.count === 1 ? "1 gång" : x.count + " gånger";
    el.innerHTML = `
      <div class="chead"><div class="num">${done ? "✓" : focusIdx + 1}</div><div class="ctitle"></div><div class="badge">${times}</div></div>
      <div class="ftext" role="button" aria-label="Tryck för att räkna">
        <div class="fit"><p class="how" hidden></p><p class="ar" lang="ar"></p><p class="sv"></p><button class="trbtn" hidden>Visa översättning</button><p class="srcline"></p><p class="anote" hidden></p></div>
        <div class="sheet" hidden>
          <button class="iconbtn sclose" aria-label="Stäng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          <h4>Belöning & kunskap</h4><p class="ft"></p><p class="src"></p>
        </div>
        <div class="sheet trsheet" hidden>
          <button class="iconbtn tclose" aria-label="Stäng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          <h4>Översättning</h4><p class="tt"></p>
        </div>
      </div>
      <div class="frow">
        <button class="pill play" aria-label="Lyssna">${ICON.play}<span>Lyssna</span></button>
        <button class="pill reward" aria-expanded="false">${ICON.star}<span>Belöning</span></button>
        <button class="pill markdone" aria-label="Markera som klar">${ICON.check}<span>Klar</span></button>
      </div>
      <div class="fcount">
        <button class="navbtn" id="fPrev" aria-label="Föregående">${ICON.prev}</button>
        <button class="counter soft" aria-label="Räkna">
          <i class="fill" aria-hidden="true"></i>
          <span class="txt"><b></b><span></span></span>
          <i class="ok" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>
        </button>
        <button class="navbtn" id="fNext" aria-label="Nästa">${ICON.next}</button>
      </div>`;
    setText(el.querySelector(".ctitle"), x.title);
    if (x.how) { const hw = el.querySelector(".how"); hw.textContent = x.how; hw.hidden = false; }
    el.querySelector(".ar").textContent = pick(x.ar);
    setText(el.querySelector(".sv"), pick(x.sv));
    setText(el.querySelector(".ft"), x.fadl);
    el.querySelector(".src").textContent = "Källa: " + x.source;
    el.querySelector(".srcline").textContent = "Källa: " + x.source;
    if (x.scroll) {
      const ft = el.querySelector(".ftext"), fit = el.querySelector(".fit");
      ft.classList.add("scroll"); ft.removeAttribute("role"); ft.setAttribute("aria-label", "Texten, scrolla för att läsa");
      const AR = (n) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
      let html = "";
      if (x.scroll.head) html += '<div class="vhead"><p class="ar" lang="ar"></p><p class="sv"></p></div>';
      x.scroll.verses.forEach(() => { html += '<div class="vv"><p class="ar" lang="ar"></p></div>'; });
      html += '<p class="vref"></p>';
      fit.innerHTML = html;
      if (x.scroll.head) { fit.querySelector(".vhead .ar").textContent = x.scroll.head[0]; fit.querySelector(".vhead .sv").remove(); }
      fit.querySelectorAll(".vv").forEach((v, i) => {
        const [ar, n] = x.scroll.verses[i];
        v.querySelector(".ar").textContent = ar + "\u00a0۝" + AR(n);
      });
      fit.querySelector(".vref").textContent = "(" + x.scroll.ref + ")";
      // Översättningen ligger separat, bakom knappen – vers för vers med nummer
      const trs = el.querySelector(".trsheet"), tb = document.createElement("button");
      tb.className = "trbtn"; tb.textContent = "Visa översättning"; fit.appendChild(tb);
      const lines = [];
      if (x.scroll.head && x.scroll.head[1]) lines.push(x.scroll.head[1]);
      x.scroll.verses.forEach(([, n, sv]) => lines.push(x.scroll.verses.length > 1 ? n + ". " + sv : sv));
      lines.push("(" + x.scroll.ref + ")");
      el.querySelector(".tt").textContent = lines.join("\n");
      tb.addEventListener("click", (e) => { e.stopPropagation(); el.querySelector(".sheet").hidden = true; el._pin(true); trs.hidden = false; });
      el.querySelector(".tclose").addEventListener("click", (e) => { e.stopPropagation(); trs.hidden = true; el._pin(false); });
      // Panelen längst ner glider undan medan man scrollar och kommer tillbaka när man stannar
      el.classList.add("scrollcard");
      requestAnimationFrame(() => {
        const dock = document.createElement("div"); dock.className = "fdock";
        dock.append(el.querySelector(".frow"), el.querySelector(".fcount")); el.appendChild(dock);
        el.style.setProperty("--dock", dock.offsetHeight + "px");
      });
      // Göms när man scrollar nedåt, syns direkt när man scrollar uppåt, när man når slutet
      // och när man har stått still en sekund.
      let idle, lastTop = 0;
      ft.addEventListener("scroll", () => {
        if (ft.classList.contains("locked")) return;
        const top = ft.scrollTop, atEnd = top + ft.clientHeight >= ft.scrollHeight - 6;
        clearTimeout(idle);
        if (atEnd || top < lastTop - 2) el.classList.remove("scrolling");
        else if (top > lastTop + 2) el.classList.add("scrolling");
        lastTop = top;
        idle = setTimeout(() => el.classList.remove("scrolling"), 1000);
      }, { passive: true });
      if (x.scroll.verses.length > 1 || x.id.includes("kursi")) { const hint = document.createElement("span"); hint.className = "shint"; hint.textContent = "Scrolla ↓"; ft.appendChild(hint); ft.addEventListener("scroll", () => { hint.style.opacity = ft.scrollTop > 20 ? 0 : 1; }); }
    }
    const an = audioNote(x.id);
    if (an) { const p = el.querySelector(".anote"); p.textContent = "🔊 " + an; p.hidden = false; }
    const md = el.querySelector(".markdone");
    if (done) md.classList.add("confirmed"); // Klar-knappen ligger kvar, i bekräftat läge
    setCounter(el, x);
    list.appendChild(el);
    updateProgress(false);

    const sheet = el.querySelector(".sheet");
    const rw = el.querySelector(".reward");
    const trs = el.querySelector(".trsheet");
    // I scroll-kort ligger sidorna i den scrollande ytan: lås scrollen och lägg sidan där man är
    const ftx = el.querySelector(".ftext");
    const pin = (open) => { if (!ftx.classList.contains("scroll")) return; [sheet, trs].forEach((s) => { s.style.top = (ftx.scrollTop + 6) + "px"; s.style.bottom = (6 - ftx.scrollTop) + "px"; }); ftx.style.overflowY = open ? "hidden" : ""; ftx.classList.toggle("locked", open); };
    const toggleSheet = (open) => { pin(open); sheet.hidden = !open; rw.setAttribute("aria-expanded", open); rw.classList.toggle("on", open); if (open) trs.hidden = true; };
    el._pin = pin;
    // Långa Koran-texter: översättningen bakom en knapp, på en egen sida som Belöning
    if (x.svHidden) {
      el.querySelector(".fit .sv").hidden = true;
      const tb = el.querySelector(".trbtn"); tb.hidden = false;
      setText(el.querySelector(".tt"), pick(x.sv));
      tb.addEventListener("click", (e) => { e.stopPropagation(); toggleSheet(false); trs.hidden = false; });
      el.querySelector(".tclose").addEventListener("click", (e) => { e.stopPropagation(); trs.hidden = true; });
    }
    el.querySelector(".ftext").addEventListener("click", (e) => { if (x.scroll || !sheet.hidden || !trs.hidden || e.target.closest(".sheet")) return; tap(el, x, true); });
    el.querySelector(".sclose").addEventListener("click", (e) => { e.stopPropagation(); toggleSheet(false); });
    rw.addEventListener("click", () => toggleSheet(sheet.hidden));
    el.querySelector(".counter").addEventListener("click", () => tap(el, x));
    el.querySelector(".play").addEventListener("click", () => play(el, x));
    if (x.nextPart) {
      md.classList.add("nextpart");
      md.innerHTML = '<span>Nästa del</span>' + ICON.next;
      md.setAttribute("aria-label", "Nästa del");
      md.addEventListener("click", () => nextPart(el, x));
    } else md.addEventListener("click", () => markDone(el, x));
    const prev = el.querySelector("#fPrev"), next = el.querySelector("#fNext");
    prev.disabled = focusIdx === 0;
    next.disabled = focusIdx === all.length - 1;
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));

    let sx = null, sy = null;
    el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    }, { passive: true });
    layoutFocus();
  }

  // Anpassa textstorleken så att hela du'an får plats utan att scrolla
  function layoutFocus() {
    if (settings.mode !== "focus") return;
    document.documentElement.style.setProperty("--hh", document.querySelector("header").offsetHeight + "px");
    const box = list.querySelector(".ftext"), fit = list.querySelector(".fit");
    if (!box || !fit) return;
    if (box.classList.contains("scroll")) { fit.style.setProperty("--k", 1); return; }
    let lo = 0.4, hi = 1.25;
    for (let i = 0; i < 9; i++) {
      const mid = (lo + hi) / 2;
      fit.style.setProperty("--k", mid);
      if (fit.offsetHeight <= box.clientHeight - 4) lo = mid; else hi = mid;
    }
    fit.style.setProperty("--k", lo);
    box.classList.toggle("overflow", fit.offsetHeight > box.clientHeight);
  }
  let rT;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(layoutFocus, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutFocus);

  // Mjuk övergång: nuvarande du'a tonar ut innan nästa tonar in
  let moving = false;
  function go(d, target, fast) {
    const n = items().length;
    const next = target === undefined ? focusIdx + d : target;
    if (next < 0 || next >= n || next === focusIdx || moving) return;
    const cur = list.querySelector(".fcard");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cur || reduce) { focusIdx = next; renderFocus(d > 0 ? "next" : "prev"); return; }
    moving = true;
    cur.classList.add(d > 0 ? "out-next" : "out-prev");
    if (fast) cur.classList.add("fast");
    const dir = (d > 0 ? "next" : "prev") + (fast ? " fast" : "");
    setTimeout(() => { focusIdx = next; renderFocus(dir); moving = false; }, fast ? 90 : 200);
  }

  function card(x, n) {
    const done = (progress[x.id] || 0) >= x.count;
    const el = document.createElement("article");
    el.className = "card" + (done ? " done" : "");
    el.id = "c-" + x.id;
    const times = x.count === 1 ? "1 gång" : x.count + " gånger";
    el.innerHTML = `
      <div class="chead"><div class="num">${done ? "✓" : n}</div><div class="ctitle"></div><div class="badge">${times}</div></div>
      <div class="body">
      <p class="how" hidden></p>
      <p class="ar" lang="ar"></p>
      <p class="sv"></p>
      <p class="srcline"></p>
      <div class="actions">
        <button class="pill play" aria-label="Lyssna">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>Lyssna</span>
        </button>
        <button class="pill reward" aria-expanded="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.8 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg><span>Belöning</span>
        </button>
        <button class="pill markdone" aria-label="Markera som klar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Markera klar</span>
        </button>
        <button class="counter" aria-label="Räkna"><b></b><span>tryck för att räkna</span></button>
      </div>
      <p class="anote" hidden></p>
      <div class="fadl"><h4>Belöning & kunskap</h4><p class="ft"></p><p class="src"></p></div>
      </div>`;
    setText(el.querySelector(".ctitle"), x.title);
    if (x.how) { const hw = el.querySelector(".how"); hw.textContent = x.how; hw.hidden = false; }
    el.querySelector(".ar").textContent = pick(x.ar);
    setText(el.querySelector(".sv"), pick(x.sv));
    setText(el.querySelector(".ft"), x.fadl);
    el.querySelector(".src").textContent = "Källa: " + x.source;
    el.querySelector(".srcline").textContent = "Källa: " + x.source;
    const an = audioNote(x.id);
    if (an) { const p = el.querySelector(".anote"); p.textContent = "🔊 " + an; p.hidden = false; }
    setCounter(el, x);
    if (done) { const m = el.querySelector(".markdone"); if (m) m.hidden = true; }

    el.querySelector(".counter").addEventListener("click", () => tap(el, x));
    const md = el.querySelector(".markdone");
    if (x.count === 1) md.remove(); else md.addEventListener("click", () => markDone(el, x));
    el.querySelector(".chead").addEventListener("click", () => { if (el.classList.contains("done")) el.classList.toggle("peek"); });
    el.querySelector(".reward").addEventListener("click", (e) => {
      const f = el.querySelector(".fadl");
      const open = f.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", open);
    });
    el.querySelector(".play").addEventListener("click", () => play(el, x));
    return el;
  }

  // Svensk text där ﷺ visas med det arabiska typsnittet
  function setText(node, text) {
    node.textContent = "";
    text.split("ﷺ").forEach((part, i) => {
      if (i) { const s = document.createElement("span"); s.className = "saw"; s.textContent = "ﷺ"; node.appendChild(s); }
      node.appendChild(document.createTextNode(part));
    });
  }

  function setCounter(el, x) {
    const c = progress[x.id] || 0;
    const b = el.querySelector(".counter");
    b.style.setProperty("--p", Math.min(100, 100 * c / x.count) + "%");
    if (b.classList.contains("soft")) {
      b.style.setProperty("--pp", Math.min(1, c / x.count));
      b.classList.toggle("full", c >= x.count);
      b.querySelector("b").textContent = Math.min(c, x.count);
      b.querySelector(".txt span").textContent = " av " + x.count;
      b.setAttribute("aria-label", c >= x.count ? "Klar" : "Räkna, " + c + " av " + x.count);
      return;
    }
    if (c >= x.count) {
      b.querySelector("b").textContent = "✓";
      b.querySelector("span").textContent = "klar";
    } else {
      b.querySelector("b").textContent = x.count === 1 ? "Klar" : c + " / " + x.count;
      b.querySelector("span").textContent = x.count === 1 ? "tryck när du läst" : "tryck för att räkna";
    }
  }

  // Räknaren pulserar en gång när du'an blir klar. instant = fyll direkt utan att glida upp.
  function pulseCounter(el, instant) {
    const cb = el.querySelector(".counter.soft");
    if (!cb) return;
    if (instant) cb.classList.add("instant");
    cb.classList.remove("cpulse"); void cb.offsetWidth; cb.classList.add("cpulse");
  }

  // "Nästa del" i en sura som är uppdelad: räkna delen som läst och bläddra direkt vidare
  function nextPart(el, x) {
    if ((progress[x.id] || 0) < x.count) {
      progress[x.id] = x.count;
      store.set(progKey(), progress);
      buzz(35);
      updateProgress(true);
    }
    go(1, undefined, true);
  }

  // Godkänn en dhikr utan att räkna alla tryck
  function markDone(el, x) {
    if ((progress[x.id] || 0) >= x.count) return; // redan klar
    progress[x.id] = x.count;
    buzz(70); // en enda vibration
    store.set(progKey(), progress);
    pulseCounter(el, true);
    setCounter(el, x);
    completed(el, x);
    updateProgress(true);
  }

  function completed(el, x) {
    el.classList.add("done");
    el.querySelector(".num").textContent = "✓";
    const md = el.querySelector(".markdone");
    if (md) {
      if (el.classList.contains("fcard")) {
        md.classList.add("confirmed");
        md.classList.remove("pulse"); void md.offsetWidth; md.classList.add("pulse"); // mjuk puls när du'an blir klar
      } else md.hidden = true;
    }
    if (settings.mode === "focus" && x.nextPart) { // del av en sura: bläddra vidare direkt, utan paus
      if (items()[focusIdx] === x) go(1, undefined, true);
      return;
    }
    if (settings.mode === "focus") {
      const left = items().some((y) => (progress[y.id] || 0) < y.count);
      if (!left) {
        setTimeout(() => { const c = list.querySelector(".fcard"); if (c) c.classList.add("out-next"); setTimeout(showFinishFocus, 300); }, 350);
        return;
      }
      // gå till nästa som inte är klar (framåt, annars från början)
      setTimeout(() => {
        if (items()[focusIdx] !== x) return;
        const all = items();
        let n = all.findIndex((y, i) => i > focusIdx && (progress[y.id] || 0) < y.count);
        if (n === -1) n = all.findIndex((y) => (progress[y.id] || 0) < y.count);
        if (n !== -1) go(n > focusIdx ? 1 : -1, n);
      }, 350);
      return;
    }
    // Gå vidare till nästa som inte är klar
    const next = items().find((y) => (progress[y.id] || 0) < y.count);
    if (next) setTimeout(() => document.getElementById("c-" + next.id).scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  }

  function tap(el, x, fromText) {
    const c = progress[x.id] || 0;
    // Extra tryck på en dhikr som redan är klar gör ingenting (den ska inte börja om av misstag)
    if (c >= x.count && (fromText || settings.mode === "focus" || el.classList.contains("fcard"))) return;
    if (c >= x.count) { // listläge: tryck på bocken = börja om den dhikren
      progress[x.id] = 0;
      el.classList.remove("done", "peek");
      el.querySelector(".num").textContent = items().indexOf(x) + 1;
      const md = el.querySelector(".markdone");
      if (md) { md.hidden = false; md.classList.remove("confirmed", "pulse"); }
    } else {
      progress[x.id] = c + 1;
      const fin = progress[x.id] >= x.count;
      buzz(fin ? 70 : 35); // en enda vibration, även när du'an blir klar
      if (fin) pulseCounter(el, x.count === 1);
    }
    store.set(progKey(), progress);
    setCounter(el, x);
    if ((progress[x.id] || 0) >= x.count) completed(el, x);
    updateProgress(true);
  }

  function updateProgress(celebrate) {
    const all = items();
    const done = all.filter((y) => (progress[y.id] || 0) >= y.count).length;
    // Fokusläge: visa vilken du'a du är på. Listläge: hur många som är klara.
    const onFinish = !!list.querySelector(".finish-card");
    const shown = settings.mode === "focus" ? (onFinish ? all.length : Math.min(focusIdx + 1, all.length)) : done;
    $("#bar").style.width = (100 * shown / all.length) + "%";
    $("#ptext").textContent = shown + " / " + all.length;
    const fin = done === all.length;
    if (fin && settings.mode !== "focus") fillFinish($("#finish"));
    $("#finish").classList.toggle("show", fin && settings.mode !== "focus");
    if (fin && celebrate && settings.mode !== "focus") window.scrollTo({ top: 0, behavior: "smooth" });
  }


  // ---------- Avslutning: du'a och glada budskap ----------
  const STAR = '<svg class="star8" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="22" y="22" width="56" height="56"/><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)"/><circle cx="50" cy="50" r="13"/></g><circle cx="50" cy="50" r="4" fill="currentColor"/></svg>';
  function fillFinish(box) {
    const F = window.FINISH[session], V = window.FINISH.verse;
    const news = F.news.filter((n) => (progress[n.id] || 0) >= 1);
    box.innerHTML = `
      <div class="fin-star">${STAR}</div>
      <p class="fin-kicker">${session === "s" ? "Morgonens adhkar är klara" : session === "n" ? "Nattens adhkar är klara" : "Kvällens adhkar är klara"}</p>
      <h2 class="fin-title"></h2>
      <p class="fin-ar" lang="ar"></p>
      <p class="fin-sv"></p>
      <div class="orn"><span>✦</span></div>
      <p class="fin-lead"></p>
      <ul class="fin-news"></ul>
      <div class="fin-verse"><p class="ar2" lang="ar"></p><p class="sv2"></p></div>
      <p class="fin-close"></p>
      <div class="fin-btns"><button class="ghost" data-act="review">Visa adhkar igen</button></div>`;
    box.querySelector(".fin-title").textContent = F.title;
    box.querySelector(".fin-ar").textContent = F.ar;
    box.querySelector(".fin-sv").textContent = F.sv;
    box.querySelector(".fin-lead").textContent = F.lead;
    const ul = box.querySelector(".fin-news");
    news.forEach((n) => { const li = document.createElement("li"); const t = document.createElement("span"); setText(t, n.t); const s = document.createElement("small"); s.textContent = n.src; li.appendChild(t); li.appendChild(s); ul.appendChild(li); });
    box.querySelector(".ar2").textContent = V.ar;
    box.querySelector(".sv2").textContent = V.sv;
    box.querySelector(".fin-close").textContent = F.close;
    box.querySelector('[data-act=review]').addEventListener("click", () => {
      if (settings.mode === "focus") { focusIdx = 0; renderFocus("prev"); }
      else document.getElementById("list").scrollIntoView({ behavior: "smooth" });
    });
  }
  function showFinishFocus() {
    stopAll();
    list.innerHTML = "";
    const el = document.createElement("article");
    el.className = "card fcard finish-card";
    list.appendChild(el);
    fillFinish(el);
    updateProgress(false);
    buzz(120); // en lite längre vibration när allt är klart
  }


  // ---------- Innehållsförteckning: alla adhkar, tryck för att gå direkt ----------
  const idxDlg = $("#indexDlg");
  function openIndex() {
    const all = items();
    $("#indexTitle").textContent = session === "s" ? "Morgonens adhkar" : session === "n" ? "Nattens adhkar" : "Kvällens adhkar";
    const done = all.filter((y) => (progress[y.id] || 0) >= y.count).length;
    $("#indexSub").textContent = done + " av " + all.length + " klara · tryck för att gå direkt till en du'a";
    const ol = $("#indexList");
    ol.innerHTML = "";
    all.forEach((x, i) => {
      const li = document.createElement("li");
      const isDone = (progress[x.id] || 0) >= x.count;
      if (isDone) li.classList.add("done");
      if (settings.mode === "focus" && i === focusIdx && !list.querySelector(".finish-card")) li.classList.add("cur");
      const b = document.createElement("button");
      b.innerHTML = '<span class="in"></span><span class="it"></span><span class="ic"></span>';
      b.querySelector(".in").textContent = isDone ? "✓" : i + 1;
      setText(b.querySelector(".it"), x.title);
      b.querySelector(".ic").textContent = x.count === 1 ? "1 gång" : x.count + " gånger";
      b.addEventListener("click", () => jumpTo(i));
      li.appendChild(b);
      ol.appendChild(li);
    });
    idxDlg.showModal ? idxDlg.showModal() : idxDlg.setAttribute("open", "");
    const cur = ol.querySelector(".cur");
    if (cur) cur.scrollIntoView({ block: "center" });
  }
  function closeIndex() { idxDlg.close ? idxDlg.close() : idxDlg.removeAttribute("open"); }
  function jumpTo(i) {
    closeIndex();
    const x = items()[i];
    if (settings.mode === "focus") {
      if (list.querySelector(".finish-card") || i === focusIdx) { focusIdx = i; renderFocus(); }
      else go(i > focusIdx ? 1 : -1, i);
    } else {
      const el = document.getElementById("c-" + x.id);
      if (el) { if (el.classList.contains("done")) el.classList.add("peek"); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  }
  $("#indexBtn").addEventListener("click", openIndex);
  $("#closeIndex").addEventListener("click", closeIndex);
  idxDlg.addEventListener("click", (e) => { if (e.target === idxDlg) closeIndex(); });


  // ---------- Genomgång första gången ----------
  const TOUR = [
    { sel: null, t: "Välkommen till Adhkar", d: "Här gör du dina adhkar på morgonen och kvällen, en du'a i taget. Den här korta genomgången visar hur appen fungerar." },
    { sel: ".tabs", t: "Morgon och kväll", d: "Välj <b>Morgon</b> eller <b>Kväll</b>. Appen väljer rätt själv efter tiden på dygnet. Det finns också en <b>nattflik</b> med adhkar före sömnen – mer om den strax." },
    { sel: ".ftext", t: "Läs och räkna", d: "Här står du'an på arabiska med svensk översättning under. <b>Tryck var som helst på texten</b> för att räkna." },
    { sel: ".counter", t: "Räknaren", d: "Här ser du hur många gånger du har sagt du'an, till exempel <b>1 av 3</b>. Du kan också trycka här för att räkna. När du är klar går appen vidare till nästa du'a av sig själv." },
    { sel: ".markdone", t: "Klar-knappen", d: "Hinner du inte räkna alla gånger, till exempel <b>100 gånger</b>, trycker du på <b>Klar</b>. Då räknas du'an som gjord och du går vidare." },
    { sel: ".play", t: "Lyssna", d: "Tryck på <b>Lyssna</b> för att höra du'an uppläst – bra om du inte kan läsa arabiska eller vill lära dig uttalet." },
    { sel: ".reward", t: "Belöning och kunskap", d: "Tryck på <b>Belöning</b> för att läsa vad Profeten ﷺ sa om du'an och vilken belöning den ger, med källa." },
    { sel: ".fcount", t: "Byt du'a", d: "Använd <b>pilarna</b> eller <b>svep åt sidan</b> för att gå fram och tillbaka mellan ad'iyah." },
    { sel: "#indexBtn", t: "Alla adhkar", d: "Här ser du alla ad'iyah i en lista. Tryck på en för att gå direkt till den." },
    { sel: "#settingsBtn", t: "Inställningar", d: "Just nu är appen i <b>fokusläge</b>: en du'a i taget på hela skärmen. Under inställningar kan du byta till <b>lista</b>. Då ligger alla ad'iyah under varandra och du <b>scrollar</b> neråt som vanligt. Här ändrar du också <b>textstorlek</b> och lägger in <b>påminnelser</b> morgon och kväll." },
    { sel: "#settingsBtn", night: true, t: "Nattfliken", d: "Vill du läsa adhkar innan du somnar kan du slå på en <b>nattflik</b> under <b>Inställningar → Visa nattflik</b>. Där finns bland annat Ayat al-Kursi, de två sista verserna i al-Baqara, Surat al-Mulk och Profetens ﷺ ad'iyah före sömnen – i helt svart, lugnt för ögonen." },
    { sel: null, demo: "themes", t: "Välj ditt tema", d: "Appen har fyra teman. Morgonen är alltid ljus och beige, och temat bestämmer färgen på kvällen. Du väljer tema under <b>inställningar</b>." },
    { sel: null, t: "Nu är du redo", d: "Må Allah underlätta för dig och acceptera din dhikr. 🤍" }
  ];
  var tourEl = null, tourStep = 0, tourWasFinish = false, tourPrevIdx = 0;
  function startTour() {
    if (settings.mode !== "focus") { settings.mode = "focus"; saveSettings(); applySettings(); render(); }
    if (dlg.open) dlg.close();
    if (idxDlg.open) idxDlg.close();
    stopAll();
    // Genomgången behöver en du'a på skärmen (inte avslutningssidan)
    tourWasFinish = !!list.querySelector(".finish-card");
    tourPrevIdx = focusIdx;
    // Visa en vanlig du'a (inte ett scrollkort) så att "tryck på texten för att räkna" stämmer
    const plain = Math.max(0, items().findIndex((y) => !y.scroll));
    const curItem = items()[focusIdx];
    if (tourWasFinish || !list.querySelector(".fcard .counter") || (curItem && curItem.scroll)) { focusIdx = (tourWasFinish || (curItem && curItem.scroll)) ? plain : focusIdx; renderFocus(); }
    const sh = list.querySelector(".sheet"); if (sh) sh.hidden = true;
    tourEl = document.createElement("div");
    tourEl.className = "tour";
    tourEl.setAttribute("role", "dialog");
    tourEl.setAttribute("aria-modal", "true");
    tourEl.innerHTML = `<div class="spot none"></div>
      <div class="bubble" aria-live="polite"><button class="tskip">Hoppa över</button><div class="tic"></div><h3></h3><p></p>
        <div class="tnav"><button class="tback" aria-label="Tillbaka">‹ Tillbaka</button><div class="dots">${TOUR.map(() => "<i></i>").join("")}</div>
          <button class="tnext">Nästa</button></div></div>`;
    document.body.appendChild(tourEl);
    tourEl.querySelector(".tskip").addEventListener("click", endTour);
    tourEl.querySelector(".tback").addEventListener("click", () => { if (tourStep > 0) showStep(tourStep - 1); });
    // svep i genomgången: vänster = nästa, höger = tillbaka
    let tx = null;
    tourEl.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
    tourEl.addEventListener("touchend", (e) => {
      if (tx === null) return;
      const dx = e.changedTouches[0].clientX - tx; tx = null;
      if (dx < -60 && tourStep < TOUR.length - 1) showStep(tourStep + 1);
      else if (dx > 60 && tourStep > 0) showStep(tourStep - 1);
    }, { passive: true });
    tourEl.querySelector(".tnext").addEventListener("click", () => { if (tourStep < TOUR.length - 1) showStep(tourStep + 1); else endTour(); });
    tourEl.addEventListener("click", (e) => { if (e.target === tourEl) e.stopPropagation(); });
    requestAnimationFrame(() => showStep(0));
  }
  // Visa teman ett i taget (kvällsläge, eftersom morgonen är lika i alla teman)
  const THEMES = [["classic", "Klassisk"], ["emerald", "Smaragd"], ["bordeaux", "Bordeaux"], ["grafit", "Grafit"]];
  let demoTimer = null, demoIdx = 0;
  function setDemoTheme(t) {
    ["emerald", "bordeaux", "grafit"].forEach((k) => document.body.classList.toggle("t-" + k, t === k));
    if (tourEl) tourEl.querySelectorAll(".tchips span").forEach((c) => c.classList.toggle("on", c.dataset.t === t));
  }
  function startThemeDemo() {
    stopThemeDemo();
    document.body.classList.add("demo-fade", "evening");
    demoIdx = 0; setDemoTheme(THEMES[0][0]);
    demoTimer = setInterval(() => { demoIdx = (demoIdx + 1) % THEMES.length; setDemoTheme(THEMES[demoIdx][0]); }, 1700);
  }
  function stopThemeDemo() {
    if (!demoTimer && !document.body.classList.contains("demo-fade")) return;
    clearInterval(demoTimer); demoTimer = null;
    document.body.classList.toggle("evening", session !== "s");
    document.body.classList.toggle("night", session === "n");
    applySettings(); // tillbaka till ditt eget tema
    setTimeout(() => document.body.classList.remove("demo-fade"), 700);
  }
  function showStep(i) {
    tourStep = i;
    const st = TOUR[i];
    if (st.demo === "themes") startThemeDemo(); else stopThemeDemo();
    const spot = tourEl.querySelector(".spot"), bub = tourEl.querySelector(".bubble");
    bub.querySelector(".tic").innerHTML = st.sel ? "" : STAR.replace('class="star8"', 'class="star"');
    bub.querySelector("h3").textContent = st.t;
    const p = bub.querySelector("p"); p.innerHTML = st.d.replace(/ﷺ/g, '<span class="saw">ﷺ</span>');
    if (st.night) {
      const nb = document.createElement("button");
      nb.className = "tnight";
      const lab = () => { nb.textContent = settings.nightTab ? "✓ Nattfliken är på" : "Slå på nattfliken nu"; nb.classList.toggle("on", !!settings.nightTab); };
      lab();
      nb.addEventListener("click", (e) => { e.stopPropagation(); settings.nightTab = !settings.nightTab; saveSettings(); applySettings(); lab(); });
      p.appendChild(document.createElement("br")); p.appendChild(nb);
    }
    let chips = bub.querySelector(".tchips");
    if (st.demo === "themes") {
      if (!chips) { chips = document.createElement("div"); chips.className = "tchips"; p.after(chips); }
      chips.innerHTML = THEMES.map(([k, n]) => `<span data-t="${k}">${n}</span>`).join("");
      chips.querySelectorAll("span").forEach((c) => c.classList.toggle("on", c.dataset.t === THEMES[demoIdx][0]));
    } else if (chips) chips.remove();
    tourEl.querySelectorAll(".dots i").forEach((d, k) => d.classList.toggle("on", k === i));
    tourEl.querySelector(".tnext").textContent = i === TOUR.length - 1 ? "Klar" : "Nästa";
    tourEl.querySelector(".tskip").style.visibility = i === TOUR.length - 1 ? "hidden" : "visible";
    tourEl.querySelector(".tback").style.visibility = i === 0 ? "hidden" : "visible";
    const target = st.sel && document.querySelector(st.sel);
    const H = window.innerHeight;
    if (!target) {
      spot.classList.add("none");
      spot.classList.toggle("clear", st.demo === "themes");
      bub.style.top = (st.demo === "themes" ? H - bub.offsetHeight - 16 : Math.max(16, H / 2 - bub.offsetHeight / 2)) + "px";
      return;
    }
    spot.classList.remove("clear");
    spot.classList.remove("none");
    const r = target.getBoundingClientRect(), pad = 6;
    Object.assign(spot.style, { left: (r.left - pad) + "px", top: (r.top - pad) + "px", width: (r.width + pad * 2) + "px", height: (r.height + pad * 2) + "px" });
    const bh = bub.offsetHeight, below = r.bottom + 14, above = r.top - bh - 14;
    let top;
    if (r.height > H * 0.4) top = H - bh - 16; // stort område (texten): lägg rutan längst ner
    else if (below + bh < H - 10) top = below;
    else if (above > 10) top = above;
    else top = Math.max(10, Math.min(H - bh - 10, r.top + r.height / 2 - bh / 2));
    bub.style.top = top + "px";
  }
  function endTour() {
    if (!tourEl) return;
    tourEl.remove(); tourEl = null;
    stopThemeDemo();
    store.set("tourDone", true);
    // tillbaka dit man var
    if (tourWasFinish) showFinishFocus();
    else if (focusIdx !== tourPrevIdx) { focusIdx = tourPrevIdx; renderFocus(); }
  }
  window.addEventListener("resize", () => { if (tourEl) showStep(tourStep); });
  $("#tourBtn").addEventListener("click", () => { dlg.close ? dlg.close() : dlg.removeAttribute("open"); setTimeout(startTour, 250); });


  // ---------- Ljud ----------
  // 1) Riktig inspelning om den finns i audio/ (se audio/audio.js)
  // 2) Annars telefonens arabiska talsyntes som reserv
  let current = null;
  function stopAll() {
    if (current && current.audio) { current.audio.pause(); }
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (current) current.btn.classList.remove("playing"), current.btn.querySelector("span").textContent = "Lyssna";
    current = null;
  }
  function play(el, x) {
    const btn = el.querySelector(".play");
    if (current && current.btn === btn) { stopAll(); return; }
    stopAll();
    const file = AUDIO[x.id] && typeof AUDIO[x.id] === "object" ? AUDIO[x.id][session] : AUDIO[x.id];
    const an = el.querySelector(".anote");
    if (an.textContent) an.hidden = false;
    btn.classList.add("playing");
    btn.querySelector("span").textContent = "Stoppa";
    current = { btn };
    if (file) {
      const a = new Audio("audio/" + file);
      current.audio = a;
      a.onended = stopAll;
      a.onerror = () => { stopAll(); toast("Ljudet kunde inte spelas upp."); };
      a.play().catch(() => { stopAll(); toast("Ljudet kunde inte spelas upp."); });
      return;
    }
    if (!window.speechSynthesis) { stopAll(); toast("Den här webbläsaren kan inte läsa upp text. Prova Chrome, Edge eller Safari."); return; }
    arabicVoice().then((v) => {
      if (!current || current.btn !== btn) return;
      if (!v) { stopAll(); voiceHelp(); return; }
      const u = new SpeechSynthesisUtterance(pick(x.ar).replace(/[﴿﴾۝ۚۗۖ]/g, " "));
      u.voice = v;
      u.lang = v.lang;
      u.rate = 0.8;
      u.onend = stopAll;
      u.onerror = stopAll;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    });
  }

  // Rösterna laddas i efterhand i vissa webbläsare – vänta lite på dem.
  function arabicVoice() {
    const find = () => {
      const vs = speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("ar"));
      // Föredra naturliga/online-röster (t.ex. Microsoft Hamed Online i Edge)
      return vs.find((v) => /natural|online|google/i.test(v.name)) || vs[0] || null;
    };
    const v = find();
    if (v || speechSynthesis.getVoices().length) return Promise.resolve(v);
    return new Promise((res) => {
      const done = () => res(find());
      speechSynthesis.addEventListener("voiceschanged", done, { once: true });
      setTimeout(done, 1500);
    });
  }

  function voiceHelp() {
    const ua = navigator.userAgent;
    let msg;
    if (/iPhone|iPad/.test(ua)) msg = "Ingen arabisk röst hittades. Gå till Inställningar → Hjälpmedel → Uppläst innehåll → Röster → Arabiska och ladda ner en röst.";
    else if (/Android/.test(ua)) msg = "Ingen arabisk röst hittades. Gå till Inställningar → Hjälpmedel → Text till tal och installera arabiska röstdata.";
    else if (/Edg\//.test(ua)) msg = "Ingen arabisk röst hittades. Lägg till Arabiska under Windows Inställningar → Tid och språk → Tal, och starta om Edge.";
    else if (/Windows/.test(ua)) msg = "Ingen arabisk röst hittades. Öppna appen i Microsoft Edge, som har arabiska röster inbyggda, eller lägg till Arabiska under Windows Inställningar → Tid och språk → Tal.";
    else msg = "Ingen arabisk röst hittades på enheten. Lägg till en arabisk röst i systemets talinställningar.";
    toast(msg, 9000);
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();

  // ---------- Påminnelser (.ics-kalenderfil) ----------
  function ics() {
    const pad = (n) => String(n).padStart(2, "0");
    const d = new Date();
    const date = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const ev = (uid, t, title, desc) => {
      const [hh, mm] = t.split(":");
      return [
        "BEGIN:VEVENT",
        "UID:" + uid + "@adhkar-app",
        "DTSTAMP:" + stamp,
        "DTSTART:" + date + "T" + hh + mm + "00",
        "DURATION:PT15M",
        "RRULE:FREQ=DAILY",
        "SUMMARY:" + title,
        "DESCRIPTION:" + desc,
        "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + title, "TRIGGER:PT0M", "END:VALARM",
        "END:VEVENT"
      ].join("\r\n");
    };
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Adhkar//SV", "CALSCALE:GREGORIAN",
      ev("sabah", settings.timeS, "Morgonens adhkar ☀️", "Dags för Adhkar al-Sabah."),
      ev("masa", settings.timeM, "Kvällens adhkar 🌙", "Dags för Adhkar al-Masa."),
      "END:VCALENDAR"].join("\r\n");
  }
  $("#addCal").addEventListener("click", () => {
    const blob = new Blob([ics()], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "adhkar-paminnelser.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("Öppna filen och välj Lägg till i kalendern.");
  });

  // ---------- Händelser ----------
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
    stopAll();
    session = t.dataset.s;
    render();
    window.scrollTo({ top: 0 });
  }));
  const reset = () => { stopAll(); store.set(progKey(), {}); render(); window.scrollTo({ top: 0, behavior: "smooth" }); toast("Räkningen är nollställd."); };
  // Två tryck för att nollställa (undviker att man råkar börja om)
  let armed = 0;
  $("#resetBtn").addEventListener("click", () => {
    if (Date.now() - armed < 3500) { armed = 0; reset(); }
    else { armed = Date.now(); toast("Tryck igen för att börja om från början."); }
  });

  const dlg = $("#settings");
  $("#settingsBtn").addEventListener("click", () => (dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "")));
  $("#closeSettings").addEventListener("click", () => (dlg.close ? dlg.close() : dlg.removeAttribute("open")));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $("#nightTab").addEventListener("change", (e) => {
    settings.nightTab = e.target.checked; saveSettings(); applySettings();
    if (!settings.nightTab && session === "n") { session = (new Date().getHours() >= 3 && new Date().getHours() < 15) ? "s" : "m"; render(); }
  });
  $("#showSv").addEventListener("change", (e) => { settings.showSv = e.target.checked; saveSettings(); applySettings(); });
  $("#showSrc").addEventListener("change", (e) => { settings.showSrc = e.target.checked; saveSettings(); applySettings(); });
  $("#vibrate").addEventListener("change", (e) => { settings.vibrate = e.target.checked; saveSettings(); if (e.target.checked) buzz(60); });
  if (!canVibrate) { const r = $("#vibrate").closest(".row"); if (r) r.hidden = true; }

  $("#timeS").addEventListener("change", (e) => { settings.timeS = e.target.value || "07:00"; saveSettings(); });
  $("#timeM").addEventListener("change", (e) => { settings.timeM = e.target.value || "17:00"; saveSettings(); });
  document.querySelectorAll("#sizeSeg button").forEach((b) => b.addEventListener("click", () => { settings.size = b.dataset.size; saveSettings(); applySettings(); }));
  document.querySelectorAll("#modeSeg button").forEach((b) => b.addEventListener("click", () => { settings.mode = b.dataset.mode; saveSettings(); applySettings(); render(); window.scrollTo({ top: 0 }); }));
  // Piltangenter i fokusläge (dator)
  document.addEventListener("keydown", (e) => {
    if (tourEl) {
      if (e.key === "ArrowRight" && tourStep < TOUR.length - 1) showStep(tourStep + 1);
      if (e.key === "ArrowLeft" && tourStep > 0) showStep(tourStep - 1);
      if (e.key === "Escape") endTour();
      return;
    }
    if (settings.mode !== "focus" || dlg.open || idxDlg.open) return;
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  $("#audioNote").textContent = "Ljud: inspelningar från Hisn al-Muslims officiella ljudsamling (hisnmuslim.com), hämtade via det öppna projektet Islamic-Pro-azkar-API. Inspelningarna läser morgonversionen; på kvällen visas vilka ord som skiljer sig.";

  // Installera-knapp (Android/Chrome)
  let deferred = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; $("#installBtn").hidden = false; });
  $("#installBtn").addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("#installBtn").hidden = true; });

  // Ny dag medan appen är öppen → uppdatera
  let lastDay = today();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && today() !== lastDay) { lastDay = today(); render(); } });

  let tt;
  function toast(msg, ms) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), ms || 3800); }

  // Offline
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    // Kolla efter ny version varje gång appen öppnas; ladda om en gång när den är installerad
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloaded) return;
      reloaded = true;
      location.reload();
    });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
      reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
  }

  applySettings();
  render();
  // Visa genomgången första gången appen öppnas
  if (!store.get("tourDone", false)) setTimeout(startTour, 700);
})();
