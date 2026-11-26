/* =====================================================================
   script.js: all the interactive parts of the portfolio.
   Plain JavaScript, no libraries. Each feature is its own block below.
   ===================================================================== */
(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EMAIL = "yawbenarkuu@gmail.com";

  // Safe localStorage helpers (some browsers block storage)
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  // ============================================
  // 1) Toast + clipboard
  // ============================================
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }
  async function copyText(text, label = "Copied") {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (err) { /* ignore */ }
      ta.remove();
    }
    toast(`${label}: ${text}`);
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".copy-btn");
    if (btn) copyText(btn.dataset.copy);
  });

  // ============================================
  // 2) Theme toggle (dark is the default)
  // ============================================
  const root = document.documentElement;
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    store.set("gb-theme", t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#060a16" : "#f4f7fc");
  }
  function toggleTheme() {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }
  $("#themeToggle").addEventListener("click", toggleTheme);

  // ============================================
  // 3) Header, scroll progress, back-to-top
  // ============================================
  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  const toTop = $("#toTop");
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("scrolled", y > 20);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // ============================================
  // 4) Mobile menu
  // ============================================
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.innerHTML = `<svg><use href="#i-${open ? "close" : "menu"}"/></svg>`;
  }
  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // ============================================
  // 5) Active section highlighting (top nav + dot nav)
  // ============================================
  const sections = $$("main section[id]");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      $$(".nav-links a, .dot-nav a").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  // ============================================
  // 6) Typed role line in the hero
  // ============================================
  const roles = ["frontend developer", "backend developer", "UI/UX designer", "LLM security certified", "problem solver"];
  const typedEl = $("#typed");
  if (typedEl && !reduceMotion) {
    let r = 0, i = roles[0].length, deleting = true;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, Math.max(0, i));
      let delay = deleting ? 40 : 85;
      if (!deleting && i >= word.length) { deleting = true; delay = 1800; }
      else if (deleting && i <= 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200); // hold the first role, then start cycling
  }

  // ============================================
  // 7) Hero network canvas (pauses when off-screen)
  // ============================================
  const canvas = $("#heroCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let w, h, dpr, nodes = [], running = true, rafId;
    const mouse = { x: -9999, y: -9999 };
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.6 + .6
      }));
    }
    function draw() {
      const dark = root.getAttribute("data-theme") === "dark";
      const dot = dark ? "rgba(147,197,253,.75)" : "rgba(29,78,216,.55)";
      const line = dark ? "96,165,250" : "29,78,216";
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (!reduceMotion) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
          const dx = n.x - mouse.x, dy = n.y - mouse.y, dist = Math.hypot(dx, dy);
          if (dist < 120) { n.x += dx / dist * .8; n.y += dy / dist * .8; }
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fillStyle = dot; ctx.fill();
      }
      for (let a = 0; a < nodes.length; a++) {
        for (let b = a + 1; b < nodes.length; b++) {
          const dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            ctx.strokeStyle = `rgba(${line},${(1 - Math.sqrt(d2) / 130) * (dark ? .28 : .18)})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
          }
        }
      }
      if (running && !reduceMotion) rafId = requestAnimationFrame(draw);
    }
    resize(); draw();
    window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
    canvas.parentElement.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect(); mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([entry]) => {
      const was = running; running = entry.isIntersecting;
      if (running && !was && !reduceMotion) { cancelAnimationFrame(rafId); draw(); }
    }).observe(canvas);
    // Redraw once on theme change when motion is reduced
    $("#themeToggle").addEventListener("click", () => { if (reduceMotion) draw(); });
  }

  // ============================================
  // 8) Reveal-on-scroll + number counters
  // ============================================
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); revealer.unobserve(entry.target); }
    });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  function observeReveals(scope = document) { $$(".reveal:not(.in)", scope).forEach((el) => revealer.observe(el)); }
  observeReveals();

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const counter = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animateCount(entry.target); counter.unobserve(entry.target); }
    });
  }, { threshold: .6 });
  $$(".count").forEach((el) => counter.observe(el));

  // ============================================
  // 9) Flip cards (tap to flip on touch screens)
  // ============================================
  $$(".flip-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
  });

  // ============================================
  // 10) About tabs (arrow keys supported)
  // ============================================
  const tabs = $$('#aboutTabs [role="tab"]');
  function selectTab(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      selectTab(next); next.focus();
    });
  });

  // ============================================
  // 11) Modal manager (Esc to close, focus returns)
  // ============================================
  let lastFocus = null;
  const openModals = [];
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m || !m.hidden) return;
    if (!openModals.length) lastFocus = document.activeElement;
    m.hidden = false;
    openModals.push(m);
    document.body.classList.add("modal-open");
    const focusable = m.querySelector("input, button.btn, [tabindex='0'], .modal-close");
    setTimeout(() => focusable && focusable.focus(), 30);
    m.dispatchEvent(new CustomEvent("modal:open"));
  }
  function closeModal(m) {
    m = m || openModals[openModals.length - 1];
    if (!m) return;
    m.hidden = true;
    openModals.splice(openModals.indexOf(m), 1);
    m.dispatchEvent(new CustomEvent("modal:close"));
    if (!openModals.length) {
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
  }
  document.addEventListener("click", (e) => {
    const closer = e.target.closest("[data-close]");
    if (closer) closeModal(closer.closest(".modal"));
    const opener = e.target.closest("[data-open]");
    if (opener) { e.preventDefault(); openModal(opener.dataset.open); }
  });
  // Simple focus trap
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !openModals.length) return;
    const m = openModals[openModals.length - 1];
    const items = $$("a[href], button:not([disabled]), input, select, textarea, [tabindex='0']", m).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // ============================================
  // 12) Projects: render, filter, show more, case-study modal
  // ============================================
  const grid = $("#projectGrid");
  const showMoreBtn = $("#showMore");
  const INITIAL = 6;
  let currentFilter = "all", expanded = false;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const statusClass = (s) => (s === "Live" ? "live" : s === "In progress" ? "progress" : "");

  function coverHTML(p, cls = "pc-cover") {
    if (p.image) {
      return `<div class="${cls} has-image"><img src="${p.image}" alt="${esc(p.title)} logo" loading="lazy" /></div>`;
    }
    return `<div class="${cls}" style="background:${p.gradient}"><svg class="pc-icon" aria-hidden="true"><use href="#i-${p.icon}"/></svg><span class="pc-code">./${p.id}</span></div>`;
  }

  function cardHTML(p) {
    const links = [
      `<button class="btn btn-primary btn-sm" data-project="${p.id}">Case study <svg><use href="#i-arrow"/></svg></button>`,
      p.repo ? `<a class="btn btn-ghost btn-sm" href="${p.repo}" target="_blank" rel="noopener"><svg><use href="#i-github"/></svg> Code</a>` : "",
      p.live ? `<a class="btn btn-ghost btn-sm" href="${p.live}" target="_blank" rel="noopener"><svg><use href="#i-external"/></svg> Live</a>` : ""
    ].join("");
    return `
      <article class="project-card" data-cats="${p.cats.join(" ")}">
        <div style="position:relative">
          ${coverHTML(p)}
          <span class="pc-status ${statusClass(p.status)}">${esc(p.status)}</span>
        </div>
        <div class="pc-body">
          <p class="pc-context">${esc(p.context)} · ${p.year}</p>
          <h3>${esc(p.title)}</h3>
          <p class="pc-tagline">${esc(p.tagline)}</p>
          <ul class="pc-stack">${p.stack.slice(0, 4).map((s) => `<li>${esc(s)}</li>`).join("")}${p.stack.length > 4 ? `<li>+${p.stack.length - 4}</li>` : ""}</ul>
          <div class="pc-actions">${links}</div>
        </div>
      </article>`;
  }

  function renderProjects() {
    if (typeof PROJECTS === "undefined") return;
    const list = PROJECTS.filter((p) => currentFilter === "all" || p.cats.includes(currentFilter));
    // Featured first, then newest
    list.sort((a, b) => (b.featured - a.featured) || (b.year - a.year));
    grid.innerHTML = list.map(cardHTML).join("") || `<p class="muted center">Nothing here yet.</p>`;
    const cards = $$(".project-card", grid);
    cards.forEach((c, i) => {
      c.style.animationDelay = `${Math.min(i, 8) * 60}ms`;
      if (!expanded && currentFilter === "all" && i >= INITIAL) c.classList.add("is-hidden");
    });
    showMoreBtn.hidden = expanded || currentFilter !== "all" || cards.length <= INITIAL;
  }

  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
      currentFilter = btn.dataset.filter;
      renderProjects();
    });
  });
  showMoreBtn.addEventListener("click", () => { expanded = true; renderProjects(); });

  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    $("#pmContent").innerHTML = `
      ${coverHTML(p, "pm-cover")}
      <div class="pm-body">
        <p class="pc-context">${esc(p.context)} · ${p.year} · ${esc(p.status)}</p>
        <h3 id="pmTitle">${esc(p.title)}</h3>
        <p class="muted">${esc(p.tagline)}</p>
        <p class="pm-role"><svg><use href="#i-users"/></svg> My role: ${esc(p.role)}</p>
        <h4>Highlights</h4>
        <ul class="check-list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        <h4>Stack</h4>
        <ul class="chips chips-sm">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <div class="pm-actions">
          ${p.repo ? `<a class="btn btn-primary" href="${p.repo}" target="_blank" rel="noopener"><svg><use href="#i-github"/></svg> View the code</a>` : `<span class="muted">Code is private for now. Ask me for a walkthrough.</span>`}
          ${p.live ? `<a class="btn btn-ghost" href="${p.live}" target="_blank" rel="noopener"><svg><use href="#i-external"/></svg> Live demo</a>` : ""}
        </div>
      </div>`;
    openModal("projectModal");
  }
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-project]");
    if (b) openProject(b.dataset.project);
  });
  renderProjects();

  // ============================================
  // 13) Fresh from GitHub (public API, falls back to a saved list)
  // ============================================
  const LANG_COLORS = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", HTML: "#e34c26", CSS: "#663399", Java: "#b07219", Dart: "#00B4AB", Batchfile: "#C1F12E", Smarty: "#f0c040", Shell: "#89e051" };
  const ghList = $("#ghList"), ghNote = $("#ghNote");
  function timeAgo(iso) {
    const days = Math.floor((Date.now() - new Date(iso)) / 864e5);
    if (days < 1) return "today";
    if (days < 30) return `${days}d ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
  }
  function repoHTML(r) {
    const lang = r.language ? `<span><i class="lang-dot" style="background:${LANG_COLORS[r.language] || "#8b949e"}"></i>${esc(r.language)}</span>` : "";
    const stars = r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : "";
    const when = r.pushed_at ? `<span>${timeAgo(r.pushed_at)}</span>` : "";
    return `<a class="gh-repo" href="https://github.com/Gabby-Css/${encodeURIComponent(r.name)}" target="_blank" rel="noopener">
      <strong>${esc(r.name)}</strong>
      <span class="desc">${esc(r.description || "No description yet.")}</span>
      <span class="gh-meta">${lang}${stars}${when}</span>
    </a>`;
  }
  // Friendly descriptions for repos that don't have one on GitHub yet
  const REPO_NOTES = {
    "Ai-studio-and-content-creation-kit": "AI video-production toolkit: editing guides, motion compositions, a clipper and transcription helpers."
  };
  if (typeof PROJECTS !== "undefined") {
    PROJECTS.forEach((p) => { if (p.repo) REPO_NOTES[p.repo.split("/").pop()] = p.tagline; });
  }
  function renderRepos(repos, note) {
    repos = repos
      .map((r) => ({ ...r, description: r.description || REPO_NOTES[r.name] || "" }))
      .filter((r) => r.description);
    ghList.innerHTML = repos.slice(0, 6).map(repoHTML).join("");
    ghNote.textContent = note;
  }
  const ghObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    ghObserver.disconnect();
    fetch("https://api.github.com/users/Gabby-Css/repos?sort=pushed&per_page=40", { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((repos) => {
        const own = repos.filter((r) => !r.fork && r.name !== "Gabby-Css");
        renderRepos(own, `Live from the GitHub API · ${repos.length} public repositories`);
        const rc = $("#repoCount");
        if (rc && repos.length >= 20) { rc.dataset.target = repos.length; rc.textContent = repos.length; }
      })
      .catch(() => renderRepos(typeof GITHUB_FALLBACK !== "undefined" ? GITHUB_FALLBACK : [], "Showing a saved snapshot (GitHub API unavailable right now)."));
  }, { rootMargin: "200px" });
  ghObserver.observe($(".gh-block"));

  // ============================================
  // 14) Certificate lightbox
  // ============================================
  $$(".cert-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = $("#cmImg");
      img.src = btn.dataset.cert;
      img.alt = btn.querySelector("img").alt;
      $("#cmTitle").textContent = btn.dataset.title;
      openModal("certModal");
    });
  });

  // ============================================
  // 15) Contact form: validates, then opens the visitor's email app
  // ============================================
  const form = $("#contactForm");
  const formError = $("#formError");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const topic = $("#topic").value;
    const message = $("#message").value.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $("#name").setAttribute("aria-invalid", String(!name));
    $("#email").setAttribute("aria-invalid", String(!okEmail));
    $("#message").setAttribute("aria-invalid", String(!message));
    if (!name || !okEmail || !message) {
      formError.textContent = !name ? "Please add your name." : !okEmail ? "Please enter a valid email address." : "Please write a short message.";
      return;
    }
    formError.textContent = "";
    const subject = `${topic}: from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Opening your email app…");
  });

  // ============================================
  // 16) Command palette (Ctrl/Cmd + K)
  // ============================================
  const goto = (id) => () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); };
  const openUrl = (u) => () => window.open(u, "_blank", "noopener");
  const COMMANDS = [
    { label: "About", group: "Go to", icon: "users", run: goto("about") },
    { label: "Skills", group: "Go to", icon: "code", run: goto("skills") },
    { label: "Projects", group: "Go to", icon: "layout", run: goto("projects") },
    { label: "Experience", group: "Go to", icon: "briefcase", run: goto("experience") },
    { label: "Certifications", group: "Go to", icon: "award", run: goto("certifications") },
    { label: "Hackathons & events", group: "Go to", icon: "trophy", run: goto("arena") },
    { label: "Education", group: "Go to", icon: "cap", run: goto("education") },
    { label: "Contact", group: "Go to", icon: "mail", run: goto("contact") },
    { label: "Download CV (PDF)", group: "Action", icon: "download", run: () => { const a = document.createElement("a"); a.href = "assets/Gabriel_Benarkuu_CV.pdf"; a.download = ""; a.click(); } },
    { label: "Open printable resume", group: "Action", icon: "file", run: () => { window.location.href = "resume.html"; } },
    { label: "Copy email address", group: "Action", icon: "copy", run: () => copyText(EMAIL) },
    { label: "Toggle light / dark theme", group: "Action", icon: "sun", run: toggleTheme },
    { label: "Open terminal", group: "Fun", icon: "terminal", run: () => openModal("terminal") },
    { label: "Play Bug Hunt", group: "Fun", icon: "game", run: () => openModal("game") },
    { label: "GitHub profile", group: "Link", icon: "github", run: openUrl("https://github.com/Gabby-Css") },
    { label: "LinkedIn", group: "Link", icon: "linkedin", run: openUrl("https://www.linkedin.com/in/yawbenarkuu-12b238348/") },
    { label: "X (Twitter)", group: "Link", icon: "x", run: openUrl("https://x.com/gabbytog") },
    { label: "Instagram", group: "Link", icon: "instagram", run: openUrl("https://www.instagram.com/lilgabby_yb/") },
    { label: "Snapchat", group: "Link", icon: "snapchat", run: openUrl("https://www.snapchat.com/add/lilgabby_yb") }
  ];
  if (typeof PROJECTS !== "undefined") {
    PROJECTS.forEach((p) => COMMANDS.push({ label: p.title, group: "Project", icon: p.icon || "code", run: () => openProject(p.id) }));
  }
  const pInput = $("#paletteInput"), pList = $("#paletteList");
  let pResults = [], pIndex = 0;
  function renderPalette() {
    const q = pInput.value.trim().toLowerCase();
    pResults = COMMANDS.filter((c) => !q || c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
    pIndex = Math.min(pIndex, Math.max(0, pResults.length - 1));
    pList.innerHTML = pResults.length
      ? pResults.map((c, i) => `<li role="option" id="pal-${i}" data-i="${i}" aria-selected="${i === pIndex}"><span class="p-ico"><svg><use href="#i-${c.icon}"/></svg></span><span class="p-label">${esc(c.label)}</span><span class="p-group">${c.group}</span></li>`).join("")
      : `<li class="palette-empty">No matches. Try “projects” or “cv”.</li>`;
    pInput.setAttribute("aria-activedescendant", pResults.length ? `pal-${pIndex}` : "");
    const sel = pList.querySelector('[aria-selected="true"]');
    if (sel) sel.scrollIntoView({ block: "nearest" });
  }
  function runPalette(i) {
    const c = pResults[i];
    if (!c) return;
    closeModal($("#palette"));
    setTimeout(c.run, 60);
  }
  pInput.addEventListener("input", () => { pIndex = 0; renderPalette(); });
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); pIndex = (pIndex + 1) % Math.max(1, pResults.length); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); pIndex = (pIndex - 1 + pResults.length) % Math.max(1, pResults.length); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(pIndex); }
  });
  pList.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"); if (li) runPalette(+li.dataset.i); });
  pList.addEventListener("mousemove", (e) => {
    const li = e.target.closest("[data-i]");
    if (li && +li.dataset.i !== pIndex) { pIndex = +li.dataset.i; renderPalette(); }
  });
  $("#palette").addEventListener("modal:open", () => { pInput.value = ""; pIndex = 0; renderPalette(); });
  $("#paletteBtn").addEventListener("click", () => openModal("palette"));

  // ============================================
  // 17) Terminal easter egg
  // ============================================
  const tOut = $("#termOut"), tInput = $("#termInput"), tBody = $("#termBody");
  const history = []; let hIndex = 0;
  function print(html, cls = "") {
    const div = document.createElement("div");
    div.className = "t-out " + cls;
    div.innerHTML = html;
    tOut.appendChild(div);
    tBody.scrollTop = tBody.scrollHeight;
  }
  const projectLines = () => (typeof PROJECTS === "undefined" ? "" : PROJECTS.map((p) => `  <span class="t-accent">${p.id.padEnd(17)}</span>${esc(p.tagline)}`).join("\n"));
  const TERM = {
    help: () => `Available commands:
  <span class="t-accent">whoami</span>       who is this guy?
  <span class="t-accent">about</span>        short bio
  <span class="t-accent">skills</span>       tech stack
  <span class="t-accent">projects</span>     list projects  (try: <span class="t-gold">open pulse</span>)
  <span class="t-accent">experience</span>   work history
  <span class="t-accent">certs</span>        certifications
  <span class="t-accent">contact</span>      how to reach me
  <span class="t-accent">cv</span>           download my CV
  <span class="t-accent">github</span>       open GitHub
  <span class="t-accent">theme</span>        toggle light/dark
  <span class="t-accent">game</span>         play Bug Hunt
  <span class="t-accent">clear</span>        clear the screen
  <span class="t-accent">exit</span>         close the terminal
  <span class="t-muted">psst… there may be a sudo command hidden in here.</span>`,
    whoami: () => `<span class="t-gold">Gabriel Benarkuu</span> (a.k.a. Lilgabby)
Frontend & backend developer · UI/UX designer · CS @ KNUST · CLLMSP`,
    about: () => `Third-year Computer Science student at KNUST, Kumasi.
I design screens in Figma, build them in React, and write the APIs behind them.
2026: NOLAP frontend internship, BeTechified backend course, CLLMSP exam,
      and the volunteer tech team at NASA Space Apps.
Also did field data collection with MIHOSO International Foundation.`,
    skills: () => `<span class="t-accent">languages</span>  JavaScript TypeScript Python Java C++ Dart SQL x86-Assembly
<span class="t-accent">frontend</span>   React Vite HTML CSS Flutter React-Native Expo
<span class="t-accent">backend</span>    Node.js Express Spring-Boot REST JWT bcrypt
<span class="t-accent">data</span>       PostgreSQL SQLite Firebase
<span class="t-accent">design</span>     Figma wireframes prototypes user-flows graphic-design
<span class="t-accent">tools</span>      Git Docker Linux nginx`,
    projects: () => projectLines() + `\n<span class="t-muted">Type "open &lt;name&gt;" for the case study.</span>`,
    ls: () => `about.txt  skills.json  projects/  certs/  cv.pdf  secrets.env <span class="t-muted">(nice try)</span>`,
    experience: () => `<span class="t-gold">2026</span>  Frontend Development Intern · NOLAP Technologies
<span class="t-gold">2026</span>  Backend Development Trainee · BeTechified
<span class="t-gold">2026</span>  Technical Team Volunteer · NASA Space Apps Challenge
<span class="t-gold">2026</span>  Social Media Team Volunteer · CCOD OD Summit
<span class="t-gold">2026</span>  Auth Service Developer · CODEQUEST (Group 110)
<span class="t-gold">Bono</span>  Field Data Collector · MIHOSO International Foundation
<span class="t-gold">2025</span>  Bootcamp · Code The Vacation with Mortoti`,
    certs: () => `✔ Certified LLM Security Professional (CLLMSP) · Red Team Leaders · Aug 2026
✔ Vacation Internship 2026: Frontend Development · NOLAP Technologies
✔ Foundational Course in Backend Development · BeTechified · Oct 2026
✔ Full Stack Developer Internship · CareerGhana · Oct 2026
✔ AI 150: Fundamentals of Responsible AI for All · KNUST · 2026 <span class="t-muted">(course)</span>`,
    contact: () => `email     <a href="mailto:${EMAIL}">${EMAIL}</a>
phone     +233 20 322 5160
linkedin  <a href="https://www.linkedin.com/in/yawbenarkuu-12b238348/" target="_blank" rel="noopener">yawbenarkuu</a>
github    <a href="https://github.com/Gabby-Css" target="_blank" rel="noopener">Gabby-Css</a>
instagram <a href="https://www.instagram.com/lilgabby_yb/" target="_blank" rel="noopener">lilgabby_yb</a>
snapchat  <a href="https://www.snapchat.com/add/lilgabby_yb" target="_blank" rel="noopener">lilgabby_yb</a>`,
    cv: () => { const a = document.createElement("a"); a.href = "assets/Gabriel_Benarkuu_CV.pdf"; a.download = ""; a.click(); return "Downloading CV…"; },
    github: () => { window.open("https://github.com/Gabby-Css", "_blank", "noopener"); return "Opening github.com/Gabby-Css…"; },
    theme: () => { toggleTheme(); return `Theme set to ${root.getAttribute("data-theme")}.`; },
    game: () => { closeModal($("#terminal")); setTimeout(() => openModal("game"), 80); return ""; },
    date: () => new Date().toString(),
    echo: (args) => esc(args.join(" ")),
    clear: () => { tOut.innerHTML = ""; return null; },
    exit: () => { closeModal($("#terminal")); return null; },
    sudo: (args) => {
      if (args.join(" ") === "hire-gabriel" || args.join(" ") === "hire gabriel") {
        setTimeout(() => { closeModal($("#terminal")); goto("contact")(); }, 1400);
        return `<span class="t-gold">[sudo] password for recruiter:</span> ********
<span class="t-accent">✔ Permission granted.</span> Great choice. Taking you to the contact form…`;
      }
      return `<span class="t-err">Permission denied.</span> Hint: sudo hire-gabriel`;
    },
    open: (args) => {
      const p = typeof PROJECTS !== "undefined" && PROJECTS.find((x) => x.id === (args[0] || "").toLowerCase());
      if (!p) return `<span class="t-err">No project called "${esc(args[0] || "")}".</span> Type "projects" to see the list.`;
      closeModal($("#terminal")); setTimeout(() => openProject(p.id), 80); return "";
    }
  };
  TERM.cat = (args) => (args[0] === "about.txt" ? TERM.about() : args[0] === "secrets.env" ? `<span class="t-err">Nope. Secrets stay out of the repo. 🔒</span>` : `<span class="t-err">cat: ${esc(args[0] || "")}: No such file</span>`);
  TERM.resume = () => { window.location.href = "resume.html"; return "Opening resume…"; };
  TERM.hire = () => TERM.sudo(["hire-gabriel"]);

  $("#termForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = tInput.value.trim();
    tInput.value = "";
    print(`<span class="t-user">gabriel@portfolio</span>:<span class="t-path">~</span>$ <span class="t-cmd">${esc(raw)}</span>`);
    if (!raw) return;
    history.push(raw); hIndex = history.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const fn = TERM[cmd.toLowerCase()];
    const out = fn ? fn(args) : `<span class="t-err">command not found: ${esc(cmd)}</span>. Type <span class="t-accent">help</span>.`;
    if (out) print(out);
  });
  tInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) { e.preventDefault(); hIndex = Math.max(0, hIndex - 1); tInput.value = history[hIndex]; }
    else if (e.key === "ArrowDown" && history.length) { e.preventDefault(); hIndex = Math.min(history.length, hIndex + 1); tInput.value = history[hIndex] || ""; }
    else if (e.key === "Tab") {
      const partial = tInput.value.trim().toLowerCase();
      const match = Object.keys(TERM).find((k) => partial && k.startsWith(partial));
      if (match) { e.preventDefault(); tInput.value = match + " "; }
    }
  });
  tBody.addEventListener("click", () => tInput.focus());
  let termBooted = false;
  $("#terminal").addEventListener("modal:open", () => {
    if (!termBooted) {
      termBooted = true;
      print(`<span class="t-accent">GabrielOS v2026.11</span> · booting portfolio shell…
Welcome! Type <span class="t-gold">help</span> to see what I can do.`);
    }
    setTimeout(() => tInput.focus(), 40);
  });

  // ============================================
  // 18) Bug Hunt mini-game
  // ============================================
  const arena = $("#gArena"), gScore = $("#gScore"), gTime = $("#gTime"), gBest = $("#gBest");
  let best = parseInt(store.get("gb-bughunt-best") || "0", 10) || 0;
  gBest.textContent = best;
  let score = 0, timeLeft = 20, spawnTimer = null, clockTimer = null, playing = false;
  const BUGS = ["🐛", "🐞", "🪲", "🦗", "🐜"];
  function spawnBug() {
    if (!playing) return;
    const b = document.createElement("button");
    b.className = "bug";
    b.type = "button";
    b.setAttribute("aria-label", "Bug, squash it");
    b.textContent = BUGS[Math.floor(Math.random() * BUGS.length)];
    const W = arena.clientWidth - 48, H = arena.clientHeight - 48;
    b.style.left = `${Math.random() * W}px`;
    b.style.top = `${Math.random() * H}px`;
    b.addEventListener("pointerdown", () => {
      if (b.classList.contains("squashed")) return;
      b.classList.add("squashed");
      score += 1; gScore.textContent = score;
      setTimeout(() => b.remove(), 300);
    });
    arena.appendChild(b);
    const life = Math.max(650, 1500 - (20 - timeLeft) * 45);
    setTimeout(() => { if (!b.classList.contains("squashed")) b.remove(); }, life);
    spawnTimer = setTimeout(spawnBug, Math.max(320, 760 - (20 - timeLeft) * 22));
  }
  function stopGame(showResult = true) {
    playing = false;
    clearTimeout(spawnTimer); clearInterval(clockTimer);
    $$(".bug", arena).forEach((b) => b.remove());
    if (!showResult) return;
    const newBest = score > best;
    if (newBest) { best = score; store.set("gb-bughunt-best", String(best)); gBest.textContent = best; }
    const line = score >= 25 ? "Senior debugger energy. Let's work together." : score >= 12 ? "Solid. Now imagine what I do to real bugs." : "The bugs won this round. Good thing I fix them for a living.";
    arena.innerHTML = `<div class="game-result"><strong>${score}</strong><p>${newBest ? "New best! " : ""}${line}</p><button class="btn btn-primary" id="gStart">Play again</button></div>`;
  }
  function startGame() {
    score = 0; timeLeft = 20; playing = true;
    gScore.textContent = 0; gTime.textContent = 20;
    arena.innerHTML = "";
    spawnBug();
    clockTimer = setInterval(() => {
      timeLeft -= 1; gTime.textContent = timeLeft;
      if (timeLeft <= 0) stopGame();
    }, 1000);
  }
  arena.addEventListener("click", (e) => { if (e.target.closest("#gStart")) startGame(); });
  $("#game").addEventListener("modal:close", () => {
    if (playing) { stopGame(false); arena.innerHTML = `<button class="btn btn-primary" id="gStart">Start debugging</button>`; }
  });

  // ============================================
  // 19) Keyboard shortcuts
  // ============================================
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const pal = $("#palette");
      pal.hidden ? openModal("palette") : closeModal(pal);
      return;
    }
    if (e.key === "Escape" && openModals.length) { closeModal(); return; }
    if (!typing && !openModals.length && (e.key === "`" || e.key === "~")) { e.preventDefault(); openModal("terminal"); }
  });

  // ============================================
  // 20) Small extras
  // ============================================
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // A note for curious developers who open DevTools
  console.log("%cHey, fellow developer 👋", "font:700 16px sans-serif;color:#3b82f6");
  console.log("Press Ctrl+K for the command palette, or ` for the terminal. Want to work together? " + EMAIL);
})();
