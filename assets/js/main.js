/**
 * Configuración comercial central de la landing KippFix.
 */
const KIPPFIX_CONFIG = {
  appBaseUrl: 'https://keepinagency.com/kippfix/app',
  // Único número y punto de contacto oficial (llamadas y WhatsApp).
  whatsappNumber: '584228034663',
  whatsappAddonPrice: 10,
};

(function () {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1. Menú móvil
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Fondo animado de circuitos y partículas (adaptado de 01-login.html)
  const circuitsRoot = document.getElementById('circuits');
  const particlesRoot = document.getElementById('particles');
  if (circuitsRoot && particlesRoot) {
    const NS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, String(attrs[k]));
      parent.appendChild(n);
      return n;
    };

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const traces = [
      ['M820,470 h160 l60,-60 h220 l60,-60 h220', 'b', 'w', 6.5],
      ['M840,540 h260 l60,-60 h180 l40,-40 h200', 'g', 'b', 8],
      ['M830,610 h220 l50,50 h200 l60,-60 h220', 'g', 'w', 9.5],
      ['M860,680 h140 l40,-40 h240 l80,-80 h220', 'b', 'a', 7.5],
      ['M880,400 h100 l50,-50 h160 l60,-60 h260', 'g', 'b', 10],
      ['M850,760 h200 l60,-60 h160 l40,40 h200', 'a', 'w', 11],
    ];

    const right = el('g', {}, circuitsRoot);
    const left = el('g', { transform: 'matrix(-1 0 0 1 1600 0)' }, circuitsRoot);

    const draw = (c, list, k) => {
      list.forEach(([d, base, pulse, dur0], idx) => {
        const dur = (dur0 * k).toFixed(1);
        const i = idx + (k > 1 ? 3 : 0);
        const t = el('path', { d, class: 'trace ' + base }, c);
        el('path', {
          d,
          class: 'pulse ' + pulse,
          pathLength: 100,
          style: `--d:${dur}s;--dl:${-(i * 1.7).toFixed(1)}s`,
        }, c);
        const L = t.getTotalLength();
        const p = t.getPointAtLength(L);
        el('circle', {
          cx: p.x,
          cy: p.y,
          r: 6,
          class: 'node ' + base,
          style: `--d:${3 + (i % 3)}s;--dl:${-i * 0.8}s`,
        }, c);
        const m = t.getPointAtLength(L * 0.45);
        el('circle', {
          cx: m.x,
          cy: m.y,
          r: 3.5,
          class: 'node ' + (base === 'g' ? 'b' : 'g'),
          style: `--d:${4 + (i % 2)}s;--dl:${-i * 1.3}s`,
        }, c);
      });
    };

    draw(right, traces, 1);
    draw(left, [traces[1], traces[0], traces[3], traces[2], traces[5], traces[4]], 1.13);

    const tones = ['', '', 'a', 'b'];
    for (let i = 0; i < 26; i++) {
      el('circle', {
        cx: (80 + rnd() * 1440).toFixed(0),
        cy: (120 + rnd() * 800).toFixed(0),
        r: (1 + rnd() * 2).toFixed(1),
        class: 'pt ' + tones[i % 4],
        style: `--d:${(9 + rnd() * 9).toFixed(1)}s;--dl:${(-rnd() * 18).toFixed(1)}s;--o:${(0.25 + rnd() * 0.45).toFixed(2)}`,
      }, particlesRoot);
    }
  }

  // 3. Galería interactiva multi-screenshot en el Hero Banner
  const tabs = Array.from(document.querySelectorAll('.screen-tab'));
  const thumbs = Array.from(document.querySelectorAll('.thumb-item'));
  const stageImg = document.getElementById('stageImage');
  const stageTitle = document.getElementById('stageTitle');
  const stageDesc = document.getElementById('stageDesc');
  const stageCounter = document.getElementById('stageCounter');
  const prevBtn = document.getElementById('stagePrev');
  const nextBtn = document.getElementById('stageNext');
  const zoomBtn = document.getElementById('stageZoom');
  const stageImgBtn = document.getElementById('stageImageBtn');
  const showcaseCard = document.getElementById('heroShowcase');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxCloseBg = document.getElementById('lightboxCloseBg');

  let currentIndex = 0;
  let autoRotateTimer = null;

  // Precargar los 5 screenshots para evitar parpadeos al cambiar de pantalla
  tabs.forEach((t) => {
    if (t.dataset.src) {
      const preload = new Image();
      preload.src = t.dataset.src;
    }
  });

  function showSlide(index) {
    if (!tabs.length) return;
    currentIndex = (index + tabs.length) % tabs.length;
    const activeTab = tabs[currentIndex];
    const src = activeTab.dataset.src || '';
    const title = activeTab.dataset.title || '';
    const desc = activeTab.dataset.desc || '';

    tabs.forEach((t, i) => {
      const active = i === currentIndex;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    thumbs.forEach((th, i) => {
      th.classList.toggle('is-active', i === currentIndex);
    });

    if (stageImg && src) {
      stageImg.classList.add('is-fading');
      window.setTimeout(() => {
        stageImg.src = src;
        stageImg.alt = title;
        stageImg.classList.remove('is-fading');
      }, 120);
    }
    if (stageTitle) stageTitle.textContent = title;
    if (stageDesc) stageDesc.textContent = desc;
    if (stageCounter) stageCounter.textContent = `${currentIndex + 1} / ${tabs.length}`;
  }

  function startAutoRotate() {
    stopAutoRotate();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoRotateTimer = window.setInterval(() => showSlide(currentIndex + 1), 5000);
  }

  function stopAutoRotate() {
    if (autoRotateTimer !== null) {
      window.clearInterval(autoRotateTimer);
      autoRotateTimer = null;
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      showSlide(idx);
      startAutoRotate();
    });
  });

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => {
      showSlide(idx);
      startAutoRotate();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentIndex - 1);
      startAutoRotate();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentIndex + 1);
      startAutoRotate();
    });
  }

  if (showcaseCard) {
    showcaseCard.addEventListener('mouseenter', stopAutoRotate);
    showcaseCard.addEventListener('mouseleave', startAutoRotate);
  }

  function openLightbox() {
    if (!lightbox || !tabs[currentIndex]) return;
    const activeTab = tabs[currentIndex];
    if (lightboxImg) lightboxImg.src = activeTab.dataset.src || '';
    if (lightboxTitle) lightboxTitle.textContent = activeTab.dataset.title || '';
    if (lightboxDesc) lightboxDesc.textContent = activeTab.dataset.desc || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    stopAutoRotate();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    startAutoRotate();
  }

  if (zoomBtn) zoomBtn.addEventListener('click', openLightbox);
  if (stageImgBtn) stageImgBtn.addEventListener('click', openLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxCloseBg) lightboxCloseBg.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  startAutoRotate();

  // 4. Precios dinámicos (Mensual / Trimestral / Anual + Add-on WhatsApp)
  const cycleBtns = document.querySelectorAll('.cycle-btn');
  const waToggle = document.getElementById('whatsappAddonToggle');
  const priceCards = document.querySelectorAll('.price-card');
  const waButtons = document.querySelectorAll('.js-whatsapp-cta');
  let activeCycle = 'monthly';

  function formatUsd(val) {
    return Number.isInteger(val) ? String(val) : val.toFixed(2).replace(/\.00$/, '');
  }

  function updatePricing() {
    const includeWa = waToggle ? waToggle.checked : false;

    priceCards.forEach((card) => {
      const base = Number(card.dataset.base || 0);
      const planSlug = card.dataset.plan || 'arranque';
      const monthly = base + (includeWa ? KIPPFIX_CONFIG.whatsappAddonPrice : 0);

      let displayPrice = monthly;
      let periodText = '/ mes';
      let noteText =
        planSlug === 'full'
          ? 'Por taller · -20% en sucursales adicionales · Tasa BCV USD'
          : '1 taller · Pago en USD o Bs a tasa oficial BCV';

      if (activeCycle === 'quarterly') {
        displayPrice = +(monthly * 3 * 0.9).toFixed(2);
        periodText = '/ trimestre';
        noteText = `Equivale a $${formatUsd(+(displayPrice / 3).toFixed(2))}/mes (10% dto.) · Tasa BCV USD`;
      } else if (activeCycle === 'annual') {
        displayPrice = monthly * 10;
        periodText = '/ año';
        noteText = 'Pagas 10 meses y recibes 12 · Tasa BCV USD';
      }

      const priceEl = card.querySelector('.js-price');
      const periodEl = card.querySelector('.js-period');
      const noteEl = card.querySelector('.js-note');
      const waItemEl = card.querySelector('.js-wa-item');
      const registerLink = card.querySelector('.js-register-link');

      if (priceEl) priceEl.textContent = formatUsd(displayPrice);
      if (periodEl) periodEl.textContent = periodText;
      if (noteEl) noteEl.textContent = noteText;

      if (waItemEl) {
        if (includeWa) {
          waItemEl.classList.remove('is-off');
          waItemEl.classList.add('is-wa-on');
          waItemEl.textContent = 'WhatsApp integrado incluido (+$10/mes)';
        } else {
          waItemEl.classList.add('is-off');
          waItemEl.classList.remove('is-wa-on');
          waItemEl.textContent = 'WhatsApp integrado (Add-on +$10/mes)';
        }
      }

      if (registerLink) {
        const params = new URLSearchParams({ plan: planSlug });
        if (includeWa) params.set('whatsapp', '1');
        if (activeCycle !== 'monthly') params.set('cycle', activeCycle);
        registerLink.href = `${KIPPFIX_CONFIG.appBaseUrl}/users/register?${params.toString()}`;
      }
    });
  }

  cycleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      cycleBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeCycle = btn.dataset.cycle || 'monthly';
      updatePricing();
    });
  });

  if (waToggle) {
    waToggle.addEventListener('change', updatePricing);
  }

  waButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan || 'KippFix';
      const includeWa = waToggle && waToggle.checked ? ' con el Add-on de WhatsApp (+$10/mes)' : '';
      let msg = 'Hola equipo KippFix, quiero información para mi taller de motos.';

      if (plan === 'demo' || plan === 'Demo en taller') {
        msg = 'Hola equipo KippFix, quiero agendar una demo en mi taller de motos.';
      } else if (plan === 'asesor') {
        msg = 'Hola equipo KippFix, quiero asesoría para elegir el mejor plan para mi taller de motos.';
      } else if (plan === 'Add-on WhatsApp') {
        msg = 'Hola equipo KippFix, quiero información sobre el Add-on de WhatsApp (+$10/mes) para mi taller.';
      } else {
        msg = `Hola equipo KippFix, me interesa el ${plan}${includeWa} (frecuencia: ${activeCycle}).`;
      }

      const url = `https://wa.me/${KIPPFIX_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  updatePricing();
})();
