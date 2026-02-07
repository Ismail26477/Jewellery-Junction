import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Award, Diamond, Clock, Shield, Users, Heart } from 'lucide-react';

const milestones = [
  { year: '1985', title: 'The Beginning', description: 'Founded with a vision to create timeless jewelry' },
  { year: '1995', title: 'First Flagship Store', description: 'Opened our iconic store in the Diamond District' },
  { year: '2005', title: 'International Expansion', description: 'Expanded to serve clients across the globe' },
  { year: '2015', title: 'Heritage Collection', description: 'Launched our signature bridal collection' },
  { year: '2024', title: 'Digital Excellence', description: 'Bringing luxury jewelry to your fingertips' },
];

const values = [
  {
    icon: Diamond,
    title: 'Exceptional Quality',
    description: 'We use only the finest materials and gemstones, sourced ethically from around the world.',
  },
  {
    icon: Award,
    title: 'Master Craftsmanship',
    description: 'Each piece is handcrafted by skilled artisans with decades of experience.',
  },
  {
    icon: Heart,
    title: 'Personal Touch',
    description: 'We believe every piece should tell your unique story and reflect your individuality.',
  },
  {
    icon: Shield,
    title: 'Lifetime Guarantee',
    description: 'We stand behind our craftsmanship with a comprehensive lifetime warranty.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-charcoal-light relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-6">
              A Legacy of
              <br />
              <span className="text-gradient-gold">Excellence</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              For over three decades, Jewellery Junction has been synonymous with luxury,
              craftsmanship, and timeless elegance.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-left">
              <div className="relative">
                <div className="aspect-[4/5] rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800"
                    alt="Master jeweler at work"
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute -bottom-8 -right-8 w-48 h-48 md:w-64 md:h-64 glass-card p-6 flex items-center justify-center"
                >
                  <div className="text-center">
                    <p className="font-serif text-4xl md:text-5xl text-primary mb-2">35+</p>
                    <p className="text-muted-foreground text-sm">Years of Excellence</p>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-right" className="lg:pl-8">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                Where Art Meets Passion
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Our journey began in 1985 with a simple yet profound vision: to create jewelry
                  that transcends time and becomes a cherished part of life's most precious moments.
                </p>
                <p>
                  Founded by master jeweler Jonathan Sterling, Jewellery Junction started as a
                  small workshop dedicated to the art of fine jewelry making. What set us apart
                  from the beginning was our unwavering commitment to quality and our belief that
                  every piece of jewelry should tell a story.
                </p>
                <p>
                  Today, we continue that legacy, combining traditional craftsmanship with
                  innovative design to create pieces that are both timeless and contemporary.
                  Each creation is a testament to our dedication to excellence and our passion
                  for beauty.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-charcoal-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Our Values
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              What We Stand For
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
              Our Journey
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Milestones
            </h2>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex gap-8 mb-12 last:mb-0"
              >
                <div className="w-24 flex-shrink-0 text-right">
                  <span className="font-serif text-2xl text-primary">{milestone.year}</span>
                </div>
                <div className="relative flex-1 pb-12 border-l border-primary/30 pl-8">
                  <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-primary -translate-x-1/2" />
                  <h3 className="font-serif text-xl text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Artisans */}
      <section className="py-24 bg-charcoal-light">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-left">
              <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
                Our Artisans
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                Masters of Their Craft
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Behind every exquisite piece is a team of master artisans who bring decades
                  of experience and unparalleled skill to their work. Our craftsmen are not
                  just employees—they are artists who share our passion for perfection.
                </p>
                <p>
                  From the initial sketch to the final polish, each step in our creation
                  process is guided by expertise passed down through generations. We believe
                  that true luxury lies in the details, and our artisans ensure that every
                  detail is flawless.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <p className="font-serif text-3xl text-primary">50+</p>
                  <p className="text-muted-foreground text-sm">Master Artisans</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-3xl text-primary">10K+</p>
                  <p className="text-muted-foreground text-sm">Pieces Crafted</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-3xl text-primary">100%</p>
                  <p className="text-muted-foreground text-sm">Handcrafted</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-right">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600"
                    alt="Jewelry crafting"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-lg overflow-hidden mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600"
                    alt="Fine jewelry detail"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
