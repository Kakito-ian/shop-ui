import { Link } from 'wouter';
import { ShoppingBag } from 'lucide-react';
import { ShopSection, type Product } from './shop-section';
import { ShopDesktopSections, ShopSupportSections } from './shop-desktop';

export function ShopPage({
  onAdd,
  cartCount,
}: {
  onAdd: (product: Product) => void;
  cartCount: number;
}) {
  return (
    <div id="top" className="min-h-screen bg-[#f7f7f5]">
      <header className="sticky top-0 z-50 border-b border-forest/10 bg-[#f7f7f5]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className="font-condensed text-xl font-bold uppercase tracking-tight text-forest"
            data-testid="link-shop-brand"
          >
            Coffee<span className="text-lime">&amp;</span>Co.
          </Link>
          <nav className="flex items-center gap-5 font-mina text-xs font-bold uppercase tracking-widest text-forest" aria-label="Shop navigation">
            <Link href="/" className="transition-colors hover:text-forest-mid">
              Home
            </Link>
            <Link href="/shop" className="text-forest-mid" aria-current="page">
              Shop
            </Link>
            <Link href="/shop" className="relative transition-colors hover:text-forest-mid" aria-label={`Bag, ${cartCount} items`}>
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-lime px-1 text-[9px] font-bold text-forest">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <div className="hidden md:block">
        <ShopDesktopSections onAdd={onAdd} />
      </div>

      <ShopSection onAdd={onAdd} cartCount={cartCount} />

      <div className="hidden md:block">
        <ShopSupportSections />
      </div>
    </div>
  );
}
