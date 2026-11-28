import { useState } from 'react';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { BRAND } from '@/lib/brand';

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Our Coffee', href: '#product-reveal' },
  { label: 'Shop', href: '#shop' },
  { label: 'Contact', href: '#contact' },
];

export default function SiteNavbar({ cartCount }: { cartCount: number }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-4 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 items-center justify-between gap-6 rounded-full border border-forest/15 bg-white/70 px-5 py-2.5 font-mina text-forest shadow-lg shadow-black/5 backdrop-blur-md md:px-7">
      <a
        href="#top"
        aria-label={`${BRAND.full} home`}
        className="inline-flex items-center hover:scale-105 transition-transform"
        data-testid="link-brand"
      >
        <img
          src={BRAND.logo}
          alt={`${BRAND.full} logo`}
          className="h-8 w-auto object-contain"
        />
      </a>

      <nav className="hidden md:flex space-x-10" aria-label="Main navigation">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-xs font-bold tracking-widest uppercase hover:text-forest-mid transition-colors"
            data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <a
          href="#shop"
          className="relative hover:scale-110 transition-transform"
          aria-label={`Bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
          data-testid="link-cart"
        >
          <ShoppingCart size={20} strokeWidth={2} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 rounded-full bg-lime text-forest text-[9px] font-bold grid place-items-center">
              {cartCount}
            </span>
          )}
        </a>
        <a
          href="#shop"
          className="hidden sm:inline-block bg-forest text-cream px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg hover:bg-forest-mid transition-colors"
          data-testid="link-order-now"
        >
          Order Now
        </a>
        <button
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          data-testid="button-mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden absolute top-full left-0 w-full mt-2 bg-white/90 backdrop-blur-md text-forest rounded-[1.75rem] px-8 py-6 flex flex-col gap-5 border border-forest/15 shadow-lg"
          aria-label="Mobile navigation"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-bold tracking-widest uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
