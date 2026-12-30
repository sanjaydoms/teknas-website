import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Flame, EyeOff, HardHat, Lock, AlertTriangle, FileText, X } from 'lucide-react';
import { SAFETY_GUIDELINES } from '../data/teknasData';
import { useOverlay } from '../useOverlay';

const ICON_MAP = {
  Wind,
  Flame,
  EyeOff,
  HardHat,
  Lock,
  AlertTriangle,
};

export default function SafetySection() {
  const [infoOpen, setInfoOpen] = useState(false);
  const panelRef = useOverlay(infoOpen, () => setInfoOpen(false));

  return (
    <section
      id="safety"
      className="relative z-20 bg-[#0B0B0B] text-white py-24 sm:py-28 px-6 sm:px-10 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <span className="font-heading text-[11px] uppercase tracking-[0.26em] text-[#E50916] font-semibold block">
              SAFETY &amp; STORAGE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95]">
              HANDLE WITH CARE.
              <br />
              <span className="text-[#E50916]">STORE RESPONSIBLY.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            className="self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-3 border border-white/20 hover:border-[#E50916] text-xs font-heading uppercase tracking-[0.18em] text-white rounded-sm transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#E50916]" />
            Product Safety Information
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SAFETY_GUIDELINES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-6 bg-[#050505] border border-white/10 rounded-sm hover:border-[#E50916]/40 transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-sm bg-[#E50916]/10 border border-[#E50916]/30 flex items-center justify-center">
                  {Icon && <Icon className="w-5 h-5 text-[#E50916] stroke-[1.6]" />}
                </div>
                <p className="text-sm sm:text-base text-[#F1F1F1] leading-relaxed pt-1">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Safety Information Drawer/Modal */}
      <AnimatePresence>
        {infoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInfoOpen(false)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Safety and handling summary"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#0B0B0B] border border-white/15 rounded-sm p-6 sm:p-8 relative outline-none"
            >
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                aria-label="Close safety information"
                className="absolute top-5 right-5 p-2 border border-white/10 rounded-sm text-[#A6A6A6] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="font-heading text-[11px] uppercase tracking-[0.24em] text-[#E50916]">
                TEKNAS TURPENTINE OIL
              </span>
              <h3 className="font-display text-2xl uppercase text-white mt-1">
                SAFETY &amp; HANDLING SUMMARY
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#F1F1F1]">
                {SAFETY_GUIDELINES.map((g, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50916] mt-2 shrink-0" />
                    <span>{g.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-[#A6A6A6] leading-relaxed border-t border-white/10 pt-4">
                Always consult the product label and your paint manufacturer&apos;s compatibility
                instructions prior to application.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
