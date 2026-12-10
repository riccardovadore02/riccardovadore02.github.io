(function () {
  const root = document.documentElement;
  root.classList.add("js");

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
  let pdfOk = false; // PDF buttons appear only once the file is found on the site
  if (typeof THESIS_PDF === "string" && THESIS_PDF) {
    fetch(THESIS_PDF, { method: "HEAD" }).then(r => {
      if (!r.ok) return;
      pdfOk = true;
      document.querySelectorAll(".docrow").forEach(el => el.hidden = false);
      render();
    }).catch(() => {});
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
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

  function card(p) {
    const pics = p.imgs.map(i =>
      `<figure><img src="${i.src}" alt="${esc(i[lang])}" loading="lazy"><figcaption>${esc(i[lang])}</figcaption></figure>`).join("");
    const pdf = (p.pdf && pdfOk) ? `<a class="doc" href="${p.pdf}" target="_blank" rel="noopener">${DOC_ICON}${T.pdf[lang]}</a>` : "";
    const btn = pdf + (p.repo ? `<a class="gh" href="${GITHUB_BASE + p.repo}" target="_blank" rel="noopener">${GH_ICON}${T.gh[lang]}</a>` : "");
    return `<article class="card"><div class="pics">${pics}</div><div>
      <h3>${esc(p.title[lang])}</h3>
      <div class="meta"><span class="tag deg">${T[p.degree][lang]}</span><span class="tag">${esc(COURSES[p.course][lang])}</span><span class="tag">${p.year}</span></div>
      <p>${esc(p.desc[lang])}</p>${btn}</div></article>`;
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
    let html = "", last = "";
    for (const p of list) {
      const g = `${T[p.degree][lang]} · ${COURSES[p.course][lang]}`;
      if (g !== last) { html += `<h4 class="group">${esc(g)}</h4>`; last = g; }
      html += card(p);
    }
    $("plist").innerHTML = html;
  }

  function setLang(l) {
    lang = l; root.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l));
    fillSelects(); render();
  }

  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.l)));
  [q, fDeg, fCourse, fYear].forEach(el => el.addEventListener("input", render));
  $("f-reset").addEventListener("click", () => { q.value = ""; fDeg.value = fCourse.value = fYear.value = ""; render(); });

  // Lightbox
  const lb = $("lb"), lbImg = lb.querySelector("img");
  $("plist").addEventListener("click", e => {
    if (e.target.tagName === "IMG") { lbImg.src = e.target.src; lbImg.alt = e.target.alt; lb.classList.add("on"); }
  });
  lb.addEventListener("click", () => lb.classList.remove("on"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });

  // Pages (hash router)
  const pages = [...document.querySelectorAll(".page")].map(p => p.id);
  function show() {
    const id = pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
    document.querySelectorAll(".page").forEach(p => p.hidden = p.id !== id);
    document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", show);
  show();
  const np = document.getElementById("n-proj"); if (np) np.textContent = PROJECTS.length;

  let start = "it";
  try { start = localStorage.getItem("lang") || ((navigator.language || "it").startsWith("it") ? "it" : "en"); } catch (e) {}
  setLang(start);
})();
