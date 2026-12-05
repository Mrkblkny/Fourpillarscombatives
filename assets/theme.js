// Four Pillars Combatives theme selector: Light, Dark, or Follow device.
// The choice is stored in localStorage under "fpc-theme" on this domain, so
// it carries over to the Online Training app at /online-training/ as well.
// A tiny inline script in each page's <head> applies the saved theme before
// the page paints; this file adds the selector and keeps it in sync.
(() => {
  const KEY = 'fpc-theme';
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY) || 'system'; } catch { return 'system'; } };
  const apply = choice => {
    if (choice === 'light' || choice === 'dark') root.dataset.theme = choice;
    else delete root.dataset.theme;
    const dark = choice === 'dark' || (choice === 'system' && !matchMedia('(prefers-color-scheme: light)').matches);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0c0c0b' : '#f5f0e4');
    document.querySelectorAll('[data-theme-choice]').forEach(b =>
      b.setAttribute('aria-checked', String(b.dataset.themeChoice === choice)));
  };
  const save = choice => { try { choice === 'system' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, choice); } catch {} apply(choice); };

  const icons = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.8 6.8 0 0 0 20 14.5z"/></svg>',
    system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>'
  };
  const header = document.querySelector('.header-inner');
  if (header && !header.querySelector('.theme-menu')) {
    const menu = document.createElement('details');
    menu.className = 'theme-menu';
    menu.innerHTML = '<summary aria-label="Display theme">' + icons.light.replace('aria-hidden="true"', 'aria-hidden="true" class="icon-light"') + '</summary>' +
      '<div class="theme-menu-panel" role="menu" aria-label="Display theme"><p>Display theme</p>' +
      '<button type="button" role="menuitemradio" data-theme-choice="light">' + icons.light + 'Light mode</button>' +
      '<button type="button" role="menuitemradio" data-theme-choice="dark">' + icons.dark + 'Dark mode</button>' +
      '<button type="button" role="menuitemradio" data-theme-choice="system">' + icons.system + 'Follow device settings</button></div>';
    header.insertBefore(menu, header.querySelector('.facebook-header-link') || header.querySelector('.menu-toggle'));
    menu.addEventListener('click', e => {
      const b = e.target.closest('[data-theme-choice]');
      if (!b) return;
      save(b.dataset.themeChoice);
      menu.open = false;
      menu.querySelector('summary').focus();
    });
    menu.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    document.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => apply(read()));
  window.addEventListener('storage', e => { if (e.key === KEY) apply(read()); });
  apply(read());
})();
