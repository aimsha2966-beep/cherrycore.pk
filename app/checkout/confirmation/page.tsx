'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Clock, MessageCircle, ArrowRight } from 'lucide-react';

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'CC-UNKNOWN';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const orderDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const whatsappMessage = `Hi CherryCore.pk! I want to track my order ${orderId}`;
  const whatsappLink = `https://wa.me/923209548892?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#FFF8F9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-[#FFF0F3] rounded-full flex items-center justify-center border-2 border-[#C82040]">
                <CheckCircle className="w-14 h-14 text-[#C82040]" strokeWidth={1.5} />
              </div>
              <div className="absolute inset-0 rounded-full bg-[#C82040]/10 animate-ping" />
            </div>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#7A1E24] mb-2">Thank You!</h1>
          <p className="text-lg text-[#C82040] font-semibold mb-2">Your order has been confirmed</p>
          <p className="text-[#7A1E24]/60 text-sm">We&apos;ll get your cute picks ready and delivered to you ASAP!</p>
        </div>

        {/* Order Card */}
        <div className="bg-white border-2 border-[#C82040] rounded-2xl p-6 mb-6 shadow-lg shadow-[#C82040]/10">
          <div className="text-center mb-6 pb-6 border-b border-[#FFD6DE]">
            <p className="text-xs text-[#7A1E24]/50 uppercase tracking-widest mb-1">Order Number</p>
            <p className="font-mono text-2xl font-bold text-[#7A1E24]">{orderId}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-[#FFD6DE]">
            <div>
              <p className="text-xs text-[#7A1E24]/50 mb-1">Order Date</p>
              <p className="font-semibold text-[#3D1012] text-sm">{orderDate}</p>
            </div>
            <div>
              <p className="text-xs text-[#7A1E24]/50 mb-1">Payment</p>
              <p className="font-semibold text-[#3D1012] text-sm">Cash on Delivery</p>
            </div>
            <div>
              <p className="text-xs text-[#7A1E24]/50 mb-1">Status</p>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <p className="font-semibold text-[#3D1012] text-sm">Processing</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-[#7A1E24]/50 mb-1">Estimated Delivery</p>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C82040]" />
                <p className="font-semibold text-[#3D1012] text-sm">3–5 Business Days</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-[#7A1E24] mb-3">Order Summary</h3>
            <div className="bg-[#FFF0F3] rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm text-[#7A1E24]/70">
                <span>Subtotal</span>
                <span className="font-medium">—</span>
              </div>
              <div className="flex justify-between text-sm text-[#7A1E24]/70">
                <span>Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="border-t border-[#FFD6DE] pt-2 flex justify-between font-bold text-[#7A1E24]">
                <span>Total</span>
                <span className="text-[#C82040]">—</span>
              </div>
            </div>
          </div>
        </div>

        {/* What's Next */}
        <div className="bg-white border border-[#FFD6DE] rounded-2xl p-6 mb-6">
          <h3 className="font-serif text-xl font-bold text-[#7A1E24] mb-4">What Happens Next?</h3>
          <div className="space-y-4">
            {[
              { step: '1', title: 'Order Confirmed', desc: 'Your order is confirmed and in our queue.' },
              { step: '2', title: 'Preparing', desc: 'We carefully pick and pack your items with love.' },
              { step: '3', title: 'Shipped', desc: 'Your order ships within 1–2 business days.' },
              { step: '4', title: 'Delivered', desc: 'Delivered to your door in 3–5 business days.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-[#C82040] text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <p className="font-semibold text-[#7A1E24] text-sm">{item.title}</p>
                  <p className="text-[#3D1012]/60 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Track */}
        <div className="bg-[#FFF0F3] border border-[#FFD6DE] rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <MessageCircle className="w-5 h-5 text-[#C82040]" />
            <h4 className="font-serif font-bold text-[#7A1E24]">Track Your Order</h4>
          </div>
          <p className="text-[#7A1E24]/60 text-sm mb-4">Message us on WhatsApp for real-time updates on your order.</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#C82040] text-white font-semibold py-3 rounded-xl hover:bg-[#A81835] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Track on WhatsApp
          </a>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/shop"
            className="flex items-center justify-center px-6 py-3 bg-[#C82040] text-white font-bold rounded-xl hover:bg-[#A81835] transition-colors"
          >
            Continue Shopping
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="flex items-center justify-center px-6 py-3 border-2 border-[#C82040] text-[#C82040] font-bold rounded-xl hover:bg-[#C82040] hover:text-white transition-colors"
          >
            Back to Home
          </Link>
        </div>

        <div className="text-center mt-8 text-[#7A1E24]/40 text-xs">
          Questions? Contact us at aimsha2966@gmail.com or WhatsApp +92 320 9548892
        </div>
      </div>
    </div>
  );
}
