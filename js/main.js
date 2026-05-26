/**
 * Zenta Solutions — Landing Page
 * Configuración centralizada
 */
const ZENTA_CONFIG = {
  whatsappNumber: '593990038074',
  whatsappMessage: 'Hola, me interesa conocer Zenta Solutions (Zenta Academy y Zentafact). Quisiera solicitar más información.',
  email: 'ale_bas98@hotmail.com',
  urls: {
    academy: 'https://academy.zentaec.online/',
    zentafact: 'https://fact.zentaec.online/',
    academyLogin: 'https://academy.zentaec.online/auth/login',
    zentafactRegister: 'https://fact.zentaec.online/auth/register',
    zentafactLogin: 'https://fact.zentaec.online/auth/login'
  }
};

function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || ZENTA_CONFIG.whatsappMessage);
  return `https://wa.me/${ZENTA_CONFIG.whatsappNumber}?text=${text}`;
}

function initNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  const toggleScrolled = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };

  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });

  nav.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.getElementById('navMenu');
      if (menu?.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}

function initWhatsApp() {
  const url = buildWhatsAppUrl();

  ['whatsappFloat', 'btnDemoWhatsapp', 'btnHeroWhatsapp', 'footerWhatsapp', 'navWhatsapp'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener';
    }
  });
}

function initContact() {
  const mailto = `mailto:${ZENTA_CONFIG.email}`;

  document.querySelectorAll('[data-email]').forEach(el => {
    el.href = mailto;
  });

  ['btnEmail', 'footerEmail'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = mailto;
  });

  document.querySelectorAll('[data-url]').forEach(el => {
    const key = el.dataset.url;
    if (ZENTA_CONFIG.urls[key]) {
      el.href = ZENTA_CONFIG.urls[key];
    }
  });
}

function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'all' : false
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initWhatsApp();
  initContact();
  initYear();
  initAOS();
});
