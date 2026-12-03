import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Info,
  Sparkles,
  Ticket,
  createIcons
} from 'lucide';
import { createWebGLStage } from './webglStage.js';

gsap.registerPlugin(ScrollTrigger);

createIcons({
  icons: {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    CalendarCheck,
    Info,
    Sparkles,
    Ticket
  }
});

const SHOTS = [
  {
    src: './assets/images/hero-flying-unicorn-expedition.jpg',
    focal: [0.5, 0.52],
    zoomStart: 1.02,
    zoomEnd: 1.12
  },
  {
    src: './assets/images/expedition-forest-unicorns.jpg',
    focal: [0.46, 0.54],
    zoomStart: 1.0,
    zoomEnd: 1.11
  },
  {
    src: './assets/images/hero-flying-unicorn-expedition.jpg',
    focal: [0.58, 0.28],
    zoomStart: 1.24,
    zoomEnd: 1.38
  },
  {
    src: './assets/images/cooking-berries-pancakes.jpg',
    focal: [0.5, 0.52],
    zoomStart: 1.02,
    zoomEnd: 1.12
  },
  {
    src: './assets/images/olivie-atelier-founders.jpg',
    focal: [0.5, 0.5],
    zoomStart: 1.0,
    zoomEnd: 1.1
  },
  {
    src: './assets/images/weekend-calm-coffee.jpg',
    focal: [0.54, 0.52],
    zoomStart: 1.0,
    zoomEnd: 1.1
  }
];

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMotionPaused = () => document.documentElement.getAttribute('data-motion') === 'paused';

const fallbackImgs = [...document.querySelectorAll('.fallback-shot')];
const canvas = document.getElementById('webgl-stage');

const stage = createWebGLStage({
  canvas,
  fallbackImgs,
  shots: SHOTS,
  initialPaused: prefersReduced() || isMotionPaused()
});

const railBtns = [...document.querySelectorAll('[data-jump-scene]')];
const mobileProgressBar = document.getElementById('mobile-scroll-bar');
const scenes = [...document.querySelectorAll('.story-scene')];

function updateRail(activeIndex, totalProgress) {
  const clamped = Math.max(0, Math.min(railBtns.length - 1, activeIndex));
  railBtns.forEach((btn, idx) => {
    const active = idx === clamped;
    const line = btn.querySelector('.rail-line');
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('text-white/50', !active);
    btn.setAttribute('aria-current', active ? 'step' : 'false');
    if (line) {
      line.classList.toggle('w-8', active);
      line.classList.toggle('bg-white', active);
      line.classList.toggle('w-3.5', !active);
      line.classList.toggle('bg-white/40', !active);
    }
  });

  if (mobileProgressBar) {
    const pct = Math.max(0, Math.min(100, (totalProgress / 5) * 100));
    mobileProgressBar.style.width = `${pct.toFixed(1)}%`;
  }
}

let lenis = null;
const triggers = [];

function clearScrollOrchestration() {
  triggers.forEach((t) => t.kill());
  triggers.length = 0;
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  gsap.set('.kinetic-line', { clearProps: 'all' });
}

function setupScrollOrchestration() {
  clearScrollOrchestration();

  const paused = prefersReduced() || isMotionPaused();
  stage.setPaused(paused);

  // Continuous progress driver across scenes 0..5 (works in both dynamic & static mode)
  const masterTrigger = ScrollTrigger.create({
    trigger: '#scene-0',
    endTrigger: '#scene-5',
    start: 'top top',
    end: 'center center',
    scrub: true,
    onUpdate: (self) => {
      const p = self.progress * 5;
      stage.setProgress(p);
      updateRail(Math.round(p), p);
    }
  });
  triggers.push(masterTrigger);

  if (paused) return;

  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true
  });

  lenis.on('scroll', (e) => {
    stage.setVelocity(e.velocity || 0);
    ScrollTrigger.update();
  });

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Subtle kinetic entrance per scene without ever hiding content permanently
  scenes.forEach((scene, idx) => {
    if (idx === 0) return;
    const lines = scene.querySelectorAll('.kinetic-line');
    const anim = gsap.fromTo(
      lines,
      { y: 36, opacity: 0.15 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: scene,
          start: 'top 78%',
          end: 'center 58%',
          scrub: 0.6
        }
      }
    );
    if (anim.scrollTrigger) triggers.push(anim.scrollTrigger);
  });
}

setupScrollOrchestration();

// Smooth jump handlers
railBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.jumpScene);
    const target = document.getElementById(`scene-${idx}`);
    if (!target) return;
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ behavior: prefersReduced() || isMotionPaused() ? 'auto' : 'smooth' });
  });
});

document.getElementById('start-scroll-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.getElementById('scene-1');
  if (!target) return;
  if (lenis) lenis.scrollTo(target);
  else target.scrollIntoView({ behavior: prefersReduced() || isMotionPaused() ? 'auto' : 'smooth' });
});

// Accessible Motion Toggle (WCAG 2.2.2)
const motionToggleBtn = document.getElementById('motion-toggle');
const motionLabelEl = document.getElementById('motion-label');
if (motionToggleBtn) {
  motionToggleBtn.addEventListener('click', () => {
    if (isMotionPaused()) {
      document.documentElement.removeAttribute('data-motion');
      if (motionLabelEl) motionLabelEl.textContent = 'Pozastavit';
      setupScrollOrchestration();
    } else {
      document.documentElement.setAttribute('data-motion', 'paused');
      if (motionLabelEl) motionLabelEl.textContent = 'Spustit';
      setupScrollOrchestration();
    }
  });
}
