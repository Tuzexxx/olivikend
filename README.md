# OLIVÍKEND — Víkendová školka Olívie

Moderní dvoustánkový interaktivní web projektu **OLIVÍKEND** — společné víkendové školky s Olívií, která spojuje výlety v německém čtyřkolovém vozíku **Bellerwagen** (*Bollerwagen*), společné vaření duhových lívanečků, létající jednorožce a klidný víkend pro rodiče.

**Živá verze (GitHub Pages):** https://tuzexxx.github.io/olivikend/

## Architektura & Použité knihovny

- **Vite + Tailwind CSS v4 (`@tailwindcss/vite`)** — rychlý moderní build a neo-editoriální design systém (`Bricolage Grotesque`, `Instrument Serif`, `Plus Jakarta Sans`).
- **GSAP + ScrollTrigger** — připnutá scrollytelling scéna na úvodní stránce (`index.html`) s plynulým prolínáním 5 kapitol.
- **Lenis** — hladké setrvačné scrollování synchronizované se `ScrollTrigger`.
- **Lucide Icons** — čisté vektorové ikony v celém rozhraní.
- **Cross-Document View Transitions** (`@view-transition { navigation: auto; }`) a přístupný přepínač pohybu (`Pozastavit pohyb` / `Spustit pohyb`).

## Struktura projektu

```text
olivikend/
├── index.html                  # WOW úvodní scrollytelling stránka
├── detaily.html                # Faktické detaily, Bellerwagen dílna, ceník a přihláška
├── vite.config.js
├── .github/workflows/deploy.yml
├── public/assets/images/       # Všechny obrazové a SVG mockupy
│   ├── hero-flying-unicorn-expedition.jpg
│   ├── expedition-forest-unicorns.jpg
│   ├── olivie-atelier-founders.jpg
│   ├── bellerwagen-blueprint-mockup.svg
│   ├── expedition-cloud-picnic.svg
│   └── cooking-unicorn-kitchen.svg
└── src/
    ├── styles/main.css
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
