import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Sparkles, Gift, Award, Star, Package, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | CherryCore.pk',
  description: 'Discover the story behind CherryCore.pk — your go-to destination for soft girl essentials, cute accessories, and beauty products in Pakistan.',
  openGraph: {
    title: 'About CherryCore.pk',
    description: 'Soft girl essentials, affordable accessories, and beauty products — delivered across Pakistan.',
    images: [{ url: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg' }],
  },
};

const Values = [
  {
    icon: Sparkles,
    title: 'Curated Picks',
    description: 'Every product is handpicked by us to match the soft girl aesthetic you love — only the cutest makes it in.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'We put genuine care into every order, from packaging with ribbon to adding a personal thank-you note.',
  },
  {
    icon: Gift,
    title: 'Gifting Made Easy',
    description: 'Our gift-ready packaging means every order from us arrives looking like a present, because it is one.',
  },
  {
    icon: Award,
    title: 'Affordable & Cute',
    description: 'Looking cute shouldn\'t break the bank. Our prices start at Rs.150 so every girl can enjoy the aesthetic.',
  },
];

const Stats = [
  { value: '1000+', label: 'Happy Customers' },
  { value: '34+', label: 'Products' },
  { value: '6', label: 'Categories' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF0F3] to-[#FFF8F9]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-[#FFB3C1] via-[#C82040] to-[#7A1E24] rounded-full" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#7A1E24] mb-4">
            Our Story
          </h1>
          <p className="text-lg text-[#7A1E24]/60 max-w-xl mx-auto">
            A small Pakistan-based shop obsessed with cute accessories, soft aesthetics, and making every girl feel special
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl border border-[#FFD6DE]">
              <Image
                src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="CherryCore.pk founder"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 w-8 bg-gradient-to-r from-[#C82040] to-[#FFB3C1] rounded-full" />
                <span className="text-[#C82040] font-semibold text-sm uppercase tracking-widest">Est. 2023</span>
              </div>
              <h2 className="font-serif text-4xl font-bold text-[#7A1E24]">
                From a Girl Who Just Loved Cute Things
              </h2>
              <div className="space-y-4 text-[#3D1012]/70 leading-relaxed">
                <p>
                  CherryCore.pk started as a personal Instagram page in 2023 — a way to share the cutest accessories, jewelry finds, and beauty picks with friends. When strangers started asking "where can I buy this?", the answer became CherryCore.pk.
                </p>
                <p>
                  Based in Pakistan and run by girls who live the soft girl aesthetic every day, we know exactly what Pakistani girls are looking for: affordable, cute, and delivered fast. That's our promise.
                </p>
                <p>
                  Every product in our store is something we'd actually wear or gift ourselves. If it doesn't pass the "would I buy this?" test, it doesn't make it to our shelves. That's why our customers keep coming back.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#7A1E24] to-[#C82040]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-4xl font-bold text-white mb-1">{stat.value}</div>
                <p className="text-white/70 font-medium text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-1 w-8 bg-gradient-to-r from-[#C82040] to-[#FFB3C1] rounded-full" />
              <h2 className="font-serif text-4xl font-bold text-[#7A1E24]">What We Stand For</h2>
              <div className="h-1 w-8 bg-gradient-to-r from-[#FFB3C1] to-[#C82040] rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="bg-white rounded-2xl border border-[#FFD6DE] p-6 hover:shadow-lg hover:border-[#FFB3C1] transition-all duration-300 group">
                  <div className="w-12 h-12 bg-[#FFD6DE] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#C82040] transition-colors duration-300">
                    <Icon className="w-6 h-6 text-[#7A1E24] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#7A1E24] mb-2">{value.title}</h3>
                  <p className="text-[#3D1012]/60 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FFF0F3]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-[#7A1E24] mb-2">How It Works</h2>
            <p className="text-[#7A1E24]/60">From browsing to your doorstep in a few simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Star, step: '01', title: 'Browse & Choose', desc: 'Explore our collection of jewelry, accessories, beauty, nails, and gifts. Find what you love.' },
              { icon: MessageCircle, step: '02', title: 'Order on WhatsApp', desc: 'Message us on WhatsApp with your order. We\'ll confirm availability and payment in minutes.' },
              { icon: Package, step: '03', title: 'Receive & Enjoy', desc: 'Your order arrives in 3–5 days in our signature pink packaging, ready to unbox.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="w-16 h-16 bg-white rounded-full border-2 border-[#C82040] flex items-center justify-center shadow-lg">
                      <Icon className="w-7 h-7 text-[#C82040]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-[#C82040] rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#7A1E24] mb-2">{item.title}</h3>
                  <p className="text-[#3D1012]/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-[#7A1E24] mb-4">
            Ready to Find Your Next Favorite?
          </h2>
          <p className="text-[#7A1E24]/60 mb-8 text-lg">
            Browse our full collection or send us a message on WhatsApp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="px-8 py-4 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors">
              Shop Now
            </Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-[#C82040] text-[#C82040] font-semibold rounded-xl hover:bg-[#C82040] hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
