import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCT_SIZES } from '../data/teknasData';

export default function ProductsPage({ onSelectDetail, onOpenEnquiry }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      {/* PRODUCTS HERO */}
      <section className="relative w-full bg-[#050505] text-white pt-40 pb-24 sm:pt-48 sm:pb-32 px-6 sm:px-10 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1800&q=85"
          alt="TEKNAS Turpentine Oil Product Range"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45 scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.75) 55%, rgba(101,0,8,0.55) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl space-y-5"
          >
            <span className="inline-block font-heading text-xs font-bold uppercase tracking-[0.26em] text-[#E50916]">
              TEKNAS PRODUCT LINEUP
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9]">
              TURPENTINE OIL
              <br />
              <span className="text-[#E50916]">PACKAGING.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#E5E5E5] leading-relaxed max-w-2xl">
              Explore all four TEKNAS Turpentine Oil packaging sizes engineered for compatible
              oil-based paint thinning, brush cleaning, and tool maintenance.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="h-[3px] w-full bg-[#E50916]" />

      {/* PRODUCT GRID */}
      <section className="relative teknas-paper-bg text-[#050505] py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Product Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCT_SIZES.map((product) => (
              <article
                key={product.id}
                className="group bg-white border border-black/10 hover:border-[#E50916] rounded-sm overflow-hidden shadow-sm transition-all flex flex-col sm:flex-row"
              >
                {/* Bottle Stage */}
                <button
                  type="button"
                  onClick={() => onSelectDetail(product.id)}
                  className="sm:w-5/12 bg-[#F7F6F3] p-8 flex items-center justify-center relative cursor-pointer overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-56 sm:h-64 w-auto object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[10px_18px_22px_rgba(0,0,0,0.2)]"
                  />
                  <span className="absolute top-4 left-4 bg-[#050505] text-white font-heading text-[11px] font-bold tracking-[0.18em] px-3 py-1 rounded-[2px]">
                    {product.label}
                  </span>
                </button>

                {/* Product Summary */}
                <div className="sm:w-7/12 p-7 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50916] block">
                      {product.tagline}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#050505] leading-tight">
                      {product.name}
                    </h2>
                    <p className="text-sm text-[#333333] leading-relaxed">{product.description}</p>

                    <ul className="pt-2 space-y-1.5">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#1F1F1F]">
                          <Check className="w-3.5 h-3.5 text-[#E50916] mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-black/10">
                    <button
                      type="button"
                      onClick={() => onSelectDetail(product.id)}
                      className="px-5 py-3 bg-[#050505] hover:bg-[#E50916] text-white font-heading text-xs font-bold uppercase tracking-[0.16em] rounded-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      VIEW DETAILS
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(product.id)}
                      className="px-5 py-3 border border-black/20 hover:border-[#E50916] text-[#050505] font-heading text-xs font-bold uppercase tracking-[0.16em] rounded-sm transition-colors cursor-pointer"
                    >
                      ENQUIRE
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON MATRIX (DARK SECTION) */}
      <section className="bg-[#0B0B0B] text-white py-20 px-6 sm:px-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 space-y-2">
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916]">
              PACKAGING GUIDE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase">
              COMPARE <span className="text-[#E50916]">SIZES.</span>
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/10 rounded-sm">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#050505] font-heading text-xs uppercase tracking-[0.18em] text-[#A6A6A6]">
                  <th className="py-4 px-5">Volume</th>
                  <th className="py-4 px-5">Pack Type</th>
                  <th className="py-4 px-5">Container</th>
                  <th className="py-4 px-5">Ideal For</th>
                  <th className="py-4 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PRODUCT_SIZES.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-5 font-heading font-bold text-[#E50916]">
                      {item.label}
                    </td>
                    <td className="py-4 px-5 font-medium text-white">{item.tagline}</td>
                    <td className="py-4 px-5 text-[#D4D4D4]">{item.container}</td>
                    <td className="py-4 px-5 text-[#D4D4D4]">{item.idealFor}</td>
                    <td className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectDetail(item.id)}
                        className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white hover:text-[#E50916] cursor-pointer"
                      >
                        Inspect →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
