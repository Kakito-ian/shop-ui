import RotatingFlavorSlider, { type FlavorSlide } from '@/components/rotating-flavor-slider';
import SiteNavbar from '@/components/site-navbar';

// TODO(assets): placeholder image URLs — replace with real product photography.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

// Top-down / cup shots used as rotating product placeholders.
const SHOTS = {
  strawberryDrink: img('photo-1556679343-c7306c1976bc'), // strawberry smoothie cup
  icedCoffee: img('photo-1509042239860-f550ce710b93'), // iced coffee glass
  latteArt: img('photo-1541167760496-1628856ab772'), // top-down latte art
  matcha: img('photo-1536256263959-770b48d82b0a'), // matcha latte
};

// Corner garnish placeholders (coffee beans / pastry).
const DECOR = {
  beans: img('photo-1447933601403-0c6688de566e'), // coffee beans
  croissant: img('photo-1555507036-ab1f4038808a'), // croissant
};

// Full-page per-flavour backgrounds (larger crop for the rotating stage).
const bgImg = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;
const BG = {
  strawberry: bgImg('photo-1495474472287-4d71bcdd2085'), // pink latte art, top-down
  mango: bgImg('photo-1501339847302-ac426a4a7cbb'), // bright cafe scene
  mocha: bgImg('photo-1442512595331-e89e73853f31'), // mocha cup with beans
  matcha: bgImg('photo-1524350876685-274059332603'), // iced green drink
};

// Local hero-slider assets: one folder per slide (01–04). Folders 02–04
// are placeholders until their photography lands.
const LOCAL_BG = {
  slide1: '/images/hero-slider/01/Roasted%20Coffee%20Beans%20on%20Olive%20Green.png',
};

// Decorative cutouts — slide 1 only for now.
const LOCAL_OVERLAY = {
  slide1: '/images/hero-slider/01/Glossy%20Green%20Leaves%20Cutout%20Top%20left.png',
};

export const heroSlides: FlavorSlide[] = [
  {
    name: 'Strawberry Cream',
    bg: LOCAL_BG.slide1,
    overlay: LOCAL_OVERLAY.slide1,
    title: 'Strawberry Cream',
    eyebrow: '01 / THE COFFEE',
    description: 'Ripe strawberry, vanilla cream and a cloud-soft finish. Sweet, smooth and dangerously drinkable.',
    tagline: 'Creamed berries, zero regrets.',
    cta: { label: 'Order Now', href: '/shop' },
    image: SHOTS.strawberryDrink,
    alt: 'Strawberry cream coffee topped with cream and fresh berries',
    color: '#0E3D29',
    decor: [DECOR.beans],
  },
  {
    name: 'Golden Mango',
    bg: BG.mango,
    title: 'Golden Mango',
    eyebrow: '02 / THE RITUAL',
    description: 'Sun-ripened mango, caramelised pineapple and a warm hint of spice. Sunshine in a cup.',
    tagline: 'Tropical sunshine, iced to perfection.',
    cta: { label: 'Order Now', href: '/shop' },
    image: SHOTS.icedCoffee,
    alt: 'Golden mango coffee with tropical fruit garnish',
    color: '#D96B52',
    decor: [DECOR.croissant],
  },
  {
    name: 'Classic Mocha',
    bg: BG.mocha,
    title: 'Classic Mocha',
    eyebrow: '03 / THE CLASSIC',
    description: 'Dark cocoa, toasted hazelnut and a gentle espresso edge. The one everybody orders twice.',
    tagline: 'The order everybody places twice.',
    cta: { label: 'Order Now', href: '/shop' },
    image: SHOTS.latteArt,
    alt: 'Classic mocha coffee with chocolate drizzle',
    color: '#C75F47',
    decor: [DECOR.beans],
  },
  {
    name: 'Matcha Latte',
    bg: BG.matcha,
    title: 'Matcha Latte',
    eyebrow: '04 / THE DETAILS',
    description: 'Ceremonial matcha whisked into sweet milk. Fresh, grassy and quietly energising.',
    tagline: 'Calm, green, and quietly energising.',
    cta: { label: 'Order Now', href: '/shop' },
    image: SHOTS.matcha,
    alt: 'Iced matcha latte with vibrant green colour',
    color: '#BB5340',
    decor: [DECOR.croissant],
  },
];

// const WATERMARK_WORD = 'COFFEE '; // disabled with the watermark block below

export default function CoffeeHero({ cartCount }: { cartCount: number }) {
  return (
    <RotatingFlavorSlider
      id="top"
      slides={heroSlides}
      className="cc-hero"
      scrollPerSlide={0.8}
      dwell={0.5}
    >
      {/* PARTIAL REMOVAL — watermark + hero word disabled: the giant COFFEE
          typography read as a heavy overlay over the new split layout and
          per-flavour photo backgrounds. To restore, uncomment both blocks
          below (WATERMARK_WORD constant can stay). */}
      {/*
      <div className="cc-watermark" aria-hidden="true">
        <div className="cc-watermark-inner">
          {Array.from({ length: 10 }, (_, row) => (
            <p key={row} className="cc-watermark-row">
              {WATERMARK_WORD.repeat(20)}
            </p>
          ))}
        </div>
      </div>
      <div className="cc-hero-word" aria-hidden="true">
        <span>Coffee</span>
      </div>
      */}
      <div className="cc-hero-vignette" aria-hidden="true" />
      <div className="cc-scroll-cue" aria-hidden="true">
        <span className="cc-scroll-cue-text">Scroll to taste</span>
        <svg width="12" height="18" viewBox="0 0 12 18" fill="none">
          <path
            d="M6 1v14M2.5 11l3.5 4 3.5-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <SiteNavbar cartCount={cartCount} />
    </RotatingFlavorSlider>
  );
}
