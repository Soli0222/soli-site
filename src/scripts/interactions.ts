function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('#mobile-menu-toggle');
  const drawer = document.querySelector<HTMLElement>('#mobile-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    drawer.hidden = !open;
  };

  toggle.addEventListener('click', () => setOpen(drawer.hidden));
  drawer.addEventListener('click', (event) => {
    const link = (event.target as Element).closest('a');
    if (!link) return;
    setOpen(false);

    if (link.hash) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    }
  });
  toggle.closest('header')?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      event.preventDefault();
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!drawer.hidden && event.target instanceof Node && !drawer.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  window.matchMedia('(max-width: 700px)').addEventListener('change', (event) => {
    if (!event.matches) setOpen(false);
  });
}

function initPke(): void {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-pke-tab]')];
  const selectTab = (selected: HTMLButtonElement) => {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !active;
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    });
  });

  const nodes = [...document.querySelectorAll<HTMLButtonElement>('[data-pke-select]')];
  const details = [...document.querySelectorAll<HTMLElement>('[data-pke-detail]')];
  for (const node of nodes) {
    node.addEventListener('click', () => {
      for (const button of nodes) button.setAttribute('aria-pressed', String(button === node));
      for (const detail of details) detail.hidden = detail.dataset.pkeDetail !== node.dataset.pkeSelect;
    });
  }
}

function initLightbox(): void {
  const dialog = document.querySelector<HTMLDialogElement>('#image-lightbox');
  const image = document.querySelector<HTMLImageElement>('#lightbox-img');
  const title = document.getElementById('lightbox-title');
  const tagline = document.getElementById('lightbox-tagline');
  const repo = document.querySelector<HTMLAnchorElement>('#lightbox-repo');
  if (!dialog || !image || !title || !tagline || !repo) return;

  let trigger: HTMLButtonElement | undefined;
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-lightbox-open]')) {
    button.addEventListener('click', () => {
      const { lightboxSrc, lightboxAlt, lightboxTitle, lightboxTagline, lightboxUrl } = button.dataset;
      if (!lightboxSrc || !lightboxUrl || dialog.open) return;
      trigger = button;
      image.src = lightboxSrc;
      image.alt = lightboxAlt ?? '';
      title.textContent = lightboxTitle ?? '';
      tagline.textContent = lightboxTagline ?? '';
      repo.href = lightboxUrl;
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus());
}

function initArchiveFilter(): void {
  const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-archive-filter]')];
  const rows = [...document.querySelectorAll<HTMLElement>('#archive-list [data-category]')];
  const count = document.getElementById('archive-count');
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const category = filter.dataset.archiveFilter;
      for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
      for (const row of rows) row.hidden = category !== 'all' && row.dataset.category !== category;
      if (count) count.textContent = `${rows.filter((row) => !row.hidden).length} 件`;
    });
  }
}

function initCopyButtons(): void {
  const status = document.getElementById('copy-status');
  if (!status) return;
  let timer: number | undefined;

  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy-text]')) {
    button.addEventListener('click', async () => {
      if (!button.dataset.copyText) return;
      try {
        await navigator.clipboard.writeText(button.dataset.copyText);
        status.textContent = 'クリップボードにコピーしました。';
      } catch {
        status.textContent = 'コピーできませんでした。';
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { status.textContent = ''; }, 2600);
    });
  }
}

initMobileMenu();
initPke();
initLightbox();
initArchiveFilter();
initCopyButtons();
