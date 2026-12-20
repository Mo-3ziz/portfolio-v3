/* ============================================================
   MOHAMMED AZIZ — portfolio v3 engine
   Content comes from /content/*.json (editable via the CMS)
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const isMobile = () => innerWidth <= 900;

  const AR = {
    "nav.work": "الأعمال", "nav.showcase": "غرفة العرض", "nav.services": "الخدمات",
    "nav.about": "عني", "nav.contact": "تواصل", "nav.hire": "يلا نشتغل",
    "hero.eyebrow": "م. محمد عزيز", "hero.tagline": "أصنع تجارب بصرية.",
    "hero.sub": "مونتاج فيديو، موشن جرافيك، ومحتوى بصري إبداعي.",
    "hero.intro": "مهندس إلكترونيات رقمية ومونتير محتوى بصري بخبرة تتجاوز أربع سنوات في المونتاج والسرد البصري والموشن جرافيك وإنتاج المحتوى الرقمي.",
    "hero.cta1": "شوف أعمالي", "hero.cta2": "يلا نشتغل مع بعض",
    "orbit.kicker": "٠٢ / المدار", "orbit.title": "كل مجال بشتغل فيه، في نظام واحد.",
    "orbit.lead": "قف على أي أيقونة تهدّي حركتها، تعرف بتغطي إيه، وتنقلك على الشغل المرتبط بيها.",
    "orbit.tipLink": "شوف الأعمال المرتبطة",
    "work.kicker": "٠٣ / الأعمال", "work.title1": "أعمال مختارة", "work.title2": "الفن ورا كل فريم.",
    "work.search": "ابحث في الأعمال…", "work.empty": "مفيش أعمال مطابقة للفلتر ده.",
    "show.kicker": "٠٤ / غرفة العرض", "show.title1": "غرفة المونتاج", "show.title2": "اختار مشروع والشاشة تتبعه.",
    "svc.kicker": "٠٥ / الخدمات", "svc.title1": "بشتغل إيه", "svc.title2": "أحوّل الأفكار لتجارب بصرية.",
    "skills.kicker": "٠٦ / الأدوات", "skills.title1": "العدة", "skills.title2": "البرامج ورا الشغل.",
    "skills.engTitle": "الجانب الهندسي", "skills.engLead": "الإلكترونيات الرقمية مش هامش — دي طريقة التفكير ورا المونتاج.",
    "about.kicker": "٠٧ / عني", "about.heading": "ورا العقل الإبداعي",
    "about.fact1": "المكان", "about.fact1v": "مصر — ريموت للمنطقة",
    "about.fact2": "اللغات", "about.fact2v": "عربي (أم) · إنجليزي (B2)",
    "about.fact3": "الخبرة", "about.fact3v": "أكتر من ٤ سنين مونتاج وموشن",
    "flow.kicker": "٠٨ / طريقة العمل", "flow.title1": "إزاي المشروع بيمشي", "flow.title2": "أربع مراحل، بالترتيب.",
    "q.kicker": "٠٩ / العملاء", "q.title1": "العملاء بيقولوا إيه", "q.title2": "تقييمات حقيقية بأسماء حقيقية.",
    "ct.kicker": "١٠ / تواصل", "ct.title1": "يلا نعمل", "ct.title2": "حاجة مذهلة.",
    "ct.sub": "عندك فكرة مشروع؟ خلّينا نحوّلها لواقع.",
    "ct.name": "الاسم", "ct.email": "الإيميل", "ct.type": "نوع المشروع", "ct.details": "تفاصيل المشروع",
    "ct.submit": "ابدأ مشروع",
    "foot.note": "مونتير · موشن جرافيك · مهندس إلكترونيات رقمية", "foot.top": "لفوق",
    "modal.goal": "الهدف", "modal.role": "دوري", "modal.tools": "البرامج", "modal.date": "التاريخ",
    "modal.similar": "مشاريع مشابهة"
  };
  const EN = {};

  /* ---------- icons ---------- */
  const ICON = {
    cut: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><path d="M8 7.4 20 18M8 16.6 20 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M7 5v14M17 5v14M2.5 12h19"/></svg>',
    motion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 17c4-1 5-10 9-10s5 9 9 10"/><circle cx="12" cy="12" r="1.6"/></svg>',
    type: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 6h14M12 6v13M8.5 19h7"/></svg>',
    ad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 9v6h4l6 4V5L8 9H4Z"/><path d="M18 9a4 4 0 0 1 0 6"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M10 8.5 16 12l-6 3.5v-7Z"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm5.5 0h2.9v1.7h.04c.4-.75 1.4-1.55 2.9-1.55 3.1 0 3.66 2 3.66 4.6V21h-3v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.57-2.3 3.2V21h-3V9Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.9.8.8-2.8-.2-.4A8 8 0 0 1 12 4Zm-3 4c-.2 0-.5.1-.7.3-.3.3-.8.8-.8 1.8s.8 2 1 2.2c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3l-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.1-1.3-1.3-1.5-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.6-1.5c-.2-.4-.3-.4-.5-.4h-.5Z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.5c1.9 0 3.2.9 3.2 2.7 0 1.1-.5 1.8-1.3 2.2 1.1.4 1.8 1.3 1.8 2.7 0 2.1-1.6 3.1-3.7 3.1H3V5.5h5.5Zm-.3 4.2c.9 0 1.4-.4 1.4-1.2 0-.8-.5-1.1-1.4-1.1H5.4v2.3h2.8Zm.2 4.6c1 0 1.6-.4 1.6-1.4s-.6-1.4-1.6-1.4H5.4v2.8h3ZM18 9c2.4 0 3.9 1.6 3.9 4.2v.6h-5.6c.1 1.1.8 1.7 1.9 1.7.8 0 1.4-.3 1.7-1h1.9c-.4 1.7-1.8 2.6-3.6 2.6-2.4 0-4-1.6-4-4.1S15.6 9 18 9Zm-1.7 3.3h3.5c-.1-1-.8-1.6-1.7-1.6-1 0-1.6.6-1.8 1.6ZM16.5 6h4v1.4h-4V6Z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'
  };

  const state = { lang: "en", projects: [], filter: "All", query: "", bayIndex: 0, qIndex: 0, settings: {} };

  /* ---------- data ---------- */
  async function loadJSON(path) {
    const res = await fetch(path, { cache: "no-cache" });
    if (!res.ok) throw new Error(path);
    return res.json();
  }

  async function boot() {
    try {
      const [settings, projects, services, testimonials, skills] = await Promise.all([
        loadJSON("content/settings.json"),
        loadJSON("content/projects.json"),
        loadJSON("content/services.json"),
        loadJSON("content/testimonials.json"),
        loadJSON("content/skills.json")
      ]);
      state.settings = settings;
      state.projects = projects.slice().sort((a, b) => (a.order || 99) - (b.order || 99));
      state.services = services.slice().sort((a, b) => (a.order || 99) - (b.order || 99));
      state.testimonials = testimonials;
      state.skills = skills;
      renderAll();
    } catch (err) {
      console.error("content load failed", err);
    }
    document.getElementById("curtain").classList.add("done");
    document.body.classList.add("ready");
  }

  function renderAll() {
    renderSettings();
    renderOrbit();
    renderFilters();
    renderWorks();
    renderBay();
    renderServices();
    renderSkills();
    renderAbout();
    renderWorkflow();
    renderQuotes();
    renderSocials();
    applyLang(state.lang);
    initReveals();
    initCountersRail();
  }

  /* ---------- settings ---------- */
  function renderSettings() {
    const s = state.settings;
    if (s.name) document.title = `${s.professional_name || s.name} — Video Editor & Motion Graphics Designer`;
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- orbit ---------- */
  function renderOrbit() {
    const host = $("#orbitItems");
    const items = state.skills.orbits || [];
    host.innerHTML = "";
    const mob = isMobile();
    const rings = mob
      ? [{ r: 0.54, size: 66, speed: 26 }, { r: 0.78, size: 56, speed: 34 }, { r: 1.0, size: 48, speed: 44 }]
      : [{ r: 0.5, size: 104, speed: 26 }, { r: 0.73, size: 88, speed: 34 }, { r: 0.96, size: 74, speed: 44 }];
    const counts = rings.map(() => 0);
    items.forEach((_, i) => { counts[i % rings.length] += 1; });
    const seen = rings.map(() => 0);
    const ringStart = [0.42, 1.48, 2.62];
    items.forEach((it, i) => {
      const ri = i % rings.length;
      const ring = rings[ri];
      const idx = seen[ri]++;
      const b = document.createElement("button");
      b.className = "orb";
      b.type = "button";
      b.dataset.i = i;
      b.style.setProperty("--size", ring.size + "px");
      const orbName = state.lang === "ar" && it.name_ar ? it.name_ar : it.name;
      b.setAttribute("aria-label", orbName + " — open work");
      const poster = it.poster || "assets/img/reel-poster.jpg";
      b.innerHTML = `<img src="${poster}" alt="" loading="lazy" decoding="async"><span class="orb-label">${orbName}</span>`;
      let vid = null, vTimer = null;
      const startPreview = () => {
        if (isMobile() || reduce || !it.clip) return;
        vTimer = setTimeout(() => {
          if (!vid) {
            vid = document.createElement("video");
            vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = "none";
            vid.poster = poster;
            vid.setAttribute("muted", ""); vid.setAttribute("playsinline", "");
            vid.src = it.clip;
            b.appendChild(vid);
          }
          const pr = vid.play();
          if (pr && pr.catch) pr.catch(() => {});
        }, 120);
      };
      const stopPreview = () => {
        clearTimeout(vTimer);
        if (vid) { try { vid.pause(); } catch (e) {} }
      };
      b.addEventListener("pointerenter", () => { showTip(it, b); startPreview(); });
      b.addEventListener("pointerleave", () => { hideTip(); stopPreview(); });
      b.addEventListener("focus", () => showTip(it, b));
      b.addEventListener("blur", () => hideTip());
      b.addEventListener("click", () => {
        const pid = it.work;
        if (pid && state.projects.some((p) => p.id === pid)) { openModal(pid); return; }
        const t = document.querySelector(it.target || "#work");
        if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
      host.appendChild(b);
      b._orbit = { ring, angle: (idx / counts[ri]) * Math.PI * 2 + ringStart[ri] };
    });
    layoutOrbit(0);
  }

  let orbitT = 0, orbitPaused = null, orbitW = 0, orbitH = 0;
  function layoutOrbit(dt) {
    const box = $("#orbitSystem");
    if (!box) return;
    const w = box.clientWidth, h = box.clientHeight;
    const mob = isMobile();
    const rx = Math.max(60, w / 2 - (mob ? 34 : 56));
    const ry = Math.max(60, h / 2 - (mob ? 34 : 48));
    if (w !== orbitW || h !== orbitH) {
      orbitW = w; orbitH = h;
      const fr = mob ? [0.54, 0.78, 1.0] : [0.5, 0.73, 0.96];
      $$(".oring", box).forEach((el, i) => {
        const f = fr[Math.min(fr.length - 1, i)];
        el.style.width = (2 * rx * f).toFixed(1) + "px";
        el.style.height = (2 * ry * f).toFixed(1) + "px";
      });
    }
    $$(".orb", box).forEach((el) => {
      const o = el._orbit; if (!o) return;
      const slow = orbitPaused === el ? 0.12 : 1;
      o.angle += (dt * 0.00011 * (26 / o.ring.speed)) * slow;
      const x = Math.cos(o.angle) * rx * o.ring.r;
      const y = Math.sin(o.angle) * ry * o.ring.r;
      const xt = x.toFixed(0), yt = y.toFixed(0);
      if (el._xt !== xt) { el._xt = xt; el.style.setProperty("--x", xt + "px"); }
      if (el._yt !== yt) { el._yt = yt; el.style.setProperty("--y", yt + "px"); }
      const zi = String(10 + Math.round(y / 6));
      if (el._z !== zi) { el._z = zi; el.style.zIndex = zi; }
    });
  }
  function animateOrbit() { /* driven by the single main rAF loop */ }
  function showTip(it, el) {
    orbitPaused = el;
    const tip = $("#orbitTip");
    $("#tipName").textContent = state.lang === "ar" && it.name_ar ? it.name_ar : it.name;
    $("#tipDesc").textContent = it.desc || "";
    $("#tipLink").setAttribute("href", it.target || "#work");
    tip.classList.add("on");
  }
  function hideTip() { orbitPaused = null; $("#orbitTip").classList.remove("on"); }

  /* ---------- filters + works ---------- */
  function tagLabel(t) {
    const map = { "Long-Form Video": "فيديو طويل", "Short-Form Content": "محتوى قصير" };
    if (map[t]) return map[t];
    const p = state.projects.find((x) => x.category === t && x.category_ar);
    return p ? p.category_ar : t;
  }
  function catLabel(c) {
    if (state.lang !== "ar") return c;
    if (c === "All") return "الكل";
    const p = state.projects.find((x) => x.category === c && x.category_ar);
    return p ? p.category_ar : c;
  }
  function categories() {
    const set = new Set();
    state.projects.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set)];
  }
  function renderFilters() {
    const host = $("#chips");
    host.innerHTML = "";
    categories().forEach((c) => {
      const b = document.createElement("button");
      b.className = "chip" + (c === state.filter ? " is-on" : "");
      b.type = "button";
      b.dataset.cat = c;
      b.textContent = catLabel(c);
      b.addEventListener("click", () => {
        state.filter = c;
        $$(".chip", host).forEach((x) => x.classList.toggle("is-on", x === b));
        renderWorks();
      });
      host.appendChild(b);
    });
  }
  function projectCard(p) {
    const card = document.createElement("article");
    card.className = "card rv";
    card.dataset.id = p.id;
    const ar = state.lang === "ar";
    const media = p.thumb
      ? `<img src="${p.thumb}" alt="${p.title}" width="800" height="500" loading="lazy" decoding="async">`
      : `<div class="card-poster"><div><b>${(p.title.split("—")[0] || p.title).trim()}</b><i>BRAND FILM</i></div></div>`;
    card.innerHTML = `
      <div class="card-media">${media}<span class="card-cat">${ar && p.category_ar ? p.category_ar : p.category}</span></div>
      <div class="card-body">
        <h3>${ar && p.title_ar ? p.title_ar : p.title}</h3>
        <p>${ar && p.description_ar ? p.description_ar : p.description}</p>
        <ul class="card-tools">${(p.software || []).map((s) => `<li>${s}</li>`).join("")}</ul>
        <span class="card-watch">${ar ? "شوف المشروع" : "Watch project"} ${ICON.arrow}</span>
      </div>`;
    card.addEventListener("click", () => openModal(p.id));
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.addEventListener("keydown", (e) => { if (e.key === "Enter") openModal(p.id); });
    return card;
  }
  function renderWorks() {
    const host = $("#works");
    host.innerHTML = "";
    const q = state.query.trim().toLowerCase();
    const list = state.projects.filter((p) => {
      const okCat = state.filter === "All" || p.category === state.filter;
      const okQ = !q || (p.title + " " + p.category + " " + (p.tags || []).join(" ") + " " + (p.software || []).join(" ")).toLowerCase().includes(q);
      return okCat && okQ;
    });
    list.forEach((p) => host.appendChild(projectCard(p)));
    $("#worksEmpty").hidden = list.length > 0;
    balanceWorks();
    initReveals();
  }

  function balanceWorks() {
    const host = $("#works");
    if (!host) return;
    const kids = Array.from(host.children);
    kids.forEach((k) => k.classList.remove("wide"));
    if (!kids.length) return;
    const cols = getComputedStyle(host).gridTemplateColumns.split(" ").filter(Boolean).length;
    if (cols < 3) return;
    const rem = kids.length % cols;
    if (!rem) return;
    const span = Math.floor(cols / rem);
    if (span < 2) return;
    kids.slice(kids.length - rem).forEach((k) => k.classList.add("wide"));
  }

  /* ---------- modal ---------- */
  function openModal(id) {
    const p = state.projects.find((x) => x.id === id);
    if (!p) return;
    const m = $("#modal");
    $("#mCat").textContent = p.category;
    $("#mTitle").textContent = p.title;
    $("#mDesc").textContent = p.description;
    $("#mGoal").textContent = p.goal || "—";
    $("#mRole").textContent = p.role || "—";
    $("#mTools").textContent = (p.software || []).join(" · ");
    $("#mDate").textContent = p.date || "—";
    const media = $("#mMedia");
    media.innerHTML = p.video
      ? `<video src="${p.video}" controls playsinline preload="none" poster="${p.thumb || ""}"></video>`
      : p.thumb ? `<img src="${p.thumb}" alt="${p.title}">`
      : `<div class="card-poster"><div><b>${p.title}</b></div></div>`;
    const sim = $("#mSimilar");
    sim.innerHTML = "";
    state.projects.filter((x) => x.id !== p.id).slice(0, 4).forEach((x) => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `${x.thumb ? `<img src="${x.thumb}" alt="" loading="lazy">` : `<div style="height:68px;background:#140d10"></div>`}<span>${x.title}</span>`;
      b.addEventListener("click", () => openModal(x.id));
      sim.appendChild(b);
    });
    m.classList.add("on");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#mClose").focus();
  }
  function closeModal() {
    const m = $("#modal");
    m.classList.remove("on");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const v = m.querySelector("video"); if (v) v.pause();
  }

  /* ---------- showcase bay ---------- */
  function renderBay() {
    const list = $("#bayList");
    list.innerHTML = "";
    $("#bayTotal").textContent = String(state.projects.length).padStart(2, "0");
    state.projects.forEach((p, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<b>${p.title}</b><span>${p.category}</span>`;
      li.tabIndex = 0;
      li.addEventListener("click", () => setBay(i));
      li.addEventListener("keydown", (e) => { if (e.key === "Enter") setBay(i); });
      list.appendChild(li);
    });
    setBay(0);
  }
  function setBay(i) {
    const p = state.projects[i];
    if (!p) return;
    state.bayIndex = i;
    const img = $("#bayImg"), vid = $("#bayVideo");
    vid.pause(); vid.hidden = true; img.hidden = false;
    img.src = p.thumb || "assets/img/reel-poster.jpg";
    img.alt = p.title;
    $("#bayTitle").textContent = p.title;
    $("#bayDesc").textContent = p.description;
    $("#bayMeta").innerHTML = (p.software || []).map((s) => `<li>${s}</li>`).join("") + `<li>${p.date || ""}</li>`;
    $("#bayIndex").textContent = String(i + 1).padStart(2, "0");
    $$("#bayList li").forEach((li, k) => li.classList.toggle("on", k === i));
    $("#bayTc").textContent = "00:00:" + String((i + 1) * 7).padStart(2, "0") + ":00";
  }

  /* ---------- services ---------- */
  function renderServices() {
    const host = $("#svcGrid");
    host.innerHTML = "";
    state.services.forEach((s, i) => {
      const a = document.createElement("article");
      a.className = "svc rv";
      a.style.setProperty("--i", i);
      a.innerHTML = `<div class="svc-ic">${ICON[s.icon] || ICON.cut}</div>
        <h3>${s.name}</h3><p>${s.desc}</p>
        <a href="#work" data-svc>See the work</a>`;
      a.querySelector("[data-svc]").addEventListener("click", (e) => {
        e.preventDefault();
        const cat = state.projects.find((p) => p.category === s.name);
        state.filter = "All"; state.query = "";
        renderFilters(); renderWorks();
        document.querySelector("#work").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      });
      host.appendChild(a);
    });
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    const host = $("#toolGrid");
    host.innerHTML = "";
    (state.skills.software || []).forEach((s) => {
      const d = document.createElement("div");
      d.className = "tool rv";
      d.innerHTML = `<div class="tool-badge" style="color:${s.color}">${s.short}</div><span>${s.name}</span>`;
      host.appendChild(d);
    });
    const eng = $("#engList");
    eng.innerHTML = (state.skills.engineering || []).map((e) => `<li>${e}</li>`).join("");
  }

  /* ---------- about ---------- */
  function renderAbout() {
    const s = state.settings, a = s.about || {};
    $("#aboutB1").textContent = a.body_1 || "";
    $("#aboutB2").textContent = a.body_2 || "";
    $("#aboutB3").textContent = a.body_3 || "";
    const img = $("#portraitImg");
    if (s.photo) {
      img.src = s.photo;
      img.style.display = "block";
      img.onload = () => { $("#portraitPh").hidden = true; };
      img.onerror = () => { img.style.display = "none"; };
    } else { img.removeAttribute("src"); img.style.display = "none"; }
  }

  /* ---------- workflow ---------- */
  function renderWorkflow() {
    const host = $("#flowSteps");
    host.innerHTML = "";
    (state.skills.workflow || []).forEach((w, i) => {
      const li = document.createElement("li");
      li.className = "step rv";
      li.style.setProperty("--i", i);
      li.innerHTML = `<b>${w.n}</b><h3>${w.title}</h3><p>${w.desc}</p>`;
      host.appendChild(li);
    });
  }

  /* ---------- quotes ---------- */
  function renderQuotes() {
    const track = $("#qTrack");
    track.innerHTML = "";
    $("#qTotal").textContent = String(state.testimonials.length).padStart(2, "0");
    state.testimonials.forEach((t) => {
      const f = document.createElement("figure");
      f.className = "quote";
      const initials = t.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      f.innerHTML = `<blockquote>${t.text}</blockquote>
        <footer><span class="q-av">${initials}</span><span><b>${t.name}</b><span>${t.role}${t.project ? " · " + t.project : ""}</span></span></footer>`;
      track.appendChild(f);
    });
    setQuote(0);
  }
  function setQuote(i) {
    const n = state.testimonials.length || 1;
    state.qIndex = (i + n) % n;
    $("#qTrack").style.transform = `translateX(${-state.qIndex * 100}%)`;
    $("#qIndex").textContent = String(state.qIndex + 1).padStart(2, "0");
  }

  /* ---------- socials ---------- */
  function renderSocials() {
    const host = $("#socials");
    host.innerHTML = "";
    (state.settings.socials || []).forEach((s) => {
      const a = document.createElement("a");
      a.href = s.url;
      a.target = s.url.startsWith("mailto:") ? "_self" : "_blank";
      a.rel = "noopener";
      a.innerHTML = `${ICON[s.icon] || ICON.link}<b>${s.label}</b><span>${s.value}</span>`;
      host.appendChild(a);
    });
  }

  /* ---------- reveals ---------- */
  let io;
  function initReveals() {
    if (!("IntersectionObserver" in window) || reduce) {
      $$(".rv").forEach((el) => el.classList.add("in"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    $$(".rv:not(.in)").forEach((el) => io.observe(el));
  }
  function initCountersRail() {
    const fill = $("#railFill");
    const steps = $$(".step");
    if (!fill) return;
    const onScroll = () => {
      const rail = $("#flowRail");
      if (!rail) return;
      const r = rail.getBoundingClientRect();
      const p = clamp((innerHeight * 0.75 - r.top) / (r.height + 120), 0, 1);
      fill.style.width = (p * 100).toFixed(1) + "%";
      steps.forEach((s, i) => { if (p > (i + 0.4) / steps.length) s.classList.add("in"); });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- pointer / scroll motion ---------- */
  const ptr = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2, v: 0, lastT: 0 };
  if (fine) addEventListener("pointermove", (e) => {
    const now = e.timeStamp || performance.now();
    const dt = Math.max(8, now - (ptr.lastT || now));
    const speed = Math.hypot(e.clientX - ptr.tx, e.clientY - ptr.ty) / dt;
    ptr.v = ptr.v * 0.7 + speed * 0.3;        // smoothed pointer speed (px/ms)
    ptr.lastT = now;
    ptr.tx = e.clientX; ptr.ty = e.clientY;
  }, { passive: true });

  const cursor = $("#cursor"), spot = $("#spotlight");
  if (fine && !reduce) {
    document.addEventListener("pointerenter", () => cursor.classList.add("on"));
    document.addEventListener("pointerleave", () => cursor.classList.remove("on"));
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("a,button,.card,.orb,.tool,.chip,.round,li");
      cursor.classList.toggle("grow", !!t);
    });
  }

  const cur = { x: ptr.x, y: ptr.y, rx: ptr.x, ry: ptr.y };
  const elHero = $("#hero"), elSent = $("#sentinel"), elEyes = $(".s-eyes"),
        elBar = $("#scrollBar i"), elBgSpot = $("#bgSpot");
  const elDot = cursor ? cursor.querySelector(".cur-dot") : null;
  const elRing = cursor ? cursor.querySelector(".cur-ring") : null;
  let lastNx = "x", lastNy = "x", lastT = 0, lastBarT = 0, lastBarW = -1;
  let orbitVisible = true, heroVisible = true, partStep = null;
  if ("IntersectionObserver" in window) {
    const vio = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target.id === "orbit") orbitVisible = e.isIntersecting;
        else if (e.target.id === "hero") heroVisible = e.isIntersecting;
      });
    }, { rootMargin: "180px" });
    if (elHero) vio.observe(elHero);
    const oEl = $("#orbit"); if (oEl) vio.observe(oEl);
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(48, t - lastT || 16);
    lastT = t;
    if (!fine) {                              // touch devices: no cursor work at all
      if (t - lastBarT > 120) {
        lastBarT = t;
        const dh0 = document.documentElement.scrollHeight - innerHeight;
        const w0 = Math.round((dh0 > 0 ? scrollY / dh0 : 0) * 1000) / 10;
        if (elBar && w0 !== lastBarW) { lastBarW = w0; elBar.style.width = w0 + "%"; }
      }
      if (orbitVisible && !reduce) layoutOrbit(dt);
      return;
    }
    const k = clamp(0.18 + ptr.v * 0.55, 0.18, 0.9);   // fast cursor => snappier follow
    ptr.x = lerp(ptr.x, ptr.tx, k);
    ptr.y = lerp(ptr.y, ptr.ty, k);
    ptr.v *= 0.94;
    if (spot) spot.style.transform = `translate3d(${ptr.tx}px,${ptr.ty}px,0)`;
    if (!reduce && cursor) {
      const kd = clamp(k + 0.2, 0.25, 0.95);
      cur.x = lerp(cur.x, ptr.tx, kd); cur.y = lerp(cur.y, ptr.ty, kd);
      const kr = clamp(k * 0.55, 0.12, 0.6);
      cur.rx = lerp(cur.rx, ptr.tx, kr); cur.ry = lerp(cur.ry, ptr.ty, kr);
      if (elDot) elDot.style.transform = `translate3d(${cur.x}px,${cur.y}px,0)`;
      if (elRing) elRing.style.transform = `translate3d(${cur.rx}px,${cur.ry}px,0)`;
    }
    if (elHero) {
      const nx = ((ptr.x / innerWidth) - 0.5).toFixed(3), ny = ((ptr.y / innerHeight) - 0.5).toFixed(3);
      if (nx !== lastNx || ny !== lastNy) {
        lastNx = nx; lastNy = ny;
        elHero.style.setProperty("--mx", nx);
        elHero.style.setProperty("--my", ny);
        const root = document.documentElement;
        root.style.setProperty("--mx", nx);
        root.style.setProperty("--my", ny);
        if (elBgSpot) elBgSpot.style.transform = `translate3d(${ptr.x.toFixed(0)}px,${ptr.y.toFixed(0)}px,0)`;
      }
      if (elSent && !isMobile()) {
        const hp = clamp(scrollY / (innerHeight * 0.9), 0, 1);
        elSent.style.transform = `translate3d(0,${(hp * -40).toFixed(1)}px,0) scale(${1 + hp * 0.06})`;
        if (elEyes) elEyes.style.opacity = String(0.35 + hp * 0.65);
      }
    }
    const docH = document.documentElement.scrollHeight - innerHeight;
    const barW = Math.round((docH > 0 ? scrollY / docH : 0) * 1000) / 10;
    if (elBar && barW !== lastBarW) { lastBarW = barW; elBar.style.width = barW + "%"; }
    if (orbitVisible && !reduce) layoutOrbit(dt);
    if (heroVisible && partStep && !reduce) partStep(t);
  }
  requestAnimationFrame(frame);

  /* ---------- particles ---------- */
  function initParticles() {
    const c = $("#particles");
    if (!c || reduce) return;
    const ctx = c.getContext("2d", { alpha: true });
    let w, h, dpr, dots = [];
    const count = () => (innerWidth < 700 ? 12 : 24);
    // one pre-rendered glow sprite, reused for every particle
    const S = 64, sprite = document.createElement("canvas");
    sprite.width = S; sprite.height = S;
    const sctx = sprite.getContext("2d");
    const g = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, "rgba(255,140,165,1)");
    g.addColorStop(.4, "rgba(255,120,150,.45)");
    g.addColorStop(1, "rgba(255,59,107,0)");
    sctx.fillStyle = g; sctx.beginPath(); sctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); sctx.fill();
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = c.width = Math.round(c.offsetWidth * dpr);
      h = c.height = Math.round(c.offsetHeight * dpr);
      dots = Array.from({ length: count() }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.5) * dpr,
        vx: (Math.random() - 0.5) * 0.12 * dpr,
        vy: (-Math.random() * 0.16 - 0.03) * dpr,
        a: Math.random() * 0.45 + 0.15
      }));
    }
    size();
    addEventListener("resize", size, { passive: true });
    let acc = 0;
    partStep = (t) => {
      if (t - acc < 33) return;              // 30fps is plenty for drifting dots
      acc = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx; d.y += d.vy;
        if (d.y < -12) { d.y = h + 12; d.x = Math.random() * w; }
        if (d.x < -12) d.x = w + 12;
        if (d.x > w + 12) d.x = -12;
        const s2 = d.r * 11;
        ctx.globalAlpha = d.a;
        ctx.drawImage(sprite, d.x - s2 / 2, d.y - s2 / 2, s2, s2);
      }
      ctx.globalAlpha = 1;
    };
  }

  /* ---------- language ---------- */
  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $$("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (!EN[k]) EN[k] = el.textContent;
      el.textContent = lang === "ar" ? (AR[k] || EN[k]) : EN[k];
    });
    $$("[data-i18n-ph]").forEach((el) => {
      const k = el.getAttribute("data-i18n-ph");
      if (!el._ph) el._ph = el.placeholder;
      el.placeholder = lang === "ar" ? (AR[k] || el._ph) : el._ph;
    });
    $("#langBtn").textContent = lang === "ar" ? "EN" : "ع";
    renderFilters();
    renderWorks();
    renderOrbit();
    document.title = lang === "ar"
      ? "محمد عزيز — مونتير وموشن جرافيك"
      : "Mohammed Aziz — Video Editor & Motion Graphics Designer";
    try { localStorage.setItem("ma-lang", lang); } catch (e) {}
  }

  /* ---------- wiring ---------- */
  function wire() {
    $("#langBtn").addEventListener("click", () => applyLang(state.lang === "ar" ? "en" : "ar"));
    const nav = $("#nav"), burger = $("#burger");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
    }));
    let bT = null;
    addEventListener("resize", () => { clearTimeout(bT); bT = setTimeout(balanceWorks, 180); }, { passive: true });
    const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });

    const search = $("#search");
    search.addEventListener("input", () => { state.query = search.value; renderWorks(); });

    $("#bayPrev").addEventListener("click", () => setBay((state.bayIndex - 1 + state.projects.length) % state.projects.length));
    $("#bayNext").addEventListener("click", () => setBay((state.bayIndex + 1) % state.projects.length));
    $("#qPrev").addEventListener("click", () => setQuote(state.qIndex - 1));
    $("#qNext").addEventListener("click", () => setQuote(state.qIndex + 1));

    $("#engToggle").addEventListener("click", (e) => {
      const open = e.currentTarget.getAttribute("aria-expanded") === "true";
      e.currentTarget.setAttribute("aria-expanded", String(!open));
      $("#engPanel").classList.toggle("open", !open);
    });

    $("#mClose").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    $("#cform").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#fName").value.trim(), email = $("#fEmail").value.trim(),
        type = $("#fType").value, details = $("#fDetails").value.trim();
      const note = $("#formNote");
      if (!name || !email || !details) { note.textContent = state.lang === "ar" ? "املأ الاسم والإيميل والتفاصيل." : "Please fill in your name, email and project details."; return; }
      const s = state.settings;
      if (s.form_endpoint) {
        fetch(s.form_endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, type, details }) })
          .then(() => { note.textContent = state.lang === "ar" ? "تم الإرسال." : "Sent — I'll come back to you shortly."; })
          .catch(() => { note.textContent = state.lang === "ar" ? "حصلت مشكلة، ابعت على الإيميل." : "Something went wrong — email me instead."; });
        return;
      }
      const subject = encodeURIComponent(`Project enquiry — ${type}`);
      const body = encodeURIComponent(`${details}\n\n— ${name}\n${email}`);
      location.href = `mailto:${s.email}?subject=${subject}&body=${body}`;
      note.textContent = state.lang === "ar" ? "بفتح برنامج الإيميل…" : "Opening your mail app…";
    });

    const saved = (() => { try { return localStorage.getItem("ma-lang"); } catch (e) { return null; } })();
    if (saved === "ar") state.lang = "ar";
  }

  document.addEventListener("DOMContentLoaded", () => {
    wire();
    boot();
    initParticles();
  });
})();
