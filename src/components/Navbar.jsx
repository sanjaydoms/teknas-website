import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight, ShoppingBag } from 'lucide-react';
import TeknasLogo from './TeknasLogo';
import { NAV_LINKS, PRODUCT_SIZES } from '../data/teknasData';
import { navLinkProps } from '../navLink';
import { useOverlay } from '../useOverlay';

export default function Navbar({
  onOpenEnquiry,
  onSelectProduct,
  onNavigate,
  forceSolid = false,
  cartCount = 0,
  onOpenCart,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuRef = useOverlay(menuOpen, () => setMenuOpen(false));
  const searchRef = useOverlay(searchOpen, () => setSearchOpen(false));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('load', handleScroll);
    const rafId = requestAnimationFrame(handleScroll);
    handleScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('load', handleScroll);
    };
  }, []);

  const scrollToTarget = (href) => {
    setMenuOpen(false);
    setSearchOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickSearchItems = [
    ...NAV_LINKS.map((n) => ({ label: n.label, sub: 'Section', href: n.href })),
    ...PRODUCT_SIZES.map((p) => ({
      label: p.name,
      sub: p.tagline,
      href: '#collection',
      productId: p.id,
    })),
  ].filter(
    (item) =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sub.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* MINIMAL CIAO-STYLE FLOATING NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || forceSolid
            ? 'bg-[#F5F4F1]/95 backdrop-blur-md border-b border-black/10 py-3.5'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 flex items-center justify-between gap-4">
          {/* LEFT: OFFICIAL TEKNAS LOGO */}
          <a
            {...navLinkProps('#hero', scrollToTarget)}
            aria-label="TEKNAS Home"
          >
            <TeknasLogo light={true} showTagline={false} />
          </a>

          {/* RIGHT: CART + ":: MENU" + "CONTACT" PILL BUTTON */}
          <div className="flex items-center gap-4 sm:gap-6">
            {onOpenCart && (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Open cart"
                className="relative p-2 text-[#050505] hover:text-[#E50916] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E50916] text-white font-heading text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="group inline-flex items-center gap-2.5 text-[#050505] hover:text-[#E50916] transition-colors cursor-pointer"
            >
              {/* 2x2 4-dot grid icon matching reference */}
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                <span className="w-[3.5px] h-[3.5px] rounded-full bg-current" />
                <span className="w-[3.5px] h-[3.5px] rounded-full bg-current" />
                <span className="w-[3.5px] h-[3.5px] rounded-full bg-current" />
                <span className="w-[3.5px] h-[3.5px] rounded-full bg-current" />
              </span>
              <span className="font-heading text-xs font-semibold uppercase tracking-[0.18em]">
                MENU
              </span>
            </button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenEnquiry()}
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#050505] hover:bg-[#E50916] text-white font-heading text-xs font-semibold uppercase tracking-[0.16em] rounded-lg shadow-[0_6px_24px_rgba(5,5,5,0.22)] hover:shadow-[0_6px_26px_rgba(229,9,22,0.4)] transition-all cursor-pointer whitespace-nowrap"
            >
              CONTACT
            </motion.button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN NAVIGATION & SEARCH OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#050505]/98 backdrop-blur-lg flex flex-col justify-between gap-6 overflow-y-auto p-6 sm:p-12 outline-none"
          >
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
              <TeknasLogo light={false} />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setSearchQuery('');
                    setSearchOpen(true);
                  }}
                  aria-label="Search"
                  className="p-2.5 border border-white/15 rounded-lg text-white hover:border-[#E50916] cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2.5 border border-white/15 rounded-lg text-white hover:border-[#E50916] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <nav
              className="max-w-7xl w-full mx-auto flex flex-col gap-4 sm:gap-5 my-auto"
              aria-label="Full navigation"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  {...navLinkProps(link.href, scrollToTarget)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-white hover:text-[#E50916] transition-colors flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-6 h-6 text-[#E50916]" />
                </motion.a>
              ))}
            </nav>

            <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="font-heading text-xs tracking-[0.22em] uppercase text-[#A6A6A6]">
                FOR A BETTER BUILT.
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="px-7 py-3.5 bg-[#E50916] text-white font-heading text-xs font-semibold uppercase tracking-[0.2em] rounded-lg cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK SEARCH OVERLAY */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              ref={searchRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#0B0B0B] border border-white/15 rounded-lg overflow-hidden shadow-2xl outline-none"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                <Search className="w-4 h-4 text-[#E50916]" />
                <input
                  type="text"
                  autoFocus
                  aria-label="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search packaging (200ML, 500ML, 1L, 5L) or sections..."
                  className="w-full bg-transparent text-base sm:text-sm text-white placeholder-[#A6A6A6] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-[#A6A6A6] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
                {quickSearchItems.length === 0 && (
                  <p className="px-5 py-6 text-sm text-[#A6A6A6]">No matches found.</p>
                )}
                {quickSearchItems.map((item, i) => (
                  <button
                    key={`${item.label}-${i}`}
                    type="button"
                    onClick={() => {
                      if (item.productId && onSelectProduct) {
                        setSearchOpen(false);
                        onSelectProduct(item.productId);
                        return;
                      }
                      scrollToTarget(item.href);
                    }}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-heading text-sm text-white">{item.label}</p>
                      <p className="text-xs text-[#A6A6A6]">{item.sub}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#E50916]" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
