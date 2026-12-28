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
import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import CheckoutPage from './components/CheckoutPage';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_TITLE = document.title;

// Maps the address bar to a page, e.g. /products/500ml -> the 500ML product page.
function parsePath(pathname) {
  const [section, id] = pathname.toLowerCase().split('/').filter(Boolean);
  if (section === 'about') return { page: 'about' };
  if (section === 'checkout') return { page: 'checkout' };
  if (section === 'products') {
    const product = PRODUCT_SIZES.find((p) => p.id === id);
    return product ? { page: 'product-detail', product } : { page: 'products' };
  }
  return { page: 'home' };
}

// Saved so the cart survives the full page load when moving between the two domains.
const CART_KEY = 'teknas-cart';
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
  } catch {
    return [];
  }
}

// A freshly loaded /checkout with an empty cart has nothing to check out.
function getInitialPath() {
  if (parsePath(window.location.pathname).page === 'checkout' && loadCart().length === 0) {
    window.history.replaceState(null, '', '/products');
  }
  return window.location.pathname;
}

export default function App() {
  const journeyWrapperRef = useRef(null);
  const [path, setPath] = useState(getInitialPath);
  const { page: currentPage, product: currentProduct } = parsePath(path);
  const [selectedSize, setSelectedSize] = useState(currentProduct?.id ?? '500ml');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySize, setEnquirySize] = useState('500ml');
  const [cartItems, setCartItems] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [buyNowItems, setBuyNowItems] = useState([]);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = currentProduct ? `${currentProduct.name} | TEKNAS PAINTS` : DEFAULT_TITLE;
    if (currentProduct) setSelectedSize(currentProduct.id);
  }, [currentProduct]);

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
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    }, 120);
    return () => clearTimeout(timer);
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
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [currentPage]);

  const handleOpenEnquiry = (size = selectedSize) => {
    setEnquirySize(size);
    setEnquiryOpen(true);
  };

  const handleNavigate = (href) => {
    if (href === '#about') {
      goTo('/about');
      return;
    }

    if (href === '#collection') {
      goTo('/products');
      return;
    }

    if (currentPage !== 'home') {
      goTo('/', href === '#hero' ? '' : href);
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }

    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenProductDetail = (sizeId) => {
    goTo(`/products/${sizeId}`);
  };

  const handleAddToCart = (product, quantity, orderType) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.orderType === orderType);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.orderType === orderType
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { ...product, quantity, orderType }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQty = (id, orderType, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id, orderType);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id && i.orderType === orderType ? { ...i, quantity: newQty } : i))
    );
  };

  const handleRemoveCartItem = (id, orderType) => {
    setCartItems((prev) => prev.filter((i) => !(i.id === id && i.orderType === orderType)));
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
            onBuyNow={(sizeId, qty, orderType) => {
              const prod = PRODUCT_SIZES.find((p) => p.id === sizeId) || PRODUCT_SIZES[1];
              setBuyNowItems([{ ...prod, quantity: qty || 1, orderType: orderType || 'single' }]);
              goTo('/checkout');
            }}
          />
        </main>
      ) : currentPage === 'checkout' ? (
        <main>
          <CheckoutPage
            items={buyNowItems.length > 0 ? buyNowItems : cartItems}
            fallbackSize={selectedSize}
            onBack={() => goTo(`/products/${selectedSize}`)}
            onClearCart={() => {
              if (buyNowItems.length > 0) {
                setBuyNowItems([]);
              } else {
                setCartItems([]);
              }
            }}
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

      <Footer onOpenEnquiry={handleOpenEnquiry} onNavigate={handleNavigate} />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialSize={enquirySize}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setCartOpen(false);
          setBuyNowItems([]);
          goTo('/checkout');
        }}
      />
    </div>
  );
}
