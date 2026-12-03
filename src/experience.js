import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Coffee,
  Compass,
  Feather,
  FileText,
  Info,
  Palette,
  ShieldCheck,
  Sparkles,
  Ticket,
  Utensils,
  createIcons
} from 'lucide';

gsap.registerPlugin(ScrollTrigger);

createIcons({
  icons: {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    CalendarCheck,
    Coffee,
    Compass,
    Feather,
    FileText,
    Info,
    Palette,
    ShieldCheck,
    Sparkles,
    Ticket,
    Utensils
  }
});

const CHAPTER_META = [
  {
    num: '01',
    kicker: 'Německý čtyřkolový Bellerwagen',
    aura: 'radial-gradient(circle at 65% 45%, rgba(255, 77, 141, 0.24), transparent 55%), radial-gradient(circle at 25% 70%, rgba(56, 189, 248, 0.16), transparent 50%)'
  },
  {
    num: '02',
    kicker: 'Jezdíme s létajícími jednorožci',
    aura: 'radial-gradient(circle at 68% 40%, rgba(56, 189, 248, 0.24), transparent 55%), radial-gradient(circle at 28% 72%, rgba(168, 85, 247, 0.22), transparent 50%)'
  },
  {
    num: '03',
    kicker: 'Společně vaříme & pečeme kouzla',
    aura: 'radial-gradient(circle at 65% 45%, rgba(255, 209, 102, 0.22), transparent 55%), radial-gradient(circle at 25% 65%, rgba(255, 77, 141, 0.18), transparent 50%)'
  },
  {
    num: '04',
    kicker: 'Duhový ateliér Olívie',
    aura: 'radial-gradient(circle at 65% 45%, rgba(6, 214, 160, 0.22), transparent 55%), radial-gradient(circle at 28% 70%, rgba(124, 58, 237, 0.18), transparent 50%)'
  },
  {
    num: '05',
    kicker: 'Rodiče konečně v klidu',
    aura: 'radial-gradient(circle at 65% 45%, rgba(217, 70, 239, 0.25), transparent 55%), radial-gradient(circle at 30% 65%, rgba(255, 209, 102, 0.18), transparent 50%)'
  }
];

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMotionPaused = () => document.documentElement.getAttribute('data-motion') === 'paused';

let lenis = null;
let scrollTriggerInstance = null;
let animFrameId = null;

/* --------------------------------------------------------------------------
   1. Ambient Interactive Aurora & Sparkle Canvas
   -------------------------------------------------------------------------- */
const canvas = document.getElementById('aurora-canvas');
const ctx = canvas?.getContext('2d');
const pointer = { x: 0.5, y: 0.4, speed: 0 };

const particles = Array.from({ length: 38 }, (_, i) => ({
  x: (i * 73) % 100 / 100,
  y: (i * 41) % 100 / 100,
  r: 1.2 + (i % 3) * 0.9,
  vy: 0.00018 + (i % 5) * 0.00008,
  hue: [338, 42, 162, 198, 268][i % 5],
  phase: i * 0.7
}));

function resizeCanvas() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawAuroraFrame(time = 0) {
  if (!canvas || !ctx) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  const t = time * 0.00045;
  const blobs = [
    { x: w * (0.2 + 0.08 * Math.sin(t) + (pointer.x - 0.5) * 0.1), y: h * (0.25 + 0.06 * Math.cos(t)), r: Math.max(w, h) * 0.42, c: 'rgba(217, 70, 239, 0.16)' },
    { x: w * (0.8 + 0.07 * Math.cos(t * 0.8) - (pointer.x - 0.5) * 0.12), y: h * (0.35 + 0.08 * Math.sin(t * 1.1)), r: Math.max(w, h) * 0.44, c: 'rgba(56, 189, 248, 0.14)' },
    { x: w * (0.5 + 0.09 * Math.sin(t * 1.3)), y: h * (0.78 + 0.05 * Math.cos(t * 0.9)), r: Math.max(w, h) * 0.38, c: 'rgba(255, 209, 102, 0.10)' }
  ];

  blobs.forEach((b) => {
    const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    grad.addColorStop(0, b.c);
    grad.addColorStop(1, 'rgba(9, 7, 17, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  });

  const active = !prefersReduced() && !isMotionPaused();
  particles.forEach((p) => {
    if (active) {
      p.y -= p.vy + pointer.speed * 0.0003;
      if (p.y < -0.04) p.y = 1.04;
    }
    const alpha = 0.28 + 0.45 * Math.sin(time * 0.0018 + p.phase);
    ctx.beginPath();
    ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 92%, 76%, ${Math.max(0.15, alpha)})`;
    ctx.fill();
  });

  pointer.speed *= 0.92;
  if (active) {
    animFrameId = requestAnimationFrame(drawAuroraFrame);
  }
}

window.addEventListener('resize', () => {
  resizeCanvas();
  if (prefersReduced() || isMotionPaused()) drawAuroraFrame(0);
});

window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX / Math.max(window.innerWidth, 1);
  pointer.y = e.clientY / Math.max(window.innerHeight, 1);
}, { passive: true });

resizeCanvas();
if (prefersReduced() || isMotionPaused()) {
  drawAuroraFrame(0);
} else {
  animFrameId = requestAnimationFrame(drawAuroraFrame);
}

/* --------------------------------------------------------------------------
   2. Scrollytelling Chapter UI Helpers
   -------------------------------------------------------------------------- */
const chapterCounter = document.getElementById('chapter-counter');
const chapterKickerBar = document.getElementById('chapter-kicker-bar');
const chapterAura = document.getElementById('chapter-aura');
const chapterDots = [...document.querySelectorAll('[data-jump-chapter]')];
const chapters = [...document.querySelectorAll('.story-chapter')];

function setActiveChapterUI(index) {
  const clamped = Math.max(0, Math.min(CHAPTER_META.length - 1, index));
  const meta = CHAPTER_META[clamped];
  if (chapterCounter) chapterCounter.textContent = meta.num;
  if (chapterKickerBar) chapterKickerBar.textContent = meta.kicker;
  if (chapterAura) chapterAura.style.background = meta.aura;

  chapterDots.forEach((dot, idx) => {
    const active = idx === clamped;
    dot.classList.toggle('bg-white/15', active);
    dot.classList.toggle('border-white/25', active);
    dot.classList.toggle('text-white', active);
    dot.classList.toggle('bg-white/5', !active);
    dot.classList.toggle('border-white/10', !active);
    dot.classList.toggle('text-white/60', !active);
    dot.setAttribute('aria-current', active ? 'step' : 'false');
  });
}

/* --------------------------------------------------------------------------
   3. GSAP ScrollTrigger Pinned Crossfade + Lenis Smooth Scroll
   -------------------------------------------------------------------------- */
function destroyDynamicScroll() {
  if (scrollTriggerInstance) {
    scrollTriggerInstance.kill(true);
    scrollTriggerInstance = null;
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  gsap.set(chapters, { clearProps: 'all' });
  gsap.set('#hero-parallax-card', { clearProps: 'all' });
}

function initDynamicScroll() {
  destroyDynamicScroll();
  if (prefersReduced() || isMotionPaused()) {
    setActiveChapterUI(0);
    return;
  }

  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true
  });

  lenis.on('scroll', (e) => {
    pointer.speed = Math.min(Math.abs(e.velocity || 0), 30);
    ScrollTrigger.update();
  });

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  gsap.to('#hero-parallax-card', {
    y: -36,
    ease: 'none',
    scrollTrigger: {
      trigger: '#top',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  const pinEl = document.getElementById('story-pin');
  if (!pinEl || chapters.length === 0) return;

  gsap.set(chapters, { autoAlpha: 0, y: 36, scale: 0.96 });
  gsap.set(chapters[0], { autoAlpha: 1, y: 0, scale: 1 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pinEl,
      pin: true,
      scrub: 0.7,
      start: 'top top',
      end: () => `+=${window.innerHeight * 4}`,
      anticipatePin: 1,
      onUpdate: (self) => {
        const idx = Math.min(chapters.length - 1, Math.floor(self.progress * chapters.length));
        setActiveChapterUI(idx);
      }
    }
  });

  scrollTriggerInstance = tl.scrollTrigger;

  tl.addLabel('chapter-0');
  chapters.forEach((chapter, idx) => {
    if (idx === chapters.length - 1) {
      tl.to(chapter, { duration: 0.7 });
      return;
    }
    const next = chapters[idx + 1];
    tl.to({}, { duration: 0.45 })
      .to(chapter, {
        autoAlpha: 0,
        y: -28,
        scale: 0.96,
        duration: 0.32,
        ease: 'power2.in'
      })
      .fromTo(
        next,
        { autoAlpha: 0, y: 36, scale: 0.96, clipPath: 'inset(6% 0% 6% 0% round 2rem)' },
        { autoAlpha: 1, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0rem)', duration: 0.45, ease: 'power2.out' },
        '>0.04'
      )
      .addLabel(`chapter-${idx + 1}`)
      .to({}, { duration: 0.35 });
  });
}

chapterDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.dataset.jumpChapter);
    if (scrollTriggerInstance) {
      const targetY = scrollTriggerInstance.labelToScroll(`chapter-${idx}`);
      if (lenis) lenis.scrollTo(targetY);
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      chapters[idx]?.scrollIntoView({ behavior: 'auto' });
      setActiveChapterUI(idx);
    }
  });
});

document.getElementById('start-scroll-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.getElementById('story-pin');
  if (!target) return;
  if (lenis) lenis.scrollTo(target);
  else target.scrollIntoView({ behavior: prefersReduced() || isMotionPaused() ? 'auto' : 'smooth' });
});

initDynamicScroll();

/* --------------------------------------------------------------------------
   4. Accessible Motion Toggle (WCAG 2.2.2)
   -------------------------------------------------------------------------- */
const motionToggleBtn = document.getElementById('motion-toggle');
const motionLabelEl = document.getElementById('motion-label');
if (motionToggleBtn) {
  motionToggleBtn.addEventListener('click', () => {
    const paused = isMotionPaused();
    if (paused) {
      document.documentElement.removeAttribute('data-motion');
      if (motionLabelEl) motionLabelEl.textContent = 'Pozastavit';
      else motionToggleBtn.textContent = 'Pozastavit pohyb';
      cancelAnimationFrame(animFrameId);
      animFrameId = requestAnimationFrame(drawAuroraFrame);
      initDynamicScroll();
    } else {
      document.documentElement.setAttribute('data-motion', 'paused');
      if (motionLabelEl) motionLabelEl.textContent = 'Spustit';
      else motionToggleBtn.textContent = 'Spustit pohyb';
      cancelAnimationFrame(animFrameId);
      drawAuroraFrame(0);
      destroyDynamicScroll();
    }
  });
}
