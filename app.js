(() => {
  const state = {
    data: null,
    track: "all",
    audience: "all",
    topic: "all",
    query: "",
    activeScenario: "mcp",
    quizAnswers: new Map(),
  };

  /* ---------- Color Scheme Toggle (Modern Web Guidance two-state override) ---------- */
  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      const val = localStorage.getItem("color-scheme");
      return val === "light" || val === "dark" ? val : null;
    } catch {
      return null;
    }
  }

  function applyColorSchemeMeta(scheme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = scheme ?? "light dark";
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const system = getSystemScheme();
      const rendered = getStoredScheme() ?? system;
      const target = rendered === "dark" ? "light" : "dark";

      try {
        if (target === system) {
          localStorage.removeItem("color-scheme");
          applyColorSchemeMeta(null);
        } else {
          localStorage.setItem("color-scheme", target);
          applyColorSchemeMeta(target);
        }
      } catch {
        applyColorSchemeMeta(target === system ? null : target);
      }
    });

    window.addEventListener("storage", (e) => {
      if (e.key === "color-scheme") {
        applyColorSchemeMeta(e.newValue === "light" || e.newValue === "dark" ? e.newValue : null);
      }
    });
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function formatInlineCode(str) {
    return escapeHtml(str).replace(
      /\b([a-z][a-z0-9_]*\.[a-z0-9_.]+|Poppy-[A-Za-z-]+|data-poppy-[a-z-]+|poppy:[a-z-]+|approval_declined|version_unsupported|version_mismatch|invalid_session|session_ended|offline_access|jwks_uri|Retry-After|poppy\.json)\b/g,
      "<code>$1</code>"
    );
  }

  /* ---------- Render Meta, Orientation & Extensions ---------- */
  function renderMeta(meta) {
    document.getElementById("header-checked").textContent = `Verified ${meta.lastCheckedLabel}`;
    document.getElementById("hero-subtitle").textContent = meta.subtitle;
    document.getElementById("stat-published").textContent = `Poppy ${meta.publishedBaseline.version}`;
    document.getElementById("stat-published-meta").textContent = `Published ${meta.publishedBaseline.publishedDate} · Frozen build target`;
    document.getElementById("stat-draft").textContent = `Draft ${meta.activeDraft.version}`;
    document.getElementById("stat-sha").textContent = meta.upstreamHead;
    document.getElementById("stat-checked").textContent = meta.lastCheckedLabel;
    const commitLink = document.getElementById("stat-commit-link");
    commitLink.href = meta.upstreamHeadUrl;

    const extList = document.getElementById("extensions-list");
    extList.innerHTML = meta.extensions
      .map(
        (ext) => `
        <article class="ext-card">
          <div class="ext-top">
            <a class="ext-name" href="${escapeHtml(ext.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ext.name)}</a>
            <span class="ext-ver">${escapeHtml(ext.version)}</span>
          </div>
          <p class="ext-role">${formatInlineCode(ext.role)}</p>
        </article>`
      )
      .join("");
  }

  function renderOrientation(orientation) {
    if (!orientation) return;
    document.getElementById("orientation-tldr").innerHTML = formatInlineCode(orientation.tldr);
    document.getElementById("orientation-links").innerHTML = orientation.officialLinks
      .map(
        (l) =>
          `<a class="orientation-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
      )
      .join("");
    document.getElementById("orientation-note").textContent = orientation.companionNote;
  }

  /* ---------- Interactive Stack Decision Helper & Comparison ---------- */
  function renderDecisionHelper(scenarios) {
    if (!scenarios?.length) return;
    const tabsEl = document.getElementById("decision-tabs");
    const panelEl = document.getElementById("decision-panel");
    const current = scenarios.find((s) => s.id === state.activeScenario) || scenarios[0];
    state.activeScenario = current.id;

    tabsEl.innerHTML = scenarios
      .map((s) => {
        const selected = s.id === current.id;
        return `<button type="button" role="tab" class="decision-tab" id="tab-${escapeHtml(s.id)}" aria-selected="${selected}" aria-controls="decision-panel" tabindex="${selected ? "0" : "-1"}" data-scenario="${escapeHtml(s.id)}">${escapeHtml(s.tab)}</button>`;
      })
      .join("");

    panelEl.setAttribute("aria-labelledby", `tab-${current.id}`);
    panelEl.innerHTML = `
      <h3 class="decision-headline">${escapeHtml(current.headline)}</h3>
      <div class="decision-grid">
        <div class="decision-block">
          <span class="decision-kicker">What Poppy adds</span>
          <p>${formatInlineCode(current.adds)}</p>
        </div>
        <div class="decision-block">
          <span class="decision-kicker">What stays unchanged</span>
          <p>${formatInlineCode(current.unchanged)}</p>
        </div>
        <div class="decision-block">
          <span class="decision-kicker">First concrete step</span>
          <p>${formatInlineCode(current.firstStep)}</p>
        </div>
        <div class="decision-block decision-block-warn">
          <span class="decision-kicker">Watch out for</span>
          <p>${formatInlineCode(current.watchOut)}</p>
        </div>
      </div>`;

    const tabButtons = Array.from(tabsEl.querySelectorAll('[role="tab"]'));
    tabButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        state.activeScenario = btn.dataset.scenario;
        renderDecisionHelper(scenarios);
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
        e.preventDefault();
        let next = idx;
        if (e.key === "ArrowRight") next = (idx + 1) % tabButtons.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + tabButtons.length) % tabButtons.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabButtons.length - 1;
        state.activeScenario = tabButtons[next].dataset.scenario;
        renderDecisionHelper(scenarios);
        tabsEl.querySelector(`#tab-${state.activeScenario}`)?.focus();
      });
    });
  }

  function renderComparison(comparison) {
    if (!comparison) return;
    document.getElementById("compare-takeaway").innerHTML = formatInlineCode(comparison.takeaway);
    renderDecisionHelper(comparison.scenarios);

    document.getElementById("compare-tbody").innerHTML = comparison.rows
      .map((r, idx) => {
        const cls = idx === 0 ? ' class="compare-row-poppy"' : "";
        return `
          <tr${cls}>
            <th scope="row">${escapeHtml(r.protocol)}</th>
            <td data-label="Layer"><strong>${escapeHtml(r.layer)}</strong></td>
            <td data-label="What it solves">${formatInlineCode(r.solves)}</td>
            <td data-label="What it doesn’t solve">${formatInlineCode(r.doesNotSolve)}</td>
            <td data-label="Relation to Poppy">${formatInlineCode(r.relationship)}</td>
          </tr>`;
      })
      .join("");
  }

  /* ---------- Draft 1.1 Breaking Radar & Clocks ---------- */
  function renderWatchlist(watchlist) {
    if (!watchlist?.length) return;
    const container = document.getElementById("watchlist-grid");
    container.innerHTML = watchlist
      .map(
        (w) => `
        <article class="watch-card watch-${escapeHtml(w.severity)}">
          <div class="watch-top">
            <span class="watch-badge watch-badge-${escapeHtml(w.severity)}">${escapeHtml(w.severityLabel)}</span>
            <span class="audience-pill">${escapeHtml(w.audience)}</span>
          </div>
          <h3 class="watch-title">${escapeHtml(w.title)}</h3>
          <p class="watch-summary">${formatInlineCode(w.summary)}</p>
          <p class="watch-action"><strong>Action:</strong> ${formatInlineCode(w.action)}</p>
          <div class="watch-foot">
            <code>@${escapeHtml(w.commit)}</code>
            <a class="watch-jump" href="#${escapeHtml(w.entryId)}">Inspect commit entry ↓</a>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------- Reality Check: Signals & Spec Gaps ---------- */
  function renderRealityCheck(rc) {
    if (!rc) return;
    document.getElementById("signals-list").innerHTML = rc.signals
      .map(
        (s) => `
        <article class="reality-card reality-signal">
          <span class="reality-kicker">${escapeHtml(s.label)}</span>
          <h4>${escapeHtml(s.title)}</h4>
          <p>${formatInlineCode(s.detail)}</p>
        </article>`
      )
      .join("");

    document.getElementById("gaps-list").innerHTML = rc.gaps
      .map(
        (g) => `
        <article class="reality-card reality-gap">
          <span class="reality-kicker">${escapeHtml(g.label)}</span>
          <h4>${escapeHtml(g.title)}</h4>
          <p>${formatInlineCode(g.detail)}</p>
        </article>`
      )
      .join("");
  }

  /* ---------- Render Versions Table ---------- */
  function renderVersions(versions) {
    const tbody = document.getElementById("versions-tbody");
    tbody.innerHTML = versions
      .map((v) => {
        const pillClass =
          v.status === "Published"
            ? "pill-published"
            : v.status === "Draft"
            ? "pill-draft"
            : "pill-frozen";
        return `
          <tr>
            <th scope="row">Poppy ${escapeHtml(v.id)}</th>
            <td data-label="Status"><span class="status-pill ${pillClass}">${escapeHtml(v.status)}</span></td>
            <td data-label="Official Date"><code>${escapeHtml(v.date)}</code></td>
            <td data-label="Key Milestones">${formatInlineCode(v.headline)}</td>
            <td data-label="Source"><a href="${escapeHtml(v.specUrl)}" target="_blank" rel="noopener noreferrer">Official docs ↗</a></td>
          </tr>`;
      })
      .join("");
  }

  /* ---------- Render Timeline ---------- */
  function matchesFilters(entry) {
    if (state.track !== "all" && entry.track !== state.track) return false;
    if (state.audience !== "all") {
      if (state.audience === "companies" && entry.audience !== "companies" && entry.audience !== "both") return false;
      if (state.audience === "agents" && entry.audience !== "agents" && entry.audience !== "both") return false;
      if (state.audience === "both" && entry.audience !== "both") return false;
      if (state.audience === "watch" && entry.audience !== "watch") return false;
    }
    if (state.topic !== "all" && !(entry.tags || []).includes(state.topic)) return false;
    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = [
        entry.title,
        entry.dateLabel,
        entry.summary,
        entry.implication,
        entry.commit,
        entry.audienceLabel,
        entry.impactLabel,
        entry.effort,
        ...(entry.points || []),
        ...(entry.tags || []),
        ...(entry.table ? entry.table.rows.flat() : []),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderEntryTable(table) {
    if (!table) return "";
    const headers = table.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join("");
    const rows = table.rows
      .map(
        (r) => `
        <tr>
          <th scope="row">${formatInlineCode(r[0])}</th>
          ${r
            .slice(1)
            .map((cell, idx) => `<td data-label="${escapeHtml(table.headers[idx + 1] || "")}">${formatInlineCode(cell)}</td>`)
            .join("")}
        </tr>`
      )
      .join("");
    return `
      <div tabindex="0" role="region" aria-label="${escapeHtml(table.caption || "Contract changes")}" class="table-wrapper">
        <table>
          <thead><tr>${headers}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function renderTimeline() {
    const container = document.getElementById("timeline-accordion");
    const emptyEl = document.getElementById("timeline-empty");
    const countEl = document.getElementById("timeline-count");

    const filtered = state.data.entries.filter(matchesFilters);
    const total = state.data.entries.length;
    countEl.textContent =
      filtered.length === total
        ? `Showing all ${total} verified checkpoints (newest first).`
        : `Showing ${filtered.length} of ${total} checkpoints.`;

    if (filtered.length === 0) {
      container.innerHTML = "";
      emptyEl.hidden = false;
      syncToggleAllButton();
      return;
    }

    emptyEl.hidden = true;
    const hashId = location.hash ? location.hash.slice(1) : "";

    container.innerHTML = filtered
      .map((entry, idx) => {
        const shouldOpen = hashId ? entry.id === hashId : idx < 2;
        const pointsHtml = entry.points?.length
          ? `<ul class="entry-points">${entry.points.map((p) => `<li>${formatInlineCode(p)}</li>`).join("")}</ul>`
          : "";
        const tableHtml = renderEntryTable(entry.table);
        const linksHtml = (entry.links || [])
          .map(
            (l) =>
              `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
          )
          .join("");
        const shaTag = entry.commit ? `<span class="entry-sha">@${escapeHtml(entry.commit)}</span>` : "";
        const impactTag = entry.impactLabel
          ? `<span class="impact-badge impact-${escapeHtml(entry.impact)}">${escapeHtml(entry.impactLabel)}</span>`
          : "";
        const audienceTag = entry.audienceLabel
          ? `<span class="audience-pill">${escapeHtml(entry.audienceLabel)}</span>`
          : "";
        const effortTag = entry.effort
          ? `<span class="effort-note">${escapeHtml(entry.effort)}</span>`
          : "";

        return `
          <details class="entry" id="${escapeHtml(entry.id)}" ${shouldOpen ? "open" : ""}>
            <summary>
              <div class="entry-summary-body">
                <div class="entry-meta">
                  <span class="entry-date">${escapeHtml(entry.dateLabel)}</span>
                  <span class="track-badge track-${escapeHtml(entry.track)}">${escapeHtml(entry.trackLabel)}</span>
                  ${impactTag}
                  ${audienceTag}
                  ${shaTag}
                </div>
                <span class="entry-title">${escapeHtml(entry.title)}</span>
                <p class="entry-teaser">${formatInlineCode(entry.summary)}</p>
              </div>
            </summary>
            <div class="entry-detail">
              <div class="implication-box">
                <div class="implication-head">
                  <strong>So what? (Product &amp; Eng take)</strong>
                  ${effortTag}
                </div>
                <p>${formatInlineCode(entry.implication)}</p>
              </div>
              ${pointsHtml}
              ${tableHtml}
              <div class="entry-links">
                ${linksHtml}
                <a class="anchor-link" href="#${escapeHtml(entry.id)}" aria-label="Direct link to ${escapeHtml(entry.title)}">#${escapeHtml(entry.id)}</a>
              </div>
            </div>
          </details>`;
      })
      .join("");

    syncToggleAllButton();
  }

  /* ---------- Expand / Collapse All (Invoker command + fallback) ---------- */
  function toggleAllEntries() {
    const accordion = document.getElementById("timeline-accordion");
    const btn = document.getElementById("toggle-all-btn");
    if (!accordion || !btn) return;
    const expand = btn.getAttribute("aria-expanded") !== "true";
    for (const details of accordion.querySelectorAll(":scope > details")) {
      details.open = expand;
    }
    syncToggleAllButton();
  }

  function syncToggleAllButton() {
    const accordion = document.getElementById("timeline-accordion");
    const btn = document.getElementById("toggle-all-btn");
    if (!accordion || !btn) return;
    const items = Array.from(accordion.querySelectorAll(":scope > details"));
    const allOpen = items.length > 0 && items.every((d) => d.open);
    btn.setAttribute("aria-expanded", String(allOpen));
  }

  function openEntryByHash() {
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initAccordionControls() {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command !== "--toggle-all") return;
        toggleAllEntries();
      },
      { capture: true }
    );

    if (!Object.hasOwn(HTMLButtonElement.prototype, "commandForElement")) {
      document.getElementById("toggle-all-btn")?.addEventListener("click", toggleAllEntries);
    }

    document.addEventListener(
      "toggle",
      (event) => {
        if (event.target.matches("#timeline-accordion > details")) {
          syncToggleAllButton();
        }
      },
      { capture: true }
    );

    window.addEventListener("hashchange", openEntryByHash);
  }

  /* ---------- Filters ---------- */
  function initFilters() {
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.track = chip.dataset.track;
        document.querySelectorAll(".filter-chip").forEach((c) => {
          c.setAttribute("aria-pressed", String(c === chip));
        });
        renderTimeline();
      });
    });

    document.getElementById("audience-select").addEventListener("change", (e) => {
      state.audience = e.target.value;
      renderTimeline();
    });

    document.getElementById("topic-select").addEventListener("change", (e) => {
      state.topic = e.target.value;
      renderTimeline();
    });

    document.getElementById("timeline-search").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderTimeline();
    });

    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.track = "all";
      state.audience = "all";
      state.topic = "all";
      state.query = "";
      document.getElementById("audience-select").value = "all";
      document.getElementById("topic-select").value = "all";
      document.getElementById("timeline-search").value = "";
      document.querySelectorAll(".filter-chip").forEach((c) => {
        c.setAttribute("aria-pressed", String(c.dataset.track === "all"));
      });
      renderTimeline();
    });
  }

  /* ---------- Interactive Quiz ---------- */
  function renderQuiz() {
    const container = document.getElementById("quiz-container");
    const scoreEl = document.getElementById("quiz-score");
    const quizzes = state.data.quizzes || [];

    const answered = state.quizAnswers.size;
    let correct = 0;
    for (const [qId, optIdx] of state.quizAnswers.entries()) {
      const q = quizzes.find((item) => item.id === qId);
      if (q && q.options[optIdx]?.correct) correct++;
    }
    scoreEl.textContent =
      answered === 0
        ? `0 / ${quizzes.length} answered`
        : `${correct} / ${answered} correct (${answered}/${quizzes.length} answered)`;

    container.innerHTML = quizzes
      .map((q) => {
        const picked = state.quizAnswers.has(q.id) ? state.quizAnswers.get(q.id) : null;
        const optsHtml = q.options
          .map((opt, idx) => {
            let cls = "quiz-opt";
            if (picked === idx) {
              cls += opt.correct ? " is-correct" : " is-wrong";
            }
            return `<button type="button" class="${cls}" data-quiz="${escapeHtml(q.id)}" data-idx="${idx}" aria-pressed="${picked === idx}">${formatInlineCode(opt.label)}</button>`;
          })
          .join("");

        let feedbackHtml = "";
        if (picked !== null) {
          const chosen = q.options[picked];
          feedbackHtml = `<p class="quiz-feedback ${chosen.correct ? "is-correct" : "is-wrong"}" role="status">${formatInlineCode(chosen.explanation)}</p>`;
        }

        return `
          <article class="quiz-card">
            <span class="quiz-topic">${escapeHtml(q.topic)}</span>
            <h3 class="quiz-q">${formatInlineCode(q.question)}</h3>
            <div class="quiz-options">${optsHtml}</div>
            ${feedbackHtml}
          </article>`;
      })
      .join("");

    container.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizAnswers.set(btn.dataset.quiz, Number(btn.dataset.idx));
        renderQuiz();
      });
    });
  }

  function initQuizReset() {
    document.getElementById("quiz-reset")?.addEventListener("click", () => {
      state.quizAnswers.clear();
      renderQuiz();
    });
  }

  /* ---------- Bootstrap ---------- */
  async function boot() {
    initThemeToggle();
    initAccordionControls();
    initFilters();
    initQuizReset();

    try {
      const res = await fetch("./data/timeline.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
      renderMeta(state.data.meta);
      renderOrientation(state.data.orientation);
      renderComparison(state.data.comparison);
      renderWatchlist(state.data.watchlist);
      renderRealityCheck(state.data.realityCheck);
      renderVersions(state.data.versions);
      renderTimeline();
      renderQuiz();
      if (location.hash) openEntryByHash();
    } catch (err) {
      document.getElementById("timeline-accordion").innerHTML =
        `<p class="empty-state">Unable to load <code>data/timeline.json</code> (${escapeHtml(err.message)}).</p>`;
    }
  }

  boot();
})();
