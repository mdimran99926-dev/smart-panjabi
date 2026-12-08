import React, { useEffect, useState } from 'react';
import { CheckCircle2, Package, Search, Truck, X } from 'lucide-react';
import { ConfirmedOrder } from './CheckoutModal';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: ConfirmedOrder[];
  initialOrderId?: string | null;
}

const TRACK_STEPS = [
  { step: 1, titleBn: 'অর্ডার কনফার্মড', descBn: 'আপনার অর্ডারটি গ্রহণ করা হয়েছে' },
  { step: 2, titleBn: 'কোয়ালিটি চেক ও প্যাকিং', descBn: 'পাঞ্জাবী যাচাই ও প্যাকেজিং চলছে' },
  { step: 3, titleBn: 'কুরিয়ারে হস্তান্তর', descBn: 'ডেলিভারির জন্য কুরিয়ারে পাঠানো হয়েছে' },
  { step: 4, titleBn: 'ডেলিভারি সম্পন্ন', descBn: 'পণ্য সফলভাবে পৌঁছে দেওয়া হয়েছে' },
];

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
  orders,
  initialOrderId,
}) => {
  const [query, setQuery] = useState('');
  const [matchedOrder, setMatchedOrder] = useState<ConfirmedOrder | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSearched(false);
    if (initialOrderId) {
      setQuery(initialOrderId);
      const found = orders.find(
        (o) => o.orderId.toLowerCase() === initialOrderId.toLowerCase()
      );
      setMatchedOrder(found || null);
      setSearched(true);
    } else if (orders.length > 0) {
      setQuery(orders[0].orderId);
      setMatchedOrder(orders[0]);
    } else {
      setQuery('');
      setMatchedOrder(null);
    }
  }, [isOpen, initialOrderId, orders]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    setSearched(true);
    if (!q) {
      setMatchedOrder(null);
      return;
    }
    const found = orders.find(
      (o) => o.orderId.toLowerCase() === q || o.phone.replace(/\s+/g, '') === q
    );
    setMatchedOrder(found || null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Order Tracker"
    >
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#034e54]" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              অর্ডার ট্র্যাক করুন (Order Tracker)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleLookup} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="অর্ডার কোড (SPS-1234) বা মোবাইল নম্বর"
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-lg bg-[#034e54] hover:bg-[#023b40] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            খুঁজুন
          </button>
        </form>

        {/* Quick Select from Recent Placed Orders */}
        {orders.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs text-slate-500 shrink-0">সাম্প্রতিক অর্ডার:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.orderId}
                type="button"
                onClick={() => {
                  setQuery(o.orderId);
                  setMatchedOrder(o);
                  setSearched(true);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  matchedOrder?.orderId === o.orderId
                    ? 'bg-[#034e54] text-white border-[#034e54]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                #{o.orderId}
              </button>
            ))}
          </div>
        )}

        {matchedOrder ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#034e54] tabular-nums">
                  Order #{matchedOrder.orderId}
                </span>
                <span className="text-xs font-semibold text-slate-700">
                  সম্ভাব্য ডেলিভারি: {matchedOrder.etaBn}
                </span>
              </div>
              <p className="text-xs text-slate-600">
                {matchedOrder.customerName} · {matchedOrder.phone} · {matchedOrder.districtNameBn}
              </p>
              <div className="border-t border-slate-200 pt-2 space-y-1">
                {matchedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-slate-700">
                    <span>
                      {it.titleBn} ({it.size}) × {it.quantity}
                    </span>
                    <span className="tabular-nums font-medium">
                      {(it.price * it.quantity).toLocaleString()}৳
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between text-xs font-bold text-slate-900">
                <span>মোট ({matchedOrder.paymentMethod.toUpperCase()})</span>
                <span className="tabular-nums">{matchedOrder.total.toLocaleString()}৳</span>
              </div>
            </div>

            {/* 4-Step Progress Timeline */}
            <ol className="space-y-3 pl-1">
              {TRACK_STEPS.map((st) => {
                const done = matchedOrder.statusStep >= st.step;
                const current = matchedOrder.statusStep === st.step;
                return (
                  <li key={st.step} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                        done
                          ? 'bg-[#034e54] border-[#034e54] text-white'
                          : 'bg-white border-slate-300 text-slate-400'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          done ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {st.titleBn}{' '}
                        {current && (
                          <span className="text-xs font-medium text-[#034e54]">· বর্তমান ধাপ</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">{st.descBn}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : (
          <div className="py-8 text-center bg-slate-50 rounded-xl border border-slate-200 px-4">
            <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">
              {searched ? 'এই কোড বা নম্বরে কোনো অর্ডার পাওয়া যায়নি' : 'এখনো কোনো অর্ডার করা হয়নি'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              যেকোনো পাঞ্জাবী অর্ডার করার পর পাওয়া Order ID (যেমন SPS-1234) দিয়ে এখানে লাইভ স্ট্যাটাস দেখতে পারবেন।
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
