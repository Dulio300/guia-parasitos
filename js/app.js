/* ==========================================================================
   CONTROLADOR PRINCIPAL — NAVEGACIÓN, MODOS, CAJÓN ÍNDICE, MODALES Y TOOLTIPS
   ========================================================================== */

(function () {
  const DATA = window.PARASITO_DATA;
  const RENDERERS = window.PARASITO_RENDERERS;
  const escapeHtml = RENDERERS.escapeHtml;

  const state = {
    mode: "slides", // "slides" | "guide"
    slideIndex: 0,
    avlSpeciesKey: "naegleria",
    dxSpecimenFilter: "all",
    masterTableGroup: "all",
    masterTableQuery: "",
    glossaryQuery: "",
    indexQuery: "",
    activePopoverTrigger: null,
    popoverPinned: false,
    sim: {
      mode: "study",
      filter: "all",
      caseOrder: [],
      caseIdx: 0,
      answers: {},
      caseEvaluated: {},
      examSubmitted: false,
      showResults: false
    }
  };

  /* ========================================================================
     MOTOR DE ESTADO DEL SIMULADOR (29 CASOS REALES · 116 REACTIVOS)
     ======================================================================== */
  const SIM_ALL_CASES = (window.PARASITO_SIMULADOR && window.PARASITO_SIMULADOR.CASES) || [];
  const SIM_CASE_MAP = {};
  SIM_ALL_CASES.forEach((c) => {
    SIM_CASE_MAP[c.id] = c;
  });

  function initSimOrder(filterKey, shuffle = false) {
    const sim = state.sim;
    let filtered = SIM_ALL_CASES;
    if (filterKey === "agentes") filtered = SIM_ALL_CASES.filter((c) => c.bank === "agentes");
    else if (filterKey === "tecnicas") filtered = SIM_ALL_CASES.filter((c) => c.bank === "tecnicas");
    else if (["protozoarios", "nematodos", "cestodos", "trematodos"].includes(filterKey)) {
      filtered = SIM_ALL_CASES.filter((c) => c.group === filterKey);
    } else if (filterKey === "missed") {
      const missedIds = computeSimStats().missedCaseIds;
      filtered = missedIds.map((id) => SIM_CASE_MAP[id]).filter(Boolean);
    }

    const ids = filtered.map((c) => c.id);
    if (shuffle) {
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = ids[i];
        ids[i] = ids[j];
        ids[j] = tmp;
      }
    }
    sim.filter = filterKey;
    sim.caseOrder = ids;
    sim.caseIdx = 0;
    sim.showResults = false;
  }

  function getActiveSimCases() {
    if (!state.sim.caseOrder.length && state.sim.filter !== "missed") {
      initSimOrder(state.sim.filter || "all", false);
    }
    return state.sim.caseOrder.map((id) => SIM_CASE_MAP[id]).filter(Boolean);
  }

  function computeSimStats() {
    const sim = state.sim;
    const activeCases = getActiveSimCases();
    let answeredTotal = 0;
    let gradedTotal = 0;
    let correctTotal = 0;
    let completedCases = 0;
    const missedCaseIds = [];

    const bankBuckets = {
      agentes: { label: "Bloque 1 · Agentes (17)", cases: 0, answered: 0, correct: 0, total: 0 },
      tecnicas: { label: "Bloque 2 · Técnicas y CPS (12)", cases: 0, answered: 0, correct: 0, total: 0 }
    };
    const groupBuckets = {
      protozoarios: { label: "Protozoarios", cases: 0, answered: 0, correct: 0, total: 0 },
      nematodos: { label: "Nematodos", cases: 0, answered: 0, correct: 0, total: 0 },
      cestodos: { label: "Cestodos", cases: 0, answered: 0, correct: 0, total: 0 },
      trematodos: { label: "Trematodos", cases: 0, answered: 0, correct: 0, total: 0 }
    };

    activeCases.forEach((c) => {
      const cAns = sim.answers[c.id] || {};
      const cAnsweredCount = Object.keys(cAns).length;
      const isExamCaseGraded = sim.mode === "exam" && (sim.examSubmitted || sim.caseEvaluated[c.id]);
      if (cAnsweredCount === c.questions.length) completedCases++;

      const bBucket = bankBuckets[c.bank];
      const gBucket = groupBuckets[c.group];
      if (bBucket) {
        bBucket.cases++;
        bBucket.total += c.questions.length;
      }
      if (gBucket) {
        gBucket.cases++;
        gBucket.total += c.questions.length;
      }

      let hasMiss = false;
      c.questions.forEach((q, qIdx) => {
        const chosen = cAns[qIdx];
        const hasChosen = chosen !== undefined;
        if (hasChosen) {
          answeredTotal++;
          if (bBucket) bBucket.answered++;
          if (gBucket) gBucket.answered++;
        }

        const isGraded = sim.mode === "study" ? hasChosen : isExamCaseGraded;
        if (isGraded) {
          gradedTotal++;
          if (hasChosen && chosen === q.correct) {
            correctTotal++;
            if (bBucket) bBucket.correct++;
            if (gBucket) gBucket.correct++;
          } else {
            hasMiss = true;
          }
        }
      });

      if (hasMiss) missedCaseIds.push(c.id);
    });

    return {
      possibleTotal: activeCases.length * 4,
      answeredTotal,
      gradedTotal,
      correctTotal,
      completedCases,
      missedCaseIds,
      byBank: Object.values(bankBuckets).filter((b) => b.cases > 0),
      byGroup: Object.values(groupBuckets).filter((g) => g.cases > 0)
    };
  }

  function buildSimView() {
    const activeCases = getActiveSimCases();
    if (state.sim.caseIdx >= activeCases.length) {
      state.sim.caseIdx = Math.max(0, activeCases.length - 1);
    }
    return {
      mode: state.sim.mode,
      filter: state.sim.filter,
      activeCases,
      caseIdx: state.sim.caseIdx,
      answers: state.sim.answers,
      caseEvaluated: state.sim.caseEvaluated,
      examSubmitted: state.sim.examSubmitted,
      showResults: state.sim.showResults,
      stats: computeSimStats()
    };
  }

  /* Referencias DOM */
  const dom = {
    body: document.body,
    btnBrandHome: document.getElementById("btnBrandHome"),
    btnModeSlides: document.getElementById("btnModeSlides"),
    btnModeGuide: document.getElementById("btnModeGuide"),
    quickTabs: document.getElementById("quickTabs"),
    btnMasterTable: document.getElementById("btnMasterTable"),
    btnGlossary: document.getElementById("btnGlossary"),
    glossaryCountBadge: document.getElementById("glossaryCountBadge"),
    btnOpenIndex: document.getElementById("btnOpenIndex"),
    btnCloseIndex: document.getElementById("btnCloseIndex"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    indexDrawer: document.getElementById("indexDrawer"),
    indexSearchInput: document.getElementById("indexSearchInput"),
    indexDrawerBody: document.getElementById("indexDrawerBody"),
    slideStage: document.getElementById("slideStage"),
    slideCanvas: document.getElementById("slideCanvas"),
    guideStage: document.getElementById("guideStage"),
    guideContainer: document.getElementById("guideContainer"),
    btnPrevSlide: document.getElementById("btnPrevSlide"),
    btnNextSlide: document.getElementById("btnNextSlide"),
    slideCounter: document.getElementById("slideCounter"),
    slideLabel: document.getElementById("slideLabel"),
    btnFullscreen: document.getElementById("btnFullscreen"),
    masterTableModal: document.getElementById("masterTableModal"),
    masterTableFilters: document.getElementById("masterTableFilters"),
    masterTableSearch: document.getElementById("masterTableSearch"),
    masterTableBody: document.getElementById("masterTableBody"),
    glossaryModal: document.getElementById("glossaryModal"),
    glossarySearch: document.getElementById("glossarySearch"),
    glossaryModalBody: document.getElementById("glossaryModalBody"),
    lightboxModal: document.getElementById("lightboxModal"),
    lightboxKicker: document.getElementById("lightboxKicker"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxDesc: document.getElementById("lightboxDesc"),
    lightboxMeta: document.getElementById("lightboxMeta"),
    popover: document.getElementById("interactivePopover"),
    popoverTag: document.getElementById("popoverTag"),
    popoverTitle: document.getElementById("popoverTitle"),
    popoverBody: document.getElementById("popoverBody"),
    popoverMeta: document.getElementById("popoverMeta"),
    btnClosePopover: document.getElementById("btnClosePopover")
  };

  /* ========================================================================
     UTILIDADES DE NAVEGACIÓN Y ESTADO
     ======================================================================== */
  function findSlideIndexById(slideId) {
    return DATA.SLIDES.findIndex((s) => s.id === slideId);
  }

  function formatTwoDigits(n) {
    return String(n).padStart(2, "0");
  }

  function updateHash() {
    const slide = DATA.SLIDES[state.slideIndex];
    if (!slide) return;
    const prefix = state.mode === "guide" ? "guia/" : "";
    const targetHash = `#${prefix}${slide.id}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }

  function syncFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) return;

    if (raw === "guia") {
      setMode("guide", { updateUrl: false });
      return;
    }

    if (raw.startsWith("guia/")) {
      const targetId = raw.slice(5);
      const idx = findSlideIndexById(targetId);
      if (idx >= 0) state.slideIndex = idx;
      setMode("guide", { updateUrl: false, scrollToSlideId: targetId });
      return;
    }

    const mappedId = DATA.SECTION_ENTRY[raw] || raw;
    const idx = findSlideIndexById(mappedId);
    if (idx >= 0) {
      state.slideIndex = idx;
      setMode("slides", { updateUrl: false });
    }
  }

  /* ========================================================================
     MODO DIAPOSITIVAS vs. MODO GUÍA COMPLETA
     ======================================================================== */
  function setMode(mode, options = {}) {
    const { updateUrl = true, scrollToSlideId = null } = options;
    state.mode = mode === "guide" ? "guide" : "slides";
    hidePopover();

    const isGuide = state.mode === "guide";
    dom.body.classList.toggle("mode-guide", isGuide);
    dom.body.classList.toggle("mode-slides", !isGuide);

    dom.btnModeSlides.classList.toggle("is-active", !isGuide);
    dom.btnModeSlides.setAttribute("aria-selected", String(!isGuide));
    dom.btnModeGuide.classList.toggle("is-active", isGuide);
    dom.btnModeGuide.setAttribute("aria-selected", String(isGuide));

    dom.slideStage.hidden = isGuide;
    dom.guideStage.hidden = !isGuide;

    if (isGuide) {
      renderGuideView();
      if (scrollToSlideId) {
        scrollToGuideSection(scrollToSlideId);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } else {
      renderCurrentSlide();
    }

    updateActiveQuickTab();
    if (updateUrl) updateHash();
  }

  function scrollToGuideSection(slideId) {
    const target =
      document.getElementById(`guide-${slideId}`) ||
      (slideId === "generalidades" ? document.getElementById("generalidades") : null);
    if (!target) return;
    const topbarHeight = document.querySelector(".topbar")?.offsetHeight || 56;
    const y = target.getBoundingClientRect().top + window.scrollY - topbarHeight - 14;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  /* ========================================================================
     RENDERIZADO DE DIAPOSITIVA ACTUAL Y GUÍA COMPLETA
     ======================================================================== */
  function renderCurrentSlide() {
    const slide = DATA.SLIDES[state.slideIndex];
    if (!slide) return;

    dom.slideCanvas.className = "slide-canvas";
    if (slide.accent === "cobalt") dom.slideCanvas.classList.add("slide-canvas--cobalt");
    else if (slide.accent === "carmine") dom.slideCanvas.classList.add("slide-canvas--carmine");
    else if (slide.accent === "ink") dom.slideCanvas.classList.add("slide-canvas--ink");
    if (slide.section === "teoria" && slide.populated) {
      dom.slideCanvas.classList.add("slide-canvas--teoria");
    } else if (slide.section === "laboratorio" && slide.populated) {
      dom.slideCanvas.classList.add("slide-canvas--laboratorio");
    } else if (slide.section === "tecnicas" && slide.populated) {
      dom.slideCanvas.classList.add("slide-canvas--tecnicas");
    } else if (slide.section === "simulador" && slide.populated) {
      dom.slideCanvas.classList.add("slide-canvas--simulador");
    }

    dom.slideCanvas.innerHTML = RENDERERS.renderSlide(slide, {
      isGuideMode: false,
      activeAvlKey: state.avlSpeciesKey,
      dxSpecimenFilter: state.dxSpecimenFilter,
      simView: slide.section === "simulador" ? buildSimView() : null
    });
    dom.slideCanvas.scrollTop = 0;

    /* En móvil/tablet volvemos al inicio de la vista al cambiar diapositiva */
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const total = DATA.SLIDES.length;
    dom.slideCounter.textContent = `${formatTwoDigits(state.slideIndex + 1)} / ${formatTwoDigits(total)}`;
    dom.slideLabel.textContent = slide.shortTitle || slide.title;
    dom.btnPrevSlide.disabled = state.slideIndex <= 0;
    dom.btnNextSlide.disabled = state.slideIndex >= total - 1;

    updateActiveQuickTab();
    renderIndexDrawer();
  }

  let guideRendered = false;
  function renderGuideView() {
    if (!guideRendered) {
      dom.guideContainer.innerHTML = RENDERERS.renderFullGuide();
      guideRendered = true;
    }
  }

  function updateActiveQuickTab() {
    const currentSlide = DATA.SLIDES[state.slideIndex];
    const currentSection = currentSlide ? currentSlide.section : "portada";
    dom.quickTabs.querySelectorAll(".quick-tab").forEach((btn) => {
      const isMatch = btn.dataset.section === currentSection;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-current", isMatch ? "page" : "false");
    });
  }

  function goToSlideById(slideId) {
    const idx = findSlideIndexById(slideId);
    if (idx < 0) return;
    state.slideIndex = idx;
    hidePopover();

    if (state.mode === "guide") {
      renderGuideView();
      updateActiveQuickTab();
      renderIndexDrawer();
      scrollToGuideSection(slideId);
    } else {
      renderCurrentSlide();
    }
    updateHash();
  }

  function stepSlide(delta) {
    if (state.mode !== "slides") return;
    const next = state.slideIndex + delta;
    if (next < 0 || next >= DATA.SLIDES.length) return;
    state.slideIndex = next;
    hidePopover();
    renderCurrentSlide();
    updateHash();
  }

  /* ========================================================================
     CAJÓN LATERAL: ≡ ÍNDICE
     ======================================================================== */
  function openIndexDrawer() {
    renderIndexDrawer();
    dom.drawerBackdrop.hidden = false;
    dom.indexDrawer.classList.add("is-open");
    dom.indexDrawer.setAttribute("aria-hidden", "false");
    dom.btnOpenIndex.setAttribute("aria-expanded", "true");
    setTimeout(() => dom.indexSearchInput?.focus(), 60);
  }

  function closeIndexDrawer() {
    dom.drawerBackdrop.hidden = true;
    dom.indexDrawer.classList.remove("is-open");
    dom.indexDrawer.setAttribute("aria-hidden", "true");
    dom.btnOpenIndex.setAttribute("aria-expanded", "false");
  }

  function renderIndexDrawer() {
    const q = state.indexQuery.trim().toLowerCase();
    const activeSlideId = DATA.SLIDES[state.slideIndex]?.id;

    const groups = [
      {
        title: "Inicio y Fundamentos",
        count: "3",
        items: DATA.SLIDES.filter((s) => s.section === "portada" || s.section === "generalidades")
      },
      {
        title: "02 Teoría · Protozoarios",
        count: "11",
        items: DATA.GROUPS.protozoarios
      },
      {
        title: "02 Teoría · Nematodos",
        count: "2",
        items: DATA.GROUPS.nematodos
      },
      {
        title: "02 Teoría · Cestodos",
        count: "2",
        items: DATA.GROUPS.cestodos
      },
      {
        title: "02 Teoría · Trematodos",
        count: "2",
        items: DATA.GROUPS.trematodos
      },
      {
        title: "03 Laboratorio · Ciclos CDC, Clínica y Farmacología",
        count: "17",
        items: DATA.GROUPS.laboratorio || DATA.SLIDES.filter((s) => s.section === "laboratorio")
      },
      {
        title: "04 Técnicas Dx · Temas de Laboratorio",
        count: "9",
        items: DATA.GROUPS.tecnicasTemas
      },
      {
        title: "04 Técnicas Dx · Síntesis Diagnóstica",
        count: "2",
        items: DATA.GROUPS.tecnicasSintesis
      },
      {
        title: "05 Simulador de Examen",
        count: "4/img",
        items: DATA.SLIDES.filter((s) => s.section === "simulador")
      }
    ];

    const html = groups
      .map((group) => {
        const filtered = group.items.filter((item) => {
          if (!q) return true;
          return (
            item.title.toLowerCase().includes(q) ||
            item.code.toLowerCase().includes(q) ||
            group.title.toLowerCase().includes(q)
          );
        });

        if (filtered.length === 0) return "";

        const itemsHtml = filtered
          .map((item) => {
            const slideNum = formatTwoDigits(findSlideIndexById(item.id) + 1);
            const isActive = item.id === activeSlideId ? "is-active" : "";
            const tag = item.populated ? "Activo" : "Listo";
            return `
              <li>
                <button type="button" class="drawer-item ${isActive}" data-drawer-goto="${escapeHtml(item.id)}">
                  <span class="drawer-item-num">${slideNum}</span>
                  <span class="drawer-item-label">${escapeHtml(item.title)}</span>
                  <span class="drawer-item-tag">${tag}</span>
                </button>
              </li>`;
          })
          .join("");

        return `
          <section class="drawer-group">
            <h3 class="drawer-group-title">
              <span>${escapeHtml(group.title)}</span>
              <span class="drawer-count">${escapeHtml(group.count)}</span>
            </h3>
            <ul class="drawer-list">${itemsHtml}</ul>
          </section>`;
      })
      .join("");

    dom.indexDrawerBody.innerHTML =
      html || `<p class="info-card-text">No se encontraron secciones para "${escapeHtml(state.indexQuery)}".</p>`;
  }

  /* ========================================================================
     MODAL: TABLA MAESTRA
     ======================================================================== */
  function openModal(modalEl) {
    closeIndexDrawer();
    hidePopover();
    modalEl.hidden = false;
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
  }

  function openLightbox({ kicker, src, title, desc, meta }) {
    if (!src) return;
    dom.lightboxKicker.textContent = kicker || "MICROGRAFÍA CDC DPDX · ZOOM";
    dom.lightboxTitle.textContent = title || "";
    dom.lightboxImg.src = src;
    dom.lightboxImg.alt = title || "";
    dom.lightboxDesc.textContent = desc || "";
    dom.lightboxMeta.textContent = meta || "CDC DPDx [4]";
    openModal(dom.lightboxModal);
  }

  function switchMicroTab(tabBtn) {
    const pane = tabBtn.closest(".micro-pane");
    if (!pane) return;

    pane.querySelectorAll(".micro-tab-btn").forEach((b) => {
      const isActive = b === tabBtn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });

    const src = tabBtn.dataset.imgSrc || "";
    const title = tabBtn.dataset.imgTitle || "";
    const desc = tabBtn.dataset.imgDesc || "";
    const source = tabBtn.dataset.imgSource || "CDC DPDx [4]";
    const label = tabBtn.textContent.trim();

    const imgEl = pane.querySelector(".micro-thumb-img");
    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = title;
    }

    pane.querySelectorAll("[data-lightbox-open]").forEach((trigger) => {
      trigger.dataset.lbSrc = src;
      trigger.dataset.lbTitle = title;
      trigger.dataset.lbDesc = desc;
      trigger.dataset.lbMeta = source;
    });

    const titleEl = pane.querySelector(".micro-caption-title");
    const descEl = pane.querySelector(".micro-caption-desc");
    const srcEl = pane.querySelector(".micro-caption-source");
    if (titleEl) titleEl.textContent = `${label}:`;
    if (descEl) descEl.textContent = desc;
    if (srcEl) srcEl.textContent = source;
  }

  function renderMasterTable() {
    const q = state.masterTableQuery.trim().toLowerCase();
    const rows = DATA.MASTER_TABLE_ROWS.filter((row) => {
      if (state.masterTableGroup !== "all" && row.group !== state.masterTableGroup) {
        return false;
      }
      if (!q) return true;
      return (
        row.species.toLowerCase().includes(q) ||
        row.groupLabel.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q) ||
        row.infectiveStage.toLowerCase().includes(q) ||
        row.diagnosticStage.toLowerCase().includes(q) ||
        row.goldStandard.toLowerCase().includes(q) ||
        row.treatment.toLowerCase().includes(q) ||
        (row.molecularTarget || "").toLowerCase().includes(q)
      );
    });

    const bodyRows = rows
      .map(
        (r) => `
        <tr>
          <td><strong>${escapeHtml(r.code)}</strong></td>
          <td><span class="group-tag group-tag--${escapeHtml(r.group)}">${escapeHtml(r.groupLabel)}</span></td>
          <td>
            <button type="button" class="term-link" data-table-goto="${escapeHtml(r.slideId)}" ${
              r.avlKey ? `data-table-avl="${escapeHtml(r.avlKey)}"` : ""
            }>
              ${escapeHtml(r.species)}
            </button>
          </td>
          <td>${escapeHtml(r.infectiveStage)}</td>
          <td>${escapeHtml(r.diagnosticStage)}</td>
          <td>${escapeHtml(r.goldStandard)}</td>
          <td>${escapeHtml(r.treatment)}</td>
          <td>${escapeHtml(r.molecularTarget || "—")}</td>
        </tr>`
      )
      .join("");

    dom.masterTableBody.innerHTML = `
      <div class="table-scroll">
        <table class="master-table">
          <thead>
            <tr>
              <th>Cód.</th>
              <th>Grupo</th>
              <th>Especie (19 spp)</th>
              <th>Estadio Infectante</th>
              <th>Estadio Diagnóstico</th>
              <th>Técnica de Elección</th>
              <th>Tratamiento 1.ª Línea</th>
              <th>Diana Molecular</th>
            </tr>
          </thead>
          <tbody>
            ${
              bodyRows ||
              `<tr><td colspan="8">Sin resultados para el filtro seleccionado.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;
  }

  /* ========================================================================
     MODAL: GLOSARIO
     ======================================================================== */
  function updateGlossaryBadge() {
    const count = Object.keys(DATA.GLOSSARY).length;
    dom.glossaryCountBadge.textContent = `(${count})`;
  }

  function renderGlossaryModal() {
    const q = state.glossaryQuery.trim().toLowerCase();
    const entries = Object.values(DATA.GLOSSARY).filter((item) => {
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });

    const cardsHtml = entries
      .map(
        (item) => `
        <article class="glossary-card">
          <h3 class="glossary-term">${escapeHtml(item.term)}</h3>
          <p class="glossary-def">${escapeHtml(item.definition)}</p>
          <p class="glossary-ref">${escapeHtml(item.ref)}</p>
        </article>`
      )
      .join("");

    dom.glossaryModalBody.innerHTML = `
      <div class="glossary-list">
        ${cardsHtml || `<p class="info-card-text">No hay términos que coincidan con "${escapeHtml(state.glossaryQuery)}".</p>`}
      </div>
    `;
  }

  /* ========================================================================
     POPOVER INTERACTIVO (TÉRMINOS RESALTADOS Y CITAS [1])
     ======================================================================== */
  function positionPopover(triggerEl) {
    const rect = triggerEl.getBoundingClientRect();
    const popRect = dom.popover.getBoundingClientRect();
    const margin = 12;

    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 8);
    }

    let left = rect.left;
    if (left + popRect.width > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - popRect.width - margin);
    }

    dom.popover.style.top = `${Math.round(top)}px`;
    dom.popover.style.left = `${Math.round(left)}px`;
  }

  function showTermPopover(triggerEl, termKey, pinned = false) {
    const entry = DATA.GLOSSARY[termKey];
    if (!entry) return;

    state.activePopoverTrigger = triggerEl;
    state.popoverPinned = pinned;
    dom.popover.classList.remove("popover--cite");
    dom.popoverTag.textContent = "GLOSARIO CIENTÍFICO";
    dom.popoverTitle.textContent = entry.term;
    dom.popoverBody.textContent = entry.definition;
    dom.popoverMeta.textContent = entry.ref;
    dom.popover.hidden = false;
    positionPopover(triggerEl);
  }

  function showCitePopover(triggerEl, citeId, pinned = false) {
    const ref = DATA.REFERENCES[citeId];
    if (!ref) return;

    state.activePopoverTrigger = triggerEl;
    state.popoverPinned = pinned;
    dom.popover.classList.add("popover--cite");
    dom.popoverTag.textContent = `REFERENCIA APA 7 · [${ref.id}]`;
    dom.popoverTitle.textContent = ref.shortTitle;
    dom.popoverBody.textContent = ref.apa;
    dom.popoverMeta.textContent = "Fuente verificada · Parasitología Médica";
    dom.popover.hidden = false;
    positionPopover(triggerEl);
  }

  function hidePopover() {
    dom.popover.hidden = true;
    state.activePopoverTrigger = null;
    state.popoverPinned = false;
  }

  /* ========================================================================
     PANTALLA COMPLETA
     ======================================================================== */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function syncFullscreenLabel() {
    const textEl = dom.btnFullscreen.querySelector(".fs-text");
    if (!textEl) return;
    textEl.textContent = document.fullscreenElement ? "Salir pantalla" : "Pantalla completa";
  }

  /* ========================================================================
     EVENTOS GLOBALES
     ======================================================================== */
  function bindEvents() {
    /* Marca -> Portada */
    dom.btnBrandHome.addEventListener("click", () => {
      goToSlideById("portada");
    });

    /* Switch Diapositivas | Guía Completa */
    dom.btnModeSlides.addEventListener("click", () => setMode("slides"));
    dom.btnModeGuide.addEventListener("click", () => setMode("guide"));

    /* Pestañas rápidas */
    dom.quickTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".quick-tab");
      if (!btn) return;
      const section = btn.dataset.section;
      const targetId = DATA.SECTION_ENTRY[section];
      if (targetId) goToSlideById(targetId);
    });

    /* Botones barra inferior */
    dom.btnPrevSlide.addEventListener("click", () => stepSlide(-1));
    dom.btnNextSlide.addEventListener("click", () => stepSlide(1));
    dom.btnFullscreen.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", syncFullscreenLabel);

    /* Cajón Índice */
    dom.btnOpenIndex.addEventListener("click", openIndexDrawer);
    dom.btnCloseIndex.addEventListener("click", closeIndexDrawer);
    dom.drawerBackdrop.addEventListener("click", closeIndexDrawer);
    dom.indexSearchInput.addEventListener("input", (e) => {
      state.indexQuery = e.target.value;
      renderIndexDrawer();
    });
    dom.indexDrawerBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-drawer-goto]");
      if (!btn) return;
      const slideId = btn.dataset.drawerGoto;
      closeIndexDrawer();
      goToSlideById(slideId);
    });

    /* Modales Tabla Maestra y Glosario */
    dom.btnMasterTable.addEventListener("click", () => {
      renderMasterTable();
      openModal(dom.masterTableModal);
    });

    dom.btnGlossary.addEventListener("click", () => {
      renderGlossaryModal();
      openModal(dom.glossaryModal);
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        if (modal) closeModal(modal);
      });
    });

    [dom.masterTableModal, dom.glossaryModal, dom.lightboxModal].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    dom.masterTableFilters.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      state.masterTableGroup = chip.dataset.group;
      dom.masterTableFilters.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("is-active", c === chip);
      });
      renderMasterTable();
    });

    dom.masterTableSearch.addEventListener("input", (e) => {
      state.masterTableQuery = e.target.value;
      renderMasterTable();
    });

    dom.masterTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-table-goto]");
      if (!btn) return;
      const slideId = btn.dataset.tableGoto;
      if (btn.dataset.tableAvl) {
        state.avlSpeciesKey = btn.dataset.tableAvl;
      }
      closeModal(dom.masterTableModal);
      goToSlideById(slideId);
    });

    dom.glossarySearch.addEventListener("input", (e) => {
      state.glossaryQuery = e.target.value;
      renderGlossaryModal();
    });

    /* Delegación dentro de Diapositivas y Guía Completa */
    document.addEventListener("click", (e) => {
      /* Eventos interactivos del 05 Simulador */
      const simModeBtn = e.target.closest("[data-sim-mode]");
      if (simModeBtn) {
        const nextMode = simModeBtn.dataset.simMode === "exam" ? "exam" : "study";
        if (state.sim.mode !== nextMode) {
          state.sim.mode = nextMode;
          state.sim.examSubmitted = false;
          state.sim.showResults = false;
          renderCurrentSlide();
        }
        return;
      }

      const simFilterBtn = e.target.closest("[data-sim-filter]");
      if (simFilterBtn) {
        initSimOrder(simFilterBtn.dataset.simFilter || "all", false);
        renderCurrentSlide();
        return;
      }

      const simAnswerBtn = e.target.closest("[data-sim-answer]");
      if (simAnswerBtn && !simAnswerBtn.disabled) {
        const cId = simAnswerBtn.dataset.simCase;
        const qIdx = Number(simAnswerBtn.dataset.simAnswer);
        const optIdx = Number(simAnswerBtn.dataset.simOpt);
        if (!state.sim.answers[cId]) state.sim.answers[cId] = {};
        state.sim.answers[cId][qIdx] = optIdx;
        const prevScroll = dom.slideCanvas.scrollTop;
        renderCurrentSlide();
        dom.slideCanvas.scrollTop = prevScroll;
        return;
      }

      const simEvalCaseBtn = e.target.closest("[data-sim-eval-case]");
      if (simEvalCaseBtn) {
        const cId = simEvalCaseBtn.dataset.simEvalCase;
        state.sim.caseEvaluated[cId] = true;
        const prevScroll = dom.slideCanvas.scrollTop;
        renderCurrentSlide();
        dom.slideCanvas.scrollTop = prevScroll;
        return;
      }

      const simStepBtn = e.target.closest("[data-sim-step]");
      if (simStepBtn) {
        const delta = Number(simStepBtn.dataset.simStep);
        const active = getActiveSimCases();
        const nextIdx = state.sim.caseIdx + delta;
        if (nextIdx >= 0 && nextIdx < active.length) {
          state.sim.caseIdx = nextIdx;
          state.sim.showResults = false;
          renderCurrentSlide();
        }
        return;
      }

      const simActionBtn = e.target.closest("[data-sim-action]");
      if (simActionBtn) {
        const act = simActionBtn.dataset.simAction;
        if (act === "shuffle") {
          initSimOrder(state.sim.filter === "missed" ? "all" : state.sim.filter, true);
          renderCurrentSlide();
        } else if (act === "results") {
          if (state.sim.mode === "exam") state.sim.examSubmitted = true;
          state.sim.showResults = true;
          renderCurrentSlide();
        } else if (act === "back-to-quiz") {
          state.sim.showResults = false;
          renderCurrentSlide();
        } else if (act === "reset") {
          state.sim.answers = {};
          state.sim.caseEvaluated = {};
          state.sim.examSubmitted = false;
          state.sim.showResults = false;
          initSimOrder(state.sim.filter === "missed" ? "all" : state.sim.filter, false);
          renderCurrentSlide();
        } else if (act === "review-missed") {
          const missedIds = computeSimStats().missedCaseIds;
          if (missedIds.length > 0) {
            state.sim.mode = "study";
            state.sim.filter = "missed";
            state.sim.caseOrder = missedIds.slice();
            state.sim.caseIdx = 0;
            state.sim.showResults = false;
            missedIds.forEach((id) => {
              delete state.sim.answers[id];
              delete state.sim.caseEvaluated[id];
            });
            renderCurrentSlide();
          }
        }
        return;
      }

      const openSimBtn = e.target.closest('[data-action="open-simulador"]');
      if (openSimBtn) {
        const simIdx = findSlideIndexById("simulador");
        if (simIdx >= 0) {
          state.slideIndex = simIdx;
          setMode("slides");
        }
        return;
      }

      const dxFilterBtn = e.target.closest("[data-dx-specimen]");
      if (dxFilterBtn) {
        const filterVal = dxFilterBtn.dataset.dxSpecimen || "all";
        const frame = dxFilterBtn.closest(".dx-frame");
        if (frame) {
          if (state.mode === "slides") {
            state.dxSpecimenFilter = filterVal;
          }
          frame.querySelectorAll("[data-dx-specimen]").forEach((btn) => {
            btn.classList.toggle("is-active", btn === dxFilterBtn);
          });
          frame.querySelectorAll("tr[data-dx-row-group]").forEach((row) => {
            row.hidden = filterVal !== "all" && row.dataset.dxRowGroup !== filterVal;
          });
        }
        return;
      }

      const avlBtn = e.target.closest("[data-avl-select]");
      if (avlBtn) {
        state.avlSpeciesKey = avlBtn.dataset.avlSelect;
        hidePopover();
        renderCurrentSlide();
        return;
      }

      const microTab = e.target.closest(".micro-tab-btn[data-micro-tab]");
      if (microTab) {
        switchMicroTab(microTab);
        return;
      }

      const lbTrigger = e.target.closest("[data-lightbox-open]");
      if (lbTrigger) {
        openLightbox({
          kicker: lbTrigger.dataset.lbKicker,
          src: lbTrigger.dataset.lbSrc,
          title: lbTrigger.dataset.lbTitle,
          desc: lbTrigger.dataset.lbDesc,
          meta: lbTrigger.dataset.lbMeta
        });
        return;
      }

      const gotoBtn = e.target.closest("[data-goto-slide]");
      if (gotoBtn) {
        goToSlideById(gotoBtn.dataset.gotoSlide);
        return;
      }

      const guideBtn = e.target.closest('[data-action="open-guide"]');
      if (guideBtn) {
        setMode("guide");
        return;
      }

      const termBtn = e.target.closest(".term-link[data-term]");
      if (termBtn) {
        e.stopPropagation();
        if (state.activePopoverTrigger === termBtn && state.popoverPinned && !dom.popover.hidden) {
          hidePopover();
        } else {
          showTermPopover(termBtn, termBtn.dataset.term, true);
        }
        return;
      }

      const citeBtn = e.target.closest(".cite-link[data-cite]");
      if (citeBtn) {
        e.stopPropagation();
        if (state.activePopoverTrigger === citeBtn && state.popoverPinned && !dom.popover.hidden) {
          hidePopover();
        } else {
          showCitePopover(citeBtn, citeBtn.dataset.cite, true);
        }
        return;
      }

      if (!dom.popover.hidden && !e.target.closest("#interactivePopover")) {
        hidePopover();
      }
    });

    /* Hover en términos y citas (escritorio, si no hay un popover fijado por clic) */
    document.addEventListener("mouseover", (e) => {
      if (window.innerWidth < 1024 || state.popoverPinned) return;
      const termBtn = e.target.closest(".term-link[data-term]");
      if (termBtn) {
        showTermPopover(termBtn, termBtn.dataset.term, false);
        return;
      }
      const citeBtn = e.target.closest(".cite-link[data-cite]");
      if (citeBtn) {
        showCitePopover(citeBtn, citeBtn.dataset.cite, false);
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (window.innerWidth < 1024 || state.popoverPinned) return;
      const trigger = e.target.closest(".term-link[data-term], .cite-link[data-cite]");
      if (!trigger) return;
      const related = e.relatedTarget;
      if (related && (related.closest("#interactivePopover") || related === trigger)) return;
      hidePopover();
    });

    dom.btnClosePopover.addEventListener("click", hidePopover);

    /* Teclado: ← → para diapositivas, Esc para cerrar paneles */
    document.addEventListener("keydown", (e) => {
      const inInput =
        document.activeElement &&
        ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);

      if (e.key === "Escape") {
        hidePopover();
        closeIndexDrawer();
        closeModal(dom.masterTableModal);
        closeModal(dom.glossaryModal);
        closeModal(dom.lightboxModal);
        return;
      }

      if (inInput) return;

      const modalOpen =
        !dom.masterTableModal.hidden || !dom.glossaryModal.hidden || !dom.lightboxModal.hidden;
      if (modalOpen) return;

      if (e.key === "ArrowRight") {
        stepSlide(1);
      } else if (e.key === "ArrowLeft") {
        stepSlide(-1);
      }
    });

    /* Sincronización con cambios de hash del navegador */
    window.addEventListener("hashchange", syncFromHash);
  }

  /* ========================================================================
     INICIALIZACIÓN
     ======================================================================== */
  function init() {
    updateGlossaryBadge();
    bindEvents();
    if (window.location.hash) {
      syncFromHash();
    } else {
      renderCurrentSlide();
    }
  }

  init();
})();
