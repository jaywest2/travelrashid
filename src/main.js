import '@fontsource-variable/unbounded';
import '@fontsource-variable/manrope';
import '@fontsource/marck-script/cyrillic-400.css';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { loadPrices, loadContacts } from './data.js';
import { initCarCarousel } from './carousel.js';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Данные: цены и контакты из public/data/*.json ---------- */
loadPrices();
loadContacts();

/* ---------- Навигация: фон после прокрутки ---------- */
const nav = document.querySelector('[data-nav]');
const setNav = () => nav.classList.toggle('is-solid', window.scrollY > 40);
setNav();
window.addEventListener('scroll', setNav, { passive: true });

/* ---------- Плавный скролл (Lenis) + синхронизация с ScrollTrigger ---------- */
let lenis = null;
if (!reduceMotion) {
  lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Карусель машины (раздел «Ваш комфорт») ---------- */
initCarCarousel({ reduceMotion });

/* ---------- Анимации ---------- */
if (!reduceMotion) {
  // 1. Одна оркестрованная сцена при загрузке: заголовок поднимается из-под строки
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .from('[data-hero-media] img', { scale: 1.12, duration: 1.8, ease: 'power2.out' }, 0)
    .from('[data-hero-line]', { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.15)
    .from('[data-hero-in]', { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.1 }, 0.55)
    .from('.hero__rail li', { autoAlpha: 0, x: 16, duration: 0.6, stagger: 0.06 }, 0.9);

  // 2. Параллакс фона hero (только transform)
  gsap.to('[data-hero-media]', {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // 3. Параллакс гор за блоком «Услуги»
  gsap.fromTo('[data-parallax]', { yPercent: -6 }, {
    yPercent: 6,
    ease: 'none',
    scrollTrigger: { trigger: '.services', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  // 4. Появление элементов при прокрутке — пачками, один ScrollTrigger на группу
  gsap.set('[data-reveal]', { autoAlpha: 0, y: 40 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
  });

  // 5. Картинка машины мягко «подъезжает»
  gsap.fromTo('.car__slides', { scale: 1.08 }, {
    scale: 1,
    ease: 'none',
    scrollTrigger: { trigger: '.car', start: 'top bottom', end: 'center center', scrub: 1 },
  });

  // Пересчёт позиций после загрузки картинок и шрифтов
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
