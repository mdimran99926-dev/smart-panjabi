import React, { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../data/products';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemoveWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  products,
  onRemoveWishlist,
  onSelectProduct,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-5 h-16 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-current" />
            <h2 className="text-base font-bold text-slate-900">পছন্দের তালিকা (Wishlist)</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-2 text-slate-600 hover:text-slate-900 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-12 h-12 text-slate-200 mb-3" />
              <p className="text-base font-semibold text-slate-800">আপনার উইশলিস্ট খালি</p>
              <p className="text-sm text-slate-500 mt-1">
                যেকোনো পাঞ্জাবীর ছবির ওপর হার্ট (♡) আইকনে ক্লিক করে সেভ করে রাখুন।
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {products.map((product) => (
                <li key={product.id} className="py-4 flex gap-3.5 items-center">
                  <img
                    src={product.image}
                    alt={product.titleBn}
                    referrerPolicy="no-referrer"
                    className={`w-16 h-20 rounded-lg object-cover bg-slate-100 shrink-0 ${
                      product.imagePositionClass || 'object-top'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">
                      {product.titleBn}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">কোড: {product.codeBn}</p>
                    <p className="text-sm font-bold text-[#034e54] mt-1 tabular-nums">
                      {product.priceFormatted}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(product.id)}
                      aria-label={`Remove ${product.titleBn}`}
                      className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="px-3 py-1.5 rounded-md bg-[#034e54] text-white text-xs font-semibold hover:bg-[#023b40] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>অর্ডার করুন</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
