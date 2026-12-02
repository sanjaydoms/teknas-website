import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ onOpenEnquiry }) {
  return (
    <section
      id="hero"
      className="relative w-full teknas-paper-bg text-[#050505] px-6 sm:px-10 overflow-hidden"
    >
      {/* PURE 100VH HERO STAGE: Massive Red Stamped Editorial Typography Behind Tilted Bottle */}
      <div className="relative z-10 min-h-[66vh] sm:min-h-screen w-full mx-auto flex flex-col items-center justify-start sm:justify-center pt-28 sm:pt-20 pb-4 sm:pb-12 text-center select-none pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-[11px] sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#050505] mb-3"
        >
          TEKNAS PRESENTS
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[15vw] sm:text-[14vw] lg:text-[13vw] xl:text-[13.5rem] leading-[0.84] tracking-tighter uppercase text-[#E50916]"
        >
          TURPENTINE
          <br />
          OIL
        </motion.h1>
      </div>

      {/* BELOW-THE-FOLD STORY & SPEC ROW: Revealed on scroll as bottle straightens in center */}
      <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pt-2 sm:pt-12 pb-14 sm:pb-24">
        {/* LEFT EDITORIAL STORY */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="lg:col-span-4 space-y-4"
        >
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#E50916] block">
            For a better built
          </span>
          <h2 className="font-display text-4xl sm:text-5xl leading-[0.95] uppercase text-[#050505]">
            THE RIGHT
            <br />
            SOLVENT.
          </h2>
          <p className="text-base text-[#1A1A1A] leading-relaxed max-w-sm">
            A versatile paint thinner and cleaning solvent designed for compatible oil-based
            painting and cleaning applications. Engineered for a cleaner, smoother finish.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenEnquiry && onOpenEnquiry('500ml')}
              className="px-6 py-3.5 bg-[#050505] hover:bg-[#E50916] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              ENQUIRE NOW
            </button>
          </div>
        </motion.div>

        {/* CENTER SPACER FOR BOTTLE */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* RIGHT BORDERED SPEC CARD (Like ABV / IBU / OG card in video) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="lg:col-span-4 bg-white/95 backdrop-blur-sm border border-[#050505]/25 p-5 sm:p-7 divide-y divide-black/15 shadow-sm"
        >
          <div className="pb-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-start sm:items-center">
            <div className="sm:col-span-5">
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050505]/75 block">
                PACKAGING
              </span>
              <span className="font-heading text-2xl sm:text-3xl font-bold text-[#050505]">
                4 SIZES
              </span>
            </div>
            <p className="sm:col-span-7 text-xs sm:text-sm text-[#1F1F1F] leading-relaxed">
              Available in 200ML, 500ML, and 1L bottles, plus a 5L contractor jug.
            </p>
          </div>

          <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-start sm:items-center">
            <div className="sm:col-span-5">
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050505]/75 block">
                APPLICATION
              </span>
              <span className="font-heading text-2xl sm:text-3xl font-bold text-[#E50916]">
                THINNER
              </span>
            </div>
            <p className="sm:col-span-7 text-xs sm:text-sm text-[#1F1F1F] leading-relaxed">
              Adjusts the viscosity of compatible oil-based paints for smooth brushing.
            </p>
          </div>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-start sm:items-center">
            <div className="sm:col-span-5">
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050505]/75 block">
                MAINTENANCE
              </span>
              <span className="font-heading text-2xl sm:text-3xl font-bold text-[#050505]">
                SOLVENT
              </span>
            </div>
            <p className="sm:col-span-7 text-xs sm:text-sm text-[#1F1F1F] leading-relaxed">
              Helps remove paint residue from brushes and compatible tools.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
