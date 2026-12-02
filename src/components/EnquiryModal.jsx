import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { PRODUCT_SIZES } from '../data/teknasData';

export default function EnquiryModal({ isOpen, onClose, initialSize = '500ml' }) {
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [formState, setFormState] = useState({ name: '', contact: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSize) setSelectedSize(initialSize);
  }, [initialSize]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormState({ name: '', contact: '', message: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#0B0B0B] border border-white/15 rounded-sm p-6 sm:p-8 shadow-[0_25px_80px_rgba(229,9,22,0.2)]"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close enquiry modal"
              className="absolute top-5 right-5 p-2 text-[#A6A6A6] hover:text-white border border-white/10 rounded-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <>
                <p className="font-heading text-[11px] uppercase tracking-[0.26em] text-[#E50916]">
                  TEKNAS PAINTS
                </p>
                <h3 className="font-display text-2xl sm:text-3xl uppercase text-white mt-1">
                  PRODUCT ENQUIRY
                </h3>
                <p className="text-sm text-[#A6A6A6] mt-2">
                  Select your preferred TEKNAS Turpentine Oil packaging and send us your enquiry.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-2">
                      Packaging Size
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {PRODUCT_SIZES.map((size) => (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => setSelectedSize(size.id)}
                          className={`py-2.5 text-xs font-heading font-semibold uppercase tracking-wider border rounded-sm transition-all cursor-pointer ${
                            selectedSize === size.id
                              ? 'bg-[#E50916] border-[#E50916] text-white shadow-[0_0_18px_rgba(229,9,22,0.4)]'
                              : 'bg-[#050505] border-white/15 text-[#A6A6A6] hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {size.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-1.5">
                      Your Name / Business
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Enter your name or company"
                      className="w-full px-4 py-3 bg-[#050505] border border-white/15 focus:border-[#E50916] rounded-sm text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-1.5">
                      Email or Phone
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.contact}
                      onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                      placeholder="Email address or phone number"
                      className="w-full px-4 py-3 bg-[#050505] border border-white/15 focus:border-[#E50916] rounded-sm text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-1.5">
                      Requirement Details
                    </label>
                    <textarea
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Quantity, application, or delivery enquiry..."
                      className="w-full px-4 py-3 bg-[#050505] border border-white/15 focus:border-[#E50916] rounded-sm text-sm text-white placeholder-white/30 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#E50916] hover:bg-[#c80712] text-white font-heading text-xs font-semibold uppercase tracking-[0.2em] rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Submit Enquiry ({selectedSize.toUpperCase()})
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#E50916] mx-auto" />
                <h4 className="font-display text-2xl uppercase text-white mt-4">
                  ENQUIRY RECEIVED
                </h4>
                <p className="text-sm text-[#A6A6A6] mt-2 max-w-sm mx-auto">
                  Thank you, <span className="text-white">{formState.name}</span>. Your enquiry for{' '}
                  <span className="text-[#E50916] font-semibold">
                    TEKNAS Turpentine Oil ({selectedSize.toUpperCase()})
                  </span>{' '}
                  has been recorded.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 px-8 py-3 border border-white/20 hover:border-[#E50916] text-xs font-heading uppercase tracking-[0.2em] text-white rounded-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
