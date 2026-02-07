import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/AnimatedSection';
import { testimonials } from '@/data/products';

const videoTestimonials = [
  {
    id: 1,
    name: 'Emily Watson',
    location: 'Los Angeles, USA',
    thumbnail: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600',
    description: 'My engagement ring story',
  },
  {
    id: 2,
    name: 'Robert Chen',
    location: 'Hong Kong',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
    description: 'Anniversary gift experience',
  },
];

const Testimonials = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-charcoal-light relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Testimonials
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-6">
              Stories from Our
              <br />
              <span className="text-gradient-gold">Cherished Clients</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Every piece we create becomes part of someone's story. Here's what our clients
              have to say about their Jewellery Junction experience.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary flex-shrink-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-foreground">{testimonial.name}</h3>
                    <p className="text-muted-foreground text-sm">{testimonial.location}</p>
                    <div className="flex gap-1 mt-2">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-primary fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="relative pl-8">
                  <Quote className="absolute left-0 top-0 w-6 h-6 text-primary/30" />
                  <p className="text-muted-foreground italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-24 bg-charcoal-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Video Stories
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Watch Their Journey
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {videoTestimonials.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={video.thumbnail}
                    alt={video.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg
                        className="w-6 h-6 text-primary-foreground ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="font-serif text-xl text-foreground mb-1">{video.name}</h3>
                <p className="text-muted-foreground text-sm">{video.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Happy Clients' },
              { number: '4.9', label: 'Average Rating' },
              { number: '35+', label: 'Years of Trust' },
              { number: '50+', label: 'Countries Served' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="font-serif text-4xl md:text-5xl text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-charcoal-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
              Ready to Create Your Story?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of satisfied clients who have found their perfect piece with us.
            </p>
            <a href="/collections" className="btn-luxury inline-block">
              <span>Explore Our Collections</span>
            </a>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
