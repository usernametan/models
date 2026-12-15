import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import DriftWall from './components/DriftWall.jsx';
import BlurText from './components/BlurText.jsx';
import MagazinePortfolio from './components/MagazinePortfolio.jsx';

const WALL_ITEMS = [
  { image: './assets/shubhashree/1.jpg', title: 'Shubhashree 1' },
  { image: './assets/shubhashree/2.jpg', title: 'Shubhashree 2' },
  { image: './assets/shubhashree/3.jpg', title: 'Shubhashree 3' },
  { image: './assets/shubhashree/4.jpg', title: 'Shubhashree 4' },
  { image: './assets/shubhashree/5.jpg', title: 'Shubhashree 5' },
  { image: './assets/shubhashree/6.jpg', title: 'Shubhashree 6' },
  { image: './assets/shubhashree/7.jpg', title: 'Shubhashree 7' },
  { image: './assets/shubhashree/8.jpg', title: 'Shubhashree 8' },
  { image: './assets/shubhashree/9.jpg', title: 'Shubhashree 9' },
  { image: './assets/shubhashree/10.jpg', title: 'Shubhashree 10' },
  { image: './assets/avneet/1.jpg', title: 'Avneet 1' },
  { image: './assets/avneet/2.jpg', title: 'Avneet 2' },
  { image: './assets/avneet/3.jpg', title: 'Avneet 3' },
  { image: './assets/avneet/4.jpg', title: 'Avneet 4' },
  { image: './assets/avneet/5.jpg', title: 'Avneet 5' },
  { image: './assets/avneet/6.jpg', title: 'Avneet 6' },
  { image: './assets/avneet/7.jpg', title: 'Avneet 7' },
  { image: './assets/avneet/8.jpg', title: 'Avneet 8' },
  { image: './assets/muskan/1.jpg', title: 'Muskan 1' },
  { image: './assets/muskan/2.jpg', title: 'Muskan 2' },
  { image: './assets/muskan/3.jpg', title: 'Muskan 3' },
  { image: './assets/muskan/4.jpg', title: 'Muskan 4' },
  { image: './assets/muskan/5.jpg', title: 'Muskan 5' },
  { image: './assets/muskan/6.jpg', title: 'Muskan 6' },
  { image: './assets/muskan/7.jpg', title: 'Muskan 7' },
  { image: './assets/muskan/8.jpg', title: 'Muskan 8' },
  { image: './assets/muskan/9.jpg', title: 'Muskan 9' },
  { image: './assets/muskan/10.jpg', title: 'Muskan 10' },
  { image: './assets/tanvi/1.jpg', title: 'Tanvi 1' },
  { image: './assets/tanvi/2.jpg', title: 'Tanvi 2' },
  { image: './assets/tanvi/3.jpg', title: 'Tanvi 3' },
  { image: './assets/tanvi/4.jpg', title: 'Tanvi 4' },
  { image: './assets/tanvi/5.jpg', title: 'Tanvi 5' },
  { image: './assets/tanvi/6.jpg', title: 'Tanvi 6' },
  { image: './assets/tanvi/7.jpg', title: 'Tanvi 7' }
];

export default function App() {
  const [showHeadline, setShowHeadline] = useState(false);
  const [showInside, setShowInside] = useState(false);
  const [portalActive, setPortalActive] = useState(false);
  const [page, setPage] = useState('intro'); // 'intro' | 'white'

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowHeadline(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const handleHeadlineComplete = () => {
    window.setTimeout(() => {
      setShowInside(true);
    }, 500);
  };

  const handleEnterInside = () => {
    if (portalActive) return;
    setPortalActive(true);

    // Gentle swap at soft peak coverage, then release the magazine page smoothly
    window.setTimeout(() => {
      setPage('magazine');
    }, 720);

    window.setTimeout(() => {
      setPortalActive(false);
    }, 1640);
  };

  return (
    <main className={`relative w-full ${page === 'intro' ? 'h-screen overflow-hidden bg-[#142234]' : 'min-h-screen bg-[#ffcbf2]'}`}>
      {page === 'intro' ? (
        <section className="relative h-screen w-full overflow-hidden bg-[#142234]">
          {/* DriftWall softly dissolves inward (pure GPU scale + opacity, no heavy blur repaint) */}
          <motion.div
            animate={
              portalActive
                ? { scale: 0.96, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.72, ease: [0.25, 1, 0.5, 1] }}
            className="h-full w-full will-change-transform"
          >
            <DriftWall
              items={WALL_ITEMS}
              columns={9}
              tileWidth={205}
              tileHeight={270}
              gap={16}
              tilt={14}
              turn={-12}
              perspective={1200}
              depth={40}
              speed={36}
              direction="up"
              variance={0.35}
              dim={0.74}
              overlayColor="#1b3a4b"
              radius={14}
              roll={0}
              grayscale={false}
            />
          </motion.div>

          {/* Palette-matched Stormy Teal -> Space Indigo -> Midnight Violet corner & edge vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(ellipse_78%_76%_at_50%_50%,rgba(20,69,82,0.12)_0%,rgba(33,47,69,0.52)_64%,rgba(49,34,68,0.92)_100%)]"
          />

          {/* Feathered left-to-right blur wave synced with the text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[5] bg-[#272640]/30 backdrop-blur-[6px] transition-[width] duration-[2200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: showHeadline ? '125%' : '0%',
              WebkitMaskImage: 'linear-gradient(90deg, #000 0%, #000 78%, transparent 100%)',
              maskImage: 'linear-gradient(90deg, #000 0%, #000 78%, transparent 100%)'
            }}
          />

          {/* Headline + INSIDE (disappears immediately when clicked) */}
          {!portalActive && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 px-6">
              {showHeadline && (
                <BlurText
                  text="BE READY FOR FUN!"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={260}
                  stepDuration={0.62}
                  blur={14}
                  distance={48}
                  onAnimationComplete={handleHeadlineComplete}
                  color="#f8fbff"
                  className="justify-center text-center font-['Bodoni_Moda',serif] italic text-5xl font-bold tracking-[0.06em] [text-shadow:0_0_26px_rgba(235,244,255,0.6),0_6px_30px_rgba(0,0,0,0.95)] sm:text-7xl md:text-8xl"
                  loop={false}
                  focusOnHover={false}
                />
              )}

              <div
                className={`relative transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showInside
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }`}
              >
                {/* Resting palette-harmonized aura behind INSIDE */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-8 -inset-y-3 rounded-full bg-[linear-gradient(90deg,#ffcbf2,#e5b3fe,#d8bbff,#d0d1ff,#c8e7ff,#c0fdff)] opacity-80 blur-2xl"
                />
                <button
                  type="button"
                  onClick={handleEnterInside}
                  className="relative cursor-pointer border-none bg-transparent px-3 py-1 font-['Bodoni_Moda',serif] text-2xl font-semibold tracking-[0.12em] text-[#f8fbff] transition-all duration-300 [text-shadow:0_0_22px_rgba(241,245,249,0.85),0_4px_18px_rgba(0,0,0,0.9)] hover:scale-105 hover:[text-shadow:0_0_32px_rgba(255,255,255,1),0_4px_20px_rgba(0,0,0,0.95)] sm:text-3xl"
                >
                  INSIDE
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        <MagazinePortfolio onBackToCover={() => setPage('intro')} />
      )}

      {/* Velvety, GPU-composited Colorful Aura Portal */}
      {portalActive && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ scale: 0.35, opacity: 0.6 }}
            animate={{ scale: [0.35, 24, 5], opacity: [0.6, 0.9, 0] }}
            transition={{
              duration: 1.65,
              times: [0, 0.42, 1],
              ease: [0.22, 1, 0.36, 1]
            }}
            className="h-52 w-52 rounded-full will-change-transform"
            style={{
              background: 'conic-gradient(from 45deg, #ffcbf2, #e5b3fe, #d8bbff, #d0d1ff, #c8e7ff, #c0fdff, #ffcbf2)',
              WebkitMaskImage: 'radial-gradient(circle, #000 12%, rgba(0,0,0,0.45) 42%, transparent 72%)',
              maskImage: 'radial-gradient(circle, #000 12%, rgba(0,0,0,0.45) 42%, transparent 72%)'
            }}
          />
        </div>
      )}
    </main>
  );
}
