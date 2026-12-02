import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function UsesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.splash-card', {
        scale: 0.85,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="uses"
      ref={sectionRef}
      className="relative z-10 teknas-paper-bg text-[#050505] py-14 sm:py-32 px-6 sm:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E50916] block">
            ONE PRODUCT. MULTIPLE POSSIBILITIES.
          </span>
        </div>

        {/* 3 Organic Paint Splashes Surrounding the Centered Traveling Bottle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative min-h-[480px]">
          {/* LEFT COLUMN: 2 Red/Crimson Paint Splashes */}
          <div className="lg:col-span-4 space-y-8 sm:space-y-12 relative z-20">
            {/* Splash 01: TEKNAS Red */}
            <div className="splash-card relative px-8 py-9 sm:px-12 sm:py-12 lg:px-14 lg:py-14 text-white">
              <svg
                viewBox="0 0 320 240"
                className="absolute inset-0 w-full h-full -z-10 drop-shadow-[0_14px_24px_rgba(229,9,22,0.22)]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M22,26 C88,4 188,14 274,10 C310,8 318,48 312,110 C306,166 314,218 264,226 C198,236 106,222 38,228 C6,230 2,178 8,122 C14,72 -4,36 22,26 Z"
                  fill="#E50916"
                />
              </svg>
              <span className="font-heading text-xs font-bold tracking-[0.2em] uppercase text-white/90 block">
                CONSISTENCY
              </span>
              <h3 className="font-display text-xl sm:text-2xl uppercase mt-1.5">PAINT THINNING</h3>
              <p className="text-sm text-white leading-relaxed mt-2">
                Helps adjust the consistency of compatible oil-based paints for smooth application.
              </p>
            </div>

            {/* Splash 02: Deep Crimson */}
            <div className="splash-card relative px-8 py-9 sm:px-12 sm:py-12 lg:px-14 lg:py-14 text-white lg:translate-x-8">
              <svg
                viewBox="0 0 320 240"
                className="absolute inset-0 w-full h-full -z-10 drop-shadow-[0_14px_24px_rgba(101,0,8,0.28)]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M26,20 C94,8 202,4 280,22 C316,30 318,104 304,168 C292,222 216,232 132,226 C64,220 14,224 8,164 C2,106 4,26 26,20 Z"
                  fill="#650008"
                />
              </svg>
              <span className="font-heading text-xs font-bold tracking-[0.2em] uppercase text-white/85 block">
                RESTORATION
              </span>
              <h3 className="font-display text-xl sm:text-2xl uppercase mt-1.5">BRUSH CLEANING</h3>
              <p className="text-sm text-white/95 leading-relaxed mt-2">
                Helps remove suitable paint residue from brushes and keeps bristles conditioned.
              </p>
            </div>
          </div>

          {/* CENTER COLUMN: Traveling Bottle passes right here */}
          <div className="hidden lg:block lg:col-span-4 h-96" />

          {/* RIGHT COLUMN: Black Paint Splash */}
          <div className="lg:col-span-4 relative z-20">
            <div className="splash-card relative px-8 py-9 sm:px-12 sm:py-12 lg:px-14 lg:py-14 text-white">
              <svg
                viewBox="0 0 320 240"
                className="absolute inset-0 w-full h-full -z-10 drop-shadow-[0_18px_28px_rgba(0,0,0,0.28)]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M28,16 C104,2 218,8 286,26 C318,34 318,118 302,182 C288,234 198,236 108,230 C38,226 6,210 8,142 C10,82 2,22 28,16 Z"
                  fill="#050505"
                />
              </svg>
              <span className="font-heading text-xs font-bold tracking-[0.2em] uppercase text-[#E50916] block">
                LONGEVITY &amp; PREP
              </span>
              <h3 className="font-display text-xl sm:text-2xl uppercase mt-1.5 leading-tight">
                TOOL MAINTENANCE &amp; SURFACE PREP
              </h3>
              <p className="text-sm text-[#E5E5E5] leading-relaxed mt-2">
                Supports cleaning of compatible painting equipment and appropriate surface
                preparation tasks, subject to compatibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
