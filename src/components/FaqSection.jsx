import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/teknasData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative z-20 teknas-paper-bg text-[#050505] py-20 sm:py-28 px-6 sm:px-10 border-t border-black/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-14 space-y-3">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#E50916] block">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-[#050505]">
            COMMON <span className="text-[#E50916]">QUESTIONS.</span>
          </h2>
        </div>

        <div className="divide-y divide-black/15 border-y border-black/15">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span
                    className={`font-heading text-base sm:text-lg font-bold transition-colors ${
                      isOpen ? 'text-[#E50916]' : 'text-[#050505] group-hover:text-[#E50916]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 shrink-0 rounded-sm border flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-[#E50916] border-[#E50916] text-white'
                        : 'border-black/20 text-[#050505] group-hover:border-[#E50916]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm sm:text-base text-[#222222] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
