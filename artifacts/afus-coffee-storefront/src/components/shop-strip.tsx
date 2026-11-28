import { Link } from 'wouter';
import { Plus, Star } from 'lucide-react';
import { shopProducts, type Product } from './shop-section';

const stripProducts = shopProducts.slice(0, 6);

export function ShopStrip({ onAdd }: { onAdd: (product: Product) => void }) {
  return (
    <section id="shop-strip" className="w-full bg-cream py-20 scroll-mt-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <header className="flex flex-col items-center text-center">
          <span className="cc-eyebrow text-forest">The Menu</span>
          <h2 className="cc-h2">
            Our Signature <span className="text-lime">Menu</span>
          </h2>
          <p className="mt-4 max-w-xl font-mina text-sm leading-relaxed text-forest-mid/80">
            A quick strip of what is on today. Step inside the full shop for
            categories, search and the whole board.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.14em] text-cream shadow-lg transition-all hover:-translate-y-0.5 hover:bg-forest-mid"
            data-testid="link-shop-now"
          >
            Shop Now
          </Link>
        </header>

        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:thin]">
          {stripProducts.map((product) => (
            <article
              key={product.id}
              className="group w-[13.5rem] shrink-0 snap-start rounded-[1.75rem] bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:w-[15rem]"
              data-testid={`card-shop-strip-${product.id}`}
            >
              <div className="relative flex h-36 items-center justify-center">
                <div
                  className="absolute inset-x-4 bottom-2 h-16 rounded-full bg-forest/5 blur-md transition-opacity duration-500 group-hover:opacity-80"
                  aria-hidden="true"
                />
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-auto object-contain drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-2"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-amber">
                    <Star size={13} fill="currentColor" strokeWidth={0} />
                    <span className="font-mina text-xs font-bold text-forest">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-condensed text-lg font-bold uppercase text-forest">
                    {product.name}
                  </h3>
                  <p className="mt-1 font-condensed text-base font-bold text-forest-mid">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={`Add ${product.name} to bag`}
                  data-testid={`button-shop-strip-add-${product.id}`}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-cream transition-all hover:bg-forest-mid active:scale-95"
                >
                  <Plus size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
