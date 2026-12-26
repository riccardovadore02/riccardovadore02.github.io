// Decorations only: the photo as a chip with pads and traces, a receiver chain that feeds it, and one line drawing behind each section.
(function () {
  const NS = "http://www.w3.org/2000/svg", f = n => n.toFixed(1);
  const svg = (cls, box, body) => {
    const el = document.createElementNS(NS, "svg");
    el.setAttribute("class", cls); el.setAttribute("aria-hidden", "true");
    if (box) el.setAttribute("viewBox", box);
    el.innerHTML = body;
    return el;
  };
  const line = (d, i = 0) => `<path pathLength="1" style="--i:${i}" d="${d}"/>`;

  // ---- Receiver chain under the photo: antenna, matching, LNA, mixer with its LO, filter, ADC, then a bus into the bottom pads
  const START = 2.4, LOOP = 7, TRAVEL = LOOP / 2, PULSE = .09; // seconds; the same values are in style.css
  function chain(o) { // o: x (left end), y (axis), bx (ADC left side), by/bh (ADC top and height), bw, u (scale), pads [[path], ...]
    const { x, y, u } = o, set = o.bx - x > 600 ? ["match", "lna", "mix", "lpf"] : o.bx - x > 330 ? ["lna", "mix", "lpf"] : o.bx - x > 150 ? ["lna", "mix", "lpf"] : ["lna", "mix"];
    const step = (o.bx - x) / (set.length + 1), stem = 26 * u;
    let main = `M${f(x)} ${f(y - stem)}V${f(y)}`, len = stem, at = x, blocks = "", extra = "", lo = "", hits = [];
    const go = to => { len += to - at; at = to; main += `H${f(to)}`; };
    const blk = body => { hits.push(len); blocks += `<g class="blk" style="--t:@${hits.length - 1}@">${body}</g>`; };
    set.forEach((k, i) => {
      const c = x + step * (i + 1);
      if (k === "match") {
        const r = 8 * u;
        go(c - 4 * r);
        main += `a${f(r)} ${f(r)} 0 0 1 ${f(2 * r)} 0`.repeat(4); len += 4 * Math.PI * r; at = c + 4 * r;
        const cx = at + 16 * u;
        extra += `M${f(cx)} ${f(y)}v${f(24 * u)}m${f(-12 * u)} 0h${f(24 * u)}m0 ${f(8 * u)}h${f(-24 * u)}m${f(12 * u)} 0v${f(16 * u)}m${f(-11 * u)} 0h${f(22 * u)}m${f(-4 * u)} ${f(6 * u)}h${f(-14 * u)}`;
        return;
      }
      if (k === "lna") { go(c - 24 * u); blk(`<path d="M${f(c - 24 * u)} ${f(y - 27 * u)}L${f(c + 24 * u)} ${f(y)}L${f(c - 24 * u)} ${f(y + 27 * u)}Z"/>`); go(c + 24 * u); }
      if (k === "mix") {
        const r = 21 * u, q = r * .707, ly = y + 62 * u, s = 15 * u;
        go(c - r);
        blk(`<circle cx="${f(c)}" cy="${f(y)}" r="${f(r)}"/><path d="M${f(c - q)} ${f(y - q)}L${f(c + q)} ${f(y + q)}M${f(c - q)} ${f(y + q)}L${f(c + q)} ${f(y - q)}"/>`);
        go(c + r);
        const d = `M${f(c)} ${f(ly - s)}V${f(y + r)}`;
        extra += d; lo += `<path class="lo" pathLength="1" d="${d}"/>`;
        blocks += `<g class="blk" style="animation:none"><circle cx="${f(c)}" cy="${f(ly)}" r="${f(s)}"/><path class="o" d="M${f(c - 8 * u)} ${f(ly)}q${f(4 * u)} ${f(-9 * u)} ${f(8 * u)} 0t${f(8 * u)} 0"/></g>`;
      }
      if (k === "lpf") {
        const w = 29 * u, h = 22 * u;
        go(c - w);
        blk(`<path d="M${f(c - w)} ${f(y - h)}h${f(2 * w)}v${f(2 * h)}h${f(-2 * w)}z"/><path class="o" d="M${f(c - w * .6)} ${f(y - h * .4)}H${f(c)}Q${f(c + w * .3)} ${f(y - h * .4)} ${f(c + w * .55)} ${f(y + h * .5)}"/>`);
        go(c + w);
      }
    });
    go(o.bx);
    const w = o.bw, m = o.bx + w / 2, z = Math.min(9 * u, w / 7);
    blk(`<path d="M${f(o.bx)} ${f(o.by)}h${f(w)}v${f(o.bh)}h${f(-w)}z"/><path class="o" d="M${f(m - 2 * z)} ${f(y + 1.5 * z)}h${f(z)}v${f(-z)}h${f(z)}v${f(-z)}h${f(z)}v${f(-z)}h${f(z)}"/>`);
    const when = s => (START - LOOP + s / len / (1 + PULSE) * TRAVEL).toFixed(2) + "s";
    blocks = blocks.replace(/@(\d+)@/g, (_, i) => when(hits[i]));
    const top = y - stem, a = 17 * u;
    let air = "";
    [3, 2, 1].forEach((k, i) => { const r = (12 + k * 9) * u, q = r * .8, v = r * .6; air += `<path style="--t:${(START - .75 + i * .22).toFixed(2)}s" d="M${f(x - q)} ${f(top - a / 2 - v)}A${f(r)} ${f(r)} 0 0 0 ${f(x - q)} ${f(top - a / 2 + v)}M${f(x + q)} ${f(top - a / 2 - v)}A${f(r)} ${f(r)} 0 0 1 ${f(x + q)} ${f(top - a / 2 + v)}"/>`; });
    const out = o.pads.map((d, i) => `<path class="out" pathLength="1" style="--t:${(START + TRAVEL + .15 + (i * 3 % 5) * .12).toFixed(2)}s" d="${d}"/>`).join("");
    return {
      wire: [main, `M${f(x - a)} ${f(top - a)}H${f(x + a)}L${f(x)} ${f(top)}Z`, extra, ...o.pads].map(d => `<path pathLength="1" d="${d}"/>`).join(""),
      sig: `<path class="run" pathLength="1" d="${main}"/>` + lo + out, blocks, air
    };
  }

  // ---- Photo: pads on the four sides, traces to vias, signals running on some of them
  const home = document.getElementById("home"), die = document.getElementById("die");
  const board = svg("board", "", "");
  home.prepend(board);
  let drawn = "";
  function drawBoard() {
    const h = home.getBoundingClientRect(), r = die.getBoundingClientRect();
    const now = [h.width, h.height, r.left - h.left, r.width].map(Math.round).join();
    if (!r.width || now === drawn) return;
    drawn = now;
    const x0 = r.left - h.left, y0 = r.top - h.top, x1 = x0 + r.width, y1 = y0 + r.height, small = h.width < 700;
    const pad = small ? 7 : 10, pitch = small ? 21 : 27, end = pad + 5;
    const nx = Math.floor((r.width - 20) / pitch), ny = Math.floor((r.height - 20) / pitch);
    const px = i => x0 + r.width / 2 + (i - (nx - 1) / 2) * pitch, py = i => y0 + r.height / 2 + (i - (ny - 1) / 2) * pitch;
    let pads = "", tr = "", sig = "", vias = "", n = 0;
    const sq = (x, y) => { pads += `<rect x="${f(x - pad / 2)}" y="${f(y - pad / 2)}" width="${pad}" height="${pad}"/>`; };
    const trace = (pts, via) => {
      const d = "M" + pts.map(p => f(p[0]) + " " + f(p[1])).join("L");
      tr += line(d, n % 12);
      if (n % 4 === 1) sig += `<path pathLength="1" style="--i:${n % 7}" d="${d}"/>`;
      if (via) { const e = pts[pts.length - 1]; vias += `<circle cx="${f(e[0])}" cy="${f(e[1])}" r="${small ? 2.5 : 3.5}"/>`; }
      n++;
    };
    const room = small ? 26 : Math.min(130, y0 - 6), left = small ? Math.min(74, x0 - 14) : h.width < 1024 ? 62 : 128;
    for (let i = 0; i < nx; i++) {
      const x = px(i), k = i - (nx - 1) / 2;
      sq(x, y0 - end); sq(x, y1 + end);
      const run = room * (.45 + .5 * ((i * 5) % 4) / 3), bend = k * (small ? 1 : 3);
      trace([[x, y0 - end - pad / 2], [x, y0 - end - run * .4], [x + bend, y0 - end - run * .4 - Math.abs(bend)], [x + bend, y0 - end - Math.max(run, run * .4 + Math.abs(bend) + 6)]], true);
    }
    for (let i = 0; i < ny; i++) {
      const y = py(i), up = i < ny / 2, j = up ? i : ny - 1 - i;
      sq(x0 - end, y); sq(x1 + end, y);
      // left: a bus that folds up or down and stops at a row of vias
      const run = left * (.3 + .7 * (j + 1) / Math.ceil(ny / 2)), s = up ? -1 : 1, leg = 10 + (j % 3) * 9;
      trace([[x0 - end - pad / 2, y], [x0 - run + leg, y], [x0 - run, y + s * leg], [x0 - run, y + s * (leg + (small ? 8 : 22))]], true);
      // right: straight to the edge of the screen, with a step
      const st = (i % 2 ? 1 : -1) * 8, mid = x1 + end + 20 + (i * 17) % 50;
      trace([[x1 + end + pad / 2, y], [mid, y], [mid + Math.abs(st), y + st], [Math.max(h.width + 10, mid + 20), y + st]], false);
    }
    // under the photo: the ADC bus on the left pads, the other pads run off the screen on the right
    const cs = document.getElementById("chain").getBoundingClientRect(), box = home.querySelector(".facts").getBoundingClientRect().left - h.left;
    const bot = y1 + end + pad / 2, u = small ? .62 : 1, links = [];
    let c;
    if (small) {
      const k = Math.min(5, nx - 2), bx = px(nx - k) - 12, by = bot + 42;
      for (let i = nx - k; i < nx; i++) links.push(`M${f(px(i))} ${f(by)}V${f(bot)}`);
      for (let i = 0; i < nx - k; i++) trace([[px(i), bot], [px(i), bot + 10 + (i % 2) * 9]], true);
      c = chain({ x: box + 14, y: by + 26, bx, by, bw: px(nx - 1) + 12 - bx, bh: 52, u, pads: links });
    } else {
      const k = Math.ceil(nx * .6), g = 10, y = cs.top - h.top + 82, t0 = y - (k - 1) * g / 2, bw = 58, bx = x0 - 40 - bw, ch = 8;
      for (let i = 0; i < k; i++) { const ly = t0 + i * g; links.push(`M${f(bx + bw)} ${f(ly)}H${f(px(i) - ch)}L${f(px(i))} ${f(ly - ch)}V${f(bot)}`); }
      for (let i = k; i < nx; i++) { const ly = t0 + (nx - 1 - i) * g; trace([[px(i), bot], [px(i), ly - ch], [px(i) + ch, ly], [h.width + 10, ly]], false); }
      c = chain({ x: box + 24, y, bx, by: t0 - 14, bw, bh: (k - 1) * g + 28, u, pads: links });
    }
    board.setAttribute("viewBox", `0 0 ${f(h.width)} ${f(h.height)}`);
    board.innerHTML = `<g class="tr">${tr}</g><g class="wire">${c.wire}</g><g class="sg">${sig}${c.sig}</g><g class="blks">${c.blocks}</g><g class="air">${c.air}</g><g class="via">${vias}</g><g class="pads">${pads}</g>`;
  }
  new ResizeObserver(drawBoard).observe(home);
  drawBoard();

  // Pause button; the signals also stop when the opening is off screen
  const btn = document.getElementById("motion");
  btn.addEventListener("click", () => { btn.dataset.state = home.classList.toggle("still") ? "off" : "on"; });
  if ("IntersectionObserver" in window) new IntersectionObserver(e => home.classList.toggle("away", !e[0].isIntersecting)).observe(home);

  // ---- Section drawings
  function inductor() { // octagonal spiral inductor with its two terminals
    const pt = (r, k) => { const a = Math.PI / 8 + k * Math.PI / 4; return [r * Math.cos(a), r * Math.sin(a)]; };
    let out = "";
    for (let w = 0; w < 3; w++) {
      const p = [];
      for (let k = 2; k <= 2 + 8 * 4; k++) p.push(pt(236 - w * 9 - (k - 2) * 5.2, k));
      out += line("M" + p.map(q => f(q[0]) + " " + f(q[1])).join("L"), w * 2);
    }
    return svg("deco d-ind", "-250 -250 500 500", out + line("M-90.3 218L-92 224V250", 5) + line("M-86.9 209.7L-80 224V250", 5) + line("M-83.4 201.4L-68 224V250", 5));
  }
  function layout() { // interdigitated transistor: fingers, diffusion, guard ring, contacts
    let o = line("M10 10H490V350H10Z") + line("M26 26H474V334H26Z", 1) + line("M60 90H440V270H60Z", 2);
    for (let i = 0; i < 12; i++) {
      const x = 80 + i * 29;
      o += line(`M${x} 66H${x + 9}V294H${x}Z`, 3 + i % 5);
      if (i < 11) for (let c = 0; c < 6; c++) o += line(`M${x + 15} ${104 + c * 27}h8v8h-8z`, 6);
    }
    return svg("deco d-lay", "0 0 500 360", o + line("M80 66V48H408V66", 7));
  }
  function smith() { // Smith chart: circles of constant resistance and reactance
    let o = `<clipPath id="sm"><circle r="240"/></clipPath>` + line("M-240 0a240 240 0 1 0 480 0a240 240 0 1 0-480 0", 0) + line("M-240 0H240", 1), g = "";
    const c = (cx, cy, r, i) => line(`M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`, i);
    [.2, .5, 1, 2, 5].forEach((v, i) => { o += c(240 * v / (1 + v), 0, 240 / (1 + v), i + 1); });
    [.2, .5, 1, 2, 5].forEach((v, i) => { g += c(240, 240 / v, 240 / v, i + 2) + c(240, -240 / v, 240 / v, i + 2); });
    return svg("deco d-smi", "-242 -242 484 484", o + `<g clip-path="url(#sm)">${g}</g>`);
  }
  function bus() { // routed bus ending on vias
    let o = "";
    for (let i = 0; i < 11; i++) {
      const y = 20 + i * 15, x = 150 + i * 15, e = 330 + (i * 37) % 60;
      o += line(`M520 ${y}H${x + 60}L${x} ${y + 60}V${e}`, i % 6) + `<circle cx="${x}" cy="${e + 5}" r="5"/>`;
    }
    return svg("deco d-bus", "0 0 520 420", o);
  }
  function antenna() { // radiated wave fronts
    let o = line("M250 480V250M250 250L196 180M250 250L304 180M196 180H304", 0);
    for (let i = 1; i <= 7; i++) { const r = 60 + i * 34, a = .75; o += line(`M${f(250 + r * Math.cos(a))} ${f(210 - r * Math.sin(a))}A${r} ${r} 0 0 1 ${f(250 + r * Math.cos(a))} ${f(210 + r * Math.sin(a))}M${f(250 - r * Math.cos(a))} ${f(210 - r * Math.sin(a))}A${r} ${r} 0 0 0 ${f(250 - r * Math.cos(a))} ${f(210 + r * Math.sin(a))}`, i); }
    return svg("deco d-ant", "-60 -10 620 490", o);
  }
  const plan = { about: inductor, education: layout, skills: bus, projects: smith, contact: antenna };
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add("drawn"); }
  }), { threshold: .2 }) : null;
  Object.keys(plan).forEach(id => {
    const el = plan[id]();
    document.getElementById(id).prepend(el);
    if (io) io.observe(el); else el.classList.add("drawn");
  });
})();
