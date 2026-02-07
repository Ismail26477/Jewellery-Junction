import { Phone, MapPin, Clock } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';

export const ContactSection = () => {
  return (
    <section className="py-24 bg-charcoal-light">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Visit Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            Our Showroom
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience our collection in person at our flagship store
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Cards */}
          <div className="space-y-6">
            <AnimatedSection animation="slide-left">
              <div className="glass-card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-foreground mb-2">Location</h4>
                  <p className="text-muted-foreground">
                    123 Gold Market, Zaveri Bazaar<br />
                    Mumbai, Maharashtra 400003
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-left" delay={0.1}>
              <div className="glass-card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-foreground mb-2">Opening Hours</h4>
                  <div className="text-muted-foreground space-y-1">
                    <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p>Sunday: 11:00 AM - 6:00 PM</p>
                    <p className="text-primary text-sm mt-2">By appointment on public holidays</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-left" delay={0.2}>
              <div className="glass-card p-6">
                <h4 className="font-serif text-lg text-foreground mb-4">Get in Touch</h4>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:+919876543210"
                    className="flex-1 flex items-center justify-center gap-2 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Map Placeholder */}
          <AnimatedSection animation="slide-right">
            <div className="glass-card h-[400px] lg:h-full min-h-[400px] overflow-hidden">
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h4 className="font-serif text-xl text-foreground mb-2">
                    Find Us on the Map
                  </h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    123 Gold Market, Zaveri Bazaar<br />
                    Mumbai, Maharashtra 400003
                  </p>
                  <a
                    href="https://maps.google.com/?q=Zaveri+Bazaar+Mumbai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm uppercase tracking-wider hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
