'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { state, removeItem, updateQuantity, applyCoupon, removeCoupon } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');

    if (!couponInput.trim()) {
      setCouponError('Please enter a coupon code');
      return;
    }

    if (applyCoupon(couponInput)) {
      setCouponSuccess(`Coupon applied! You saved Rs.${state.discount.toLocaleString()}`);
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code. Try CHERRY10, WELCOME15, or GIRLY20');
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponInput('');
    setCouponError('');
    setCouponSuccess('');
  };

  const subtotal = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 1500;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8F9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="flex justify-center mb-6">
              <ShoppingBag className="w-24 h-24 text-[#FFB3C1]" strokeWidth={1} />
            </div>
            <h1 className="font-serif text-4xl font-bold text-[#7A1E24] mb-2">Your Cart is Empty</h1>
            <p className="text-[#7A1E24]/60 mb-8 text-lg">Add some cute accessories to your cart!</p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-3 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors"
            >
              Shop Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-8 bg-gradient-to-r from-[#C82040] to-[#FFB3C1] rounded-full" />
          <h1 className="font-serif text-4xl font-bold text-[#7A1E24]">Shopping Cart</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 bg-white rounded-2xl hover:shadow-md transition-all border border-[#FFD6DE]"
                >
                  <div className="flex-shrink-0 w-24 h-24 relative bg-[#FFF0F3] rounded-xl overflow-hidden border border-[#FFD6DE]">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-grow min-w-0">
                    <h3 className="font-semibold text-[#3D1012] truncate">{item.product.name}</h3>
                    <p className="text-sm text-[#7A1E24]/50 mb-2">{item.product.category}</p>

                    {item.customization && (
                      <p className="text-sm text-[#C82040] mb-2 truncate">
                        Customization: {Object.entries(item.customization)
                          .map(([key, val]) => `${key}: ${val}`)
                          .join(', ')}
                      </p>
                    )}

                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <p className="font-semibold text-[#7A1E24]">Rs.{(item.product.price * item.quantity).toLocaleString()}</p>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-[#FFF0F3] rounded-xl border border-[#FFD6DE]">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-2 hover:bg-[#FFD6DE] rounded-l-xl transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3 text-[#7A1E24]" />
                          </button>
                          <span className="w-8 text-center font-medium text-[#7A1E24] text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 hover:bg-[#FFD6DE] rounded-r-xl transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3 text-[#7A1E24]" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-colors"
                          aria-label="Remove from cart"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 bg-white border border-[#FFD6DE] rounded-2xl p-6">
              <h2 className="font-serif text-2xl font-bold text-[#7A1E24] mb-6">Order Summary</h2>

              <div className="flex justify-between mb-4 pb-4 border-b border-[#FFD6DE]">
                <span className="text-[#7A1E24]/70">Subtotal</span>
                <span className="font-semibold text-[#3D1012]">Rs.{subtotal.toLocaleString()}</span>
              </div>

              {/* Coupon Section */}
              <div className="mb-6 pb-6 border-b border-[#FFD6DE]">
                {!state.coupon ? (
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#7A1E24] mb-2">Coupon Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value.toUpperCase());
                          setCouponError('');
                          setCouponSuccess('');
                        }}
                        placeholder="Enter code"
                        className="flex-grow px-3 py-2 border border-[#FFD6DE] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C82040] text-sm"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        className="px-4 py-2 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors text-sm whitespace-nowrap"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-sm text-red-500">{couponError}</p>}
                    {couponSuccess && <p className="text-sm text-green-600">{couponSuccess}</p>}
                    <p className="text-xs text-[#7A1E24]/40">Try: CHERRY10, WELCOME15, GIRLY20</p>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-green-900">Coupon Applied</p>
                      <p className="text-base font-bold text-green-700">{state.coupon}</p>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-green-600 hover:text-green-700 font-semibold text-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {state.discount > 0 && (
                <div className="flex justify-between mb-4 pb-4 border-b border-[#FFD6DE]">
                  <span className="text-[#7A1E24]/70">Discount</span>
                  <span className="font-semibold text-green-600">-Rs.{state.discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between mb-4 pb-4 border-b border-[#FFD6DE]">
                <span className="text-[#7A1E24]/70">
                  Shipping
                  {subtotal >= freeShippingThreshold && <span className="text-green-600 text-xs ml-1">(Free!)</span>}
                </span>
                <span className="font-semibold text-[#3D1012]">
                  {state.shipping === 0 ? 'Free' : `Rs.${state.shipping.toLocaleString()}`}
                </span>
              </div>

              {subtotal < freeShippingThreshold && state.shipping > 0 && (
                <p className="text-xs text-[#7A1E24]/50 mb-4 bg-[#FFF0F3] rounded-lg px-3 py-2">
                  Add Rs.{(freeShippingThreshold - subtotal).toLocaleString()} more for free shipping!
                </p>
              )}

              <div className="mb-6 pt-4 border-t-2 border-[#C82040]">
                <div className="flex justify-between items-center">
                  <span className="font-serif text-xl font-bold text-[#7A1E24]">Total</span>
                  <span className="font-serif text-xl font-bold text-[#C82040]">Rs.{state.total.toLocaleString()}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full text-center bg-[#C82040] text-white font-bold py-3 rounded-xl hover:bg-[#A81835] transition-colors mb-4"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/shop"
                className="block text-center text-[#C82040] font-semibold hover:text-[#7A1E24] transition-colors text-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
