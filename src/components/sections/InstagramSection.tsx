import { useState, useCallback, useEffect, useRef } from 'react';
import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { instagramPosts } from '@/data/products';
import { AnimatedSection } from '@/components/AnimatedSection';

export const InstagramSection = () => {
  const [visiblePosts, setVisiblePosts] = useState(8);
  const [isLoading, setIsLoading] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const loadMorePosts = useCallback(() => {
    if (isLoading || visiblePosts >= instagramPosts.length) return;
    
    setIsLoading(true);
    // Simulate loading delay for smooth UX
    setTimeout(() => {
      setVisiblePosts(prev => Math.min(prev + 4, instagramPosts.length));
      setIsLoading(false);
    }, 500);
  }, [isLoading, visiblePosts]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMorePosts();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [loadMorePosts]);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Follow Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            @jewelleryjunction
          </h2>
          <p className="text-muted-foreground">
            Join our community of jewelry enthusiasts
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.slice(0, visiblePosts).map((post, index) => (
            <motion.a
              key={`${post.id}-${index}`}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="group relative aspect-square overflow-hidden"
            >
              <img
                src={post.image}
                alt={`Instagram post ${post.id}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full border-2 border-background flex items-center justify-center mx-auto mb-2">
                    <Instagram className="w-5 h-5 text-background" />
                  </div>
                  <span className="text-background text-sm">View on Instagram</span>
                </div>
              </div>
              {/* Gold Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-colors duration-300" />
            </motion.a>
          ))}
        </div>

        {/* Loading indicator and infinite scroll trigger */}
        <div ref={loadMoreRef} className="flex justify-center mt-8">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span>Loading more...</span>
            </div>
          )}
          {visiblePosts >= instagramPosts.length && (
            <p className="text-muted-foreground text-sm">You've seen all our posts!</p>
          )}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury inline-block"
          >
            <span>Follow Us on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
};
