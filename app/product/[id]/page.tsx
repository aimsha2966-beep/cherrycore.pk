'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Heart,
  ShoppingCart,
  MessageCircle,
  Share2,
  Minus,
  Plus,
  Check,
  Truck,
  ChevronRight,
} from 'lucide-react';

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;

  const product = PRODUCTS.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [customizationText, setCustomizationText] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FFF8F9] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold text-[#7A1E24] mb-2">
            Product Not Found
          </h1>
          <p className="text-[#7A1E24]/60 mb-6">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/shop">
            <Button className="bg-[#C82040] hover:bg-[#A81835] text-white">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.category === product.category &&
      p.id !== product.id
  ).slice(0, 3);

  const isWishlisted = isInWishlist(product.id);

  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center gap-2">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-lg ${
                i < Math.floor(rating) ? 'text-[#D4A853]' : 'text-gray-300'
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-sm text-[#7A1E24]/60">
          {rating.toFixed(1)} ({product.reviewCount} reviews)
        </span>
      </div>
    );
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi CherryCore.pk! I would like to order: ${product.name} (ID: ${productId}). Price: Rs.${product.price}`
    );
    window.open(`https://wa.me/923209548892?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-[#7A1E24]/60">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-[#C82040] transition-colors">
            Home
          </Link>
          <ChevronRight size={16} />
          <Link href="/shop" className="hover:text-[#C82040] transition-colors">
            Shop
          </Link>
          <ChevronRight size={16} />
          <Link href={`/shop?categories=${product.category}`} className="hover:text-[#C82040] transition-colors">
            {product.category}
          </Link>
          <ChevronRight size={16} />
          <span className="text-[#7A1E24] font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-[#FFF0F3] rounded-2xl overflow-hidden aspect-square group border border-[#FFD6DE]">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {product.isNew && (
                <Badge className="absolute top-4 left-4 bg-[#C82040] text-white">
                  New
                </Badge>
              )}
              {product.isBestSeller && (
                <Badge className="absolute top-4 left-4 mt-10 bg-[#D4A853] text-white">
                  Best Seller
                </Badge>
              )}
              {discountPercent > 0 && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  -{discountPercent}%
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === idx
                      ? 'border-[#C82040]'
                      : 'border-[#FFD6DE] hover:border-[#FFB3C1]'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {product.inStock ? (
                <Badge className="bg-green-100 text-green-700 border-green-300">
                  <Check size={14} className="mr-1" />
                  In Stock
                </Badge>
              ) : (
                <Badge className="bg-red-100 text-red-700 border-red-300">
                  Out of Stock
                </Badge>
              )}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="space-y-6 flex flex-col">
            {/* Category & Title */}
            <div>
              <Badge
                variant="outline"
                className="text-xs border-[#C82040] text-[#C82040] mb-3"
              >
                {product.category}
              </Badge>

              <h1 className="font-serif text-4xl font-bold text-[#3D1012] mb-2">
                {product.name}
              </h1>
              <p className="text-lg text-[#7A1E24]/60">{product.nameUrdu}</p>
            </div>

            {/* Rating */}
            <div className="border-b border-[#FFD6DE] pb-6">{renderRating(product.rating)}</div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-[#7A1E24]">
                  Rs.{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-[#7A1E24]/40 line-through">
                    Rs.{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {product.originalPrice && (
                <p className="text-sm text-green-600 font-medium">
                  Save Rs.{(product.originalPrice - product.price).toLocaleString()} ({discountPercent}%)
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-3 border-b border-[#FFD6DE] py-6">
              <p className="text-[#3D1012]/70 leading-relaxed">
                {product.description}
              </p>
              {product.material && (
                <div>
                  <span className="text-sm font-semibold text-[#7A1E24]">
                    Material:
                  </span>
                  <span className="text-sm text-[#3D1012]/70 ml-2">
                    {product.material}
                  </span>
                </div>
              )}
              {product.dimensions && (
                <div>
                  <span className="text-sm font-semibold text-[#7A1E24]">
                    Dimensions:
                  </span>
                  <span className="text-sm text-[#3D1012]/70 ml-2">
                    {product.dimensions}
                  </span>
                </div>
              )}
            </div>

            {/* Customization */}
            {product.customizable && (
              <div className="border-b border-[#FFD6DE] py-6 space-y-3">
                <h3 className="font-semibold text-[#7A1E24]">
                  Customization
                </h3>
                <Input
                  placeholder="Enter custom text (e.g., names, dates)"
                  value={customizationText}
                  onChange={(e) => setCustomizationText(e.target.value)}
                  className="border-[#FFD6DE] focus:border-[#C82040]"
                />
                <p className="text-xs text-[#7A1E24]/50">
                  Customize this product with your personal text
                </p>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#7A1E24]">
                Quantity:
              </span>
              <div className="flex items-center border border-[#FFD6DE] rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity === 1}
                  className="p-2 hover:bg-[#FFF0F3] disabled:opacity-50 transition-colors"
                >
                  <Minus size={18} className="text-[#7A1E24]" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                  }
                  className="w-12 text-center border-0 focus:outline-none text-[#7A1E24] font-medium"
                  min="1"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-[#FFF0F3] transition-colors"
                >
                  <Plus size={18} className="text-[#7A1E24]" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full bg-[#C82040] hover:bg-[#A81835] disabled:bg-gray-300 text-white py-6 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                <ShoppingCart className="mr-2" size={20} />
                {isAdded ? 'Added to Cart!' : 'Add to Cart'}
              </Button>

              <Button
                className="w-full bg-[#7A1E24] hover:bg-[#5C1A1E] text-white py-6 text-lg font-semibold rounded-xl"
              >
                Buy Now
              </Button>

              <Button
                onClick={handleWhatsAppOrder}
                variant="outline"
                className="w-full border-[#FFB3C1] text-[#7A1E24] hover:border-[#C82040] hover:bg-[#FFF0F3] py-6 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                <MessageCircle className="mr-2" size={20} />
                Order on WhatsApp
              </Button>
            </div>

            {/* Secondary Actions */}
            <div className="flex gap-3">
              <Button
                onClick={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
                variant="outline"
                className={`flex-1 border-[#FFD6DE] transition-all duration-300 rounded-xl ${
                  isWishlisted
                    ? 'bg-[#FFF0F3] border-[#FFB3C1] text-[#C82040]'
                    : 'text-[#7A1E24] hover:border-[#FFB3C1] hover:text-[#C82040]'
                }`}
              >
                <Heart
                  size={20}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-[#FFD6DE] text-[#7A1E24] hover:border-[#FFB3C1] hover:text-[#C82040] rounded-xl transition-all duration-300"
              >
                <Share2 size={20} />
              </Button>
            </div>

            {/* Shipping Info */}
            <div className="bg-[#FFF0F3] border border-[#FFD6DE] rounded-xl p-4">
              <div className="flex gap-3">
                <Truck className="text-[#C82040] flex-shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-[#7A1E24] text-sm">
                    Free shipping on orders above Rs.1,500
                  </p>
                  <p className="text-[#7A1E24]/60 text-xs mt-1">
                    Fast delivery across Pakistan in 3–5 working days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs */}
        <div className="border-t border-[#FFD6DE] pt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex bg-[#FFF0F3]">
              <TabsTrigger value="description" className="data-[state=active]:bg-[#C82040] data-[state=active]:text-white">Description</TabsTrigger>
              <TabsTrigger value="details" className="data-[state=active]:bg-[#C82040] data-[state=active]:text-white">Details</TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-[#C82040] data-[state=active]:text-white">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6 space-y-4">
              <p className="text-[#3D1012]/70 leading-relaxed">
                {product.description}
              </p>
              <p className="text-[#3D1012]/60 leading-relaxed font-light">
                {product.descriptionUrdu}
              </p>
            </TabsContent>

            <TabsContent value="details" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-[#7A1E24] mb-4">
                    Product Details
                  </h4>
                  <dl className="space-y-2">
                    {product.material && (
                      <div className="flex gap-2">
                        <dt className="font-medium text-[#7A1E24] min-w-[100px]">Material</dt>
                        <dd className="text-[#3D1012]/70">{product.material}</dd>
                      </div>
                    )}
                    {product.dimensions && (
                      <div className="flex gap-2">
                        <dt className="font-medium text-[#7A1E24] min-w-[100px]">Dimensions</dt>
                        <dd className="text-[#3D1012]/70">{product.dimensions}</dd>
                      </div>
                    )}
                    {product.weight && (
                      <div className="flex gap-2">
                        <dt className="font-medium text-[#7A1E24] min-w-[100px]">Weight</dt>
                        <dd className="text-[#3D1012]/70">{product.weight}</dd>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <dt className="font-medium text-[#7A1E24] min-w-[100px]">Customizable</dt>
                      <dd className="text-[#3D1012]/70">{product.customizable ? 'Yes' : 'No'}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h4 className="font-semibold text-[#7A1E24] mb-4">
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-[#7A1E24] mb-4">
                    Customer Reviews
                  </h4>
                  <div className="text-center py-8 text-[#7A1E24]/60">
                    <p className="mb-4">Based on {product.reviewCount} verified purchases</p>
                    <div className="flex justify-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-3xl ${
                            i < Math.floor(product.rating)
                              ? 'text-[#D4A853]'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-2xl font-bold text-[#7A1E24]">
                      {product.rating.toFixed(1)} out of 5
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-[#FFD6DE] mt-16 pt-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-1 w-8 bg-gradient-to-r from-[#C82040] to-[#FFB3C1] rounded-full" />
              <h2 className="font-serif text-3xl font-bold text-[#7A1E24]">
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
