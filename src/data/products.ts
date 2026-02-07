// Product images (AI generated)
import goldDiamondRing from '@/assets/products/gold-diamond-ring.jpg';
import roseGoldBand from '@/assets/products/rose-gold-band.jpg';
import sapphireRing from '@/assets/products/sapphire-ring.jpg';
import diamondPendantNecklace from '@/assets/products/diamond-pendant-necklace.jpg';
import pearlNecklace from '@/assets/products/pearl-necklace.jpg';
import emeraldPendant from '@/assets/products/emerald-pendant.jpg';
import chandelierEarrings from '@/assets/products/chandelier-earrings.jpg';
import goldHoops from '@/assets/products/gold-hoops.jpg';
import jhumkaEarrings from '@/assets/products/jhumka-earrings.jpg';
import tennisBracelet from '@/assets/products/tennis-bracelet.jpg';
import chainBracelet from '@/assets/products/chain-bracelet.jpg';
import bridalSet from '@/assets/products/bridal-set.jpg';
import maangTikka from '@/assets/products/maang-tikka.jpg';

// Instagram images
import insta1 from '@/assets/instagram/insta-1.jpg';
import insta2 from '@/assets/instagram/insta-2.jpg';
import insta3 from '@/assets/instagram/insta-3.jpg';
import insta4 from '@/assets/instagram/insta-4.jpg';
import insta5 from '@/assets/instagram/insta-5.jpg';
import insta6 from '@/assets/instagram/insta-6.jpg';
import insta7 from '@/assets/instagram/insta-7.jpg';
import insta8 from '@/assets/instagram/insta-8.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets' | 'bridal';
  image: string;
  images: string[];
  description: string;
  details: string[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export const products: Product[] = [
  // Rings
  {
    id: 'ring-001',
    name: 'Eternal Diamond Solitaire',
    price: 375000,
    category: 'rings',
    image: goldDiamondRing,
    images: [goldDiamondRing],
    description: 'A timeless solitaire diamond ring, crafted in 18k gold with a brilliant cut center stone. Perfect for engagements and special occasions.',
    details: ['18k Yellow Gold', '1.5 Carat Diamond', 'VVS1 Clarity', 'GIA Certified', 'Handcrafted in India'],
    isBestSeller: true,
  },
  {
    id: 'ring-002',
    name: 'Rose Gold Infinity Band',
    price: 185000,
    category: 'rings',
    image: roseGoldBand,
    images: [roseGoldBand],
    description: 'An elegant infinity band featuring pavé diamonds set in lustrous rose gold. Symbol of eternal love.',
    details: ['18k Rose Gold', '0.8 Carat Total Weight', 'SI1 Clarity', 'Comfort Fit', 'Handcrafted'],
    isNewArrival: true,
  },
  {
    id: 'ring-003',
    name: 'Sapphire Royal Halo',
    price: 520000,
    category: 'rings',
    image: sapphireRing,
    images: [sapphireRing],
    description: 'A magnificent sapphire center stone surrounded by a halo of brilliant diamonds. Fit for royalty.',
    details: ['Platinum Setting', '2.0 Carat Sapphire', 'Diamond Halo', 'Certified Natural', 'Kashmir Origin'],
    isBestSeller: true,
  },
  {
    id: 'ring-004',
    name: 'Classic Gold Band',
    price: 95000,
    category: 'rings',
    image: goldDiamondRing,
    images: [goldDiamondRing],
    description: 'A classic 22k gold band with minimalist design. Perfect for everyday elegance.',
    details: ['22k Yellow Gold', 'Comfort Fit', '4mm Width', 'Polished Finish', 'BIS Hallmarked'],
    isNewArrival: true,
  },
  {
    id: 'ring-005',
    name: 'Diamond Cluster Ring',
    price: 285000,
    category: 'rings',
    image: roseGoldBand,
    images: [roseGoldBand],
    description: 'Beautiful cluster of diamonds set in an intricate gold design. A statement piece.',
    details: ['18k White Gold', '1.2 Carat Total', 'VS Clarity', 'Handcrafted', 'BIS Hallmarked'],
  },
  // Necklaces
  {
    id: 'necklace-001',
    name: 'Diamond Cascade Pendant',
    price: 325000,
    category: 'necklaces',
    image: diamondPendantNecklace,
    images: [diamondPendantNecklace],
    description: 'A stunning teardrop diamond suspended from a delicate gold chain. Elegant and timeless.',
    details: ['18k Yellow Gold', '1.5 Carat Diamond', '18 inch Chain', 'Lobster Clasp', 'GIA Certified'],
    isBestSeller: true,
  },
  {
    id: 'necklace-002',
    name: 'Pearl Elegance Strand',
    price: 175000,
    category: 'necklaces',
    image: pearlNecklace,
    images: [pearlNecklace],
    description: 'Classic South Sea pearls with exceptional luster, finished with an elegant clasp.',
    details: ['South Sea Pearls', '10-12mm Diameter', 'Gold Clasp', '18 inch Length', 'AAA Grade'],
    isNewArrival: true,
  },
  {
    id: 'necklace-003',
    name: 'Emerald Drop Necklace',
    price: 450000,
    category: 'necklaces',
    image: emeraldPendant,
    images: [emeraldPendant],
    description: 'A magnificent Colombian emerald drop surrounded by brilliant-cut diamonds.',
    details: ['18k Rose Gold', '3.0 Carat Emerald', 'Diamond Accent', 'Colombian Origin', 'Certified'],
    isBestSeller: true,
  },
  {
    id: 'necklace-004',
    name: 'Temple Gold Necklace',
    price: 385000,
    category: 'necklaces',
    image: diamondPendantNecklace,
    images: [diamondPendantNecklace],
    description: 'Traditional South Indian temple jewelry design in pure gold. Heritage craftsmanship.',
    details: ['22k Yellow Gold', '40 Grams', 'Temple Design', 'Antique Finish', 'Handcrafted'],
  },
  {
    id: 'necklace-005',
    name: 'Kundan Bridal Set',
    price: 625000,
    category: 'necklaces',
    image: pearlNecklace,
    images: [pearlNecklace],
    description: 'Exquisite Kundan work with uncut diamonds and pearls. Perfect for weddings.',
    details: ['22k Gold', 'Uncut Diamonds', 'Natural Pearls', 'Meenakari Work', 'With Earrings'],
    isNewArrival: true,
  },
  // Earrings
  {
    id: 'earring-001',
    name: 'Diamond Chandelier Drops',
    price: 345000,
    category: 'earrings',
    image: chandelierEarrings,
    images: [chandelierEarrings],
    description: 'Exquisite chandelier earrings featuring cascading diamonds in art deco style.',
    details: ['18k White Gold', '4.0 Carat Total', 'Art Deco Design', 'Secure Post', 'Handcrafted'],
    isBestSeller: true,
  },
  {
    id: 'earring-002',
    name: 'Gold Hoop Elegance',
    price: 85000,
    category: 'earrings',
    image: goldHoops,
    images: [goldHoops],
    description: 'Timeless gold hoops with diamond-cut texture for extra sparkle.',
    details: ['18k Yellow Gold', '35mm Diameter', 'Diamond Cut', 'Click-Top Closure', 'Lightweight'],
    isNewArrival: true,
  },
  {
    id: 'earring-003',
    name: 'Traditional Jhumkas',
    price: 125000,
    category: 'earrings',
    image: jhumkaEarrings,
    images: [jhumkaEarrings],
    description: 'Elegant gold jhumkas with intricate traditional design. A timeless Indian classic.',
    details: ['22k Yellow Gold', 'Traditional Design', 'Gold Beads', 'Secure Hook', 'Handcrafted'],
    isBestSeller: true,
  },
  {
    id: 'earring-004',
    name: 'Pearl Drop Studs',
    price: 65000,
    category: 'earrings',
    image: chandelierEarrings,
    images: [chandelierEarrings],
    description: 'Elegant pearl drops with diamond accents. Perfect for any occasion.',
    details: ['18k Gold', 'Freshwater Pearls', 'Diamond Accent', 'Push Back', 'Lightweight'],
  },
  {
    id: 'earring-005',
    name: 'Ruby Cluster Earrings',
    price: 195000,
    category: 'earrings',
    image: goldHoops,
    images: [goldHoops],
    description: 'Beautiful ruby cluster surrounded by diamonds. A pop of color.',
    details: ['18k White Gold', 'Natural Rubies', '1.5 Carat Each', 'Secure Post', 'Certified'],
    isNewArrival: true,
  },
  // Bracelets
  {
    id: 'bracelet-001',
    name: 'Tennis Diamond Bracelet',
    price: 295000,
    category: 'bracelets',
    image: tennisBracelet,
    images: [tennisBracelet],
    description: 'Classic tennis bracelet featuring perfectly matched round brilliant diamonds.',
    details: ['18k Rose Gold', '5.0 Carat Total', 'VVS Clarity', 'Hidden Safety Clasp', 'Flexible'],
    isBestSeller: true,
  },
  {
    id: 'bracelet-002',
    name: 'Gold Chain Link',
    price: 145000,
    category: 'bracelets',
    image: chainBracelet,
    images: [chainBracelet],
    description: 'Bold chain link bracelet in polished yellow gold. Modern luxury.',
    details: ['22k Yellow Gold', '7.5 inch Length', 'Lobster Clasp', 'Italian Design', 'BIS Hallmarked'],
    isNewArrival: true,
  },
  {
    id: 'bracelet-003',
    name: 'Diamond Bangle',
    price: 225000,
    category: 'bracelets',
    image: tennisBracelet,
    images: [tennisBracelet],
    description: 'Elegant diamond-studded bangle with secure clasp. Everyday luxury.',
    details: ['18k White Gold', '2.0 Carat Diamonds', 'Hinged Design', 'Safety Clasp', 'VS Clarity'],
  },
  {
    id: 'bracelet-004',
    name: 'Gold Kada',
    price: 185000,
    category: 'bracelets',
    image: chainBracelet,
    images: [chainBracelet],
    description: 'Traditional Indian kada in pure gold. Symbol of strength and tradition.',
    details: ['22k Yellow Gold', '25 Grams', 'Traditional Design', 'Adjustable', 'BIS Hallmarked'],
    isBestSeller: true,
  },
  // Bridal
  {
    id: 'bridal-001',
    name: 'Bridal Crown Tiara',
    price: 725000,
    category: 'bridal',
    image: bridalSet,
    images: [bridalSet],
    description: 'A breathtaking tiara fit for royalty, featuring cascading diamonds in gold.',
    details: ['22k Gold', '12.0 Carat Diamonds', 'Adjustable Fit', 'With Matching Earrings', 'Handcrafted'],
    isBestSeller: true,
  },
  {
    id: 'bridal-002',
    name: 'Maang Tikka Set',
    price: 195000,
    category: 'bridal',
    image: maangTikka,
    images: [maangTikka],
    description: 'Exquisite maang tikka with matching earrings. Traditional bridal elegance.',
    details: ['22k Gold', 'Kundan Work', 'Pearl Drops', 'With Earrings', 'Handcrafted'],
    isNewArrival: true,
  },
  {
    id: 'bridal-003',
    name: 'Complete Bridal Set',
    price: 1250000,
    category: 'bridal',
    image: bridalSet,
    images: [bridalSet],
    description: 'Complete bridal jewelry set including necklace, earrings, maang tikka, and bangles.',
    details: ['22k Gold', 'Polki Diamonds', 'Complete Set', 'Meenakari Work', 'Premium Craftsmanship'],
    isBestSeller: true,
  },
  {
    id: 'bridal-004',
    name: 'Wedding Band Set',
    price: 215000,
    category: 'bridal',
    image: roseGoldBand,
    images: [roseGoldBand],
    description: 'Matching wedding bands with channel-set diamonds for the perfect union.',
    details: ['18k White Gold', 'Matching Pair', 'Channel-Set Diamonds', 'Comfort Fit', 'Customizable'],
    isNewArrival: true,
  },
  {
    id: 'bridal-005',
    name: 'Choker Necklace Set',
    price: 485000,
    category: 'bridal',
    image: maangTikka,
    images: [maangTikka],
    description: 'Statement choker with intricate design and matching earrings. Bridal perfection.',
    details: ['22k Gold', 'Ruby & Emerald', 'With Earrings', 'Adjustable Length', 'Handcrafted'],
  },
];

export const categories = [
  {
    id: 'rings',
    name: 'Rings',
    image: goldDiamondRing,
    description: 'Exquisite rings for every occasion',
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    image: diamondPendantNecklace,
    description: 'Stunning necklaces and pendants',
  },
  {
    id: 'earrings',
    name: 'Earrings',
    image: chandelierEarrings,
    description: 'Elegant earrings for every style',
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    image: tennisBracelet,
    description: 'Timeless bracelets and bangles',
  },
  {
    id: 'bridal',
    name: 'Bridal Collection',
    image: bridalSet,
    description: 'For your most precious moments',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    quote: 'The bridal set I ordered was everything I dreamed of. The craftsmanship is impeccable and the gold quality is outstanding. Thank you for making my wedding day even more special.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rajesh Patel',
    location: 'Ahmedabad, India',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    quote: 'Jewellery Junction helped me find the perfect engagement ring. My fiancée was absolutely speechless. The quality and service exceeded all expectations.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ananya Reddy',
    location: 'Hyderabad, India',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    quote: 'The diamond necklace I purchased is absolutely stunning. The attention to detail and the personal service made the experience truly luxurious.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Delhi, India',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    quote: 'Outstanding quality and attention to detail. Jewellery Junction is now our family\'s go-to for fine jewellery. Highly recommended!',
    rating: 5,
  },
  {
    id: 5,
    name: 'Meera Krishnan',
    location: 'Chennai, India',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    quote: 'The traditional jhumkas I bought are exactly what I was looking for. Perfect blend of traditional design with modern craftsmanship.',
    rating: 5,
  },
];

export const instagramPosts = [
  { id: 1, image: insta1 },
  { id: 2, image: insta2 },
  { id: 3, image: insta3 },
  { id: 4, image: insta4 },
  { id: 5, image: insta5 },
  { id: 6, image: insta6 },
  { id: 7, image: insta7 },
  { id: 8, image: insta8 },
  { id: 9, image: insta1 },
  { id: 10, image: insta2 },
  { id: 11, image: insta3 },
  { id: 12, image: insta4 },
  { id: 13, image: insta5 },
  { id: 14, image: insta6 },
  { id: 15, image: insta7 },
  { id: 16, image: insta8 },
];

// Format price in INR
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};
