import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { CollectionsSection } from '@/components/sections/CollectionsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { BestsellersSection } from '@/components/sections/BestsellersSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { InstagramSection } from '@/components/sections/InstagramSection';
import { ContactSection } from '@/components/sections/ContactSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CollectionsSection />
      <AboutSection />
      <BestsellersSection />
      <TestimonialsSection />
      <InstagramSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
