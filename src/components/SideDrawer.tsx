import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, CategoryId } from '../data/products';

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigateMenu: (
    target: 'home' | 'about' | 'contact' | 'all-products' | 'track-order' | 'wishlist'
  ) => void;
  wishlistCount: number;
  focusSearchOnOpen?: boolean;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onNavigateMenu,
  wishlistCount,
  focusSearchOnOpen = false,
}) => {
  const [activeTab, setActiveTab] = useState<'category' | 'menu'>('category');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && focusSearchOnOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen, focusSearchOnOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectCategory('all');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Navigation Drawer">
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[84%] max-w-[330px] bg-white h-full shadow-2xl flex flex-col overflow-hidden">
        <div className="h-14 px-5 flex items-center justify-end border-b border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-slate-800 hover:text-[#034e54] py-1.5 px-2 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.75]" />
            <span>Close</span>
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2">
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for products"
            className="w-full text-[15px] text-slate-800 placeholder:text-slate-500 bg-transparent focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="text-xs text-slate-400 hover:text-slate-700 px-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            aria-label="Submit search"
            className="text-slate-600 hover:text-[#034e54] p-1 cursor-pointer"
          >
            <Search className="w-5 h-5 stroke-[1.75]" />
          </button>
        </form>

        <div className="grid grid-cols-2 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setActiveTab('category')}
            className={`py-3.5 text-[13px] font-semibold tracking-wide uppercase transition-colors border-b-2 cursor-pointer ${
              activeTab === 'category'
                ? 'bg-slate-100 text-slate-900 border-[#034e54]'
                : 'bg-white text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            CATEGORY
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('menu')}
            className={`py-3.5 text-[13px] font-semibold tracking-wide uppercase transition-colors border-b-2 cursor-pointer ${
              activeTab === 'menu'
                ? 'bg-slate-100 text-slate-900 border-[#034e54]'
                : 'bg-white text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            MENU
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === 'category' ? (
            <ul className="divide-y divide-slate-100">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.id);
                        onClose();
                      }}
                      className={`w-full px-5 py-3.5 flex items-center gap-3 text-left text-[15px] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-teal-50/70 text-[#034e54] font-semibold'
                          : 'text-slate-800 hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <span className="text-lg leading-none w-6 text-center" aria-hidden="true">
                        {cat.emoji}
                      </span>
                      <span className="truncate">{cat.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="divide-y divide-slate-100">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateMenu('home');
                    onClose();
                  }}
                  className="w-full px-5 py-4 text-left text-[15px] font-medium text-slate-800 hover:bg-slate-50 hover:text-[#034e54] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateMenu('all-products');
                    onClose();
                  }}
                  className="w-full px-5 py-4 text-left text-[15px] font-medium text-slate-800 hover:bg-slate-50 hover:text-[#034e54] transition-colors cursor-pointer"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateMenu('track-order');
                    onClose();
                  }}
                  className="w-full px-5 py-4 text-left text-[15px] font-medium text-slate-800 hover:bg-slate-50 hover:text-[#034e54] transition-colors cursor-pointer"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateMenu('wishlist');
                    onClose();
                  }}
                  className="w-full px-5 py-4 text-left text-[15px] font-medium text-slate-800 hover:bg-slate-50 hover:text-[#034e54] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Saved Wishlist</span>
                  <span className="text-xs font-semibold text-[#034e54] tabular-nums">
                    {wishlistCount}
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateMenu('about');
                    onClose();
                  }}
                  className="w-full px-5 py-4 text-left text-[15px] font-medium text-slate-800 hover:bg-slate-50 hover:text-[#034e54] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateMenu('contact');
                    onClose();
                  }}
                  className="w-full px-5 py-4 text-left text-[15px] font-medium text-slate-800 hover:bg-slate-50 hover:text-[#034e54] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
