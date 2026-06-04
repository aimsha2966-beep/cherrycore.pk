'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { CheckCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';

type PaymentMethod = 'cod' | 'easypaisa' | 'jazzcash' | 'bank_transfer';

const PAKISTANI_CITIES = [
  'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad',
  'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala',
  'Hyderabad', 'Bahawalpur', 'Sargodha', 'Abbottabad',
];

export default function CheckoutPage() {
  const router = useRouter();
  const { state, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Lahore',
    province: '',
    postalCode: '',
    specialInstructions: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.email.includes('@')) newErrors.email = 'Valid email is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.province.trim()) newErrors.province = 'Province is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleContinueStep1 = () => {
    if (validateStep1()) setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const orderId = `CC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    clearCart();
    router.push(`/checkout/confirmation?orderId=${orderId}`);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8F9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-20">
          <h1 className="font-serif text-4xl font-bold text-[#7A1E24] mb-4">Your Cart is Empty</h1>
          <p className="text-[#7A1E24]/60 mb-8">Add items to your cart before checking out.</p>
          <Link href="/shop" className="inline-block px-8 py-3 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const inputClass = (field: string) =>
    `w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C82040] transition-colors ${
      errors[field] ? 'border-red-400' : 'border-[#FFD6DE]'
    }`;

  return (
    <div className="min-h-screen bg-[#FFF8F9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-8 bg-gradient-to-r from-[#C82040] to-[#FFB3C1] rounded-full" />
          <h1 className="font-serif text-4xl font-bold text-[#7A1E24]">Checkout</h1>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center mb-10 max-w-sm">
          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-[#C82040] text-white' : 'bg-[#FFD6DE] text-[#7A1E24]'}`}>1</div>
            <span className={`text-xs mt-1 font-medium ${step >= 1 ? 'text-[#7A1E24]' : 'text-[#7A1E24]/40'}`}>Shipping</span>
          </div>
          <div className={`flex-1 h-1 mx-2 rounded-full ${step >= 2 ? 'bg-[#C82040]' : 'bg-[#FFD6DE]'}`} />
          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-[#C82040] text-white' : 'bg-[#FFD6DE] text-[#7A1E24]'}`}>2</div>
            <span className={`text-xs mt-1 font-medium ${step >= 2 ? 'text-[#7A1E24]' : 'text-[#7A1E24]/40'}`}>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white border border-[#FFD6DE] rounded-2xl p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#7A1E24] mb-6">Shipping & Contact</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Full Name *</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className={inputClass('fullName')} placeholder="Your full name" />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Phone Number *</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className={inputClass('phone')} placeholder="03XX-XXXXXXX" />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Email Address *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={inputClass('email')} placeholder="your@email.com" />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Street Address *</label>
                    <textarea name="address" value={formData.address} onChange={handleInputChange} rows={2} className={`${inputClass('address')} resize-none`} placeholder="Your complete address" />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">City *</label>
                      <select name="city" value={formData.city} onChange={handleInputChange} className={inputClass('city')}>
                        {PAKISTANI_CITIES.map((city) => <option key={city} value={city}>{city}</option>)}
                      </select>
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Province *</label>
                      <input type="text" name="province" value={formData.province} onChange={handleInputChange} className={inputClass('province')} placeholder="e.g., Punjab" />
                      {errors.province && <p className="text-red-500 text-xs mt-1">{errors.province}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Postal Code *</label>
                      <input type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} className={inputClass('postalCode')} placeholder="00000" />
                      {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Special Instructions (Optional)</label>
                    <textarea name="specialInstructions" value={formData.specialInstructions} onChange={handleInputChange} rows={2} className="w-full px-4 py-2.5 border border-[#FFD6DE] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C82040] resize-none" placeholder="E.g., gift wrapping, leave at door…" />
                  </div>

                  <button onClick={handleContinueStep1} className="w-full bg-[#C82040] text-white font-bold py-3 rounded-xl hover:bg-[#A81835] transition-colors mt-2">
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white border border-[#FFD6DE] rounded-2xl p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-[#7A1E24] mb-6">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    {
                      value: 'cod',
                      label: 'Cash on Delivery (COD)',
                      description: 'Pay in cash when your order arrives',
                      detail: null,
                    },
                    {
                      value: 'easypaisa',
                      label: 'EasyPaisa',
                      description: 'Send payment to:',
                      detail: '03004323930',
                    },
                    {
                      value: 'jazzcash',
                      label: 'JazzCash',
                      description: 'Send payment to:',
                      detail: '03004323930',
                    },
                    {
                      value: 'bank_transfer',
                      label: 'Bank Transfer',
                      description: 'Contact us on WhatsApp for bank details',
                      detail: null,
                    },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                        paymentMethod === option.value ? 'border-[#C82040] bg-[#FFF0F3]' : 'border-[#FFD6DE] hover:border-[#FFB3C1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={paymentMethod === option.value}
                        onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                        className="mt-1 w-4 h-4 accent-[#C82040]"
                      />
                      <div className="ml-3">
                        <p className="font-semibold text-[#3D1012]">{option.label}</p>
                        <p className="text-sm text-[#7A1E24]/60">{option.description}</p>
                        {option.detail && (
                          <p className="text-sm font-bold text-[#C82040] mt-0.5">{option.detail}</p>
                        )}
                        {option.value !== 'cod' && option.value !== 'bank_transfer' && (
                          <p className="text-xs text-[#7A1E24]/40 mt-1">Include order reference in transfer note</p>
                        )}
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">
                  <button onClick={() => setStep(1)} className="flex-1 px-6 py-3 border-2 border-[#FFD6DE] text-[#7A1E24] font-bold rounded-xl hover:bg-[#FFF0F3] transition-colors">
                    Back
                  </button>
                  <button onClick={handlePlaceOrder} disabled={loading} className="flex-1 px-6 py-3 bg-[#C82040] text-white font-bold rounded-xl hover:bg-[#A81835] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
                    {loading ? 'Processing...' : 'Place Order'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 bg-white border border-[#FFD6DE] rounded-2xl p-6">
              <h3 className="font-serif text-xl font-bold text-[#7A1E24] mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6 pb-6 border-b border-[#FFD6DE]">
                {state.items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="font-medium text-[#3D1012] truncate">{item.product.name}</p>
                      <p className="text-[#7A1E24]/50">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-[#7A1E24] whitespace-nowrap">Rs.{(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mb-3 pb-3 border-b border-[#FFD6DE]">
                <span className="text-[#7A1E24]/70">Subtotal</span>
                <span className="font-semibold text-[#3D1012]">Rs.{subtotal.toLocaleString()}</span>
              </div>

              {state.discount > 0 && (
                <div className="flex justify-between mb-3 pb-3 border-b border-[#FFD6DE]">
                  <span className="text-[#7A1E24]/70">Discount</span>
                  <span className="font-semibold text-green-600">-Rs.{state.discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between mb-4 pb-4 border-b border-[#FFD6DE]">
                <span className="text-[#7A1E24]/70">Shipping</span>
                <span className="font-semibold text-[#3D1012]">{state.shipping === 0 ? 'Free' : `Rs.${state.shipping.toLocaleString()}`}</span>
              </div>

              <div className="pt-2 border-t-2 border-[#C82040]">
                <div className="flex justify-between items-center">
                  <span className="font-serif font-bold text-[#7A1E24]">Total</span>
                  <span className="font-serif text-xl font-bold text-[#C82040]">Rs.{state.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
