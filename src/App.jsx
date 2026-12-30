import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PRODUCT_SIZES } from './data/teknasData';
import { otherSiteFor } from './sites';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductJourneyLayer from './components/ProductJourneyLayer';
import AboutSection from './components/AboutSection';
import UsesSection from './components/UsesSection';
import ApplicationsSection from './components/ApplicationsSection';
import HowToUseSection from './components/HowToUseSection';
import WhyTeknasSection from './components/WhyTeknasSection';
import CollectionSection from './components/CollectionSection';
import SafetySection from './components/SafetySection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import BrushDivider from './components/BrushDivider';
import EnquiryModal from './components/EnquiryModal';
import CartDrawer from './components/CartDrawer';
import AboutPage from './components/AboutPage';
import PrivacyPage from './components/PrivacyPage';
import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_TITLE = document.title;
const PAGE_TITLES = {
  about: 'About | TEKNAS PAINTS',
  privacy: 'Privacy Policy | TEKNAS PAINTS',
  products: 'Turpentine Oil Sizes: 200ML, 500ML, 1L, 5L | TEKNAS PAINTS',
};

// Maps the address bar to a page, e.g. /products/500ml -> the 500ML product page.
function parsePath(pathname) {
  const [section, id] = pathname.toLowerCase().split('/').filter(Boolean);
  if (section === 'about') return { page: 'about' };
  if (section === 'privacy') return { page: 'privacy' };
  if (section === 'products') {
    const product = PRODUCT_SIZES.find((p) => p.id === id);
    return product ? { page: 'product-detail', product } : { page: 'products' };
  }
  return { page: 'home' };
}

// Saved so the cart survives the full page load when moving between the two domains.
const CART_KEY = 'teknas-cart-v2';
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  const journeyWrapperRef = useRef(null);
  const lenisRef = useRef(null);
  const [path, setPath] = useState(window.location.pathname);
  const { page: currentPage, product: currentProduct } = parsePath(path);
  const [selectedSize, setSelectedSize] = useState(currentProduct?.id ?? '500ml');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySize, setEnquirySize] = useState('500ml');
  const [cartItems, setCartItems] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [enquiryItems, setEnquiryItems] = useState([]);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = currentProduct
      ? `${currentProduct.name} | TEKNAS PAINTS`
      : PAGE_TITLES[currentPage] ?? DEFAULT_TITLE;
    if (currentProduct) setSelectedSize(currentProduct.id);
  }, [currentPage, currentProduct]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Storage blocked: the cart still works until the page is reloaded.
    }
  }, [cartItems]);

  // Arriving from the other domain at a home section, e.g. /#how-to-use.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    // Wait for the fonts: the page changes height when they arrive.
    let cancelled = false;
    document.fonts.ready.then(() => {
      setTimeout(() => {
        if (!cancelled) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
      }, 120);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const goTo = (nextPath, hash = '') => {
    const otherSite = otherSiteFor(nextPath);
    if (otherSite) {
      window.location.assign(otherSite + nextPath + hash);
      return;
    }
    if (nextPath !== window.location.pathname) window.history.pushState(null, '', nextPath);
    setPath(nextPath);
  };

  useEffect(() => {
    if (currentPage !== 'home') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: () => document.documentElement.classList.contains('overlay-open'),
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [currentPage]);

  const handleOpenEnquiry = (size = selectedSize, items = []) => {
    setEnquirySize(size);
    setEnquiryItems(items);
    setEnquiryOpen(true);
  };

  // While Lenis runs (home page), it must do the scrolling: a native smooth scroll
  // is cancelled if Lenis is still easing out the visitor's last wheel movement.
  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { force: true });
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBackToTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { force: true });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (href) => {
    if (href === '#about') {
      goTo('/about');
      return;
    }

    if (href === '#privacy') {
      goTo('/privacy');
      return;
    }

    if (href === '#collection') {
      goTo('/products');
      return;
    }

    // The contact section is the footer, which is on every page.
    if (currentPage !== 'home' && href !== '#contact') {
      goTo('/', href === '#hero' ? '' : href);
      setTimeout(() => scrollToSection(href), 120);
      return;
    }

    scrollToSection(href);
  };

  const handleOpenProductDetail = (sizeId) => {
    goTo(`/products/${sizeId}`);
  };

  const handleAddToCart = (product, quantity) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQty = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: newQty } : i))
    );
  };

  const handleRemoveCartItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const totalCartUnits = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar
        onOpenEnquiry={() => handleOpenEnquiry(selectedSize)}
        onSelectProduct={(id) => handleOpenProductDetail(id)}
        onNavigate={handleNavigate}
        forceSolid={currentPage !== 'home'}
        cartCount={totalCartUnits}
        onOpenCart={() => setCartOpen(true)}
      />

      {currentPage === 'about' ? (
        <main>
          <AboutPage
            onOpenEnquiry={handleOpenEnquiry}
            onNavigateHome={() => goTo('/products')}
          />
        </main>
      ) : currentPage === 'privacy' ? (
        <main>
          <PrivacyPage />
        </main>
      ) : currentPage === 'products' ? (
        <main>
          <ProductsPage
            onSelectDetail={handleOpenProductDetail}
            onOpenEnquiry={handleOpenEnquiry}
          />
        </main>
      ) : currentPage === 'product-detail' ? (
        <main>
          <ProductDetailPage
            productId={currentProduct.id}
            onSelectSize={handleOpenProductDetail}
            onBackToProducts={() => goTo('/products')}
            onAddToCart={handleAddToCart}
            onEnquire={(quantity) => handleOpenEnquiry(currentProduct.id, [{ ...currentProduct, quantity }])}
          />
        </main>
      ) : (
        <main ref={journeyWrapperRef} className="relative overflow-x-hidden">
          <ProductJourneyLayer wrapperRef={journeyWrapperRef} />

          <HeroSection onOpenEnquiry={handleOpenEnquiry} />
          <AboutSection />
          <UsesSection />
          <CollectionSection
            selectedSize={selectedSize}
            onSelectSize={(id) => handleOpenProductDetail(id)}
            onOpenEnquiry={handleOpenEnquiry}
          />
          <BrushDivider topClass="teknas-paper-bg" fillColor="#0B0B0B" />
          <ApplicationsSection />
          <BrushDivider topClass="teknas-paper-bg" fillColor="#0B0B0B" flip={true} />
          <HowToUseSection />
          <BrushDivider topClass="teknas-paper-bg" fillColor="#0B0B0B" />
          <WhyTeknasSection />
          <SafetySection />
          <FaqSection />
          <BrushDivider topClass="teknas-paper-bg" fillColor="#050505" />
        </main>
      )}

      <Footer
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={handleNavigate}
        onBackToTop={handleBackToTop}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialSize={enquirySize}
        items={enquiryItems}
        onSent={() => {
          // Same array only when the enquiry was opened from the cart.
          if (enquiryItems === cartItems) setCartItems([]);
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onEnquire={() => {
          setCartOpen(false);
          handleOpenEnquiry(selectedSize, cartItems);
        }}
      />
    </div>
  );
}
