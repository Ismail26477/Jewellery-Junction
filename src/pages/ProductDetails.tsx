import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Heart, Share2, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/ProductCard';
import { Lightbox } from '@/components/Lightbox';
import { AnimatedSection } from '@/components/AnimatedSection';
import { products, Product, formatPrice } from '@/data/products';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl text-foreground mb-4">Product Not Found</h1>
            <Link to="/collections" className="text-primary hover:underline">
              Return to Collections
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in the ${product.name} (${formatPrice(product.price)}). Can you provide more information?`
  );

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Collections
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <AnimatedSection animation="slide-left">
              <div className="space-y-4">
                <div
                  className="aspect-square overflow-hidden rounded-lg bg-muted cursor-zoom-in"
                  onClick={() => setIsLightboxOpen(true)}
                >
                  <motion.img
                    key={activeImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    src={product.images[activeImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="flex gap-2">
                    {product.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImageIndex(index)}
                        className={cn(
                          'w-20 h-20 rounded-lg overflow-hidden border-2 transition-all',
                          activeImageIndex === index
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
            </AnimatedSection>

            {/* Details */}
            <AnimatedSection animation="slide-right">
              <div className="lg:pl-8">
                <div className="flex items-start justify-between mb-4">
                  <p className="text-primary text-sm uppercase tracking-wider">
                    {product.category}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={cn(
                        'p-3 border transition-all duration-300',
                        isInWishlist(product.id)
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground'
                      )}
                      aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart className={cn('w-5 h-5', isInWishlist(product.id) && 'fill-current')} />
                    </button>
                    <button
                      className="p-3 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                      aria-label="Share"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                  {product.name}
                </h1>

                <p className="text-3xl text-primary font-semibold mb-6">
                  {formatPrice(product.price)}
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="mb-8">
                  <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
                    Product Details
                  </h3>
                  <ul className="space-y-2">
                    {product.details.map((detail, index) => (
                      <li key={index} className="flex items-center gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <a
                    href={`https://wa.me/919876543210?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury w-full flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <a
                    href="tel:+919876543210"
                    className="w-full flex items-center justify-center gap-2 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call to Inquire</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-charcoal-light">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mb-12">
              <h2 className="font-serif text-3xl text-foreground text-center">
                You May Also Like
              </h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={product.images}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        initialIndex={activeImageIndex}
      />
    </Layout>
  );
};

export default ProductDetails;
