import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FinalCTASection({ onOpenEnquiry }) {
  return (
    <section
      id="contact"
      className="relative z-20 w-full teknas-paper-bg py-8 sm:py-12 overflow-hidden"
    >
      {/* Top Rough Rolled-Paint Edge */}
      <div className="w-full overflow-hidden leading-none select-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block w-full h-10 sm:h-14">
          <path
            d="M0,70 L0,44 C35,38 52,20 84,26 C112,31 124,48 156,42 C188,36 206,16 242,22 C276,28 294,46 332,38 C368,30 388,12 426,20 C464,28 482,46 520,38 C556,30 578,10 618,18 C658,26 674,44 714,36 C754,28 776,12 814,20 C852,28 874,46 912,36 C950,26 972,10 1012,18 C1052,26 1072,44 1112,34 C1152,24 1174,10 1214,20 C1252,30 1276,42 1316,32 C1354,22 1390,14 1440,24 L1440,70 Z"
            fill="#E50916"
          />
        </svg>
      </div>

      {/* Main Rolled-Paint Red Band */}
      <div className="relative bg-[#E50916] text-white py-14 sm:py-20 px-6 sm:px-10">
        {/* Subtle crimson depth gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 50%, rgba(101,0,8,0.45) 0%, transparent 55%), radial-gradient(circle at 88% 35%, rgba(101,0,8,0.5) 0%, transparent 50%)',
          }}
        />

        {/* Decorative Paint Roller in Top-Right Corner */}
        <svg
          viewBox="0 0 180 180"
          className="hidden md:block pointer-events-none absolute -top-10 right-6 lg:right-14 w-36 h-36 lg:w-44 lg:h-44 drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)]"
          fill="none"
          aria-hidden="true"
        >
          <g transform="rotate(38 90 90)">
            {/* Roller Cylinder */}
            <rect x="28" y="34" width="94" height="36" rx="10" fill="#FFFFFF" />
            <rect x="34" y="38" width="82" height="12" rx="6" fill="#E50916" opacity="0.22" />
            {/* Metal Frame Arm */}
            <path
              d="M122 52 H138 C144 52 148 56 148 62 V84 C148 90 144 94 138 94 H94 C88 94 84 98 84 104 V114"
              stroke="#D4D4D4"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Black Handle */}
            <rect x="72" y="112" width="24" height="54" rx="8" fill="#050505" />
            <rect x="76" y="120" width="5" height="38" rx="2.5" fill="#333333" />
          </g>
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* LEFT: Circular Framed Product & Craft Showcase */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full border-4 border-white bg-[#050505] shadow-[0_20px_50px_rgba(0,0,0,0.35)] overflow-hidden flex items-center justify-center p-4">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  background:
                    'radial-gradient(circle, rgba(229,9,22,0.45) 0%, rgba(5,5,5,0.95) 75%)',
                }}
              />
              <img
                src="/assets/teknas-500ml.webp"
                alt="TEKNAS Turpentine Oil 500ML"
                loading="lazy"
                className="relative z-10 h-44 sm:h-48 w-auto object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.7)]"
              />
            </div>
          </div>

          {/* RIGHT: Exact TEKNAS Content & CTAs */}
          <div className="md:col-span-8 space-y-5 text-left">
            <span className="inline-block font-heading text-xs font-bold uppercase tracking-[0.22em] text-white/90">
              TEKNAS TURPENTINE OIL · FOR A BETTER BUILT
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.94] text-white">
              THE RIGHT SOLVENT.
              <br />
              <span className="text-[#050505]">THE BETTER FINISH.</span>
            </h2>

            <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-xl">
              Explore TEKNAS Turpentine Oil for your compatible painting and cleaning requirements.
              Available in 200ML, 500ML, 1L, and 5L packaging.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry('500ml')}
                className="w-full sm:w-auto px-8 py-4 bg-[#050505] hover:bg-white hover:text-[#050505] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-sm shadow-xl inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                ENQUIRE NOW
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry('5l')}
                className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white hover:text-[#050505] border-2 border-white text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-sm transition-colors text-center cursor-pointer"
              >
                CONTACT TEKNAS
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Rough Rolled-Paint Edge */}
      <div className="w-full overflow-hidden leading-none select-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block w-full h-10 sm:h-14">
          <path
            d="M0,0 L1440,0 L1440,26 C1390,34 1354,48 1316,38 C1276,28 1252,44 1214,50 C1174,56 1152,32 1112,38 C1072,44 1052,26 1012,36 C972,46 950,58 912,48 C874,38 852,22 814,32 C776,42 754,54 714,44 C674,34 658,20 618,30 C578,40 556,56 520,46 C482,36 464,22 426,32 C388,42 368,54 332,44 C294,34 276,22 242,32 C206,42 188,54 156,44 C124,34 112,24 84,32 C52,40 35,30 0,24 Z"
            fill="#E50916"
          />
        </svg>
      </div>
    </section>
  );
}
