/* ==========================================================================
   Doce Viagem — Projeto demonstrativo
   Menu responsivo, links de WhatsApp com mensagem por produto, link ativo,
   animações de entrada, contadores e fallback de imagens.
   ========================================================================== */
(() => {
  'use strict';
  document.documentElement.classList.remove('no-js');

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Configuração ---------- */
  // Número fictício. Troque pelo número real (DDI + DDD + número, só dígitos).
  const WHATSAPP_NUMBER = '5511900000000';
  const BRAND = 'Doce Viagem';

  const whatsappUrl = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  /* ---------- WhatsApp: mensagem personalizada ---------- */
  // Produtos: data-product="Nome" gera a mensagem padrão do produto.
  $$('[data-product]').forEach((btn) => {
    const product = btn.dataset.product;
    btn.href = whatsappUrl(
      `Olá! Tenho interesse na ${product} da ${BRAND}. Poderia me passar mais informações?`
    );
    btn.setAttribute('aria-label', `Consultar ${product} pelo WhatsApp`);
  });

  // Demais links: data-whatsapp="mensagem livre".
  $$('[data-whatsapp]').forEach((link) => {
    link.href = whatsappUrl(link.dataset.whatsapp);
    link.target = '_blank';
    link.rel = 'noopener';
  });

  /* ---------- Aviso demonstrativo ---------- */
  $('#demoClose')?.addEventListener('click', () => $('#demoBar').classList.add('is-hidden'));

  /* ---------- Menu responsivo ---------- */
  const header = $('#header');
  const nav = $('#nav');
  const toggle = $('#menuToggle');

  const setMenu = (open) => {
    nav.style.setProperty('--nav-top', `${header.getBoundingClientRect().bottom}px`);
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);
  };

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Header e botão flutuante ao rolar ---------- */
  const whatsFloat = $('.whats-float');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    whatsFloat.classList.toggle('is-visible', y > window.innerHeight * 0.7);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Link ativo no menu ---------- */
  const navLinks = $$('.nav__link');
  const observerActive = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.hash === `#${target.id}`;
        link.classList.toggle('is-active', active);
        active ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) observerActive.observe(section);
  });

  /* ---------- Animações de entrada ---------- */
  const reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observerReveal = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el) => {
      // efeito cascata entre elementos irmãos (cards, itens de grade)
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 90}ms`;
      observerReveal.observe(el);
    });
  }

  /* ---------- Contadores ---------- */
  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = prefix + target + suffix; return; }
    const start = performance.now();
    const duration = 1600;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = prefix + Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const observerCount = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => observerCount.observe(el));

  /* ---------- Fallback de imagens ---------- */
  // Se uma imagem não carregar, mantém o fundo decorativo no lugar dela.
  $$('img').forEach((img) => {
    const fail = () => img.parentElement.classList.add('img-fallback');
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
    img.addEventListener('error', fail, { once: true });
  });

  /* ---------- Ano atual ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
