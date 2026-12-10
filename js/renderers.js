/* ==========================================================================
   RENDERIZADORES MODULARES — DIAPOSITIVAS Y GUÍA COMPLETA
   ========================================================================== */

window.PARASITO_RENDERERS = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     DIAPOSITIVA 01 — PORTADA (Réplica exacta del molde de referencia)
     ------------------------------------------------------------------------ */
  function renderPortada() {
    const cover = window.PARASITO_DATA.COVER;

    const metricsHtml = cover.metrics
      .map(
        (m) => `
        <div class="metric-card">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
        </div>`
      )
      .join("");

    const taxaHtml = cover.taxaPills
      .map(
        (t) => `
        <button type="button" class="taxon-pill" data-goto-slide="${escapeHtml(t.targetSlideId)}">
          ${escapeHtml(t.label)}
        </button>`
      )
      .join("");

    return `
      <article class="cover-card" aria-label="Portada de la Guía de Parasitología Médica">
        <div class="cover-badge">${escapeHtml(cover.badge)}</div>
        <h1 class="cover-title">${escapeHtml(cover.title)}</h1>
        <p class="cover-desc">${escapeHtml(cover.description)}</p>

        <div class="cover-metrics" aria-label="Métricas de la plataforma">
          ${metricsHtml}
        </div>

        <div class="cover-taxa" aria-label="Clasificación taxonómica">
          ${taxaHtml}
        </div>

        <div class="cover-actions">
          <button type="button" class="btn btn--primary" data-goto-slide="generalidades-biologia">
            Comenzar Presentación →
          </button>
          <button type="button" class="btn btn--outline" data-action="open-guide">
            Abrir en Modo Guía Completa
          </button>
          <button type="button" class="btn btn--emerald" data-goto-slide="simulador">
            Ir al Simulador (4 preg/img)
          </button>
        </div>

        <div class="tip-box" role="note">
          <strong>Tip interactivo:</strong> Pasa el ratón o haz clic sobre cualquier término resaltado
          (ej. <button type="button" class="term-link" data-term="trofozoito">trofozoíto</button> o
          <button type="button" class="term-link" data-term="quiste">quiste</button>) o cita
          <button type="button" class="cite-link" data-cite="1">[1]</button> para ver su definición científica y
          referencia bibliográfica. Usa las flechas <span class="kbd-hint">←</span> <span class="kbd-hint">→</span> del teclado para avanzar.
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     DIAPOSITIVA 02 — 01 GENERALIDADES · CONCEPTOS Y BIOLOGÍA
     ------------------------------------------------------------------------ */
  function renderGeneralidadesBiologia(slide) {
    const bio = window.PARASITO_DATA.GENERALIDADES.biologia;

    const topCardsHtml = bio.topCards
      .map(
        (c) => `
        <div class="gen-top-card gen-top-card--${escapeHtml(c.accent)}">
          <p class="gen-card-kicker">${escapeHtml(c.kicker)}</p>
          <h2 class="gen-card-title">${escapeHtml(c.title)}</h2>
          <p class="gen-card-text">${c.html}</p>
        </div>`
      )
      .join("");

    const conceptosHtml = bio.conceptos
      .map(
        (item) => `
        <li class="concept-item">
          <span class="concept-bullet" aria-hidden="true"></span>
          <div class="concept-content">
            <strong class="concept-label">${escapeHtml(item.label)}:</strong>
            <span>${item.html}</span>
          </div>
        </li>`
      )
      .join("");

    const fasesHtml = bio.fases
      .map(
        (f) => `
        <div class="phase-card phase-card--${escapeHtml(f.accent)}">
          <span class="phase-tag">${escapeHtml(f.tag)}</span>
          <h3 class="phase-title">${f.title}</h3>
          <p class="phase-text">${escapeHtml(f.text)}</p>
        </div>`
      )
      .join("");

    const reproHtml = bio.reproduccion
      .map(
        (r) => `
        <div class="repro-row">
          <div class="repro-head">
            <span class="repro-name">${r.name}</span>
            <span class="repro-badge">${escapeHtml(r.badge)}</span>
          </div>
          <p class="repro-desc">${r.html}</p>
        </div>`
      )
      .join("");

    return `
      <article class="section-frame section-frame--compact" data-slide-id="${escapeHtml(slide.id)}">
        <header class="section-header section-header--compact">
          <div>
            <span class="section-kicker section-kicker--emerald">01 GENERALIDADES · DIAPOSITIVA 1 DE 2</span>
            <h1 class="section-title">Conceptos Fundamentales y Biología de Protozoarios <button type="button" class="cite-link" data-cite="1">[1]</button><button type="button" class="cite-link" data-cite="3">[3]</button></h1>
          </div>
          <div class="gen-subnav" aria-label="Subsecciones de Generalidades">
            <button type="button" class="filter-chip is-active" data-goto-slide="generalidades-biologia">01.1 Conceptos y Biología</button>
            <button type="button" class="filter-chip" data-goto-slide="generalidades-taxonomia">01.2 Clasificación Taxonómica →</button>
          </div>
        </header>

        <!-- 3 tarjetas superiores -->
        <div class="gen-top-grid">
          ${topCardsHtml}
        </div>

        <!-- 2 columnas principales -->
        <div class="gen-split-grid">
          <!-- Columna izquierda: Conceptos Fundamentales -->
          <section class="gen-panel">
            <div class="gen-panel-head">
              <span class="gen-panel-kicker">MARCO CONCEPTUAL</span>
              <h2 class="gen-panel-title">Conceptos Fundamentales de Parasitología</h2>
            </div>
            <ul class="concept-list">
              ${conceptosHtml}
            </ul>
          </section>

          <!-- Columna derecha: Fases y Mecanismos de Reproducción -->
          <section class="gen-panel">
            <div class="gen-panel-head">
              <span class="gen-panel-kicker">CICLO CELULAR PROTOZOARIO</span>
              <h2 class="gen-panel-title">Fases y Mecanismos de Reproducción</h2>
            </div>
            <div class="phase-pair">
              ${fasesHtml}
            </div>
            <div class="repro-list">
              ${reproHtml}
            </div>
          </section>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     DIAPOSITIVA 03 — 01 GENERALIDADES · CLASIFICACIÓN TAXONÓMICA
     ------------------------------------------------------------------------ */
  function renderGeneralidadesTaxonomia(slide) {
    const tax = window.PARASITO_DATA.GENERALIDADES.taxonomia;

    const protoRowsHtml = tax.protozoarios
      .map((row) => {
        const agentsHtml = row.agents
          .map(
            (a) =>
              `<button type="button" class="agent-chip agent-chip--emerald" data-goto-slide="${escapeHtml(a.target)}">${escapeHtml(a.label)}</button>`
          )
          .join("");
        return `
          <tr>
            <td>
              <div class="tax-group-name">${escapeHtml(row.group)}</div>
              <div class="tax-group-sub">${escapeHtml(row.sub)}</div>
            </td>
            <td>${row.locomotion}</td>
            <td>
              <div class="tax-feature">${escapeHtml(row.feature)}</div>
              <div class="agent-chip-list">${agentsHtml}</div>
            </td>
          </tr>`;
      })
      .join("");

    const helmRowsHtml = tax.helmintos
      .map((row) => {
        const agentsHtml = row.agents
          .map(
            (a) =>
              `<button type="button" class="agent-chip agent-chip--cobalt" data-goto-slide="${escapeHtml(a.target)}">${escapeHtml(a.label)}</button>`
          )
          .join("");
        return `
          <tr>
            <td>
              <span class="group-tag ${escapeHtml(row.tagClass)}">${escapeHtml(row.sub)}</span>
              <div class="tax-group-name tax-group-name--mt">${escapeHtml(row.group)}</div>
            </td>
            <td>${row.morphology}</td>
            <td>
              <div class="tax-feature">${row.physiology}</div>
              <div class="agent-chip-list">${agentsHtml}</div>
            </td>
          </tr>`;
      })
      .join("");

    return `
      <article class="section-frame section-frame--compact" data-slide-id="${escapeHtml(slide.id)}">
        <header class="section-header section-header--compact">
          <div>
            <span class="section-kicker section-kicker--emerald">01 GENERALIDADES · DIAPOSITIVA 2 DE 2</span>
            <h1 class="section-title">Clasificación Taxonómica de Agentes de Importancia Médica <button type="button" class="cite-link" data-cite="1">[1]</button><button type="button" class="cite-link" data-cite="3">[3]</button></h1>
          </div>
          <div class="gen-subnav" aria-label="Subsecciones de Generalidades">
            <button type="button" class="filter-chip" data-goto-slide="generalidades-biologia">← 01.1 Conceptos y Biología</button>
            <button type="button" class="filter-chip is-active" data-goto-slide="generalidades-taxonomia">01.2 Clasificación Taxonómica</button>
          </div>
        </header>

        <div class="gen-tax-grid">
          <!-- Columna izquierda: Protozoarios por estructura de locomoción -->
          <section class="gen-panel gen-panel--emerald">
            <div class="gen-panel-head">
              <span class="gen-panel-kicker">REINO PROTOCTISTA · 11 SECCIONES</span>
              <h2 class="gen-panel-title">Protozoarios por Estructura de Locomoción</h2>
            </div>

            <div class="table-scroll">
              <table class="tax-table">
                <thead>
                  <tr>
                    <th>Grupo / Phylum</th>
                    <th>Locomoción</th>
                    <th>Rasgo clave y agentes (clic hacia 02 Teoría)</th>
                  </tr>
                </thead>
                <tbody>
                  ${protoRowsHtml}
                </tbody>
              </table>
            </div>

            <div class="tax-note-box">
              <div class="tax-note-body">
                <strong>${escapeHtml(tax.stramenopilesNote.title)}:</strong>
                <span>${tax.stramenopilesNote.text}</span>
              </div>
              <button type="button" class="agent-chip agent-chip--ink" data-goto-slide="${escapeHtml(tax.stramenopilesNote.agent.target)}">
                ${escapeHtml(tax.stramenopilesNote.agent.label)}
              </button>
            </div>
          </section>

          <!-- Columna derecha: Helmintos (Metazoarios Pluricelulares) -->
          <section class="gen-panel gen-panel--cobalt">
            <div class="gen-panel-head">
              <span class="gen-panel-kicker">METAZOARIOS PLURICELULARES · 6 SECCIONES</span>
              <h2 class="gen-panel-title">Clasificación de los Helmintos</h2>
            </div>

            <div class="helm-rule-banner">
              <strong>Principio diferencial:</strong> Los helmintos son metazoarios y <strong>NO se enquistan</strong>; sus formas de resistencia, dispersión y diagnóstico son <strong>huevos y estadios larvarios</strong> (o metacestodos).
            </div>

            <div class="table-scroll">
              <table class="tax-table">
                <thead>
                  <tr>
                    <th>Phylum / Clase</th>
                    <th>Morfología y simetría</th>
                    <th>Aparato digestivo, reproducción y agentes</th>
                  </tr>
                </thead>
                <tbody>
                  ${helmRowsHtml}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     02 TEORÍA — RENDERIZADOR DE PANEL DE MICROGRAFÍAS (APARTADO A / B)
     ------------------------------------------------------------------------ */
  function renderMicroPane(pane, paneId, accent = "emerald") {
    if (!pane || !Array.isArray(pane.items) || pane.items.length === 0) return "";
    const items = pane.items;
    const active = items[0] || {};

    const tabsHtml = items
      .map(
        (item, idx) => `
        <button
          type="button"
          class="micro-tab-btn ${idx === 0 ? "is-active" : ""}"
          data-micro-tab="${idx}"
          data-pane-id="${escapeHtml(paneId)}"
          data-img-src="${escapeHtml(item.src)}"
          data-img-title="${escapeHtml(item.title)}"
          data-img-desc="${escapeHtml(item.description)}"
          data-img-source="${escapeHtml(item.sourceNote || "CDC DPDx [4]")}"
          aria-pressed="${idx === 0 ? "true" : "false"}"
        >${escapeHtml(item.tabLabel)}</button>`
      )
      .join("");

    return `
      <div class="micro-pane micro-pane--${escapeHtml(accent)}" data-micro-pane="${escapeHtml(paneId)}">
        <div class="micro-pane-heading">${escapeHtml(pane.heading)}</div>
        <div class="micro-tabs" role="tablist" aria-label="${escapeHtml(pane.heading)}">
          ${tabsHtml}
        </div>
        <button
          type="button"
          class="micro-thumb-btn"
          data-lightbox-open="true"
          data-lb-kicker="${escapeHtml(pane.heading)}"
          data-lb-src="${escapeHtml(active.src || "")}"
          data-lb-title="${escapeHtml(active.title || "")}"
          data-lb-desc="${escapeHtml(active.description || "")}"
          data-lb-meta="${escapeHtml(active.sourceNote || "CDC DPDx [4]")}"
          aria-label="Ampliar ${escapeHtml(active.title || "")}"
        >
          <img class="micro-thumb-img" src="${escapeHtml(active.src || "")}" alt="${escapeHtml(active.title || "")}" loading="lazy" />
          <span class="zoom-chip" aria-hidden="true">ZOOM +</span>
        </button>
        <div class="micro-caption-box">
          <p class="micro-caption-text">
            <strong class="micro-caption-title">${escapeHtml(active.tabLabel || "")}:</strong>
            <span class="micro-caption-desc">${escapeHtml(active.description || "")}</span>
            <span class="micro-caption-source">${escapeHtml(active.sourceNote || "")}</span>
            <button
              type="button"
              class="inline-zoom-link"
              data-lightbox-open="true"
              data-lb-kicker="${escapeHtml(pane.heading)}"
              data-lb-src="${escapeHtml(active.src || "")}"
              data-lb-title="${escapeHtml(active.title || "")}"
              data-lb-desc="${escapeHtml(active.description || "")}"
              data-lb-meta="${escapeHtml(active.sourceNote || "CDC DPDx [4]")}"
            >[ZOOM +]</button>
          </p>
        </div>
      </div>
    `;
  }

  /* Renderizado de una ficha completa de agente (Protozoario o especie AVL) */
  function renderTeoriaAgentView(slide, dataView, options = {}) {
    const { isGuideMode = false, activeAvlKey = null, hideAvlTabs = false } = options;

    const sourcesHtml = (slide.sources || ["1", "2", "3", "4"])
      .map((id) => `<button type="button" class="cite-link" data-cite="${escapeHtml(id)}">[${escapeHtml(id)}]</button>`)
      .join(" ");

    const quickAccents = ["emerald", "cobalt", "carmine"];
    const quickCardsHtml = (dataView.quickCards || [])
      .map(
        (card, idx) => `
        <div class="teoria-quick-card teoria-quick-card--${quickAccents[idx] || "emerald"}">
          <p class="teoria-quick-label">${escapeHtml(card.label)}</p>
          <p class="teoria-quick-text">${card.html}</p>
        </div>`
      )
      .join("");

    const blockAccents = ["emerald", "cobalt", "ink", "diff"];
    const leftBlocksHtml = (dataView.leftBlocks || [])
      .map((block, idx) => {
        const isDiff = idx === dataView.leftBlocks.length - 1;
        const accentKey = isDiff ? "diff" : blockAccents[idx] || "emerald";
        const bulletsHtml = (block.bullets || [])
          .map(
            (b) => `
            <li class="teoria-bullet-item">
              <span class="teoria-bullet-dot" aria-hidden="true"></span>
              <span>${b}</span>
            </li>`
          )
          .join("");
        return `
          <section class="teoria-block-card teoria-block-card--${accentKey}">
            <h2 class="teoria-block-title">${escapeHtml(block.heading)}</h2>
            <ul class="teoria-bullet-list">
              ${bulletsHtml}
            </ul>
          </section>`;
      })
      .join("");

    let avlTabsHtml = "";
    if (slide.isMultiSpecies && !hideAvlTabs) {
      const currentKey = activeAvlKey || slide.speciesList[0].key;
      avlTabsHtml = `
        <div class="avl-switcher" role="tablist" aria-label="Seleccionar especie de Ameba de Vida Libre">
          <span class="avl-switcher-label">ESPECIE AVL:</span>
          ${slide.speciesList
            .map(
              (sp) => `
            <button
              type="button"
              class="avl-species-btn ${sp.key === currentKey ? "is-active" : ""}"
              data-avl-select="${escapeHtml(sp.key)}"
              data-slide-id="${escapeHtml(slide.id)}"
              role="tab"
              aria-selected="${sp.key === currentKey ? "true" : "false"}"
            ><em>${escapeHtml(sp.tabLabel)}</em></button>`
            )
            .join("")}
        </div>`;
    }

    const bw = dataView.bwDiagram || {};
    const panePrefix = `${slide.id}-${dataView.key || "main"}-${isGuideMode ? "g" : "s"}`;
    const displayName = dataView.scientificName || slide.title;
    const displayTitleHtml = dataView.displayTitleHtml || `<em>${escapeHtml(displayName)}</em>`;
    const displayDisease = dataView.disease || slide.disease || "";
    const taxonText = dataView.badge ? `${slide.taxonBadge} · ${dataView.badge}` : slide.taxonBadge;
    const kickerAccent =
      slide.accent === "cobalt"
        ? "section-kicker--cobalt"
        : slide.accent === "carmine"
        ? "section-kicker--carmine"
        : slide.accent === "ink"
        ? "section-kicker--ink"
        : "section-kicker--emerald";
    const hasPanelA = !!(dataView.panelA && Array.isArray(dataView.panelA.items) && dataView.panelA.items.length);
    const hasPanelB = !!(dataView.panelB && Array.isArray(dataView.panelB.items) && dataView.panelB.items.length);
    const isSingleMicro = (hasPanelA ? 1 : 0) + (hasPanelB ? 1 : 0) === 1;
    const microsSubTitle = isSingleMicro
      ? "Fase Vegetativa / Estadios Diagnósticos"
      : "Estadios Comparados al Microscopio";

    return `
      <article class="teoria-frame" data-slide-id="${escapeHtml(slide.id)}" data-avl-key="${escapeHtml(dataView.key || "")}">
        <div class="teoria-split">
          <!-- COLUMNA IZQUIERDA: ENCABEZADO + 3 TARJETAS RÁPIDAS + 4 BLOQUES -->
          <div class="teoria-left">
            <header class="teoria-head">
              <div class="teoria-meta-row">
                <span class="section-kicker ${kickerAccent} teoria-kicker-pill">02 TEORÍA · ${escapeHtml(slide.orderLabel || slide.code)} · ${escapeHtml(taxonText)}</span>
              </div>
              <h1 class="teoria-sci-title">${displayTitleHtml} <span class="teoria-sources">${sourcesHtml}</span></h1>
              <p class="teoria-disease">${escapeHtml(displayDisease)}</p>
              ${avlTabsHtml}
            </header>

            <div class="teoria-quick-grid">
              ${quickCardsHtml}
            </div>

            <div class="teoria-blocks-stack">
              ${leftBlocksHtml}
            </div>
          </div>

          <!-- COLUMNA DERECHA: PANEL VISUAL (ESTILO UNIFICADO CON APARTADO 01) -->
          <div class="teoria-right">
            <section class="visual-card visual-card--bw">
              <div class="visual-card-head">
                <div class="visual-head-text">
                  <span class="visual-card-kicker visual-card-kicker--emerald">ESQUEMA DESCRIPTIVO ANATÓMICO · CDC DPDx</span>
                  <h2 class="visual-card-title">Ciclo Biológico y Morfología Comparada</h2>
                </div>
                <button
                  type="button"
                  class="visual-zoom-btn"
                  data-lightbox-open="true"
                  data-lb-kicker="${escapeHtml(bw.title || "ESQUEMA ANATÓMICO CDC")}"
                  data-lb-src="${escapeHtml(bw.src || "")}"
                  data-lb-title="${escapeHtml(displayName)} — Esquema CDC"
                  data-lb-desc="${escapeHtml(bw.caption || "")}"
                  data-lb-meta="CDC DPDx [4]"
                >ZOOM +</button>
              </div>
              <button
                type="button"
                class="bw-stage-btn"
                data-lightbox-open="true"
                data-lb-kicker="${escapeHtml(bw.title || "ESQUEMA ANATÓMICO CDC")}"
                data-lb-src="${escapeHtml(bw.src || "")}"
                data-lb-title="${escapeHtml(displayName)} — Esquema CDC"
                data-lb-desc="${escapeHtml(bw.caption || "")}"
                data-lb-meta="CDC DPDx [4]"
                aria-label="Ampliar esquema CDC de ${escapeHtml(displayName)}"
              >
                <img class="bw-diagram-img" src="${escapeHtml(bw.src || "")}" alt="${escapeHtml(bw.alt || "")}" loading="lazy" />
              </button>
              <p class="bw-caption">${escapeHtml(bw.caption || "")}</p>
            </section>

            <section class="visual-card visual-card--micros">
              <div class="visual-card-head">
                <div class="visual-head-text">
                  <span class="visual-card-kicker visual-card-kicker--cobalt">MICROGRAFÍAS REALES · CDC DPDx</span>
                  <h2 class="visual-card-title">${escapeHtml(microsSubTitle)}</h2>
                </div>
              </div>
              <div class="micro-dual-grid ${isSingleMicro ? "micro-dual-grid--single" : ""}">
                ${hasPanelA ? renderMicroPane(dataView.panelA, `${panePrefix}-a`, "emerald") : ""}
                ${hasPanelB ? renderMicroPane(dataView.panelB, `${panePrefix}-b`, "cobalt") : ""}
              </div>
            </section>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     02 TEORÍA — 17 SECCIONES TAXONÓMICAS (19 ESPECIES)
     ------------------------------------------------------------------------ */
  function renderTeoria(slide, options = {}) {
    if (slide.populated) {
      if (slide.isMultiSpecies && Array.isArray(slide.speciesList)) {
        if (options.isGuideMode) {
          return slide.speciesList
            .map((sp) => renderTeoriaAgentView(slide, sp, { isGuideMode: true, hideAvlTabs: true }))
            .join('<hr class="guide-divider" />');
        }
        const activeKey = options.activeAvlKey || slide.speciesList[0].key;
        const speciesData = slide.speciesList.find((sp) => sp.key === activeKey) || slide.speciesList[0];
        return renderTeoriaAgentView(slide, speciesData, {
          isGuideMode: false,
          activeAvlKey: speciesData.key
        });
      }
      return renderTeoriaAgentView(slide, slide, options);
    }

    const groups = window.PARASITO_DATA.GROUPS;
    const kickerClass =
      slide.accent === "cobalt"
        ? "section-kicker--cobalt"
        : slide.accent === "carmine"
        ? "section-kicker--carmine"
        : slide.accent === "ink"
        ? "section-kicker--ink"
        : "section-kicker--emerald";

    const currentGroupSlides = groups[slide.group] || [];
    const groupNavHtml = currentGroupSlides
      .map((item) => {
        const isCurrent = item.id === slide.id ? "is-active" : "";
        return `<button type="button" class="filter-chip ${isCurrent}" data-goto-slide="${escapeHtml(item.id)}">${escapeHtml(item.code)} · ${escapeHtml(item.shortTitle.replace(/^\d+\s*\/\s*\d+\s*·\s*|^[A-Z]\d+\s*·\s*/, ""))}</button>`;
      })
      .join("");

    return `
      <article class="section-frame" data-slide-id="${escapeHtml(slide.id)}">
        <header class="section-header">
          <div>
            <span class="section-kicker ${kickerClass}">02 TEORÍA · ${escapeHtml(slide.groupLabel.toUpperCase())} · ${escapeHtml(slide.subgroup || "")} · ${escapeHtml(slide.orderLabel || slide.code)}</span>
            <h1 class="section-title"><em>${escapeHtml(slide.title)}</em></h1>
            <p class="section-subtitle">${escapeHtml(slide.summary)}</p>
          </div>
          <span class="status-badge">SECCIÓN ${escapeHtml(slide.orderLabel || slide.code)} · PASO 3B</span>
        </header>

        <div class="subfilter-bar" aria-label="Navegación rápida del grupo taxonómico">
          <button type="button" class="filter-chip ${slide.group === "protozoarios" ? "is-active" : ""}" data-goto-slide="teoria-p01">Protozoarios (11)</button>
          <button type="button" class="filter-chip ${slide.group === "nematodos" ? "is-active" : ""}" data-goto-slide="teoria-n01">Nematodos (2)</button>
          <button type="button" class="filter-chip ${slide.group === "cestodos" ? "is-active" : ""}" data-goto-slide="teoria-c01">Cestodos (2)</button>
          <button type="button" class="filter-chip ${slide.group === "trematodos" ? "is-active" : ""}" data-goto-slide="teoria-t01">Trematodos (2)</button>
        </div>

        <div class="subfilter-bar" aria-label="Secciones de ${escapeHtml(slide.groupLabel)}">
          ${groupNavHtml}
        </div>

        <div class="content-grid-2">
          <div class="info-card info-card--emerald">
            <p class="info-card-kicker">BLOQUE 1 · MORFOLOGÍA &amp; MICROGRAFÍA CDC DPDX</p>
            <h2 class="info-card-title">Estadios Morfológicos y Esquema CDC</h2>
            <p class="info-card-text">
              Espacio reservado para micrografías reales en <code>assets/</code>, dimensiones en micrómetros, rasgos clave y esquema anatómico CDC.
            </p>
          </div>

          <div class="info-card info-card--cobalt">
            <p class="info-card-kicker">BLOQUE 2 · CICLO DE VIDA</p>
            <h2 class="info-card-title">Fases Infectante y Diagnóstica</h2>
            <p class="info-card-text">
              Diagrama secuencial paso a paso resaltando vía de transmisión, reservorios,
              <button type="button" class="term-link" data-term="estadio_infectante">estadio infectante</button> y
              <button type="button" class="term-link" data-term="estadio_diagnostico">estadio diagnóstico</button>
              <button type="button" class="cite-link" data-cite="4">[4]</button>.
            </p>
          </div>

          <div class="info-card info-card--carmine">
            <p class="info-card-kicker">BLOQUE 3 · CLÍNICA PIVOTE Y DIAGNÓSTICO</p>
            <h2 class="info-card-title">Cuadro Clínico y Estándar de Oro</h2>
            <p class="info-card-text">
              Manifestaciones patognomónicas, complicaciones críticas, diagnóstico diferencial y método confirmatorio de laboratorio.
            </p>
          </div>

          <div class="info-card info-card--ink">
            <p class="info-card-kicker">BLOQUE 4 · FARMACOLOGÍA MOLECULAR</p>
            <h2 class="info-card-title">Tratamiento de Elección y Mecanismo</h2>
            <p class="info-card-text">
              Fármaco de primera línea, diana molecular antiparasitaria, alternativas terapéuticas y medidas de profilaxis con citas APA 7.
            </p>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     03 LABORATORIO — CICLOS BIOLÓGICOS CDC, CLÍNICA PIVOTE Y FARMACOLOGÍA
     ------------------------------------------------------------------------ */
  function renderLaboratorioAgentView(slide, dataView, options = {}) {
    const { hideAvlTabs = false, activeAvlKey = null } = options;

    const sourcesHtml = (slide.sources || ["1", "2", "3", "4"])
      .map((id) => `<button type="button" class="cite-link" data-cite="${escapeHtml(id)}">[${escapeHtml(id)}]</button>`)
      .join(" ");

    const quickAccents = ["emerald", "cobalt", "carmine"];
    const quickCardsHtml = (dataView.quickCards || [])
      .map(
        (card, idx) => `
        <div class="teoria-quick-card teoria-quick-card--${quickAccents[idx] || "emerald"}">
          <p class="teoria-quick-label">${escapeHtml(card.label)}</p>
          <p class="teoria-quick-text">${card.html}</p>
        </div>`
      )
      .join("");

    function renderLabBlock(block, accentClass) {
      if (!block) return "";
      const bulletsHtml = (block.bullets || [])
        .map(
          (b) => `
          <li class="teoria-bullet-item">
            <span class="teoria-bullet-dot" aria-hidden="true"></span>
            <span>${b}</span>
          </li>`
        )
        .join("");
      return `
        <section class="teoria-block-card ${accentClass}">
          <h2 class="teoria-block-title">${escapeHtml(block.heading)}</h2>
          <ul class="teoria-bullet-list">
            ${bulletsHtml}
          </ul>
        </section>`;
    }

    let avlTabsHtml = "";
    if (slide.isMultiSpecies && !hideAvlTabs) {
      const currentKey = activeAvlKey || slide.speciesList[0].key;
      avlTabsHtml = `
        <div class="avl-switcher" role="tablist" aria-label="Seleccionar especie de Ameba de Vida Libre">
          <span class="avl-switcher-label">ESPECIE AVL:</span>
          ${slide.speciesList
            .map(
              (sp) => `
            <button
              type="button"
              class="avl-species-btn ${sp.key === currentKey ? "is-active" : ""}"
              data-avl-select="${escapeHtml(sp.key)}"
              data-slide-id="${escapeHtml(slide.id)}"
              role="tab"
              aria-selected="${sp.key === currentKey ? "true" : "false"}"
            ><em>${escapeHtml(sp.tabLabel)}</em></button>`
            )
            .join("")}
        </div>`;
    }

    const cycleImg = dataView.cycleImage || {};
    const displayName = dataView.scientificName || slide.title;
    const displayTitleHtml = dataView.displayTitleHtml || `<em>${escapeHtml(displayName)}</em>`;
    const displayDisease = dataView.disease || slide.disease || "";
    const taxonText = dataView.badge ? `${slide.taxonBadge} · ${dataView.badge}` : slide.taxonBadge;
    const kickerAccent =
      slide.accent === "cobalt"
        ? "section-kicker--cobalt"
        : slide.accent === "carmine"
        ? "section-kicker--carmine"
        : slide.accent === "ink"
        ? "section-kicker--ink"
        : "section-kicker--emerald";

    const steps = dataView.routeSteps || [];
    const routeFlowHtml = steps
      .map((step, idx) => {
        const bulletsHtml = (step.bullets || [])
          .map(
            (b) => `
            <li class="route-step-bullet">
              <span class="route-step-dot" aria-hidden="true"></span>
              <span>${escapeHtml(b)}</span>
            </li>`
          )
          .join("");
        const arrowHtml =
          idx < steps.length - 1
            ? `<div class="route-arrow" aria-hidden="true"><span class="route-arrow-h">→</span><span class="route-arrow-v">↓</span></div>`
            : "";
        return `
          <div class="route-step-card route-step-card--${escapeHtml(step.phaseType || "transito")}">
            <h3 class="route-step-title">${escapeHtml(step.title)}</h3>
            <ul class="route-step-list">${bulletsHtml}</ul>
            <div class="route-phase-badge route-phase-badge--${escapeHtml(step.phaseType || "transito")}">
              ${escapeHtml(step.phaseLabel || "")}
            </div>
          </div>
          ${arrowHtml}`;
      })
      .join("");

    return `
      <article class="lab-frame" data-slide-id="${escapeHtml(slide.id)}" data-avl-key="${escapeHtml(dataView.key || "")}">
        <!-- ENCABEZADO UNIFICADO CON SECCIÓN 02 -->
        <header class="lab-head">
          <div class="lab-head-main">
            <div class="teoria-meta-row">
              <span class="section-kicker ${kickerAccent} teoria-kicker-pill">03 LABORATORIO · ${escapeHtml(slide.orderLabel || slide.code)} · ${escapeHtml(taxonText)}</span>
            </div>
            <h1 class="teoria-sci-title">${displayTitleHtml} <span class="teoria-sources">${sourcesHtml}</span></h1>
            <p class="teoria-disease">${escapeHtml(displayDisease)}</p>
            ${avlTabsHtml}
          </div>
          ${
            slide.teoriaSlideId
              ? `<button type="button" class="lab-morph-btn" data-goto-slide="${escapeHtml(slide.teoriaSlideId)}">Ver Morfología →</button>`
              : ""
          }
        </header>

        <!-- BLOQUE SUPERIOR: 2 COLUMNAS (~50% CLÍNICA/FARMACOLOGÍA | ~50% CICLO CDC EN ESPAÑOL) -->
        <div class="lab-top-grid">
          <div class="lab-col-left">
            <div class="teoria-quick-grid">
              ${quickCardsHtml}
            </div>
            ${renderLabBlock(dataView.clinicaBlock, "teoria-block-card--carmine")}
            ${renderLabBlock(dataView.tratamientoBlock, "teoria-block-card--diff")}
          </div>

          <div class="lab-col-right">
            <section class="visual-card visual-card--cycle">
              <div class="visual-card-head">
                <div class="visual-head-text">
                  <span class="visual-card-kicker visual-card-kicker--cobalt">CICLO BIOLÓGICO OFICIAL · CDC DPDx EN ESPAÑOL</span>
                  <h2 class="visual-card-title">Lámina Completa de Transmisión y Estadios</h2>
                </div>
                <button
                  type="button"
                  class="visual-zoom-btn"
                  data-lightbox-open="true"
                  data-lb-kicker="CICLO BIOLÓGICO OFICIAL · CDC DPDx EN ESPAÑOL"
                  data-lb-src="${escapeHtml(cycleImg.src || "")}"
                  data-lb-title="${escapeHtml(displayName)} — Ciclo Biológico CDC"
                  data-lb-desc="${escapeHtml(cycleImg.caption || "")}"
                  data-lb-meta="CDC DPDx en Español [4]"
                >ZOOM + / Pantalla Completa</button>
              </div>
              <button
                type="button"
                class="cycle-stage-btn"
                data-lightbox-open="true"
                data-lb-kicker="CICLO BIOLÓGICO OFICIAL · CDC DPDx EN ESPAÑOL"
                data-lb-src="${escapeHtml(cycleImg.src || "")}"
                data-lb-title="${escapeHtml(displayName)} — Ciclo Biológico CDC"
                data-lb-desc="${escapeHtml(cycleImg.caption || "")}"
                data-lb-meta="CDC DPDx en Español [4]"
                aria-label="Ampliar ciclo biológico CDC de ${escapeHtml(displayName)}"
              >
                <img class="cycle-diagram-img" src="${escapeHtml(cycleImg.src || "")}" alt="${escapeHtml(cycleImg.alt || "")}" loading="lazy" />
              </button>
              <p class="bw-caption">${escapeHtml(cycleImg.caption || "")}</p>
            </section>
          </div>
        </div>

        <!-- BLOQUE INFERIOR A TODO LO ANCHO: RUTA SECUENCIAL DEL CICLO BIOLÓGICO -->
        <section class="lab-route-band" aria-label="Ruta secuencial del ciclo biológico">
          <div class="lab-route-head">
            <div class="visual-head-text">
              <span class="visual-card-kicker visual-card-kicker--ink">BANDA SECUENCIAL · ESTADIOS Y TRÁNSITO ANATÓMICO</span>
              <h2 class="visual-card-title">Ruta Secuencial del Ciclo Biológico</h2>
            </div>
            <div class="route-legend" aria-label="Simbología de color de fases">
              <span class="legend-chip legend-chip--infectante">Fase Infectante</span>
              <span class="legend-chip legend-chip--transito">Tránsito / Desarrollo</span>
              <span class="legend-chip legend-chip--vegetativa">Fase Vegetativa / Adulta</span>
              <span class="legend-chip legend-chip--patogena">Fase Patógena / Alerta</span>
              <span class="legend-chip legend-chip--diagnostica">Fase Diagnóstica</span>
            </div>
          </div>
          <div class="lab-route-flow">
            ${routeFlowHtml}
          </div>
        </section>
      </article>
    `;
  }

  function renderLaboratorio(slide, options = {}) {
    if (slide.populated) {
      if (slide.isMultiSpecies && Array.isArray(slide.speciesList)) {
        if (options.isGuideMode) {
          return slide.speciesList
            .map((sp) => renderLaboratorioAgentView(slide, sp, { isGuideMode: true, hideAvlTabs: true }))
            .join('<hr class="guide-divider" />');
        }
        const activeKey = options.activeAvlKey || slide.speciesList[0].key;
        const speciesData = slide.speciesList.find((sp) => sp.key === activeKey) || slide.speciesList[0];
        return renderLaboratorioAgentView(slide, speciesData, {
          isGuideMode: false,
          activeAvlKey: speciesData.key
        });
      }
      return renderLaboratorioAgentView(slide, slide, options);
    }

    return `
      <article class="section-frame" data-slide-id="${escapeHtml(slide.id)}">
        <header class="section-header">
          <div>
            <span class="section-kicker section-kicker--cobalt">SECCIÓN 03 · CICLOS BIOLÓGICOS</span>
            <h1 class="section-title">${escapeHtml(slide.title)}</h1>
            <p class="section-subtitle">${escapeHtml(slide.summary || "")}</p>
          </div>
        </header>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     04 TÉCNICAS DX (9 Métodos Diagnósticos + 2 Diapositivas de Síntesis)
     Estética unificada con 01 Generalidades (100% plana, alto contraste)
     ------------------------------------------------------------------------ */
  function renderDxNavStrip(currentSlideId) {
    const temas = window.PARASITO_DATA.GROUPS.tecnicasTemas || [];
    const sintesis = window.PARASITO_DATA.GROUPS.tecnicasSintesis || [];
    const all = [...temas, ...sintesis];
    return `
      <div class="dx-nav-strip" aria-label="Navegación rápida de 04 Técnicas Dx">
        ${all
          .map((item) => {
            const isActive = item.id === currentSlideId ? "is-active" : "";
            const isSynth = item.subgroup === "sintesis" ? "dx-nav-pill--synth" : "";
            const label = item.subgroup === "sintesis" ? `Síntesis ${item.code.slice(1)}` : item.code;
            return `<button type="button" class="dx-nav-pill ${isSynth} ${isActive}" data-goto-slide="${escapeHtml(item.id)}" title="${escapeHtml(item.title)}">${escapeHtml(label)}</button>`;
          })
          .join("")}
      </div>`;
  }

  function renderTecnicaMethod(slide, options = {}) {
    const { isGuideMode = false } = options;
    const sourcesHtml = (slide.sources || ["1", "3", "4"])
      .map((id) => `<button type="button" class="cite-link" data-cite="${escapeHtml(id)}">[${escapeHtml(id)}]</button>`)
      .join(" ");

    const kickerAccent =
      slide.accent === "cobalt"
        ? "section-kicker--cobalt"
        : slide.accent === "carmine"
        ? "section-kicker--carmine"
        : "section-kicker--emerald";

    const quickAccents = ["emerald", "cobalt", "carmine"];
    const quickCardsHtml = (slide.quickCards || [])
      .map(
        (card, idx) => `
        <div class="teoria-quick-card teoria-quick-card--${quickAccents[idx] || "emerald"}">
          <p class="teoria-quick-label">${escapeHtml(card.label)}</p>
          <p class="teoria-quick-text">${card.html}</p>
        </div>`
      )
      .join("");

    function renderDxBullets(bullets) {
      return (bullets || [])
        .map(
          (b) => `
          <li class="teoria-bullet-item">
            <span class="teoria-bullet-dot" aria-hidden="true"></span>
            <span>${b}</span>
          </li>`
        )
        .join("");
    }

    const stepsHtml = (slide.steps || [])
      .map(
        (st) => `
        <div class="dx-step-box">
          <div class="dx-step-head">
            <span class="dx-step-num">${escapeHtml(st.num)}</span>
            <h3 class="dx-step-title">${escapeHtml(st.title)}</h3>
          </div>
          <p class="dx-step-text">${escapeHtml(st.text)}</p>
        </div>`
      )
      .join("");

    return `
      <article class="dx-frame" data-slide-id="${escapeHtml(slide.id)}">
        <header class="dx-head">
          <div class="dx-head-main">
            <span class="section-kicker ${kickerAccent}">04 TÉCNICAS DX · ${escapeHtml(slide.orderLabel)} · ${escapeHtml(slide.methodBadge)}</span>
            <h1 class="section-title">${escapeHtml(slide.title)} <span class="teoria-sources">${sourcesHtml}</span></h1>
            <p class="section-subtitle">${escapeHtml(slide.subtitle)}</p>
          </div>
          ${isGuideMode ? "" : renderDxNavStrip(slide.id)}
        </header>

        <div class="teoria-quick-grid dx-quick-grid">
          ${quickCardsHtml}
        </div>

        <div class="dx-split">
          <!-- COLUMNA IZQUIERDA: FUNDAMENTO + PARÁSITOS DE ELECCIÓN + ALERTA CRÍTICA -->
          <div class="dx-col-left">
            <section class="teoria-block-card teoria-block-card--cobalt">
              <h2 class="teoria-block-title">${escapeHtml(slide.fundamentoBlock.heading)}</h2>
              <ul class="teoria-bullet-list">
                ${renderDxBullets(slide.fundamentoBlock.bullets)}
              </ul>
            </section>

            <section class="teoria-block-card teoria-block-card--emerald">
              <h2 class="teoria-block-title">${escapeHtml(slide.parasitosBlock.heading)}</h2>
              <ul class="teoria-bullet-list">
                ${renderDxBullets(slide.parasitosBlock.bullets)}
              </ul>
            </section>

            <section class="dx-alert-card">
              <div class="dx-alert-head">
                <h2 class="dx-alert-title">${escapeHtml(slide.alertBlock.heading)}</h2>
                <span class="dx-alert-badge">ALERTA CRÍTICA</span>
              </div>
              <ul class="teoria-bullet-list dx-alert-list">
                ${renderDxBullets(slide.alertBlock.bullets)}
              </ul>
            </section>
          </div>

          <!-- COLUMNA DERECHA: ESQUEMA VECTORIAL PLANO SVG + PROCEDIMIENTO PASO A PASO -->
          <div class="dx-col-right">
            <section class="visual-card dx-svg-card">
              <div class="visual-card-head">
                <div class="visual-head-text">
                  <span class="visual-card-kicker visual-card-kicker--cobalt">ESQUEMA VECTORIAL PLANO · PRINCIPIO TÉCNICO</span>
                  <h2 class="visual-card-title">${escapeHtml(slide.svgTitle)}</h2>
                </div>
              </div>
              <div class="dx-svg-stage">
                ${slide.svgHtml}
              </div>
              <p class="bw-caption">${escapeHtml(slide.svgCaption)}</p>
            </section>

            <section class="visual-card dx-steps-card">
              <div class="visual-card-head">
                <div class="visual-head-text">
                  <span class="visual-card-kicker visual-card-kicker--emerald">PROTOCOLO OPERATIVO · 1 → 2 → 3 → 4 → 5</span>
                  <h2 class="visual-card-title">Procedimiento Operativo Paso a Paso</h2>
                </div>
              </div>
              <div class="dx-steps-grid">
                ${stepsHtml}
              </div>
            </section>
          </div>
        </div>
      </article>
    `;
  }

  function renderTecnicaSintesis01(slide, options = {}) {
    const { isGuideMode = false, dxSpecimenFilter = "all" } = options;
    const activeFilter = isGuideMode ? "all" : dxSpecimenFilter || "all";
    const sourcesHtml = (slide.sources || ["1", "2", "3", "4"])
      .map((id) => `<button type="button" class="cite-link" data-cite="${escapeHtml(id)}">[${escapeHtml(id)}]</button>`)
      .join(" ");

    const filtersHtml = (slide.filters || [])
      .map(
        (f) => `
        <button
          type="button"
          class="filter-chip ${f.key === activeFilter ? "is-active" : ""}"
          data-dx-specimen="${escapeHtml(f.key)}"
        >${escapeHtml(f.label)}</button>`
      )
      .join("");

    const rowsHtml = (slide.rows || [])
      .map((r) => {
        const hiddenAttr = activeFilter !== "all" && r.group !== activeFilter ? "hidden" : "";
        return `
        <tr data-dx-row-group="${escapeHtml(r.group)}" ${hiddenAttr}>
          <td><strong>${escapeHtml(r.muestra)}</strong></td>
          <td>
            <div class="dx-algo-suspect">${r.sospecha}</div>
            ${
              r.targetSlideId
                ? `<button type="button" class="tax-agent-chip dx-algo-link" data-goto-slide="${escapeHtml(r.targetSlideId)}">Ver ficha →</button>`
                : ""
            }
          </td>
          <td>${r.tecnica}</td>
          <td>${r.estadio}</td>
          <td class="dx-trap-cell">${r.trampa}</td>
        </tr>`;
      })
      .join("");

    return `
      <article class="dx-frame" data-slide-id="${escapeHtml(slide.id)}">
        <header class="dx-head">
          <div class="dx-head-main">
            <span class="section-kicker section-kicker--emerald">04 TÉCNICAS DX · ${escapeHtml(slide.orderLabel)} · ${escapeHtml(slide.methodBadge)}</span>
            <h1 class="section-title">${escapeHtml(slide.title)} <span class="teoria-sources">${sourcesHtml}</span></h1>
            <p class="section-subtitle">${escapeHtml(slide.subtitle)}</p>
          </div>
          ${isGuideMode ? "" : renderDxNavStrip(slide.id)}
        </header>

        <div class="dx-filter-bar" role="toolbar" aria-label="Filtrar algoritmo por tipo de muestra clínica">
          <span class="dx-filter-label">FILTRAR MUESTRA:</span>
          <div class="filter-chips">${filtersHtml}</div>
        </div>

        <section class="gen-panel gen-panel--emerald dx-algo-panel">
          <div class="table-scroll">
            <table class="tax-table dx-algo-table">
              <thead>
                <tr>
                  <th>Muestra Biológica</th>
                  <th>Sospecha Clínica / Parásito</th>
                  <th>Técnica de Elección</th>
                  <th>Estadio / Diana Diagnóstica</th>
                  <th>Trampa de Laboratorio a Evitar</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </section>
      </article>
    `;
  }

  function renderTecnicaSintesis02(slide, options = {}) {
    const { isGuideMode = false } = options;
    const sourcesHtml = (slide.sources || ["1", "2", "3", "4"])
      .map((id) => `<button type="button" class="cite-link" data-cite="${escapeHtml(id)}">[${escapeHtml(id)}]</button>`)
      .join(" ");

    const concRowsHtml = (slide.concentracionRows || [])
      .map(
        (r) => `
        <tr>
          <td>
            <div class="tax-group-name">${escapeHtml(r.metodo)}</div>
            <div class="tax-group-sub">${escapeHtml(r.sub)}</div>
          </td>
          <td>${r.principio}</td>
          <td>${r.recupera}</td>
          <td class="dx-trap-cell">${r.pierde}</td>
        </tr>`
      )
      .join("");

    const tincRowsHtml = (slide.tincionesRows || [])
      .map(
        (r) => `
        <tr>
          <td>
            <div class="tax-group-name">${escapeHtml(r.tincion)}</div>
            <div class="tax-group-sub">${escapeHtml(r.muestra)}</div>
          </td>
          <td>${r.color}</td>
          <td>${r.uso}</td>
          <td class="dx-trap-cell">${r.limite}</td>
        </tr>`
      )
      .join("");

    const errorsHtml = (slide.sixErrors || [])
      .map(
        (err) => `
        <div class="dx-error-item">
          <div class="dx-error-head">
            <span class="dx-error-num">${escapeHtml(err.num)}</span>
            <h3 class="dx-error-title">${escapeHtml(err.title)}</h3>
          </div>
          <p class="dx-error-text">${err.text}</p>
        </div>`
      )
      .join("");

    return `
      <article class="dx-frame" data-slide-id="${escapeHtml(slide.id)}">
        <header class="dx-head">
          <div class="dx-head-main">
            <span class="section-kicker section-kicker--cobalt">04 TÉCNICAS DX · ${escapeHtml(slide.orderLabel)} · ${escapeHtml(slide.methodBadge)}</span>
            <h1 class="section-title">${escapeHtml(slide.title)} <span class="teoria-sources">${sourcesHtml}</span></h1>
            <p class="section-subtitle">${escapeHtml(slide.subtitle)}</p>
          </div>
          ${isGuideMode ? "" : renderDxNavStrip(slide.id)}
        </header>

        <div class="gen-tax-grid dx-matrix-grid">
          <!-- PANEL IZQUIERDO: CONCENTRACIÓN Y CUANTIFICACIÓN -->
          <section class="gen-panel gen-panel--emerald">
            <div class="gen-panel-head">
              <p class="gen-panel-kicker">DIRECTO · FAUST · RITCHIE · KATO-KATZ</p>
              <h2 class="gen-panel-title">Métodos Coproparasitoscópicos y Concentración</h2>
            </div>

            <div class="table-scroll">
              <table class="tax-table">
                <thead>
                  <tr>
                    <th>Método</th>
                    <th>Principio</th>
                    <th>Recupera</th>
                    <th>Límite / Pierde</th>
                  </tr>
                </thead>
                <tbody>
                  ${concRowsHtml}
                </tbody>
              </table>
            </div>

            <div class="tax-note-box">
              <div class="tax-note-body">
                <p class="tax-note-title">${escapeHtml(slide.larvasNote.title)}</p>
                <p class="tax-note-text">${slide.larvasNote.text}</p>
              </div>
            </div>
          </section>

          <!-- PANEL DERECHO: TINCIONES ESPECIALES Y PERMANENTES -->
          <section class="gen-panel gen-panel--cobalt">
            <div class="gen-panel-head">
              <p class="gen-panel-kicker">TRICRÓMICA · KINYOUN / ZN MOD. · GIEMSA</p>
              <h2 class="gen-panel-title">Matriz Comparativa de Tinciones Parasitológicas</h2>
            </div>

            <div class="table-scroll">
              <table class="tax-table">
                <thead>
                  <tr>
                    <th>Tinción / Muestra</th>
                    <th>Contraste Cromático</th>
                    <th>Parásitos de Elección</th>
                    <th>Límite / Trampa</th>
                  </tr>
                </thead>
                <tbody>
                  ${tincRowsHtml}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <!-- BANDA INFERIOR: LOS 6 ERRORES CLÁSICOS DE LABORATORIO -->
        <section class="dx-errors-band" aria-label="Los 6 errores clásicos de laboratorio parasitológico">
          <div class="dx-alert-head">
            <h2 class="dx-alert-title">Los 6 Errores Clásicos de Laboratorio (Trampas de Examen)</h2>
            <span class="dx-alert-badge">VERIFICACIÓN FINAL</span>
          </div>
          <div class="dx-errors-grid">
            ${errorsHtml}
          </div>
        </section>
      </article>
    `;
  }

  function renderTecnicas(slide, options = {}) {
    if (slide.populated) {
      if (slide.id === "tecnicas-s01") {
        return renderTecnicaSintesis01(slide, options);
      }
      if (slide.id === "tecnicas-s02") {
        return renderTecnicaSintesis02(slide, options);
      }
      return renderTecnicaMethod(slide, options);
    }

    return `
      <article class="section-frame" data-slide-id="${escapeHtml(slide.id)}">
        <header class="section-header">
          <div>
            <span class="section-kicker section-kicker--cobalt">04 TÉCNICAS DX · ${escapeHtml(slide.code)}</span>
            <h1 class="section-title">${escapeHtml(slide.title)}</h1>
            <p class="section-subtitle">${escapeHtml(slide.summary || "")}</p>
          </div>
        </header>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     05 SIMULADOR DE EXAMEN (29 Casos Reales a Ciegas · 116 Reactivos)
     Bloque 1: 17 Agentes (68 preg) · Bloque 2: 12 Técnicas y CPS (48 preg)
     ------------------------------------------------------------------------ */
  function renderSimulador(slide, options = {}) {
    const { isGuideMode = false, simView = null } = options;
    const allCases = (window.PARASITO_SIMULADOR && window.PARASITO_SIMULADOR.CASES) || [];

    if (isGuideMode || !simView) {
      return `
        <article class="section-frame" data-slide-id="${escapeHtml(slide.id)}">
          <header class="section-header">
            <div>
              <span class="section-kicker section-kicker--emerald">05 SIMULADOR · BANCO VISUAL A CIEGAS · MICROGRAFÍAS REALES</span>
              <h1 class="section-title">${escapeHtml(slide.title)}</h1>
              <p class="section-subtitle">${escapeHtml(slide.summary)}</p>
            </div>
            <button type="button" class="btn btn-emerald" data-action="open-simulador">Abrir Simulador Interactivo →</button>
          </header>

          <div class="content-grid-2">
            <div class="info-card info-card--emerald">
              <p class="info-card-kicker">BLOQUE 1 · 17 CASOS × 4 PREGUNTAS (68 REACTIVOS)</p>
              <h2 class="info-card-title">Identificación Morfológica de Agentes</h2>
              <p class="info-card-text">
                17 micrografías reales a ciegas cubriendo todos los protozoarios, nematodos, cestodos y trematodos: (1) identificación taxonómica, (2) patogenia molecular, (3) diagnóstico diferencial y (4) fármaco de elección y diana molecular.
              </p>
            </div>
            <div class="info-card info-card--cobalt">
              <p class="info-card-kicker">BLOQUE 2 · 12 CASOS × 4 PREGUNTAS (48 REACTIVOS)</p>
              <h2 class="info-card-title">Técnicas de Laboratorio, Tinciones y Estadios CPS</h2>
              <p class="info-card-text">
                12 micrografías reales en fresco (NaCl 0.85 % y Lugol), Faust, Ritchie, Graham, Kato-Katz, Kinyoun/ZN, tricrómica, Giemsa y muestras extraintestinales evaluando técnica, estadios en CPS, limitaciones críticas y criterio de informe.
              </p>
            </div>
          </div>
        </article>
      `;
    }

    const {
      mode,
      filter,
      activeCases,
      caseIdx,
      answers,
      caseEvaluated,
      examSubmitted,
      showResults,
      stats
    } = simView;

    const filterDefs = [
      { key: "all", label: `Todos (${allCases.length})` },
      { key: "agentes", label: "Agentes (17)" },
      { key: "tecnicas", label: "Técnicas y Estadios CPS (12)" },
      { key: "protozoarios", label: "Protozoarios" },
      { key: "nematodos", label: "Nematodos" },
      { key: "cestodos", label: "Cestodos" },
      { key: "trematodos", label: "Trematodos" }
    ];
    if (filter === "missed") {
      filterDefs.push({ key: "missed", label: `Repaso falladas (${activeCases.length})` });
    }

    const filterChipsHtml = filterDefs
      .map(
        (f) =>
          `<button type="button" class="filter-chip ${f.key === filter ? "is-active" : ""}" data-sim-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join("");

    const modeSwitchHtml = `
      <div class="sim-mode-switch" role="tablist" aria-label="Modo del simulador">
        <button type="button" class="sim-mode-btn ${mode === "study" ? "is-active" : ""}" data-sim-mode="study" role="tab" aria-selected="${mode === "study"}">Modo Estudio</button>
        <button type="button" class="sim-mode-btn ${mode === "exam" ? "is-active" : ""}" data-sim-mode="exam" role="tab" aria-selected="${mode === "exam"}">Modo Examen</button>
      </div>`;

    const pct = stats.gradedTotal > 0 ? Math.round((stats.correctTotal / stats.gradedTotal) * 100) : 0;

    const controlHeaderHtml = `
      <header class="sim-header">
        <div class="sim-header-top">
          <div class="dx-head-main">
            <span class="section-kicker section-kicker--emerald">05 SIMULADOR · BANCO VISUAL A CIEGAS · MICROGRAFÍAS REALES CDC DPDx</span>
            <h1 class="section-title">Simulador de Examen Parasitológico</h1>
          </div>
          <div class="sim-top-controls">
            ${modeSwitchHtml}
            <button type="button" class="sim-ctrl-btn" data-sim-action="shuffle">Mezclar orden</button>
            <button type="button" class="sim-ctrl-btn sim-ctrl-btn--cobalt" data-sim-action="results">${
              mode === "exam" && !examSubmitted ? "Finalizar y Evaluar" : "Ver Resultados"
            }</button>
            <button type="button" class="sim-ctrl-btn" data-sim-action="reset">Reiniciar</button>
          </div>
        </div>

        <div class="sim-toolbar">
          <div class="filter-chips" aria-label="Filtrar casos por bloque o grupo taxonómico">
            ${filterChipsHtml}
          </div>
          <div class="sim-score-pill">
            <span>Caso <strong>${activeCases.length ? caseIdx + 1 : 0} / ${activeCases.length}</strong></span>
            <span class="sim-score-sep">·</span>
            <span>Respondidas: <strong>${stats.answeredTotal} / ${stats.possibleTotal}</strong></span>
            <span class="sim-score-sep">·</span>
            <span>Aciertos: <strong>${stats.correctTotal} / ${stats.gradedTotal}</strong>${
              stats.gradedTotal > 0 ? ` (${pct}%)` : ""
            }</span>
          </div>
        </div>
      </header>`;

    /* VISTA DE RESULTADOS FINALES Y DESGLOSE POR BLOQUE Y GRUPO */
    if (showResults) {
      const renderBreakdownRows = (list) =>
        list
          .map((row) => {
            const rPct = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
            const barClass =
              rPct >= 80 ? "sim-bar-fill--emerald" : rPct >= 60 ? "sim-bar-fill--cobalt" : "sim-bar-fill--carmine";
            return `
              <tr>
                <td><strong>${escapeHtml(row.label)}</strong></td>
                <td>${row.cases} casos</td>
                <td>${row.answered} / ${row.total}</td>
                <td><strong>${row.correct} / ${row.total}</strong></td>
                <td>
                  <div class="sim-bar-wrap">
                    <div class="sim-bar-track"><div class="sim-bar-fill ${barClass}" style="width:${rPct}%"></div></div>
                    <span class="sim-bar-pct">${rPct}%</span>
                  </div>
                </td>
              </tr>`;
          })
          .join("");

      const globalPct = stats.possibleTotal > 0 ? Math.round((stats.correctTotal / stats.possibleTotal) * 100) : 0;

      return `
        <article class="sim-frame" data-slide-id="${escapeHtml(slide.id)}">
          ${controlHeaderHtml}

          <section class="sim-results-panel">
            <div class="sim-results-head">
              <div>
                <p class="gen-panel-kicker">REPORTE DE DESEMPEÑO · ${mode === "exam" ? "MODO EXAMEN" : "MODO ESTUDIO"}</p>
                <h2 class="gen-panel-title">Resultados Globales y Desglose por Bloque y Taxonomía</h2>
              </div>
              <div class="sim-results-actions">
                ${
                  stats.missedCaseIds.length > 0
                    ? `<button type="button" class="btn btn-primary" data-sim-action="review-missed">Repasar preguntas falladas (${stats.missedCaseIds.length} casos)</button>`
                    : ""
                }
                <button type="button" class="btn btn-outline" data-sim-action="back-to-quiz">Volver al caso actual</button>
                <button type="button" class="btn btn-emerald" data-sim-action="reset">Nueva sesión</button>
              </div>
            </div>

            <div class="sim-metrics-grid">
              <div class="teoria-quick-card teoria-quick-card--emerald">
                <p class="teoria-quick-label">CALIFICACIÓN GLOBAL</p>
                <p class="sim-metric-big">${globalPct}%</p>
                <p class="teoria-quick-text">${stats.correctTotal} aciertos de ${stats.possibleTotal} reactivos del filtro actual</p>
              </div>
              <div class="teoria-quick-card teoria-quick-card--cobalt">
                <p class="teoria-quick-label">PROGRESO COMPLETADO</p>
                <p class="sim-metric-big">${stats.answeredTotal} / ${stats.possibleTotal}</p>
                <p class="teoria-quick-text">${stats.completedCases} de ${activeCases.length} casos con sus 4 preguntas respondidas</p>
              </div>
              <div class="teoria-quick-card teoria-quick-card--carmine">
                <p class="teoria-quick-label">CASOS POR REFORZAR</p>
                <p class="sim-metric-big">${stats.missedCaseIds.length}</p>
                <p class="teoria-quick-text">${
                  stats.missedCaseIds.length > 0
                    ? "Usa 'Repasar preguntas falladas' para practicarlos en Modo Estudio"
                    : "Excelente dominio sin errores registrados en los reactivos evaluados"
                }</p>
              </div>
            </div>

            <div class="gen-tax-grid">
              <section class="gen-panel gen-panel--emerald">
                <div class="gen-panel-head">
                  <p class="gen-panel-kicker">BLOQUE 1 vs. BLOQUE 2</p>
                  <h3 class="gen-panel-title">Desglose por Banco de Entrenamiento</h3>
                </div>
                <div class="table-scroll">
                  <table class="tax-table">
                    <thead>
                      <tr><th>Bloque</th><th>Casos</th><th>Respondidas</th><th>Aciertos</th><th>Dominio</th></tr>
                    </thead>
                    <tbody>${renderBreakdownRows(stats.byBank)}</tbody>
                  </table>
                </div>
              </section>

              <section class="gen-panel gen-panel--cobalt">
                <div class="gen-panel-head">
                  <p class="gen-panel-kicker">CLASIFICACIÓN TAXONÓMICA</p>
                  <h3 class="gen-panel-title">Desglose por Grupo Parasitológico</h3>
                </div>
                <div class="table-scroll">
                  <table class="tax-table">
                    <thead>
                      <tr><th>Grupo</th><th>Casos</th><th>Respondidas</th><th>Aciertos</th><th>Dominio</th></tr>
                    </thead>
                    <tbody>${renderBreakdownRows(stats.byGroup)}</tbody>
                  </table>
                </div>
              </section>
            </div>
          </section>
        </article>
      `;
    }

    const currentCase = activeCases[caseIdx];
    if (!currentCase) {
      return `
        <article class="sim-frame" data-slide-id="${escapeHtml(slide.id)}">
          ${controlHeaderHtml}
          <section class="gen-panel gen-panel--emerald">
            <h2 class="gen-panel-title">No hay casos en el filtro seleccionado</h2>
            <p class="info-card-text">Selecciona otro bloque o haz clic en "Todos" para iniciar el entrenamiento.</p>
          </section>
        </article>
      `;
    }

    const caseAns = answers[currentCase.id] || {};
    const answeredCount = Object.keys(caseAns).length;
    const isCaseEvaluated =
      mode === "study"
        ? answeredCount === currentCase.questions.length
        : Boolean(examSubmitted || caseEvaluated[currentCase.id]);

    const letters = ["A", "B", "C", "D"];
    const questionsHtml = currentCase.questions
      .map((q, qIdx) => {
        const selectedIdx = caseAns[qIdx];
        const hasAnswer = selectedIdx !== undefined;
        const showFeedback = mode === "study" ? hasAnswer : isCaseEvaluated;
        const isCorrect = hasAnswer && selectedIdx === q.correct;

        const optionsHtml = q.options
          .map((optText, optIdx) => {
            let stateClass = "";
            if (showFeedback) {
              if (optIdx === q.correct) stateClass = "is-correct";
              else if (optIdx === selectedIdx && optIdx !== q.correct) stateClass = "is-wrong";
            } else if (optIdx === selectedIdx) {
              stateClass = "is-selected";
            }
            const lockedAttr = showFeedback ? "disabled" : "";
            return `
              <button
                type="button"
                class="sim-opt-btn ${stateClass}"
                data-sim-answer="${qIdx}"
                data-sim-opt="${optIdx}"
                data-sim-case="${escapeHtml(currentCase.id)}"
                ${lockedAttr}
              >
                <span class="sim-opt-letter">${letters[optIdx]}</span>
                <span class="sim-opt-text">${escapeHtml(optText)}</span>
              </button>`;
          })
          .join("");

        const citesHtml = (q.cites || ["1", "4"])
          .map((id) => `<button type="button" class="cite-link" data-cite="${escapeHtml(id)}">[${escapeHtml(id)}]</button>`)
          .join("");

        const feedbackHtml = showFeedback
          ? `
            <div class="sim-feedback ${isCorrect ? "sim-feedback--ok" : "sim-feedback--err"}">
              <p class="sim-feedback-status">${
                isCorrect
                  ? "✓ Respuesta correcta"
                  : hasAnswer
                  ? `✕ Incorrecta · Clave correcta: ${letters[q.correct]}`
                  : `Sin responder · Clave correcta: ${letters[q.correct]}`
              }</p>
              <p class="sim-feedback-text">${q.explanation} ${citesHtml}</p>
            </div>`
          : "";

        return `
          <section class="sim-q-card">
            <p class="sim-q-axis">${escapeHtml(q.axis)}</p>
            <h3 class="sim-q-prompt">${escapeHtml(q.prompt)}</h3>
            <div class="sim-opt-list">${optionsHtml}</div>
            ${feedbackHtml}
          </section>`;
      })
      .join("");

    const lbTitle = isCaseEvaluated
      ? `${currentCase.revealSpecies} — ${currentCase.revealStage}`
      : `Micrografía Real a Ciegas · Caso ${currentCase.code}`;
    const lbDesc = isCaseEvaluated
      ? `${currentCase.revealMethod}. ${currentCase.blindHint}`
      : currentCase.blindHint;
    const lbMeta = isCaseEvaluated ? currentCase.revealMethod : "Modo ciego activo · CDC DPDx [4]";

    return `
      <article class="sim-frame" data-slide-id="${escapeHtml(slide.id)}">
        ${controlHeaderHtml}

        <!-- Grid principal de 2 columnas (~38 % Micrografía a ciegas | ~62 % 4 Preguntas) -->
        <div class="sim-split">
          <!-- COLUMNA IZQUIERDA: VISOR CIEGO DE MICROGRAFÍA REAL -->
          <div class="sim-col-left">
            <section class="visual-card sim-viewer-card">
              <div class="visual-card-head">
                <div class="visual-head-text">
                  <span class="visual-card-kicker ${currentCase.bank === "tecnicas" ? "visual-card-kicker--cobalt" : "visual-card-kicker--emerald"}">
                    ${escapeHtml(currentCase.bankLabel.toUpperCase())} · ${escapeHtml(currentCase.code)}
                  </span>
                  <h2 class="visual-card-title">${
                    isCaseEvaluated ? escapeHtml(currentCase.revealSpecies) : "Micrografía Real a Ciegas"
                  }</h2>
                </div>
                <button
                  type="button"
                  class="visual-zoom-btn"
                  data-lightbox-open="true"
                  data-lb-kicker="${isCaseEvaluated ? "MICROGRAFÍA REVELADA · CDC DPDx" : "MICROGRAFÍA REAL A CIEGAS"}"
                  data-lb-src="${escapeHtml(currentCase.imgSrc)}"
                  data-lb-title="${escapeHtml(lbTitle)}"
                  data-lb-desc="${escapeHtml(lbDesc)}"
                  data-lb-meta="${escapeHtml(lbMeta)}"
                >ZOOM +</button>
              </div>

              <button
                type="button"
                class="sim-img-stage"
                data-lightbox-open="true"
                data-lb-kicker="${isCaseEvaluated ? "MICROGRAFÍA REVELADA · CDC DPDx" : "MICROGRAFÍA REAL A CIEGAS"}"
                data-lb-src="${escapeHtml(currentCase.imgSrc)}"
                data-lb-title="${escapeHtml(lbTitle)}"
                data-lb-desc="${escapeHtml(lbDesc)}"
                data-lb-meta="${escapeHtml(lbMeta)}"
                aria-label="Ampliar micrografía del caso ${escapeHtml(currentCase.code)}"
              >
                <img class="sim-micro-img" src="${escapeHtml(currentCase.imgSrc)}" alt="Micrografía clínica real del caso ${escapeHtml(currentCase.code)}" />
              </button>

              <div class="sim-context-box">
                <p class="sim-context-label">DATO CLÍNICO / PREPARACIÓN DE LABORATORIO</p>
                <p class="sim-context-text">${escapeHtml(currentCase.blindHint)}</p>
              </div>

              ${
                isCaseEvaluated
                  ? `
                    <div class="sim-reveal-box">
                      <p class="sim-reveal-kicker">IDENTIFICACIÓN REVELADA</p>
                      <p class="sim-reveal-species">${escapeHtml(currentCase.revealSpecies)}</p>
                      <p class="sim-reveal-meta">${escapeHtml(currentCase.revealStage)}</p>
                      <p class="sim-reveal-method">${escapeHtml(currentCase.revealMethod)}</p>
                      <button type="button" class="tax-agent-chip sim-reveal-link" data-goto-slide="${escapeHtml(currentCase.targetSlideId)}">
                        Ver ficha completa →
                      </button>
                    </div>`
                  : `
                    <div class="sim-blind-note">
                      <strong>Modo ciego activo:</strong> Nombre científico y pie de foto ocultos hasta responder las 4 preguntas${
                        mode === "exam" ? " y evaluar el caso o bloque." : "."
                      } (${answeredCount} / 4 respondidas)
                    </div>`
              }

              <div class="sim-case-nav">
                <button type="button" class="nav-pill" data-sim-step="-1" ${caseIdx <= 0 ? "disabled" : ""}>← Caso anterior</button>
                ${
                  mode === "exam" && !isCaseEvaluated
                    ? `<button type="button" class="sim-eval-case-btn" data-sim-eval-case="${escapeHtml(currentCase.id)}" ${
                        answeredCount === 0 ? "disabled" : ""
                      }>Calificar caso (${answeredCount}/4)</button>`
                    : `<span class="sim-case-counter">${caseIdx + 1} / ${activeCases.length}</span>`
                }
                <button type="button" class="nav-pill" data-sim-step="1" ${
                  caseIdx >= activeCases.length - 1 ? "disabled" : ""
                }>Siguiente caso →</button>
              </div>
            </section>
          </div>

          <!-- COLUMNA DERECHA: 4 PREGUNTAS INTEGRADORAS ENCADENADAS -->
          <div class="sim-col-right">
            ${questionsHtml}
          </div>
        </div>
      </article>
    `;
  }

  /* Despachador principal por diapositiva */
  function renderSlide(slide, options = {}) {
    switch (slide.section) {
      case "portada":
        return renderPortada();
      case "generalidades":
        return slide.subview === "taxonomia"
          ? renderGeneralidadesTaxonomia(slide)
          : renderGeneralidadesBiologia(slide);
      case "teoria":
        return renderTeoria(slide, options);
      case "laboratorio":
        return renderLaboratorio(slide, options);
      case "tecnicas":
        return renderTecnicas(slide, options);
      case "simulador":
        return renderSimulador(slide, options);
      default:
        return renderPortada();
    }
  }

  /* Renderizado de la vista vertical continua (Modo Guía Completa)
     Integra secuencialmente las 2 diapositivas de 01 Generalidades dentro del bloque #generalidades */
  function renderFullGuide() {
    const slides = window.PARASITO_DATA.SLIDES;
    const generalidadesSlides = slides.filter((s) => s.section === "generalidades");
    const blocks = [];
    let generalidadesEmitted = false;

    slides.forEach((slide, idx) => {
      if (slide.section === "generalidades") {
        if (generalidadesEmitted) return;
        generalidadesEmitted = true;

        const innerParts = generalidadesSlides
          .map(
            (gSlide) => `
            <div class="guide-subblock" id="guide-${escapeHtml(gSlide.id)}">
              ${renderSlide(gSlide)}
            </div>`
          )
          .join('<hr class="guide-divider" />');

        blocks.push(`
          <section class="guide-section-block" id="generalidades" data-guide-section="generalidades">
            ${innerParts}
          </section>
        `);
        return;
      }

      const num = String(idx + 1).padStart(2, "0");
      const accentClass =
        slide.accent === "cobalt"
          ? "guide-section-block--cobalt"
          : slide.accent === "carmine"
          ? "guide-section-block--carmine"
          : slide.accent === "ink"
          ? "guide-section-block--ink"
          : "";

      blocks.push(`
        <section class="guide-section-block ${accentClass}" id="guide-${escapeHtml(slide.id)}" data-guide-slide="${num}">
          ${renderSlide(slide, { isGuideMode: true })}
        </section>
      `);
    });

    /* Bibliografía Oficial APA 7.ª edición al cierre del Modo Guía Completa */
    const refs = Object.values(window.PARASITO_DATA.REFERENCES || {});
    const biblioItems = refs
      .map(
        (r) => `
        <li class="biblio-item">
          <span class="biblio-num">[${escapeHtml(r.id)}]</span>
          <span class="biblio-apa">${escapeHtml(r.apa)}</span>
        </li>`
      )
      .join("");

    blocks.push(`
      <section class="guide-section-block guide-section-block--ink" id="bibliografia-apa7">
        <header class="section-header">
          <div>
            <span class="section-kicker section-kicker--ink">REFERENCIAS VERIFICADAS · FORMATO APA 7.ª EDICIÓN</span>
            <h1 class="section-title">Bibliografía Oficial de la Guía de Parasitología Médica</h1>
            <p class="section-subtitle">Fuentes primarias exclusivas que respaldan todas las citas [1]–[4], micrografías, ciclos biológicos y reactivos de examen.</p>
          </div>
        </header>
        <ol class="biblio-list">
          ${biblioItems}
        </ol>
      </section>
    `);

    return blocks.join("");
  }

  return {
    escapeHtml,
    renderSlide,
    renderFullGuide
  };
})();
