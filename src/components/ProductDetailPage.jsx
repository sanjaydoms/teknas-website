import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  ShieldAlert,
  ArrowRight,
  ShoppingCart,
  Zap,
  Plus,
  Minus,
} from 'lucide-react';
import {
  PRODUCT_SIZES,
  PRODUCT_USES,
  HOW_TO_USE_STEPS,
  SAFETY_GUIDELINES,
} from '../data/teknasData';

const BULK_PRESETS = [6, 12, 24];

const PHOTO_ANGLES = [
  {
    id: 'front',
    label: 'Front',
    mainTransform: 'perspective(900px) rotateY(0deg) rotateZ(0deg) scale(1)',
    thumbTransform: 'perspective(500px) rotateY(0deg) scale(1)',
  },
  {
    id: 'left-tilt',
    label: 'Angle Left',
    mainTransform: 'perspective(900px) rotateY(-18deg) rotateZ(-6deg) scale(1.06)',
    thumbTransform: 'perspective(500px) rotateY(-18deg) rotateZ(-6deg) scale(1.05)',
  },
  {
    id: 'right-tilt',
    label: 'Angle Right',
    mainTransform: 'perspective(900px) rotateY(18deg) rotateZ(6deg) scale(1.06)',
    thumbTransform: 'perspective(500px) rotateY(18deg) rotateZ(6deg) scale(1.05)',
  },
  {
    id: 'detail',
    label: 'Label Zoom',
    mainTransform: 'perspective(900px) scale(1.42) translateY(-3%)',
    thumbTransform: 'scale(1.38) translateY(-4%)',
  },
];

export default function ProductDetailPage({
  productId = '500ml',
  onSelectSize,
  onBackToProducts,
  onAddToCart,
  onBuyNow,
}) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);

  const currentIndex = Math.max(
    0,
    PRODUCT_SIZES.findIndex((p) => p.id === productId)
  );
  const product = PRODUCT_SIZES[currentIndex] || PRODUCT_SIZES[1];
  const activeAngle = PHOTO_ANGLES[activeAngleIdx] || PHOTO_ANGLES[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveAngleIdx(0);
  }, [productId]);

  const handleCycleAngle = (dir) => {
    setActiveAngleIdx((prev) => (prev + dir + PHOTO_ANGLES.length) % PHOTO_ANGLES.length);
  };

  const handleAdd = () => {
    const orderType = quantity >= 6 ? 'bulk' : 'single';
    if (onAddToCart) {
      onAddToCart(product, quantity, orderType);
    }
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  const scrollToSpecs = () => {
    const el = document.querySelector('#product-specs');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full overflow-x-hidden bg-white text-[#050505]">
      {/* Top Brand Announcement Strip */}
      <div className="pt-20 sm:pt-24 bg-[#E50916] text-white">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-center gap-4 text-[11px] font-heading font-bold uppercase tracking-[0.22em] text-center">
          <span>FOR A BETTER BUILT</span>
          <span className="opacity-60">★</span>
          <span className="hidden sm:inline">TEKNAS TURPENTINE OIL</span>
          <span className="hidden sm:inline opacity-60">★</span>
          <span>200ML · 500ML · 1L · 5L</span>
        </div>
      </div>

      {/* MAIN PRODUCT DETAIL CONFIGURATOR */}
      <section className="py-10 sm:py-14 px-6 sm:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <button
            type="button"
            onClick={onBackToProducts}
            className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#050505]/70 hover:text-[#E50916] transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Products
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT: STUDIO GALLERY + 4 ANGLES OF SAME BOTTLE */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative bg-[#ECECEC] rounded-xl aspect-square flex items-center justify-center p-8 sm:p-12 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${product.id}-${activeAngle.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-4/5 flex items-center justify-center"
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} — ${activeAngle.label}`}
                      style={{ transform: activeAngle.mainTransform }}
                      className="h-full w-auto object-contain transition-transform duration-500 drop-shadow-[14px_24px_26px_rgba(0,0,0,0.22)] select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => handleCycleAngle(-1)}
                  aria-label="Previous bottle angle"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-[#050505] hover:bg-[#E50916] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCycleAngle(1)}
                  aria-label="Next bottle angle"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-[#050505] hover:bg-[#E50916] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {PHOTO_ANGLES.map((angle, idx) => {
                  const active = idx === activeAngleIdx;
                  return (
                    <button
                      key={angle.id}
                      type="button"
                      onClick={() => setActiveAngleIdx(idx)}
                      aria-label={angle.label}
                      className={`bg-[#F5F4F1] rounded-lg p-3 aspect-square flex flex-col items-center justify-center border-2 overflow-hidden transition-all cursor-pointer ${
                        active
                          ? 'border-[#050505] shadow-sm'
                          : 'border-transparent opacity-70 hover:opacity-100 hover:border-black/20'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={`${product.label} ${angle.label}`}
                        style={{ transform: angle.thumbTransform }}
                        className="h-14 sm:h-16 w-auto object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: PRODUCT CONFIGURATOR */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#050505]">
                  {product.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-heading uppercase tracking-[0.16em]">
                  <span className="text-[#E50916] font-bold">{product.tagline}</span>
                  <span className="text-black/30">·</span>
                  <span className="text-[#050505]/70">Paint Thinner &amp; Cleaning Solvent</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
                {product.description}
              </p>

              <button
                type="button"
                onClick={scrollToSpecs}
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.14em] text-[#050505] border-b border-[#050505] pb-0.5 hover:text-[#E50916] hover:border-[#E50916] transition-colors cursor-pointer"
              >
                See specifications &amp; usage
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Packaging Size Cards */}
              <div className="space-y-2.5 pt-2">
                <span className="block font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#050505]">
                  Packaging Size:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PRODUCT_SIZES.map((item) => {
                    const active = item.id === product.id;
                    const badge =
                      item.id === '500ml'
                        ? 'POPULAR'
                        : item.id === '5l'
                        ? 'BULK PACK'
                        : null;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectSize(item.id)}
                        className={`relative rounded-lg p-3.5 flex flex-col items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                          active
                            ? 'border-[#050505] bg-[#F7F6F3]'
                            : 'border-black/15 bg-white hover:border-black/40'
                        }`}
                      >
                        {badge && (
                          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#E50916] text-white text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap">
                            {badge}
                          </span>
                        )}
                        <img
                          src={item.image}
                          alt={item.label}
                          className="h-14 w-auto object-contain mt-1"
                        />
                        <span className="font-heading text-xs font-bold text-[#050505]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Bulk Presets */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#050505]">
                    Quantity:
                  </span>
                  <div className="inline-flex items-center border-2 border-black/20 rounded-full bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-[#050505] hover:text-[#E50916] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 font-heading text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2.5 text-[#050505] hover:text-[#E50916] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/60 mr-1">
                    Bulk:
                  </span>
                  {BULK_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className={`px-3 py-1.5 rounded-full font-heading text-xs font-bold border transition-colors cursor-pointer ${
                        quantity === preset
                          ? 'bg-[#050505] border-[#050505] text-white'
                          : 'bg-white border-black/15 text-[#050505] hover:border-[#E50916]'
                      }`}
                    >
                      {preset} Units
                    </button>
                  ))}
                </div>
              </div>

              {/* ADD TO CART & BUY NOW BUTTONS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleAdd}
                  className="w-full py-4 bg-[#050505] hover:bg-[#222222] text-white font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.16em] rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {addedFeedback ? 'Added to Cart ✓' : `Add to Cart (${quantity})`}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() =>
                    onBuyNow(product.id, quantity, quantity >= 6 ? 'bulk' : 'single')
                  }
                  className="w-full py-4 bg-[#E50916] hover:bg-[#c80712] text-white font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.16em] rounded-full shadow-[0_10px_28px_rgba(229,9,22,0.28)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  Buy Now — {product.label}
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS, RECOMMENDED USES & 5-STEP APPLICATION */}
      <section
        id="product-specs"
        className="bg-[#0B0B0B] text-white py-20 sm:py-24 px-6 sm:px-10 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <div>
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
              APPLICATIONS &amp; USES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase mt-2">
              DESIGNED FOR <span className="text-[#E50916]">EVERY TASK.</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
              {PRODUCT_USES.map((use) => (
                <div
                  key={use.num}
                  className="p-6 bg-[#050505] border border-white/10 rounded-sm space-y-2"
                >
                  <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-[#E50916] block">
                    {use.tag}
                  </span>
                  <h3 className="font-heading text-base font-bold uppercase text-white">
                    {use.title}
                  </h3>
                  <p className="text-sm text-[#D4D4D4] leading-relaxed">{use.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
              HOW TO USE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase mt-2 mb-8">
              RECOMMENDED <span className="text-[#E50916]">STEPS.</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {HOW_TO_USE_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="p-5 bg-[#050505] border border-white/10 rounded-sm space-y-2"
                >
                  <span className="font-heading text-xs font-bold text-[#E50916]">{step.num}</span>
                  <h3 className="font-heading text-sm font-bold uppercase text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D4D4D4] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-[#050505] border border-[#E50916]/40 rounded-sm flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-[#E50916] shrink-0 mt-1" />
            <div>
              <h3 className="font-heading text-base font-bold uppercase text-white">
                Safety &amp; Storage Guidelines
              </h3>
              <p className="text-sm text-[#D4D4D4] mt-1">
                {SAFETY_GUIDELINES.map((g) => g.text).join(' ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
