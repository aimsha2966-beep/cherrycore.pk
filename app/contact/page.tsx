import { Phone, MessageCircle, Mail, MapPin, Clock, Instagram } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us | CherryCore.pk',
  description: 'Get in touch with CherryCore.pk. Order on WhatsApp, email us, or fill out the contact form. Fast replies guaranteed.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF0F3] to-[#FFF8F9]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-[#FFB3C1] via-[#C82040] to-[#7A1E24] rounded-full" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#7A1E24] mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-[#7A1E24]/60 max-w-xl mx-auto">
            Questions about your order, custom requests, or just want to say hi? We love hearing from you!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6 text-center hover:shadow-lg hover:border-[#FFB3C1] transition-all duration-300 group">
              <div className="w-12 h-12 mx-auto mb-4 bg-[#FFD6DE] rounded-full flex items-center justify-center group-hover:bg-[#C82040] transition-colors duration-300">
                <MessageCircle className="w-5 h-5 text-[#7A1E24] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#7A1E24] mb-1">WhatsApp</h3>
              <p className="text-xs text-[#7A1E24]/50 mb-3">Fast replies, order here!</p>
              <a href="https://wa.me/923209548892" target="_blank" rel="noopener noreferrer"
                className="text-[#C82040] font-semibold text-sm hover:text-[#7A1E24] transition-colors">
                +92 320 9548892
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6 text-center hover:shadow-lg hover:border-[#FFB3C1] transition-all duration-300 group">
              <div className="w-12 h-12 mx-auto mb-4 bg-[#FFD6DE] rounded-full flex items-center justify-center group-hover:bg-[#C82040] transition-colors duration-300">
                <Mail className="w-5 h-5 text-[#7A1E24] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#7A1E24] mb-1">Email</h3>
              <p className="text-xs text-[#7A1E24]/50 mb-3">Reply within 24 hours</p>
              <a href="mailto:aimsha2966@gmail.com"
                className="text-[#C82040] font-semibold text-sm hover:text-[#7A1E24] transition-colors break-all">
                aimsha2966@gmail.com
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6 text-center hover:shadow-lg hover:border-[#FFB3C1] transition-all duration-300 group">
              <div className="w-12 h-12 mx-auto mb-4 bg-[#FFD6DE] rounded-full flex items-center justify-center group-hover:bg-[#C82040] transition-colors duration-300">
                <Instagram className="w-5 h-5 text-[#7A1E24] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#7A1E24] mb-1">Instagram</h3>
              <p className="text-xs text-[#7A1E24]/50 mb-3">DMs open always</p>
              <a href="https://instagram.com/cherrycore.pk" target="_blank" rel="noopener noreferrer"
                className="text-[#C82040] font-semibold text-sm hover:text-[#7A1E24] transition-colors">
                @cherrycore.pk
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6 text-center hover:shadow-lg hover:border-[#FFB3C1] transition-all duration-300 group">
              <div className="w-12 h-12 mx-auto mb-4 bg-[#FFD6DE] rounded-full flex items-center justify-center group-hover:bg-[#C82040] transition-colors duration-300">
                <Clock className="w-5 h-5 text-[#7A1E24] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#7A1E24] mb-1">Hours</h3>
              <p className="text-xs text-[#7A1E24]/50 mb-1">Mon – Sat</p>
              <p className="text-[#C82040] font-semibold text-sm">10 AM – 9 PM PKT</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form */}
            <div className="bg-white rounded-2xl border border-[#FFD6DE] p-8">
              <h2 className="font-serif text-2xl font-bold text-[#7A1E24] mb-6">
                Send a Message
              </h2>
              <ContactForm />
            </div>

            {/* Info panel */}
            <div className="space-y-6">
              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-br from-[#7A1E24] to-[#C82040] rounded-2xl p-8 text-white">
                <h3 className="font-serif text-xl font-bold mb-3">Easiest Way to Order</h3>
                <p className="text-white/80 text-sm mb-5 leading-relaxed">
                  The fastest way to place an order or ask questions is on WhatsApp. Just send us a message with the product name and we&apos;ll handle everything!
                </p>
                <a
                  href={`https://wa.me/923209548892?text=${encodeURIComponent('Hi CherryCore.pk! I would like to order a product.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#7A1E24] font-semibold px-6 py-3 rounded-full text-sm hover:bg-[#FFF0F3] transition-colors"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Payment info */}
              <div className="bg-white rounded-2xl border border-[#FFD6DE] p-6">
                <h3 className="font-serif text-lg font-bold text-[#7A1E24] mb-4">Payment Methods</h3>
                <ul className="space-y-2 text-sm text-[#3D1012]/70">
                  {['Cash on Delivery (COD)', 'EasyPaisa', 'JazzCash', 'Bank Transfer'].map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C82040]" />
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#7A1E24]/50 mt-4 pt-4 border-t border-[#FFD6DE]">
                  EasyPaisa / JazzCash payment number: <strong className="text-[#7A1E24]">03004323930</strong>
                </p>
              </div>

              {/* Delivery info */}
              <div className="bg-[#FFF0F3] rounded-2xl border border-[#FFD6DE] p-6">
                <h3 className="font-serif text-lg font-bold text-[#7A1E24] mb-2">Delivery Info</h3>
                <p className="text-sm text-[#3D1012]/70">
                  Pakistan-wide delivery in 3–5 working days. Free delivery on orders above Rs.1,500.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
