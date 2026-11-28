import type { ReactNode } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  Coffee,
  Gift,
  Leaf,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  UserPlus,
} from 'lucide-react';
import { shopProducts, type Product } from './shop-section';

const campaigns = [
  {
    title: 'Spring Menu Drop',
    copy: 'New seasonal lattes and cold foams are live on the board.',
    cta: 'Shop the drop',
    image: shopProducts[0]?.image ?? '/coffee-ritual.jpg',
    href: '#products',
  },
  {
    title: 'Afus Club',
    copy: 'Earn stars on every cup, unlock early access and member pours.',
    cta: 'See perks',
    image: '/afus-yirgacheffe.jpg',
    href: '#products',
  },
  {
    title: 'Gift Cards',
    copy: 'Send a bag, a beans bundle or a full ritual in one tap.',
    cta: 'Send one',
    image: '/coffee-ritual.jpg',
    href: '#products',
  },
  {
    title: 'Brew Guides',
    copy: 'Recipes, ratios and tasting notes for the retail beans.',
    cta: 'Open guide',
    image: shopProducts[7]?.image ?? '/afus-yirgacheffe.jpg',
    href: '#products',
  },
];

const categories = [
  { label: 'Signature', copy: 'Bestselling drinks', count: 3, image: shopProducts[0]?.image },
  { label: 'Espresso', copy: 'Shorts, flat whites, mochas', count: 2, image: shopProducts[3]?.image },
  { label: 'Cold', copy: 'Iced, creamy, refreshing', count: 2, image: shopProducts[1]?.image },
  { label: 'Retail', copy: 'Beans and brew kits', count: 2, image: shopProducts[7]?.image },
];

const bestsellers = [...shopProducts]
  .sort((a, b) => b.rating - a.rating || b.price - a.price)
  .slice(0, 4);

const values = [
  { icon: Leaf, title: 'Fresh roasted', copy: 'Beans are roasted to order, never sitting on a shelf.' },
  { icon: Coffee, title: 'Direct trade', copy: 'Named farms, transparent pricing and seasonal lots.' },
  { icon: Truck, title: 'Fast pickup', copy: 'Order ahead and grab your cup without the queue.' },
  { icon: Gift, title: 'Gift ready', copy: 'Digital cards, bean bundles and subscription boxes.' },
];

const services = [
  { icon: ShoppingBag, title: 'Store locator', copy: 'Find the nearest counter, drive-thru or pickup point.' },
  { icon: Coffee, title: 'Catering', copy: 'Coffee stations, branded cups and event menus.' },
  { icon: Gift, title: 'Gift cards', copy: 'Send credit instantly or print a card for later.' },
  { icon: UserPlus, title: 'Afus Club', copy: 'Stars, early drops and member-only brews.' },
];

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="cc-eyebrow text-forest">{eyebrow}</span>
      <h2 className="cc-h2">{title}</h2>
      {copy && <p className="mt-4 font-mina text-sm leading-relaxed text-forest-mid/80">{copy}</p>}
    </div>
  );
}

export function ShopDesktopSections({ onAdd }: { onAdd: (product: Product) => void }) {
  return (
    <div className="shop-desktop-sections">
      <section className="border-b border-forest/10 bg-[#f7f7f5] px-5 py-10 md:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Campaigns"
          title={<>Latest <span className="text-lime">Drops</span></>}
          copy="Catalog tiles for the newest menu, membership, gifting and brew content."
        />
        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {campaigns.map((campaign) => (
            <a
              key={campaign.title}
              href={campaign.href}
              className="group overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden bg-forest/5">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-forest px-3 py-1 font-condensed text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
                  New
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-condensed text-xl font-bold uppercase text-forest">{campaign.title}</h3>
                <p className="mt-2 font-mina text-xs leading-relaxed text-forest-mid/75">{campaign.copy}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-forest">
                  {campaign.cta}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-cream px-5 py-10 md:px-8 lg:px-12">
        <SectionHeading eyebrow="Browse" title={<>Shop by <span className="text-lime">Category</span></>} />
        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category) => (
            <a
              key={category.label}
              href="#products"
              className="group flex min-h-44 flex-col justify-between rounded-[1.75rem] bg-forest p-5 text-cream shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-forest-mid"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-condensed text-lg font-bold uppercase">{category.label}</p>
                  <p className="mt-1 font-mina text-xs text-cream/70">{category.copy}</p>
                </div>
                <span className="rounded-full bg-cream/15 px-2.5 py-1 font-mina text-[10px] font-bold uppercase tracking-widest">
                  {category.count}
                </span>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-lime">
                  View menu
                </span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f7f5] px-5 py-10 md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Popular"
            title={<>Bestselling <span className="text-lime">Pours</span></>}
          />
          <Link href="/shop" className="inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-forest hover:text-forest-mid">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
          {bestsellers.map((product) => (
            <article
              key={product.id}
              className="w-[14rem] shrink-0 rounded-[1.75rem] border border-forest/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              data-testid={`card-bestseller-${product.id}`}
            >
              <div className="relative flex h-36 items-center justify-center">
                <img src={product.image} alt={product.name} loading="lazy" className="h-full w-auto object-contain drop-shadow-lg" />
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-amber">
                    <Star size={12} fill="currentColor" strokeWidth={0} />
                    <span className="font-mina text-xs font-bold text-forest">{product.rating.toFixed(1)}</span>
                  </div>
                  <h3 className="mt-1 truncate font-condensed text-base font-bold uppercase text-forest">{product.name}</h3>
                  <p className="font-condensed text-sm font-bold text-forest-mid">${product.price.toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={`Add ${product.name} to bag`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-cream transition-colors hover:bg-forest-mid active:scale-95"
                >
                  <Plus size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream px-5 py-8 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="rounded-[1.5rem] bg-white/70 p-5 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream">
                <value.icon size={18} />
              </div>
              <h3 className="mt-4 font-condensed text-base font-bold uppercase text-forest">{value.title}</h3>
              <p className="mt-2 font-mina text-xs leading-relaxed text-forest-mid/75">{value.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ShopSupportSections() {
  return (
    <div className="shop-support-sections">
      <section className="bg-forest px-5 py-14 text-cream md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="cc-eyebrow text-lime">Membership</span>
            <h2 className="cc-h2 text-cream">Join the Afus Club</h2>
            <p className="mt-4 max-w-xl font-mina text-sm leading-relaxed text-cream/75">
              Earn stars on every cup, unlock member pours, early seasonal drops and free upgrades on your usual order.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Earn 1 star / $1', 'Member early access', 'Free size upgrades'].map((perk) => (
                <span key={perk} className="rounded-full border border-cream/20 px-4 py-2 font-mina text-xs text-cream/85">
                  {perk}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-cream/15 bg-white/5 p-6 backdrop-blur-sm">
            <h3 className="font-condensed text-xl font-bold uppercase">Start earning today</h3>
            <p className="mt-2 font-mina text-xs text-cream/70">Use the same phone number at checkout. No app required for the first pour.</p>
            <a
              href="#products"
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3 font-condensed text-sm font-bold uppercase tracking-[0.14em] text-forest transition-transform hover:-translate-y-0.5"
            >
              See member drinks <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] px-5 py-10 md:px-8 lg:px-12">
        <SectionHeading eyebrow="Services" title={<>More than <span className="text-lime">the counter</span></>} />
        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <a
              key={service.title}
              href="#products"
              className="group rounded-[1.75rem] border border-forest/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream transition-colors group-hover:bg-forest-mid">
                <service.icon size={18} />
              </div>
              <h3 className="mt-4 font-condensed text-lg font-bold uppercase text-forest">{service.title}</h3>
              <p className="mt-2 font-mina text-xs leading-relaxed text-forest-mid/75">{service.copy}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-cream px-5 py-12 md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center rounded-[2rem] bg-forest px-6 py-10 text-center text-cream shadow-2xl md:px-10">
          <span className="cc-eyebrow text-lime">Newsletter</span>
          <h2 className="cc-h2 text-cream">Get the next drop first</h2>
          <p className="mt-3 max-w-lg font-mina text-sm text-cream/70">
            Seasonal menus, brew recipes and member-only offers. One email, no noise.
          </p>
          <form className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
            <input
              type="email"
              required
              placeholder="you@example.com"
              aria-label="Email address"
              className="h-12 flex-1 rounded-full border border-cream/20 bg-white/10 px-5 font-mina text-sm text-cream outline-none placeholder:text-cream/50 focus:border-lime"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-lime px-6 font-condensed text-sm font-bold uppercase tracking-[0.14em] text-forest transition-transform hover:-translate-y-0.5"
            >
              Join
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
