/* ==========================================================================
   Formulary — app.js
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------------------------------
     Nav
  --------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------------------------------------------------------------------
     Scroll reveal
  --------------------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(".section-head, .quiz-card, .tracker-card, .product-card, .article-card");
  revealTargets.forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));

  /* =======================================================================
     QUIZ ENGINE
  ======================================================================= */
  const quizFrac = document.getElementById("quizFrac");
  const quizBar = document.getElementById("quizBar");
  const quizTitle = document.getElementById("quizTitle");
  const quizSub = document.getElementById("quizSub");
  const quizOptions = document.getElementById("quizOptions");
  const quizHint = document.getElementById("quizHint");
  const quizBack = document.getElementById("quizBack");
  const quizNext = document.getElementById("quizNext");
  const quizCard = document.getElementById("quizCard");
  const results = document.getElementById("results");
  const retakeBtn = document.getElementById("retakeBtn");

  let qIndex = 0;
  const answers = {};

  function renderQuestion() {
    const q = QUIZ_QUESTIONS[qIndex];
    quizFrac.textContent = `${q.label} / 06`;
    quizBar.style.width = `${((qIndex) / QUIZ_QUESTIONS.length) * 100}%`;
    quizTitle.textContent = q.title;
    quizSub.textContent = q.sub;
    quizHint.style.display = q.multi ? "block" : "none";
    if (q.multi) quizHint.textContent = `Choose up to ${q.max}.`;

    const existing = answers[q.id];
    quizOptions.innerHTML = "";
    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      const selected = q.multi
        ? Array.isArray(existing) && existing.includes(opt.value)
        : existing === opt.value;
      if (selected) btn.classList.add("selected");
      btn.innerHTML = `
        <span>${opt.text}${opt.note ? `<span class="note">${opt.note}</span>` : ""}</span>
        <span class="mark" aria-hidden="true"></span>
      `;
      btn.addEventListener("click", () => selectOption(q, opt.value));
      quizOptions.appendChild(btn);
    });

    quizBack.disabled = qIndex === 0;
    updateNextState(q);
  }

  function selectOption(q, value) {
    if (q.multi) {
      let arr = Array.isArray(answers[q.id]) ? answers[q.id].slice() : [];
      if (arr.includes(value)) {
        arr = arr.filter(v => v !== value);
      } else {
        if (arr.length >= q.max) return; // cap reached
        arr.push(value);
      }
      answers[q.id] = arr;
    } else {
      answers[q.id] = value;
    }
    renderQuestion();
  }

  function updateNextState(q) {
    const val = answers[q.id];
    const hasAnswer = q.multi ? Array.isArray(val) && val.length > 0 : !!val;
    quizNext.disabled = !hasAnswer;
    quizNext.textContent = qIndex === QUIZ_QUESTIONS.length - 1 ? "See my routine" : "Continue";
  }

  quizNext.addEventListener("click", () => {
    if (qIndex < QUIZ_QUESTIONS.length - 1) {
      qIndex++;
      renderQuestion();
    } else {
      quizBar.style.width = "100%";
      finishQuiz();
    }
  });

  quizBack.addEventListener("click", () => {
    if (qIndex > 0) {
      qIndex--;
      renderQuestion();
    }
  });

  retakeBtn.addEventListener("click", () => {
    qIndex = 0;
    Object.keys(answers).forEach(k => delete answers[k]);
    results.classList.remove("active");
    quizCard.style.display = "block";
    renderQuestion();
    quizCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderQuestion();

  /* =======================================================================
     ROUTINE ENGINE
  ======================================================================= */
  const CONCERN_LABEL = {
    acne: "breakouts", dullness: "dullness", aging: "fine lines & firmness",
    redness: "redness & sensitivity", dehydration: "dehydration", pores: "enlarged pores"
  };

  const AM_SERUM = {
    dullness: "serum-vitc", acne: "serum-niacinamide", pores: "serum-niacinamide",
    dehydration: "serum-hyaluronic", redness: "serum-hyaluronic", aging: "serum-vitc"
  };

  function pmTreatment(concern, sensitive) {
    const map = {
      dullness: sensitive ? "serum-hyaluronic" : "exfoliant-aha",
      acne: sensitive ? "serum-niacinamide" : "exfoliant-bha",
      pores: sensitive ? "serum-niacinamide" : "exfoliant-bha",
      dehydration: "serum-hyaluronic",
      redness: "serum-hyaluronic",
      aging: sensitive ? "serum-hyaluronic" : "retinol"
    };
    return map[concern];
  }

  const TAG_BY_PREFIX = [
    ["cleanser-oil", "melt"], ["cleanser", "rinse"], ["toner", "balance"],
    ["serum", "treat"], ["exfoliant", "exfoliate"], ["retinol", "renew"],
    ["eye-cream", "target"], ["moisturizer", "hydrate"], ["facial-oil", "seal"],
    ["mask", "restore"], ["spf", "protect"]
  ];
  function tagFor(cat) {
    const hit = TAG_BY_PREFIX.find(([prefix]) => cat.startsWith(prefix));
    return hit ? hit[1] : "step";
  }

  function dedupe(list) {
    const seen = new Set();
    return list.map(cat => {
      if (!seen.has(cat)) { seen.add(cat); return cat; }
      const fallbacks = ["serum-hyaluronic", "eye-cream", "mask", "toner"];
      const alt = fallbacks.find(f => !seen.has(f));
      seen.add(alt);
      return alt || cat;
    });
  }

  function resolveMoisturizer(skinType) {
    return (skinType === "oily" || skinType === "combination") ? "moisturizer-gel" : "moisturizer-cream";
  }

  function buildRoutine(a) {
    const concerns = a.concerns && a.concerns.length ? a.concerns : ["dehydration"];
    const primary = concerns[0];
    const secondary = concerns[1] || null;
    const sensitive = a.skinType === "sensitive" || concerns.includes("redness");
    const moist = resolveMoisturizer(a.skinType);
    const focusAM = AM_SERUM[primary];
    const secAM = secondary && AM_SERUM[secondary] !== focusAM ? AM_SERUM[secondary] : "serum-hyaluronic";
    const focusPM = pmTreatment(primary, sensitive);
    const secPM = secondary && pmTreatment(secondary, sensitive) !== focusPM ? pmTreatment(secondary, sensitive) : "serum-hyaluronic";

    let amCats, pmCats;
    if (a.budget_time === "quick") {
      amCats = ["cleanser", focusAM, moist, "spf"];
      pmCats = ["cleanser", focusPM, moist];
    } else if (a.budget_time === "standard") {
      amCats = ["cleanser", "toner", focusAM, moist, "spf"];
      pmCats = ["cleanser", focusPM, secPM, moist];
    } else {
      amCats = ["cleanser", "toner", focusAM, secAM, "eye-cream", moist, "spf"];
      pmCats = ["cleanser-oil", "cleanser", focusPM, secPM, sensitive ? "mask" : "facial-oil", moist];
    }

    amCats = dedupe(amCats);
    pmCats = dedupe(pmCats);

    const amSteps = amCats.map(cat => ({ cat, tag: tagFor(cat), product: findProduct(cat, a) }));
    const pmSteps = pmCats.map(cat => ({ cat, tag: tagFor(cat), product: findProduct(cat, a) }));

    return { amSteps, pmSteps, concerns, primary, secondary, sensitive };
  }

  function findProduct(category, a) {
    const candidates = PRODUCTS.filter(p => p.category === category);
    if (!candidates.length) return { name: "Formulary pick", key: "Curated for your profile", blurb: "" };
    let best = candidates[0], bestScore = -1;
    candidates.forEach(p => {
      let score = 0;
      if (p.types.includes(a.skinType)) score += 2;
      if (p.tiers.includes(a.spend)) score += 1;
      (a.concerns || []).forEach(c => { if (p.concerns.includes(c)) score += 1; });
      if (score > bestScore) { bestScore = score; best = p; }
    });
    return best;
  }

  function computeProfile(a) {
    let hydration = 65, oil = 35, sensitivity = 25, protection = 15;
    if (a.midday === "tight") hydration -= 30;
    if (a.midday === "shiny") { hydration += 5; oil += 35; }
    if (a.midday === "tzone") oil += 20;
    if (a.midday === "irritated") sensitivity += 35;
    if (a.concerns.includes("dehydration")) hydration -= 20;
    if (a.concerns.includes("redness")) sensitivity += 20;
    if (a.concerns.includes("acne")) oil += 10;
    if (a.skinType === "dry") { hydration -= 15; oil -= 20; }
    if (a.skinType === "oily") { oil += 20; hydration += 5; }
    if (a.skinType === "sensitive") sensitivity += 25;
    if (a.spf === "daily") protection = 90;
    else if (a.spf === "sometimes") protection = 50;
    else protection = 15;

    const clamp = n => Math.max(5, Math.min(95, n));
    return {
      hydration: clamp(hydration),
      oil: clamp(oil),
      sensitivity: clamp(sensitivity),
      protection: clamp(protection)
    };
  }

  function finishQuiz() {
    const profile = computeProfile(answers);
    const routine = buildRoutine(answers);

    renderMeters(profile);
    renderProfileNote(answers, routine);
    renderTickets(routine, answers);

    quizCard.style.display = "none";
    results.classList.add("active");
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderMeters(profile) {
    const meterList = document.getElementById("meterList");
    const rows = [
      ["Hydration", profile.hydration],
      ["Oil & shine", profile.oil],
      ["Sensitivity", profile.sensitivity],
      ["Sun protection habit", profile.protection]
    ];
    meterList.innerHTML = rows.map(([label, val]) => `
      <div class="meter-row">
        <div class="meter-top"><strong>${label}</strong><span>${val}/100</span></div>
        <div class="meter-track"><div class="meter-fill" style="width:${val}%"></div></div>
      </div>
    `).join("");
  }

  function renderProfileNote(a, routine) {
    const note = document.getElementById("profileNote");
    const concernText = routine.concerns.map(c => CONCERN_LABEL[c]).join(" and ");
    note.innerHTML = `
      <strong>Reading</strong>
      Your ${a.skinType} skin, paired with a focus on ${concernText}, points toward a routine built around
      steady hydration and one clear treatment step rather than piling on actives. ${routine.sensitive
        ? "Since sensitivity is in the mix, the plan below favors gentler, barrier-first ingredients over strong exfoliants or retinoids."
        : "You have more room to introduce active ingredients — just bring in anything new one at a time."}
    `;
  }

  function ticketHTML(title, steps, meta) {
    const minutes = Math.max(3, steps.length * 2);
    return `
      <div class="ticket">
        <div class="ticket-head">
          <div class="t-name">${title}</div>
          <div class="t-meta">FORMULARY LAB<br>${meta}</div>
        </div>
        <div class="ticket-sub">${steps.length} steps · about ${minutes} min</div>
        <ul class="ticket-list">
          ${steps.map((s, i) => `
            <li>
              <span class="step-no">${String(i + 1).padStart(2, "0")}</span>
              <span class="step-name">${s.product.name}</span>
              <span class="step-tag">${s.tag}</span>
            </li>
          `).join("")}
        </ul>
        <div class="ticket-foot"><span>${steps.length} steps · ${minutes} min</span><span>generated by AI</span></div>
      </div>
    `;
  }

  function renderTickets(routine, a) {
    const row = document.getElementById("ticketsRow");
    const id = `No. ${Math.floor(10000 + Math.random() * 89999)}`;
    row.innerHTML =
      ticketHTML("Morning routine", routine.amSteps, id) +
      ticketHTML("Evening routine", routine.pmSteps, id);
  }

  /* =======================================================================
     PRODUCT LIBRARY
  ======================================================================= */
  const filterBar = document.getElementById("filterBar");
  const productGrid = document.getElementById("productGrid");
  const productEmpty = document.getElementById("productEmpty");
  const FILTERS = [
    ["all", "All products"], ["acne", "Breakouts"], ["dullness", "Dullness"],
    ["aging", "Aging"], ["redness", "Redness"], ["dehydration", "Dehydration"], ["pores", "Pores"]
  ];
  let activeFilter = "all";

  filterBar.innerHTML = FILTERS.map(([val, label]) =>
    `<button class="chip${val === "all" ? " active" : ""}" data-filter="${val}">${label}</button>`
  ).join("");

  filterBar.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    filterBar.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
    renderProducts();
  });

  function renderProducts() {
    const list = activeFilter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.concerns.includes(activeFilter));
    productEmpty.style.display = list.length ? "none" : "block";
    productGrid.innerHTML = list.map(p => `
      <div class="product-card reveal in">
        <span class="cat">${p.category.replace("-", " ")}</span>
        <h4>${p.name}</h4>
        <span class="key">${p.key}</span>
        <p class="blurb">${p.blurb}</p>
        <span class="tier">${p.tiers.map(t => t[0].toUpperCase() + t.slice(1)).join(" · ")}</span>
      </div>
    `).join("");
  }
  renderProducts();

  /* =======================================================================
     TRACKER
  ======================================================================= */
  const trackerGrid = document.getElementById("trackerGrid");
  const streakNum = document.getElementById("streakNum");
  const resetTracker = document.getElementById("resetTracker");
  const TRACKER_KEY = "formulary_tracker_v1";
  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function loadTracker() {
    try {
      const raw = localStorage.getItem(TRACKER_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveTracker(data) {
    try { localStorage.setItem(TRACKER_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }
  function dateKey(d) {
    return d.toISOString().slice(0, 10);
  }

  let trackerData = loadTracker();

  function renderTracker() {
    const today = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      days.push(d);
    }
    trackerGrid.innerHTML = days.map(d => {
      const key = dateKey(d);
      const isToday = key === dateKey(today);
      const entry = trackerData[key] || { am: false, pm: false };
      return `
        <div class="day-col">
          <span class="dname">${DAY_NAMES[d.getDay()]}</span>
          <span class="ddate">${d.getMonth() + 1}/${d.getDate()}</span>
          <button class="check-btn ${entry.am ? "done" : ""} ${isToday ? "today" : ""}" data-key="${key}" data-part="am">AM</button>
          <button class="check-btn ${entry.pm ? "done" : ""} ${isToday ? "today" : ""}" data-key="${key}" data-part="pm">PM</button>
        </div>
      `;
    }).join("");
    computeStreak();
  }

  function computeStreak() {
    const today = new Date();
    let streak = 0;
    let cursor = new Date(today);
    const todayKey = dateKey(today);
    const todayDone = trackerData[todayKey] && trackerData[todayKey].am && trackerData[todayKey].pm;
    if (!todayDone) cursor.setDate(cursor.getDate() - 1);
    while (true) {
      const key = dateKey(cursor);
      const entry = trackerData[key];
      if (entry && entry.am && entry.pm) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    streakNum.textContent = streak;
  }

  trackerGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".check-btn");
    if (!btn) return;
    const { key, part } = btn.dataset;
    if (!trackerData[key]) trackerData[key] = { am: false, pm: false };
    trackerData[key][part] = !trackerData[key][part];
    saveTracker(trackerData);
    renderTracker();
  });

  resetTracker.addEventListener("click", () => {
    trackerData = {};
    saveTracker(trackerData);
    renderTracker();
  });

  renderTracker();

  /* =======================================================================
     GLOSSARY
  ======================================================================= */
  const glossaryList = document.getElementById("glossaryList");
  const glossarySearch = document.getElementById("glossarySearch");

  function renderGlossary(query) {
    const q = (query || "").trim().toLowerCase();
    const list = GLOSSARY.filter(g =>
      !q || g.term.toLowerCase().includes(q) || g.role.toLowerCase().includes(q)
    );
    glossaryList.innerHTML = list.length
      ? list.map(g => `
        <div class="glossary-row">
          <span class="term">${g.term}</span>
          <span class="role">${g.role}</span>
          <span class="caution">${g.caution}</span>
        </div>
      `).join("")
      : `<div class="glossary-row"><span class="role">No ingredient matches "${q}" — try a different term.</span></div>`;
  }
  glossarySearch.addEventListener("input", (e) => renderGlossary(e.target.value));
  renderGlossary("");

  /* =======================================================================
     ARTICLES
  ======================================================================= */
  const articleGrid = document.getElementById("articleGrid");
  articleGrid.innerHTML = ARTICLES.map((a, i) => `
    <div class="article-card reveal in">
      <span class="tag">${a.tag} read</span>
      <h4>${a.title}</h4>
      <p class="excerpt" id="excerpt-${i}">${a.excerpt}</p>
      <p class="full" id="full-${i}">${a.body}</p>
      <button class="toggle" data-i="${i}">Read more</button>
    </div>
  `).join("");

  articleGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle");
    if (!btn) return;
    const i = btn.dataset.i;
    const excerpt = document.getElementById(`excerpt-${i}`);
    const full = document.getElementById(`full-${i}`);
    const isOpen = full.classList.toggle("open");
    excerpt.style.display = isOpen ? "none" : "block";
    btn.textContent = isOpen ? "Read less" : "Read more";
  });

  /* =======================================================================
     CHAT ASSISTANT (rule-based retrieval AI)
  ======================================================================= */
  const chatToggle = document.getElementById("chatToggle");
  const chatPanel = document.getElementById("chatPanel");
  const chatClose = document.getElementById("chatClose");
  const chatBody = document.getElementById("chatBody");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatQuick = document.getElementById("chatQuick");

  let chatOpened = false;
  const QUICK_PROMPTS = ["Retinol basics", "Layering order", "Patch testing", "Acne tips"];

  chatQuick.innerHTML = QUICK_PROMPTS.map(p => `<button type="button" data-p="${p}">${p}</button>`).join("");

  function addMessage(text, who) {
    const div = document.createElement("div");
    div.className = `msg ${who}`;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function answerFor(message) {
    const msg = message.toLowerCase();
    let best = null, bestScore = 0;
    SKIN_KB.forEach(entry => {
      let score = 0;
      entry.tags.forEach(tag => { if (msg.includes(tag)) score += tag.length; });
      if (score > bestScore) { bestScore = score; best = entry; }
    });
    if (best) return best.answer;
    return "I don't have a confident answer for that one. Try asking about retinol, vitamin C, layering order, patch testing, or a concern like acne, dryness, or sensitivity — or take the Skin Quiz above for a full personalized routine.";
  }

  function openChat() {
    chatPanel.classList.add("open");
    chatToggle.setAttribute("aria-expanded", "true");
    if (!chatOpened) {
      addMessage("Hi, I'm the Formulary assistant. Ask me about an ingredient, routine order, or a specific skin concern.", "bot");
      chatOpened = true;
    }
  }
  function closeChat() {
    chatPanel.classList.remove("open");
    chatToggle.setAttribute("aria-expanded", "false");
  }

  chatToggle.addEventListener("click", () => {
    chatPanel.classList.contains("open") ? closeChat() : openChat();
  });
  chatClose.addEventListener("click", closeChat);

  chatQuick.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-p]");
    if (!btn) return;
    const text = btn.dataset.p;
    addMessage(text, "user");
    setTimeout(() => addMessage(answerFor(text), "bot"), 260);
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    chatInput.value = "";
    setTimeout(() => addMessage(answerFor(text), "bot"), 260);
  });

});
