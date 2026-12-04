// Theme (light / dark)
const THEME_KEY = 'pearmac-theme';
const themeButtons = document.querySelectorAll('.theme-toggle');
const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

const applyTheme = (theme, persist) => {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;

  themeButtons.forEach((button) => {
    const dark = theme === 'dark';
    const label = dark ? 'Activar modo claro' : 'Activar modo oscuro';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  });

  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', theme === 'dark' ? '#0b0b0d' : '#ffffff');
  }

  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }
};

applyTheme(currentTheme(), false);

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
  });
});

if (typeof themeMedia.addEventListener === 'function') {
  themeMedia.addEventListener('change', (event) => {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (!saved) applyTheme(event.matches ? 'dark' : 'light', false);
  });
}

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

// Contact form: format and open WhatsApp
const WHATSAPP_NUMBER = '5213121142956';
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form) {
  const setStatus = (message, kind) => {
    if (!status) return;
    status.textContent = message;
    status.dataset.kind = kind;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const subject = form.dataset.subject || 'Consulta pearmacservices';
    const lines = [`*${subject}*`, ''];

    Array.from(form.elements).forEach((el) => {
      if (!el.name || !el.name.trim() || el.disabled) return;
      if (el.type === 'hidden' || el.type === 'submit' || el.type === 'button') return;
      const value = String(data.get(el.name) || '').trim();
      if (!value) return;
      const label = el.id ? form.querySelector(`label[for="${el.id}"]`) : null;
      const name = label ? label.textContent.trim() : el.name;
      lines.push(`*${name}:* ${value}`);
    });

    lines.push('', `Enviado desde: ${window.location.href}`);
    const text = lines.join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
    setStatus(form.dataset.success || 'Abriendo WhatsApp con tu mensaje...', 'success');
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
