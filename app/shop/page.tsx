'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS } from '@/lib/products';
import { CATEGORIES } from '@/lib/categories';
import ProductCard from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import {
  Filter,
  Search,
  ChevronDown,
  X,
  Loader2,
} from 'lucide-react';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [newArrivalsOnly, setNewArrivalsOnly] = useState(false);
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const itemsPerPage = 6;

  // Load filters from URL params
  useEffect(() => {
    const categories = searchParams.get('categories')?.split(',').filter(Boolean) || [];
    const priceMin = parseInt(searchParams.get('priceMin') || '0');
    const priceMax = parseInt(searchParams.get('priceMax') || '20000');
    const inStock = searchParams.get('inStock') === 'true';
    const newArrivals = searchParams.get('newArrivals') === 'true';
    const bestSellers = searchParams.get('bestSellers') === 'true';
    const sort = (searchParams.get('sort') || 'featured') as SortOption;
    const search = searchParams.get('search') || '';

    setSelectedCategories(categories);
    setPriceRange([priceMin, priceMax]);
    setInStockOnly(inStock);
    setNewArrivalsOnly(newArrivals);
    setBestSellersOnly(bestSellers);
    setSortBy(sort);
    setSearchQuery(search);
  }, [searchParams]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS.filter((product) => {
      // Search filter
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.nameUrdu.includes(searchQuery) &&
        !product.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
      ) {
        return false;
      }

      // Category filter
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }

      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      // Stock filter
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // New Arrivals filter
      if (newArrivalsOnly && !product.isNew) {
        return false;
      }

      // Best Sellers filter
      if (bestSellersOnly && !product.isBestSeller) {
        return false;
      }

      return true;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort(
          (a, b) => Number(b.isNew) - Number(a.isNew)
        );
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return filtered;
  }, [searchQuery, selectedCategories, priceRange, inStockOnly, newArrivalsOnly, bestSellersOnly, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIdx,
    startIdx + itemsPerPage
  );

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, category] : prev.filter((c) => c !== category)
    );
    setCurrentPage(1);
  };

  const handlePriceChange = (field: 'min' | 'max', value: number) => {
    if (field === 'min') {
      setPriceRange([value, priceRange[1]]);
    } else {
      setPriceRange([priceRange[0], value]);
    }
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPriceRange([0, 20000]);
    setInStockOnly(false);
    setNewArrivalsOnly(false);
    setBestSellersOnly(false);
    setSortBy('featured');
    setCurrentPage(1);
  };

  const activeFiltersCount =
    selectedCategories.length +
    (searchQuery ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (newArrivalsOnly ? 1 : 0) +
    (bestSellersOnly ? 1 : 0) +
    (priceRange[0] !== 0 || priceRange[1] !== 20000 ? 1 : 0);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-serif font-semibold text-[#7A1E24] mb-3">
          Search
        </h3>
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="border-[#FFD6DE] focus:border-[#C82040]"
        />
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-serif font-semibold text-[#7A1E24] mb-3">
          Categories
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.name)}
                onCheckedChange={(checked) =>
                  handleCategoryChange(category.name, checked as boolean)
                }
              />
              <label
                htmlFor={category.id}
                className="text-sm text-[#3D1012] cursor-pointer hover:text-[#C82040]"
              >
                {category.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-serif font-semibold text-[#7A1E24] mb-3">
          Price Range
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-[#7A1E24]/60 block mb-1">
              Min Price
            </label>
            <Input
              type="number"
              value={priceRange[0]}
              onChange={(e) =>
                handlePriceChange('min', parseInt(e.target.value) || 0)
              }
              min={0}
              max={20000}
              className="border-[#FFD6DE]"
              placeholder="Rs.0"
            />
          </div>
          <div>
            <label className="text-xs text-[#7A1E24]/60 block mb-1">
              Max Price
            </label>
            <Input
              type="number"
              value={priceRange[1]}
              onChange={(e) =>
                handlePriceChange('max', parseInt(e.target.value) || 20000)
              }
              min={0}
              max={20000}
              className="border-[#FFD6DE]"
              placeholder="Rs.20,000"
            />
          </div>
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3 border-t border-[#FFD6DE] pt-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="inStock"
            checked={inStockOnly}
            onCheckedChange={(checked) => {
              setInStockOnly(checked as boolean);
              setCurrentPage(1);
            }}
          />
          <label
            htmlFor="inStock"
            className="text-sm text-[#3D1012] cursor-pointer hover:text-[#C82040]"
          >
            In Stock Only
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="newArrivals"
            checked={newArrivalsOnly}
            onCheckedChange={(checked) => {
              setNewArrivalsOnly(checked as boolean);
              setCurrentPage(1);
            }}
          />
          <label
            htmlFor="newArrivals"
            className="text-sm text-[#3D1012] cursor-pointer hover:text-[#C82040]"
          >
            New Arrivals
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="bestSellers"
            checked={bestSellersOnly}
            onCheckedChange={(checked) => {
              setBestSellersOnly(checked as boolean);
              setCurrentPage(1);
            }}
          />
          <label
            htmlFor="bestSellers"
            className="text-sm text-[#3D1012] cursor-pointer hover:text-[#C82040]"
          >
            Best Sellers
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button
          onClick={handleClearFilters}
          variant="outline"
          className="w-full border-[#FFD6DE] text-[#7A1E24] hover:text-[#C82040]"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF8F9]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFF0F3] to-[#FFF8F9] border-b border-[#FFD6DE] py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-1 w-16 bg-gradient-to-r from-[#FFB3C1] to-[#C82040] rounded-full mb-4" />
          <h1 className="font-serif text-4xl font-bold text-[#7A1E24]">
            Shop All
          </h1>
          <p className="text-[#7A1E24]/60 mt-2">
            Cute accessories, beauty & more — all under one roof
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Top Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          {/* Results Count */}
          <div className="text-sm text-gray-700">
            Showing <span className="font-semibold">{paginatedProducts.length}</span> of{' '}
            <span className="font-semibold">{filteredProducts.length}</span> products
          </div>

          {/* Sort & Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            {/* Sort Dropdown */}
            <div className="flex-1 md:flex-initial">
              <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                <SelectTrigger className="border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  className="md:hidden border-[#FFD6DE] text-[#7A1E24] gap-2"
                >
                  <Filter size={18} />
                  Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full sm:w-80">
                <SheetHeader>
                  <SheetTitle className="font-serif text-[#7A1E24]">Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mb-6 pb-6 border-b border-[#FFD6DE]">
            <div className="flex flex-wrap gap-2">
              {searchQuery && (
                <Badge
                  variant="secondary"
                  className="gap-2 bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                >
                  Search: {searchQuery}
                  <button
                    onClick={() => setSearchQuery('')}
                    className="hover:text-[#C82040]"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              )}
              {selectedCategories.map((cat) => (
                <Badge
                  key={cat}
                  variant="secondary"
                  className="gap-2 bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                >
                  {CATEGORIES.find((c) => c.name === cat)?.name || cat}
                  <button
                    onClick={() =>
                      setSelectedCategories((prev) =>
                        prev.filter((c) => c !== cat)
                      )
                    }
                    className="hover:text-[#C82040]"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              ))}
              {(priceRange[0] !== 0 || priceRange[1] !== 20000) && (
                <Badge
                  variant="secondary"
                  className="gap-2 bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                >
                  Rs.{priceRange[0]} - Rs.{priceRange[1]}
                  <button
                    onClick={() => setPriceRange([0, 20000])}
                    className="hover:text-[#C82040]"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              )}
              {inStockOnly && (
                <Badge
                  variant="secondary"
                  className="gap-2 bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                >
                  In Stock
                  <button
                    onClick={() => setInStockOnly(false)}
                    className="hover:text-[#C82040]"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              )}
              {newArrivalsOnly && (
                <Badge
                  variant="secondary"
                  className="gap-2 bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                >
                  New
                  <button
                    onClick={() => setNewArrivalsOnly(false)}
                    className="hover:text-[#C82040]"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              )}
              {bestSellersOnly && (
                <Badge
                  variant="secondary"
                  className="gap-2 bg-[#FFD6DE] text-[#7A1E24] hover:bg-[#FFB3C1]"
                >
                  Best Sellers
                  <button
                    onClick={() => setBestSellersOnly(false)}
                    className="hover:text-[#C82040]"
                  >
                    <X size={14} />
                  </button>
                </Badge>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden md:block">
            <div className="sticky top-24 bg-white rounded-2xl border border-[#FFD6DE] p-6">
              <FilterContent />
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {filteredProducts.length === 0 ? (
              // No Products State
              <div className="text-center py-16">
                <div className="mb-4">
                  <Search size={48} className="mx-auto text-gray-300" />
                </div>
        <h3 className="font-serif text-xl font-semibold text-[#7A1E24] mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <Button
                  onClick={handleClearFilters}
                  className="bg-[#C82040] hover:bg-[#A81835] text-white"
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <>
                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-12">
                    <Button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(1, prev - 1))
                      }
                      disabled={currentPage === 1}
                      variant="outline"
                      className="border-gray-300"
                    >
                      Previous
                    </Button>

                    {[...Array(totalPages)].map((_, i) => (
                      <Button
                        key={i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        variant={
                          currentPage === i + 1 ? 'default' : 'outline'
                        }
                        className={
                          currentPage === i + 1
                            ? 'bg-[#C82040] hover:bg-[#A81835] text-white'
                            : 'border-gray-300'
                        }
                      >
                        {i + 1}
                      </Button>
                    ))}

                    <Button
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                      }
                      disabled={currentPage === totalPages}
                      variant="outline"
                      className="border-gray-300"
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
