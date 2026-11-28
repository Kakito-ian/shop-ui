import RotatingFlavorSlider, { type FlavorSlide } from '@/components/rotating-flavor-slider';
import SiteNavbar from '@/components/site-navbar';
import { BRAND, heroProducts } from '@/lib/brand';

const heroSlides: FlavorSlide[] = heroProducts.map((p) => ({
  name: p.name,
  title: p.title,
  eyebrow: p.eyebrow,
  description: p.description,
  tagline: p.tagline,
  cta: { label: 'Explore the Coffee', href: '#product-reveal' },
  image: p.image,
  alt: p.alt,
  color: p.color,
  ringText: p.name,
}));

export default function CoffeeHero({ cartCount }: { cartCount: number }) {
  return (
    <RotatingFlavorSlider
      id="top"
      slides={heroSlides}
      className="cc-hero"
      scrollPerSlide={0.8}
      dwell={0.5}
    >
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
      <a className="cc-hero-brandmark" href="#top" aria-label={`${BRAND.full} home`}>
        <img src={BRAND.logo} alt={`${BRAND.full} logo`} className="cc-hero-brandmark-img" />
      </a>
    </RotatingFlavorSlider>
  );
}
