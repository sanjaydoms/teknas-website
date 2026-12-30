import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { BULK_MIN_QTY } from '../data/teknasData';
import { useOverlay } from '../useOverlay';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onEnquire,
}) {
  const panelRef = useOverlay(isOpen, onClose);
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white text-[#050505] h-full flex flex-col justify-between shadow-2xl outline-none"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#E50916]" />
                <h2 className="font-heading text-base font-bold uppercase tracking-[0.14em]">
                  Your Cart ({totalUnits})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 text-[#050505]/70 hover:text-[#E50916] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <ShoppingBag className="w-10 h-10 text-black/20" />
                  <p className="font-heading text-sm font-bold uppercase text-[#050505]">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-[#555555] max-w-xs">
                    Select a TEKNAS Turpentine Oil packaging size to add standard or bulk quantities.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#F7F6F3] border border-black/10 rounded-lg flex items-center gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-20 object-contain shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#E50916]">
                        {item.quantity >= BULK_MIN_QTY ? 'Bulk Order' : 'Standard Pack'}
                      </span>
                      <h3 className="font-heading text-sm font-bold text-[#050505] truncate">
                        {item.name}
                      </h3>
                      <div className="mt-2.5 flex items-center gap-2">
                        <div className="inline-flex items-center border border-black/20 bg-white rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 hover:text-[#E50916] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 font-heading text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 hover:text-[#E50916] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
                          className="p-1.5 text-black/40 hover:text-[#E50916] cursor-pointer ml-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-black/10 space-y-3 bg-[#F7F6F3]">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-heading uppercase tracking-wider text-[#555555]">
                    Total Units
                  </span>
                  <span className="font-heading font-bold text-[#050505]">
                    {totalUnits} {totalUnits === 1 ? 'Unit' : 'Units'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onEnquire}
                  className="w-full py-4 bg-[#E50916] hover:bg-[#050505] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Proceed to Order Enquiry
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
