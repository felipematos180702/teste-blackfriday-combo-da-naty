import React, { useEffect, useRef, useState } from 'react';
import { TICKER_ITEMS } from '../data/landingData';

export const InfiniteTicker: React.FC = () => {
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const [setWidth, setSetWidth] = useState<number>(0);

  useEffect(() => {
    const updateWidth = () => {
      if (firstSetRef.current) {
        const width = firstSetRef.current.getBoundingClientRect().width;
        if (width > 0) {
          setSetWidth(Math.ceil(width));
        }
      }
    };

    updateWidth();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && firstSetRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateWidth();
      });
      resizeObserver.observe(firstSetRef.current);
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      (document as Document & { fonts: FontFaceSet }).fonts.ready
        .then(() => {
          updateWidth();
        })
        .catch(() => {});
    }

    window.addEventListener('resize', updateWidth);
    return () => {
      window.removeEventListener('resize', updateWidth);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);

  return (
    <div
      className="sticky top-0 w-full h-14 sm:h-16 md:h-18 flex items-center overflow-hidden bg-gradient-to-r from-pink-600 via-rose-600 to-pink-600 text-white border-b-2 border-pink-500/40 z-50 shadow-xl shadow-pink-950/30 select-none"
      style={
        setWidth > 0
          ? ({ '--ticker-shift': `-${setWidth}px` } as React.CSSProperties)
          : undefined
      }
    >
      <div className="flex whitespace-nowrap items-center">
        {[0, 1, 2].map((setIndex) => (
          <div
            key={setIndex}
            ref={setIndex === 0 ? firstSetRef : undefined}
            aria-hidden={setIndex > 0 ? 'true' : undefined}
            className="flex items-center shrink-0"
          >
            {TICKER_ITEMS.map((item, idx) => (
              <div
                key={`${setIndex}-${idx}`}
                className={`flex items-center gap-4 sm:gap-6 pr-8 sm:pr-10 shrink-0 ${
                  setWidth > 0 ? 'animate-ticker-item' : ''
                }`}
              >
                <span className="font-dream-orphans font-black tracking-wide text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] uppercase text-black leading-none">
                  {item}
                </span>
                <span className="text-black/80 font-black text-xl sm:text-2xl md:text-3xl leading-none">
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
