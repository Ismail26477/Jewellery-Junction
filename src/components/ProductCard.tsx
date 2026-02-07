import { Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product, formatPrice } from '@/data/products';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView?: (product: Product) => void;
}

export const ProductCard = ({ product, index = 0, onQuickView }: ProductCardProps) => {
  const { isInWishlist, toggleWishlist } = useWishlist();

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in the ${product.name} (${formatPrice(product.price)}). Can you provide more information?`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="glass-card gold-glow-hover overflow-hidden">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isBestSeller && (
              <span className="px-3 py-1 bg-primary text-primary-foreground text-xs uppercase tracking-wider">
                Best Seller
              </span>
            )}
            {product.isNewArrival && (
              <span className="px-3 py-1 bg-foreground text-background text-xs uppercase tracking-wider">
                New
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product.id);
              }}
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300',
                isInWishlist(product.id)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background/80 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground'
              )}
              aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={cn('w-4 h-4', isInWishlist(product.id) && 'fill-current')} />
            </button>
            {onQuickView && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onQuickView(product);
                }}
                className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-300"
                aria-label="Quick view"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* WhatsApp Inquiry */}
          <a
            href={`https://wa.me/919876543210?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-0 left-0 right-0 py-3 bg-primary text-primary-foreground text-center text-sm uppercase tracking-wider font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-500"
          >
            Inquire on WhatsApp
          </a>
        </div>

        {/* Info */}
        <div className="p-6">
          <p className="text-primary/80 text-xs uppercase tracking-wider mb-2">
            {product.category}
          </p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif text-lg text-foreground hover:text-primary transition-colors mb-2 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-primary font-semibold text-lg">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
