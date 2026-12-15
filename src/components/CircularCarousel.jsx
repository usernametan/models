import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export default function CircularCarousel({
  items = [],
  preset = 'cylinder',
  intro = 'rise',
  cardWidth = 180,
  aspectRatio = 0.76,
  speed = 14,
  captions = false,
  active = true
}) {
  const ringRef = useRef(null);
  const angleRef = useRef(0);
  const rafRef = useRef(null);
  const lastTsRef = useRef(null);

  const count = Math.max(1, items.length);
  const stepDeg = 360 / count;
  const radius = 320;

  const cardHeight = Math.round(cardWidth / aspectRatio);

  useEffect(() => {
    if (!active) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
      return undefined;
    }

    const animate = (ts) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(0.05, Math.max(0, ts - lastTsRef.current) / 1000);
      lastTsRef.current = ts;

      angleRef.current = (angleRef.current - speed * dt) % 360;
      if (ringRef.current) {
        const tiltX = preset === 'cylinder' ? -5 : 0;
        ringRef.current.style.transform = `translateZ(${-Math.round(radius * 0.42)}px) rotateX(${tiltX}deg) rotateY(${angleRef.current.toFixed(3)}deg)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [active, speed, radius, preset]);

  return (
    <motion.div
      initial={intro === 'rise' ? { opacity: 0, y: 34, scale: 0.92 } : { opacity: 0 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={intro === 'rise' ? { opacity: 0, y: 20, scale: 0.94 } : { opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-visible"
      style={{ perspective: '1300px', perspectiveOrigin: '50% 50%' }}
    >
      <div
        ref={ringRef}
        className="relative will-change-transform"
        style={{
          width: `${cardWidth}px`,
          height: `${cardHeight}px`,
          transformStyle: 'preserve-3d',
          transform: `translateZ(${-Math.round(radius * 0.42)}px) rotateX(-5deg) rotateY(0deg)`
        }}
      >
        {items.map((item, idx) => {
          const deg = idx * stepDeg;
          return (
            <div
              key={`${item.src}-${idx}`}
              className="absolute inset-0 overflow-hidden rounded-2xl border border-white/40 bg-[#16071c] shadow-[0_24px_60px_rgba(22,7,28,0.55)]"
              style={{
                transform: `rotateY(${deg}deg) translateZ(${radius}px)`,
                backfaceVisibility: 'visible'
              }}
            >
              <img
                src={item.src}
                alt={item.alt || ''}
                draggable={false}
                className="h-full w-full object-cover object-[center_14%]"
              />
              {captions && (item.title || item.subtitle) && (
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(22,7,28,0.88))] px-3 py-2.5 text-left">
                  {item.title && (
                    <p className="font-['Bodoni_Moda',serif] text-sm font-semibold text-[#fff5fb]">
                      {item.title}
                    </p>
                  )}
                  {item.subtitle && (
                    <p className="font-mono text-[9px] tracking-[0.16em] text-[#ffcbf2] uppercase">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
