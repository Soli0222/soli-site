import type { PkeNode } from '../data/portfolio';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------------------
 * 1. Polestar Celestial Starfield Canvas (Hero Backdrop)
 * ------------------------------------------------------------------------ */
function initPolestarCanvas(): void {
  const canvas = document.getElementById('polestar-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  interface Star {
    x: number;
    y: number;
    r: number;
    alpha: number;
    phase: number;
    speed: number;
    depth: number;
    polar: boolean;
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars: Star[] = [];
  let pointerX = 0.65;
  let pointerY = 0.35;
  let targetX = 0.65;
  let targetY = 0.35;
  let rafId = 0;
  let isVisible = true;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 420);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(95, Math.max(42, Math.floor((width * height) / 15000)));
    stars = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: i % 9 === 0 ? 1.7 + Math.random() * 0.9 : 0.65 + Math.random() * 1.05,
      alpha: 0.25 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.004 + Math.random() * 0.012,
      depth: 0.4 + Math.random() * 1.1,
      polar: i % 5 === 0,
    }));
  };

  const drawFrame = (time: number) => {
    ctx.clearRect(0, 0, width, height);

    pointerX += (targetX - pointerX) * 0.04;
    pointerY += (targetY - pointerY) * 0.04;
    const offsetX = (pointerX - 0.5) * 26;
    const offsetY = (pointerY - 0.5) * 18;

    const coords: { x: number; y: number; polar: boolean }[] = [];

    for (const star of stars) {
      const twinkle = prefersReducedMotion
        ? 1
        : 0.65 + 0.35 * Math.sin(time * star.speed * 0.1 + star.phase);
      const sx = star.x + offsetX * star.depth;
      const sy = star.y + offsetY * star.depth;

      coords.push({ x: sx, y: sy, polar: star.polar });

      ctx.beginPath();
      ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
      ctx.fillStyle = star.polar
        ? `rgba(105, 214, 255, ${(star.alpha * twinkle).toFixed(3)})`
        : `rgba(226, 238, 252, ${(star.alpha * 0.78 * twinkle).toFixed(3)})`;
      ctx.fill();
    }

    // Subtle constellation links among brighter polar stars
    ctx.lineWidth = 0.7;
    for (let i = 0; i < coords.length; i++) {
      if (!coords[i].polar) continue;
      for (let j = i + 1; j < coords.length; j++) {
        if (!coords[j].polar) continue;
        const dx = coords[i].x - coords[j].x;
        const dy = coords[i].y - coords[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 175) {
          const opacity = (1 - dist / 175) * 0.16;
          ctx.strokeStyle = `rgba(105, 214, 255, ${opacity.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(coords[i].x, coords[i].y);
          ctx.lineTo(coords[j].x, coords[j].y);
          ctx.stroke();
        }
      }
    }
  };

  const loop = (time: number) => {
    if (!isVisible) return;
    drawFrame(time);
    rafId = window.requestAnimationFrame(loop);
  };

  resize();
  drawFrame(0);

  if (!prefersReducedMotion) {
    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX / Math.max(window.innerWidth, 1);
        targetY = e.clientY / Math.max(window.innerHeight, 1);
      },
      { passive: true },
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);
    rafId = window.requestAnimationFrame(loop);
  }

  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      drawFrame(performance.now());
    }, 150);
  });
}

/* --------------------------------------------------------------------------
 * 2. Scroll Progress, Header State & Active Nav Section
 * ------------------------------------------------------------------------ */
function initScrollChrome(): void {
  const header = document.getElementById('site-header');
  const root = document.documentElement;
  let ticking = false;

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
    root.style.setProperty('--scroll-progress', progress.toFixed(4));
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 24);
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    },
    { passive: true },
  );
  updateScroll();

  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-section]'));
  const sections = navLinks
    .map((link) => {
      const id = link.dataset.navSection;
      return id ? document.getElementById(id) : null;
    })
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length === 0) return;

  const setActive = (id: string) => {
    for (const link of navLinks) {
      link.classList.toggle('is-active', link.dataset.navSection === id);
    }
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: '-28% 0px -54% 0px',
      threshold: [0.1, 0.35, 0.6],
    },
  );

  for (const section of sections) {
    sectionObserver.observe(section);
  }
}

/* --------------------------------------------------------------------------
 * 3. Mobile Drawer Menu
 * ------------------------------------------------------------------------ */
function initMobileMenu(): void {
  const toggle = document.getElementById('mobile-menu-toggle') as HTMLButtonElement | null;
  const drawer = document.getElementById('mobile-drawer') as HTMLElement | null;
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    drawer.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
 * 4. Pointer Spotlight on Atmospheric Glass Cards
 * ------------------------------------------------------------------------ */
function initSpotlightCards(): void {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true },
    );
  });
}

/* --------------------------------------------------------------------------
 * 5. Scroll Reveal Choreography
 * ------------------------------------------------------------------------ */
function initReveals(): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (elements.length === 0) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  let hasBelowFold = false;
  for (const el of elements) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      el.classList.add('is-visible');
    } else {
      hasBelowFold = true;
    }
  }

  if (!hasBelowFold) return;
  document.documentElement.classList.add('js-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
  );

  for (const el of elements) {
    if (!el.classList.contains('is-visible')) {
      observer.observe(el);
    }
  }
}

/* --------------------------------------------------------------------------
 * 6. Interactive PKE Topology Inspector & Tabs
 * ------------------------------------------------------------------------ */
function initPkeInteractive(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-pke-tab]'));
  const topologyPanel = document.getElementById('panel-topology');
  const inventoryPanel = document.getElementById('panel-inventory');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.pkeTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (topologyPanel && inventoryPanel) {
        topologyPanel.hidden = mode !== 'topology';
        inventoryPanel.hidden = mode !== 'inventory';
      }
    });
  });

  const dataScript = document.getElementById('pke-nodes-data');
  if (!dataScript?.textContent) return;

  let nodes: PkeNode[] = [];
  try {
    nodes = JSON.parse(dataScript.textContent) as PkeNode[];
  } catch {
    return;
  }

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const svgNodes = Array.from(document.querySelectorAll<SVGGElement>('[data-pke-node]'));
  const pillButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-pke-select]'));

  const roleEl = document.querySelector<HTMLElement>('[data-inspector-role]');
  const labelEl = document.querySelector<HTMLElement>('[data-inspector-label]');
  const hostEl = document.querySelector<HTMLElement>('[data-inspector-host]');
  const summaryEl = document.querySelector<HTMLElement>('[data-inspector-summary]');
  const componentsEl = document.querySelector<HTMLElement>('[data-inspector-components]');

  const selectNode = (id: string) => {
    const node = nodeMap.get(id);
    if (!node) return;

    svgNodes.forEach((g) => g.classList.toggle('is-selected', g.dataset.pkeNode === id));
    pillButtons.forEach((btn) => {
      const active = btn.dataset.pkeSelect === id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (roleEl) roleEl.textContent = node.role;
    if (labelEl) labelEl.textContent = node.label;
    if (hostEl) hostEl.textContent = node.host;
    if (summaryEl) summaryEl.textContent = node.summary;
    if (componentsEl) {
      componentsEl.innerHTML = '';
      for (const comp of node.components) {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = comp;
        componentsEl.appendChild(span);
      }
    }
  };

  svgNodes.forEach((g) => {
    const id = g.dataset.pkeNode;
    if (!id) return;
    g.addEventListener('click', () => selectNode(id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectNode(id);
      }
    });
  });

  pillButtons.forEach((btn) => {
    const id = btn.dataset.pkeSelect;
    if (!id) return;
    btn.addEventListener('click', () => selectNode(id));
  });
}

/* --------------------------------------------------------------------------
 * 7. Product Screenshot Lightbox (<dialog>)
 * ------------------------------------------------------------------------ */
function initLightbox(): void {
  const dialog = document.getElementById('image-lightbox') as HTMLDialogElement | null;
  if (!dialog) return;

  const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const titleEl = document.getElementById('lightbox-title');
  const taglineEl = document.getElementById('lightbox-tagline');
  const repoEl = document.getElementById('lightbox-repo') as HTMLAnchorElement | null;
  const closeBtn = document.getElementById('lightbox-close');

  let lastTrigger: HTMLElement | null = null;

  document.querySelectorAll<HTMLButtonElement>('[data-lightbox-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      lastTrigger = trigger;
      if (imgEl) {
        imgEl.src = trigger.dataset.lightboxSrc ?? '';
        imgEl.alt = trigger.dataset.lightboxAlt ?? '';
      }
      if (titleEl) titleEl.textContent = trigger.dataset.lightboxTitle ?? '';
      if (taglineEl) taglineEl.textContent = trigger.dataset.lightboxTagline ?? '';
      if (repoEl) repoEl.href = trigger.dataset.lightboxUrl ?? '#';

      dialog.showModal();
    });
  });

  const closeDialog = () => {
    if (dialog.open) dialog.close();
  };

  closeBtn?.addEventListener('click', closeDialog);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', () => {
    lastTrigger?.focus();
  });
}

/* --------------------------------------------------------------------------
 * 8. Archive Category Filtering
 * ------------------------------------------------------------------------ */
function initArchiveFilter(): void {
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-archive-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('#archive-grid [data-category]'));
  const countEl = document.getElementById('archive-count');
  if (filterBtns.length === 0 || cards.length === 0) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.archiveFilter ?? 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        card.hidden = !matches;
        if (matches) {
          visibleCount++;
          card.classList.add('is-visible');
        }
      });

      if (countEl) {
        countEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'repository' : 'repositories'}`;
      }
    });
  });
}

/* --------------------------------------------------------------------------
 * 9. Copy-to-Clipboard Controls (Email & YAML)
 * ------------------------------------------------------------------------ */
function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((btn) => {
    const label = btn.querySelector<HTMLElement>('[data-copy-label]');
    const defaultText = label?.textContent ?? 'Copy';
    let timer: number | undefined;

    btn.addEventListener('click', async () => {
      const value = btn.dataset.copyText;
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied ✓';
      } catch {
        if (label) label.textContent = 'Copy failed';
      }

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) label.textContent = defaultText;
      }, 2200);
    });
  });
}

initPolestarCanvas();
initScrollChrome();
initMobileMenu();
initSpotlightCards();
initReveals();
initPkeInteractive();
initLightbox();
initArchiveFilter();
initCopyButtons();
