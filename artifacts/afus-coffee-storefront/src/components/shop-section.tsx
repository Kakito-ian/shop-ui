import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Coffee, Home, Plus, Search, ShoppingBag, Star } from 'lucide-react';
import './shop-section.css';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
};

type CategoryId = 'all' | 'signature' | 'espresso' | 'cold' | 'retail';

export type ShopProduct = Product & {
  category: Exclude<CategoryId, 'all'>;
  tag?: string;
  featured?: boolean;
};

const drink = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

const SHOTS = {
  strawberry: drink('photo-1556679343-c7306c1976bc'),
  iced: drink('photo-1509042239860-f550ce710b93'),
  latte: drink('photo-1541167760496-1628856ab772'),
  matcha: drink('photo-1536256263959-770b48d82b0a'),
  flatWhite: drink('photo-1495474472287-4d71bcdd2085'),
  bag: '/afus-yirgacheffe.jpg',
  ritual: '/coffee-ritual.jpg',
};

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'signature', label: 'Signature' },
  { id: 'espresso', label: 'Espresso' },
  { id: 'cold', label: 'Cold' },
  { id: 'retail', label: 'Retail' },
];

export const shopProducts: ShopProduct[] = [
  {
    id: 'strawberry-cloud',
    name: 'Strawberry Cloud',
    description: 'Ripe strawberry, vanilla cream and a cloud-soft finish.',
    price: 6.9,
    rating: 4.9,
    image: SHOTS.strawberry,
    category: 'signature',
    tag: 'Bestseller',
    featured: true,
  },
  {
    id: 'golden-mango',
    name: 'Golden Mango Cooler',
    description: 'Sun-ripened mango, caramelised pineapple and warm spice.',
    price: 6.5,
    rating: 4.8,
    image: SHOTS.iced,
    category: 'signature',
    tag: 'Iced',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    description: 'Ceremonial matcha whisked into sweet milk. Fresh and grassy.',
    price: 6.2,
    rating: 4.9,
    image: SHOTS.matcha,
    category: 'signature',
    tag: 'Green',
  },
  {
    id: 'classic-mocha',
    name: 'Classic Mocha',
    description: 'Dark cocoa, toasted hazelnut and a gentle espresso edge.',
    price: 5.5,
    rating: 4.7,
    image: SHOTS.latte,
    category: 'espresso',
    tag: 'Dark',
  },
  {
    id: 'honey-flat-white',
    name: 'Honey Flat White',
    description: 'Double ristretto, velvet microfoam and a whisper of honey.',
    price: 5.9,
    rating: 4.8,
    image: SHOTS.flatWhite,
    category: 'espresso',
    tag: 'Silky',
  },
  {
    id: 'iced-mocha',
    name: 'Iced Mocha',
    description: 'Espresso, cold milk and cocoa over clear ice.',
    price: 6.1,
    rating: 4.6,
    image: SHOTS.latte,
    category: 'cold',
    tag: 'Iced',
  },
  {
    id: 'vanilla-cloud',
    name: 'Vanilla Cloud',
    description: 'Slow-steeped cold brew folded into vanilla bean cream.',
    price: 6.4,
    rating: 4.8,
    image: SHOTS.iced,
    category: 'cold',
    tag: 'Creamy',
  },
  {
    id: 'yirgacheffe-beans',
    name: 'Yirgacheffe Whole Bean',
    description: 'Floral, tea-like and luminous. Roasted to order.',
    price: 18.0,
    rating: 5.0,
    image: SHOTS.bag,
    category: 'retail',
    tag: 'Retail',
  },
  {
    id: 'coffee-ritual-beans',
    name: 'Coffee Ritual Bag',
    description: 'A rotating single-origin set with brew recipes inside.',
    price: 24.0,
    rating: 4.9,
    image: SHOTS.ritual,
    category: 'retail',
    tag: 'Retail',
  },
];

function categoryLabel(category: ShopProduct['category']) {
  return CATEGORIES.find((item) => item.id === category)?.label ?? category;
}

function ProductCard({
  product,
  added,
  onAdd,
}: {
  product: ShopProduct;
  added: boolean;
  onAdd: (product: Product) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="shop-card"
      data-testid={`card-shop-${product.id}`}
    >
      <div className="shop-card__tile">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="shop-card__panel">
        {product.tag && <span className="shop-card__tag">{product.tag}</span>}
        <h3 className="shop-card__title">{product.name}</h3>
        <p className="shop-card__price">${product.price.toFixed(2)}</p>
        <div className="shop-card__foot">
          <Star size={12} fill="currentColor" strokeWidth={0} />
          <span>{product.rating.toFixed(1)}</span>
        </div>
        <button
          type="button"
          className={`shop-add${added ? ' is-added' : ''}`}
          onClick={() => onAdd(product)}
          aria-label={added ? `${product.name} added to bag` : `Add ${product.name} to bag`}
          data-testid={`button-shop-add-${product.id}`}
        >
          {added ? <Check size={16} /> : <Plus size={18} />}
        </button>
      </div>
    </motion.article>
  );
}

function ListCard({
  product,
  added,
  onAdd,
}: {
  product: ShopProduct;
  added: boolean;
  onAdd: (product: Product) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 18, scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`shop-list-card${product.featured ? ' shop-list-card--featured' : ''}`}
      data-testid={`card-shop-mobile-${product.id}`}
    >
      <img className="shop-list-thumb" src={product.image} alt={product.name} loading="lazy" />
      <div className="shop-list-info">
        {product.tag && <span className="shop-list-tag">{product.tag}</span>}
        <h3 className="shop-list-title">{product.name}</h3>
        <p className="shop-list-meta">
          {categoryLabel(product.category)} · {product.description}
        </p>
      </div>
      <div className="shop-list-side">
        <span className="shop-list-price">${product.price.toFixed(2)}</span>
        <button
          type="button"
          className={`shop-add-circle${added ? ' is-added' : ''}`}
          onClick={() => onAdd(product)}
          aria-label={added ? `${product.name} added to bag` : `Add ${product.name} to bag`}
          data-testid={`button-shop-mobile-add-${product.id}`}
        >
          {added ? <Check size={16} /> : <Plus size={17} />}
        </button>
      </div>
    </motion.article>
  );
}

function ShopMobileNav({ cartCount }: { cartCount: number }) {
  return (
    <motion.nav
      className="shop-mobile-nav"
      aria-label="Shop navigation"
      initial={{ y: 72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 72, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
    >
      <a href="#top" className="shop-mobile-nav-item">
        <Home size={21} />
        <span>Home</span>
      </a>
      <a href="#products" className="shop-mobile-nav-item is-active" aria-current="page">
        <Coffee size={21} />
        <span>Menu</span>
      </a>
      <a href="#products" className="shop-mobile-nav-item">
        <ShoppingBag size={21} />
        <span>Bag</span>
        {cartCount > 0 && <span className="shop-mobile-nav-badge">{cartCount}</span>}
      </a>
    </motion.nav>
  );
}

export function ShopSection({
  onAdd,
  cartCount,
}: {
  onAdd: (product: Product) => void;
  cartCount: number;
}) {
  const [active, setActive] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [navVisible, setNavVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const addedTimer = useRef<number | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setNavVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setNavVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
    };
  }, []);

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return shopProducts.filter((product) => {
      const matchesCategory = active === 'all' || product.category === active;
      const matchesQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.description.toLowerCase().includes(normalized) ||
        product.tag?.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  function handleAdd(product: Product) {
    onAdd(product);
    setAddedId(product.id);
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => {
      setAddedId((current) => (current === product.id ? null : current));
      addedTimer.current = null;
    }, 1600);
  }

  return (
    <section
      ref={sectionRef}
      id="products"
      className="shop-section w-full bg-[#f7f7f5] py-20 scroll-mt-24 md:py-28"
      aria-label="Shop menu"
    >
      <aside className="shop-rail" aria-label="Shop categories">
        <span className="shop-rail-icon" aria-hidden="true">
          <Coffee size={20} />
        </span>
        <div className="shop-rail-list">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`shop-rail-item${active === category.id ? ' is-active' : ''}`}
              onClick={() => setActive(category.id)}
              aria-pressed={active === category.id}
              data-testid={`shop-rail-${category.id}`}
            >
              {category.label}
            </button>
          ))}
        </div>
        <a href="#products" className="shop-rail-icon" aria-label={`Bag, ${cartCount} items`}>
          <ShoppingBag size={20} />
          {cartCount > 0 && <span className="shop-rail-badge">{cartCount}</span>}
        </a>
      </aside>

      <div className="shop-shell">
        <header className="text-center">
          <span className="cc-eyebrow text-forest">The Menu</span>
          <h2 className="cc-h2">
            Shop the <span className="text-lime">Menu</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-mina text-sm leading-relaxed text-forest-mid/80">
            Small-batch drinks, brewed beans and quiet rituals — pick your poison,
            add it to the bag, and let the roastery do the rest.
          </p>
        </header>

        <label className="shop-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the menu..."
            aria-label="Search the menu"
            data-testid="input-shop-search"
          />
        </label>

        <div className="shop-tabs" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active === category.id}
              className={`shop-tab${active === category.id ? ' is-active' : ''}`}
              onClick={() => setActive(category.id)}
              data-testid={`shop-tab-${category.id}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="shop-list" aria-label="Menu items">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => (
              <ListCard
                key={product.id}
                product={product}
                added={addedId === product.id}
                onAdd={handleAdd}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="shop-grid" aria-label="Menu items">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                added={addedId === product.id}
                onAdd={handleAdd}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {navVisible && <ShopMobileNav cartCount={cartCount} />}
      </AnimatePresence>
    </section>
  );
}
