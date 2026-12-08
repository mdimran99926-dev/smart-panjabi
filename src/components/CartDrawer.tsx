import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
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

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-5 h-16 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#034e54]" />
            <h2 className="text-base font-bold text-slate-900">আপনার শপিং ব্যাগ</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="p-2 text-slate-600 hover:text-slate-900 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-base font-semibold text-slate-800">আপনার ব্যাগটি বর্তমানে খালি</p>
              <p className="text-sm text-slate-500 mt-1">
                পছন্দের পাঞ্জাবী বেছে নিয়ে “Buy Now” অথবা “Add to Cart” চাপুন।
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-md bg-[#034e54] text-white text-sm font-semibold hover:bg-[#023b40] transition-colors cursor-pointer"
              >
                কেনাকাটা শুরু করুন
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.size}`} className="py-4 flex gap-3.5">
                  <img
                    src={item.product.image}
                    alt={item.product.titleBn}
                    referrerPolicy="no-referrer"
                    className={`w-16 h-20 rounded-lg object-cover bg-slate-100 shrink-0 ${
                      item.product.imagePositionClass || 'object-top'
                    } ${item.product.imageFilterClass || ''}`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">
                        {item.product.titleBn}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.titleBn}`}
                        className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      কোড: {item.product.codeBn} · সাইজ: {item.size}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-slate-200 rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#034e54] tabular-nums">
                        {(item.product.price * item.quantity).toLocaleString()}৳
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">মোট মূল্য (সাবটোটাল)</span>
              <span className="text-lg font-bold text-[#034e54] tabular-nums">
                {subtotal.toLocaleString()}৳
              </span>
            </div>
            <p className="text-xs text-slate-500">
              ডেলিভারি চার্জ পরবর্তী ধাপে (ঢাকা ৭০৳ / ঢাকার বাইরে ১৩০৳) যুক্ত হবে।
            </p>
            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full py-3 px-4 rounded-md bg-[#034e54] hover:bg-[#023b40] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              অর্ডার কনফার্ম করুন (Checkout)
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
