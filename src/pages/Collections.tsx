import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X, SlidersHorizontal, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { AnimatedSection } from '@/components/AnimatedSection';
import { products, categories, Product, formatPrice } from '@/data/products';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under ₹1,00,000', min: 0, max: 100000 },
  { label: '₹1,00,000 - ₹2,50,000', min: 100000, max: 250000 },
  { label: '₹2,50,000 - ₹5,00,000', min: 250000, max: 500000 },
  { label: 'Above ₹5,00,000', min: 500000, max: Infinity },
];

const Collections = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { isInWishlist } = useWishlist();

  const selectedCategory = searchParams.get('category') || 'all';
  const selectedPriceRange = searchParams.get('price') || '0';
  const showWishlist = searchParams.get('wishlist') === 'true';

  const filteredProducts = useMemo(() => {
    let result = products;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.details.some(d => d.toLowerCase().includes(query))
      );
    }

    // Wishlist filter
    if (showWishlist) {
      result = result.filter((p) => isInWishlist(p.id));
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    const priceIndex = parseInt(selectedPriceRange);
    if (priceIndex > 0 && priceRanges[priceIndex]) {
      const range = priceRanges[priceIndex];
      result = result.filter((p) => p.price >= range.min && p.price < range.max);
    }

    return result;
  }, [selectedCategory, selectedPriceRange, showWishlist, isInWishlist, searchQuery]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all' || value === '0') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    if (key !== 'wishlist') {
      newParams.delete('wishlist');
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
    setSearchQuery('');
  };

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-charcoal-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              {showWishlist ? 'Your Wishlist' : 'Our Collections'}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-4">
              {showWishlist ? 'Saved Pieces' : 'Exquisite Jewelry'}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              {showWishlist
                ? 'Your carefully curated selection of jewelry pieces'
                : 'Discover our handcrafted collection of luxury jewelry, where each piece tells a unique story'}
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search jewelry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 h-12 bg-background border-border focus:border-primary text-foreground placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-primary/50 text-primary"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-8">
                <div>
                  <h3 className="font-serif text-lg text-foreground mb-4">Categories</h3>
                  <ul className="space-y-2">
                    <li>
                      <button
                        onClick={() => updateFilter('category', 'all')}
                        className={cn(
                          'text-left w-full py-2 px-3 transition-colors rounded',
                          selectedCategory === 'all'
                            ? 'text-primary bg-primary/10'
                            : 'text-muted-foreground hover:text-primary'
                        )}
                      >
                        All Categories
                      </button>
                    </li>
                    {categories.map((cat) => (
                      <li key={cat.id}>
                        <button
                          onClick={() => updateFilter('category', cat.id)}
                          className={cn(
                            'text-left w-full py-2 px-3 transition-colors rounded',
                            selectedCategory === cat.id
                              ? 'text-primary bg-primary/10'
                              : 'text-muted-foreground hover:text-primary'
                          )}
                        >
                          {cat.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-lg text-foreground mb-4">Price Range</h3>
                  <ul className="space-y-2">
                    {priceRanges.map((range, index) => (
                      <li key={index}>
                        <button
                          onClick={() => updateFilter('price', index.toString())}
                          className={cn(
                            'text-left w-full py-2 px-3 transition-colors rounded',
                            parseInt(selectedPriceRange) === index
                              ? 'text-primary bg-primary/10'
                              : 'text-muted-foreground hover:text-primary'
                          )}
                        >
                          {range.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {(selectedCategory !== 'all' || selectedPriceRange !== '0' || showWishlist || searchQuery) && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Clear all filters
                  </button>
                )}
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-8">
                <p className="text-muted-foreground">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg mb-4">
                    {showWishlist
                      ? 'Your wishlist is empty'
                      : searchQuery
                        ? `No products found for "${searchQuery}"`
                        : 'No products match your filters'}
                  </p>
                  <button
                    onClick={clearFilters}
                    className="text-primary hover:underline"
                  >
                    {showWishlist ? 'Browse collections' : 'Clear filters'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-[300px] bg-background border-r border-border z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-serif text-xl text-foreground">Filters</h3>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="p-2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="font-medium text-foreground mb-4">Categories</h4>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() => {
                            updateFilter('category', 'all');
                            setIsFilterOpen(false);
                          }}
                          className={cn(
                            'text-left w-full py-2 px-3 transition-colors rounded',
                            selectedCategory === 'all'
                              ? 'text-primary bg-primary/10'
                              : 'text-muted-foreground'
                          )}
                        >
                          All Categories
                        </button>
                      </li>
                      {categories.map((cat) => (
                        <li key={cat.id}>
                          <button
                            onClick={() => {
                              updateFilter('category', cat.id);
                              setIsFilterOpen(false);
                            }}
                            className={cn(
                              'text-left w-full py-2 px-3 transition-colors rounded',
                              selectedCategory === cat.id
                                ? 'text-primary bg-primary/10'
                                : 'text-muted-foreground'
                            )}
                          >
                            {cat.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-4">Price Range</h4>
                    <ul className="space-y-2">
                      {priceRanges.map((range, index) => (
                        <li key={index}>
                          <button
                            onClick={() => {
                              updateFilter('price', index.toString());
                              setIsFilterOpen(false);
                            }}
                            className={cn(
                              'text-left w-full py-2 px-3 transition-colors rounded',
                              parseInt(selectedPriceRange) === index
                                ? 'text-primary bg-primary/10'
                                : 'text-muted-foreground'
                            )}
                          >
                            {range.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </Layout>
  );
};

export default Collections;
