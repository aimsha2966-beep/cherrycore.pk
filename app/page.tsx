import { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import BestSellers from '@/components/home/BestSellers';
import NewArrivals from '@/components/home/NewArrivals';
import CustomerReviews from '@/components/home/CustomerReviews';
import InstagramGallery from '@/components/home/InstagramGallery';
import FAQ from '@/components/home/FAQ';

export const metadata: Metadata = {
  title: 'CherryCore.pk | Soft Girl Essentials Delivered Across Pakistan',
  description:
    'Shop cute jewelry, hair accessories, beauty products, press-on nails & more at CherryCore.pk. Affordable soft girl essentials for Pakistani girls. Cash on delivery available.',
  keywords: [
    'cherry core',
    'soft girl accessories',
    'pakistan accessories',
    'cute jewelry pakistan',
    'press on nails pakistan',
    'hair accessories pakistan',
    'beauty products pakistan',
    'gift hampers pakistan',
    'affordable accessories',
    'coquette aesthetic',
  ],
  authors: [{ name: 'CherryCore.pk' }],
  creator: 'CherryCore.pk',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cherrycore.pk',
    siteName: 'CherryCore.pk',
    title: 'CherryCore.pk | Soft Girl Essentials Delivered Across Pakistan',
    description:
      'Cute jewelry, hair accessories, beauty, press-on nails & more. Delivered across Pakistan.',
    images: [
      {
        url: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg',
        width: 1200,
        height: 630,
        alt: 'CherryCore.pk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CherryCore.pk | Soft Girl Essentials',
    description: 'Cute accessories, beauty & nails. Delivered across Pakistan.',
    creator: '@cherrycorepk',
  },
};

export default function Home() {
  return (
    <main className="bg-[#FFF8F9]">
      {/* Hero Section */}
      <Hero />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Best Sellers */}
      <BestSellers />

      {/* New Arrivals */}
      <NewArrivals />

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* Instagram Gallery */}
      <InstagramGallery />

      {/* FAQ */}
      <FAQ />
    </main>
  );
}
