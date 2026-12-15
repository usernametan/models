import { useRef, useState } from 'react';

export default function FlowingMenu({
  items = [],
  speed = 45,
  textColor = '#16071c',
  bgColor = 'transparent',
  marqueeBgColor = '#16071c',
  marqueeTextColor = '#ffcbf2',
  onSelectItem
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handlePointerMove = (e, idx) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({ x: relX * 28, y: relY * 10 });
    if (hoveredIdx !== idx) setHoveredIdx(idx);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-y border-[#16071c]/18"
      style={{ background: bgColor }}
    >
      <style>{`
        @keyframes fmMarquee {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .fm-track {
          display: flex;
          width: max-content;
          animation: fmMarquee var(--fm-speed, 22s) linear infinite;
          will-change: transform;
        }
      `}</style>

      <div className="divide-y divide-[#16071c]/15">
        {items.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          const gallery = item.images && item.images.length ? item.images : [item.image];

          return (
            <div
              key={item.id || item.text}
              role="button"
              tabIndex={0}
              onPointerEnter={(e) => handlePointerMove(e, idx)}
              onPointerMove={(e) => handlePointerMove(e, idx)}
              onPointerLeave={() => {
                setHoveredIdx(null);
                setCursorOffset({ x: 0, y: 0 });
              }}
              onClick={() => onSelectItem?.(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectItem?.(item);
                }
              }}
              className="relative flex h-24 w-full cursor-pointer items-center justify-between overflow-hidden px-6 transition-colors duration-300 sm:h-28 sm:px-14 lg:px-24"
            >
              {/* Resting Model Name Strip */}
              <div
                className="relative z-10 flex w-full items-center justify-between transition-all duration-300 ease-out"
                style={{
                  color: textColor,
                  opacity: isHovered ? 0.15 : 1,
                  transform: isHovered
                    ? `translate3d(${cursorOffset.x * 0.35}px, ${cursorOffset.y * 0.2}px, 0)`
                    : 'translate3d(0, 0, 0)'
                }}
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-mono text-xs tracking-[0.22em] opacity-65">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-['Bodoni_Moda',serif] text-3xl font-semibold tracking-tight sm:text-5xl">
                    {item.text}
                  </span>
                  {item.city && (
                    <span className="hidden font-mono text-[11px] tracking-[0.22em] uppercase opacity-55 md:inline">
                      · {item.city}
                    </span>
                  )}
                </div>
                <span className="hidden font-mono text-xs tracking-[0.2em] uppercase opacity-75 sm:inline">
                  {item.subtitle || 'View Lookbook →'}
                </span>
              </div>

              {/* Hover Full-Width Flowing Photo Strip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex items-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  backgroundColor: marqueeBgColor,
                  color: marqueeTextColor,
                  opacity: isHovered ? 1 : 0,
                  clipPath: isHovered ? 'inset(0% 0% 0% 0%)' : 'inset(50% 0% 50% 0%)'
                }}
              >
                <div
                  className="fm-track items-center gap-6 sm:gap-8"
                  style={{ '--fm-speed': `${Math.max(12, 82 - speed)}s` }}
                >
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex items-center gap-6 pr-6 sm:gap-8 sm:pr-8">
                      {gallery.map((imgSrc, imgIdx) => (
                        <div key={`${dup}-${imgIdx}`} className="flex items-center gap-6 sm:gap-8">
                          <span className="font-['Bodoni_Moda',serif] italic text-3xl font-semibold tracking-[0.06em] uppercase sm:text-4xl">
                            {item.text}
                          </span>
                          <div className="h-16 w-28 overflow-hidden rounded-xl border border-white/25 shadow-lg sm:h-20 sm:w-36">
                            <img
                              src={imgSrc}
                              alt=""
                              className="h-full w-full object-cover object-[center_16%]"
                              draggable={false}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
