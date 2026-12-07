(() => {
  // Progressive enhancement: the portfolio remains usable if WebGL or the CDN is unavailable.
  import('./lab-scene.js').catch((error) => {
    console.info('3D laboratory scene unavailable; keeping the lightweight visual fallback.', error);
  });

  const scientist = document.querySelector('#scientist');
  const scientistWrap = document.querySelector('#scientist-wrap');
  const scene = document.querySelector('#parallax-scene');
  const cursorGlow = document.querySelector('.cursor-glow');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Use the GitHub profile image as a starter portrait. Replace it with images/original.png when available.
  scientist.addEventListener('error', () => {
    scientist.hidden = true;
    document.querySelector('.portrait-fallback').style.zIndex = '0';
  }, { once: true });

  // Hover/focus triggers the layered illustrative lab coat + PPE treatment.
  const setLabMode = (active) => {
    scientistWrap.classList.toggle('is-active', active);
    scientistWrap.setAttribute('aria-pressed', String(active));
  };
  scientistWrap.addEventListener('mouseenter', () => setLabMode(true));
  scientistWrap.addEventListener('mouseleave', () => setLabMode(false));
  scientistWrap.addEventListener('focus', () => setLabMode(true));
  scientistWrap.addEventListener('blur', () => setLabMode(false));
  scientistWrap.addEventListener('click', () => setLabMode(!scientistWrap.classList.contains('is-active')));
  scientistWrap.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setLabMode(!scientistWrap.classList.contains('is-active'));
    }
  });

  // Gentle 2.5D response, kept intentionally restrained for performance and comfort.
  window.addEventListener('pointermove', (event) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const px = event.clientX / window.innerWidth - 0.5;
    const py = event.clientY / window.innerHeight - 0.5;
    if (cursorGlow) {
      cursorGlow.style.left = `${event.clientX - 200}px`;
      cursorGlow.style.top = `${event.clientY - 200}px`;
    }
    if (scene && window.innerWidth > 680) {
      scene.style.setProperty('--mx', `${px * 12}px`);
      scene.style.setProperty('--my', `${py * 10}px`);
      scene.style.setProperty('--parallax-x', `${px * 8}px`);
    }
  }, { passive: true });

  // Reveal sections as they enter the viewport; IntersectionObserver avoids scroll polling.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // Subtle pointer tilt on desktop project panels.
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (reducedMotion || event.pointerType === 'touch' || window.innerWidth < 800) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // Magnetic button motion, disabled for touch and reduced-motion preferences.
  document.querySelectorAll('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      if (reducedMotion || event.pointerType === 'touch') return;
      const rect = button.getBoundingClientRect();
      button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.08}px, ${(event.clientY - rect.top - rect.height / 2) * 0.12}px)`;
    });
    button.addEventListener('pointerleave', () => { button.style.transform = ''; });
  });

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Buka menu' : 'Tutup menu');
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu');
  }));

  document.querySelector('#year').textContent = new Date().getFullYear();
})();
