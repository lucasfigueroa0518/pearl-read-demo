// The pay for each line, celebrated to the right of the picture. Three treatments for Lucas to pick from
// (Dec 19): A pops and bursts, B stacks up under a running total, C counts a streak. Each plays a soft
// two-note chime; in C the chime climbs with the streak.
(function () {
  let ctx;
  function chime(step) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime, base = 880 * Math.pow(2, Math.min(step, 10) / 12);
      [[base, 0], [base * 1.5, 0.07]].forEach(([f, d]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(0.1, t + d + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.4);
        o.connect(g).connect(ctx.destination); o.start(t + d); o.stop(t + d + 0.45);
      });
    } catch (e) { /* no sound is fine */ }
  }
  const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text != null) e.textContent = text; return e; };
  const restart = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };

  // A: the amount springs out, overshoots, and a ring of sparks bursts from it before it floats away.
  function a(side, label) {
    const p = make("span", "pp pp-a", label), burst = make("span", "pp-burst");
    for (let i = 0; i < 18; i++) {
      const s = make("i", "spark");
      s.style.setProperty("--a", i * (360 / 18) + "deg");
      s.style.setProperty("--r", 70 + (i % 3) * 22 + "px");
      s.style.setProperty("--c", i % 2 ? "var(--money)" : "var(--blue)");
      burst.appendChild(s);
    }
    side.append(burst, p);
    burst.style.left = p.offsetWidth / 2 + "px";
    setTimeout(() => { p.remove(); burst.remove(); }, 1500);
  }
  // B: each amount drops onto a pile under a running total for the chapter, which jumps as it lands.
  function b(side, label, st) {
    let box = side.querySelector(".pp-stack");
    if (!box) { box = make("div", "pp-stack"); box.innerHTML = '<p class="pp-total"><b></b><span>this chapter</span></p><div class="pp-pile"></div>'; side.appendChild(box); }
    const pile = box.querySelector(".pp-pile");
    pile.prepend(make("span", "pp pp-b", label));
    [...pile.children].slice(3).forEach((x) => x.remove());
    setTimeout(() => { const t = box.querySelector(".pp-total"); t.querySelector("b").textContent = st.total; restart(t, "bump"); }, 260);
  }
  // C: the amount pops beside a ring that fills one fifth per line; every fifth line in a row gets a bigger pop.
  function c(side, label, st) {
    const big = st.streak % 5 === 0;
    const p = make("span", "pp pp-c" + (big ? " big" : ""), big ? `${label} · ${st.streak} in a row` : label);
    side.appendChild(p);
    let s = side.querySelector(".pp-streak");
    if (!s) { s = make("div", "pp-streak"); s.innerHTML = '<span class="ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="arc" cx="22" cy="22" r="19"/></svg><b></b></span><span class="said">in a row</span>'; side.appendChild(s); }
    s.querySelector("b").textContent = st.streak;
    s.querySelector(".arc").style.strokeDashoffset = 119.4 * (1 - (((st.streak - 1) % 5) + 1) / 5);
    restart(s, "bump"); s.classList.toggle("hot", big);
    setTimeout(() => p.remove(), 1700);
  }
  window.PearlPop = {
    play(kind, side, label, st) { ({ a, b, c }[kind] || a)(side, label, st); if (!this.muted) chime(kind === "c" ? st.streak - 1 : 0); },
    muted: false,
    unpaid(side) { const e = make("span", "pp pp-off", "unpaid"); side.appendChild(e); setTimeout(() => e.remove(), 1500); },
    reset(side) { side.innerHTML = ""; },
  };
})();
