import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Check } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import CoffeeHero from '@/components/coffee-hero';
import { FarmToCupSection } from '@/components/farm-to-cup';
import {
  ContactSection,
  FlavourSection,
  Footer,
  SkipLink,
} from '@/components/page-sections';
import type { Product } from '@/components/shop-section';
import { ShopPage } from '@/components/shop-page';
import { ShopStrip } from '@/components/shop-strip';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Home({
  cartCount,
  onAdd,
  onNotice,
}: {
  cartCount: number;
  onAdd: (product: Product) => void;
  onNotice: (message: string) => void;
}) {
  return (
    <>
      <CoffeeHero cartCount={cartCount} />
      <FlavourSection />
      <ShopStrip onAdd={onAdd} />
      <FarmToCupSection />
      <ContactSection onNotice={onNotice} />
      <Footer onNotice={onNotice} />
    </>
  );
}

function Storefront() {
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState('');

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3600);
  }

  function addToBag(product: Product) {
    setCartCount((count) => count + 1);
    notify(`${product.name} added to your bag`);
  }

  return (
    <main className="w-full min-h-screen font-sans bg-cream">
      <SkipLink />
      <Switch>
        <Route
          path="/"
          component={() => (
            <Home cartCount={cartCount} onAdd={addToBag} onNotice={notify} />
          )}
        />
        <Route
          path="/shop"
          component={() => <ShopPage cartCount={cartCount} onAdd={addToBag} />}
        />
        <Route component={NotFound} />
      </Switch>
      {notice && (
        <div className="cc-toast" role="status" aria-live="polite" aria-atomic="true" data-testid="status-feedback">
          <Check size={16} />
          {notice}
        </div>
      )}
    </main>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Storefront />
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
