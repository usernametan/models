# Le TANUJ'S — THE HERAM (Issue 04)

An interactive editorial & fashion model portfolio showcasing **Shubhashree**, **Avneet**, **Muskan**, and **Tanvi** across 35 curated frames, built with React 19, Vite, Tailwind CSS v4, and Motion.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://models-coral.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-12-FFF312?style=for-the-badge&logo=framer&logoColor=black)](https://motion.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-e2afff?style=for-the-badge)](LICENSE)

---

## Live Preview

**[https://models-coral.vercel.app](https://models-coral.vercel.app)**

---

## Features & Components

- **3D Entrance Wall (`DriftWall.jsx` & `DriftWall.css`)**: A 9-column perspective-tilted infinite photo wall with randomized tiles, Stormy Teal → Deep Purple atmospheric vignette, and reduced-motion support.
- **Blur Typography & Aura Portal (`BlurText.jsx` & `App.jsx`)**: Left-to-right blur wave reveal (`"BE READY FOR FUN!"`) paired with an expanding/contracting radial aura portal transition into the main magazine.
- **Full-Bleed Interactive Talent Strip (`FlowingMenu.jsx`)**: Edge-to-edge model index rows that reveal continuous horizontal photo filmstrips on hover and link directly into each model's lookbook.
- **3D Orbital Carousel & Flip Spreads (`CircularCarousel.jsx` & `MagazinePortfolio.jsx`)**: Hover-activated 3D cylindrical lookbooks with 70/30 portrait-to-pastel shade blending, click-to-flip editorial spec sheets, and mini contact-sheet strips.
- **Scroll-Driven Editorial Experience**:
  - Scroll-linked 4-card fan-out (*The Quartet Unveiled*), dual-track parallax gallery, animated counters, and vertical process timeline.
  - **Closer Perspective** interactive muse spotlight switcher (`Shubhashree`, `Avneet`, `Muskan`, `Tanvi`) with frame cycling.
  - **Lookbook (35)** filterable archive with lightbox inspection, **♥ Shortlist** slide-over drawer, custom desktop pointer ring, **Campaigns & Booking** desk, and dark-plum **About** & **Footer** colophon.

---

## Project Structure

```text
.
├── public/
│   └── assets/
│       ├── about-atelier.jpg
│       ├── avneet/          # 8 curated frames
│       ├── muskan/          # 10 curated frames
│       ├── shubhashree/     # 10 curated frames
│       └── tanvi/           # 7 curated frames
├── src/
│   ├── components/
│   │   ├── BlurText.jsx
│   │   ├── CircularCarousel.jsx
│   │   ├── DriftWall.css
│   │   ├── DriftWall.jsx
│   │   ├── FlowingMenu.jsx
│   │   └── MagazinePortfolio.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── LICENSE
└── README.md
```

---

## Local Setup

### Prerequisites
- **Node.js** `>= 18` and **npm** `>= 9`

### Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint

# Format source files with Prettier
npm run format
```

---

## License

Released under the [MIT License](LICENSE).
