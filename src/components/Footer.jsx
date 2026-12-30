import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import TeknasLogo from './TeknasLogo';
import { CONTACT, NAV_LINKS } from '../data/teknasData';
import { navLinkProps } from '../navLink';

export default function Footer({ onOpenEnquiry, onNavigate, onBackToTop }) {
  return (
    <footer
      id="contact"
      className="relative z-20 bg-[#050505] text-white border-t border-white/10 pt-20 pb-10 px-6 sm:px-10 overflow-hidden"
    >
      {/* Subtle crimson top accent glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-32 opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(229,9,22,0.7) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-14 border-b border-white/10">
          {/* BRAND COLUMN */}
          <div className="space-y-5 max-w-sm">
            <TeknasLogo light={false} showTagline={false} />
            <p className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916]">
              FOR A BETTER BUILT.
            </p>
            <p className="text-sm text-[#D4D4D4] leading-relaxed">
              TEKNAS Turpentine Oil — a versatile paint thinner and cleaning solvent designed for
              compatible oil-based painting, brush care, and equipment maintenance.
            </p>
            {(CONTACT.phone || CONTACT.email || CONTACT.address) && (
              <address className="not-italic text-sm text-white/85 leading-relaxed space-y-1">
                {CONTACT.phone && (
                  <a
                    href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}
                    className="block w-fit hover:text-[#E50916] transition-colors"
                  >
                    {CONTACT.phone}
                  </a>
                )}
                {CONTACT.email && (
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="block w-fit hover:text-[#E50916] transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                )}
                {CONTACT.address && <p>{CONTACT.address}</p>}
              </address>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-10 sm:gap-12">
            {/* EXPLORE LINKS */}
            <div className="space-y-4">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#A6A6A6]">
                EXPLORE
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Explore navigation">
                {NAV_LINKS.filter((link) =>
                  ['Home', 'About', 'Products', 'Applications'].includes(link.label)
                ).map((link) => (
                  <a
                    key={link.href}
                    {...navLinkProps(link.href, onNavigate)}
                    className="font-heading text-sm text-white/85 hover:text-[#E50916] transition-colors w-fit"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* SUPPORT / GUIDE LINKS */}
            <div className="space-y-4">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#A6A6A6]">
                SUPPORT
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Support navigation">
                {[
                  { label: 'How to Use', href: '#how-to-use' },
                  { label: 'Contact', href: '#contact' },
                  { label: 'FAQ', href: '#faq' },
                  { label: 'Privacy Policy', href: '#privacy' },
                ].map((link) => (
                  <a
                    key={link.href}
                    {...navLinkProps(link.href, onNavigate)}
                    className="font-heading text-sm text-white/85 hover:text-[#E50916] transition-colors w-fit"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* DIRECT ENQUIRY + BACK TO TOP */}
            <div className="space-y-4 max-w-xs">
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#A6A6A6]">
                PRODUCT ENQUIRY
              </h3>
              <p className="text-sm text-[#D4D4D4] leading-relaxed">
                Need bulk supply or packaging details for your next project?
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry && onOpenEnquiry('500ml')}
                  className="px-5 py-3 bg-[#E50916] hover:bg-[#c80712] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  ENQUIRE NOW
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onBackToTop}
                  aria-label="Back to top"
                  className="p-3 border border-white/20 hover:border-[#E50916] text-white/80 hover:text-white rounded-sm transition-colors cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-heading uppercase tracking-[0.18em] text-[#A6A6A6]">
          <span>© {new Date().getFullYear()} TEKNAS PAINTS. ALL RIGHTS RESERVED.</span>
          <span className="text-[#E50916] font-semibold">FOR A BETTER BUILT.</span>
        </div>
      </div>
    </footer>
  );
}
