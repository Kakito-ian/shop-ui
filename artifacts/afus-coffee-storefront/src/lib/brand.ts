// AFUSA Highland Coffee — shared brand identity, product lineup, and motion language.

export const BRAND = {
  name: 'AFUSA',
  full: 'AFUSA Highland Coffee',
  tagline: 'Highland coffee, roasted with intent.',
  logo: '/images/afusa-logo-top-nav-alpha.png',
  packet: '/images/product-coffee-packet-tilted.png',
};

export type ProductLine = {
  id: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  tagline: string;
  origin: string;
  notes: string;
  price: number;
  /** Theme color used by the hero wheel and section accents. */
  color: string;
  /** Soft tint of the theme color for light backgrounds. */
  tint: string;
  /** Photo used inside the hero wheel. */
  image: string;
  alt: string;
};

// Local coffee imagery reused across the hero wheel and shop.
const LOCAL = {
  beansOlive: '/images/hero-slider/01/Roasted%20Coffee%20Beans%20on%20Olive%20Green.png',
  leaves: '/images/hero-slider/01/Glossy%20Green%20Leaves%20Cutout%20Top%20left.png',
  yirgacheffe: '/afus-yirgacheffe.jpg',
  ritual: '/coffee-ritual.jpg',
  packet: '/images/product-coffee-packet-tilted.png',
};

export const heroProducts: ProductLine[] = [
  {
    id: 'yirgacheffe',
    name: 'Yirgacheffe',
    eyebrow: '01 / THE ORIGIN',
    title: 'Yirgacheffe',
    description:
      'Floral, tea-bright and luminous. Grown high in the Ethiopian highlands and washed at origin for a cup that tastes like citrus blossom and honey.',
    tagline: 'Highland-grown. Luminous in the cup.',
    origin: 'Yirgacheffe · Ethiopia',
    notes: 'Jasmine · Bergamot · Honey',
    price: 18.0,
    color: '#0e3d29',
    tint: '#e8efe6',
    image: LOCAL.yirgacheffe,
    alt: 'Bag of AFUSA Yirgacheffe single-origin coffee',
  },
  {
    id: 'sidamo',
    name: 'Sidamo',
    eyebrow: '02 / THE ROAST',
    title: 'Sidamo',
    description:
      'A medium roast with berry sweetness and a soft, rounded body. Sun-dried natural processing keeps the fruit loud and the finish long.',
    tagline: 'Berry-bright, sun-dried, softly sweet.',
    origin: 'Sidamo · Ethiopia',
    notes: 'Blueberry · Cocoa · Brown sugar',
    price: 19.0,
    color: '#b87333',
    tint: '#f3e8db',
    image: LOCAL.ritual,
    alt: 'Bag of AFUSA Sidamo natural-process coffee',
  },
  {
    id: 'highland-blend',
    name: 'Highland Blend',
    eyebrow: '03 / THE HOUSE',
    title: 'Highland Blend',
    description:
      'Our signature mix — forest-dark and chocolate-led with a whisper of citrus. The blend we pour every morning at the roastery.',
    tagline: 'The house cup. Chocolate, citrus, calm.',
    origin: 'Highland Blend · Signature',
    notes: 'Dark chocolate · Orange peel · Cedar',
    price: 16.0,
    color: '#1a4d2e',
    tint: '#e6eee8',
    image: LOCAL.beansOlive,
    alt: 'AFUSA Highland Blend coffee beans',
  },
];

// Motion language — shared easing and timing so every section feels continuous.
export const MOTION = {
  ease: [0.22, 1, 0.36, 1] as const,
  easeOut: [0.16, 1, 0.3, 1] as const,
  duration: 0.7,
  stagger: 0.12,
};

export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: MOTION.duration, ease: MOTION.easeOut as const },
};

export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: MOTION.duration, ease: MOTION.easeOut as const },
};

export const fadeLeft = {
  initial: { opacity: 0, x: -60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: MOTION.duration, ease: MOTION.easeOut as const },
};

export const fadeRight = {
  initial: { opacity: 0, x: 60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: MOTION.duration, ease: MOTION.easeOut as const },
};

export { LOCAL };
