import { SITE_CONFIG } from './site-config.js';
import { REGIONS, SERVICES, PROCESS_STEPS, SAMPLE_PROJECTS } from './data.js';

/* ==========================================================================
   Kachhot Engineering Studio (KES) — Interactive Application Logic
   Follows Modern Web Guidance patterns & cross-browser fallbacks.
   ========================================================================== */

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const currentYear = new Date().getFullYear();
const experienceYears = Math.max(4, currentYear - SITE_CONFIG.foundedYear);

/* --------------------------------------------------------------------------
   1. Populate Dynamic Config Fields (brand, copyright year, experience)
   -------------------------------------------------------------------------- */
function hydrateConfig() {
  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });
  document.querySelectorAll('[data-brand-short]').forEach((el) => {
    el.textContent = SITE_CONFIG.shortName;
  });
  document.querySelectorAll('[data-exp-years]').forEach((el) => {
    el.textContent = `${experienceYears}+`;
  });
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(currentYear);
  });
  document.querySelectorAll('[data-contact-email]').forEach((el) => {
    el.textContent = SITE_CONFIG.email;
    if (el.tagName === 'A') el.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll('[data-contact-phone]').forEach((el) => {
    el.textContent = SITE_CONFIG.displayPhone;
  });
  document.querySelectorAll('[data-contact-city]').forEach((el) => {
    el.textContent = SITE_CONFIG.city;
  });

  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SITE_CONFIG.brandName}, I would like to discuss a structural steel / detailing project.`
  )}`;
  document.querySelectorAll('[data-whatsapp-direct]').forEach((el) => {
    el.href = waUrl;
  });
}

/* --------------------------------------------------------------------------
   2. Top-Layer Dialog Exit & Light-Dismiss Fallbacks (MWG dialog guides)
   -------------------------------------------------------------------------- */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog?.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function setupDialogEnhancements(dialog) {
  if (!dialog) return;

  // Reset returnValue on close so stale values don't leak across invocations
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  // Route Esc / cancel through animated exit helper where needed
  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(dialog);
    }
  });

  // Explicit close buttons (no inline onclick)
  dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => closeTopLayer(dialog));
  });

  // Fallback light-dismiss for Safari / browsers lacking closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        closeTopLayer(dialog);
      }
      pressedOutside = false;
    });
  }
}

/* --------------------------------------------------------------------------
   3. Cross-Browser Scroll Progress, Shrinking Header & Chapter Rail Sync
   -------------------------------------------------------------------------- */
function initScrollChoreography() {
  const progressBar = document.querySelector('#scroll-progress-bar');
  const header = document.querySelector('#site-header');

  // Scroll progress bar fallback (only when CSS scroll() timeline unsupported)
  if (progressBar && !CSS.supports('animation-timeline', 'scroll()') && !prefersReducedMotion()) {
    let raf = null;
    const updateProgress = () => {
      raf = null;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!raf) raf = requestAnimationFrame(updateProgress);
      },
      { passive: true }
    );
    updateProgress();
  }

  // Shrinking sticky header fallback + live scroll-padding-top sync
  const updateHeaderState = () => {
    if (!header) return;
    const isCompact = window.scrollY > 40;
    if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
      header.classList.toggle('is-compact', isCompact);
    }
    const h = Math.round(header.getBoundingClientRect().height);
    if (h > 0) {
      document.documentElement.style.scrollPaddingTop = `${h}px`;
    }
  };
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('resize', updateHeaderState, { passive: true });
  updateHeaderState();

  // Gentle reveal observer (when JS runs & motion allowed, reveals stay subtle and fast)
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0 && !prefersReducedMotion()) {
    document.documentElement.classList.add('js-reveal-ready');
    const io = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // Fluid passive chapter-rail & primary-nav sync (no scroll snapping)
  const sections = [...document.querySelectorAll('[data-snap-section]')];
  const railLinks = [...document.querySelectorAll('.chapter-rail__link')];
  const navLinks = [...document.querySelectorAll('.primary-nav__link')];

  const setActiveSection = (id) => {
    railLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const findClosestSectionId = () => {
    const headerOffset = header ? header.getBoundingClientRect().height + 36 : 96;
    let bestId = sections[0]?.id || 'hero';
    let bestDist = Infinity;
    for (const sec of sections) {
      const dist = Math.abs(sec.getBoundingClientRect().top - headerOffset);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = sec.id;
      }
    }
    return bestId;
  };

  let navRaf = null;
  window.addEventListener(
    'scroll',
    () => {
      if (!navRaf) {
        navRaf = requestAnimationFrame(() => {
          navRaf = null;
          setActiveSection(findClosestSectionId());
        });
      }
    },
    { passive: true }
  );

  const syncInitial = () => setActiveSection(findClosestSectionId());
  window.addEventListener('hashchange', () => setTimeout(syncInitial, 60));
  if (document.readyState === 'complete') {
    syncInitial();
  } else {
    window.addEventListener('load', syncInitial, { once: true });
  }
}

/* --------------------------------------------------------------------------
   4. Pinned Process Step Sync (clickable links + monotonic reading-line tracker)
   -------------------------------------------------------------------------- */
function initProcessTracker() {
  const indexList = document.querySelector('#process-index');
  const sheetsContainer = document.querySelector('#process-steps');
  const header = document.querySelector('#site-header');
  if (!indexList || !sheetsContainer) return;

  PROCESS_STEPS.forEach((step, idx) => {
    const li = document.createElement('li');
    li.className = `process-index__item${idx === 0 ? ' is-active' : ''}`;
    li.dataset.stepId = step.id;
    li.innerHTML = `<a class="process-index__link" href="#${step.id}"${idx === 0 ? ' aria-current="step"' : ''}><span class="process-index__num">${step.num}</span><span>${step.title}</span></a>`;
    indexList.append(li);

    const card = document.createElement('article');
    card.className = `process-sheet reveal${idx === 0 ? ' is-active' : ''}`;
    card.id = step.id;
    card.innerHTML = `
      <div class="process-sheet__top">
        <span class="process-sheet__step">Phase ${step.num}</span>
        <span class="process-sheet__sla">${step.sla}</span>
      </div>
      <h3>${step.title}</h3>
      <p class="process-sheet__body">${step.body}</p>
      <p class="process-sheet__output">${step.output}</p>
    `;
    sheetsContainer.append(card);
  });

  const indexItems = [...indexList.querySelectorAll('.process-index__item')];
  const indexLinks = [...indexList.querySelectorAll('.process-index__link')];
  const sheetCards = [...sheetsContainer.querySelectorAll('.process-sheet')];

  let activeId = PROCESS_STEPS[0]?.id;
  let manualLockUntil = 0;

  const setActiveStep = (id) => {
    if (!id || id === activeId) return;
    activeId = id;
    indexItems.forEach((item, i) => {
      const isMatch = item.dataset.stepId === id;
      item.classList.toggle('is-active', isMatch);
      if (isMatch) {
        indexLinks[i].setAttribute('aria-current', 'step');
      } else {
        indexLinks[i].removeAttribute('aria-current');
      }
    });
    sheetCards.forEach((card) => card.classList.toggle('is-active', card.id === id));
  };

  // Immediate crisp feedback when clicking/tapping any side title
  indexLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
      manualLockUntil = Date.now() + 700;
      setActiveStep(PROCESS_STEPS[idx].id);
    });
  });

  // Deterministic reading-line calculation: never jumps backward/forward erratically
  const updateFromScroll = () => {
    if (Date.now() < manualLockUntil) return;
    const headerH = header ? header.getBoundingClientRect().height : 64;
    const readingLine = headerH + Math.min(window.innerHeight * 0.28, 220);

    let chosenId = sheetCards[0].id;
    for (const card of sheetCards) {
      if (card.getBoundingClientRect().top <= readingLine) {
        chosenId = card.id;
      } else {
        break;
      }
    }
    setActiveStep(chosenId);
  };

  let raf = null;
  window.addEventListener(
    'scroll',
    () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = null;
          updateFromScroll();
        });
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', updateFromScroll, { passive: true });
  updateFromScroll();
}

/* --------------------------------------------------------------------------
   5. Interactive Regional Standards Switcher (syncs into RFQ form!)
   -------------------------------------------------------------------------- */
function initRegions() {
  const tabBtns = [...document.querySelectorAll('.region-tab')];
  const detail = document.querySelector('#region-detail');
  if (!tabBtns.length || !detail) return;

  const renderRegion = (key, syncRfq = false) => {
    const r = REGIONS[key];
    if (!r) return;

    tabBtns.forEach((btn) => {
      const isSelected = btn.dataset.region === key;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;
    });

    detail.setAttribute('aria-labelledby', `region-tab-${key}`);
    detail.innerHTML = `
      <div>
        <span class="eyebrow">${r.name} Standards</span>
        <h3>${r.heading}</h3>
      </div>
      <p>${r.description}</p>
      <dl class="region-detail__meta">
        <div class="meta-pair">
          <dt>Design Codes</dt>
          <dd>${r.codes}</dd>
        </div>
        <div class="meta-pair">
          <dt>Units</dt>
          <dd>${r.units}</dd>
        </div>
        <div class="meta-pair">
          <dt>Key Outputs</dt>
          <dd>${r.deliverables}</dd>
        </div>
        <div class="meta-pair">
          <dt>IST Overlap</dt>
          <dd>${r.overlap}</dd>
        </div>
      </dl>
      <div>
        <a href="#rfq" class="btn btn--secondary" data-prefill-region="${r.id}">
          Start a ${r.name} Inquiry
        </a>
      </div>
    `;

    detail.querySelector('[data-prefill-region]')?.addEventListener('click', () => {
      applyRegionToRfq(r.id);
    });

    if (syncRfq) {
      applyRegionToRfq(r.id);
    }
  };

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => renderRegion(btn.dataset.region, true));
    btn.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      const next = tabBtns[(idx + dir + tabBtns.length) % tabBtns.length];
      next.focus();
      renderRegion(next.dataset.region, true);
    });
  });

  renderRegion('US', false);
}

function applyRegionToRfq(regionKey) {
  const region = REGIONS[regionKey];
  if (!region) return;
  const radio = document.querySelector(`input[name="region"][value="${regionKey}"]`);
  if (radio) radio.checked = true;
}

/* --------------------------------------------------------------------------
   6. Interactive Services & Deliverables Ledger
   -------------------------------------------------------------------------- */
function initServices() {
  const listEl = document.querySelector('#service-list');
  const panelEl = document.querySelector('#service-panel');
  if (!listEl || !panelEl) return;

  SERVICES.forEach((svc, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'service-row';
    btn.role = 'tab';
    btn.id = `service-tab-${svc.id}`;
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.setAttribute('aria-controls', 'service-panel');
    btn.tabIndex = idx === 0 ? 0 : -1;
    btn.dataset.serviceId = svc.id;
    btn.innerHTML = `
      <span class="service-row__left">
        <span class="service-row__num">${svc.num}</span>
        <span class="service-row__name">${svc.title}</span>
      </span>
      <span aria-hidden="true">→</span>
    `;
    listEl.append(btn);
  });

  const tabs = [...listEl.querySelectorAll('.service-row')];

  const renderService = (id) => {
    const svc = SERVICES.find((s) => s.id === id) || SERVICES[0];
    tabs.forEach((t) => {
      const selected = t.dataset.serviceId === svc.id;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panelEl.setAttribute('aria-labelledby', `service-tab-${svc.id}`);
    panelEl.innerHTML = `
      <div>
        <span class="eyebrow">Discipline ${svc.num}</span>
        <h3>${svc.title}</h3>
      </div>
      <p class="service-panel__lead">${svc.lead}</p>
      <div class="deliverables-heading">Included Deliverables</div>
      <ul class="deliverables-list">
        ${svc.deliverables.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <div class="format-chips" aria-label="Deliverable file formats">
        ${svc.formats.map((f) => `<span class="chip">${f}</span>`).join('')}
      </div>
      <div>
        <a href="#rfq" class="btn btn--primary" data-prefill-service="${svc.title}">
          Quote This Scope
        </a>
      </div>
    `;

    panelEl.querySelector('[data-prefill-service]')?.addEventListener('click', () => {
      const details = document.querySelector('#rfq-details');
      if (details && !details.value.trim()) {
        details.value = `Interested in ${svc.title}. `;
      }
    });
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => renderService(tab.dataset.serviceId));
    tab.addEventListener('keydown', (e) => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      let nextIdx = idx;
      if (e.key === 'ArrowDown') nextIdx = (idx + 1) % tabs.length;
      if (e.key === 'ArrowUp') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = tabs.length - 1;
      tabs[nextIdx].focus();
      renderService(tabs[nextIdx].dataset.serviceId);
    });
  });

  renderService(SERVICES[0].id);
}

/* --------------------------------------------------------------------------
   7. Interactive Comparison Curtain (direct drag/click/keys, no slider chrome)
   -------------------------------------------------------------------------- */
function initCurtainSlider() {
  const viewer = document.querySelector('#curtain-viewer');
  if (!viewer) return;

  let currentPct = 50;

  const setPosition = (val) => {
    const pct = Math.max(5, Math.min(95, Math.round(Number(val))));
    currentPct = pct;
    viewer.style.setProperty('--pos', `${pct}%`);
    viewer.setAttribute('aria-valuenow', String(pct));
    viewer.setAttribute('aria-valuetext', `${pct}% fabrication drawing, ${100 - pct}% built steel`);
  };

  let dragging = false;
  const updateFromPointer = (clientX) => {
    const rect = viewer.getBoundingClientRect();
    if (!rect.width) return;
    setPosition(((clientX - rect.left) / rect.width) * 100);
  };

  viewer.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    viewer.setPointerCapture?.(e.pointerId);
    updateFromPointer(e.clientX);
  });
  viewer.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromPointer(e.clientX);
  });
  viewer.addEventListener('pointerup', () => {
    dragging = false;
  });
  viewer.addEventListener('pointercancel', () => {
    dragging = false;
  });

  // Keyboard accessibility for the slider role
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setPosition(currentPct - 5);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setPosition(currentPct + 5);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(95);
    }
  });

  setPosition(50);
}

/* --------------------------------------------------------------------------
   8. Sample Vault Filters + Native <dialog> Dossier Drawer
   -------------------------------------------------------------------------- */
function initSampleVault() {
  const grid = document.querySelector('#sample-grid');
  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  const countEl = document.querySelector('#vault-count');
  const dialog = document.querySelector('#dossier-dialog');
  const content = document.querySelector('#dossier-content');
  if (!grid || !dialog || !content) return;

  setupDialogEnhancements(dialog);

  const openDossier = (project) => {
    content.innerHTML = `
      <img
        class="dossier__img"
        src="${project.image}"
        alt="${project.imageAlt}"
        width="1152"
        height="864"
        decoding="async"
      >
      <div>
        <span class="dossier__kicker">${project.region} · ${project.category} · ${project.code}</span>
        <h1 id="dossier-title" style="font-size: var(--text-xl); margin-block-start: 0.4rem;">
          ${project.title}
        </h1>
      </div>
      <p style="color: var(--ink-muted); font-size: var(--text-sm);">${project.summary}</p>
      <dl class="dossier__specs">
        <div class="meta-pair">
          <dt>Scope Size</dt>
          <dd>${project.tonnage}</dd>
        </div>
        <div class="meta-pair">
          <dt>Turnaround</dt>
          <dd>${project.timeline}</dd>
        </div>
        <div class="meta-pair">
          <dt>Software</dt>
          <dd>${project.software}</dd>
        </div>
        <div class="meta-pair">
          <dt>Standard</dt>
          <dd>${project.code}</dd>
        </div>
      </dl>
      <div>
        <h2 style="font-size: 1rem; margin-block-end: 0.65rem;">Key Scope &amp; Checks</h2>
        <ul class="dossier__list">
          ${project.scope.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h2 style="font-size: 1rem; margin-block-end: 0.65rem;">Deliverables Issued</h2>
        <div class="format-chips" style="border: 0; padding: 0;">
          ${project.deliverables.map((d) => `<span class="chip chip--light">${d}</span>`).join('')}
        </div>
      </div>
      <p style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--ink-subtle); border-block-start: 1px solid var(--rule-soft); padding-block-start: 1rem;">
        ${project.note}
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
        <a href="#rfq" class="btn btn--primary" id="dossier-quote-btn">Request Similar Package</a>
        <button type="button" class="btn btn--secondary" data-dossier-close>Close</button>
      </div>
    `;

    content.querySelector('[data-dossier-close]')?.addEventListener('click', () => closeTopLayer(dialog));
    content.querySelector('#dossier-quote-btn')?.addEventListener('click', () => {
      applyRegionToRfq(project.region);
      closeTopLayer(dialog);
    });

    dialog.showModal();
  };

  const renderGrid = (filter) => {
    const items =
      filter === 'ALL'
        ? SAMPLE_PROJECTS
        : SAMPLE_PROJECTS.filter((p) => p.category === filter);

    grid.innerHTML = '';
    items.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'sample-card sample-card--enter';
      card.innerHTML = `
        <div class="sample-card__media">
          <img
            src="${project.image}"
            alt="${project.imageAlt}"
            width="1152"
            height="864"
            loading="lazy"
          >
          <span class="sample-card__region">${project.region} · ${project.code}</span>
        </div>
        <div class="sample-card__body">
          <h3 class="sample-card__title">${project.title}</h3>
          <p class="sample-card__summary">${project.summary}</p>
          <div class="sample-card__specs">
            <span class="chip chip--light">${project.tonnage}</span>
            <span class="chip chip--light">${project.software}</span>
            <span class="chip chip--light">${project.category}</span>
          </div>
          <button type="button" class="btn btn--secondary sample-card__action">
            Inspect Dossier <span class="visually-hidden">for ${project.title}</span>
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => openDossier(project));
      grid.append(card);
    });

    if (countEl) {
      countEl.textContent = `Showing ${items.length} of ${SAMPLE_PROJECTS.length} sample packages`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderGrid(btn.dataset.filter);
    });
  });

  renderGrid('ALL');
}

/* --------------------------------------------------------------------------
   9. Mobile Navigation Drawer (native <dialog>)
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const trigger = document.querySelector('#menu-toggle');
  const dialog = document.querySelector('#mobile-nav-dialog');
  if (!trigger || !dialog) return;

  setupDialogEnhancements(dialog);

  trigger.addEventListener('click', () => {
    dialog.showModal();
  });

  dialog.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeTopLayer(dialog);
    });
  });
}

/* --------------------------------------------------------------------------
   10. Light / Dark Theme Switcher (MWG dark-mode-toggle two-state pattern)
   Initial theme follows system preference; user override persists in
   localStorage; switching back to match OS removes the key so it tracks OS again.
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.querySelector('#theme-toggle');
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (!toggleBtn || !metaScheme) return;

  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

  const getStored = () => {
    try {
      const val = localStorage.getItem('color-scheme');
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  };

  const getRenderedScheme = () => {
    const stored = getStored();
    if (stored) return stored;
    return darkMedia.matches ? 'dark' : 'light';
  };

  const syncMeta = () => {
    const stored = getStored();
    metaScheme.content = stored ?? 'light dark';
    if (metaThemeColor) {
      metaThemeColor.content = getRenderedScheme() === 'dark' ? '#0e1116' : '#f3efe7';
    }
  };

  toggleBtn.addEventListener('click', () => {
    const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
    const system = darkMedia.matches ? 'dark' : 'light';

    try {
      if (target !== system) {
        localStorage.setItem('color-scheme', target);
      } else {
        localStorage.removeItem('color-scheme');
      }
    } catch {
      // Storage blocked — apply directly in memory for this session
      metaScheme.content = target;
      return;
    }

    syncMeta();
  });

  // Stay synced across open tabs
  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') syncMeta();
  });

  // Keep browser chrome theme-color updated when OS preference flips while unpinned
  darkMedia.addEventListener?.('change', () => {
    if (!getStored()) syncMeta();
  });

  syncMeta();
}

/* --------------------------------------------------------------------------
   11. Simple Email-Only Enquiry Form (5 fields: name, email, company, region, details)
   WhatsApp is handled independently by the standalone redirect buttons.
   -------------------------------------------------------------------------- */
function initRfqForm() {
  const form = document.querySelector('#rfq-form');
  const statusEl = document.querySelector('#rfq-status');
  const emailBtn = document.querySelector('#btn-send-email');
  if (!form || !statusEl) return;

  // Single centralized polite live region (MWG accessible-error-announcement)
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  let announcedField;
  const flagged = new WeakSet();
  const announced = new WeakSet();
  const hasNativeUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceText = (text) => {
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => {
      announcer.textContent = text;
    }, 500);
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    announcedField = el;
    announceText(label + spokenText(error));
  };

  const syncAria = (el, announce = false) => {
    if (!el?.matches?.('input, select, textarea') || el.type === 'hidden') return;
    const invalid =
      (hasNativeUserInvalid && el.matches(':user-invalid')) ||
      el.classList.contains('user-invalid-fallback');

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  if (!hasNativeUserInvalid) {
    const updateFallback = (input) => {
      if (!input.checkValidity) return;
      const valid = input.validity.valid;
      input.classList.toggle('user-invalid-fallback', !valid);
      input.classList.toggle('user-valid-fallback', valid);
      syncAria(input, true);
    };
    form.addEventListener(
      'blur',
      (e) => {
        const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(e.target, st);
        if (st.interacted) updateFallback(e.target);
      },
      true
    );
    form.addEventListener('input', (e) => {
      const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyState.set(e.target, st);
      if (st.blurred) updateFallback(e.target);
    });
    form.addEventListener(
      'invalid',
      (e) => {
        dirtyState.set(e.target, { interacted: true, blurred: true });
        announced.add(e.target);
        updateFallback(e.target);
      },
      true
    );
  } else {
    form.addEventListener('blur', (e) => syncAria(e.target, true), true);
    form.addEventListener('input', (e) => {
      if (e.target.validity?.valid) {
        e.target.classList.remove('user-invalid-fallback');
      }
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });
    form.addEventListener(
      'change',
      (e) => {
        if (e.target.validity?.valid) {
          e.target.classList.remove('user-invalid-fallback');
        }
        syncAria(e.target, true);
      },
      true
    );
    form.addEventListener(
      'invalid',
      (e) => {
        announced.add(e.target);
        syncAria(e.target);
      },
      true
    );
  }

  form.addEventListener('reset', () => {
    setTimeout(() => {
      [...form.elements].forEach((el) => {
        dirtyState.delete(el);
        el.classList?.remove('user-invalid-fallback', 'user-valid-fallback');
        syncAria(el);
      });
    });
  });

  const showStatus = (message, type = 'ok') => {
    statusEl.textContent = message;
    statusEl.className = `rfq-status is-visible rfq-status--${type}`;
    announceText(message);
  };

  // Populate FormSubmit _next return URL so visitors return to this page after reCAPTCHA
  const nextInput = form.querySelector('#rfq-next');
  if (nextInput && window.location.protocol.startsWith('http')) {
    nextInput.value = `${window.location.origin}${window.location.pathname}?enquiry=sent#rfq`;
  }

  // Show confirmation banner when returning from FormSubmit submission
  const params = new URLSearchParams(window.location.search);
  if (params.get('enquiry') === 'sent') {
    showStatus('Thank you — your enquiry has been sent. We will reply within 24 business hours.', 'ok');
    params.delete('enquiry');
    const cleanQuery = params.toString();
    const cleanUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', cleanUrl);
  }

  const resolveFormEndpoint = () => {
    if (SITE_CONFIG.formEndpoint) return SITE_CONFIG.formEndpoint.trim();
    if (SITE_CONFIG.useFormSubmit && SITE_CONFIG.email && !SITE_CONFIG.email.endsWith('.example')) {
      return `https://formsubmit.co/${encodeURIComponent(SITE_CONFIG.email)}`;
    }
    return '';
  };

  form.addEventListener('submit', async (e) => {
    // Honeypot check
    const hp = form.querySelector('#rfq-website');
    if (hp && hp.value.trim() !== '') {
      e.preventDefault();
      return;
    }

    if (!form.checkValidity()) {
      e.preventDefault();
      const invalidFields = [...form.querySelectorAll(':invalid')].filter(
        (el) => el.matches('input, select, textarea') && el.type !== 'hidden'
      );
      invalidFields.forEach((field) => {
        field.classList.add('user-invalid-fallback');
        announced.add(field);
        syncAria(field);
      });
      if (invalidFields[0]) {
        invalidFields[0].focus();
        showStatus('Please fix the highlighted required fields before sending.', 'error');
      }
      return;
    }

    const endpoint = resolveFormEndpoint();

    // Case 1: Native FormSubmit POST (shows built-in Google reCAPTCHA & emails directly)
    if (endpoint && endpoint.includes('formsubmit.co') && !endpoint.includes('/ajax/')) {
      form.action = endpoint;
      form.method = 'POST';
      emailBtn.disabled = true;
      emailBtn.textContent = 'Opening verification…';
      // Allow native form submit to proceed so FormSubmit presents its reCAPTCHA check
      return;
    }

    e.preventDefault();

    const fd = new FormData(form);
    const data = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      company: String(fd.get('company') || '').trim() || 'Not specified',
      region: String(fd.get('region') || 'US'),
      details: String(fd.get('details') || '').trim(),
    };

    const brief = [
      `New Enquiry — ${SITE_CONFIG.brandName}`,
      `────────────────────────`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company}`,
      `Region: ${data.region} (${REGIONS[data.region]?.name || ''})`,
      ``,
      `Enquiry Details:`,
      data.details,
    ].join('\n');

    // Case 2: Explicit AJAX / Web3Forms / custom relay endpoint
    if (endpoint) {
      emailBtn.disabled = true;
      const origLabel = emailBtn.textContent;
      emailBtn.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `Enquiry (${data.region}) — ${data.name}`,
            _captcha: 'true',
            ...data,
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        showStatus('Enquiry sent successfully. You will receive a reply within 24 business hours.', 'ok');
        form.reset();
      } catch {
        window.location.href = buildMailtoUrl(data, brief);
        showStatus('Could not reach form endpoint — opened your email app with the pre-filled enquiry instead.', 'error');
      } finally {
        emailBtn.disabled = false;
        emailBtn.textContent = origLabel;
      }
      return;
    }

    // Case 3: Fallback while CONTACT_EMAIL is still a .example placeholder
    window.location.href = buildMailtoUrl(data, brief);
    showStatus(
      `Email draft opened for ${SITE_CONFIG.email}. Set CONTACT_EMAIL in GitHub Repository Variables to enable FormSubmit + reCAPTCHA automatically.`,
      'ok'
    );
  });
}

function buildMailtoUrl(data, brief) {
  const subject = `Enquiry [${data.region}] — ${data.name}`;
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
hydrateConfig();
initThemeToggle();
initProcessTracker();
initRegions();
initServices();
initCurtainSlider();
initSampleVault();
initMobileNav();
initRfqForm();
initScrollChoreography();
