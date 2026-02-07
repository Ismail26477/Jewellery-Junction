import { motion } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Award, Diamond, Clock, Shield } from 'lucide-react';

const trustBadges = [
  { icon: Diamond, label: 'Certified Diamonds' },
  { icon: Award, label: '18K Pure Gold' },
  { icon: Clock, label: '35+ Years Trust' },
  { icon: Shield, label: 'Lifetime Warranty' },
];

export const AboutSection = () => {
  return (
    <section className="py-24 bg-charcoal-light relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <AnimatedSection animation="slide-left" className="relative">
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800"
                  alt="Master craftsman at work"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-8 -right-8 w-48 h-48 md:w-64 md:h-64 rounded-lg overflow-hidden border-4 border-background shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400"
                  alt="Jewelry craftsmanship detail"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection animation="slide-right" className="lg:pl-8">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
              Where Art Meets
              <br />
              <span className="text-gradient-gold">Perfection</span>
            </h2>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                For over three decades, Jewellery Junction has been the epitome of luxury and craftsmanship. Our journey began in 1985 with a simple vision: to create jewelry that transcends time.
              </p>
              <p>
                Each piece in our collection is meticulously handcrafted by master artisans, using only the finest materials sourced from around the world. From the first sketch to the final polish, we pour our passion into every creation.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {trustBadges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 glass-card"
                >
                  <badge.icon className="w-8 h-8 text-primary" />
                  <span className="text-foreground text-sm font-medium">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
