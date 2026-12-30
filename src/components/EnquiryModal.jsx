import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { PRODUCT_SIZES } from '../data/teknasData';
import { submitLead } from '../submitLead';
import { useOverlay } from '../useOverlay';

// We can only reply to an email address or a phone number.
const isReachable = (value) =>
  /^\S+@\S+\.\S+$/.test(value.trim()) || value.replace(/\D/g, '').length >= 8;

export default function EnquiryModal({
  isOpen,
  onClose,
  initialSize = '500ml',
  items = [], // products and quantities chosen in the shop; empty for a general enquiry
  onSent,
}) {
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [formState, setFormState] = useState({ name: '', contact: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  useEffect(() => {
    if (isOpen) setSelectedSize(initialSize);
  }, [isOpen, initialSize]);

  const requirement =
    items.map((i) => `${i.quantity} x ${i.label}`).join(', ') || selectedSize.toUpperCase();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await submitLead({ ...formState, requirement });
      setStatus('sent');
      onSent?.();
    } catch {
      setStatus('error');
    }
  };

  const resetAndClose = () => {
    if (status === 'sending') return;
    setStatus('idle');
    setFormState({ name: '', contact: '', message: '' });
    onClose();
  };

  const panelRef = useOverlay(isOpen, resetAndClose);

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
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Product enquiry"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[94dvh] overflow-y-auto outline-none bg-[#0B0B0B] border border-white/15 rounded-sm p-6 sm:p-8 shadow-[0_25px_80px_rgba(229,9,22,0.2)]"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close enquiry modal"
              className="absolute top-5 right-5 p-2 text-[#A6A6A6] hover:text-white border border-white/10 rounded-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {status !== 'sent' ? (
              <>
                <p className="font-heading text-[11px] uppercase tracking-[0.26em] text-[#E50916]">
                  TEKNAS PAINTS
                </p>
                <h3 className="font-display text-2xl sm:text-3xl uppercase text-white mt-1">
                  PRODUCT ENQUIRY
                </h3>
                <p className="text-sm text-[#A6A6A6] mt-2">
                  {items.length > 0
                    ? 'Send us your requirement and our team will contact you.'
                    : 'Select your preferred TEKNAS Turpentine Oil packaging and send us your enquiry.'}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {items.length > 0 ? (
                    <div>
                      <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-2">
                        Your Requirement
                      </p>
                      <ul className="max-h-44 overflow-y-auto border border-white/15 rounded-sm divide-y divide-white/10 bg-[#050505]">
                        {items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-white"
                          >
                            <img src={item.image} alt="" className="h-10 w-8 object-contain" />
                            <span className="flex-1">Turpentine Oil — {item.label}</span>
                            <span className="font-heading font-semibold">
                              {item.quantity} {item.quantity === 1 ? 'Unit' : 'Units'}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div>
                      <p className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-2">
                        Packaging Size
                      </p>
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
                  )}

                  <div>
                    <label htmlFor="enquiry-name" className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-1.5">
                      Your Name / Business
                    </label>
                    <input
                      type="text"
                      id="enquiry-name"
                      autoComplete="name"
                      maxLength={200}
                      required
                      pattern=".*\S.*"
                      title="Enter your name or business"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Enter your name or company"
                      className="w-full px-4 py-3 bg-[#050505] border border-white/15 focus:border-[#E50916] rounded-sm text-base sm:text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-contact" className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-1.5">
                      Email or Phone
                    </label>
                    <input
                      type="text"
                      id="enquiry-contact"
                      maxLength={200}
                      required
                      value={formState.contact}
                      onChange={(e) => {
                        const { value } = e.target;
                        e.target.setCustomValidity(
                          !value || isReachable(value)
                            ? ''
                            : 'Enter a full email address or phone number.'
                        );
                        setFormState({ ...formState, contact: value });
                      }}
                      placeholder="Email address or phone number"
                      className="w-full px-4 py-3 bg-[#050505] border border-white/15 focus:border-[#E50916] rounded-sm text-base sm:text-sm text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="block font-heading text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6] mb-1.5">
                      {items.length > 0 ? 'Additional Details (optional)' : 'Requirement Details'}
                    </label>
                    <textarea
                      id="enquiry-message"
                      maxLength={4000}
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Quantity, application, or delivery enquiry..."
                      className="w-full px-4 py-3 bg-[#050505] border border-white/15 focus:border-[#E50916] rounded-sm text-base sm:text-sm text-white placeholder-white/30 focus:outline-none resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm font-semibold text-[#FF5A62]">
                      Your enquiry could not be sent. Please check your internet connection and try
                      again.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 bg-[#E50916] hover:bg-[#c80712] text-white font-heading text-xs font-semibold uppercase tracking-[0.2em] rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                  >
                    {status === 'sending'
                      ? 'Sending…'
                      : items.length > 0
                      ? 'Submit Enquiry'
                      : `Submit Enquiry (${selectedSize.toUpperCase()})`}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-[#A6A6A6] text-center">
                    We use your details only to respond to your enquiry.{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener"
                      className="underline hover:text-white"
                    >
                      Privacy Policy
                    </a>
                  </p>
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
                    TEKNAS Turpentine Oil ({requirement})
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
