/* ============================================================
   SHEVA — main.js
   Init, loading screen, nav scroll, menu mobile, reveal au scroll,
   parallax hero léger, onglets menu, galerie + lightbox.
   ============================================================ */

(function () {
  'use strict';

  /* ---- Loading screen ---- */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) setTimeout(() => loader.classList.add('hidden'), 900);
  });

  document.addEventListener('DOMContentLoaded', () => {

    /* ---- Nav : fond crème au scroll ---- */
    const nav = document.querySelector('.nav');
    const onScroll = () => {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
      // parallax hero léger
      const hero = document.querySelector('.hero-nomi');
      if (hero && window.scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${window.scrollY * 0.08}px)`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---- Menu mobile (hamburger) ---- */
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
      });
      links.querySelectorAll('a').forEach(a =>
        a.addEventListener('click', () => {
          links.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }));
    }

    /* ---- Reveal au scroll (Intersection Observer, threshold 0.15) ---- */
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
      }, { threshold: 0.15 });
      reveals.forEach(el => io.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('visible'));
    }

    /* ---- Onglets menu ---- */
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.tab-panel').forEach(p =>
        p.classList.toggle('active', p.id === target));
    }));

    /* ---- Galerie : filtres ---- */
    const filters = document.querySelectorAll('.filters .tab');
    filters.forEach(f => f.addEventListener('click', () => {
      const cat = f.dataset.filter;
      filters.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      document.querySelectorAll('.masonry .photo').forEach(p => {
        p.style.display = (cat === 'all' || p.dataset.cat === cat) ? '' : 'none';
      });
    }));

    /* ---- Lightbox galerie ---- */
    const lb = document.getElementById('lightbox');
    if (lb) {
      const lbImg = lb.querySelector('img');
      const photos = Array.from(document.querySelectorAll('.masonry .photo img'));
      let idx = 0;
      const show = i => {
        idx = (i + photos.length) % photos.length;
        lbImg.src = photos[idx].src; lbImg.alt = photos[idx].alt;
      };
      photos.forEach((img, i) => img.closest('.photo').addEventListener('click', () => {
        show(i); lb.classList.add('open');
      }));
      lb.querySelector('.lb-close').addEventListener('click', () => lb.classList.remove('open'));
      lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
      lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
      lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
      document.addEventListener('keydown', e => {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') lb.classList.remove('open');
        if (e.key === 'ArrowLeft') show(idx - 1);
        if (e.key === 'ArrowRight') show(idx + 1);
      });
    }

    /* ---- Formulaires (démo, pas de backend) ---- */
    document.querySelectorAll('form[data-demo]').forEach(form =>
      form.addEventListener('submit', e => {
        e.preventDefault();
        // TODO: brancher l'envoi réel (email / API de réservation)
        const ok = form.querySelector('.form-success');
        if (ok) ok.hidden = false;
        form.reset();
      }));
  });
})();
