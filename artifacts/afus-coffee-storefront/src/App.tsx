import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, Coffee, Leaf, Menu, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Home() {
  const [weight, setWeight] = useState('250g');
  const [grind, setGrind] = useState('Whole Bean');
  const [cart, setCart] = useState<{ id: number; weight: string; grind: string; qty: number; price: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const weights = ['250g', '500g', '1kg'];
  const grinds = ['Whole Bean', 'Coarse', 'Filter', 'Fine', 'Espresso'];
  const prices: Record<string, number> = { '250g': 18, '500g': 32, '1kg': 58 };
  const flavors = [
    { title: 'Citrus & Jasmine', short: '01 / BRIGHT + FLORAL', copy: 'A sunlit cup: bergamot, white peach and jasmine tea, with a delicate sweetness that lingers.', color: 'citrus', notes: ['Bergamot', 'White peach', 'Jasmine'] },
    { title: 'Caramel & Toffee', short: '02 / ROUND + SWEET', copy: 'Comfort with a little lift. Golden caramel, ripe apricot and a soft, honeyed finish.', color: 'caramel', notes: ['Caramel', 'Apricot', 'Honey'] },
    { title: 'Berry & Dark Chocolate', short: '03 / JUICY + DEEP', copy: 'Wild blueberry meets cocoa nib. A fuller, slower-sipping cup with a clean, generous finish.', color: 'berry', notes: ['Blueberry', 'Cocoa nib', 'Plum'] },
  ];
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const money = (value: number) => `$${value.toFixed(2)}`;

  function addToCart() {
    const id = Date.now();
    setCart((current) => [...current, { id, weight, grind, qty: 1, price: prices[weight] }]);
    setNotice(`Ethiopian Yirgacheffe · ${weight} · ${grind} added to your bag`);
    window.setTimeout(() => setNotice(''), 3600);
  }
  function updateQty(id: number, delta: number) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item).filter((item) => item.qty > 0));
  }
  function removeItem(id: number) {
    setCart((current) => current.filter((item) => item.id !== id));
  }
  useEffect(() => {
    if (!cartOpen) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCartOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const drawer = document.querySelector<HTMLElement>('.cart-drawer');
      const focusable = drawer?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = before; window.removeEventListener('keydown', onKey); };
  }, [cartOpen]);
  const currentFlavor = flavors[selectedFlavor];
  const cartLabel = useMemo(() => itemCount === 1 ? '1 item' : `${itemCount} items`, [itemCount]);

  return (
    <main className="afus">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="announcement">AFUS COFFEE STOREFRONT PREVIEW <span>—</span> ILLUSTRATIVE LOT AND PRICING DATA</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Afus Coffee home" data-testid="link-brand">
          <span className="brand-mark"><Coffee size={20} strokeWidth={1.6} /></span>
          <span>afus<span className="brand-period">.</span><small>COFFEE, WITH A PLACE.</small></span>
        </a>
        <nav className={`main-nav ${mobileMenu ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#coffee" onClick={() => setMobileMenu(false)} data-testid="link-coffee">The coffee</a>
          <a href="#flavour" onClick={() => setMobileMenu(false)} data-testid="link-flavour">Find your flavour</a>
          <a href="#origin" onClick={() => setMobileMenu(false)} data-testid="link-origin">Our origins</a>
        </nav>
        <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Review bag, ${cartLabel}`} data-testid="button-open-cart">
          <span>Bag</span><ShoppingBag size={18} strokeWidth={1.7} /><span className="cart-count" data-testid="text-cart-count">{itemCount}</span>
        </button>
        <button className="menu-trigger" aria-label={mobileMenu ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenu} onClick={() => setMobileMenu((open) => !open)} data-testid="button-mobile-menu">
          {mobileMenu ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> SAMPLE LOT <span className="eyebrow-dot">•</span> ETHIOPIA</div>
          <h1 id="hero-title">A little<br /><em>closer</em> to<br />the source.</h1>
          <p className="hero-lede">Coffee with a story worth slowing down for. Meet the bright, blossom-soft cup of Yirgacheffe.</p>
          <div className="hero-actions">
            <a href="#coffee" className="button button-dark" data-testid="link-discover-coffee">Discover this coffee <ArrowDown size={16} /></a>
            <span className="hero-note">Origin-led<br />coffee, with care.</span>
          </div>
          <div className="hero-index"><span>01</span><i /><span>03</span><span className="hero-scroll">SCROLL TO SAVOR</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-wrap">
            <img src="/afus-yirgacheffe.jpg" alt="Afus Ethiopia Yirgacheffe coffee pouch with roasted beans and jasmine blossoms" className="hero-photo" fetchPriority="high" />
            <div className="photo-stamp"><span>SINGLE</span><span>ORIGIN</span><Leaf size={17} strokeWidth={1.4} /></div>
          </div>
          <div className="score-seal" aria-label="Example cupping score: 88.5 points"><span>SAMPLE CUPPING</span><strong>88.5</strong><span>POINTS</span></div>
          <div className="origin-caption"><span>ILLUSTRATIVE ORIGIN</span><br />Yirgacheffe, Ethiopia</div>
          <div className="hero-orbit" aria-hidden="true">SINGLE ORIGIN · A CUP WITH A PLACE · ROASTED WITH CARE ·</div>
        </div>
      </section>

      <section className="product-section" id="coffee" aria-labelledby="product-title">
        <div className="product-visual">
          <div className="product-image-card">
            <img src="/afus-yirgacheffe.jpg" alt="A fresh bag of Afus Ethiopian Yirgacheffe specialty coffee" loading="lazy" />
            <span className="fresh-badge"><span className="fresh-dot" /> SAMPLE LOT</span>
          </div>
          <div className="product-side-note">GOOD COFFEE<br />HAS A POSTCODE.</div>
        </div>
        <div className="product-info">
          <div className="eyebrow"><span className="eyebrow-line" /> THE CURRENT POUR</div>
          <h2 id="product-title">Ethiopian<br /><em>Yirgacheffe</em></h2>
          <div className="product-meta"><span>WASHED</span><b>·</b><span>HEIRLOOM</span><b>·</b><span>LIGHT ROAST</span></div>
          <p className="product-description">A light-roast showcase for Ethiopian Yirgacheffe. Origin, harvest, process, tasting notes, and score are example details for this storefront preview.</p>
          <div className="tasting-notes">
            <span className="label-small">IN THE CUP</span>
            <span className="note-pill">Jasmine</span><span className="note-pill">Bergamot</span><span className="note-pill">White peach</span>
          </div>
          <div className="selector-block">
            <div className="selector-heading"><span className="label-small">BAG SIZE</span><span className="selected-hint">Choose your ritual</span></div>
            <div className="option-row weight-row" role="group" aria-label="Choose bag weight">
              {weights.map((option) => <button key={option} className={`weight-option ${weight === option ? 'selected' : ''}`} aria-pressed={weight === option} onClick={() => setWeight(option)} data-testid={`button-weight-${option}`}><strong>{option}</strong><span>{money(prices[option])}</span></button>)}
            </div>
          </div>
          <div className="selector-block grind-block">
            <div className="selector-heading"><span className="label-small">GRIND</span><span className="selected-hint">{grind}</span></div>
            <div className="option-row grind-row" role="group" aria-label="Choose grind">
              {grinds.map((option) => <button key={option} className={`grind-option ${grind === option ? 'selected' : ''}`} aria-pressed={grind === option} onClick={() => setGrind(option)} data-testid={`button-grind-${option.toLowerCase().replace(' ', '-')}`}>{option}</button>)}
            </div>
            <p className="grind-hint"><Coffee size={14} /> Whole bean keeps its story a little longer. Choose a grind to match your brewer.</p>
          </div>
          <div className="purchase-row">
            <button className="button button-dark add-button" onClick={addToCart} data-testid="button-add-to-bag"><span>Add to bag</span><span>{money(prices[weight])}</span><ArrowRight size={17} /></button>
            <div className="demo-note"><span className="demo-dot" /> Sample prices · no checkout or payment</div>
          </div>
          <div className="product-promise"><span><Check size={13} /> Small-lot showcase</span><span><Check size={13} /> Single-origin coffee</span></div>
        </div>
      </section>

      <section className="origin-strip" id="origin">
        <div className="origin-heading"><span className="eyebrow">A PLACE, NOT A BLEND</span><h2>Grown at the<br /><em>edge of the clouds.</em></h2></div>
        <div className="origin-story"><p>Make this space yours with the current lot’s story: where it grew, who harvested it, how it was processed, and what makes the cup distinct.</p><a href="#flavour" className="text-link" data-testid="link-origin-flavour">Taste the difference <ArrowRight size={15} /></a></div>
        <div className="origin-stats">
          <div><span className="stat-number">1,950<span>m</span></span><span className="stat-label">SAMPLE ALTITUDE</span></div>
          <div><span className="stat-number">48<span>h</span></span><span className="stat-label">SAMPLE PROCESS TIME</span></div>
          <div><span className="stat-number">88.5</span><span className="stat-label">SAMPLE CUPPING SCORE</span></div>
        </div>
      </section>

      <section className={`flavour-section flavour-${currentFlavor.color}`} id="flavour" aria-labelledby="flavour-title">
        <div className="flavour-topline"><span className="eyebrow">THREE WAYS TO MEET THE CUP</span><span className="flavour-count">0{selectedFlavor + 1} <i /> 03</span></div>
        <div className="flavour-content">
          <div className="flavour-text">
            <span className="flavour-short">{currentFlavor.short}</span>
            <h2 id="flavour-title">{currentFlavor.title}</h2>
            <p>{currentFlavor.copy}</p>
            <div className="flavour-notes" aria-label="Tasting notes">{currentFlavor.notes.map((note) => <span key={note}><i />{note}</span>)}</div>
            <div className="flavour-controls">
              <button onClick={() => setSelectedFlavor((selectedFlavor + 2) % 3)} aria-label="Previous tasting profile" data-testid="button-flavor-previous"><ArrowLeft size={18} /></button>
              <div className="flavour-dots" role="group" aria-label="Choose a tasting profile">{flavors.map((flavor, index) => <button key={flavor.color} className={index === selectedFlavor ? 'active' : ''} onClick={() => setSelectedFlavor(index)} aria-label={`Show ${flavor.title}`} aria-pressed={index === selectedFlavor} data-testid={`button-flavor-${flavor.color}`} />)}</div>
              <button onClick={() => setSelectedFlavor((selectedFlavor + 1) % 3)} aria-label="Next tasting profile" data-testid="button-flavor-next"><ArrowRight size={18} /></button>
            </div>
          </div>
          <div className="flavour-art">
            <div className="flavour-art-circle"><img src="/coffee-ritual.jpg" alt="Overhead pour-over coffee ritual with ceramic cup, coffee beans and jasmine" loading="eager" /></div>
            <svg className="flavour-wheel-ring" viewBox="-100 -100 200 200" role="group" aria-label="Choose a tasting profile">
              <defs><path id="afus-flavour-ring-path" d="M -90 0 A 90 90 0 1 1 90 0 A 90 90 0 1 1 -90 0" /></defs>
              <circle r="90" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth=".4" aria-hidden="true" />
              {flavors.map((flavor, index) => <text key={flavor.color} className={`flavour-wheel-option ${index === selectedFlavor ? 'is-active' : ''}`} textAnchor="middle" role="button" tabIndex={0} aria-label={`Show ${flavor.title}`} aria-pressed={index === selectedFlavor} onClick={() => setSelectedFlavor(index)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedFlavor(index); } }} data-testid={`button-flavor-ring-${flavor.color}`}><textPath href="#afus-flavour-ring-path" startOffset={`${8 + index * 32}%`}>{flavor.title.toUpperCase()}</textPath></text>)}
            </svg>
            <div className="flavour-score"><span>YOUR CUP,<br />YOUR WAY</span><strong>01—03</strong></div>
            <span className="flavour-orbit-label">FOLLOW THE FLAVOUR</span>
            <span className="sr-only" aria-live="polite">{currentFlavor.title} tasting profile selected</span>
          </div>
        </div>
        <div className="flavour-bottomline"><span>FIND YOUR EVERYDAY FAVOURITE</span><span>SCROLL TO EXPLORE <ChevronDown size={14} /></span></div>
      </section>

      <section className="ritual-section">
        <div className="ritual-image"><img src="/coffee-ritual.jpg" alt="A slow pour-over coffee being prepared beside a cup and tasting notes" loading="eager" /></div>
        <div className="ritual-copy"><div className="eyebrow"><span className="eyebrow-line" /> A BETTER FIVE MINUTES</div><h2>Make room<br />for <em>the ritual.</em></h2><p>We believe the best cup isn't rushed. It's the kettle warming, the first bloom, the quiet minute before the day begins.</p><a className="text-link" href="#coffee" data-testid="link-back-to-coffee">Find your next cup <ArrowRight size={15} /></a></div>
        <div className="ritual-mark">AFUS<br /><span>01 / 04</span></div>
      </section>

      <section className="newsletter-section" aria-labelledby="newsletter-title">
        <div><span className="eyebrow">NOTES FROM THE ROASTERY</span><h2 id="newsletter-title">A good thing,<br /><em>now and then.</em></h2></div>
        <div className="newsletter-copy"><p>New harvests, brewing notes and little stories from where our coffee begins. Infrequent, always worth a read.</p><form onSubmit={(event) => { event.preventDefault(); setNotice('Preview only — your email address was not sent.'); const form = event.currentTarget; form.reset(); window.setTimeout(() => setNotice(''), 3600); }} className="newsletter-form"><label className="sr-only" htmlFor="email-signup">Email address</label><input id="email-signup" type="email" placeholder="Your email address" required data-testid="input-newsletter-email" /><button type="submit" aria-label="Join the tasting notes" data-testid="button-newsletter-submit"><ArrowRight size={18} /></button></form><span className="form-footnote">Preview only. Signup is not connected.</span></div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" data-testid="link-footer-brand"><span className="brand-mark"><Coffee size={19} /></span><span>afus<span className="brand-period">.</span><small>COFFEE, WITH A PLACE.</small></span></a>
        <div className="footer-line">GOOD COFFEE HAS A POSTCODE.</div>
        <div className="footer-bottom"><span>© AFUS COFFEE · ORIGIN-LED COFFEE</span><span>GROWN WITH CARE. SHARED WITH YOU.</span><a href="#top" data-testid="link-back-to-top">BACK TO TOP ↑</a></div>
      </footer>

      {notice && <div className="toast-message" role="status" aria-live="polite" aria-atomic="true" data-testid="status-feedback"><span className="toast-check"><Check size={16} /></span>{notice}</div>}
      {cartOpen && <div className="drawer-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" data-testid="panel-cart">
          <div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE COFFEE CORNER</span><h2 id="cart-title">Your bag <span>({itemCount})</span></h2></div><button ref={closeRef} onClick={() => setCartOpen(false)} aria-label="Close bag" className="drawer-close" data-testid="button-close-cart"><X size={20} /></button></div>
          {cart.length ? <><div className="drawer-items">{cart.map((item) => <article className="cart-item" key={item.id} data-testid={`cart-item-${item.id}`}>
            <img src="/afus-yirgacheffe.jpg" alt="" />
            <div className="cart-item-copy"><span className="eyebrow">ETHIOPIA · WASHED</span><h3>Yirgacheffe</h3><p>{item.weight} · {item.grind}</p><div className="quantity-control"><button onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity" data-testid={`button-quantity-minus-${item.id}`}><Minus size={13} /></button><span data-testid={`text-quantity-${item.id}`}>{item.qty}</span><button onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity" data-testid={`button-quantity-plus-${item.id}`}><Plus size={13} /></button></div></div>
            <div className="cart-item-price"><strong>{money(item.price * item.qty)}</strong><button onClick={() => removeItem(item.id)} className="remove-item" data-testid={`button-remove-item-${item.id}`}>Remove</button></div>
          </article>)}</div><div className="drawer-summary"><div><span>Subtotal</span><strong data-testid="text-cart-subtotal">{money(subtotal)}</strong></div><p>This is a local demo bag. No checkout or payment is connected.</p><button className="button button-dark demo-checkout" onClick={() => { setCartOpen(false); setNotice('Your demo bag is ready to review here.'); window.setTimeout(() => setNotice(''), 3600); }} data-testid="button-demo-cart-review">Got it <Check size={16} /></button><button className="continue-link" onClick={() => setCartOpen(false)} data-testid="button-continue-shopping">Keep browsing</button></div></> : <div className="cart-empty" data-testid="empty-cart"><div className="empty-icon"><Coffee size={27} /></div><h3>Nothing brewing yet.</h3><p>Your next favourite cup is waiting just a little further down.</p><button className="button button-dark" onClick={() => { setCartOpen(false); document.getElementById('coffee')?.scrollIntoView({ behavior: 'smooth' }); }} data-testid="button-empty-cart-shop">Meet the coffee <ArrowRight size={16} /></button></div>}
        </aside>
      </div>}
    </main>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
