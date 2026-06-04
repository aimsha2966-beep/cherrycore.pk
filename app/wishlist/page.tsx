'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingCart, ArrowRight } from 'lucide-react';

export default function WishlistPage() {
  const { state, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();

  const handleMoveToCart = (productId: string) => {
    const product = state.items.find((item) => item.id === productId);
    if (product) {
      addItem(product);
      removeFromWishlist(productId);
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8F9] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-[#FFF0F3] rounded-full flex items-center justify-center border-2 border-[#FFD6DE]">
                <Heart className="w-12 h-12 text-[#FFB3C1]" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="font-serif text-4xl font-bold text-[#7A1E24] mb-2">Your Wishlist is Empty</h1>
            <p className="text-[#7A1E24]/60 mb-8 text-lg">Save your favorite items here to buy later!</p>
            <Link href="/shop" className="inline-flex items-center justify-center px-8 py-3 bg-[#C82040] text-white font-semibold rounded-xl hover:bg-[#A81835] transition-colors">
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
          <div>
            <h1 className="font-serif text-4xl font-bold text-[#7A1E24]">My Wishlist</h1>
            <p className="text-[#7A1E24]/50 text-sm mt-1">
              {state.items.length} {state.items.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {state.items.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-[#FFD6DE] rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#FFB3C1] transition-all duration-300"
            >
              <div className="relative h-52 bg-[#FFF0F3] overflow-hidden group">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {product.isNew && (
                  <div className="absolute top-3 left-3 bg-[#C82040] text-white px-2.5 py-1 rounded-full text-xs font-semibold">
                    New
                  </div>
                )}

                {product.isBestSeller && (
                  <div className="absolute top-3 right-3 bg-[#D4A853] text-white px-2.5 py-1 rounded-full text-xs font-semibold">
                    Best Seller
                  </div>
                )}

                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm bg-black/40 px-3 py-1 rounded-full">Out of Stock</span>
                  </div>
                )}
              </div>

              <div className="p-4">
                <p className="text-xs text-[#C82040] font-semibold uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="font-semibold text-[#3D1012] mb-1 line-clamp-2 text-sm">{product.name}</h3>
                <p className="text-xs text-[#7A1E24]/50 mb-3 line-clamp-2">{product.description}</p>

                <div className="flex items-center mb-3">
                  <div className="flex text-[#D4A853]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.round(product.rating) ? 'text-[#D4A853] text-xs' : 'text-gray-200 text-xs'}>★</span>
                    ))}
                  </div>
                  <span className="text-xs text-[#7A1E24]/40 ml-1.5">({product.reviewCount})</span>
                </div>

                <div className="mb-4">
                  <p className="text-xl font-bold text-[#7A1E24]">Rs.{product.price.toLocaleString()}</p>
                  {product.originalPrice && (
                    <p className="text-xs text-[#7A1E24]/40 line-through">Rs.{product.originalPrice.toLocaleString()}</p>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleMoveToCart(product.id)}
                    disabled={!product.inStock}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#C82040] text-white font-semibold py-2 rounded-xl hover:bg-[#A81835] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span className="hidden sm:inline">Move to Cart</span>
                    <span className="sm:hidden">Cart</span>
                  </button>

                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="px-3 py-2 border border-[#FFD6DE] text-[#C82040] rounded-xl hover:bg-[#FFF0F3] transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>

                {product.customizable && (
                  <p className="text-xs text-[#C82040] mt-2 font-semibold">Customizable</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#C82040] text-[#C82040] font-semibold rounded-xl hover:bg-[#C82040] hover:text-white transition-colors"
          >
            Continue Shopping
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
