import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Heart, Truck } from 'lucide-react';
import {
  CATEGORIES,
  COLOR_FILTERS,
  CategoryId,
  ColorKey,
  PRODUCTS,
  Product,
} from './data/products';
import { Header } from './components/Header';
import { SideDrawer } from './components/SideDrawer';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CheckoutModal, ConfirmedOrder } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { StoreSections } from './components/StoreSections';

const CART_STORAGE_KEY = 'smart_panjabi_cart_v1';
const ORDERS_STORAGE_KEY = 'smart_panjabi_orders_v1';
const WISHLIST_STORAGE_KEY = 'smart_panjabi_wishlist_v1';

type SortOption = 'default' | 'price-asc' | 'price-desc';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [focusSearchInDrawer, setFocusSearchInDrawer] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('eid-exclusive-2026');
  const [colorFilter, setColorFilter] = useState<ColorKey>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [trackerOrderId, setTrackerOrderId] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<ConfirmedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category.includes(activeCategory);
      if (!matchesCategory) return false;

      if (colorFilter !== 'all' && product.colorKey !== colorFilter) return false;

      if (!q) return true;
      return (
        product.titleBn.toLowerCase().includes(q) ||
        product.titleEn.toLowerCase().includes(q) ||
        product.codeBn.toLowerCase().includes(q) ||
        product.codeNum.toLowerCase().includes(q) ||
        product.colorBn.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, colorFilter, sortBy, searchQuery]);

  const activeCategoryLabel = useMemo(() => {
    if (searchQuery.trim()) {
      return `Search: "${searchQuery.trim()}"`;
    }
    return CATEGORIES.find((c) => c.id === activeCategory)?.label || 'Eid Exclusive 2026';
  }, [activeCategory, searchQuery]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, size, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const handleQuickBuyNow = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleDirectOrderNow = (product: Product, size: string, quantity: number) => {
    setSelectedProduct(null);
    setCheckoutItems([{ product, size, quantity }]);
    setCheckoutOpen(true);
  };

  const handleCartCheckout = () => {
    setCartOpen(false);
    setCheckoutItems(cart);
    setCheckoutOpen(true);
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    setOrders((prev) => [order, ...prev]);
    if (
      checkoutItems.length === cart.length &&
      checkoutItems.every((ci, idx) => ci.product.id === cart[idx]?.product.id)
    ) {
      setCart([]);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (
    target: 'home' | 'eid-exclusive' | 'all-products' | 'about' | 'contact' | 'track-order' | 'wishlist'
  ) => {
    if (target === 'home') {
      setActiveCategory('eid-exclusive-2026');
      setColorFilter('all');
      setSearchQuery('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'eid-exclusive') {
      setActiveCategory('eid-exclusive-2026');
      setColorFilter('all');
      setSearchQuery('');
      scrollToSection('catalog-section');
    } else if (target === 'all-products') {
      setActiveCategory('all');
      setColorFilter('all');
      setSearchQuery('');
      scrollToSection('catalog-section');
    } else if (target === 'about') {
      scrollToSection('about-section');
    } else if (target === 'contact') {
      scrollToSection('contact-section');
    } else if (target === 'track-order') {
      setTrackerOrderId(null);
      setTrackerOpen(true);
    } else if (target === 'wishlist') {
      setWishlistOpen(true);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Header
        cartCount={totalCartCount}
        onOpenDrawer={() => {
          setFocusSearchInDrawer(false);
          setDrawerOpen(true);
        }}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={handleNavigate}
        onQuickSearch={() => {
          setFocusSearchInDrawer(true);
          setDrawerOpen(true);
        }}
      />

      <main className="flex-1">
        {/* Promotional Hero Banner */}
        <HeroBanner onShopNow={() => handleNavigate('eid-exclusive')} />

        {/* Main Catalog Section */}
        <section id="catalog-section" className="max-w-7xl mx-auto px-3 sm:px-6">
          {/* Gradient Header Bar matching reference screenshot */}
          <div className="eid-banner-gradient flex items-stretch justify-between overflow-hidden rounded-sm mb-3">
            <h1 className="px-4 sm:px-5 py-2.5 sm:py-3 text-white text-lg sm:text-xl font-semibold tracking-tight flex items-center">
              {activeCategoryLabel}
            </h1>
            <button
              type="button"
              onClick={() => {
                if (activeCategory === 'all' && !searchQuery) {
                  setActiveCategory('eid-exclusive-2026');
                } else {
                  setActiveCategory('all');
                  setSearchQuery('');
                }
              }}
              className="bg-[#034e54] hover:bg-[#023b40] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-4 sm:px-6 flex items-center justify-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeCategory === 'all' && !searchQuery ? 'EXCLUSIVE' : 'VIEW ALL'}
            </button>
          </div>

          {/* Category Filter Tabs + Wishlist / Track Order Toolbar */}
          <div className="flex items-center justify-between gap-3 mb-3 overflow-x-auto pb-1">
            <div className="flex items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id && !searchQuery.trim();
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory(cat.id);
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#034e54] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setWishlistOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white hover:border-[#034e54] text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    wishlistIds.length > 0 ? 'text-red-500 fill-current' : 'text-slate-500'
                  }`}
                />
                <span className="tabular-nums">Wishlist ({wishlistIds.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTrackerOrderId(null);
                  setTrackerOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white hover:border-[#034e54] text-xs font-semibold text-[#034e54] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Truck className="w-3.5 h-3.5" />
                <span className="tabular-nums">
                  Track Order{orders.length > 0 ? ` (${orders.length})` : ''}
                </span>
              </button>
            </div>
          </div>

          {/* Color Filter & Price Sort Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-xs font-semibold text-slate-500 mr-1 shrink-0">কালার:</span>
              {COLOR_FILTERS.map((cf) => {
                const active = colorFilter === cf.id;
                return (
                  <button
                    key={cf.id}
                    type="button"
                    onClick={() => {
                      setColorFilter(cf.id);
                      if (cf.id !== 'all' && activeCategory === 'eid-exclusive-2026') {
                        setActiveCategory('all');
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#034e54] bg-teal-50/70 text-[#034e54] font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {cf.hex && (
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                        style={{ backgroundColor: cf.hex }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{cf.labelBn}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <label
                htmlFor="price-sort"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>সাজান:</span>
              </label>
              <select
                id="price-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-800 focus:outline-none focus:border-[#034e54] cursor-pointer"
              >
                <option value="default">ডিফল্ট (জনপ্রিয়)</option>
                <option value="price-asc">কম দাম থেকে বেশি</option>
                <option value="price-desc">বেশি দাম থেকে কম</option>
              </select>
            </div>
          </div>

          {/* Active Search Clear Bar */}
          {searchQuery.trim() && (
            <div className="mb-4 flex items-center justify-between px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
              <span>
                Showing {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'} for{' '}
                <strong className="text-slate-900">"{searchQuery}"</strong>
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[#034e54] font-semibold hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-slate-50 rounded-xl border border-slate-200">
              <p className="text-base font-semibold text-slate-800">
                দুঃখিত, কোনো পাঞ্জাবী পাওয়া যায়নি
              </p>
              <p className="text-sm text-slate-500 mt-1">
                অন্য কোড, কালার বা ক্যাটাগরি দিয়ে আবার চেষ্টা করুন।
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setColorFilter('all');
                  setActiveCategory('all');
                }}
                className="mt-4 px-5 py-2 rounded-md bg-[#034e54] text-white text-sm font-semibold hover:bg-[#023b40] transition-colors cursor-pointer"
              >
                সকল পাঞ্জাবী দেখুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onSelectProduct={setSelectedProduct}
                  onBuyNow={handleQuickBuyNow}
                />
              ))}
            </div>
          )}
        </section>

        {/* Eid Combo Offers, Verified Reviews & Delivery Gallery, Trust Bar & Footer */}
        <StoreSections
          onSelectCategoryAll={() => {
            setActiveCategory('all');
            setColorFilter('all');
            setSearchQuery('');
            scrollToSection('catalog-section');
          }}
          onOrderCombo={(comboProduct) => setSelectedProduct(comboProduct)}
          onOpenTrackOrder={() => {
            setTrackerOrderId(null);
            setTrackerOpen(true);
          }}
        />
      </main>

      {/* Slide-out Left Category & Menu Drawer */}
      <SideDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setColorFilter('all');
          scrollToSection('catalog-section');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateMenu={(target) => handleNavigate(target)}
        wishlistCount={wishlistIds.length}
        focusSearchOnOpen={focusSearchInDrawer}
      />

      {/* Product Detail, Zoom, Wishlist & Size Suggester Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={toggleWishlist}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onOrderNow={handleDirectOrderNow}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={handleCartCheckout}
      />

      {/* Saved Favorites / Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={wishlistedProducts}
        onRemoveWishlist={toggleWishlist}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Checkout Modal with District Auto Fee, Promo Code & bKash/Nagad/COD */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={checkoutItems}
        onOrderConfirmed={handleOrderConfirmed}
        onTrackOrder={(orderId) => {
          setTrackerOrderId(orderId);
          setTrackerOpen(true);
        }}
      />

      {/* Live Order Tracker Modal */}
      <OrderTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        orders={orders}
        initialOrderId={trackerOrderId}
      />
    </div>
  );
}
