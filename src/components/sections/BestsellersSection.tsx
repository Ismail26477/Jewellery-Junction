import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { AnimatedSection } from '@/components/AnimatedSection';

export const BestsellersSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const bestsellers = products.filter((p) => p.isBestSeller || p.isNewArrival);
  const itemsPerView = 4;
  const maxIndex = Math.max(0, bestsellers.length - itemsPerView);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  }, [maxIndex]);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Featured
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Best Sellers & New Arrivals
            </h2>
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            <button
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              className="w-12 h-12 border border-primary/50 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              disabled={currentIndex >= maxIndex}
              className="w-12 h-12 border border-primary/50 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </AnimatedSection>

        <div className="overflow-hidden">
          <motion.div
            animate={{ x: `-${currentIndex * (100 / itemsPerView)}%` }}
            transition={{ type: 'tween', duration: 0.5 }}
            className="flex gap-6"
            style={{ width: `${(bestsellers.length / itemsPerView) * 100}%` }}
          >
            {bestsellers.map((product, index) => (
              <div
                key={product.id}
                className="flex-shrink-0"
                style={{ width: `calc(${100 / bestsellers.length}% - 1.5rem)` }}
              >
                <ProductCard
                  product={product}
                  index={index}
                  onQuickView={setQuickViewProduct}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-muted-foreground/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
};
