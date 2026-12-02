import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Landmark,
  Truck,
  ShieldCheck,
  User,
} from 'lucide-react';
import { PRODUCT_SIZES } from '../data/teknasData';

const PAYMENT_METHODS = [
  {
    id: 'upi',
    title: 'UPI / QR Payment',
    desc: 'GPay, PhonePe, Paytm, or any UPI app',
    icon: Smartphone,
  },
  {
    id: 'card',
    title: 'Credit / Debit Card',
    desc: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
  },
  {
    id: 'netbanking',
    title: 'Net Banking',
    desc: 'All major Indian banks supported',
    icon: Landmark,
  },
  {
    id: 'cod',
    title: 'Cash on Delivery / Pay on Dispatch',
    desc: 'Pay upon delivery or order confirmation',
    icon: Truck,
  },
];

export default function CheckoutPage({
  items = [],
  fallbackSize = '500ml',
  onBack,
  onClearCart,
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const checkoutItems =
    items.length > 0
      ? items
      : [
          {
            ...(PRODUCT_SIZES.find((p) => p.id === fallbackSize) || PRODUCT_SIZES[1]),
            quantity: 1,
            orderType: 'single',
          },
        ];

  const totalUnits = checkoutItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    if (onClearCart) onClearCart();
  };

  if (orderPlaced) {
    return (
      <div className="w-full min-h-[82vh] bg-[#F7F6F3] text-[#050505] pt-32 pb-24 px-6 sm:px-10 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl w-full bg-white border border-black/10 rounded-xl p-8 sm:p-12 text-center shadow-sm space-y-5"
        >
          <div className="w-16 h-16 rounded-full bg-[#E50916]/10 text-[#E50916] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
            ORDER CONFIRMED
          </span>
          <h1 className="font-display text-3xl sm:text-4xl uppercase text-[#050505]">
            THANK YOU, {form.fullName || 'CUSTOMER'}.
          </h1>
          <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
            Your order request for{' '}
            <span className="font-bold text-[#050505]">
              {totalUnits} {totalUnits === 1 ? 'Unit' : 'Units'}
            </span>{' '}
            of TEKNAS Turpentine Oil has been submitted with{' '}
            <span className="font-semibold text-[#E50916]">
              {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title}
            </span>
            . Our team will contact you at <span className="font-semibold">{form.phone}</span>.
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={onBack}
              className="px-8 py-3.5 bg-[#050505] hover:bg-[#E50916] text-white font-heading text-xs font-bold uppercase tracking-[0.18em] rounded-full transition-colors cursor-pointer"
            >
              Return to Product
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-hidden bg-[#F7F6F3] text-[#050505] pt-28 sm:pt-32 pb-24 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#050505]/70 hover:text-[#E50916] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Product Details
        </button>

        <div className="mb-10 space-y-2">
          <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#E50916] block">
            TEKNAS CHECKOUT
          </span>
          <h1 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#050505]">
            COMPLETE YOUR <span className="text-[#E50916]">ORDER.</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: PERSONAL DETAILS + PAYMENT METHOD */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Personal & Delivery Details */}
            <div className="bg-white border border-black/10 rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-black/10">
                <span className="w-8 h-8 rounded-full bg-[#E50916] text-white font-heading text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <div>
                  <h2 className="font-heading text-base sm:text-lg font-bold uppercase text-[#050505] flex items-center gap-2">
                    <User className="w-4 h-4 text-[#E50916]" />
                    Personal &amp; Delivery Details
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/75 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-[#F7F6F3] border border-black/15 focus:border-[#E50916] rounded-lg text-sm text-[#050505] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/75 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Enter mobile number"
                    className="w-full px-4 py-3 bg-[#F7F6F3] border border-black/15 focus:border-[#E50916] rounded-lg text-sm text-[#050505] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/75 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#F7F6F3] border border-black/15 focus:border-[#E50916] rounded-lg text-sm text-[#050505] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/75 mb-1.5">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House / Shop no., Street, Area"
                    className="w-full px-4 py-3 bg-[#F7F6F3] border border-black/15 focus:border-[#E50916] rounded-lg text-sm text-[#050505] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/75 mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="City"
                    className="w-full px-4 py-3 bg-[#F7F6F3] border border-black/15 focus:border-[#E50916] rounded-lg text-sm text-[#050505] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-heading text-[11px] font-bold uppercase tracking-wider text-[#050505]/75 mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    placeholder="PIN Code"
                    className="w-full px-4 py-3 bg-[#F7F6F3] border border-black/15 focus:border-[#E50916] rounded-lg text-sm text-[#050505] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Choose Payment Method */}
            <div className="bg-white border border-black/10 rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-black/10">
                <span className="w-8 h-8 rounded-full bg-[#E50916] text-white font-heading text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h2 className="font-heading text-base sm:text-lg font-bold uppercase text-[#050505]">
                  Choose Payment Method
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 cursor-pointer ${
                        active
                          ? 'border-[#050505] bg-[#F7F6F3]'
                          : 'border-black/10 bg-white hover:border-black/30'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active ? 'border-[#E50916]' : 'border-black/30'
                        }`}
                      >
                        {active && <span className="w-2 h-2 rounded-full bg-[#E50916]" />}
                      </span>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#E50916]" />
                          <span className="font-heading text-sm font-bold text-[#050505]">
                            {method.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#444444]">{method.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-black/10 rounded-xl p-6 sm:p-8 shadow-sm space-y-6 lg:sticky lg:top-28">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-[#050505] pb-4 border-b border-black/10">
                Order Summary ({totalUnits} {totalUnits === 1 ? 'Unit' : 'Units'})
              </h2>

              <div className="space-y-4">
                {checkoutItems.map((item) => (
                  <div
                    key={`${item.id}-${item.orderType}`}
                    className="flex items-center gap-4 p-3 bg-[#F7F6F3] rounded-lg"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-20 object-contain shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#E50916]">
                        {item.orderType === 'bulk' ? 'Bulk Order' : 'Standard Pack'}
                      </span>
                      <h3 className="font-heading text-sm font-bold text-[#050505] truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#444444] mt-0.5">
                        Volume: {item.label} · Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-black/10 space-y-2 text-sm">
                <div className="flex justify-between text-[#444444]">
                  <span>Selected Payment</span>
                  <span className="font-semibold text-[#050505]">
                    {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title}
                  </span>
                </div>
                <div className="flex justify-between text-[#444444]">
                  <span>Total Quantity</span>
                  <span className="font-bold text-[#050505]">
                    {totalUnits} {totalUnits === 1 ? 'Unit' : 'Units'}
                  </span>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 bg-[#E50916] hover:bg-[#050505] text-white font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.18em] rounded-full shadow-[0_10px_28px_rgba(229,9,22,0.28)] transition-colors cursor-pointer"
              >
                Place Order
              </motion.button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#444444]">
                <ShieldCheck className="w-4 h-4 text-[#E50916]" />
                <span>Direct TEKNAS PAINTS order confirmation</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
