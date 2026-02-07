import { useState } from 'react';
import { X, Heart, ShoppingBag, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, formatPrice } from '@/data/products';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal = ({ product, isOpen, onClose }: QuickViewModalProps) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return null;

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in the ${product.name} (${formatPrice(product.price)}). Can you provide more information?`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] overflow-auto z-50"
          >
            <div className="glass-card m-4 p-6 md:p-8">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Images */}
                <div className="space-y-4">
                  <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                    <img
                      src={product.images[activeImage]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {product.images.length > 1 && (
                    <div className="flex gap-2">
                      {product.images.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveImage(index)}
                          className={cn(
                            'w-20 h-20 rounded-lg overflow-hidden border-2 transition-all',
                            activeImage === index
                              ? 'border-primary'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          )}
                        >
                          <img
                            src={img}
                            alt={`${product.name} ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-6">
                  <div>
                    <p className="text-primary text-sm uppercase tracking-wider mb-2">
                      {product.category}
                    </p>
                    <h2 className="font-serif text-3xl text-foreground mb-4">
                      {product.name}
                    </h2>
                    <p className="text-2xl text-primary font-semibold">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground uppercase tracking-wider">
                      Details
                    </h4>
                    <ul className="space-y-1">
                      {product.details.map((detail, index) => (
                        <li key={index} className="text-muted-foreground text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <a
                      href={`https://wa.me/919876543210?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-luxury flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4 relative z-10" />
                      <span>WhatsApp Inquiry</span>
                    </a>
                    <a
                      href="tel:+919876543210"
                      className="p-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                      aria-label="Call us"
                    >
                      <Phone className="w-5 h-5" />
                    </a>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={cn(
                        'p-4 border transition-all duration-300',
                        isInWishlist(product.id)
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground'
                      )}
                      aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart className={cn('w-5 h-5', isInWishlist(product.id) && 'fill-current')} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
