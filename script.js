// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    });
  });

  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    }
  });
}

// Contact form: compose mailto with the fields shown on each page
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const fields = Array.from(form.elements).filter((el) => el.name && el.type !== 'hidden');
    const body = fields.map((el) => {
      const label = el.closest('label')?.querySelector('span')?.textContent.trim() || el.name;
      const value = String(data.get(el.name) || '').trim();
      return `${label}: ${value}`;
    }).join('\n');

    const subject = form.dataset.subject || 'Consulta pearmacservices';
    const to = 'soporte@pearmacservices.com';
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    if (status) {
      status.textContent = form.dataset.success || 'Se abrió tu cliente de correo con el mensaje listo para enviar.';
    }
    form.reset();
  });
}

// Hero carousel (MacBook + Pear OS)
const heroSlides = document.querySelectorAll('.carousel-slide');
const heroDots = document.querySelectorAll('.carousel-dot');
const heroCaption = document.getElementById('hero-caption');
const heroCaptions = [
  'Una MacBook descontinuada, lista para volver a usarse.',
  'Escritorio limpio y familiar con Pear OS.',
  'Bienvenida simple, listo para usar.',
  'Aplicaciones para tu día a día.',
];

if (heroSlides.length && heroDots.length) {
  let current = 0;
  let timer;

  const show = (index) => {
    heroSlides[current].classList.remove('active');
    heroDots[current].classList.remove('active');
    heroDots[current].setAttribute('aria-pressed', 'false');
    current = index;
    heroSlides[current].classList.add('active');
    heroDots[current].classList.add('active');
    heroDots[current].setAttribute('aria-pressed', 'true');
    if (heroCaption) heroCaption.textContent = heroCaptions[current] || '';
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => show((current + 1) % heroSlides.length), 3500);
  };

  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => { show(i); start(); });
  });

  const carousel = document.querySelector('.hero-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', start);
  }

  start();
}

// Section navigator
const navPrev = document.getElementById('section-nav-prev');
const navNext = document.getElementById('section-nav-next');
const sectionTargets = Array.from(document.querySelectorAll('main section, .site-footer'));

if (navPrev && navNext && sectionTargets.length) {
  const getCurrentIndex = () => {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let current = 0;
    sectionTargets.forEach((section, i) => {
      if (section.offsetTop <= marker) current = i;
    });
    return current;
  };

  const update = () => {
    const current = getCurrentIndex();
    const atTop = window.scrollY < 40;
    const atEnd = (window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 40;
    navPrev.disabled = atTop;
    navNext.disabled = atEnd;
    navPrev.dataset.target = String(Math.max(current - 1, 0));
    navNext.dataset.target = String(Math.min(current + 1, sectionTargets.length - 1));
  };

  const scrollToSection = (target) => {
    const headerH = 52;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: Math.min(Math.max(top, 0), max), behavior: 'smooth' });
  };

  navPrev.addEventListener('click', () => {
    const target = sectionTargets[Number(navPrev.dataset.target || '0')];
    if (target) scrollToSection(target);
  });

  navNext.addEventListener('click', () => {
    const target = sectionTargets[Number(navNext.dataset.target || '0')];
    if (target) scrollToSection(target);
  });

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
