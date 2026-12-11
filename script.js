(() => {
  const body = document.body;
  const welcome = document.getElementById('welcome');
  const enter = document.getElementById('enterSite');
  const languageToggle = document.getElementById('languageToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  let language = 'en';

  // A small, low-cost snowfall effect. Reduced-motion users get a static scene.
  function addSnow(layer, count) {
    if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('i');
      flake.className = 'snowflake';
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.opacity = `${0.25 + Math.random() * 0.65}`;
      flake.style.width = flake.style.height = `${1 + Math.random() * 3}px`;
      flake.style.animationDuration = `${9 + Math.random() * 15}s`;
      flake.style.animationDelay = `${-Math.random() * 22}s`;
      layer.appendChild(flake);
    }
  }
  document.querySelectorAll('.snow-layer').forEach(layer => addSnow(layer, layer.classList.contains('hero-snow') ? 34 : 48));

  enter.addEventListener('click', () => {
    welcome.classList.add('leaving');
    window.setTimeout(() => welcome.remove(), 950);
  });

  function setLanguage(next) {
    language = next;
    body.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = next;
    document.documentElement.dir = body.dir;
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      el.textContent = el.dataset[next];
    });
    languageToggle.textContent = next === 'en' ? 'عربي' : 'English';
    languageToggle.setAttribute('aria-label', next === 'en' ? 'Switch to Arabic' : 'Switch to English');
    document.title = next === 'en' ? 'Ibrahim Rfou — Personal Website' : 'إبراهيم رفوع — الموقع الشخصي';
  }
  languageToggle.addEventListener('click', () => setLanguage(language === 'en' ? 'ar' : 'en'));

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Reveal elements only when they enter the viewport.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // A restrained autumn leaf layer joins the seasonal color transition.
  const leafLayer = document.getElementById('leafLayer');
  if (leafLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 14; i++) {
      const leaf = document.createElement('i');
      leaf.className = 'leaf';
      leaf.style.left = `${Math.random() * 100}%`;
      leaf.style.animationDuration = `${13 + Math.random() * 12}s`;
      leaf.style.animationDelay = `${-Math.random() * 24}s`;
      leaf.style.opacity = `${0.28 + Math.random() * 0.38}`;
      leafLayer.appendChild(leaf);
    }
  }

  // Change the visual mood from winter to autumn around the About section.
  const about = document.getElementById('about');
  const seasonObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) body.classList.add('autumn');
      else if (entry.boundingClientRect.top > 0) body.classList.remove('autumn');
    });
  }, { threshold: 0.24 });
  seasonObserver.observe(about);

  // Highlight the current navigation item.
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a')];
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => activeObserver.observe(section));

  // Shared lightbox for personal photographs and nature photographs.
  const tiles = [...document.querySelectorAll('#personalGallery [data-full], #natureGallery [data-full]')];
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCount = document.getElementById('lightboxCount');
  let currentIndex = 0;
  function showImage(index) {
    currentIndex = (index + tiles.length) % tiles.length;
    const tile = tiles[currentIndex];
    lightboxImage.src = tile.dataset.full;
    lightboxImage.alt = tile.dataset.alt || '';
    lightboxCaption.textContent = tile.dataset.alt || '';
    lightboxCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(tiles.length).padStart(2, '0')}`;
  }
  function openLightbox(tile) {
    showImage(tiles.indexOf(tile));
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    document.getElementById('lightboxClose').focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    lightboxImage.src = '';
  }
  tiles.forEach(tile => tile.addEventListener('click', () => openLightbox(tile)));
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => showImage(currentIndex - 1));
  document.getElementById('lightboxNext').addEventListener('click', () => showImage(currentIndex + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 55) showImage(currentIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });
})();
