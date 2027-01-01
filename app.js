/* Interactive Trilingual Controller (DE / RU / EN)
 * Berlin Architecture Archive
 * Classic script (no ESM) for full offline file:// compatibility.
 */
(function () {
  const archive = window.GERMANIA_SLIDES || [];
  const business = window.BERLIN_BUSINESS || [];
  const slides = [...archive, ...business];
  const blueprints = window.GERMANIA_BLUEPRINTS || {};
  const i18n = window.GERMANIA_I18N || { ui: {} };
  const LANG_ORDER = ["de", "ru", "en"];

  const state = {
    lang: resolveInitialLang(),
    slideIndex: 0,
    viewIndex: 0,
    autoplayTimer: null,
    lbZoom: 1,
    lbPanX: 0,
    lbPanY: 0,
    lbDragging: false,
    lbDragStartX: 0,
    lbDragStartY: 0,
    touchStartX: null,
    touchStartY: null
  };

  function resolveInitialLang() {
    try {
      const qs = new URLSearchParams(window.location.search).get("lang");
      if (qs && LANG_ORDER.includes(qs.toLowerCase())) return qs.toLowerCase();
      const saved = localStorage.getItem("germania_lang");
      if (saved && LANG_ORDER.includes(saved)) return saved;
    } catch (e) {}
    return "ru";
  }

  function loc(val) {
    if (val && typeof val === "object") {
      return val[state.lang] !== undefined ? val[state.lang] : (val.ru || val.en || val.de || "");
    }
    return val || "";
  }

  function T() {
    return i18n.ui[state.lang] || i18n.ui.ru;
  }

  const el = {
    brandTitle: document.getElementById("brand-title"),
    brandSub: document.getElementById("brand-sub"),
    langSwitcher: document.getElementById("lang-switcher"),
    counter: document.getElementById("slide-counter"),
    sectionNav: document.getElementById("section-nav"),
    labelArchive: document.getElementById("label-archive"),
    labelBusiness: document.getElementById("label-business"),
    labelWalk: document.getElementById("label-walk"),
    projectLinks: document.getElementById("project-links"),
    projectSource: document.getElementById("project-source"),
    projectWalk: document.getElementById("project-walk"),
    labelGrid: document.getElementById("label-grid"),
    labelFullscreen: document.getElementById("label-fullscreen"),
    labelZoom: document.getElementById("label-zoom"),
    labelPrev: document.getElementById("label-prev"),
    labelNext: document.getElementById("label-next"),
    visualCol: document.getElementById("visual-col"),
    infoCol: document.getElementById("info-col"),
    progressFill: document.getElementById("progress-fill"),
    viewTabs: document.getElementById("view-tabs"),
    canvasContent: document.getElementById("canvas-content"),
    captionText: document.getElementById("caption-text"),
    captionSource: document.getElementById("caption-source"),
    slideBadge: document.getElementById("slide-badge"),
    slideCategory: document.getElementById("slide-category"),
    statusPill: document.getElementById("status-pill"),
    slideTitle: document.getElementById("slide-title"),
    slideSubtitle: document.getElementById("slide-subtitle"),
    metricsGrid: document.getElementById("metrics-grid"),
    slideSummary: document.getElementById("slide-summary"),
    calloutsList: document.getElementById("callouts-list"),
    timeline: document.getElementById("timeline"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnGrid: document.getElementById("btn-grid"),
    btnAutoplay: document.getElementById("btn-autoplay"),
    autoplayLabel: document.getElementById("autoplay-label"),
    autoplayIcon: document.getElementById("autoplay-icon"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    btnZoom: document.getElementById("btn-zoom"),
    gridModal: document.getElementById("grid-modal"),
    gridTitle: document.getElementById("grid-modal-title"),
    gridSub: document.getElementById("grid-modal-sub"),
    btnCloseGrid: document.getElementById("btn-close-grid"),
    overviewGrid: document.getElementById("overview-grid"),
    lightboxModal: document.getElementById("lightbox-modal"),
    lbBadge: document.getElementById("lb-badge"),
    lbTitle: document.getElementById("lb-title"),
    lbSub: document.getElementById("lb-sub"),
    lbViewCount: document.getElementById("lb-view-count"),
    lbPrevView: document.getElementById("lb-prev-view"),
    lbNextView: document.getElementById("lb-next-view"),
    lbZoomOut: document.getElementById("lb-zoom-out"),
    lbZoomIn: document.getElementById("lb-zoom-in"),
    lbZoomReset: document.getElementById("lb-zoom-reset"),
    lbZoomLevel: document.getElementById("lb-zoom-level"),
    btnCloseLb: document.getElementById("btn-close-lb"),
    lbViewport: document.getElementById("lb-viewport"),
    lbStage: document.getElementById("lb-stage"),
    lbCaption: document.getElementById("lb-caption"),
    lbHint: document.getElementById("lb-hint"),
    stage: document.getElementById("stage")
  };

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function walkUrl(slide) {
    return `walk.html?lang=${state.lang}${slide ? "&stop=" + slide.id : ""}`;
  }

  function renderViewMarkup(view) {
    if (view.type === "blueprint") {
      const fn = blueprints[view.blueprintKey];
      return fn
        ? fn(state.lang)
        : `<div style="color:#8b1e19;font-family:IBM Plex Mono,monospace">${T().blueprintNotFound} ${view.blueprintKey}</div>`;
    }
    return `<img src="${view.src}" alt="${escapeAttr(loc(view.alt || view.caption))}" draggable="false" />`;
  }

  function applyChromeTranslations() {
    const t = T();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;
    el.brandTitle.textContent = t.brandTitle;
    el.brandSub.textContent = t.brandSub;
    document.getElementById("archive-eagle").setAttribute("aria-label", t.archiveEagle);
    el.sectionNav.setAttribute("aria-label", t.sections);
    el.labelArchive.textContent = t.navArchive;
    el.labelBusiness.textContent = t.navBusiness;
    el.labelWalk.textContent = t.navWalk + " ↗";
    el.labelWalk.href = walkUrl();
    el.projectSource.textContent = t.projectSource + " ↗";
    el.projectWalk.textContent = t.projectWalk + " ↗";
    el.labelGrid.textContent = t.btnGrid;
    el.labelFullscreen.textContent = t.btnFullscreen;
    el.labelZoom.textContent = t.btnZoom;
    el.labelPrev.textContent = t.btnPrev;
    el.labelNext.textContent = t.btnNext;
    el.autoplayLabel.textContent = state.autoplayTimer ? t.btnPause : t.btnAutoplay;
    el.gridTitle.textContent = t.gridTitle;
    el.gridSub.textContent = t.gridSub;
    el.lbZoomReset.textContent = t.btnReset;
    el.lbHint.textContent = t.lbHint;

    el.btnGrid.title = t.titleGrid;
    el.btnAutoplay.title = t.titleAutoplay;
    el.btnFullscreen.title = t.titleFullscreen;
    el.btnZoom.title = t.titleZoom;
    el.langSwitcher.title = t.titleLang;
    el.btnPrev.setAttribute("aria-label", t.ariaPrev);
    el.btnNext.setAttribute("aria-label", t.ariaNext);
    el.visualCol.setAttribute("aria-label", t.ariaVisual);
    el.infoCol.setAttribute("aria-label", t.ariaInfo);
    el.viewTabs.setAttribute("aria-label", t.ariaTabs);
    el.timeline.setAttribute("aria-label", t.ariaTimeline);
    el.lightboxModal.setAttribute("aria-label", t.ariaLightbox);
    el.btnCloseGrid.setAttribute("aria-label", t.close);
    el.btnCloseLb.setAttribute("aria-label", t.close);
    el.lbPrevView.title = t.ariaPrevView;
    el.lbNextView.title = t.ariaNextView;
    el.lbZoomIn.title = t.ariaZoomIn;
    el.lbZoomOut.title = t.ariaZoomOut;

    el.langSwitcher.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function buildTimeline() {
    el.timeline.innerHTML = slides
      .map(
        (s, idx) => `
      <button type="button" class="tl-item" data-index="${idx}" title="${escapeAttr(s.roman + ". " + loc(s.title))}">
        <span class="tl-num">${s.roman}</span>
        <span class="tl-label">${loc(s.shortTitle)}</span>
      </button>`
      )
      .join("");

    el.timeline.querySelectorAll(".tl-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutoplay();
        goToSlide(Number(btn.dataset.index));
      });
    });
  }

  function buildOverviewGrid() {
    const card = (s, idx) => `
      <button type="button" class="grid-card" data-index="${idx}">
        <div class="grid-thumb">
          <img src="${s.thumb}" alt="" loading="lazy" decoding="async" />
        </div>
        <div class="grid-card-body">
          <div class="grid-card-title">${loc(s.title)}</div>
          <div class="grid-card-sub">${loc(s.subtitle)}</div>
        </div>
      </button>`;
    el.overviewGrid.innerHTML =
      `<h3 class="overview-heading">${T().navArchive}</h3>` + archive.map(card).join("") +
      `<h3 class="overview-heading">${T().navBusiness}</h3>` +
      business.map((s, idx) => card(s, archive.length + idx)).join("");

    el.overviewGrid.querySelectorAll(".grid-card").forEach((card) => {
      card.addEventListener("click", () => {
        stopAutoplay();
        goToSlide(Number(card.dataset.index));
        closeModal(el.gridModal);
      });
    });
  }

  function attachBlueprintPinHandlers(container) {
    container.querySelectorAll(".bp-pin[data-goto]").forEach((pin) => {
      const navigate = () => {
        const targetId = pad2(pin.dataset.goto);
        const idx = slides.findIndex((s) => s.id === targetId);
        if (idx >= 0) {
          stopAutoplay();
          goToSlide(idx);
        }
      };
      pin.addEventListener("click", navigate);
      pin.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate();
        }
      });
    });
  }

  function renderCanvasView(view) {
    el.canvasContent.innerHTML = renderViewMarkup(view);
    el.captionText.textContent = loc(view.caption);
    if (view.sourceUrl) {
      const link = document.createElement("a");
      link.href = view.sourceUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = loc(view.source);
      el.captionSource.replaceChildren(link);
    } else {
      el.captionSource.textContent = loc(view.source);
    }
    attachBlueprintPinHandlers(el.canvasContent);
    const img = el.canvasContent.querySelector("img");
    if (img) {
      img.addEventListener("click", openLightbox);
      img.addEventListener("error", () => {
        el.canvasContent.innerHTML = `<div class="img-error-box">
          <strong>${T().imgError}</strong><span>${view.src}</span>
        </div>`;
      });
    }
  }

  function renderViewTabs(slide) {
    el.viewTabs.innerHTML = slide.views
      .map(
        (v, idx) => `
      <button type="button"
        role="tab"
        aria-selected="${idx === state.viewIndex}"
        class="view-tab ${v.type === "blueprint" ? "is-blueprint" : ""} ${idx === state.viewIndex ? "is-active" : ""}"
        data-view="${idx}">
        ${loc(v.tabLabel)}
      </button>`
      )
      .join("");

    el.viewTabs.querySelectorAll(".view-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutoplay();
        selectView(Number(btn.dataset.view));
      });
    });
  }

  function selectView(idx) {
    const slide = slides[state.slideIndex];
    if (!slide || !slide.views[idx]) return;
    state.viewIndex = idx;
    renderViewTabs(slide);
    renderCanvasView(slide.views[idx]);
    if (!el.lightboxModal.hidden) renderLightboxContent();
  }

  function renderSlide() {
    const slide = slides[state.slideIndex];
    if (!slide) return;
    const t = T();

    el.counter.textContent = `${state.slideIndex + 1} / ${slides.length}`;
    const inBusiness = state.slideIndex >= archive.length;
    el.labelArchive.toggleAttribute("aria-current", !inBusiness);
    el.labelBusiness.toggleAttribute("aria-current", inBusiness);
    (inBusiness ? el.labelBusiness : el.labelArchive).setAttribute("aria-current", "page");
    const historicWalk = slide.id === "03" || slide.id === "11";
    el.projectLinks.hidden = !slide.sourceUrl && !historicWalk;
    el.projectSource.hidden = !slide.sourceUrl;
    if (slide.sourceUrl) el.projectSource.href = slide.sourceUrl;
    if (slide.sourceUrl || historicWalk) el.projectWalk.href = walkUrl(slide) + (slide.id === "11" ? "&view=street" : "");
    el.progressFill.style.width = `${((state.slideIndex + 1) / slides.length) * 100}%`;
    el.btnPrev.disabled = state.slideIndex === 0;
    el.btnNext.disabled = state.slideIndex === slides.length - 1;

    el.slideBadge.textContent = `${t.platePrefix} ${slide.roman}`;
    el.slideCategory.textContent = loc(slide.category);
    el.statusPill.textContent = loc(slide.status);
    el.statusPill.className = "status-pill";
    if (slide.statusKind === "unbuilt") el.statusPill.classList.add("is-unbuilt");
    if (slide.statusKind === "partial") el.statusPill.classList.add("is-partial");

    el.slideTitle.textContent = loc(slide.title);
    el.slideSubtitle.textContent = loc(slide.subtitle);
    el.slideSummary.textContent = loc(slide.summary);

    el.metricsGrid.innerHTML = slide.metrics
      .map(
        (m) => `
      <div class="metric-card">
        <div class="metric-label">${loc(m.label)}</div>
        <div class="metric-value">${loc(m.value)}</div>
      </div>`
      )
      .join("");

    el.calloutsList.innerHTML = slide.callouts
      .map(
        (c) => `
      <div class="callout">
        <div class="callout-title">${loc(c.title)}</div>
        <p class="callout-text">${loc(c.text)}</p>
      </div>`
      )
      .join("");

    renderViewTabs(slide);
    renderCanvasView(slide.views[state.viewIndex] || slide.views[0]);

    el.timeline.querySelectorAll(".tl-item").forEach((item, idx) => {
      const active = idx === state.slideIndex;
      item.classList.toggle("is-active", active);
      if (active) {
        item.setAttribute("aria-current", "true");
        const left = item.offsetLeft - el.timeline.offsetLeft;
        if (left < el.timeline.scrollLeft || left + item.offsetWidth > el.timeline.scrollLeft + el.timeline.clientWidth) {
          el.timeline.scrollLeft = left;
        }
      } else {
        item.removeAttribute("aria-current");
      }
    });

    el.overviewGrid.querySelectorAll(".grid-card").forEach((card, idx) => {
      card.classList.toggle("is-active", idx === state.slideIndex);
    });

    const hash = `#slide-${slide.id}`;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash);
    }
  }

  function setLanguage(nextLang) {
    if (!LANG_ORDER.includes(nextLang)) return;
    state.lang = nextLang;
    try { localStorage.setItem("germania_lang", nextLang); } catch (e) {}
    applyChromeTranslations();
    buildTimeline();
    buildOverviewGrid();
    renderSlide();
    if (!el.lightboxModal.hidden) renderLightboxContent();
  }

  function cycleLanguage() {
    const idx = LANG_ORDER.indexOf(state.lang);
    setLanguage(LANG_ORDER[(idx + 1) % LANG_ORDER.length]);
  }

  function goToSlide(idx, viewIdx) {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    state.slideIndex = clamped;
    el.stage.scrollTop = 0;
    state.viewIndex = viewIdx ?? slides[clamped]?.defaultView ?? 0;
    renderSlide();
  }

  function cycleView(delta) {
    const slide = slides[state.slideIndex];
    if (!slide || slide.views.length <= 1) return;
    const next = (state.viewIndex + delta + slide.views.length) % slide.views.length;
    selectView(next);
  }

  /* ── Autoplay ── */
  function startAutoplay() {
    if (state.autoplayTimer) return;
    el.btnAutoplay.classList.add("is-active");
    el.autoplayLabel.textContent = T().btnPause;
    el.autoplayIcon.innerHTML = `<rect x="5" y="4" width="3.5" height="12" fill="currentColor" stroke="none"/><rect x="11.5" y="4" width="3.5" height="12" fill="currentColor" stroke="none"/>`;
    state.autoplayTimer = setInterval(() => {
      if (state.slideIndex < slides.length - 1) goToSlide(state.slideIndex + 1);
      else goToSlide(0);
    }, 6500);
  }

  function stopAutoplay() {
    if (!state.autoplayTimer) return;
    clearInterval(state.autoplayTimer);
    state.autoplayTimer = null;
    el.btnAutoplay.classList.remove("is-active");
    el.autoplayLabel.textContent = T().btnAutoplay;
    el.autoplayIcon.innerHTML = `<polygon points="6,4 16,10 6,16" fill="currentColor" stroke="none" />`;
  }

  function toggleAutoplay() {
    if (state.autoplayTimer) stopAutoplay();
    else startAutoplay();
  }

  /* ── Modals ── */
  function openModal(modal) { modal.hidden = false; }
  function closeModal(modal) { modal.hidden = true; }

  /* ── Lightbox Zoom & Pan ── */
  function applyLightboxTransform() {
    el.lbStage.style.transform = `translate(${state.lbPanX}px, ${state.lbPanY}px) scale(${state.lbZoom})`;
    el.lbZoomLevel.textContent = `${Math.round(state.lbZoom * 100)}%`;
  }

  function resetLightboxZoom() {
    state.lbZoom = 1;
    state.lbPanX = 0;
    state.lbPanY = 0;
    applyLightboxTransform();
  }

  function setLightboxZoom(nextZoom) {
    const clamped = Math.max(1, Math.min(3.2, Math.round(nextZoom * 100) / 100));
    state.lbZoom = clamped;
    if (clamped === 1) {
      state.lbPanX = 0;
      state.lbPanY = 0;
    }
    applyLightboxTransform();
  }

  function renderLightboxContent() {
    const slide = slides[state.slideIndex];
    const view = slide.views[state.viewIndex];
    el.lbBadge.textContent = slide.roman;
    el.lbTitle.textContent = loc(slide.title);
    el.lbSub.textContent = loc(view.tabLabel);
    el.lbViewCount.textContent = `${state.viewIndex + 1} / ${slide.views.length}`;
    el.lbCaption.textContent = loc(view.caption);
    el.lbStage.innerHTML = renderViewMarkup(view);
    resetLightboxZoom();
  }

  function openLightbox() {
    stopAutoplay();
    renderLightboxContent();
    openModal(el.lightboxModal);
  }

  /* ── Event Bindings ── */
  el.langSwitcher.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  el.sectionNav.querySelectorAll("[data-section]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      stopAutoplay();
      goToSlide(link.dataset.section === "business" ? archive.length : 0);
    });
  });
  window.addEventListener("hashchange", () => goToSlide(resolveInitialSlide()));

  el.btnPrev.addEventListener("click", () => { stopAutoplay(); goToSlide(state.slideIndex - 1); });
  el.btnNext.addEventListener("click", () => { stopAutoplay(); goToSlide(state.slideIndex + 1); });
  el.btnGrid.addEventListener("click", () => { stopAutoplay(); openModal(el.gridModal); });
  el.btnAutoplay.addEventListener("click", toggleAutoplay);
  el.btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });
  el.btnZoom.addEventListener("click", openLightbox);

  document.querySelectorAll("[data-close]").forEach((node) => {
    node.addEventListener("click", () => {
      const target = document.getElementById(node.dataset.close);
      if (target) closeModal(target);
    });
  });

  el.lbPrevView.addEventListener("click", () => cycleView(-1));
  el.lbNextView.addEventListener("click", () => cycleView(1));
  el.lbZoomIn.addEventListener("click", () => setLightboxZoom(state.lbZoom + 0.4));
  el.lbZoomOut.addEventListener("click", () => setLightboxZoom(state.lbZoom - 0.4));
  el.lbZoomReset.addEventListener("click", resetLightboxZoom);

  el.lbViewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    setLightboxZoom(state.lbZoom + (e.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  el.lbViewport.addEventListener("pointerdown", (e) => {
    if (state.lbZoom <= 1) return;
    state.lbDragging = true;
    state.lbDragStartX = e.clientX - state.lbPanX;
    state.lbDragStartY = e.clientY - state.lbPanY;
    el.lbViewport.classList.add("is-dragging");
    el.lbViewport.setPointerCapture?.(e.pointerId);
  });

  el.lbViewport.addEventListener("pointermove", (e) => {
    if (!state.lbDragging) return;
    state.lbPanX = e.clientX - state.lbDragStartX;
    state.lbPanY = e.clientY - state.lbDragStartY;
    applyLightboxTransform();
  });

  const endDrag = () => {
    state.lbDragging = false;
    el.lbViewport.classList.remove("is-dragging");
  };
  el.lbViewport.addEventListener("pointerup", endDrag);
  el.lbViewport.addEventListener("pointercancel", endDrag);

  el.stage.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1 && e.target.closest(".canvas-content")) {
      state.touchStartX = e.touches[0].clientX;
      state.touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });
  el.stage.addEventListener("touchend", (e) => {
    if (state.touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - state.touchStartX;
    const dy = e.changedTouches[0].clientY - state.touchStartY;
    state.touchStartX = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      stopAutoplay();
      goToSlide(state.slideIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  el.stage.addEventListener("touchcancel", () => { state.touchStartX = null; });

  document.addEventListener("keydown", (e) => {
    if (e.target.closest?.("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === " " && e.target.closest?.("button, a, [role=button]")) return;
    const lbOpen = !el.lightboxModal.hidden;
    const gridOpen = !el.gridModal.hidden;

    if (e.key === "Escape") {
      if (lbOpen) closeModal(el.lightboxModal);
      else if (gridOpen) closeModal(el.gridModal);
      return;
    }

    if (e.key.toLowerCase() === "l" || e.key.toLowerCase() === "д") {
      cycleLanguage();
      return;
    }

    if (lbOpen) {
      if (e.key === "ArrowRight") cycleView(1);
      else if (e.key === "ArrowLeft") cycleView(-1);
      else if (e.key === "+" || e.key === "=") setLightboxZoom(state.lbZoom + 0.4);
      else if (e.key === "-") setLightboxZoom(state.lbZoom - 0.4);
      else if (e.key === "0") resetLightboxZoom();
      return;
    }

    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      stopAutoplay();
      goToSlide(state.slideIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stopAutoplay();
      goToSlide(state.slideIndex - 1);
    } else if (e.key.toLowerCase() === "v" || e.key.toLowerCase() === "м") {
      stopAutoplay();
      cycleView(1);
    } else if (e.key.toLowerCase() === "z" || e.key.toLowerCase() === "я") {
      openLightbox();
    } else if (e.key.toLowerCase() === "g" || e.key.toLowerCase() === "п") {
      stopAutoplay();
      if (gridOpen) closeModal(el.gridModal);
      else openModal(el.gridModal);
    } else if (e.key.toLowerCase() === "f" || e.key.toLowerCase() === "а") {
      el.btnFullscreen.click();
    } else if (/^[1-9]$/.test(e.key)) {
      stopAutoplay();
      goToSlide(Number(e.key));
    } else if (e.key === "0") {
      stopAutoplay();
      goToSlide(10);
    }
  });

  function resolveInitialSlide() {
    const m = window.location.hash.match(/^#slide-(\d{2})$/);
    if (m) {
      const idx = slides.findIndex((s) => s.id === m[1]);
      if (idx >= 0) return idx;
    }
    return 0;
  }

  state.slideIndex = resolveInitialSlide();
  state.viewIndex = slides[state.slideIndex]?.defaultView ?? 0;
  applyChromeTranslations();
  buildTimeline();
  buildOverviewGrid();
  renderSlide();
})();
