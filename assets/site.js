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
  const mobile = matchMedia('(max-width:800px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  for (const video of document.querySelectorAll('.hero-visual video, #assistant video')) {
    const hero = video.closest('.hero-visual');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-start';
    button.textContent = '▶';
    button.setAttribute('aria-label', 'Воспроизвести видео');
    button.hidden = true;
    video.after(button);
    let visible = false, requested = false;
    function play() {
      if (!visible || document.hidden || !video.paused) return;
      if (reduced.matches && !requested) { button.hidden = false; return; }
      video.muted = true;
      video.play().catch(error => {
        if (error.name !== 'AbortError' && visible && video.paused) button.hidden = false;
      });
    }
    function sync() {
      if (!visible || document.hidden) video.pause();
      else play();
    }
    function loadHero() {
      const base = mobile.matches ? 'assets/mobile' : 'assets/desktop';
      video.poster = base + '.webp';
      video.replaceChildren();
      for (const ext of ['mp4','webm']) {
        const source = document.createElement('source');
        source.src = base + '.' + ext;
        source.type = 'video/' + ext;
        video.append(source);
      }
      video.load();
      sync();
    }
    video.defaultMuted = video.muted = true;
    video.playsInline = true;
    video.addEventListener('playing', () => { button.hidden = true; });
    video.addEventListener('pause', () => {
      if (visible && !document.hidden && video.paused) button.hidden = false;
    });
    button.addEventListener('click', () => { requested = true; play(); });
    document.addEventListener('click', play);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', sync);
    reduced.addEventListener('change', () => {
      requested = false;
      if (reduced.matches) video.pause();
      sync();
    });
    if (hero) {
      mobile.addEventListener('change', loadHero);
      loadHero();
    }
    function checkVisibility() {
      const rect = video.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0;
      if (inView === visible) return;
      visible = inView;
      sync();
    }
    window.addEventListener('scroll', checkVisibility, {passive:true});
    window.addEventListener('resize', checkVisibility);
    window.addEventListener('load', checkVisibility);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(checkVisibility).observe(video);
    }
    checkVisibility();
  }
})();

(() => {
  const tabs = document.querySelector('.rm-tabs');
  if (!tabs) return;
  const phases = [...document.querySelectorAll('.rm-phase')];
  function show(mode, target) {
    [...tabs.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===mode)));
    phases.forEach((phase,i)=>{
      phase.hidden = mode!==0 && Math.min(i+1,3)!==mode;
      phase.open = target ? phase===target : mode ? !phase.hidden : i===1;
    });
  }
  tabs.hidden=false;
  [...tabs.children].forEach((btn,i)=>btn.addEventListener('click',()=>{
    if(location.hash) history.replaceState(null,'',location.pathname+location.search);
    show(i);
  }));
  function jump(){
    const target=phases.find(p=>'#'+p.id===location.hash);
    if(target){show(0,target);target.scrollIntoView({block:'start'});}
  }
  window.addEventListener('hashchange',jump);
  jump();
})();
