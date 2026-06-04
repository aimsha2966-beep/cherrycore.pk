'use client';

import { useState, FormEvent } from 'react';
import { CheckCircle, Clock, Package, MessageCircle } from 'lucide-react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  productType: string;
  occasion: string;
  colorPreferences: string;
  specialInstructions: string;
  budgetRange: string;
  referralSource: string;
}

const FAQ_ITEMS = [
  {
    question: 'How long does a custom order take?',
    answer: 'Most custom orders are ready in 3–5 business days. Rush orders (1–2 days) are available — just let us know when ordering on WhatsApp.',
  },
  {
    question: 'Can I get my name or initials on jewelry?',
    answer: 'Yes! Initial necklaces, name bracelets, and personalized accessories are some of our most popular custom items. Message us on WhatsApp for details.',
  },
  {
    question: 'What is the minimum order for custom items?',
    answer: 'There is no strict minimum — we take custom requests starting from Rs.300. Just describe what you want and we\'ll quote you a fair price.',
  },
  {
    question: 'Can I request a custom gift hamper?',
    answer: 'Absolutely! Custom gift hampers are our specialty. We can curate a hamper for birthdays, anniversaries, graduations, or any occasion within your budget.',
  },
  {
    question: 'What payment do you accept for custom orders?',
    answer: 'We accept Cash on Delivery, EasyPaisa, JazzCash (03004323930), and bank transfer. A 50% advance is required for orders above Rs.1,000.',
  },
  {
    question: 'Can I send a reference photo?',
    answer: 'Yes, please do! Send us photos of what you have in mind on WhatsApp (+92 320 9548892) and we\'ll let you know if we can recreate it.',
  },
];

export default function CustomOrderPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    productType: '',
    occasion: '',
    colorPreferences: '',
    specialInstructions: '',
    budgetRange: '',
    referralSource: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      setTimeout(() => {
        const message = `Hi CherryCore.pk! I would like a custom order for: ${formData.productType}. My name is ${formData.name}. Budget: ${formData.budgetRange}. Please get back to me.`;
        window.open(`https://wa.me/923209548892?text=${encodeURIComponent(message)}`, '_blank');
      }, 2000);
    }, 1500);
  };

  const inputClass = 'w-full px-4 py-3 border-2 border-[#FFD6DE] rounded-xl focus:border-[#C82040] focus:outline-none transition-colors text-[#3D1012]';

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FFF8F9] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-[#FFF0F3] rounded-full flex items-center justify-center border-2 border-[#C82040]">
              <CheckCircle className="w-12 h-12 text-[#C82040]" />
            </div>
          </div>
          <h1 className="font-serif text-4xl font-bold text-[#7A1E24] mb-4">Request Received!</h1>
          <p className="text-[#7A1E24]/60 mb-6 leading-relaxed">
            Thank you! We&apos;ll review your request and be in touch shortly. You&apos;re being redirected to WhatsApp for a direct chat with us.
          </p>
          <div className="bg-white rounded-2xl border border-[#FFD6DE] p-4 mb-6 text-left">
            <p className="text-xs text-[#7A1E24]/50 mb-1 uppercase tracking-widest">Your Request</p>
            <p className="text-[#C82040] font-semibold">{formData.productType}</p>
            <p className="text-[#7A1E24] mt-1 font-medium">{formData.name}</p>
            <p className="text-[#7A1E24]/60 text-sm">{formData.phone}</p>
          </div>
          <a href="/" className="inline-block px-8 py-3 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF0F3] to-[#FFF8F9]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-[#FFB3C1] via-[#C82040] to-[#7A1E24] rounded-full" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#7A1E24] mb-4">
            Custom Order
          </h1>
          <p className="text-lg text-[#7A1E24]/60 max-w-xl mx-auto">
            Want something unique? Tell us your vision and we&apos;ll create it just for you — jewelry, hampers, accessories, and more
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#FFD6DE]">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: MessageCircle, step: '1', title: 'Fill the Form', desc: 'Describe what you want, your occasion, and budget' },
              { icon: Clock, step: '2', title: 'We Chat on WhatsApp', desc: 'Our team reaches out to finalize design and confirm order' },
              { icon: Package, step: '3', title: 'Receive It', desc: 'Custom item delivered to your door in 3–5 business days' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#FFF0F3] rounded-full flex items-center justify-center border-2 border-[#C82040]">
                    <Icon className="w-5 h-5 text-[#C82040]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#C82040] uppercase tracking-widest mb-0.5">Step {item.step}</p>
                    <h3 className="font-serif font-bold text-[#7A1E24]">{item.title}</h3>
                    <p className="text-sm text-[#3D1012]/60 mt-1">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6">
              <h3 className="font-serif text-xl font-bold text-[#7A1E24] mb-5 pb-3 border-b border-[#FFD6DE]">
                Your Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className={inputClass} placeholder="e.g., Ayesha Khan" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className={inputClass} placeholder="+92 300 1234567" />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Email (Optional)</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={inputClass} placeholder="ayesha@example.com" />
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6">
              <h3 className="font-serif text-xl font-bold text-[#7A1E24] mb-5 pb-3 border-b border-[#FFD6DE]">
                Order Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Product Type *</label>
                  <select name="productType" value={formData.productType} onChange={handleInputChange} required className={inputClass}>
                    <option value="">Select a type</option>
                    <option value="Custom Jewelry">Custom Jewelry</option>
                    <option value="Gift Hamper">Gift Hamper</option>
                    <option value="Hair Accessories">Hair Accessories</option>
                    <option value="Press-On Nails">Press-On Nails</option>
                    <option value="Beauty Bundle">Beauty Bundle</option>
                    <option value="Accessories">Cute Accessories</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Occasion *</label>
                  <select name="occasion" value={formData.occasion} onChange={handleInputChange} required className={inputClass}>
                    <option value="">Select occasion</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Eid Gift">Eid Gift</option>
                    <option value="Graduation">Graduation</option>
                    <option value="Just Because">Just Because</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Color Preferences</label>
                  <input type="text" name="colorPreferences" value={formData.colorPreferences} onChange={handleInputChange} className={inputClass} placeholder="e.g., Pink, White, Cherry" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Budget Range *</label>
                  <select name="budgetRange" value={formData.budgetRange} onChange={handleInputChange} required className={inputClass}>
                    <option value="">Select budget</option>
                    <option value="Under Rs.500">Under Rs.500</option>
                    <option value="Rs.500 – Rs.1,000">Rs.500 – Rs.1,000</option>
                    <option value="Rs.1,000 – Rs.2,000">Rs.1,000 – Rs.2,000</option>
                    <option value="Above Rs.2,000">Above Rs.2,000</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">Tell Us Your Vision</label>
                <textarea name="specialInstructions" value={formData.specialInstructions} onChange={handleInputChange} rows={4} className={`${inputClass} resize-none`} placeholder="Describe your idea in detail — colors, style, names to include, inspiration images, etc." />
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-[#7A1E24] mb-1.5">How did you find us?</label>
                <select name="referralSource" value={formData.referralSource} onChange={handleInputChange} className={inputClass}>
                  <option value="">Select an option</option>
                  <option value="Instagram">Instagram</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Friend">Friend Recommendation</option>
                  <option value="Google">Google Search</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#C82040] hover:bg-[#A81835] text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg">
              {loading ? 'Submitting...' : 'Submit Custom Order Request'}
            </button>
            <p className="text-center text-sm text-[#7A1E24]/50">
              We&apos;ll contact you on WhatsApp within a few hours
            </p>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFF0F3]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-[#7A1E24] mb-8 text-center">FAQs</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={index}
                className="group border-2 border-[#FFD6DE] rounded-2xl overflow-hidden hover:border-[#FFB3C1] transition-colors"
              >
                <summary className="px-5 py-4 cursor-pointer font-semibold text-[#7A1E24] flex justify-between items-center bg-white group-open:bg-[#FFF0F3] transition-colors text-sm">
                  {item.question}
                  <span className="text-[#C82040] group-open:rotate-180 transition-transform duration-300 flex-shrink-0 ml-2">▼</span>
                </summary>
                <div className="px-5 py-4 text-[#3D1012]/70 text-sm leading-relaxed border-t-2 border-[#FFD6DE]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-serif text-2xl font-bold text-[#7A1E24] mb-3">Prefer to Chat Directly?</h2>
          <p className="text-[#7A1E24]/60 mb-6 text-sm">WhatsApp us and we&apos;ll help you plan the perfect custom order</p>
          <a
            href="https://wa.me/923209548892"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
