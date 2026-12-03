import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Compass,
  HeartHandshake,
  MapPin,
  Maximize2,
  Menu,
  MoonStar,
  Play,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Tag,
  Ticket,
  Users,
  Utensils,
  Wand2,
  createIcons
} from 'lucide';

gsap.registerPlugin(ScrollTrigger);

createIcons({
  icons: {
    ArrowLeft,
    ArrowRight,
    Camera,
    Check,
    ChevronDown,
    Clock,
    Compass,
    HeartHandshake,
    MapPin,
    Maximize2,
    Menu,
    MoonStar,
    Play,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    Tag,
    Ticket,
    Users,
    Utensils,
    Wand2
  }
});

const PACKAGE_PRICES = {
  'one-day': { label: 'Jednodenní dobrodružství', price: 1490 },
  'full-weekend': { label: 'Celý Duhový Víkend', price: 2690 },
  'sleepover': { label: 'Hvězdný Víkend s přespáním', price: 3890 }
};

const WAGON_THEMES = {
  rainbow: {
    name: 'Duhový Expres',
    stops: ['#FF4D8D', '#FFD166', '#38BDF8'],
    box: '#F4CE98',
    hubs: ['#FF4D8D', '#38BDF8']
  },
  lavender: {
    name: 'Létající Levandule',
    stops: ['#A855F7', '#F472B6', '#C084FC'],
    box: '#E9D5FF',
    hubs: ['#A855F7', '#F472B6']
  },
  mint: {
    name: 'Kouzelná Máta',
    stops: ['#06D6A0', '#6EE7B7', '#38BDF8'],
    box: '#D1FAE5',
    hubs: ['#06D6A0', '#38BDF8']
  },
  gold: {
    name: 'Zlatý Jednorožec',
    stops: ['#FFD166', '#FF9F1C', '#FDE047'],
    box: '#FDE68A',
    hubs: ['#FF9F1C', '#FFD166']
  }
};

const HOTSPOTS = [
  {
    title: '1. Duhová UV stříška & vlající stuhy',
    desc: 'Odnímatelná plátěná klenba s UV 50+ filtrem a nepromokavou úpravou chrání posádku před ostrým sluncem i jarním mžikem. Barevné stuhy dětem ukazují směr větru při pátrání po jednorožcích.',
    spec: 'Výška stříšky: 112 cm • Nepromokavá bio bavlna'
  },
  {
    title: '2. Polstrované sezení & 5bodové pásy',
    desc: 'Uvnitř vozíku jsou měkké pratelné podsedáky z bio bavlny a certifikované pětibodové pásy až pro čtyři děti od 2 do 7 let. Pohodlné i při jízdě po lesních kořenech.',
    spec: 'Kapacita: až 4 děti • 5bodové jištění'
  },
  {
    title: '3. Terénní tichá nafukovací kola',
    desc: 'Široká 10" nafukovací kola tlumí nerovnosti na parkovém štěrku i lesní pěšině. Přední náprava se otáčí o 360°, takže průvodce s vozíkem lehce zatočí jednou rukou.',
    spec: 'Kola 10" • Kuličková ložiska • Parkovací aretace'
  },
  {
    title: '4. Březová korba & tajná schránka na svačiny',
    desc: 'Masivní německá konstrukce z FSC březové překližky se zakulacenými hranami. V bočních textilních kapsách vozíme čerstvé ovoce, pití, lupy i dětské dalekohledy.',
    spec: 'Nosnost: 100 kg • FSC březové dřevo'
  },
  {
    title: '5. Ergonomická tažná oj & ruční brzda',
    desc: 'Výškově nastavitelná tažná oj z tvrdého jasanu má integrovanou ruční brzdu přímo u rukojeti, takže průvodce bezpečně přibrzdí při každém sjezdu z kopečka.',
    spec: 'Mechanická ruční brzda • Bezpečnostní aretace'
  }
];

const MOCKUPS = {
  forest: {
    title: 'Expedice „Údolí létajících jednorožců“',
    src: './assets/images/expedition-forest-unicorns.jpg',
    alt: 'Čtyři usměvavé malé děti v dřevěném Bellerwagenu na lesní cestě s poletujícími okřídlenými jednorožci.',
    desc: 'Sobotní i nedělní dopolední expedice po stinných březových stezkách. Děti sedí v bezpečí pětibodových pásů, s dalekohledy hledají třpytivé stopy jednorožců a v polovině trasy si dávají teplý jablečný mošt a čerstvé ovoce.',
    tags: ['Lesní trasa 2,2 km', 'Nafukovací terénní kola', 'Dětské dalekohledy']
  },
  blueprint: {
    title: 'Technický výkres Bellerwagenu „Duhový Expres“',
    src: './assets/images/bellerwagen-blueprint-mockup.svg',
    alt: 'Designový blueprint vozíku Bellerwagen Duhový Expres s technickými kótami a kresbou jednorožce.',
    desc: 'Zakázková úprava tradičního německého vozíku Bollerwagen přímo pro potřeby naší víkendové školky: 125 cm březová korba, UV duhová stříška s LED světýlky, boční kapsa na svačinky a 360° přední náprava s brzdou.',
    tags: ['Délka 125 cm', 'Nosnost 100 kg', 'Norma EN 1888', 'Bio bavlna']
  },
  picnic: {
    title: 'Expedice „Duhový piknik pod oblaky“',
    src: './assets/images/expedition-cloud-picnic.svg',
    alt: 'Výletní mockup Duhový piknik pod oblaky s Bellerwagenem na louce, ovocem a duhovými bublinami.',
    desc: 'Oblíbený nedělní odpolední okruh na slunnou vyhlídkovou louku. Vozík zaparkujeme na travnatém návrší, rozložíme pastelovou deku s borůvkami a jahodami a pouštíme obří duhové bubliny k letícím jednorožcům.',
    tags: ['Vyhlídková louka', 'Obří bublifuky', 'Ovocný piknik']
  },
  cooking: {
    title: 'Společné vaření duhových lívanečků v kuchyňce Olívie',
    src: './assets/images/cooking-berries-pancakes.jpg',
    alt: 'Nadýchané borůvkové a jahodové lívanečky ze společného vaření v kuchyňce Olívie.',
    desc: 'Po návratu z dopolední expedice si děti obléknou zástěrky a společně s průvodci připravují nadýchané borůvkové lívanečky z bio špaldové mouky, vykrajují jednorožčí sušenky a zdobí je čerstvými jahodami.',
    tags: ['Bio špalda', 'Bez rafinovaného cukru', 'Společné pečení']
  }
};

/* --------------------------------------------------------------------------
   1. Smooth Scroll (Lenis) & Subtle Reveal
   -------------------------------------------------------------------------- */
const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMotionPaused = () => document.documentElement.getAttribute('data-motion') === 'paused';

let lenis = null;

function initLenis() {
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  if (prefersReduced() || isMotionPaused()) return;
  lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

initLenis();

const motionToggleBtn = document.getElementById('motion-toggle');
const motionLabelEl = document.getElementById('motion-label');
if (motionToggleBtn) {
  motionToggleBtn.addEventListener('click', () => {
    if (isMotionPaused()) {
      document.documentElement.removeAttribute('data-motion');
      if (motionLabelEl) motionLabelEl.textContent = 'Pozastavit';
      else motionToggleBtn.textContent = 'Pozastavit pohyb';
      initLenis();
    } else {
      document.documentElement.setAttribute('data-motion', 'paused');
      if (motionLabelEl) motionLabelEl.textContent = 'Spustit';
      else motionToggleBtn.textContent = 'Spustit pohyb';
      initLenis();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Bellerwagen Hotspots
   -------------------------------------------------------------------------- */
const hotspotPins = document.querySelectorAll('.hotspot-pin');
const hotspotChips = document.querySelectorAll('.hotspot-chip');
const hotspotTitle = document.getElementById('hotspot-title');
const hotspotDesc = document.getElementById('hotspot-desc');
const hotspotSpec = document.getElementById('hotspot-spec');

const selectHotspot = (index) => {
  const item = HOTSPOTS[index];
  if (!item || !hotspotTitle || !hotspotDesc || !hotspotSpec) return;

  hotspotTitle.textContent = item.title;
  hotspotDesc.textContent = item.desc;
  hotspotSpec.textContent = item.spec;

  hotspotPins.forEach((pin) => {
    const active = Number(pin.dataset.hotspot) === index;
    pin.setAttribute('aria-pressed', active ? 'true' : 'false');
    pin.classList.toggle('ring-4', active);
    pin.classList.toggle('ring-amber-300/70', active);
  });

  hotspotChips.forEach((chip) => {
    const active = Number(chip.dataset.hotspot) === index;
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    chip.classList.toggle('bg-amber-300', active);
    chip.classList.toggle('border-amber-300', active);
    chip.classList.toggle('text-[#090711]', active);
    chip.classList.toggle('bg-white/5', !active);
    chip.classList.toggle('border-white/20', !active);
    chip.classList.toggle('text-purple-100', !active);
  });
};

document.querySelectorAll('[data-hotspot]').forEach((btn) => {
  btn.addEventListener('click', () => selectHotspot(Number(btn.dataset.hotspot)));
});

/* --------------------------------------------------------------------------
   3. Native <dialog> Lightbox, Invoker Fallback & Mobile Nav
   -------------------------------------------------------------------------- */
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }
});

if (!('commandForElement' in HTMLButtonElement.prototype)) {
  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.openDialog);
      if (target && !target.open) target.showModal();
    });
  });
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      if (target && target.open) target.close();
    });
  });
}

const mobileNavDialog = document.getElementById('mobile-nav');
document.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
  link.addEventListener('click', () => {
    if (mobileNavDialog?.open) mobileNavDialog.close();
  });
});

const mockupDialog = document.getElementById('mockup-dialog');
const mockupDialogTitle = document.getElementById('mockup-dialog-title');
const mockupDialogImg = document.getElementById('mockup-dialog-img');
const mockupDialogDesc = document.getElementById('mockup-dialog-desc');
const mockupDialogTags = document.getElementById('mockup-dialog-tags');
const mockupDialogCta = document.getElementById('mockup-dialog-cta');

document.querySelectorAll('[data-open-mockup]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = MOCKUPS[btn.dataset.openMockup];
    if (!data || !mockupDialog) return;

    mockupDialogTitle.textContent = data.title;
    mockupDialogImg.src = data.src;
    mockupDialogImg.alt = data.alt;
    mockupDialogDesc.textContent = data.desc;
    mockupDialogTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-800';
      span.textContent = tag;
      mockupDialogTags.append(span);
    });
    mockupDialog.showModal();
  });
});

mockupDialogCta?.addEventListener('click', () => mockupDialog?.close());

/* --------------------------------------------------------------------------
   4. Interactive SVG Bellerwagen Builder
   -------------------------------------------------------------------------- */
let activeThemeKey = 'rainbow';
let activeCrewCount = 3;
let rideTimer = null;

const builderPill = document.getElementById('builder-summary-pill');
const stageEl = document.getElementById('bellerwagen-stage');
const stageStatus = document.getElementById('stage-status-pill');
const wagonSelect = document.getElementById('wagon-choice');

const updateBuilderSummary = () => {
  const themeName = WAGON_THEMES[activeThemeKey].name;
  const crewText = activeCrewCount === 1 ? '1 dítě' : `${activeCrewCount} děti`;
  if (builderPill) {
    builderPill.textContent = `Styl: ${themeName} • Posádka: ${crewText}`;
  }
};

const applyThemeToSvg = (themeKey) => {
  const theme = WAGON_THEMES[themeKey];
  if (!theme) return;
  activeThemeKey = themeKey;

  document.getElementById('canopy-stop-1')?.setAttribute('stop-color', theme.stops[0]);
  document.getElementById('canopy-stop-2')?.setAttribute('stop-color', theme.stops[1]);
  document.getElementById('canopy-stop-3')?.setAttribute('stop-color', theme.stops[2]);
  document.getElementById('svg-wagon-box')?.setAttribute('fill', theme.box);
  document.getElementById('svg-wheel-hub-1')?.setAttribute('fill', theme.hubs[0]);
  document.getElementById('svg-wheel-hub-2')?.setAttribute('fill', theme.hubs[1]);

  document.querySelectorAll('.theme-btn').forEach((btn) => {
    const active = btn.dataset.theme === themeKey;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('border-amber-300', active);
    btn.classList.toggle('bg-amber-300/15', active);
    btn.classList.toggle('border-white/15', !active);
    btn.classList.toggle('bg-white/5', !active);
  });

  updateBuilderSummary();
};

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyThemeToSvg(btn.dataset.theme));
});

document.querySelectorAll('[data-layer]').forEach((checkbox) => {
  checkbox.addEventListener('change', () => {
    const layer = document.getElementById(checkbox.dataset.layer);
    if (layer) layer.toggleAttribute('hidden', !checkbox.checked);
  });
});

const applyCrewCount = (count) => {
  activeCrewCount = count;
  for (let i = 1; i <= 4; i += 1) {
    const member = document.getElementById(`crew-${i}`);
    if (member) member.toggleAttribute('hidden', i > count);
  }
  document.querySelectorAll('.crew-btn').forEach((btn) => {
    const active = Number(btn.dataset.crew) === count;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('border-emerald-400', active);
    btn.classList.toggle('bg-emerald-400', active);
    btn.classList.toggle('text-[#090711]', active);
    btn.classList.toggle('border-white/15', !active);
    btn.classList.toggle('bg-white/5', !active);
    btn.classList.toggle('text-white', !active);
  });
  updateBuilderSummary();
};

document.querySelectorAll('.crew-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyCrewCount(Number(btn.dataset.crew)));
});

document.getElementById('test-ride-btn')?.addEventListener('click', () => {
  if (!stageEl || !stageStatus) return;
  clearTimeout(rideTimer);
  stageEl.classList.add('is-riding');

  if (prefersReduced() || isMotionPaused()) {
    stageStatus.textContent = `Zkušební jízda aktivní: ${WAGON_THEMES[activeThemeKey].name} vyrazil na trať! (Animace je pozastavena podle nastavení.)`;
  } else {
    stageStatus.textContent = `Jedeme! ${WAGON_THEMES[activeThemeKey].name} uhání po louce za létajícími jednorožci...`;
  }

  rideTimer = setTimeout(() => {
    stageEl.classList.remove('is-riding');
    stageStatus.textContent = 'Zkušební jízda úspěšná — Bellerwagen je připraven pro vaši přihlášku!';
  }, 4000);
});

document.getElementById('apply-wagon-btn')?.addEventListener('click', () => {
  if (!wagonSelect) return;
  wagonSelect.value = WAGON_THEMES[activeThemeKey].name;
  wagonSelect.dispatchEvent(new Event('change', { bubbles: true }));
  const target = document.getElementById('prihlaska');
  if (lenis && target) lenis.scrollTo(target);
  else target?.scrollIntoView({ behavior: prefersReduced() || isMotionPaused() ? 'auto' : 'smooth' });
  wagonSelect.focus({ preventScroll: true });
});

/* --------------------------------------------------------------------------
   5. Accessible Program Tabs
   -------------------------------------------------------------------------- */
const tabBtns = [...document.querySelectorAll('[role="tab"]')];
const activateTab = (tab) => {
  tabBtns.forEach((btn) => {
    const selected = btn === tab;
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    btn.setAttribute('tabindex', selected ? '0' : '-1');
    btn.classList.toggle('bg-gradient-to-r', selected);
    btn.classList.toggle('from-[#FF4D8D]', selected);
    btn.classList.toggle('via-[#D946EF]', selected);
    btn.classList.toggle('to-[#7C3AED]', selected);
    btn.classList.toggle('text-white', selected);
    btn.classList.toggle('shadow-md', selected);
    btn.classList.toggle('border', !selected);
    btn.classList.toggle('border-indigo-950/15', !selected);
    btn.classList.toggle('bg-white', !selected);
    btn.classList.toggle('text-slate-700', !selected);

    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (panel) panel.hidden = !selected;
  });
};

tabBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => activateTab(btn));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabBtns[(idx + dir + tabBtns.length) % tabBtns.length];
      activateTab(next);
      next.focus();
    }
  });
});

/* --------------------------------------------------------------------------
   6. Pricing -> Booking Summary Sync
   -------------------------------------------------------------------------- */
const bookingForm = document.getElementById('booking-form');
const weekendDateSelect = document.getElementById('weekend-date');
const siblingCheckbox = document.getElementById('sibling-discount');

const sumDate = document.getElementById('sum-date');
const sumPackage = document.getElementById('sum-package');
const sumWagon = document.getElementById('sum-wagon');
const sumBasePrice = document.getElementById('sum-base-price');
const sumSiblingRow = document.getElementById('sum-sibling-row');
const sumSiblingPrice = document.getElementById('sum-sibling-price');
const sumTotalPrice = document.getElementById('sum-total-price');

const formatKc = (num) => `${num.toLocaleString('cs-CZ')} Kč`;

const getSelectedPackageKey = () => {
  const checked = bookingForm?.querySelector('input[name="packageType"]:checked');
  return checked ? checked.value : 'full-weekend';
};

const calculateTotals = () => {
  const pkg = PACKAGE_PRICES[getSelectedPackageKey()] || PACKAGE_PRICES['full-weekend'];
  const hasSibling = Boolean(siblingCheckbox?.checked);
  const secondChildPrice = hasSibling ? Math.round(pkg.price * 0.85) : 0;
  const total = pkg.price + secondChildPrice;
  return { pkg, hasSibling, secondChildPrice, total };
};

const updateSummary = () => {
  const { pkg, hasSibling, secondChildPrice, total } = calculateTotals();
  if (sumDate && weekendDateSelect) sumDate.textContent = weekendDateSelect.value || 'Nevybrán';
  if (sumPackage) sumPackage.textContent = pkg.label;
  if (sumWagon && wagonSelect) sumWagon.textContent = wagonSelect.value;
  if (sumBasePrice) sumBasePrice.textContent = formatKc(pkg.price);
  if (sumSiblingRow) sumSiblingRow.hidden = !hasSibling;
  if (sumSiblingPrice) sumSiblingPrice.textContent = formatKc(secondChildPrice);
  if (sumTotalPrice) sumTotalPrice.textContent = formatKc(total);
};

document.querySelectorAll('[data-select-package]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetRadio = bookingForm?.querySelector(`input[name="packageType"][value="${btn.dataset.selectPackage}"]`);
    if (targetRadio) {
      targetRadio.checked = true;
      updateSummary();
    }
    const target = document.getElementById('prihlaska');
    if (lenis && target) lenis.scrollTo(target);
    else target?.scrollIntoView({ behavior: prefersReduced() || isMotionPaused() ? 'auto' : 'smooth' });
  });
});

bookingForm?.addEventListener('change', updateSummary);
updateSummary();

/* --------------------------------------------------------------------------
   7. Form Validation After Interaction (:user-invalid + ARIA Live Sync)
   -------------------------------------------------------------------------- */
if (bookingForm) {
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();

  const linkError = (el, shown) => {
    const errorId = el.dataset?.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset?.error || '');
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const flagged = new WeakSet();
  const announced = new WeakSet();

  const isFieldInvalid = (el) =>
    (supportsUserInvalid && el.matches(':user-invalid')) || el.classList.contains('user-invalid-fallback');

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid = isFieldInvalid(el);
    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const updateFallbackState = (el) => {
    if (supportsUserInvalid || !el.checkValidity) return;
    const isValid = el.validity.valid;
    el.classList.toggle('user-invalid-fallback', !isValid);
    el.classList.toggle('user-valid-fallback', isValid);
  };

  bookingForm.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  bookingForm.addEventListener('blur', (e) => {
    const el = e.target;
    if (!supportsUserInvalid && el.checkValidity) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(el, state);
      if (state.hasInteracted) updateFallbackState(el);
    }
    syncAria(el, true);
  }, true);

  bookingForm.addEventListener('input', (e) => {
    const el = e.target;
    if (el.checkValidity && el.validity.valid) el.classList.remove('user-invalid-fallback');
    if (!supportsUserInvalid && el.checkValidity) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(el, state);
      if (state.hasBlurred) updateFallbackState(el);
    }
    if (el.hasAttribute('aria-invalid')) syncAria(el);
  });

  bookingForm.addEventListener('change', (e) => {
    const el = e.target;
    if (el.checkValidity && el.validity.valid) el.classList.remove('user-invalid-fallback');
    if (!supportsUserInvalid && el.checkValidity) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyState.set(el, state);
      updateFallbackState(el);
    }
    syncAria(el, true);
  }, true);

  bookingForm.addEventListener('invalid', (e) => {
    const el = e.target;
    if (!supportsUserInvalid) {
      dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      updateFallbackState(el);
    }
    announced.add(el);
    syncAria(el);
  }, true);

  const ticketDialog = document.getElementById('ticket-dialog');
  const ticketCode = document.getElementById('ticket-code');
  const ticketChild = document.getElementById('ticket-child');
  const ticketDate = document.getElementById('ticket-date');
  const ticketPackage = document.getElementById('ticket-package');
  const ticketWagon = document.getElementById('ticket-wagon');
  const ticketParent = document.getElementById('ticket-parent');
  const ticketPrice = document.getElementById('ticket-price');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!bookingForm.checkValidity()) {
      bookingForm.querySelectorAll('input, select, textarea').forEach((el) => {
        if (!el.validity.valid) {
          dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
          el.classList.add('user-invalid-fallback');
        }
        syncAria(el);
      });
      bookingForm.querySelector(':invalid')?.focus();
      return;
    }

    const { pkg, hasSibling, total } = calculateTotals();
    const childName = document.getElementById('child-name').value.trim();
    const childAge = document.getElementById('child-age').value;
    const parentName = document.getElementById('parent-name').value.trim();
    const parentPhone = document.getElementById('parent-phone').value.trim();
    const randomNum = Math.floor(100 + Math.random() * 900);

    ticketCode.textContent = `OLV-2026-${randomNum}`;
    ticketChild.textContent = `${childName} (${childAge})${hasSibling ? ' + sourozenec (−15 %)' : ''}`;
    ticketDate.textContent = weekendDateSelect.value;
    ticketPackage.textContent = pkg.label;
    ticketWagon.textContent = wagonSelect.value;
    ticketParent.textContent = `${parentName} • ${parentPhone}`;
    ticketPrice.textContent = formatKc(total);

    ticketDialog?.showModal();
  });

  document.getElementById('print-ticket-btn')?.addEventListener('click', () => window.print());
}
