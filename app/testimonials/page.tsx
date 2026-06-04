import { TESTIMONIALS } from '@/lib/testimonials';
import { Star, Quote } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Customer Reviews | CherryCore.pk',
  description: 'Read what Pakistani girls say about CherryCore.pk. Verified reviews from happy customers across Pakistan.',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(rating)
              ? 'fill-[#D4A853] text-[#D4A853]'
              : i < rating
              ? 'fill-[#D4A853]/50 text-[#D4A853]'
              : 'text-gray-200 fill-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  featured = false,
}: {
  testimonial: (typeof TESTIMONIALS)[0];
  featured?: boolean;
}) {
  return (
    <div className={`relative bg-white border-2 border-[#FFD6DE] rounded-2xl p-6 hover:border-[#FFB3C1] hover:shadow-lg transition-all duration-300 h-full flex flex-col ${featured ? 'lg:col-span-2 shadow-xl' : ''}`}>
      <div className="absolute -top-4 left-5">
        <div className="w-8 h-8 bg-[#FFF0F3] rounded-full flex items-center justify-center border border-[#FFD6DE]">
          <Quote className="w-4 h-4 text-[#C82040]" />
        </div>
      </div>

      <div className="mb-4 pt-2">
        <StarRating rating={testimonial.rating} />
      </div>

      <p className={`text-[#3D1012]/70 leading-relaxed mb-6 flex-grow italic ${featured ? 'text-base' : 'text-sm'}`}>
        &ldquo;{testimonial.comment}&rdquo;
      </p>

      <div className="h-px w-10 bg-gradient-to-r from-[#C82040] to-[#FFB3C1] mb-4" />

      <div>
        <h4 className="font-serif font-bold text-[#7A1E24]">{testimonial.name}</h4>
        <p className="text-xs text-[#7A1E24]/50 mt-1">
          <span className="text-[#C82040] font-semibold">{testimonial.city}</span>
          {' '}&bull; {testimonial.productBought}
        </p>
        <p className="text-xs text-[#7A1E24]/40 mt-0.5">
          {new Date(testimonial.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="mt-4 inline-flex items-center gap-1.5 text-green-600 font-medium text-xs">
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        Verified Customer
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  const featuredTestimonial = TESTIMONIALS[0];
  const otherTestimonials = TESTIMONIALS.slice(1);

  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF0F3] to-[#FFF8F9]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-[#FFB3C1] via-[#C82040] to-[#7A1E24] rounded-full" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#7A1E24] mb-4">
            What Girls Are Saying
          </h1>
          <p className="text-lg text-[#7A1E24]/60 max-w-xl mx-auto">
            Real reviews from real customers across Pakistan — unfiltered and from the heart
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#C82040] font-semibold uppercase tracking-widest text-xs text-center mb-6">Featured Review</p>
          <TestimonialCard testimonial={featuredTestimonial} featured={true} />
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#FFF0F3]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} featured={false} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { value: '4.9★', label: 'Average Rating', sub: `From ${TESTIMONIALS.length} verified reviews` },
              { value: '1000+', label: 'Happy Customers', sub: 'From across Pakistan' },
              { value: '99%', label: 'Would Recommend', sub: 'To friends and family' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl border border-[#FFD6DE] p-8 text-center hover:shadow-lg hover:border-[#FFB3C1] transition-all">
                <div className="font-serif text-4xl font-bold text-[#C82040] mb-2">{stat.value}</div>
                <p className="text-[#7A1E24] font-semibold">{stat.label}</p>
                <p className="text-xs text-[#7A1E24]/50 mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#7A1E24] to-[#C82040]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-white mb-4">
            Ready to Shop?
          </h2>
          <p className="text-white/70 mb-8">
            Join thousands of happy girls who love their CherryCore picks
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="px-8 py-4 bg-white text-[#7A1E24] font-semibold rounded-xl hover:bg-[#FFF0F3] transition-colors">
              Shop Now
            </Link>
            <Link href="/custom-order" className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-[#7A1E24] transition-colors">
              Custom Order
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
