import React from 'react';
import { Menu, Search, ShoppingCart } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  cartCount: number;
  onOpenDrawer: () => void;
  onOpenCart: () => void;
  onNavigate: (
    section: 'home' | 'eid-exclusive' | 'all-products' | 'about' | 'contact' | 'track-order'
  ) => void;
  onQuickSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenDrawer,
  onOpenCart,
  onNavigate,
  onQuickSearch,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Mobile Hamburger + Desktop Brand Zone */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open category and navigation menu"
            className="p-2 -ml-2 text-slate-800 hover:text-[#034e54] hover:bg-slate-100 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-6 h-6 stroke-[1.8]" />
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hidden md:inline-flex items-center whitespace-nowrap shrink-0"
          >
            <BrandLogo />
          </a>
        </div>

        {/* Mobile Centered Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="md:hidden inline-flex items-center whitespace-nowrap shrink-0"
        >
          <BrandLogo />
        </a>

        {/* Desktop Nav Links (Zone 2: 5 concise single-line links) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#034e54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('eid-exclusive')}
            className="hover:text-[#034e54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Eid Collection
          </button>
          <button
            type="button"
            onClick={() => onNavigate('all-products')}
            className="hover:text-[#034e54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Products
          </button>
          <button
            type="button"
            onClick={() => onNavigate('track-order')}
            className="hover:text-[#034e54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hover:text-[#034e54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Primary Action (Cart + Search trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onQuickSearch}
            aria-label="Search products"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:border-[#034e54] hover:text-[#034e54] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-slate-800 hover:border-[#034e54] hover:text-[#034e54] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5 stroke-[1.8]" />
            <span
              className={`absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums transition-colors ${
                cartCount > 0
                  ? 'bg-[#034e54] text-white'
                  : 'bg-slate-100 text-[#034e54] border border-slate-200'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
