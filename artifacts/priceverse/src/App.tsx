import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  CircleHelp,
  ExternalLink,
  Heart,
  Laptop,
  Menu,
  Moon,
  PackageOpen,
  Search,
  Shirt,
  Smartphone,
  Sparkles,
  Sun,
  Tag,
  Utensils,
  X,
  Zap,
} from 'lucide-react';

type Category = 'All' | 'Tech' | 'Fashion' | 'Beauty' | 'Home' | 'Grocery';
type Store = 'Amazon' | 'Flipkart' | 'Myntra' | 'Meesho' | 'Ajio' | 'Nykaa';

type Product = {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  store: Store;
  price: string;
  oldPrice: string;
  discount: number;
  rating: string;
  reviews: string;
  visual: string;
  visualClass: string;
  note: string;
};

const queryClient = new QueryClient();

const categories: { label: Category; icon: typeof Smartphone; color: string }[] = [
  { label: 'All', icon: Sparkles, color: 'bg-[hsl(var(--secondary))]' },
  { label: 'Tech', icon: Smartphone, color: 'bg-[#d9e8ff]' },
  { label: 'Fashion', icon: Shirt, color: 'bg-[#ffd9d0]' },
  { label: 'Beauty', icon: Sparkles, color: 'bg-[#f3d9f7]' },
  { label: 'Home', icon: Laptop, color: 'bg-[#f8e7b3]' },
  { label: 'Grocery', icon: Utensils, color: 'bg-[#d5efda]' },
];

const stores: { name: Store; mark: string; className: string }[] = [
  { name: 'Amazon', mark: 'a', className: 'bg-[#f5c36b] text-[#382916]' },
  { name: 'Flipkart', mark: 'f', className: 'bg-[#b8d6ff] text-[#1c4b96]' },
  { name: 'Myntra', mark: 'm', className: 'bg-[#ffc9df] text-[#8e2751]' },
  { name: 'Meesho', mark: 'm', className: 'bg-[#dfc9fa] text-[#62318d]' },
  { name: 'Ajio', mark: 'aj', className: 'bg-[#d1e8e3] text-[#23584f]' },
  { name: 'Nykaa', mark: 'n', className: 'bg-[#f9cad2] text-[#9c2b46]' },
];

const products: Product[] = [
  {
    id: 1,
    name: 'Nothing Phone (2a) 5G',
    category: 'Tech',
    store: 'Flipkart',
    price: '₹23,999',
    oldPrice: '₹27,999',
    discount: 14,
    rating: '4.5',
    reviews: '2.4k',
    visual: 'PHONE',
    visualClass: 'product-tech',
    note: 'Lowest in 30 days',
  },
  {
    id: 2,
    name: 'Air Max 1 Essential Sneakers',
    category: 'Fashion',
    store: 'Myntra',
    price: '₹7,495',
    oldPrice: '₹10,995',
    discount: 32,
    rating: '4.7',
    reviews: '891',
    visual: 'AIR',
    visualClass: 'product-sneaker',
    note: 'Price dropped ₹1,200',
  },
  {
    id: 3,
    name: 'Dyson Airwrap Multi-Styler',
    category: 'Beauty',
    store: 'Nykaa',
    price: '₹43,900',
    oldPrice: '₹49,900',
    discount: 12,
    rating: '4.8',
    reviews: '342',
    visual: 'DYSON',
    visualClass: 'product-beauty',
    note: 'Only 3 left at this price',
  },
  {
    id: 4,
    name: 'Stanley Quencher Tumbler 1.18L',
    category: 'Home',
    store: 'Amazon',
    price: '₹3,799',
    oldPrice: '₹4,999',
    discount: 24,
    rating: '4.6',
    reviews: '1.1k',
    visual: 'QUENCHER',
    visualClass: 'product-home',
    note: 'Trending this week',
  },
  {
    id: 5,
    name: 'Minimal Linen Shirt',
    category: 'Fashion',
    store: 'Ajio',
    price: '₹1,299',
    oldPrice: '₹2,499',
    discount: 48,
    rating: '4.4',
    reviews: '672',
    visual: 'LINEN',
    visualClass: 'product-linen',
    note: 'Best value pick',
  },
  {
    id: 6,
    name: 'Kindle Paperwhite 16 GB',
    category: 'Tech',
    store: 'Amazon',
    price: '₹12,999',
    oldPrice: '₹14,999',
    discount: 13,
    rating: '4.7',
    reviews: '3.8k',
    visual: 'KINDLE',
    visualClass: 'product-kindle',
    note: 'Great for gifting',
  },
  {
    id: 7,
    name: 'Nourishing Skin Starter Set',
    category: 'Beauty',
    store: 'Meesho',
    price: '₹899',
    oldPrice: '₹1,499',
    discount: 40,
    rating: '4.3',
    reviews: '511',
    visual: 'GLOW',
    visualClass: 'product-glow',
    note: 'Top rated under ₹1k',
  },
  {
    id: 8,
    name: 'Smart Air Fryer 4.2L',
    category: 'Home',
    store: 'Flipkart',
    price: '₹5,490',
    oldPrice: '₹7,990',
    discount: 31,
    rating: '4.5',
    reviews: '988',
    visual: 'AIR FRY',
    visualClass: 'product-fryer',
    note: 'Deal ends tonight',
  },
];

function ProductVisual({ product }: { product: Product }) {
  return (
    <div className={`relative flex h-full min-h-[190px] items-center justify-center overflow-hidden ${product.visualClass}`}>
      <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border-[18px] border-current opacity-15" />
      <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full border-[13px] border-current opacity-15" />
      <div className="relative z-[1] text-center">
        {product.category === 'Tech' && <Smartphone className="mx-auto mb-2 h-20 w-20 opacity-75" strokeWidth={1.1} />}
        {product.category === 'Fashion' && <Shirt className="mx-auto mb-2 h-20 w-20 opacity-75" strokeWidth={1.1} />}
        {product.category === 'Beauty' && <Sparkles className="mx-auto mb-2 h-20 w-20 opacity-75" strokeWidth={1.1} />}
        {product.category === 'Home' && <PackageOpen className="mx-auto mb-2 h-20 w-20 opacity-75" strokeWidth={1.1} />}
        <span className="font-mono-ui text-[10px] font-medium uppercase tracking-[.22em] opacity-75">{product.visual}</span>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-white/70 px-2 py-1 font-mono-ui text-[9px] uppercase tracking-wider text-[#312c38] backdrop-blur-sm dark:bg-black/30 dark:text-white">
        {product.store}
      </span>
    </div>
  );
}

function ProductCard({ product, saved, onSave }: { product: Product; saved: boolean; onSave: () => void }) {
  return (
    <article className="deal-card group overflow-hidden rounded-[1.35rem] border border-card-border bg-card" data-testid={`card-product-${product.id}`}>
      <div className="relative">
        <ProductVisual product={product} />
        <button
          type="button"
          onClick={onSave}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`icon-button absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 backdrop-blur-sm ${saved ? 'bg-[hsl(var(--secondary))] text-foreground' : 'bg-white/70 text-foreground dark:bg-black/25 dark:text-white'}`}
          data-testid={`button-save-product-${product.id}`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>
        <span className="absolute left-3 top-3 rounded-full bg-[hsl(var(--accent))] px-2.5 py-1 font-mono-ui text-[10px] font-medium text-foreground">
          -{product.discount}%
        </span>
      </div>
      <div className="space-y-3 p-4">
        <div>
          <p className="mb-1 font-mono-ui text-[10px] uppercase tracking-[.13em] text-muted-foreground">{product.note}</p>
          <h3 className="line-clamp-2 min-h-[2.9rem] font-display text-[17px] leading-tight">{product.name}</h3>
        </div>
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-display text-xl">{product.price}</p>
            <p className="text-xs text-muted-foreground line-through">{product.oldPrice}</p>
          </div>
          <p className="flex items-center gap-1 text-xs font-medium">
            <span className="text-[#e19833]">★</span> {product.rating} <span className="text-muted-foreground">({product.reviews})</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.open('https://www.google.com/search?q=' + encodeURIComponent(product.name), '_blank', 'noopener,noreferrer')}
          className="flex w-full items-center justify-between rounded-xl bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90"
          data-testid={`button-view-deal-${product.id}`}
        >
          View best price <ExternalLink className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

function Header({ theme, onTheme, menuOpen, setMenuOpen, onSearch }: { theme: 'light' | 'dark'; onTheme: () => void; menuOpen: boolean; setMenuOpen: (open: boolean) => void; onSearch: (value: string) => void }) {
  const [headerSearch, setHeaderSearch] = useState('');
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(headerSearch);
    document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <header className="relative z-20 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <button type="button" className="flex items-center gap-2.5" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-testid="button-logo">
          <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-primary text-primary-foreground">
            <Tag className="h-[18px] w-[18px] -rotate-12" />
          </span>
          <span className="font-display text-[21px] tracking-[-.04em]">price<span className="text-[hsl(var(--accent))]">verse</span></span>
        </button>
        <form onSubmit={submit} className="mx-8 hidden max-w-sm flex-1 md:block">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={headerSearch} onChange={(e) => setHeaderSearch(e.target.value)} placeholder="Search deals, brands, products..." className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" data-testid="input-header-search" />
          </div>
        </form>
        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          <a href="#categories" className="transition hover:text-muted-foreground" data-testid="link-categories">Categories</a>
          <a href="#deals" className="transition hover:text-muted-foreground" data-testid="link-deals">Trending deals</a>
          <a href="#stores" className="transition hover:text-muted-foreground" data-testid="link-stores">Stores</a>
        </nav>
        <div className="ml-5 flex items-center gap-2">
          <button type="button" onClick={onTheme} className="icon-button flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground" aria-label="Toggle theme" data-testid="button-theme-toggle">
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="icon-button flex h-9 w-9 items-center justify-center rounded-full bg-muted lg:hidden" aria-label="Toggle menu" data-testid="button-mobile-menu">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <button type="button" className="hidden rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition hover:-translate-y-0.5 md:block" onClick={() => document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-start-browsing">Start browsing</button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-border bg-background px-5 py-4 lg:hidden">
          <form onSubmit={submit} className="mb-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={headerSearch} onChange={(e) => setHeaderSearch(e.target.value)} placeholder="Search deals..." className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none" data-testid="input-mobile-search" />
            </div>
          </form>
          <div className="grid gap-1 text-sm font-medium">
            {['categories', 'deals', 'stores'].map((item) => <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 capitalize hover:bg-muted" data-testid={`link-mobile-${item}`}>{item === 'deals' ? 'Trending deals' : item}</a>)}
          </div>
        </div>
      )}
    </header>
  );
}

function Home() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<Category>('All');
  const [store, setStore] = useState<Store | 'All'>('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<number[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('priceverse-theme') as 'light' | 'dark' | null;
    const preferred = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferred);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('priceverse-theme', theme);
  }, [theme]);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    const matchesStore = store === 'All' || product.store === store;
    const matchesQuery = !query || `${product.name} ${product.category} ${product.store}`.toLowerCase().includes(query.toLowerCase());
    const matchesSaved = !showSaved || saved.includes(product.id);
    return matchesCategory && matchesStore && matchesQuery && matchesSaved;
  }), [category, store, query, showSaved, saved]);

  const selectCategory = (value: Category) => {
    setCategory(value);
    setStore('All');
    document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const selectStore = (value: Store) => {
    setStore(value);
    document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const runSearch = (value: string) => {
    setQuery(value.trim());
    setSearchInput(value);
  };
  const toggleSave = (id: number) => setSaved((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]);

  return (
    <div className="page-noise min-h-[100dvh] overflow-x-hidden">
      <Header theme={theme} onTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} menuOpen={menuOpen} setMenuOpen={setMenuOpen} onSearch={runSearch} />
      <main>
        <section className="surface-grid relative overflow-hidden border-b border-border/70">
          <div className="absolute left-[-10%] top-[-25%] h-[520px] w-[520px] rounded-full bg-[hsl(var(--secondary)/.24)] blur-3xl" />
          <div className="absolute bottom-[-28%] right-[-5%] h-[420px] w-[420px] rounded-full bg-[hsl(var(--accent)/.18)] blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-24">
            <div className="reveal">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/75 px-3 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.15em] text-muted-foreground backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[hsl(var(--secondary))]" /> Curated for the curious buyer
              </div>
              <h1 className="max-w-3xl font-display text-[clamp(3.65rem,8vw,7.6rem)] leading-[.86] tracking-[-.075em]">
                Buy less<br /><span className="relative inline-block text-[hsl(var(--accent))]">regret.</span>
              </h1>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
                PriceVerse scans the internet's best stores so you can spend your money on the thing, not the hunt.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); runSearch(searchInput); document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth' }); }} className="mt-8 flex max-w-xl flex-col gap-2 rounded-[1.35rem] border border-border bg-card p-2 shadow-[var(--shadow-soft)] sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="What are you looking for?" className="h-12 w-full bg-transparent pl-12 pr-3 text-[15px] outline-none placeholder:text-muted-foreground" data-testid="input-hero-search" />
                </div>
                <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5" data-testid="button-hero-search">Find my price <ArrowRight className="h-4 w-4" /></button>
              </form>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[hsl(var(--secondary))]" /> 1.2m+ prices tracked</span>
                <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[hsl(var(--secondary))]" /> No sponsored rankings</span>
              </div>
            </div>
            <div className="reveal reveal-delay-2 relative mx-auto flex min-h-[340px] w-full max-w-[510px] items-center justify-center lg:min-h-[500px]">
              <div className="float-soft absolute right-0 top-2 z-[1] w-48 rotate-[8deg] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:right-8">
                <div className="mb-5 flex items-center justify-between"><span className="font-mono-ui text-[9px] uppercase tracking-wider text-muted-foreground">price drop</span><ArrowDownRight className="h-4 w-4 text-[hsl(var(--accent))]" /></div>
                <p className="font-display text-2xl">₹2,499</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"><div className="h-full w-[68%] rounded-full bg-[hsl(var(--accent))]" /></div>
                <p className="mt-2 text-[11px] text-muted-foreground">was ₹4,999 · -50%</p>
              </div>
              <div className="relative flex h-64 w-64 rotate-[-9deg] items-center justify-center rounded-[3.5rem] bg-primary text-primary-foreground shadow-[0_30px_80px_rgba(52,42,73,.25)] sm:h-80 sm:w-80">
                <div className="absolute inset-5 rounded-[2.7rem] border border-primary-foreground/20" />
                <div className="text-center">
                  <Tag className="mx-auto mb-4 h-20 w-20 rotate-[-20deg] text-[hsl(var(--secondary))] sm:h-28 sm:w-28" strokeWidth={1.1} />
                  <p className="font-mono-ui text-[10px] uppercase tracking-[.24em] text-primary-foreground/65">one good deal</p>
                </div>
              </div>
              <div className="float-soft absolute bottom-5 left-0 z-[1] w-44 rotate-[-7deg] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:left-4">
                <div className="mb-3 flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ffc9df] text-xs font-bold text-[#8e2751]">m</span><span className="text-xs font-semibold">Myntra</span></div>
                <p className="font-display text-lg">All-time low</p>
                <p className="mt-1 text-[11px] text-muted-foreground">linen shirt · ₹1,299</p>
              </div>
              <div className="absolute bottom-0 right-4 h-16 w-16 rounded-full bg-[hsl(var(--accent))] sm:right-8 sm:h-20 sm:w-20" />
            </div>
          </div>
        </section>

        <section id="categories" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><p className="font-mono-ui text-[10px] uppercase tracking-[.18em] text-muted-foreground">Start somewhere</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em] md:text-4xl">Browse by mood</h2></div>
            <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted-foreground sm:block">From daily upgrades to the big-ticket maybe — there is a smarter price hiding here.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {categories.map(({ label, icon: Icon, color }) => (
              <button key={label} type="button" onClick={() => selectCategory(label)} className={`category-pill group flex min-h-[126px] flex-col justify-between rounded-2xl border p-4 text-left ${category === label ? 'border-primary bg-primary text-primary-foreground' : `border-border bg-card ${color}`}`} data-testid={`button-category-${label.toLowerCase()}`}>
                <Icon className={`h-6 w-6 transition group-hover:rotate-[-8deg] ${category === label ? 'text-[hsl(var(--secondary))]' : ''}`} strokeWidth={1.7} />
                <span className="font-display text-lg">{label === 'All' ? 'Everything' : label}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="deals" className="bg-primary py-16 text-primary-foreground lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div><div className="mb-3 inline-flex items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[.18em] text-primary-foreground/55"><Zap className="h-3.5 w-3.5 text-[hsl(var(--accent))]" /> updated every hour</div><h2 className="font-display text-4xl tracking-[-.05em] md:text-5xl">Deals worth<br /><span className="text-[hsl(var(--secondary))]">interrupting your scroll for.</span></h2></div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => { setShowSaved(!showSaved); setCategory('All'); setStore('All'); }} className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${showSaved ? 'border-[hsl(var(--secondary))] bg-[hsl(var(--secondary))] text-primary' : 'border-primary-foreground/20 hover:border-primary-foreground/60'}`} data-testid="button-show-saved"><Bookmark className={`h-3.5 w-3.5 ${showSaved ? 'fill-current' : ''}`} /> Saved {saved.length > 0 && `(${saved.length})`}</button>
                <button type="button" onClick={() => { setCategory('All'); setStore('All'); setQuery(''); setSearchInput(''); setShowSaved(false); }} className="rounded-full border border-primary-foreground/20 px-3.5 py-2 text-xs font-medium transition hover:border-primary-foreground/60" data-testid="button-clear-filters">Clear filters</button>
              </div>
            </div>
            <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
              {(['All', ...stores.map((item) => item.name)] as const).map((item) => (
                <button type="button" key={item} onClick={() => item === 'All' ? (setStore('All'), setShowSaved(false)) : selectStore(item)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition ${store === item && !showSaved ? 'bg-[hsl(var(--secondary))] text-primary' : 'bg-primary-foreground/10 text-primary-foreground/70 hover:bg-primary-foreground/15'}`} data-testid={`button-store-filter-${item.toLowerCase()}`}>{item}</button>
              ))}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => <ProductCard key={product.id} product={product} saved={saved.includes(product.id)} onSave={() => toggleSave(product.id)} />)}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-primary-foreground/25 px-6 py-16 text-center">
                <Heart className="mx-auto mb-4 h-9 w-9 text-[hsl(var(--secondary))]" strokeWidth={1.3} />
                <h3 className="font-display text-2xl">Nothing tucked away here yet.</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-primary-foreground/60">Try another search, or save a few products to build your personal shortlist.</p>
              </div>
            )}
            {(query || category !== 'All' || store !== 'All' || showSaved) && filteredProducts.length > 0 && <p className="mt-6 text-center font-mono-ui text-[10px] uppercase tracking-[.15em] text-primary-foreground/50">{filteredProducts.length} thoughtful find{filteredProducts.length === 1 ? '' : 's'} · filtered just for you</p>}
          </div>
        </section>

        <section id="stores" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono-ui text-[10px] uppercase tracking-[.18em] text-muted-foreground">The usual suspects</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em] md:text-4xl">Shop your way</h2></div><p className="text-sm text-muted-foreground">We check them all. You choose.</p></div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {stores.map((item) => <button key={item.name} type="button" onClick={() => selectStore(item.name)} className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]" data-testid={`button-store-${item.name.toLowerCase()}`}><span className={`flex h-11 w-11 items-center justify-center rounded-xl font-display text-xl ${item.className}`}>{item.mark}</span><span><span className="block text-sm font-semibold">{item.name}</span><span className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">Explore <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" /></span></span></button>)}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
          <div className="relative overflow-hidden rounded-[2rem] bg-[hsl(var(--secondary))] p-7 text-primary md:p-12">
            <div className="absolute right-[-4%] top-[-30%] h-72 w-72 rounded-full border-[42px] border-primary/10" />
            <div className="relative max-w-2xl"><div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-[hsl(var(--secondary))]"><CircleHelp className="h-5 w-5" /></div><h2 className="font-display text-3xl leading-[.95] tracking-[-.05em] md:text-5xl">A good deal is more<br />than a low number.</h2><p className="mt-5 max-w-lg text-sm leading-relaxed text-primary/70 md:text-base">We look at price history, seller trust, delivery promises, and what real people say — then give you the short version.</p><button type="button" onClick={() => document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth' })} className="mt-7 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5" data-testid="button-how-it-works">See the good stuff <ArrowRight className="h-4 w-4" /></button></div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div><div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary text-primary-foreground"><Tag className="h-4 w-4 -rotate-12" /></span><span className="font-display text-xl">price<span className="text-[hsl(var(--accent))]">verse</span></span></div><p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">A little more thought before you click buy. Built for better shopping, one price at a time.</p></div>
            {[
              { title: 'Explore', links: ['Trending deals', 'Categories', 'Price drops'] },
              { title: 'PriceVerse', links: ['How it works', 'Our approach', 'Contact us'] },
              { title: 'The small print', links: ['Privacy', 'Terms', 'Affiliate disclosure'] },
            ].map((column) => <div key={column.title}><p className="font-mono-ui text-[10px] uppercase tracking-[.15em] text-muted-foreground">{column.title}</p><div className="mt-4 grid gap-2.5 text-sm">{column.links.map((link) => <button type="button" key={link} onClick={() => document.getElementById('deals')?.scrollIntoView({ behavior: 'smooth' })} className="w-fit text-left transition hover:text-[hsl(var(--accent))]" data-testid={`button-footer-${link.toLowerCase().replaceAll(' ', '-')}`}>{link}</button>)}</div></div>)}
          </div>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row"><span>© 2024 PriceVerse · Made for considered clicks.</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--secondary))]" /> Prices may change. We keep watching.</span></div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;