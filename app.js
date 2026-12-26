(function () {
  const root = document.documentElement;

  const T = {
    search: { it: "Cerca (es. LNA, Monte Carlo, layout…)", en: "Search (e.g. LNA, Monte Carlo, layout…)" },
    allDeg: { it: "Tutti i corsi di laurea", en: "All degrees" },
    allCourse: { it: "Tutti gli insegnamenti", en: "All courses" },
    allYear: { it: "Tutti gli anni", en: "All years" },
    msc: { it: "Laurea magistrale", en: "M.Sc." },
    bsc: { it: "Laurea triennale", en: "B.Sc." },
    count: { it: n => n === 1 ? "1 progetto" : n + " progetti", en: n => n === 1 ? "1 project" : n + " projects" },
    none: { it: "Nessun progetto corrisponde ai filtri.", en: "No project matches the filters." },
    gh: { it: "Vedi su GitHub", en: "View on GitHub" },
    pdf: { it: "Leggi la tesi (PDF)", en: "Read the thesis (PDF)" }
  };
  const GH_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

  const DOC_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5M9 13h7M9 17h7"/></svg>';
  const $ = id => document.getElementById(id);
  const q = $("q"), fDeg = $("f-degree"), fCourse = $("f-course"), fYear = $("f-year");
  let lang = "it";
  const drawIo = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { drawIo.unobserve(e.target); e.target.classList.add("drawn"); }
  }), { threshold: .35 }) : null;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function fillSelects() {
    const keep = [fDeg.value, fCourse.value, fYear.value];
    fDeg.innerHTML = `<option value="">${T.allDeg[lang]}</option>` +
      ["msc", "bsc"].map(d => `<option value="${d}">${T[d][lang]}</option>`).join("");
    fCourse.innerHTML = `<option value="">${T.allCourse[lang]}</option>` +
      Object.keys(COURSES).map(c => `<option value="${c}">${esc(COURSES[c][lang])}</option>`).join("");
    const years = [...new Set(PROJECTS.map(p => p.year))].sort().reverse();
    fYear.innerHTML = `<option value="">${T.allYear[lang]}</option>` +
      years.map(y => `<option value="${y}">${y}</option>`).join("");
    [fDeg.value, fCourse.value, fYear.value] = keep;
    q.placeholder = T.search[lang];
  }

  function pics(p, max) {
    return p.imgs.slice(0, max).map(i =>
      `<figure><button type="button" class="zoom"><img src="${i.src}" alt="${esc(i[lang])}" loading="lazy"></button><figcaption>${esc(i[lang])}</figcaption></figure>`).join("");
  }
  function links(p) {
    return (p.pdf ? `<a class="doc" href="${p.pdf}" target="_blank" rel="noopener">${DOC_ICON}${T.pdf[lang]}</a>` : "") +
      (p.repo ? `<a class="gh" href="${GITHUB_BASE + p.repo}" target="_blank" rel="noopener">${GH_ICON}${T.gh[lang]}</a>` : "");
  }
  function card(p) {
    return `<article class="card"><div class="pics">${pics(p)}</div><div>
      <h4>${esc(p.title[lang])}</h4>
      <div class="meta"><span class="tag deg">${T[p.degree][lang]}</span><span class="tag">${p.year}</span></div>
      <p>${esc(p.desc[lang])}</p>${links(p)}</div></article>`;
  }

  // First highlighted project = the large one
  function renderFeatured() {
    Charts.setLang(lang);
    $("flist").innerHTML = FEATURED.map((f, n) => {
      const p = PROJECTS.find(x => x.id === f.id), sch = p.imgs[0];
      const pic = Charts.has(p.id) ? Charts.html(p.id) : `<div class="pics">${pics(p, 1)}</div>`;
      return `<article class="feat${n ? "" : " lead1"}">${pic}
        <div class="ft"><h3>${esc(p.title[lang])}</h3>
        <p class="sub1">${esc(COURSES[p.course][lang])}, ${p.year}</p>
        <p>${esc(p.desc[lang])}</p>
        <p class="acts">${links(p)}<button type="button" class="zoom txt" data-src="${sch.src}" data-alt="${esc(sch[lang])}">${esc((f.pic || sch)[lang])}</button></p></div></article>`;
    }).join("");
    document.querySelectorAll("#flist .chart").forEach(el => { Charts.mount(el); if (drawIo) drawIo.observe(el); else el.classList.add("drawn"); });
  }

  function render() {
    const terms = norm(q.value.trim()).split(/\s+/).filter(Boolean);
    const list = PROJECTS.filter(p => {
      if (fDeg.value && p.degree !== fDeg.value) return false;
      if (fCourse.value && p.course !== fCourse.value) return false;
      if (fYear.value && p.year !== fYear.value) return false;
      if (!terms.length) return true;
      const hay = norm([p.title.en, p.title.it, p.desc.en, p.desc.it, p.tags, COURSES[p.course].en, COURSES[p.course].it, p.year].join(" "));
      return terms.every(t => hay.includes(t));
    });
    $("count").textContent = T.count[lang](list.length);
    if (!list.length) { $("plist").innerHTML = `<p class="empty">${T.none[lang]}</p>`; return; }
    const filtering = terms.length || fDeg.value || fCourse.value || fYear.value;
    $("plist").innerHTML = Object.keys(COURSES).map(c => {
      const items = list.filter(p => p.course === c);
      if (!items.length) return "";
      const on = filtering || open.has(c);
      return `<section class="group${on ? " on" : ""}" data-c="${c}">
        <h3><button type="button" aria-expanded="${!!on}" aria-controls="g-${c}"><span class="gt">${esc(COURSES[c][lang])}<small>${esc(items.map(p => p.title[lang]).join(" · "))}</small></span><b>${items.length}</b><i aria-hidden="true"></i></button></h3>
        <div class="gbody" id="g-${c}"><div>${items.map(card).join("")}</div></div></section>`;
    }).join("");
  }

  // Course groups open and close
  const open = new Set();
  function toggle(sec, on) {
    sec.classList.toggle("on", on);
    sec.querySelector("h3 button").setAttribute("aria-expanded", on);
    on ? open.add(sec.dataset.c) : open.delete(sec.dataset.c);
  }
  $("plist").addEventListener("click", e => {
    const b = e.target.closest("h3 button");
    if (b) { const sec = b.closest(".group"); toggle(sec, !sec.classList.contains("on")); }
  });
  const resetFilters = () => { q.value = ""; fDeg.value = fCourse.value = fYear.value = ""; render(); };
  document.querySelectorAll("[data-open]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    resetFilters();
    const sec = document.querySelector(`.group[data-c="${a.dataset.open}"]`);
    toggle(sec, true);
    sec.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }));

  function setLang(l) {
    lang = l; root.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l));
    fillSelects(); renderFeatured(); render(); spy();
  }

  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.l)));
  [q, fDeg, fCourse, fYear].forEach(el => el.addEventListener("input", render));
  $("f-reset").addEventListener("click", resetFilters);

  // Lightbox
  const lb = $("lb"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  let lbFrom = null;
  document.addEventListener("click", e => {
    const z = e.target.closest(".zoom");
    if (!z) return;
    const img = z.querySelector("img");
    lbImg.src = img ? img.src : z.dataset.src; lbImg.alt = lbCap.textContent = img ? img.alt : z.dataset.alt;
    lbFrom = z; lb.classList.add("on"); root.classList.add("lock"); $("lb-close").focus();
  });
  function closeLb() {
    if (!lb.classList.contains("on")) return;
    lb.classList.remove("on"); root.classList.remove("lock");
    if (lbFrom) lbFrom.focus({ preventScroll: true });
  }
  lb.addEventListener("click", e => { if (e.target !== lbImg) closeLb(); });
  lb.addEventListener("keydown", e => { if (e.key === "Tab") e.preventDefault(); }); // one control only

  // Phone menu
  const bar = $("bar"), nav = $("nav"), burger = $("burger");
  function menu(on) { bar.classList.toggle("open", on); burger.setAttribute("aria-expanded", on); }
  burger.addEventListener("click", () => menu(!bar.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("click", e => { if (!bar.contains(e.target)) menu(false); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    closeLb();
    if (bar.classList.contains("open")) { menu(false); burger.focus(); }
  });

  // Scroll: progress line, current section in the menu, back-to-top button
  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...nav.querySelectorAll("a")], ind = nav.querySelector(".ind");
  function spy() {
    const y = window.scrollY, max = root.scrollHeight - innerHeight;
    $("progress").style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    $("top").classList.toggle("on", y > innerHeight * .8);
    let cur = pages[0];
    for (const p of pages) if (p.getBoundingClientRect().top <= innerHeight * .35) cur = p;
    if (max > 0 && y >= max - 2) cur = pages[pages.length - 1];
    let act = null;
    navLinks.forEach(a => {
      if (a.hash === "#" + cur.id) { a.setAttribute("aria-current", "true"); act = a; } else a.removeAttribute("aria-current");
    });
    ind.style.opacity = act ? 1 : 0;
    if (act) { ind.style.width = act.offsetWidth + "px"; ind.style.transform = `translateX(${act.offsetLeft}px)`; }
  }
  let tick = false;
  const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; spy(); }); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  $("n-proj").textContent = PROJECTS.length;

  let start = "it";
  try { start = localStorage.getItem("lang") || ((navigator.language || "it").startsWith("it") ? "it" : "en"); } catch (e) {}
  setLang(start);

  // Entrance animations while scrolling. Without JS, or with reduced motion, everything is simply visible.
  if (!calm && "IntersectionObserver" in window) {
    root.classList.add("anim");
    const countUp = el => {
      const end = +el.textContent, t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add("seen");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("h2, blockquote, .intro, .sub, .how, .hob li, .tl, .tl > li, .srow, .clink, .fact, .feat, .filters, #plist").forEach(el => {
      el.classList.add("rv");
      const i = [...el.parentElement.children].indexOf(el);
      if (el.matches(".how, .hob li, .srow, .clink, .fact, .feat")) el.style.setProperty("--d", (i % 6) * 70 + "ms");
      io.observe(el);
    });
  }
})();
