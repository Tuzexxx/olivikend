# OLIVÍKEND — Víkendová školka Olívie

Moderní dvoustánkový interaktivní web projektu **OLIVÍKEND** — společné víkendové školky s Olívií, která spojuje výlety v německém čtyřkolovém vozíku **Bellerwagen** (*Bollerwagen*), společné vaření duhových lívanečků, létající jednorožce a klidný víkend pro rodiče.

**Živá verze (GitHub Pages):** https://tuzexxx.github.io/olivikend/

## Architektura & Použité knihovny

- **Vite + Tailwind CSS v4 (`@tailwindcss/vite`)** — rychlý moderní build a neo-editoriální design systém (`Bricolage Grotesque`, `Instrument Serif`, `Plus Jakarta Sans`).
- **Vlastní GPU WebGL GLSL Liquid-Prism Stage (`src/webglStage.js`)** — pohlcující fullscreen přechody mezi fotografiemi přes celou obrazovku s organickou vlnou a duhovou refrakcí při scrollu.
- **GSAP + ScrollTrigger** & **Lenis** — plynulé setrvačné scrollování a kinetická typografie.
- **Lucide Icons** — čisté vektorové ikony v celém rozhraní.
- **Cross-Document View Transitions** (`@view-transition { navigation: auto; }`) a přístupný přepínač pohybu (`Pozastavit pohyb` / `Spustit pohyb`).

## Struktura projektu

```text
olivikend/
├── index.html                  # Fullscreen WebGL fluid scrollytelling zážitek
├── detaily.html                # Faktické detaily, Bellerwagen dílna, ceník a přihláška
├── vite.config.js
├── .github/workflows/deploy.yml
├── public/assets/images/       # Fullscreen fotografie a designové SVG mockupy
│   ├── hero-flying-unicorn-expedition.jpg
│   ├── expedition-forest-unicorns.jpg
│   ├── olivie-atelier-founders.jpg
│   ├── cooking-berries-pancakes.jpg
│   ├── weekend-calm-coffee.jpg
│   ├── bellerwagen-blueprint-mockup.svg
│   └── expedition-cloud-picnic.svg
└── src/
    ├── styles/main.css
    ├── webglStage.js
    ├── experience.js
    └── detaily.js
```

## Lokální spuštění a build

```sh
npm install
npm run dev      # lokální vývojový server
npm run build    # produkční sestavení do dist/
npm run preview  # náhled produkčního buildu
```
