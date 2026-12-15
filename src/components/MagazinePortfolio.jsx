import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import FlowingMenu from './FlowingMenu.jsx';
import CircularCarousel from './CircularCarousel.jsx';

const MODELS = [
  {
    id: 'shubhashree',
    issue: '01',
    name: 'Shubhashree',
    category: 'editorial',
    tag: 'EDITORIAL · COUTURE',
    city: 'Mumbai',
    height: '5\'7"',
    headline: 'Grace in High Contrast',
    quote: 'Every silhouette is a conversation between stillness and camera flash.',
    cardBg: 'linear-gradient(160deg in oklab, rgba(255,250,255,0.88) 0%, rgba(255,203,242,0.56) 55%, rgba(236,188,253,0.62) 100%)',
    looks: Array.from({ length: 10 }, (_, i) => `./assets/shubhashree/${i + 1}.jpg`),
    specs: [
      ['Base', 'Mumbai'],
      ['Height', '5\'7" (170 cm)'],
      ['Focus', 'Editorial & Bridal Couture'],
      ['Availability', 'Global Bookings']
    ]
  },
  {
    id: 'avneet',
    issue: '02',
    name: 'Avneet',
    category: 'runway',
    tag: 'RUNWAY · EVENINGWEAR',
    city: 'Mumbai',
    height: '5\'6"',
    headline: 'Commanding the Spotlight',
    quote: 'Draped silk, sharp tailoring, and effortless presence after dark.',
    cardBg: 'linear-gradient(160deg in oklab, rgba(255,250,255,0.88) 0%, rgba(229,179,254,0.54) 55%, rgba(216,187,255,0.6) 100%)',
    looks: Array.from({ length: 8 }, (_, i) => `./assets/avneet/${i + 1}.jpg`),
    specs: [
      ['Base', 'Mumbai'],
      ['Height', '5\'6" (168 cm)'],
      ['Focus', 'Runway & Eveningwear'],
      ['Availability', 'Global Bookings']
    ]
  },
  {
    id: 'muskan',
    issue: '03',
    name: 'Muskan',
    category: 'editorial',
    tag: 'EDITORIAL · BEAUTY',
    city: 'Mumbai',
    height: '5\'6"',
    headline: 'Electric & Unfiltered',
    quote: 'Warmth, edge, and magnetic framing built for modern campaigns.',
    cardBg: 'linear-gradient(160deg in oklab, rgba(255,250,255,0.88) 0%, rgba(216,187,255,0.56) 55%, rgba(208,209,255,0.62) 100%)',
    looks: Array.from({ length: 10 }, (_, i) => `./assets/muskan/${i + 1}.jpg`),
    specs: [
      ['Base', 'Mumbai'],
      ['Height', '5\'6" (168 cm)'],
      ['Focus', 'Beauty & Resort Editorial'],
      ['Availability', 'Global Bookings']
    ]
  },
  {
    id: 'tanvi',
    issue: '04',
    name: 'Tanvi',
    category: 'couture',
    tag: 'COUTURE · CAMPAIGNS',
    city: 'New Delhi',
    height: '5\'7"',
    headline: 'Heritage Meets Heat',
    quote: 'From sunlit drapes to midnight studio sets—timeless allure in every frame.',
    cardBg: 'linear-gradient(160deg in oklab, rgba(255,250,255,0.88) 0%, rgba(200,231,255,0.58) 55%, rgba(192,253,255,0.66) 100%)',
    looks: Array.from({ length: 7 }, (_, i) => `./assets/tanvi/${i + 1}.jpg`),
    specs: [
      ['Base', 'New Delhi'],
      ['Height', '5\'7" (170 cm)'],
      ['Focus', 'Couture & Luxury Campaigns'],
      ['Availability', 'Global Bookings']
    ]
  }
];

const PACKAGES = [
  {
    id: 'editorial-day',
    code: 'TIER 01',
    title: 'Editorial & Lookbook',
    duration: 'Full Day · 8 Hours',
    price: '$4,200',
    desc: 'Studio or on-location seasonal lookbooks, magazine spreads, and fine jewelry campaigns.',
    perks: ['Dedicated Hair & Makeup Prep', 'Up to 6 Wardrobe Changes', 'Global Digital Usage Rights']
  },
  {
    id: 'runway-gala',
    code: 'TIER 02',
    title: 'Runway & Trunk Show',
    duration: 'Weekend · 2–3 Days',
    price: '$9,800',
    desc: 'Showstopper appearances, fashion week runway walks, and private VIP trunk shows.',
    perks: ['Fittings & Rehearsal Call', 'Press & Red-Carpet Appearances', 'Exclusive Capsule Preview']
  },
  {
    id: 'campaign-residency',
    code: 'TIER 03',
    title: '1-Week Residency',
    duration: '7 Days · Worldwide',
    price: '$24,000',
    desc: 'Full destination campaign residency, resort shoots, and flagship brand ambassadorship.',
    perks: ['Travel & Concierge Coordination', 'Multi-City Production Support', '12-Month Campaign Licensing']
  }
];

const ARCHIVE_FRAMES = MODELS.flatMap((m) =>
  m.looks.map((src, idx) => ({
    id: `${m.id}-${idx}`,
    modelId: m.id,
    modelName: m.name,
    tag: m.tag,
    lookNum: idx + 1,
    total: m.looks.length,
    src
  }))
);

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function CustomEditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const target = e.target?.closest?.('a, button, [role="button"]');
      setHoveringInteractive(Boolean(target));
    };
    const onLeave = () => setVisible(false);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hoveringInteractive ? 1.65 : 1,
        borderColor: hoveringInteractive ? 'rgba(22, 7, 28, 0.7)' : 'rgba(36, 17, 46, 0.35)',
        backgroundColor: hoveringInteractive ? 'rgba(255, 203, 242, 0.25)' : 'rgba(255, 203, 242, 0.08)'
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-50 h-7 w-7 rounded-full border backdrop-blur-[1px]"
    />
  );
}

function ScrollExperienceSection({
  onExploreLookbook,
  onExploreCampaigns,
  onOpenFrame,
  onBookMuse,
  onToggleShortlist,
  isShortlisted
}) {
  const galleryRef = useRef(null);
  const fanRef = useRef(null);
  const timelineRef = useRef(null);
  const [spotlightId, setSpotlightId] = useState(MODELS[0].id);
  const [spotlightLookIdx, setSpotlightLookIdx] = useState(2);
  const activeMuse = MODELS.find((m) => m.id === spotlightId) || MODELS[0];
  const activeMuseSrc = activeMuse.looks[spotlightLookIdx % activeMuse.looks.length];

  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start']
  });
  const xRow1 = useTransform(galleryProgress, [0, 1], ['2%', '-16%']);
  const xRow2 = useTransform(galleryProgress, [0, 1], ['-16%', '2%']);

  const { scrollYProgress: fanProgress } = useScroll({
    target: fanRef,
    offset: ['start 85%', 'center 45%']
  });
  const smoothFan = useSpring(fanProgress, { stiffness: 90, damping: 22 });
  const fanX0 = useTransform(smoothFan, [0, 1], [0, -210]);
  const fanR0 = useTransform(smoothFan, [0, 1], [0, -11]);
  const fanX1 = useTransform(smoothFan, [0, 1], [0, -72]);
  const fanR1 = useTransform(smoothFan, [0, 1], [0, -4]);
  const fanX2 = useTransform(smoothFan, [0, 1], [0, 72]);
  const fanR2 = useTransform(smoothFan, [0, 1], [0, 4]);
  const fanX3 = useTransform(smoothFan, [0, 1], [0, 210]);
  const fanR3 = useTransform(smoothFan, [0, 1], [0, 11]);
  const fanTransforms = [
    { x: fanX0, rotate: fanR0 },
    { x: fanX1, rotate: fanR1 },
    { x: fanX2, rotate: fanR2 },
    { x: fanX3, rotate: fanR3 }
  ];

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%']
  });
  const smoothTimeline = useSpring(timelineProgress, { stiffness: 100, damping: 24 });

  const row1Frames = ARCHIVE_FRAMES.slice(0, 10);
  const row2Frames = ARCHIVE_FRAMES.slice(12, 22);
  const fanModels = MODELS.map((m) => ({
    id: `${m.id}-fan`,
    modelId: m.id,
    modelName: m.name,
    tag: m.tag,
    lookNum: 1,
    total: m.looks.length,
    src: m.looks[0]
  }));

  return (
    <>
      {/* Scroll-Triggered 4-Card Fan-Out Showcase */}
      <section id="quartet-section" ref={fanRef} className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#4a2d5a] uppercase">
            02 · Scroll To Unfold
          </p>
          <h2 className="mt-2 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#16071c] sm:text-5xl">
            The Quartet <em className="italic">Unveiled</em>
          </h2>
        </div>

        <div className="relative mx-auto flex h-[340px] items-center justify-center sm:h-[400px]">
          {fanModels.map((frame, i) => (
            <motion.button
              key={frame.id}
              type="button"
              onClick={() => onOpenFrame(frame)}
              style={{
                x: fanTransforms[i].x,
                rotate: fanTransforms[i].rotate,
                zIndex: i + 1
              }}
              whileHover={{ y: -14, scale: 1.05, zIndex: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="absolute aspect-[3/4] w-44 cursor-pointer overflow-hidden rounded-2xl border-2 border-white/75 bg-white shadow-[0_24px_50px_rgba(36,17,46,0.28)] sm:w-56"
            >
              <img src={frame.src} alt={frame.modelName} className="h-full w-full object-cover object-[center_14%]" />
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(22,7,28,0.85))] px-3.5 pt-8 pb-3 text-left">
                <p className="font-['Bodoni_Moda',serif] text-lg font-semibold text-[#fff5fb]">{frame.modelName}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Signature Pillars Divider Strip */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ['01', 'SILHOUETTE', 'Sculpted drapes & couture lines'],
            ['02', 'GAZE', 'Unfiltered studio presence'],
            ['03', 'MOVEMENT', 'Runway cadence & poise'],
            ['04', 'ALLURE', 'Timeless editorial allure']
          ].map(([num, title, sub], idx) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#24112e]/12 bg-white/35 px-5 py-4 backdrop-blur-md"
            >
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#4a2d5a]">
                {num} · {title}
              </span>
              <p className="mt-1 font-['Bodoni_Moda',serif] italic text-base text-[#16071c]">{sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Scroll-Driven Dual-Track Parallax Photo Strip */}
      <section id="scroll-gallery" ref={galleryRef} className="overflow-hidden py-16">
        <div className="mx-auto mb-8 max-w-6xl px-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#4a2d5a] uppercase">
            03 · Motion In Every Frame
          </p>
          <h2 className="mt-1 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#16071c] sm:text-5xl">
            Scroll-Driven <em className="italic">Gallery</em>
          </h2>
        </div>

        <div className="space-y-5">
          <motion.div style={{ x: xRow1 }} className="flex gap-5 will-change-transform">
            {row1Frames.map((f) => (
              <motion.button
                key={`r1-${f.id}`}
                type="button"
                whileHover={{ y: -6, scale: 1.04 }}
                onClick={() => onOpenFrame(f)}
                className="aspect-[3/4] w-44 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#24112e]/15 bg-white/40 shadow-lg sm:w-52"
              >
                <img src={f.src} alt={`${f.modelName} Look ${f.lookNum}`} loading="lazy" className="h-full w-full object-cover object-[center_14%]" />
              </motion.button>
            ))}
          </motion.div>

          <motion.div style={{ x: xRow2 }} className="flex gap-5 will-change-transform">
            {row2Frames.map((f) => (
              <motion.button
                key={`r2-${f.id}`}
                type="button"
                whileHover={{ y: -6, scale: 1.04 }}
                onClick={() => onOpenFrame(f)}
                className="aspect-[3/4] w-44 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#24112e]/15 bg-white/40 shadow-lg sm:w-52"
              >
                <img src={f.src} alt={`${f.modelName} Look ${f.lookNum}`} loading="lazy" className="h-full w-full object-cover object-[center_14%]" />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Scroll-Triggered Animated Stats Band */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[
            { num: 35, suffix: '+', label: 'Unreleased Editorial Looks' },
            { num: 4, suffix: '', label: 'Signature Muses' },
            { num: 120, suffix: '+', label: 'Runway & Campaign Credits' },
            { num: 24, suffix: 'H', label: 'Casting Desk Turnaround' }
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-[#24112e]/15 bg-white/45 p-7 backdrop-blur-md shadow-[0_18px_40px_rgba(74,45,90,0.12)]"
            >
              <p className="font-['Bodoni_Moda',serif] text-4xl font-bold text-[#16071c] sm:text-5xl">
                <AnimatedCounter value={stat.num} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-[#4a2d5a] uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Muse Spotlight Switcher */}
      <section id="spotlight-section" className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#4a2d5a] uppercase">
              04 · Interactive Muse Spotlight
            </p>
            <h2 className="mt-1 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#16071c] sm:text-5xl">
              Closer <em className="italic">Perspective</em>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#24112e]/15 bg-white/50 p-1.5 backdrop-blur-md">
            {MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSpotlightId(m.id);
                  setSpotlightLookIdx(2);
                }}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                  spotlightId === m.id ? 'text-[#ffcbf2]' : 'text-[#4a2d5a] hover:text-[#16071c]'
                }`}
              >
                {spotlightId === m.id && (
                  <motion.span
                    layoutId="spotlightTab"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#24112e]"
                  />
                )}
                <span className="relative z-10">{m.name}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeMuse.id}-${spotlightLookIdx}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 rounded-3xl border border-[#24112e]/15 bg-white/45 p-6 backdrop-blur-md shadow-[0_24px_60px_rgba(74,45,90,0.14)] md:grid-cols-[0.9fr_1.1fr] sm:p-10"
          >
            <button
              type="button"
              onClick={() =>
                onOpenFrame({
                  id: `${activeMuse.id}-spot-${spotlightLookIdx}`,
                  modelId: activeMuse.id,
                  modelName: activeMuse.name,
                  lookNum: (spotlightLookIdx % activeMuse.looks.length) + 1,
                  total: activeMuse.looks.length,
                  src: activeMuseSrc
                })
              }
              className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/75 shadow-xl"
            >
              <img
                src={activeMuseSrc}
                alt={`${activeMuse.name} Spotlight`}
                className="h-full w-full object-cover object-[center_14%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute right-4 bottom-4 rounded-full bg-[#16071c]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#ffcbf2] uppercase backdrop-blur-md">
                Inspect Frame →
              </span>
            </button>

            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs tracking-[0.22em] text-[#4a2d5a] uppercase">
                  {activeMuse.tag} · {activeMuse.city}
                </p>
                <h3 className="mt-2 font-['Bodoni_Moda',serif] text-4xl font-semibold text-[#16071c] sm:text-5xl">
                  {activeMuse.name}
                </h3>
                <p className="mt-4 font-['Bodoni_Moda',serif] italic text-xl leading-relaxed text-[#24112e]">
                  “{activeMuse.quote}”
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ['CITY', activeMuse.city],
                  ['FRAMES', `${activeMuse.looks.length} Looks`],
                  ['CATEGORY', activeMuse.category]
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-[#24112e]/12 bg-white/55 px-4 py-3"
                  >
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#4a2d5a] uppercase">{label}</p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#16071c] uppercase">{val}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSpotlightLookIdx((i) => (i + 1) % activeMuse.looks.length)}
                  className="cursor-pointer rounded-full border border-[#24112e]/25 bg-white/65 px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#16071c] uppercase transition-colors hover:bg-white"
                >
                  Cycle Frame ({(spotlightLookIdx % activeMuse.looks.length) + 1}/{activeMuse.looks.length})
                </button>
                <button
                  type="button"
                  onClick={() => onBookMuse?.(activeMuse.id)}
                  className="cursor-pointer rounded-full bg-[#24112e] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#ffcbf2] uppercase transition-colors hover:bg-[#4a2d5a]"
                >
                  Book {activeMuse.name} →
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onToggleShortlist?.({
                      id: `${activeMuse.id}-spot-${spotlightLookIdx}`,
                      modelId: activeMuse.id,
                      modelName: activeMuse.name,
                      lookNum: (spotlightLookIdx % activeMuse.looks.length) + 1,
                      total: activeMuse.looks.length,
                      src: activeMuseSrc
                    })
                  }
                  className={`cursor-pointer rounded-full border px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                    isShortlisted?.(`${activeMuse.id}-spot-${spotlightLookIdx}`)
                      ? 'border-[#24112e] bg-[#ffcbf2] text-[#16071c]'
                      : 'border-[#24112e]/25 bg-white/60 text-[#24112e] hover:bg-white'
                  }`}
                >
                  {isShortlisted?.(`${activeMuse.id}-spot-${spotlightLookIdx}`) ? '♥ Saved' : '♡ Save'}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Scroll-Linked Vertical Editorial Process Timeline */}
      <section id="experience-section" className="mx-auto max-w-6xl px-6 pt-8 pb-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#4a2d5a] uppercase">
              04 · Behind The Lens
            </p>
            <h2 className="mt-2 font-['Bodoni_Moda',serif] text-4xl font-semibold text-[#16071c] sm:text-5xl">
              The <em className="italic">Experience</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#24112e]">
              Every booking is curated end-to-end—from initial lookbook selection to on-set styling and global campaign delivery.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExploreLookbook}
                className="cursor-pointer rounded-full bg-[#24112e] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#ffcbf2] uppercase transition-colors hover:bg-[#4a2d5a]"
              >
                Explore All 35 Looks →
              </button>
              <button
                type="button"
                onClick={onExploreCampaigns}
                className="cursor-pointer rounded-full border border-[#24112e]/25 bg-white/55 px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#24112e] uppercase transition-colors hover:bg-white/85"
              >
                View Packages
              </button>
            </div>
          </motion.div>

          <div ref={timelineRef} className="relative space-y-8 pl-10">
            <div className="absolute top-2 bottom-2 left-2 w-[2px] bg-[#24112e]/15">
              <motion.div
                style={{ scaleY: smoothTimeline }}
                className="h-full w-full origin-top bg-[#24112e]"
              />
            </div>

            {[
              {
                step: '01',
                title: 'Curated Muse Selection',
                copy: 'Explore each talent’s 3D lookbook cylinder, flip her card for full editorial specs, and shortlist the aesthetic that fits your campaign.'
              },
              {
                step: '02',
                title: 'Wardrobe & Creative Alignment',
                copy: 'Our casting desk coordinates fittings, lighting references, and moodboards across Mumbai, New Delhi, and international sets.'
              },
              {
                step: '03',
                title: 'Editorial & Campaign Delivery',
                copy: 'Seamless on-set direction for single-day lookbooks, runway trunk shows, or week-long destination residencies.'
              }
            ].map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-[#24112e]/15 bg-white/50 p-7 backdrop-blur-md shadow-[0_18px_40px_rgba(74,45,90,0.12)]"
              >
                <span className="absolute top-8 -left-[2.38rem] h-3 w-3 rounded-full border-2 border-[#24112e] bg-[#ffcbf2]" />
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#4a2d5a]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 font-['Bodoni_Moda',serif] text-2xl font-semibold text-[#16071c]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#24112e]">{item.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* About The House Section (Darker Editorial Scheme + Nano Banana Atelier Image) */}
      <section id="about-section" className="mx-auto max-w-6xl px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 rounded-3xl border border-[#ffcbf2]/20 p-7 text-[#fff5fb] shadow-[0_30px_75px_rgba(22,7,28,0.34)] lg:grid-cols-[0.95fr_1.05fr] sm:p-11"
          style={{
            background: 'linear-gradient(155deg, #16071c 0%, #24112e 55%, #1a0b24 100%)'
          }}
        >
          <div className="group relative overflow-hidden rounded-2xl border border-[#ffcbf2]/25 shadow-2xl">
            <img
              src="./assets/about-atelier.jpg"
              alt="Le TANUJ'S Atelier Still Life"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-[#ffcbf2]/25 bg-[#16071c]/85 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#ffcbf2] uppercase backdrop-blur-md">
              THE HERAM ATELIER · ISSUE 04
            </span>
          </div>

          <div className="space-y-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#ffcbf2] uppercase">
                06 · About The House
              </p>
              <h2 className="mt-1.5 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#fff5fb] sm:text-5xl">
                Inside <em className="italic text-[#ffcbf2]">Le TANUJ&apos;S</em>
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#e5d4ef] sm:text-base">
              Founded as an intimate digital salon and couture talent showcase, <strong className="text-white">THE HERAM</strong> by{' '}
              <strong className="text-white">Le TANUJ&apos;S</strong> curates expressive editorial portraits, runway presence, and bespoke
              campaign residencies. Every frame in Issue 04 is selected for poise, warmth, and unmistakable visual
              magnetism.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ['DIRECTION', 'Mumbai & New Delhi'],
                ['ARCHIVE', '35 Curated Frames'],
                ['DESK', 'Private & Editorial']
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-[#ffcbf2]/18 bg-white/5 px-4 py-3 backdrop-blur-sm">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#ffcbf2] uppercase">{k}</p>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#fff5fb]">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Closing Private Castings Strip */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#24112e]/20 bg-[#16071c] px-8 py-10 text-[#fff5fb] shadow-[0_30px_70px_rgba(22,7,28,0.28)] md:flex-row md:items-center sm:px-12"
        >
          <div className="max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#ffcbf2] uppercase">
              Private Castings · Season 04
            </p>
            <h3 className="mt-2 font-['Bodoni_Moda',serif] text-3xl font-semibold sm:text-4xl">
              Reserve a <em className="italic text-[#ffcbf2]">Signature Muse</em> for Your Next Shoot
            </h3>
            <p className="mt-2 text-sm text-[#e5d4ef]">
              Direct editorial bookings, couture trunk shows, and destination lookbooks curated by Le TANUJ&apos;S.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onExploreCampaigns}
              className="cursor-pointer rounded-full bg-[#ffcbf2] px-6 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-[#16071c] uppercase transition-transform hover:scale-[1.03]"
            >
              Open Casting Desk →
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}

function ModelSpreadCard({ model, onBookModel }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [spot, setSpot] = useState({ x: '50%', y: '50%', active: false });

  const carouselItems = model.looks.map((src, idx) => ({
    src,
    alt: `${model.name} — Look ${idx + 1}`,
    title: model.name,
    subtitle: `Look ${String(idx + 1).padStart(2, '0')} · ${model.city}`
  }));

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`;
    const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`;
    setSpot({ x, y, active: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setIsHovered(false);
        setSpot((s) => ({ ...s, active: false }));
      }}
      onClick={() => setIsFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsFlipped((f) => !f);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${model.name} portfolio card — hover for 3D cylinder showcase, click to flip for details`}
      className="group relative cursor-pointer overflow-visible select-none"
      style={{ perspective: '1400px' }}
    >
      {/* Out-of-bounds Cinematic 3D CircularCarousel rising on hover */}
      <AnimatePresence>
        {isHovered && !isFlipped && (
          <div className="pointer-events-none absolute -inset-x-[55%] -top-10 z-30 h-[440px] overflow-visible sm:-inset-x-[75%] sm:h-[470px]">
            <CircularCarousel
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              cardWidth={180}
              aspectRatio={0.76}
              speed={14}
              captions
              active={isHovered && !isFlipped}
            />
          </div>
        )}
      </AnimatePresence>

      <div
        className="relative grid w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* FRONT FACE — 70% Portrait / 30% Upward-Fading Colorful Shade Blend */}
        <article
          style={{
            background: model.cardBg,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
          className="col-start-1 row-start-1 relative flex aspect-[3/4.1] flex-col justify-end overflow-hidden rounded-[28px] border border-[#24112e]/15 shadow-[0_28px_70px_rgba(74,45,90,0.18)] backdrop-blur-xl transition-all duration-500 group-hover:border-[#24112e]/35 group-hover:shadow-[0_36px_90px_rgba(74,45,90,0.26)]"
        >
          {/* Silver-pearl cursor sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${spot.x} ${spot.y}, rgba(255,255,255,0.34), transparent 62%)`
            }}
          />

          <img
            src={model.looks[0]}
            alt={`${model.name} — Main Look`}
            loading="eager"
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover object-[center_14%] transition-all duration-500 ${
              isHovered ? 'opacity-20 blur-[2px]' : 'opacity-100 blur-0'
            }`}
          />

          {/* Bottom 30% colorful shade blend whose opacity decreases smoothly going upward */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[44%]"
            style={{
              background: 'linear-gradient(135deg in oklab, #fff5fc 0%, #ffcbf2 35%, #d8bbff 70%, #c0fdff 100%)',
              WebkitMaskImage:
                'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0) 100%)',
              maskImage:
                'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0) 100%)'
            }}
          />

          <div className="relative z-10 mt-auto flex flex-col px-6 pb-3.5 pt-4 sm:px-7 sm:pb-4">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-['Bodoni_Moda',serif] text-2xl font-semibold tracking-tight text-[#24112e] sm:text-3xl">
                {model.name}
              </h3>
              <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#4a2d5a]">
                {model.city.toUpperCase()}
              </span>
            </div>

            <p className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-[#4a2d5a]">{model.tag}</p>
            <p className="mt-1.5 font-['Bodoni_Moda',serif] italic text-base leading-snug text-[#24112e] sm:text-lg">
              “{model.quote}”
            </p>

            <div className="mt-2.5 flex items-center justify-between border-t border-[#24112e]/15 pt-2.5 font-mono text-[11px] text-[#4a2d5a]">
              <span>HEIGHT · {model.height}</span>
              <span className="font-semibold tracking-[0.14em] text-[#24112e] uppercase">
                Click to Flip →
              </span>
            </div>
          </div>
        </article>

        {/* BACK FACE — Model Details Shown When Flipped */}
        <article
          style={{
            background: 'linear-gradient(155deg in oklab, #fff5fc 0%, #f3c4fb 45%, #d0d1ff 78%, #c0fdff 100%)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
          className="col-start-1 row-start-1 flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#24112e]/20 p-6 shadow-[0_28px_70px_rgba(74,45,90,0.22)] sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#24112e]/15 pb-3.5">
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#4a2d5a]">
                ISSUE NO. {model.issue} · {model.tag}
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#24112e]">
                ← FLIP BACK
              </span>
            </div>

            <h3 className="mt-5 font-['Bodoni_Moda',serif] text-3xl font-bold text-[#16071c] sm:text-4xl">
              {model.name}
            </h3>
            <p className="mt-1.5 font-['Bodoni_Moda',serif] italic text-xl text-[#4a2d5a]">
              {model.headline}
            </p>
            <p className="mt-3.5 font-['Plus_Jakarta_Sans',sans-serif] text-sm leading-relaxed text-[#24112e] sm:text-base">
              “{model.quote}”
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#24112e]/15 py-4">
              {model.specs.map(([label, val]) => (
                <div key={label}>
                  <dt className="font-mono text-[11px] tracking-[0.16em] text-[#4a2d5a] uppercase">{label}</dt>
                  <dd className="mt-1.5 font-['Plus_Jakarta_Sans',sans-serif] text-base font-semibold text-[#16071c]">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBookModel(model);
              }}
              className="w-full cursor-pointer rounded-full bg-[#24112e] py-4 font-['Plus_Jakarta_Sans',sans-serif] text-xs font-semibold tracking-[0.18em] text-[#ffcbf2] uppercase transition-colors hover:bg-[#4a2d5a]"
            >
              Book {model.name}
            </button>
            <p className="text-center font-mono text-[10px] tracking-[0.18em] text-[#4a2d5a] uppercase">
              {model.looks.length} Editorial Looks Available
            </p>
          </div>
        </article>
      </div>
    </motion.div>
  );
}

export default function MagazinePortfolio({ onBackToCover }) {
  const [subPage, setSubPage] = useState('editorial'); // 'editorial' | 'lookbook' | 'campaigns'
  const [filter, setFilter] = useState('all');
  const [archiveFilter, setArchiveFilter] = useState('all');
  const [lightboxFrame, setLightboxFrame] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState('editorial-day');
  const [selectedTalent, setSelectedTalent] = useState('shubhashree');
  const [bookingStatus, setBookingStatus] = useState('');
  const [shortlist, setShortlist] = useState([]);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [heroFrontPolaroid, setHeroFrontPolaroid] = useState('tanvi');
  const [vipEmail, setVipEmail] = useState('');
  const [vipJoined, setVipJoined] = useState(false);

  const [showBackTop, setShowBackTop] = useState(false);

  const toggleShortlist = (frame) => {
    setShortlist((prev) =>
      prev.some((f) => f.id === frame.id) ? prev.filter((f) => f.id !== frame.id) : [...prev, frame]
    );
  };
  const isShortlisted = (frameId) => shortlist.some((f) => f.id === frameId);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 36]);
  const motifParallaxY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredModels =
    filter === 'all' ? MODELS : MODELS.filter((m) => m.category === filter);

  const filteredArchive =
    archiveFilter === 'all' ? ARCHIVE_FRAMES : ARCHIVE_FRAMES.filter((f) => f.modelId === archiveFilter);

  const switchSubPage = (next) => {
    setSubPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const brand = form.brand.value.trim();
    const email = form.email.value.trim();
    if (!brand || !email || !email.includes('@')) {
      setBookingStatus('Please enter a brand/publication name and valid email.');
      return;
    }
    const modelName = MODELS.find((m) => m.id === selectedTalent)?.name || selectedTalent;
    const pkgTitle = PACKAGES.find((p) => p.id === selectedPackage)?.title || selectedPackage;
    setBookingStatus(`Inquiry registered for ${modelName} (${pkgTitle}). Our desk will contact ${brand}.`);
    form.reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen w-full overflow-x-clip text-[#24112e]"
      style={{
        background:
          'linear-gradient(180deg in oklab, #ffcbf2 0%, #f3c4fb 11%, #ecbcfd 22%, #e5b3fe 33%, #e2afff 44%, #deaaff 56%, #d8bbff 67%, #d0d1ff 78%, #c8e7ff 89%, #c0fdff 100%)'
      }}
    >
      <CustomEditorialCursor />
      <style>{`
        @keyframes motifFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(2deg); }
        }
        @keyframes tickerScroll {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .motif-float { animation: motifFloat 7s ease-in-out infinite; }
        .motif-float-slow { animation: motifFloat 10s ease-in-out infinite reverse; }
        .ticker-track { display: flex; width: max-content; animation: tickerScroll 26s linear infinite; }
      `}</style>

      {/* Top Scroll Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-[#24112e]"
      />

      {/* Wide-Screen Left & Right Vertical Editorial Margin Rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-5 z-20 hidden -translate-y-1/2 flex-col items-center gap-6 xl:flex"
      >
        <span className="h-16 w-[1px] bg-[#24112e]/25" />
        <span className="font-mono text-[10px] tracking-[0.28em] text-[#24112e]/70 [writing-mode:vertical-rl] rotate-180">
          ISSUE 04 · WINTER 2026 · Le TANUJ&apos;S
        </span>
        <span className="h-16 w-[1px] bg-[#24112e]/25" />
      </div>

      {subPage === 'editorial' && (
        <nav
          aria-label="Section index"
          className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
        >
          {[
            ['#issue-roster', '01'],
            ['#quartet-section', '02'],
            ['#scroll-gallery', '03'],
            ['#spotlight-section', '04'],
            ['#experience-section', '05'],
            ['#about-section', '06']
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="group flex flex-col items-center gap-1 font-mono text-[10px] tracking-[0.18em] text-[#24112e]/65 transition-colors hover:text-[#16071c]"
            >
              <span>{label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#24112e]/35 transition-transform group-hover:scale-150 group-hover:bg-[#16071c]" />
            </a>
          ))}
        </nav>
      )}

      {/* Detailed Full-Canvas Pastel-Editorial Background Illustrations + Aurora Orbs */}
      <motion.div
        aria-hidden="true"
        style={{ y: motifParallaxY }}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.30]"
      >
        {/* Soft Glowing Pastel Aurora Orbs */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#ffcbf2]/70 blur-3xl" />
        <div className="absolute top-1/3 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#d8bbff]/60 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-[#c0fdff]/70 blur-3xl" />
        <svg viewBox="0 0 180 150" className="motif-float absolute top-16 left-[3%] h-44 w-52 -rotate-12 text-[#24112e]" fill="none">
          <path d="M25 98C18 92 20 80 28 77C27 68 37 61 45 66C53 60 65 65 65 75C73 79 73 91 66 97C71 105 64 116 55 114C49 122 36 121 33 113C24 114 19 105 25 98Z" fill="#ffcbf2" fillOpacity="0.35" stroke="currentColor" strokeWidth="2" />
          <circle cx="46" cy="91" r="14" stroke="currentColor" strokeWidth="1.6" />
          <rect x="52" y="62" width="16" height="16" rx="4" fill="#e2afff" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="60" cy="68" r="2" fill="currentColor" />
          <path d="M60 70V74" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="77" cy="63" rx="6" ry="3.5" transform="rotate(-28 77 63)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="89" cy="57" rx="6" ry="3.5" transform="rotate(-28 89 57)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="101" cy="51" rx="6" ry="3.5" transform="rotate(-28 101 51)" stroke="currentColor" strokeWidth="1.6" />
          <rect x="108" y="40" width="16" height="16" rx="4" fill="#e2afff" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="116" cy="46" r="2" fill="currentColor" />
          <path d="M116 48V52" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M116 56C110 49 115 37 123 36C124 27 135 22 142 28C151 24 161 31 159 40C166 46 164 58 156 62C159 71 150 80 142 76C134 83 122 80 121 71C112 71 109 61 116 56Z" fill="#ffcbf2" fillOpacity="0.35" stroke="currentColor" strokeWidth="2" />
          <circle cx="139" cy="52" r="14" stroke="currentColor" strokeWidth="1.6" />
        </svg>

        <svg viewBox="0 0 110 110" className="motif-float-slow absolute top-28 left-[32%] h-32 w-32 rotate-12 text-[#361845]" fill="none">
          <path d="M36 22C27 22 21 29 21 37C21 47 36 57 36 57C36 57 51 47 51 37C51 29 45 22 36 22Z" fill="#f3c4fb" fillOpacity="0.35" stroke="currentColor" strokeWidth="2" />
          <path d="M36 31C32 31 29 34 29 37C29 41 36 46 36 46C36 46 43 41 43 37C43 34 40 31 36 31Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M47 48L86 87" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M74 75L84 65M66 67L74 59M80 81L88 73" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <svg viewBox="0 0 130 160" className="motif-float absolute top-16 right-[5%] h-48 w-40 rotate-6 text-[#24112e]" fill="none">
          <path d="M54 14H76L73 28H57L54 14Z" fill="#deaaff" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.8" />
          <rect x="52" y="28" width="26" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M65 39C48 26 28 28 30 41C32 52 50 48 65 39Z" fill="#ffcbf2" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" />
          <path d="M65 39C82 26 102 28 100 41C98 52 80 48 65 39Z" fill="#ffcbf2" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" />
          <path d="M61 42L48 62M69 42L82 62" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M46 46C24 60 18 102 32 130C42 144 88 144 98 130C112 102 106 60 84 46H46Z" fill="#d0d1ff" fillOpacity="0.28" stroke="currentColor" strokeWidth="2" />
          <path d="M27 104C44 98 86 110 103 102" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d="M65 112C65 112 45 99 45 86C45 79 50 74 57 74C61 74 63.5 76 65 78.5C66.5 76 69 74 73 74C80 74 85 79 85 86C85 99 65 112 65 112Z" fill="#ffcbf2" fillOpacity="0.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>

        <svg viewBox="0 0 140 180" className="motif-float-slow absolute top-[36%] right-[14%] h-52 w-40 rotate-[18deg] text-[#361845]" fill="none">
          <path d="M26 164L56 106" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M48 120L56 106" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M56 106C44 84 48 56 68 34C82 18 102 12 114 14C116 34 106 64 86 86C74 98 64 104 56 106Z" fill="#ffcbf2" fillOpacity="0.32" stroke="currentColor" strokeWidth="1.8" />
          <path d="M56 106C76 74 94 42 114 14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M62 84L50 72M70 72L56 58M80 58L66 44M92 44L80 30M72 86L88 82M82 72L98 66M92 56L106 50" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        <svg viewBox="0 0 160 120" className="motif-float absolute top-[42%] left-[4%] h-40 w-48 -rotate-12 text-[#24112e]" fill="none">
          <path d="M80 54C56 22 20 20 20 52C20 82 56 80 80 54Z" fill="#f3c4fb" fillOpacity="0.38" stroke="currentColor" strokeWidth="2" />
          <path d="M80 54C104 22 140 20 140 52C140 82 104 80 80 54Z" fill="#f3c4fb" fillOpacity="0.38" stroke="currentColor" strokeWidth="2" />
          <path d="M74 60L52 106L66 98L72 108L80 62" fill="#e5b3fe" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M86 60L108 106L94 98L88 108L80 62" fill="#e5b3fe" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="80" cy="54" r="8" fill="#ffcbf2" stroke="currentColor" strokeWidth="2" />
        </svg>

        <div className="motif-float-slow absolute top-[56%] left-[42%] -rotate-6 font-['Bodoni_Moda',serif] text-5xl font-bold tracking-[0.26em] text-[#24112e]">
          XOXO
        </div>

        <svg viewBox="0 0 120 120" className="motif-float absolute bottom-24 left-[26%] h-36 w-36 -rotate-6 text-[#24112e]" fill="none">
          <path d="M68 18C56 36 42 54 36 74M68 18C74 38 80 56 84 76" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M68 18C82 14 96 20 100 30C86 34 74 28 68 18Z" fill="#c0fdff" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="34" cy="84" r="18" fill="#ffcbf2" fillOpacity="0.45" stroke="currentColor" strokeWidth="2" />
          <circle cx="84" cy="88" r="18" fill="#ffcbf2" fillOpacity="0.45" stroke="currentColor" strokeWidth="2" />
        </svg>

        <svg viewBox="0 0 110 110" className="motif-float-slow absolute bottom-16 right-[8%] h-40 w-40 rotate-12 text-[#24112e]" fill="none">
          <path d="M55 92C55 92 16 66 16 38C16 24 27 14 40 14C47.5 14 52.5 18 55 23C57.5 18 62.5 14 70 14C83 14 94 24 94 38C94 66 55 92 55 92Z" fill="#ffcbf2" fillOpacity="0.38" stroke="currentColor" strokeWidth="2" />
          <path d="M55 78C55 78 28 59 28 40C28 31 35 25 43 25C48 25 52 28 55 32C58 28 62 25 67 25C75 25 82 31 82 40C82 59 55 78 55 78Z" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" />
        </svg>
      </motion.div>

      {/* Magazine Masthead with Multi-Page Spring Tabs */}
      <header
        className="sticky top-0 z-40 border-b border-[#24112e]/12 backdrop-blur-md"
        style={{
          background: 'linear-gradient(90deg in oklab, rgba(255,203,242,0.88), rgba(226,175,255,0.86), rgba(192,253,255,0.88))'
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-['Bodoni_Moda',serif] italic text-2xl font-bold tracking-[0.06em] text-[#16071c]">
              Le TANUJ&apos;S
            </span>
            <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xs leading-snug text-[#361845]">
              ~ An intimate editorial showcase spotlighting Shubhashree, Avneet, Muskan, and Tanvi across 35 curated frames.
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.14em]">
            {[
              ['editorial', 'THE HERAM'],
              ['lookbook', 'LOOKBOOK'],
              ['campaigns', 'CAMPAIGNS']
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => switchSubPage(id)}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                  subPage === id ? 'text-[#ffcbf2]' : 'text-[#361845] hover:text-[#16071c]'
                }`}
              >
                {subPage === id && (
                  <motion.span
                    layoutId="navPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#24112e]"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}

            {onBackToCover && (
              <button
                type="button"
                onClick={onBackToCover}
                className="ml-2 cursor-pointer rounded-full border border-[#24112e]/25 bg-white/55 px-3.5 py-1.5 text-[11px] font-medium text-[#24112e] transition-colors hover:bg-[#24112e] hover:text-[#ffcbf2]"
              >
                COVER
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Multi-Page Animated Switcher */}
      <AnimatePresence mode="wait">
        {subPage === 'editorial' && (
          <motion.div
            key="page-editorial"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            {/* Hero — Text Left + Rotating Editorial Seal & Polaroid Stack Right */}
            <section className="mx-auto max-w-6xl px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
              <motion.div
                style={{ y: heroY }}
                className="grid items-center gap-12 border-b border-[#16071c]/20 pb-14 lg:grid-cols-[1.25fr_0.75fr]"
              >
                <div className="text-left">
                  <p className="font-mono text-xs font-semibold tracking-[0.28em] text-[#2a1236] uppercase">
                    Issue 04 · THE HERAM · 35 Looks
                  </p>
                  <h1 className="mt-5 font-['Bodoni_Moda',serif] text-5xl leading-[0.95] font-bold tracking-tight text-[#16071c] sm:text-7xl lg:text-[5.75rem]">
                    Buttery <em className="italic font-semibold text-[#361845]">Curvers</em>
                  </h1>
                  <p className="mt-6 max-w-2xl font-['Bodoni_Moda',serif] italic text-xl leading-relaxed text-[#24112e] sm:text-2xl">
                    “The Dangerous Art of Loving Beautiful Women Whose Every Glance, Every Curve, and Every Little Gesture Drives Me Insane.”
                  </p>
                </div>

                {/* Hero Right: 2-Card Polaroid Preview + Rotating Circular Seal */}
                <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 lg:mr-0">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute -top-5 -right-5 z-20 h-28 w-28 text-[#24112e]"
                  >
                    <svg viewBox="0 0 120 120" className="h-full w-full">
                      <defs>
                        <path id="sealCircle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                      </defs>
                      <circle cx="60" cy="60" r="54" fill="rgba(255,245,252,0.75)" stroke="currentColor" strokeWidth="1" />
                      <text fill="currentColor" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2.4">
                        <textPath href="#sealCircle">THE HERAM · ISSUE 04 · 35 LOOKS · </textPath>
                      </text>
                      <circle cx="60" cy="60" r="4" fill="currentColor" />
                    </svg>
                  </motion.div>

                  <motion.button
                    type="button"
                    aria-label="Inspect Shubhashree Hero Frame"
                    onClick={() => {
                      if (heroFrontPolaroid === 'shubhashree') {
                        const m = MODELS.find((x) => x.id === 'shubhashree');
                        setLightboxFrame({
                          id: 'hero-shubhashree',
                          modelId: m.id,
                          modelName: m.name,
                          lookNum: 1,
                          total: m.looks.length,
                          src: m.looks[0]
                        });
                      } else {
                        setHeroFrontPolaroid('shubhashree');
                      }
                    }}
                    animate={{
                      rotate: heroFrontPolaroid === 'shubhashree' ? 0 : -6,
                      scale: heroFrontPolaroid === 'shubhashree' ? 1.04 : 0.96,
                      y: heroFrontPolaroid === 'shubhashree' ? -6 : 6
                    }}
                    whileHover={{ rotate: heroFrontPolaroid === 'shubhashree' ? 2 : -10, x: -8 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                    style={{ zIndex: heroFrontPolaroid === 'shubhashree' ? 15 : 5 }}
                    className="absolute left-3 aspect-[3/4] w-40 cursor-pointer overflow-hidden rounded-2xl border-2 border-white/85 bg-white shadow-xl sm:w-44"
                  >
                    <img src="./assets/shubhashree/1.jpg" alt="Shubhashree" className="h-full w-full object-cover object-[center_14%]" />
                    <span className="absolute inset-x-0 bottom-0 bg-white/85 py-1 text-center font-mono text-[10px] font-semibold tracking-[0.16em] text-[#16071c] uppercase backdrop-blur-sm">
                      Shubhashree
                    </span>
                  </motion.button>
                  <motion.button
                    type="button"
                    aria-label="Inspect Tanvi Hero Frame"
                    onClick={() => {
                      if (heroFrontPolaroid === 'tanvi') {
                        const m = MODELS.find((x) => x.id === 'tanvi');
                        setLightboxFrame({
                          id: 'hero-tanvi',
                          modelId: m.id,
                          modelName: m.name,
                          lookNum: 1,
                          total: m.looks.length,
                          src: m.looks[0]
                        });
                      } else {
                        setHeroFrontPolaroid('tanvi');
                      }
                    }}
                    animate={{
                      rotate: heroFrontPolaroid === 'tanvi' ? 0 : 6,
                      scale: heroFrontPolaroid === 'tanvi' ? 1.04 : 0.96,
                      y: heroFrontPolaroid === 'tanvi' ? -6 : 6
                    }}
                    whileHover={{ rotate: heroFrontPolaroid === 'tanvi' ? -2 : 10, x: 8 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                    style={{ zIndex: heroFrontPolaroid === 'tanvi' ? 15 : 5 }}
                    className="absolute right-3 top-6 aspect-[3/4] w-40 cursor-pointer overflow-hidden rounded-2xl border-2 border-white/85 bg-white shadow-2xl sm:w-44"
                  >
                    <img src="./assets/tanvi/1.jpg" alt="Tanvi" className="h-full w-full object-cover object-[center_14%]" />
                    <span className="absolute inset-x-0 bottom-0 bg-white/85 py-1 text-center font-mono text-[10px] font-semibold tracking-[0.16em] text-[#16071c] uppercase backdrop-blur-sm">
                      Tanvi
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            </section>

            {/* Full-Bleed Long Flowing Strip */}
            <section className="w-full pb-16" aria-label="Interactive Talent Index">
              <div className="w-full bg-white/25 backdrop-blur-md">
                <FlowingMenu
                  items={MODELS.map((m) => ({
                    id: m.id,
                    text: m.name,
                    city: m.city,
                    subtitle: m.tag,
                    image: m.looks[0],
                    images: m.looks,
                    model: m
                  }))}
                  speed={58}
                  textColor="#16071c"
                  bgColor="transparent"
                  marqueeBgColor="#16071c"
                  marqueeTextColor="#ffcbf2"
                  onSelectItem={(item) => {
                    setArchiveFilter(item.model.id);
                    switchSubPage('lookbook');
                  }}
                />
              </div>
            </section>

            {/* Infinite Editorial Marquee Strip */}
            <div className="mb-20 overflow-hidden border-y border-[#24112e]/15 bg-white/30 py-3 backdrop-blur-sm">
              <div className="ticker-track font-mono text-xs font-medium tracking-[0.26em] text-[#24112e] uppercase">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-10 pr-10">
                    <span>SHUBHASHREE</span>
                    <span>✦</span>
                    <span>AVNEET</span>
                    <span>✦</span>
                    <span>MUSKAN</span>
                    <span>✦</span>
                    <span>TANVI</span>
                    <span>✦</span>
                    <span>THE HERAM · ISSUE 04</span>
                    <span>✦</span>
                    <span>35 CURATED FRAMES</span>
                    <span>✦</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Portfolios — Left Card + Right Orbital Art */}
            <section id="issue-roster" className="mx-auto max-w-6xl px-6 pb-24">
              <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-[#4a2d5a] uppercase">01 · Curated Spreads</p>
                  <h2 className="mt-1 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#24112e] sm:text-5xl">
                    Featured Portfolios
                  </h2>
                </div>

                <div className="inline-flex flex-wrap gap-1 rounded-full border border-[#24112e]/15 bg-white/55 p-1.5 backdrop-blur-md">
                  {['all', 'editorial', 'runway', 'couture'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`relative cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                        filter === tab ? 'text-[#ffcbf2]' : 'text-[#4a2d5a] hover:text-[#24112e]'
                      }`}
                    >
                      {filter === tab && (
                        <motion.span
                          layoutId="filterPill"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="absolute inset-0 z-0 rounded-full bg-[#24112e]"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-24">
                {filteredModels.map((model, idx) => (
                  <div
                    key={model.id}
                    className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-16"
                  >
                    <div className="mx-auto w-full max-w-[420px] lg:mx-0">
                      <ModelSpreadCard
                        model={model}
                        onBookModel={(m) => {
                          setSelectedTalent(m.id);
                          switchSubPage('campaigns');
                        }}
                      />
                    </div>

                    <motion.aside
                      initial={{ opacity: 0, x: 32 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex flex-col justify-center overflow-hidden rounded-[28px] border border-[#24112e]/12 bg-white/30 p-8 backdrop-blur-md sm:p-12"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 320"
                        className="pointer-events-none absolute -top-10 -right-10 h-64 w-64 text-[#24112e]/12 sm:h-80 sm:w-80"
                        fill="none"
                      >
                        <circle cx="160" cy="160" r="120" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
                        <circle cx="160" cy="160" r="84" stroke="currentColor" strokeWidth="0.9" />
                        <ellipse cx="160" cy="160" rx="145" ry="52" transform={`rotate(${idx % 2 === 0 ? -24 : 24} 160 160)`} stroke="currentColor" strokeWidth="0.9" />
                        <path d="M160 20v280M20 160h280" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
                        <circle cx="160" cy="40" r="3.5" fill="currentColor" />
                        <circle cx="244" cy="160" r="3.5" fill="currentColor" />
                      </svg>

                      <div className="relative z-10">
                        <div className="flex items-baseline gap-5">
                          <span className="font-['Bodoni_Moda',serif] text-7xl leading-none font-bold text-[#24112e]/15 sm:text-8xl">
                            {model.issue}
                          </span>
                          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#4a2d5a] uppercase">
                            {model.tag}
                          </span>
                        </div>

                        <h3 className="mt-4 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#16071c] sm:text-5xl">
                          {model.headline}
                        </h3>

                        <p className="mt-4 max-w-lg font-['Bodoni_Moda',serif] italic text-xl leading-relaxed text-[#24112e] sm:text-2xl">
                          “{model.quote}”
                        </p>

                        {/* Mini Contact-Sheet Strip + Palette Swatches */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-2.5">
                            {model.looks.slice(1, 4).map((src, thumbIdx) => (
                              <button
                                key={src}
                                type="button"
                                onClick={() =>
                                  setLightboxFrame({
                                    id: `${model.id}-peek-${thumbIdx}`,
                                    modelId: model.id,
                                    modelName: model.name,
                                    tag: model.tag,
                                    lookNum: thumbIdx + 2,
                                    total: model.looks.length,
                                    src
                                  })
                                }
                                className="aspect-[3/4] w-14 cursor-pointer overflow-hidden rounded-xl border border-white/75 bg-white shadow-md transition-transform hover:-translate-y-1 hover:scale-105"
                              >
                                <img src={src} alt="" className="h-full w-full object-cover object-[center_14%]" />
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 rounded-full border border-[#24112e]/12 bg-white/50 px-3 py-1.5">
                            <span className="h-3 w-3 rounded-full bg-[#ffcbf2] ring-1 ring-[#24112e]/20" />
                            <span className="h-3 w-3 rounded-full bg-[#e5b3fe] ring-1 ring-[#24112e]/20" />
                            <span className="h-3 w-3 rounded-full bg-[#c0fdff] ring-1 ring-[#24112e]/20" />
                            <span className="ml-1 font-mono text-[10px] tracking-[0.14em] text-[#4a2d5a]">
                              {model.city.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#24112e]/15 pt-6 font-mono text-xs tracking-[0.16em] text-[#4a2d5a]">
                          <button
                            type="button"
                            onClick={() => {
                              setArchiveFilter(model.id);
                              switchSubPage('lookbook');
                            }}
                            className="cursor-pointer font-semibold text-[#24112e] underline underline-offset-4 transition-colors hover:text-[#4a2d5a]"
                          >
                            VIEW {model.looks.length} FRAMES →
                          </button>
                          <span>·</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTalent(model.id);
                              switchSubPage('campaigns');
                            }}
                            className="cursor-pointer font-semibold text-[#24112e] underline underline-offset-4 transition-colors hover:text-[#4a2d5a]"
                          >
                            BOOK {model.name.toUpperCase()} →
                          </button>
                          <span>·</span>
                          <button
                            type="button"
                            onClick={() =>
                              toggleShortlist({
                                id: `${model.id}-card-1`,
                                modelId: model.id,
                                modelName: model.name,
                                lookNum: 1,
                                total: model.looks.length,
                                src: model.looks[0]
                              })
                            }
                            className="cursor-pointer font-semibold text-[#24112e] transition-colors hover:text-[#4a2d5a]"
                          >
                            {isShortlisted(`${model.id}-card-1`) ? '♥ SHORTLISTED' : '♡ SHORTLIST'}
                          </button>
                        </div>
                      </div>
                    </motion.aside>
                  </div>
                ))}
              </div>
            </section>

            <ScrollExperienceSection
              onExploreLookbook={() => {
                setArchiveFilter('all');
                switchSubPage('lookbook');
              }}
              onExploreCampaigns={() => switchSubPage('campaigns')}
              onOpenFrame={(frame) => setLightboxFrame(frame)}
              onBookMuse={(museId) => {
                setSelectedTalent(museId);
                switchSubPage('campaigns');
              }}
              onToggleShortlist={toggleShortlist}
              isShortlisted={isShortlisted}
            />
          </motion.div>
        )}

        {/* PAGE 2: LOOKBOOK ARCHIVE (All 35 Frames with Lightbox) */}
        {subPage === 'lookbook' && (
          <motion.div
            key="page-lookbook"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:py-20"
          >
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#24112e]/15 pb-8">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.24em] text-[#4a2d5a] uppercase">
                  Page 02 · Complete Visual Index
                </p>
                <h1 className="mt-3 font-['Bodoni_Moda',serif] text-4xl font-bold text-[#16071c] sm:text-6xl">
                  Lookbook <em className="italic">Archive</em>
                </h1>
              </div>

              <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#24112e]/15 bg-white/55 p-1.5 backdrop-blur-md">
                {[['all', 'All (35)'], ...MODELS.map((m) => [m.id, `${m.name} (${m.looks.length})`])].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setArchiveFilter(id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs tracking-[0.12em] uppercase transition-all ${
                      archiveFilter === id ? 'bg-[#24112e] font-semibold text-[#ffcbf2]' : 'text-[#4a2d5a] hover:text-[#24112e]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-7">
              {filteredArchive.map((frame, i) => (
                <motion.button
                  key={frame.id}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  onClick={() => setLightboxFrame(frame)}
                  className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border border-[#24112e]/15 bg-white/40 text-left shadow-lg"
                >
                  <img
                    src={frame.src}
                    alt={`${frame.modelName} Look ${frame.lookNum}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_14%] transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Save ${frame.modelName} Look ${frame.lookNum}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleShortlist(frame);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleShortlist(frame);
                      }
                    }}
                    className={`absolute top-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full border text-sm backdrop-blur-md transition-colors ${
                      isShortlisted(frame.id)
                        ? 'border-[#ffcbf2] bg-[#ffcbf2] text-[#16071c]'
                        : 'border-white/40 bg-[#16071c]/55 text-white hover:bg-[#16071c]/85'
                    }`}
                  >
                    {isShortlisted(frame.id) ? '♥' : '♡'}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(22,7,28,0.86))] px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="font-['Bodoni_Moda',serif] text-lg font-semibold text-[#fff5fb]">
                      {frame.modelName}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#ffcbf2]">
                      FRAME {String(frame.lookNum).padStart(2, '0')} / {String(frame.total).padStart(2, '0')}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* PAGE 3: CAMPAIGNS, PACKAGES & CASTING DESK */}
        {subPage === 'campaigns' && (
          <motion.div
            key="page-campaigns"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-20"
          >
            <div className="mb-14 border-b border-[#24112e]/15 pb-8">
              <p className="font-mono text-xs font-medium tracking-[0.24em] text-[#4a2d5a] uppercase">
                Page 03 · Representation &amp; Rates
              </p>
              <h1 className="mt-3 font-['Bodoni_Moda',serif] text-4xl font-bold text-[#16071c] sm:text-6xl">
                Campaign <em className="italic">Packages</em>
              </h1>
            </div>

            {/* 3 Interactive Package Cards */}
            <div className="mb-16 grid gap-7 md:grid-cols-3">
              {PACKAGES.map((pkg, idx) => {
                const active = selectedPackage === pkg.id;
                return (
                  <motion.article
                    key={pkg.id}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`cursor-pointer rounded-3xl border p-7 backdrop-blur-xl transition-all ${
                      active
                        ? 'border-[#24112e] bg-white/80 shadow-[0_24px_60px_rgba(36,17,46,0.2)]'
                        : 'border-[#24112e]/15 bg-white/45 hover:border-[#24112e]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs text-[#4a2d5a]">
                      <span>{pkg.code}</span>
                      <span>{pkg.duration}</span>
                    </div>
                    <h3 className="mt-4 font-['Bodoni_Moda',serif] text-2xl font-bold text-[#16071c]">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 font-['Bodoni_Moda',serif] text-3xl font-semibold text-[#4a2d5a]">
                      {pkg.price}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#24112e]">{pkg.desc}</p>
                    <ul className="mt-5 space-y-2 border-t border-[#24112e]/12 pt-4 font-mono text-[11px] text-[#4a2d5a]">
                      {pkg.perks.map((perk) => (
                        <li key={perk}>✦ {perk}</li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>

            {/* Booking Desk Form */}
            <div
              id="casting-desk"
              className="grid gap-12 rounded-[32px] border border-[#24112e]/15 p-8 shadow-[0_28px_75px_rgba(74,45,90,0.2)] backdrop-blur-xl sm:p-12 lg:grid-cols-[0.9fr_1.1fr]"
              style={{
                background: 'linear-gradient(155deg in oklab, rgba(255,250,255,0.84) 0%, rgba(216,187,255,0.6) 50%, rgba(192,253,255,0.7) 100%)'
              }}
            >
              <div className="flex flex-col justify-center">
                <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#4a2d5a] uppercase">
                  Casting Desk
                </p>
                <h2 className="mt-3 font-['Bodoni_Moda',serif] text-4xl font-semibold text-[#24112e] sm:text-5xl">
                  Book the <em className="italic">Cover</em>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4a2d5a]">
                  Direct editorial, runway, and luxury campaign bookings. Select your talent from THE HERAM and share your production brief.
                </p>
                <div className="mt-8 space-y-1 font-mono text-xs tracking-[0.16em] text-[#4a2d5a]">
                  <p>MUMBAI · NEW DELHI · MILAN</p>
                  <p>EDITORIAL@LETANUJS.COM</p>
                </div>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5 text-xs font-medium text-[#24112e]">
                    <span>Brand / Publication</span>
                    <input
                      name="brand"
                      type="text"
                      placeholder="Vogue / Atelier"
                      className="w-full rounded-xl border border-[#24112e]/20 bg-white/80 px-4 py-3 text-sm text-[#24112e] placeholder-[#6c527a] outline-none focus:border-[#24112e]"
                    />
                  </label>
                  <label className="block space-y-1.5 text-xs font-medium text-[#24112e]">
                    <span>Work Email</span>
                    <input
                      name="email"
                      type="email"
                      placeholder="casting@magazine.com"
                      className="w-full rounded-xl border border-[#24112e]/20 bg-white/80 px-4 py-3 text-sm text-[#24112e] placeholder-[#6c527a] outline-none focus:border-[#24112e]"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5 text-xs font-medium text-[#24112e]">
                    <span>Select Talent — THE HERAM</span>
                    <select
                      value={selectedTalent}
                      onChange={(e) => setSelectedTalent(e.target.value)}
                      className="w-full rounded-xl border border-[#24112e]/20 bg-white/85 px-4 py-3 text-sm text-[#24112e] outline-none focus:border-[#24112e]"
                    >
                      {MODELS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} — {m.tag}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1.5 text-xs font-medium text-[#24112e]">
                    <span>Package</span>
                    <select
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full rounded-xl border border-[#24112e]/20 bg-white/85 px-4 py-3 text-sm text-[#24112e] outline-none focus:border-[#24112e]"
                    >
                      {PACKAGES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} ({p.price})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block space-y-1.5 text-xs font-medium text-[#24112e]">
                  <span>Shoot / Campaign Brief</span>
                  <textarea
                    name="brief"
                    rows={3}
                    placeholder="Dates, location, and editorial direction..."
                    className="w-full rounded-xl border border-[#24112e]/20 bg-white/80 px-4 py-3 text-sm text-[#24112e] placeholder-[#6c527a] outline-none focus:border-[#24112e]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#24112e] py-3.5 font-['Plus_Jakarta_Sans',sans-serif] text-sm font-semibold tracking-[0.12em] text-[#ffcbf2] uppercase transition-all hover:bg-[#4a2d5a]"
                >
                  Submit Editorial Inquiry
                </button>

                {bookingStatus && (
                  <p className="font-mono text-xs font-medium text-[#24112e]" role="status">
                    {bookingStatus}
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-[#ffcbf2]/15 bg-[#120517] text-[#fff5fb]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.1fr_0.9fr_1.1fr]">
          <div>
            <p className="font-['Bodoni_Moda',serif] text-2xl font-bold text-[#fff5fb]">Le TANUJ&apos;S</p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#d9c3e5]">
              THE HERAM · Issue 04 Digital Talent Salon. Curated editorial portfolios, couture lookbooks, and private bookings.
            </p>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs tracking-[0.16em] text-[#fff5fb] uppercase">
            <p className="mb-1 text-[10px] text-[#ffcbf2]">Navigation</p>
            <button type="button" onClick={() => switchSubPage('editorial')} className="cursor-pointer text-left transition-colors hover:text-[#ffcbf2]">
              Editorial
            </button>
            <button type="button" onClick={() => switchSubPage('lookbook')} className="cursor-pointer text-left transition-colors hover:text-[#ffcbf2]">
              Lookbook (35)
            </button>
            <button type="button" onClick={() => switchSubPage('campaigns')} className="cursor-pointer text-left transition-colors hover:text-[#ffcbf2]">
              Campaigns &amp; Booking
            </button>
            {onBackToCover && (
              <button type="button" onClick={onBackToCover} className="cursor-pointer text-left transition-colors hover:text-[#ffcbf2]">
                Back to Cover
              </button>
            )}
          </div>

          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#ffcbf2] uppercase">
              VIP Casting Dispatch
            </p>
            <p className="mt-1.5 text-xs text-[#d9c3e5]">
              Receive private lookbook drops &amp; season availability alerts.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!vipEmail.trim()) return;
                setVipJoined(true);
                setVipEmail('');
              }}
              className="mt-3 flex gap-2"
            >
              <input
                type="email"
                value={vipEmail}
                onChange={(e) => {
                  setVipEmail(e.target.value);
                  if (vipJoined) setVipJoined(false);
                }}
                placeholder="atelier@domain.com"
                className="w-full rounded-full border border-[#ffcbf2]/25 bg-white/10 px-4 py-2 font-mono text-xs text-[#fff5fb] placeholder-[#b99fc9] outline-none focus:border-[#ffcbf2]"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-full bg-[#ffcbf2] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#16071c] uppercase transition-colors hover:bg-white"
              >
                {vipJoined ? 'Joined ✓' : 'Join'}
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-[#ffcbf2]/10 py-4 text-center font-mono text-[11px] tracking-[0.18em] text-[#b99fc9]">
          Le TANUJ&apos;S · ISSUE 04 · THE HERAM · ALL RIGHTS RESERVED
        </div>
      </footer>

      {/* Floating Shortlist Pill */}
      <button
        type="button"
        onClick={() => setShortlistOpen(true)}
        className="fixed bottom-6 left-6 z-40 cursor-pointer rounded-full border border-[#24112e]/25 bg-white/80 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#16071c] shadow-xl backdrop-blur-md transition-transform hover:scale-105"
      >
        ♥ SHORTLIST ({shortlist.length})
      </button>

      {/* Slide-Over Shortlist Drawer */}
      <AnimatePresence>
        {shortlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShortlistOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-[#16071c]/55 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l border-[#24112e]/20 bg-[#fff5fb] p-6 text-[#16071c] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#24112e]/15 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#4a2d5a] uppercase">Curated Selection</p>
                  <h3 className="font-['Bodoni_Moda',serif] text-2xl font-semibold">
                    Your Shortlist ({shortlist.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShortlistOpen(false)}
                  className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[#24112e]/20 text-sm hover:bg-[#24112e] hover:text-[#ffcbf2]"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
                {shortlist.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-[#24112e]/20 p-6 text-center text-sm text-[#4a2d5a]">
                    Tap ♥ on any look in Featured Portfolios, Closer Perspective, or Lookbook to save muses here.
                  </p>
                ) : (
                  shortlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-[#24112e]/15 bg-white/80 p-3 shadow-sm"
                    >
                      <img
                        src={item.src}
                        alt={item.modelName}
                        className="h-16 w-14 rounded-xl object-cover object-[center_14%]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-['Bodoni_Moda',serif] text-lg font-semibold">{item.modelName}</p>
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#4a2d5a] uppercase">
                          Frame {String(item.lookNum).padStart(2, '0')} / {String(item.total).padStart(2, '0')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTalent(item.modelId);
                          setShortlistOpen(false);
                          switchSubPage('campaigns');
                        }}
                        className="cursor-pointer rounded-full bg-[#24112e] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ffcbf2] uppercase"
                      >
                        Book
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${item.modelName}`}
                        onClick={() => toggleShortlist(item)}
                        className="cursor-pointer px-1 text-xs text-[#4a2d5a] hover:text-[#16071c]"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Scroll-to-Top Pill */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed right-6 bottom-6 z-40 cursor-pointer rounded-full border border-[#24112e]/25 bg-[#24112e] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#ffcbf2] shadow-xl transition-transform hover:scale-105"
          >
            TOP ↑
          </motion.button>
        )}
      </AnimatePresence>

      {/* Lookbook Lightbox Modal */}
      <AnimatePresence>
        {lightboxFrame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxFrame(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-[#16071c]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md overflow-hidden rounded-3xl border border-[#ffcbf2]/30 bg-[#16071c] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxFrame(null)}
                className="absolute top-3 right-3 z-10 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-[#ffcbf2] hover:text-[#16071c]"
              >
                ✕
              </button>
              <img
                src={lightboxFrame.src}
                alt={`${lightboxFrame.modelName} Look ${lightboxFrame.lookNum}`}
                className="aspect-[3/4] w-full object-cover object-[center_14%]"
              />
              <div className="flex items-center justify-between px-5 py-4 text-[#fff5fb]">
                <div>
                  <p className="font-['Bodoni_Moda',serif] text-2xl font-semibold">{lightboxFrame.modelName}</p>
                  <p className="font-mono text-[11px] text-[#ffcbf2]">
                    FRAME {String(lightboxFrame.lookNum).padStart(2, '0')} / {String(lightboxFrame.total).padStart(2, '0')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(lightboxFrame)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                      isShortlisted(lightboxFrame.id)
                        ? 'border-[#ffcbf2] bg-[#ffcbf2] text-[#16071c]'
                        : 'border-white/30 text-[#fff5fb] hover:border-[#ffcbf2]'
                    }`}
                  >
                    {isShortlisted(lightboxFrame.id) ? '♥ Saved' : '♡ Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTalent(lightboxFrame.modelId);
                      setLightboxFrame(null);
                      switchSubPage('campaigns');
                    }}
                    className="cursor-pointer rounded-full bg-[#ffcbf2] px-4 py-2 font-mono text-xs font-semibold text-[#16071c]"
                  >
                    BOOK →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
