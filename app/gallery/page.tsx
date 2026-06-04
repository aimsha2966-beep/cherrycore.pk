'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, MessageCircle, Heart, ShoppingBag } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  price?: string;
  tall?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    title: 'Gold Twisted Knot Earrings',
    caption: 'Matte gold twisted stud earrings — minimalist glam that goes with every outfit',
    category: 'Jewelry',
    image: '/ffffffffffffffffffffffffffffff.PNG',
    price: 'Rs.349',
    tall: false,
  },
  {
    id: '2',
    title: 'Purple Dream Gift Set',
    caption: 'Butterfly "Make a Wish" necklace + marble scrunchie + crystal bracelet — the cutest gift combo',
    category: 'Gifts',
    image: '/g.PNG',
    price: 'Rs.1,299',
    tall: true,
  },
  {
    id: '3',
    title: 'Open Heart Pendant Necklace',
    caption: 'Dainty silver open hearts on cord chains — comes as a pair, perfect for you and your bestie',
    category: 'Jewelry',
    image: '/fahhhhhhhhhhhhhh.PNG',
    price: 'Rs.699',
    tall: true,
  },
  {
    id: '4',
    title: 'Romantic Cool Mauve Nails',
    caption: '"Make Beauty More Simple" — 12pcs mauve almond press-ons, salon look at home',
    category: 'Nails',
    image: '/real.PNG',
    price: 'Rs.499',
    tall: false,
  },
  {
    id: '5',
    title: 'Pink Candy Gloss Gift Box',
    caption: 'Nykaa Candy Gloss + fluffy butterfly clip + pearl clips + flower scrunchie — every girl\'s dream unboxing',
    category: 'Gifts',
    image: '/lll.PNG',
    price: 'Rs.1,799',
    tall: false,
  },
  {
    id: '6',
    title: 'Pearl Choker Set',
    caption: 'Freshwater pearl choker with gold rosette charm — delicate and dreamy',
    category: 'Jewelry',
    image: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.599',
    tall: true,
  },
  {
    id: '7',
    title: 'Satin Bow Hair Clip',
    caption: 'Oversized satin bow clip in 6 gorgeous shades — the soft girl staple',
    category: 'Hair',
    image: 'https://images.pexels.com/photos/3189139/pexels-photo-3189139.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.199',
    tall: false,
  },
  {
    id: '8',
    title: 'Cherry Red Coffin Nails',
    caption: 'Bold cherry red long coffins — make a statement, stay iconic',
    category: 'Nails',
    image: 'https://images.pexels.com/photos/939836/pexels-photo-939836.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.649',
    tall: false,
  },
  {
    id: '9',
    title: 'Dried Rose Bouquet',
    caption: 'Dried roses with pampas grass — timeless beauty that lasts forever',
    category: 'Gifts',
    image: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.1,299',
    tall: true,
  },
  {
    id: '10',
    title: 'Rose Petal Lip Gloss',
    caption: 'Hydrating rose-tinted gloss — non-sticky, all-day shine',
    category: 'Beauty',
    image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.350',
    tall: false,
  },
  {
    id: '11',
    title: 'Cherry Claw Clip Set',
    caption: 'Set of 3 cherry claw clips — red, pink, cream. Cute and functional',
    category: 'Hair',
    image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.350',
    tall: true,
  },
  {
    id: '12',
    title: 'Crystal Hoop Earrings',
    caption: 'Crystal-studded rose gold hoops — school to dinner, always perfect',
    category: 'Jewelry',
    image: 'https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.399',
    tall: false,
  },
  {
    id: '13',
    title: 'Cherry Blush Palette',
    caption: '4-shade blush in cherry, coral, peach & rose — buildable glow for every complexion',
    category: 'Beauty',
    image: 'https://images.pexels.com/photos/2253833/pexels-photo-2253833.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.749',
    tall: true,
  },
  {
    id: '14',
    title: 'Velvet Ribbon Hair Bow',
    caption: 'Large velvet barrette bow — the coquette aesthetic in one accessory',
    category: 'Hair',
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.349',
    tall: false,
  },
  {
    id: '15',
    title: 'Cherry Phone Charm',
    caption: 'Beaded cherry + heart phone charm — attach to your case for an instant aesthetic upgrade',
    category: 'Accessories',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.249',
    tall: false,
  },
  {
    id: '16',
    title: 'Name Initial Necklace',
    caption: 'Gold-filled letter necklace personalized with your initial — the most meaningful gift',
    category: 'Jewelry',
    image: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.799',
    tall: true,
  },
  {
    id: '17',
    title: 'Floral 3D Nail Art',
    caption: 'Hand-painted florals with pearl accents — Korean nail art at your fingertips',
    category: 'Nails',
    image: 'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.799',
    tall: false,
  },
  {
    id: '18',
    title: 'Coquette Keychain',
    caption: 'Plush cherry keychain with a mini bow — instant coquette bag upgrade',
    category: 'Accessories',
    image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.299',
    tall: false,
  },
  {
    id: '19',
    title: 'Scrunchie Pack — Soft Girl',
    caption: '5-pack satin scrunchies in blush, cream, lavender, pink & burgundy — gentle on hair, gorgeous on wrist',
    category: 'Hair',
    image: 'https://images.pexels.com/photos/3993453/pexels-photo-3993453.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.250',
    tall: true,
  },
  {
    id: '20',
    title: 'Y2K Star Sunglasses',
    caption: 'Retro star-shaped tinted sunnies in pink, blue & yellow — UV400 + 100% iconic',
    category: 'Accessories',
    image: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: 'Rs.599',
    tall: false,
  },
];

const CATEGORIES = ['All', 'Jewelry', 'Hair', 'Nails', 'Beauty', 'Gifts', 'Accessories'];

const CATEGORY_COLORS: Record<string, string> = {
  Jewelry: 'bg-[#FFD6DE] text-[#7A1E24]',
  Hair: 'bg-[#FFF0F3] text-[#C82040]',
  Nails: 'bg-[#FFE4EC] text-[#7A1E24]',
  Beauty: 'bg-pink-100 text-pink-700',
  Gifts: 'bg-[#FFF0F3] text-[#C82040]',
  Accessories: 'bg-[#FFD6DE] text-[#7A1E24]',
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF0F3] to-[#FFF8F9]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-5">
            <div className="h-1 w-20 bg-gradient-to-r from-[#FFB3C1] via-[#C82040] to-[#7A1E24] rounded-full" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#7A1E24] mb-3">
            Our Gallery
          </h1>
          <p className="text-[#7A1E24]/60 text-lg">
            Everything you see is available to order — tap any photo to shop
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#FFD6DE] py-3 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full font-medium text-sm transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#C82040] text-white shadow-md shadow-[#C82040]/30'
                  : 'bg-[#FFF0F3] text-[#7A1E24] hover:bg-[#FFD6DE]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Pinterest Masonry Grid */}
      <section className="py-8 px-3 sm:px-5 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid group cursor-pointer rounded-2xl overflow-hidden bg-white border border-[#FFD6DE] hover:border-[#FFB3C1] hover:shadow-xl shadow-sm transition-all duration-300"
                onClick={() => setSelectedImage(item)}
              >
                {/* Image */}
                <div className={`relative w-full overflow-hidden bg-[#FFF0F3] ${item.tall ? 'aspect-[3/4]' : 'aspect-square'}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3D1012]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Like button */}
                  <button
                    onClick={(e) => toggleLike(item.id, e)}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                  >
                    <Heart
                      size={14}
                      className={likedItems.has(item.id) ? 'text-[#C82040] fill-[#C82040]' : 'text-[#7A1E24]'}
                    />
                  </button>

                  {/* Price tag */}
                  {item.price && (
                    <div className="absolute bottom-2 left-2 bg-white/95 text-[#7A1E24] text-xs font-bold px-2 py-1 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {item.price}
                    </div>
                  )}
                </div>

                {/* Caption */}
                <div className="p-3">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0 ${CATEGORY_COLORS[item.category] || 'bg-gray-100 text-gray-600'}`}>
                      {item.category}
                    </span>
                    {item.price && (
                      <span className="text-xs font-bold text-[#C82040] flex-shrink-0">{item.price}</span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-[#3D1012] text-sm leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-[#7A1E24]/60 leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order CTA Banner */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-[#7A1E24] to-[#C82040] rounded-2xl p-8 text-center text-white">
            <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-90" />
            <h2 className="font-serif text-2xl font-bold mb-2">Love Something You See?</h2>
            <p className="text-white/70 text-sm mb-5">Order directly on WhatsApp or browse the full shop</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/923209548892"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#7A1E24] font-semibold px-6 py-2.5 rounded-xl hover:bg-[#FFF0F3] transition-colors"
              >
                <MessageCircle size={16} />
                Order on WhatsApp
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-white hover:text-[#7A1E24] transition-colors"
              >
                Browse Shop
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 bg-[#C82040] hover:bg-[#A81835] text-white p-2 rounded-full z-10 transition-colors shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Image */}
            <div className="relative w-full aspect-square bg-[#FFF0F3]">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                className="object-cover"
                sizes="500px"
              />
              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${CATEGORY_COLORS[selectedImage.category] || 'bg-white text-gray-800'}`}>
                  {selectedImage.category}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h2 className="font-serif text-xl font-bold text-[#7A1E24] leading-tight">{selectedImage.title}</h2>
                {selectedImage.price && (
                  <span className="text-xl font-bold text-[#C82040] flex-shrink-0">{selectedImage.price}</span>
                )}
              </div>
              <p className="text-[#3D1012]/60 text-sm leading-relaxed mb-5">
                {selectedImage.caption}
              </p>

              <div className="flex gap-3">
                <a
                  href={`https://wa.me/923209548892?text=${encodeURIComponent(`Hi CherryCore.pk! I saw "${selectedImage.title}" in your gallery (${selectedImage.price}) and I'd like to order it.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#C82040] hover:bg-[#A81835] text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
                <Link
                  href="/shop"
                  className="flex items-center justify-center gap-2 border-2 border-[#FFD6DE] text-[#7A1E24] hover:border-[#C82040] hover:text-[#C82040] font-semibold px-4 py-3 rounded-xl transition-colors"
                >
                  Shop
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
