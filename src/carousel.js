import gsap from 'gsap';

/* Карусель «Ваш комфорт»: плавный кросс-фейд + мягкий Ken Burns.
   Пауза при наведении/фокусе, когда секция вне экрана или вкладка скрыта. */
const HOLD = 5.5;   // сек на один слайд (вместе с затуханием)
const FADE = 1.1;   // сек кросс-фейда
const ORIGINS = ['62% 55%', '50% 55%', '40% 55%'];

export function initCarCarousel({ reduceMotion = false } = {}) {
  const root = document.querySelector('[data-carousel]');
  if (!root) return;
  const slides = [...root.querySelectorAll('.car__slide')];
  const dots = [...root.querySelectorAll('.car__dot')];
  if (slides.length < 2) return;

  let current = 0;
  let hovered = false;
  let visible = false;
  let timer = null;
  const zooms = new Map();

  const isPaused = () => hovered || !visible || document.hidden;
  const syncPause = () => {
    const p = isPaused();
    if (timer) timer.paused(p);
    zooms.forEach((t) => t.paused(p));
  };

  const zoom = (slide, i) => {
    if (reduceMotion) return;
    zooms.get(slide)?.kill();
    gsap.set(slide, { scale: 1, transformOrigin: ORIGINS[i % ORIGINS.length] });
    zooms.set(slide, gsap.to(slide, { scale: 1.09, duration: HOLD + FADE * 2, ease: 'none' }));
  };

  const setActive = (i) => {
    slides.forEach((s, k) => s.setAttribute('aria-hidden', k === i ? 'false' : 'true'));
    dots.forEach((d, k) => {
      d.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
  };

  const schedule = () => {
    timer?.kill();
    timer = gsap.delayedCall(HOLD, () => show((current + 1) % slides.length));
    syncPause();
  };

  function show(next) {
    if (next === current) { schedule(); return; }
    const prev = slides[current];
    const nxt = slides[next];
    // всё лишнее гасим сразу, чтобы быстрые клики не оставляли «хвостов»
    slides.forEach((s, k) => {
      if (s !== prev && s !== nxt) {
        gsap.killTweensOf(s, 'opacity');
        gsap.set(s, { opacity: 0, zIndex: 0 });
        zooms.get(s)?.kill(); zooms.delete(s);
      }
    });
    gsap.killTweensOf(prev, 'opacity');
    gsap.killTweensOf(nxt, 'opacity');
    gsap.set(prev, { opacity: 1, zIndex: 1 });
    gsap.set(nxt, { zIndex: 2 });

    if (reduceMotion) {
      gsap.set(nxt, { opacity: 1 });
      gsap.set(prev, { opacity: 0, zIndex: 0 });
    } else {
      gsap.set(nxt, { opacity: 0 });
      zoom(nxt, next);
      gsap.to(nxt, { opacity: 1, duration: FADE, ease: 'power1.inOut' });
      // предыдущий остаётся под новым и убирается, когда новый стал непрозрачным
      gsap.to(prev, {
        opacity: 0, duration: 0.01, delay: FADE, overwrite: false,
        onComplete: () => {
          if (prev === slides[current]) return;
          zooms.get(prev)?.kill(); zooms.delete(prev);
          gsap.set(prev, { scale: 1, zIndex: 0 });
        },
      });
    }
    current = next;
    setActive(next);
    schedule();
  }

  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));

  // пауза: мышь над каруселью, фокус внутри, секция вне экрана, вкладка скрыта
  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovered = true; syncPause(); } });
  root.addEventListener('pointerleave', () => { hovered = false; syncPause(); });
  root.addEventListener('focusin', () => { hovered = true; syncPause(); });
  root.addEventListener('focusout', () => { hovered = false; syncPause(); });
  document.addEventListener('visibilitychange', syncPause);
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    syncPause();
  }, { threshold: 0.2 }).observe(root);

  gsap.set(slides[0], { opacity: 1, zIndex: 2 });
  setActive(0);
  zoom(slides[0], 0);
  schedule();
}
