// Interactive charts for the highlighted projects. Data: curves.js. Each chart draws itself once, when it enters the screen.
const Charts = (function () {
  const G = 1e9, M = 1e6, K = 1e3;
  // x: axis (log axes store log10 of the value); panels: stacked plots sharing x; mark: x of the headline result.
  const CFG = {
    rf4: { x: { log: true, ticks: [4, 5, 6, 7, 8], name: { en: "Offset from the carrier", it: "Distanza dalla portante" } }, mark: Math.log10(20 * M),
      panels: [{ ticks: [-160, -140, -120, -100, -80, -60], unit: "dBc/Hz", series: [{ k: "pn", c: 1, en: "Phase noise", it: "Rumore di fase" }], ref: { v: -138, en: "spec −138 dBc/Hz at 20 MHz", it: "specifica −138 dBc/Hz a 20 MHz" } }] },
    rf2: { x: { ticks: [3, 4, 5, 6, 7, 8], unit: "GHz", dec: 2, name: { en: "Frequency", it: "Frequenza" } }, mark: 5,
      panels: [{ ticks: [-40, -20, 0, 20], unit: "dB", series: [{ k: "s21", c: 1, en: "S21", it: "S21" }, { k: "nf", c: 2, en: "NF", it: "NF" }, { k: "s11", c: 3, en: "S11", it: "S11" }] }] },
    rf3: { x: { ticks: [-30, -20, -10, 0, 10], unit: "dBm", dec: 0, name: { en: "Input power", it: "Potenza d’ingresso" } },
      idle: { en: "at 1 dB compression", it: "a 1 dB di compressione" },
      panels: [{ ticks: [0, 10, 20, 30], unit: "%", series: [{ k: "a", c: 1, en: "PAE, class A", it: "PAE, classe A", mark: -7.91 }, { k: "ab", c: 2, en: "PAE, class AB", it: "PAE, classe AB", mark: 1.18 }] }] },
    aicd3: { x: { log: true, ticks: [3, 5, 7, 9, 11], name: { en: "Frequency", it: "Frequenza" } }, mark: 8.1537,
      panels: [{ ticks: [-80, -40, 0, 40, 80], unit: "dB", series: [{ k: "mag", c: 1, en: "Gain", it: "Guadagno" }] },
               { ticks: [-180, -90, 0, 90, 180], unit: "°", series: [{ k: "ph", c: 2, en: "Phase", it: "Fase" }] }] }
  };

  let lang = "it";
  const num = (v, d) => {
    const s = v.toFixed(d).replace(/^-(0(\.0+)?)$/, "$1").replace("-", "−");
    return lang === "it" ? s.replace(".", ",") : s;
  };
  const hz = v => { const f = Math.pow(10, v), [d, u] = f >= G * .9995 ? [G, "GHz"] : f >= M * .9995 ? [M, "MHz"] : [K, "kHz"]; const n = f / d; return num(n, n < 9.95 ? 1 : 0).replace(/[.,]0$/, "") + " " + u; };
  const xText = (c, v) => c.x.log ? hz(v) : num(v, c.x.dec) + " " + c.x.unit;
  const unit = u => (u === "°" || u === "%" ? u : " " + u);
  function at(xs, ys, x) {
    let i = 1;
    while (i < xs.length - 1 && xs[i] < x) i++;
    const t = Math.min(1, Math.max(0, (x - xs[i - 1]) / (xs[i] - xs[i - 1])));
    return ys[i - 1] + t * (ys[i] - ys[i - 1]);
  }

  function html(id) {
    const c = CFG[id];
    const keys = c.panels.flatMap(p => p.series).map(s => `<span class="key"><i class="k${s.c}"></i>${s[lang]} <b data-k="${s.k}"></b></span>`).join("");
    return `<div class="chart" data-chart="${id}"><div class="read"><span class="keys">${keys}</span><span class="rx"></span></div><svg tabindex="0" role="img"></svg><div class="xname">${c.x.name[lang]}</div></div>`;
  }

  function mount(el) {
    const id = el.dataset.chart, c = CFG[id], data = CURVES[id], xs = data.x, svg = el.querySelector("svg");
    const x0 = c.x.ticks[0], x1 = c.x.ticks[c.x.ticks.length - 1], L = 38, R = 10, T = 10, B = 24, GAP = 16;
    let W = 0, X, Ys, cur = null;
    const all = c.panels.flatMap((p, i) => p.series.map(s => ({ ...s, p: i, unit: p.unit })));

    function read(x) {
      cur = x;
      all.forEach(s => {
        const v = at(xs, data[s.k], x === null ? (s.mark ?? c.mark) : x);
        el.querySelector(`[data-k="${s.k}"]`).textContent = num(v, 1) + unit(s.unit);
        const dot = svg.querySelector(`.dot[data-k="${s.k}"]`);
        dot.setAttribute("cx", X(x === null ? (s.mark ?? c.mark) : x)); dot.setAttribute("cy", Ys[s.p](v));
      });
      el.querySelector(".rx").textContent = x === null && c.idle ? c.idle[lang] : xText(c, x === null ? c.mark : x);
      const cross = svg.querySelector(".cross"), cx = X(x === null ? (c.mark ?? x0) : x);
      cross.setAttribute("x1", cx); cross.setAttribute("x2", cx);
      cross.style.opacity = x === null && c.idle ? 0 : 1;
      svg.setAttribute("aria-label", el.querySelector(".read").textContent.replace(/\s+/g, " "));
    }

    function draw() {
      const w = Math.round(svg.clientWidth);
      if (!w || w === W) return;
      W = w;
      const H = svg.clientHeight, n = c.panels.length, ph = (H - T - B - GAP * (n - 1)) / n;
      X = v => L + (v - x0) / (x1 - x0) * (W - L - R);
      Ys = c.panels.map((p, i) => { const a = p.ticks[0], b = p.ticks[p.ticks.length - 1], top = T + i * (ph + GAP); return v => top + ph - (v - a) / (b - a) * ph; });
      let s = "";
      c.panels.forEach((p, i) => {
        p.ticks.forEach(t => { s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${Ys[i](t)}" y2="${Ys[i](t)}"/><text x="${L - 6}" y="${Ys[i](t) + 4}" text-anchor="end">${num(t, 0)}</text>`; });
        if (p.ref) s += `<line class="ref" x1="${L}" x2="${W - R}" y1="${Ys[i](p.ref.v)}" y2="${Ys[i](p.ref.v)}"/><text class="reft" x="${L + 6}" y="${Ys[i](p.ref.v) - 7}">${p.ref[lang]}</text>`;
      });
      const skip = c.x.log && c.x.ticks.length > 4 && W < 440; // narrow screen: every other label
      c.x.ticks.forEach((t, i) => { if (!skip || i % 2 === 0) s += `<text x="${X(t)}" y="${H - 5}" text-anchor="${i === c.x.ticks.length - 1 ? "end" : "middle"}">${c.x.log ? hz(t) : num(t, 0) + (i === c.x.ticks.length - 1 ? " " + c.x.unit : "")}</text>`; });
      s += `<line class="cross" y1="${T}" y2="${H - B}"/>`;
      all.forEach(k => { s += `<path class="ln k${k.c}" pathLength="1" d="${xs.map((x, i) => (i ? "L" : "M") + X(x).toFixed(1) + " " + Ys[k.p](data[k.k][i]).toFixed(1)).join("")}"/>`; });
      all.forEach(k => { s += `<circle class="dot k${k.c}" data-k="${k.k}" r="5"/>`; });
      svg.innerHTML = s;
      read(cur);
    }

    const clamp = v => Math.min(x1, Math.max(x0, v));
    const move = e => {
      const r = svg.getBoundingClientRect(), v = clamp(x0 + (e.clientX - r.left - L) / (W - L - R) * (x1 - x0));
      read(xs.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a));
    };
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerdown", move);
    svg.addEventListener("pointerleave", () => read(null));
    svg.addEventListener("pointercancel", () => read(null));
    svg.addEventListener("blur", () => read(null));
    svg.addEventListener("keydown", e => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!d) return;
      e.preventDefault();
      read(clamp((cur ?? c.mark ?? x0) + d * (x1 - x0) / 40));
    });
    new ResizeObserver(draw).observe(svg);
    draw();
  }

  return { has: id => id in CFG, html, mount, setLang: l => { lang = l; } };
})();
