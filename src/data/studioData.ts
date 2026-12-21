export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  startingPrice: string;
  duration: string;
  image: string;
  imageTreatment?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  aspectClass: string;
  image: string;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  service: string;
  quote: string;
  rating: number;
}

export const BRAND_CONFIG = {
  name: 'ÉCLAT BEAUTY STUDIO',
  shortName: 'ÉCLAT',
  tagline: 'Beauty. Boldly Redefined.',
  // Configurable demo WhatsApp number placeholder (not a real phone number)
  demoWhatsappNumber: '919800000000',
  demoPhoneDisplay: '+91 98XXX XXXXX (Demo)',
  demoEmail: 'concierge@eclatstudio.demo',
  demoAddress: 'Level 4, Obsidian Atelier, Indiranagar / Bandra (Demo Location)',
  demoInstagram: 'https://instagram.com',
  hours: [
    { days: 'Tue — Fri', time: '10:30 AM — 08:30 PM' },
    { days: 'Sat — Sun', time: '10:00 AM — 09:30 PM' },
    { days: 'Monday', time: 'Private Bridal Bookings Only' },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'hair-styling',
    index: '01',
    title: 'Hair Styling & Hair Treatments',
    category: 'COUTURE HAIR',
    description:
      'Architectural cuts, editorial blowouts, keratin glass-hair rituals, and precision dimensional glossing tailored to your bone structure.',
    startingPrice: '₹2,800',
    duration: '75–120 MIN',
    image: '/images/hair-styling.jpg',
    imageTreatment: 'contrast-110 brightness-90',
  },
  {
    id: 'bridal-makeup',
    index: '02',
    title: 'Bridal Makeup',
    category: 'ROYAL & MODERN BRIDAL',
    description:
      'Bespoke high-definition and airbrush Indian bridal artistry designed for 16-hour luminosity under studio flash and mandap lights.',
    startingPrice: '₹28,000',
    duration: '180 MIN',
    image: '/images/bridal-1.jpg',
    imageTreatment: 'contrast-115 saturate-110',
  },
  {
    id: 'party-makeup',
    index: '03',
    title: 'Party Makeup',
    category: 'RED CARPET & COCKTAIL',
    description:
      'Sculpted editorial glam, metallic smoky eyes, glass-skin prep, and custom lash artistry for sangeet nights and black-tie soirées.',
    startingPrice: '₹6,500',
    duration: '90 MIN',
    image: '/images/makeup-eye.jpg',
    imageTreatment: 'contrast-115 brightness-90',
  },
  {
    id: 'skincare-facials',
    index: '04',
    title: 'Skincare & Facials',
    category: 'CLINICAL GLOW RITUALS',
    description:
      'Cryo-oxygen infusion, LED phototherapy, and barrier-restoring botanical facials engineered for immediate glass-skin radiance.',
    startingPrice: '₹4,200',
    duration: '60–90 MIN',
    image: '/images/hair-bw.jpg',
    imageTreatment: 'grayscale contrast-125 brightness-90',
  },
  {
    id: 'manicure-pedicure',
    index: '05',
    title: 'Manicure & Pedicure',
    category: 'NAIL ATELIER',
    description:
      'Russian cuticle precision, Japanese builder gel extensions, chrome finishes, and restorative hot-stone spa pedicures.',
    startingPrice: '₹2,200',
    duration: '60 MIN',
    image: '/images/nails-1.jpg',
    imageTreatment: 'contrast-115 brightness-90',
  },
  {
    id: 'hair-spa',
    index: '06',
    title: 'Hair Spa',
    category: 'SCALP & SILK THERAPY',
    description:
      'Micro-mist scalp detoxification, peptide bond repair, and deep lipid masks that restore mirror-like shine and weightless movement.',
    startingPrice: '₹3,400',
    duration: '60 MIN',
    image: '/images/hair-salon-2.jpg',
    imageTreatment: 'contrast-110 brightness-90',
  },
  {
    id: 'professional-grooming',
    index: '07',
    title: 'Professional Grooming',
    category: 'PRECISION DETAILING',
    description:
      'Editorial brow lamination, bespoke facial framing, skin-polishing rituals, and camera-ready finishing for executives and grooms.',
    startingPrice: '₹1,800',
    duration: '45 MIN',
    image: '/images/salon-1.jpg',
    imageTreatment: 'contrast-125 brightness-90',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Crimson & Gold Maharani',
    subtitle: 'Airbrush Bridal Complexion & Kundan Styling',
    aspectClass: 'aspect-[3/4]',
    image: '/images/bridal-2.jpg',
    tag: 'BRIDAL COUTURE',
  },
  {
    id: 'g-2',
    title: 'Glass-Lid Minimalism',
    subtitle: 'Dewy Editorial Eye & Feathered Brow Sculpt',
    aspectClass: 'aspect-square',
    image: '/images/makeup-eye.jpg',
    tag: 'EDITORIAL GLAM',
  },
  {
    id: 'g-3',
    title: 'Midnight Atelier Prep',
    subtitle: 'Precision Lip & Luminous Skin Finish',
    aspectClass: 'aspect-[4/5]',
    image: '/images/bridal-1.jpg',
    tag: 'SIGNATURE BRIDE',
  },
  {
    id: 'g-4',
    title: 'Noir Silk Blowout',
    subtitle: 'Monochrome Studio Hair Architecture',
    aspectClass: 'aspect-[16/10]',
    image: '/images/hair-bw.jpg',
    tag: 'HAIR ATELIER',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Ananya Deshmukh',
    role: 'Bridal Client • Demo Review',
    service: 'Royal Bridal Makeup',
    quote:
      'My bridal look felt weightless for fourteen straight hours. Under every flashbulb, my skin looked like real, luminous skin — never cakey, never overdone.',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Rhea Kapoor-Mehta',
    role: 'Creative Director • Demo Review',
    service: 'Hair Styling & Party Glam',
    quote:
      'Éclat feels less like a salon and more like walking onto a Vogue cover shoot. The cobalt lighting, the precision, the calm — completely unmatched.',
    rating: 5,
  },
  {
    id: 't-3',
    name: 'Kavya Nair',
    role: 'Sangeet & Reception Client • Demo Review',
    service: 'Skincare & Editorial Makeup',
    quote:
      'Their pre-event cryo-glow facial transformed my texture in one session. The makeup artists understood my undertone in thirty seconds.',
    rating: 5,
  },
];
