// Data Harvesting: everything the demo does. One page, one screen showing at a time, everything remembered in the
// browser (localStorage) so a refresh keeps your balance. Nothing is sent anywhere.
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const P = window.PAY;
  const KEY = "pearl-harvest-demo-1";
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const BANK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></svg>';
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch) document.body.dataset.touch = "";

  // ---- What is remembered
  const fresh = () => ({ step: "signin", via: "", email: "", phone: "", balance: 0, week: 0, words: 0, sessions: 0, sets: 0,
    groups: [], seenHow: false, bank: null, transfers: [], read: [], limitSeen: false,
    seenNews: false, mouthed: 0, prog: {}, pop: "a" });
  let S;
  try { S = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* no storage: the demo still runs, it just forgets on reload */ } };

  // ---- Money, said the way people say it
  const usd = (n) => "$" + n.toFixed(2);
  const bit = (n) => (n < 1 ? "+" + (n * 100).toFixed(1).replace(/\.0$/, "") + "¢" : "+" + usd(n));
  const wordsIn = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const fmt = (n) => n.toLocaleString("en-US");

  // ---- Screens
  const MOODS = { signin: "welcome", video: "cool", phone: "cool", consent: "warm", camera: "light", groups: "light", offer: "gold", ask: "light",
    library: "rest", how: "cool", read: "read", done: "gold", wallet: "light" };
  let shown = "";
  function show(name) {
    if (shown === "read" && name !== "read") stopReading();
    if (shown === "video" && name !== "video") stopLaunch();
    if (shown === "done" && name !== "done") stopCountdown();
    document.querySelectorAll("main > .screen").forEach((s) => (s.hidden = s.id !== "screen-" + name));
    shown = name;
    document.body.dataset.mood = MOODS[name] || "welcome";
    const inside = !["signin", "video", "phone"].includes(name);
    $("money").hidden = !inside; $("get-app").hidden = !inside;
    $("links").hidden = !inside || ["consent", "camera", "groups", "offer", "ask"].includes(name);
    document.querySelectorAll(".links a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.go === name));
    const h = document.querySelector("#screen-" + name + " h1");
    if (h) h.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
    if (name === "library") drawLibrary();
    if (name === "wallet") drawWallet();
    if (name === "video") playLaunch();
  }
  const go = (name) => { location.hash = name; };
  window.addEventListener("hashchange", route);
  function route() {
    const want = location.hash.slice(1);
    const onboard = ["signin", "video", "phone", "consent", "camera", "groups"];
    if (onboard.includes(S.step)) { show(S.step === "groups" ? (want === "offer" || want === "ask" ? want : "groups") : S.step); return; }
    if (want === "read" && !R) { show("library"); return; }
    if (want === "done" && !lastDone) { show("library"); return; }
    show(["library", "wallet", "how", "read", "done", "offer", "ask"].includes(want) ? want : "library");
  }
  const step = (to) => { S.step = to; save(); go(to); };

  document.querySelectorAll("[data-arrow]").forEach((b) => { b.insertAdjacentHTML("beforeend", '<span class="cap" aria-hidden="true">' + ARROW + "</span>"); });
  document.querySelectorAll("[data-go]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    if (["signin", "video", "phone", "consent", "camera", "groups"].includes(S.step)) return;
    go(a.dataset.go);
  }));

  // ---- The launch video, right after sign-in. It starts by itself (with sound if the browser allows, else muted
  // with a "Tap for sound" button), can be skipped, and moves on to the phone step when it ends. The phone step has
  // a quiet "Watch the video again" in its top left. Until the video is out, a 12-second stand-in plays instead.
  let launchT = 0;
  function playLaunch() {
    const v = $("launch-video"), bar = $("launch-bar"), src = P.launchVideo;
    stopLaunch(); bar.style.transition = "none"; bar.style.transform = "scaleX(0)";
    $("launch-stand").hidden = !!src; v.hidden = !src; $("launch-sound").hidden = true;
    if (src) {
      if (v.getAttribute("src") !== src) v.src = src;
      v.currentTime = 0; v.muted = false;
      v.play().catch(() => { v.muted = true; $("launch-sound").hidden = false; v.play().catch(() => {}); });
      return;
    }
    void bar.offsetWidth; bar.style.transition = "transform 12s linear"; bar.style.transform = "scaleX(1)";
    launchT = setTimeout(endLaunch, 12000);
  }
  function stopLaunch() { clearTimeout(launchT); const v = $("launch-video"); if (!v.paused) v.pause(); }
  function endLaunch() { if (S.step === "video") step("phone"); }
  $("launch-video").addEventListener("timeupdate", (e) => { const v = e.target; if (v.duration) $("launch-bar").style.transform = `scaleX(${v.currentTime / v.duration})`; });
  $("launch-video").addEventListener("ended", endLaunch);
  $("launch-sound").addEventListener("click", () => { $("launch-video").muted = false; $("launch-sound").hidden = true; });
  $("launch-skip").addEventListener("click", () => { stopLaunch(); endLaunch(); });
  $("rewatch").addEventListener("click", () => step("video"));

  // ---- The money pill: counts up, bumps, and says what just landed
  let shownMoney = S.balance;
  function drawMoney(added) {
    const from = shownMoney, to = S.balance, t0 = performance.now(), ms = added ? 650 : 0;
    shownMoney = to;
    const tick = (t) => {
      const k = ms ? Math.min(1, (t - t0) / ms) : 1, e = 1 - Math.pow(1 - k, 3);
      $("money-amount").textContent = usd(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    if (added) {
      const m = $("money"); m.classList.remove("bump"); void m.offsetWidth; m.classList.add("bump");
      // While reading, the pay shows beside the picture instead (popEarn), so the pill only counts up.
      const p = $("money-pop"); p.classList.remove("go");
      if (shown !== "read") { p.textContent = bit(added); void p.offsetWidth; p.classList.add("go"); }
    }
  }
  function earn(amount, fromReading) {
    let paid = amount;
    if (fromReading) {
      paid = Math.max(0, Math.min(amount, P.weeklyLimit - S.week));
      S.week = Math.min(P.weeklyLimit, S.week + paid);
      if (S.week >= P.weeklyLimit - 1e-9 && !S.limitSeen) { S.limitSeen = true; setTimeout(() => $("limit-dialog").showModal(), 900); }
    }
    S.balance = Math.round((S.balance + paid) * 10000) / 10000;
    save();
    if (paid > 0) drawMoney(paid);
    return paid;
  }

  // ---- The app, everywhere: the launch video opens in a window; the community link is a stand-in in the demo
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-video]")) { e.preventDefault(); document.querySelectorAll("dialog[open]").forEach((d) => d.close()); $("video-dialog").showModal(); }
    if (e.target.closest("[data-community]")) { e.preventDefault(); toast("In the live site this opens the <b>Founding Members</b> WhatsApp invite."); }
  });

  // ---- Six-digit codes: any six digits go through
  function codeBoxes(holder, done) {
    holder.innerHTML = Array.from({ length: 6 }, (_, i) => `<input inputmode="numeric" aria-label="Digit ${i + 1}"${i ? "" : ' autocomplete="one-time-code"'}>`).join("");
    const boxes = [...holder.querySelectorAll("input")];
    boxes.forEach((b, i) => {
      b.addEventListener("input", () => {
        const d = b.value.replace(/\D/g, "");
        if (d.length > 1) { d.split("").slice(0, 6 - i).forEach((c, j) => (boxes[i + j].value = c)); } else b.value = d;
        const next = boxes.find((x) => !x.value);
        if (next) next.focus(); else { boxes.forEach((x) => (x.disabled = true)); setTimeout(done, 350); }
      });
      b.addEventListener("keydown", (e) => { if (e.key === "Backspace" && !b.value && i) boxes[i - 1].focus(); });
    });
    setTimeout(() => boxes[0].focus(), 50);
  }

  // ---- 1. Sign in
  document.querySelectorAll("[data-signin]").forEach((b) => b.addEventListener("click", () => {
    b.disabled = true; b.lastChild.textContent = "Signing in…";
    setTimeout(() => { S.via = b.dataset.signin; save(); step("video"); b.disabled = false; b.lastChild.textContent = "Continue with " + b.dataset.signin; }, 700);
  }));

  // ---- 2. Phone
  $("phone").addEventListener("input", (e) => {
    const d = e.target.value.replace(/\D/g, "").slice(0, 10);
    e.target.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
  });
  $("phone-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if ($("phone").value.replace(/\D/g, "").length !== 10) { $("phone").focus(); $("phone").animate([{ translate: "-6px" }, { translate: "6px" }, { translate: "0" }], { duration: 240 }); return; }
    S.phone = $("phone").value; save();
    $("phone-to").textContent = "+1 " + S.phone; $("phone-form").hidden = true; $("phone-code-form").hidden = false;
    codeBoxes(document.querySelector('[data-code="phone"]'), () => step("consent"));
  });

  // ---- 3. Consent
  const ticks = [$("agree-adult"), $("agree-record")];
  ticks.forEach((t) => t.addEventListener("change", () => ($("consent-go").disabled = !ticks.every((x) => x.checked))));
  $("consent-go").addEventListener("click", () => step("camera"));

  // ---- 4. The camera, and the face tracker that tells us where the mouth is
  let stream = null, tracker = null, trackerTried = false, mouth = null, trackTimer = 0;
  async function cameraOn() {
    if (stream) return true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" }, audio: false });
    } catch { return false; }
    document.querySelectorAll("video[data-cam]").forEach((v) => { v.srcObject = stream; v.play().catch(() => {}); });
    document.body.dataset.cam = "on";
    loadTracker();
    return true;
  }
  async function loadTracker() {
    if (trackerTried) return; trackerTried = true;
    try {
      const V = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs");
      const files = await V.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
      tracker = await V.FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task", delegate: "GPU" },
        runningMode: "VIDEO", numFaces: 1 });
      track();
    } catch { tracker = null; }
  }
  function visibleVideo() { return [...document.querySelectorAll("video[data-cam]")].find((v) => v.offsetParent && v.readyState >= 2); }
  function track() {
    clearTimeout(trackTimer);
    const v = visibleVideo();
    if (tracker && v) {
      try {
        const got = tracker.detectForVideo(v, performance.now());
        const f = got.faceLandmarks && got.faceLandmarks[0];
        if (f) {
          // 61 and 291 are the corners of the mouth, 13 the upper lip. The picture is mirrored.
          const xs = [61, 291].map((i) => 1 - f[i].x);
          mouth = { right: Math.max(...xs), y: f[13].y, w: v.videoWidth, h: v.videoHeight, at: performance.now() };
        } else mouth = null;
        faceFound(!!f);
      } catch { /* a frame that could not be read */ }
    }
    trackTimer = setTimeout(track, 120);
  }
  let foundOnce = false;
  function faceFound(yes) {
    if (shown !== "camera") return;
    document.querySelector(".face-ring").classList.toggle("found", yes);
    if (yes && !foundOnce) { foundOnce = true; $("camera-said").textContent = "Perfect. We can see you clearly."; $("camera-go").hidden = false; $("camera-on").hidden = true; }
  }
  $("camera-on").addEventListener("click", async () => {
    $("camera-on").disabled = true;
    const ok = await cameraOn();
    $("camera-on").disabled = false;
    if (!ok) { $("camera-said").textContent = "We couldn't open your camera. Allow it in your browser's address bar, then try again."; return; }
    $("camera-said").textContent = "Looking for your face…";
    setTimeout(() => { if (!foundOnce) { $("camera-go").hidden = false; $("camera-on").hidden = true; $("camera-said").textContent = "Camera on. Keep your whole face in the frame."; } }, 4500);
  });
  $("camera-go").addEventListener("click", () => step("groups"));
  $("camera-skip").addEventListener("click", () => step("groups"));

  // ---- 5. Groups, the offer, the questions
  $("groups").innerHTML = window.GROUPS.map((g) => `<button class="group" type="button" aria-pressed="false" data-g="${g.id}"><span class="box">${TICK}</span><span>${g.label}</span></button>`).join("");
  $("groups").addEventListener("click", (e) => {
    const b = e.target.closest(".group"); if (!b) return;
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
    $("groups-go").disabled = !$("groups").querySelector('[aria-pressed="true"]');
  });
  $("groups-none").addEventListener("click", () => { S.groups = []; finishOnboarding(); });
  $("groups-go").addEventListener("click", () => {
    S.groups = [...$("groups").querySelectorAll('[aria-pressed="true"]')].map((b) => b.dataset.g); save();
    const sets = S.groups.length, qs = S.groups.reduce((n, id) => n + window.GROUPS.find((g) => g.id === id).qs.length, 0);
    $("offer-title").innerHTML = `Answer ${qs} short questions for ${usd(sets * P.setPays)}? <small class="offer-words">(${fmt(sets * P.setWords)} words)</small>`;
    go("offer");
  });
  $("offer-no").addEventListener("click", finishOnboarding);
  let A = null; // the questions being answered: [{group, q, opts, last}], and where we are
  $("offer-yes").addEventListener("click", () => {
    const list = [];
    S.groups.forEach((id, gi) => { const g = window.GROUPS.find((x) => x.id === id); g.qs.forEach(([q, opts], qi) => list.push({ g, gi, q, opts, last: qi === g.qs.length - 1 })); });
    A = { list, i: 0 }; go("ask"); askNext();
  });
  function askNext() {
    if (!A) { go("library"); return; }
    const it = A.list[A.i];
    $("ask-set").textContent = `Set ${it.gi + 1} of ${S.groups.length} · ${it.g.label.replace(/ \(.*\)$/, "")}`;
    $("ask-pay").textContent = usd(P.setPays) + " when this set is done";
    $("ask-fill").style.width = (A.i / A.list.length) * 100 + "%";
    $("ask-q").textContent = it.q;
    $("ask-chips").innerHTML = it.opts.map((o) => `<button class="chip" type="button" aria-pressed="false">${o}</button>`).join("");
    $("ask-q").focus({ preventScroll: true });
  }
  $("ask-chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b || !A) return;
    b.setAttribute("aria-pressed", "true");
    $("ask-chips").querySelectorAll(".chip").forEach((c) => (c.disabled = true));
    const it = A.list[A.i];
    setTimeout(() => {
      if (it.last) { S.sets += 1; earn(P.setPays, false); toast(`Set done. <b>+${usd(P.setPays)}</b> is yours.`); }
      A.i += 1;
      if (A.i >= A.list.length) { $("ask-fill").style.width = "100%"; A = null; setTimeout(finishOnboarding, 700); } else askNext();
    }, it.last ? 420 : 260);
  });
  function finishOnboarding() { S.step = "in"; save(); go("library"); }

  // ---- 6. The library
  let shelfOn = "stories";
  document.querySelectorAll("[data-shelf]").forEach((b) => b.addEventListener("click", () => { shelfOn = b.dataset.shelf; drawLibrary(); }));
  // Stories run past chapter 1: the demo carries chapters 1 and 2 of each, and a card opens the next one to read.
  const C2 = window.CHAPTER2 || {};
  function chapterOf(s, n) {
    return n === 2 && C2[s.id] ? { n: 2, chapter: C2[s.id].chapter, text: C2[s.id].text, next: C2[s.id].next } : { n: 1, chapter: s.chapter, text: s.text, next: s.next };
  }
  const has = (s, n) => n === 1 || (n === 2 && !!C2[s.id]);
  const nextChOf = (s) => { const done = S.prog[s.id] || 0; return has(s, done + 1) ? done + 1 : 1; };
  function estimate(words) { return `Earn ${usd(words * P.perWord)}<i class="dot" aria-hidden="true"></i>${Math.max(1, Math.round(words / P.wordsPerMinute))} min`; }
  function drawLibrary() {
    document.querySelector(".switch").dataset.on = shelfOn;
    document.querySelectorAll("[data-shelf]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.shelf === shelfOn)));
    if (shelfOn === "news" && !S.seenNews) { S.seenNews = true; save(); }
    $("tab-news").toggleAttribute("data-new", !S.seenNews);
    $("tab-news").setAttribute("aria-label", S.seenNews ? "News" : "News, new");
    $("lib-hello").textContent = S.sessions ? `${usd(S.balance)} so far. Nice work.` : `You're in${S.sets ? ", and " + usd(S.sets * P.setPays) + " richer already" : ""}.`;
    if (shelfOn === "news") {
      $("shelf").innerHTML = window.NEWS.map((n) => `<button class="card" data-read="news:${n.id}">
        <span class="card-pic"><img src="${n.art}" alt=""></span>
        <span class="card-body"><span class="card-topic">${n.topic}${S.read.includes(n.id) ? " · Read" : ""}</span><span class="card-title">${n.headline}</span>
        <span class="card-pay">${estimate(wordsIn(n.sentences.join(" ")))}</span></span></button>`).join("");
    } else {
      $("shelf").innerHTML = window.STORIES.map((s) => { const n = nextChOf(s), ch = chapterOf(s, n); return `<button class="card" data-read="story:${s.id}:${n}">
        <span class="card-pic"><img src="${s.art}" alt=""></span>
        <span class="card-body"><span class="card-topic">Chapter ${n} of ${s.chapters}${n > 1 ? " · Continue" : ""}</span><span class="card-title">${s.title}</span>
        <span class="card-pay">${estimate(wordsIn(ch.text))}</span></span></button>`; }).join("");
    }
    const all = P.modelSoFar + S.words;
    $("race-said").textContent = `${fmt(all)} of ${fmt(P.modelGoal)} words`;
    $("race-you").textContent = S.words ? `You've added ${fmt(S.words)}.` : "";
    requestAnimationFrame(() => ($("race-fill").style.width = (all / P.modelGoal) * 100 + "%"));
  }
  $("shelf").addEventListener("click", (e) => {
    const c = e.target.closest("[data-read]"); if (!c) return;
    const [kind, id, n] = c.dataset.read.split(":");
    startReading(kind, id, +n || 0);
  });
  $("how-open").addEventListener("click", () => $("howto").showModal());

  // Cards from a story: sentence by sentence, but a line of dialogue stays with its "she said", and a quote is
  // not cut in two unless it runs long.
  function cardsFrom(text) {
    const cards = [];
    for (const para of text.split(/\n\s*\n/)) {
      const p = para.trim().replace(/\s+/g, " "); if (!p) continue;
      let cur = "", inQuote = false;
      for (let i = 0; i < p.length; i++) {
        const ch = p[i]; cur += ch;
        if (ch === "“") inQuote = true;
        if (ch === "”") inQuote = false;
        if (/[.!?]/.test(ch)) {
          let j = i + 1;
          if (p[j] === "”") { cur += "”"; inQuote = false; j++; i++; }
          const rest = p.slice(j);
          const ends = rest === "" || /^ [“A-Z0-9]/.test(rest);
          const tag = /^ [a-z]/.test(rest); // “…?” she asked.
          const abbr = /\b(Mr|Mrs|Ms|Dr|St)\.$/.test(cur);
          if (ends && !tag && !abbr && (!inQuote || wordsIn(cur) > 22)) { cards.push(cur.trim()); cur = ""; }
        }
      }
      if (cur.trim()) cards.push(cur.trim());
    }
    // a card of one or two words leans on its neighbour
    const out = [];
    for (const c of cards) { if (out.length && wordsIn(c) <= 2 && wordsIn(out[out.length - 1]) < 14 && !/[“”]/.test(c)) out[out.length - 1] += " " + c; else out.push(c); }
    return out;
  }

  // ---- 7 and 8. Reading
  let R = null, lastDone = null;
  function startReading(kind, id, n) {
    const it = kind === "news" ? window.NEWS.find((x) => x.id === id) : window.STORIES.find((s) => s.id === id);
    const ch = kind === "story" ? chapterOf(it, n || nextChOf(it)) : null;
    const cards = kind === "news" ? it.sentences.slice() : cardsFrom(ch.text);
    window.PearlPop.reset($("earn-side"));
    R = { kind, id, it, ch, cards, i: 0, streak: 0, paid: new Set(), earned: 0, words: 0, t0: Date.now(), cheered: 0, title: kind === "news" ? it.headline : `${it.title} · Chapter ${ch.n}` };
    if (!S.seenHow) { go("how"); return; }
    beginReading();
  }
  $("how-go").addEventListener("click", () => { S.seenHow = true; save(); if (R) beginReading(); else go("library"); });
  async function beginReading() {
    go("read");
    drawCard();
    cameraOn(); // the reading starts at once; the picture joins when the camera is allowed
  }
  function drawCard() {
    if (!R) return;
    const scr = $("screen-read");
    scr.dataset.state = "idle"; delete scr.dataset.again;
    $("sentence").textContent = R.cards[R.i];
    $("meter-title").textContent = R.title;
    const left = R.cards.length - R.i;
    // Time left at the speed the pay is advertised at (140 words a minute), until the last 15 lines, which count down.
    const wordsLeft = R.cards.slice(R.i).reduce((n, c) => n + wordsIn(c), 0), mins = Math.max(1, Math.round(wordsLeft / P.wordsPerMinute));
    $("meter-left").textContent = left === 1 ? "Last line" : left <= 15 ? `${left} lines left` : `About ${mins} minute${mins === 1 ? "" : "s"} left`;
    $("meter-fill").style.width = (R.i / R.cards.length) * 100 + "%";
    idleStatus();
    $("key").classList.toggle("coach", S.mouthed < 3);
    $("back").toggleAttribute("data-off", R.i === 0);
  }
  function idleStatus() { $("status").textContent = touch ? "Tap the button, then hold it while you mouth" : "Tap Control, then hold it while you mouth"; }
  function stopReading() { holding = false; pending = false; tapUpAt = 0; clearInterval(recClock); clearTimeout(soloTimer); $("key").classList.remove("down", "armed"); }

  let holding = false, holdT0 = 0, recClock = 0;
  // Tap, then hold: the same gesture as the Pearl app (sst/hold.py). A press of 0.3 s or less is a tap; a press that
  // starts within 0.4 s of a tap's release is mouthing. Holding without the tap is for speaking in the app, so here
  // it only gets a reminder.
  const TAP = 300, GAP = 400;
  let pending = false, downAt = 0, tapUpAt = 0, soloTimer = 0, armTimer = 0;
  function keyDown() {
    if (shown !== "read" || !R || holding || pending || document.querySelector("dialog[open]") || $("screen-read").dataset.state !== "idle") return;
    const now = performance.now();
    if (tapUpAt && now - tapUpAt <= GAP) { tapUpAt = 0; clearTimeout(armTimer); $("key").classList.remove("armed"); press(); return; }
    pending = true; downAt = now; $("key").classList.add("down");
    soloTimer = setTimeout(() => {
      if (!pending) return;
      $("status").textContent = touch ? "Tap the button first, then hold it." : "Tap Control first, then hold it. Holding it alone is for speaking.";
      $("key").classList.add("coach");
    }, TAP + 120);
  }
  function keyUp() {
    if (holding) { release(); return; }
    if (!pending) return;
    pending = false; clearTimeout(soloTimer); $("key").classList.remove("down");
    if (performance.now() - downAt > TAP) return;
    tapUpAt = performance.now(); $("key").classList.add("armed"); $("status").textContent = "Now hold it…";
    clearTimeout(armTimer);
    armTimer = setTimeout(() => { if (!holding) { tapUpAt = 0; $("key").classList.remove("armed"); idleStatus(); } }, GAP + 60);
  }
  function press() {
    if (shown !== "read" || !R || holding || $("screen-read").dataset.state !== "idle") return;
    holding = true; holdT0 = performance.now();
    $("screen-read").dataset.state = "rec"; $("key").classList.add("down"); document.body.dataset.mood = "watch";
    $("status").textContent = "Mouthing…";
    $("rec-time").textContent = "0:00";
    recClock = setInterval(() => { const s = Math.floor((performance.now() - holdT0) / 1000); $("rec-time").textContent = `0:${String(s).padStart(2, "0")}`; }, 250);
  }
  function release() {
    if (!holding) return;
    holding = false; clearInterval(recClock); $("key").classList.remove("down"); document.body.dataset.mood = "read";
    const scr = $("screen-read");
    const need = Math.min(1400, 180 * wordsIn(R.cards[R.i]));
    if (performance.now() - holdT0 < Math.max(500, need * 0.35)) {
      scr.dataset.state = "idle"; scr.dataset.again = "";
      $("status").textContent = touch ? "Tap, then keep holding until you've mouthed the whole line" : "Tap, then keep Control held until you've mouthed the whole line";
      return;
    }
    scr.dataset.state = "check"; $("status").textContent = "Got it";
    setTimeout(() => {
      scr.dataset.state = "ok";
      const w = wordsIn(R.cards[R.i]);
      let paid = 0;
      S.mouthed += 1;
      if (!R.paid.has(R.i)) { R.paid.add(R.i); paid = earn(w * P.perWord, true); R.earned += paid; R.words += w; S.words += w; save(); }
      popEarn(paid);
      $("status").textContent = paid ? `${bit(paid)} for ${w} words` : (S.week >= P.weeklyLimit ? "Weekly limit reached, reading unpaid" : "Already paid for this one");
      setTimeout(nextCard, 700);
    }, 320);
  }
  function nextCard() {
    if (!R) return;
    R.i += 1;
    const k = R.i / R.cards.length;
    const due = window.CHEERS.filter(([at]) => k >= at).length;
    if (due > R.cheered && R.i < R.cards.length) { R.cheered = due; cheer(window.CHEERS[due - 1][1]); }
    if (R.i >= R.cards.length) { finishReading(); return; }
    drawCard();
  }
  function cheer(said) { toast(`${said} <b>${usd(R.earned)}</b> so far.`); }
  function toast(html) {
    const c = $("cheer");
    c.innerHTML = html;
    c.hidden = false; c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";
    clearTimeout(cheer.t); cheer.t = setTimeout(() => (c.hidden = true), 3600);
  }
  // The pay for each line lands to the right of the picture, in the treatment picked from the Demo menu.
  function popEarn(paid) {
    const side = $("earn-side");
    if (!paid) { R.streak = 0; window.PearlPop.unpaid(side); return; }
    R.streak = (R.streak || 0) + 1;
    window.PearlPop.play(S.pop || "a", side, bit(paid), { streak: R.streak, total: usd(R.earned) });
  }
  function markPop() { document.querySelectorAll("[data-demo^='pop-']").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.demo === "pop-" + (S.pop || "a")))); }
  markPop();
  function back() {
    if (!R || R.i === 0 || $("screen-read").dataset.state !== "idle") return;
    R.i -= 1; drawCard();
  }
  document.addEventListener("keydown", (e) => {
    if (shown !== "read") return;
    if (e.key === "Control" && !e.repeat) { e.preventDefault(); keyDown(); }
    if ((e.key === "b" || e.key === "B") && !holding) back();
  });
  document.addEventListener("keyup", (e) => { if (e.key === "Control") keyUp(); });
  window.addEventListener("blur", () => { if (holding) release(); else if (pending) { pending = false; clearTimeout(soloTimer); $("key").classList.remove("down"); } });
  $("key").addEventListener("pointerdown", (e) => { e.preventDefault(); $("key").setPointerCapture(e.pointerId); keyDown(); });
  $("key").addEventListener("pointerup", keyUp);
  $("key").addEventListener("pointercancel", keyUp);
  $("key").addEventListener("contextmenu", (e) => e.preventDefault());
  $("back").addEventListener("click", back);
  if (touch) { $("key-name").textContent = "Tap, then hold"; $("key").classList.add("touch"); document.querySelector(".mackey .word").textContent = "tap, hold"; document.querySelector("#back span").textContent = "Got the last one wrong? Tap to go back"; }

  // ---- 9. The end of a session. A story chapter ends on its cliffhanger and leads straight into the next one:
  // one button, already counting down, with the next chapter's pay on it. Everything else steps back.
  let countT = 0, nextUp = null;
  function finishReading() {
    const r = R; R = null;
    S.sessions += 1; if (!S.read.includes(r.id)) S.read.push(r.id);
    if (r.kind === "story") S.prog[r.id] = Math.max(S.prog[r.id] || 0, r.ch.n);
    save();
    lastDone = r;
    go("done");
    const story = r.kind === "story", s = r.it;
    $("done").dataset.kind = r.kind;
    $("done-eyebrow").textContent = story ? `${s.title} · Chapter ${r.ch.n} done` : "Article complete";
    const mins = Math.max(1, Math.round((Date.now() - r.t0) / 60000));
    $("done-stats").innerHTML = `<li><b>${fmt(r.words)}</b><span>words taught</span></li><li><b>${r.paid.size}</b><span>lines mouthed</span></li><li><b>${mins} min</b><span>${usd((r.earned / mins) * 60)} an hour</span></li>`;
    $("done-said").textContent = r.earned ? (story ? `earned in Chapter ${r.ch.n}` : "earned this session") : "this week's pay is used up, thanks for reading anyway";
    celebrate(r.earned);
    $("done-cash-amt").textContent = usd(S.balance);
    $("done-next").hidden = !story;
    $("done-again").innerHTML = (story ? "Pick something else" : "Read another") + '<span class="cap" aria-hidden="true">' + ARROW + "</span>";
    $("done-again").className = "btn " + (story ? "btn-ghost" : "btn-primary");
    if (!story) return;
    const n = r.ch.n + 1, playable = has(s, n);
    nextUp = { s, n, playable };
    $("next-art").src = s.art;
    $("next-series").textContent = `${s.title} · ${r.ch.n} of ${s.chapters} chapters read`;
    $("next-dots").innerHTML = Array.from({ length: s.chapters }, (_, k) => `<i class="${k < r.ch.n ? "on" : k === r.ch.n ? "up" : ""}"></i>`).join("");
    const last = r.cards[r.cards.length - 1];
    $("next-hook").textContent = wordsIn(last) < 10 && r.cards.length > 1 ? r.cards[r.cards.length - 2] + " " + last : last;
    $("next-title").textContent = r.ch.next;
    $("next-pay").innerHTML = playable ? estimate(wordsIn(chapterOf(s, n).text)) : estimate(1000);
    $("next-go-said").textContent = `Read Chapter ${n}`;
    stopCountdown();
    $("next-auto").hidden = !playable;
    if (playable) startCountdown(10);
  }
  function startCountdown(sec) {
    const t0 = performance.now(), ms = sec * 1000, fill = $("next-fill");
    fill.style.transition = "none"; fill.style.transform = "scaleX(0)";
    const tick = () => {
      const left = Math.ceil((ms - (performance.now() - t0)) / 1000);
      if (left <= 0) { startNext(); return; }
      $("next-count").textContent = `Starts in ${left}`;
      countT = setTimeout(tick, 200);
    };
    requestAnimationFrame(() => { fill.style.transition = `transform ${ms}ms linear`; fill.style.transform = "scaleX(1)"; });
    tick();
  }
  function stopCountdown() {
    clearTimeout(countT); countT = 0;
    const fill = $("next-fill"); fill.style.transition = "none"; fill.style.transform = "scaleX(0)";
    $("next-count").textContent = "";
  }
  function startNext() {
    stopCountdown();
    if (!nextUp) return;
    if (!nextUp.playable) { toast("The demo carries the first two chapters of each story."); return; }
    startReading("story", nextUp.s.id, nextUp.n);
  }
  $("next-go").addEventListener("click", startNext);
  $("next-stop").addEventListener("click", () => { stopCountdown(); $("next-auto").hidden = true; });

  // The money counts up, then a band of light sweeps across it and a soft gold glow settles behind (Lucas picked
  // this one, "A · Shine", on Dec 19).
  function celebrate(amount) {
    const el = $("done-money"), stage = $("money-stage");
    clearTimeout(celebrate.t);
    delete stage.dataset.fx; void stage.offsetWidth; stage.dataset.fx = "a";
    el.className = "done-money"; el.setAttribute("aria-label", usd(amount)); void el.offsetWidth;
    countUp(el, amount, 1300);
    celebrate.t = setTimeout(() => el.classList.add("shine"), 1150);
  }
  function countUp(el, to, ms) {
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 4); el.textContent = usd(to * e); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  $("done-again").addEventListener("click", () => go("library"));
  $("done-cash").addEventListener("click", () => go("wallet"));

  // ---- 10. Cash out
  function drawWallet() {
    $("wallet-balance").textContent = usd(S.balance);
    const ready = S.balance >= P.cashOutFrom;
    $("wallet-said").textContent = ready ? "Ready to send to your bank." : S.balance > 0
      ? `Reach ${usd(P.cashOutFrom)} to cash out. That's about ${fmt(Math.ceil((P.cashOutFrom - S.balance) / P.perWord))} more words.`
      : `Cash out from ${usd(P.cashOutFrom)}, about 2,100 words of reading.`;
    $("wallet-progress-bar").hidden = ready;
    $("wallet-fill").style.width = Math.min(100, (S.balance / P.cashOutFrom) * 100) + "%";
    $("cash-go").disabled = !ready;
    $("bank-card").innerHTML = S.bank
      ? `<span class="bank-icon">${BANK}</span><div><b>${S.bank.kind} ••••${S.bank.last4}</b><span>${S.bank.name}</span></div><button class="link" type="button" id="bank-change">Change</button>`
      : `<span class="bank-icon">${BANK}</span><div><b>No bank yet</b><span>Add one to cash out</span></div><button class="btn btn-ghost small" type="button" id="bank-change">Add bank</button>`;
    $("bank-change").addEventListener("click", () => $("bank-dialog").showModal());
    $("history").innerHTML = S.transfers.length
      ? S.transfers.map((t) => `<li><span>${t.date}<br><span class="fine">To ${t.to}</span></span><span class="amt">${usd(t.amt)}</span><span class="st ${t.paid ? "paid" : "pending"}">${t.paid ? "Arrived" : "On its way"}</span></li>`).join("")
      : '<li class="none">Your transfers will show up here.</li>';
  }
  const bankFields = [$("bank-name"), $("bank-routing"), $("bank-account")];
  const bankOk = () => $("bank-name").value.trim().length > 1 && /^\d{9}$/.test($("bank-routing").value) && /^\d{4,17}$/.test($("bank-account").value);
  bankFields.forEach((f) => f.addEventListener("input", () => {
    if (f !== $("bank-name")) f.value = f.value.replace(/\D/g, "");
    $("bank-save").disabled = !bankOk();
  }));
  $("bank-kind").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (!c) return; $("bank-kind").querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c))); });
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  let sendAfterBank = false;
  $("bank-form").addEventListener("submit", (e) => {
    e.preventDefault(); if (!bankOk()) return;
    S.bank = { name: $("bank-name").value.trim(), last4: $("bank-account").value.slice(-4), kind: $("bank-kind").querySelector('[aria-pressed="true"]').dataset.kind };
    save(); bankFields.forEach((f) => (f.value = "")); $("bank-save").disabled = true;
    $("bank-dialog").close(); drawWallet();
    if (sendAfterBank) { sendAfterBank = false; send(); }
  });
  $("cash-go").addEventListener("click", () => { if (!S.bank) { sendAfterBank = true; $("bank-dialog").showModal(); return; } send(); });
  function send() {
    const amt = S.balance; if (amt < P.cashOutFrom) return;
    const d = new Date();
    S.transfers.unshift({ amt, date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }), to: `${S.bank.kind} ••••${S.bank.last4}` });
    S.balance = 0; save();
    drawMoney(0); drawWallet();
    $("sent-amt").textContent = usd(amt);
    const arrive = new Date(d); let add = 2; while (add) { arrive.setDate(arrive.getDate() + 1); if (arrive.getDay() % 6) add--; }
    $("sent-said").textContent = `To your ${S.bank.kind.toLowerCase()} account ending ${S.bank.last4}, by ${arrive.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}.`;
    $("sent-dialog").showModal();
  }

  // ---- The demo menu
  $("demo-tab").addEventListener("click", () => { const m = $("demo-menu"); m.hidden = !m.hidden; $("demo-tab").setAttribute("aria-expanded", String(!m.hidden)); });
  $("demo-menu").addEventListener("click", (e) => {
    const b = e.target.closest("[data-demo]"); if (!b) return;
    $("demo-menu").hidden = true;
    const what = b.dataset.demo;
    if (what === "reset") { try { localStorage.removeItem(KEY); } catch {} location.hash = ""; location.reload(); return; }
    if (what.startsWith("pop-")) { S.pop = what.slice(4); save(); markPop(); toast(`Pay after each line: option ${S.pop.toUpperCase()}.`); }
    if (what === "money") { earn(5, false); if (shown === "wallet") drawWallet(); }
    if (what === "limit") { S.week = P.weeklyLimit - 0.1; S.limitSeen = false; save(); if (shown === "wallet") drawWallet(); }
    if (what === "end" && R && shown === "read") { R.i = Math.max(0, R.cards.length - 2); drawCard(); }
  });

  drawMoney(0);
  route();
})();
