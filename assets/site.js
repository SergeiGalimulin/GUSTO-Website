(() => {
  const nav = document.querySelector('.nav');
  const menu = document.getElementById('main-menu');
  const button = document.querySelector('.menu-toggle');
  if (!nav || !menu || !button) return;
  document.documentElement.classList.add('js');
  const setOpen = (open) => {
    nav.dataset.menuOpen = String(open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  };
  setOpen(false);
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && button.getAttribute('aria-expanded') === 'true') setOpen(false);
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
})();

;(() => {
  const video = document.querySelector('.hero-visual video');
  if (!video) return;
  const mobile = matchMedia('(max-width:800px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function refresh() {
    const base = mobile.matches ? 'assets/mobile' : 'assets/desktop';
    video.poster = base + '.webp';
    video.replaceChildren();
    if (!reduced.matches) {
      for (const ext of ['mp4', 'webm']) {
        const source = document.createElement('source');
        source.src = base + '.' + ext;
        source.type = 'video/' + ext;
        video.append(source);
      }
    }
    video.load();
  }
  mobile.addEventListener('change', refresh);
  reduced.addEventListener('change', refresh);
  refresh();
})();
