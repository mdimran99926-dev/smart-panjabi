import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, MapPin, Phone, Smartphone, Tag, Truck, User, X } from 'lucide-react';
import { BD_DISTRICTS, PROMO_CODES } from '../data/products';
import { CartItem } from './CartDrawer';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad';

export interface ConfirmedOrder {
  orderId: string;
  customerName: string;
  phone: string;
  districtNameBn: string;
  thanaArea: string;
  address: string;
  etaBn: string;
  deliveryFee: number;
  subtotal: number;
  discountAmount: number;
  appliedPromoCode: string | null;
  total: number;
  paymentMethod: PaymentMethod;
  paymentSenderNumber?: string;
  paymentTrxId?: string;
  statusStep: 1 | 2 | 3 | 4;
  items: {
    titleBn: string;
    codeBn: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  createdAt: string;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderConfirmed: (order: ConfirmedOrder) => void;
  onTrackOrder: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderConfirmed,
  onTrackOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [districtId, setDistrictId] = useState<string>('dhaka-city');
  const [thanaArea, setThanaArea] = useState('');
  const [address, setAddress] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg('');
      setConfirmedOrder(null);
      setPromoFeedback(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const selectedDistrict = useMemo(
    () => BD_DISTRICTS.find((d) => d.id === districtId) || BD_DISTRICTS[0],
    [districtId]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const activePromo = useMemo(
    () => PROMO_CODES.find((p) => p.code === appliedPromoCode) || null,
    [appliedPromoCode]
  );

  const discountAmount = useMemo(() => {
    if (!activePromo) return 0;
    if (activePromo.type === 'percent') return Math.round((subtotal * activePromo.value) / 100);
    if (activePromo.type === 'flat') return Math.min(subtotal, activePromo.value);
    return 0;
  }, [activePromo, subtotal]);

  const deliveryFee = activePromo?.type === 'free-delivery' ? 0 : selectedDistrict.fee;
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  if (!isOpen) return null;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoFeedback({ ok: false, msg: 'অনুগ্রহ করে কুপন কোড লিখুন (যেমন: EID10)' });
      return;
    }
    const found = PROMO_CODES.find((p) => p.code === code);
    if (!found) {
      setPromoFeedback({ ok: false, msg: 'সঠিক কুপন কোড নয়। ব্যবহার করুন: EID10, SMART100 বা FREEDEL' });
      return;
    }
    setAppliedPromoCode(found.code);
    setPromoFeedback({ ok: true, msg: `${found.code} প্রয়োগ হয়েছে — ${found.labelBn}` });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('অনুগ্রহ করে আপনার পুরো নাম লিখুন।');
      return;
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^01[3-9]\d{8}$/.test(cleanPhone)) {
      setErrorMsg('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
      return;
    }
    if (!thanaArea.trim()) {
      setErrorMsg('অনুগ্রহ করে আপনার থানা বা এলাকার নাম লিখুন।');
      return;
    }
    if (address.trim().length < 6) {
      setErrorMsg('অনুগ্রহ করে আপনার সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।');
      return;
    }
    if (paymentMethod !== 'cod') {
      const cleanSender = senderNumber.replace(/\s+/g, '');
      if (!/^01[3-9]\d{8}$/.test(cleanSender)) {
        setErrorMsg(`যে নম্বর থেকে ${paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} পাঠিয়েছেন সেই ১১ ডিজিটের নম্বর দিন।`);
        return;
      }
      if (trxId.trim().length < 5) {
        setErrorMsg('সঠিক Transaction ID (TrxID) লিখুন।');
        return;
      }
    }

    const order: ConfirmedOrder = {
      orderId: `SPS-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      phone: cleanPhone,
      districtNameBn: selectedDistrict.nameBn,
      thanaArea: thanaArea.trim(),
      address: address.trim(),
      etaBn: selectedDistrict.etaBn,
      deliveryFee,
      subtotal,
      discountAmount,
      appliedPromoCode,
      total: grandTotal,
      paymentMethod,
      paymentSenderNumber: paymentMethod !== 'cod' ? senderNumber.trim() : undefined,
      paymentTrxId: paymentMethod !== 'cod' ? trxId.trim().toUpperCase() : undefined,
      statusStep: 1,
      items: items.map((i) => ({
        titleBn: i.product.titleBn,
        codeBn: i.product.codeBn,
        size: i.size,
        quantity: i.quantity,
        price: i.product.price,
      })),
      createdAt: new Date().toISOString(),
    };

    setConfirmedOrder(order);
    onOrderConfirmed(order);
  };

  const paymentLabel =
    confirmedOrder?.paymentMethod === 'bkash'
      ? `bKash (${confirmedOrder.paymentTrxId})`
      : confirmedOrder?.paymentMethod === 'nagad'
      ? `Nagad (${confirmedOrder.paymentTrxId})`
      : 'Cash on Delivery (COD)';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            {confirmedOrder ? 'অর্ডার কনফার্মেশন' : 'চেকআউট ও ডেলিভারি তথ্য'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-teal-50 text-[#034e54] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#034e54]">
                Order #{confirmedOrder.orderId} Confirmed — Preparing Shipment
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-1">
                আপনার অর্ডারটি সফলভাবে সম্পন্ন হয়েছে!
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                সম্ভাব্য ডেলিভারি: {confirmedOrder.etaBn} ({confirmedOrder.districtNameBn})
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">ক্রেতার নাম:</span>
                <span className="font-semibold text-slate-900">{confirmedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">ঠিকানা:</span>
                <span className="font-medium text-slate-800 text-right max-w-[65%]">
                  {confirmedOrder.address}, {confirmedOrder.thanaArea}, {confirmedOrder.districtNameBn}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">পেমেন্ট মাধ্যম:</span>
                <span className="font-medium text-slate-800">{paymentLabel}</span>
              </div>
              <div className="border-t border-slate-200 pt-2 space-y-1">
                {confirmedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-slate-700">
                    <span>
                      {it.titleBn} ({it.size}) × {it.quantity}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {(it.price * it.quantity).toLocaleString()}৳
                    </span>
                  </div>
                ))}
              </div>
              {confirmedOrder.discountAmount > 0 && (
                <div className="flex justify-between text-xs text-teal-700 font-medium">
                  <span>কুপন ছাড় ({confirmedOrder.appliedPromoCode})</span>
                  <span className="tabular-nums">-{confirmedOrder.discountAmount.toLocaleString()}৳</span>
                </div>
              )}
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-[#034e54]">
                <span>সর্বমোট (ডেলিভারিসহ):</span>
                <span className="tabular-nums">{confirmedOrder.total.toLocaleString()}৳</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.orderId;
                  onClose();
                  onTrackOrder(id);
                }}
                className="w-full py-2.5 rounded-md border border-[#034e54] text-[#034e54] hover:bg-teal-50 text-sm font-semibold transition-colors cursor-pointer"
              >
                অর্ডার ট্র্যাক করুন
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-md bg-[#034e54] hover:bg-[#023b40] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                শপিং চালিয়ে যান
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Compact Order Summary */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <p className="text-xs font-semibold text-slate-700">অর্ডার বিবরণী:</p>
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex items-center justify-between text-xs text-slate-700"
                >
                  <span className="truncate pr-2">
                    {item.product.titleBn} (কোড: {item.product.codeBn} · {item.size}) × {item.quantity}
                  </span>
                  <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                    {(item.product.price * item.quantity).toLocaleString()}৳
                  </span>
                </div>
              ))}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
              >
                {errorMsg}
              </div>
            )}

            {/* Customer Details & Auto District/Thana Selector */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cod-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    আপনার নাম *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="cod-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="পুরো নাম লিখুন"
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cod-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    মোবাইল নম্বর *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="cod-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54] tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cod-district" className="block text-xs font-semibold text-slate-700 mb-1">
                    জেলা / ডেলিভারি জোন *
                  </label>
                  <select
                    id="cod-district"
                    value={districtId}
                    onChange={(e) => setDistrictId(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
                  >
                    {BD_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.nameBn} ({d.fee}৳)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cod-thana" className="block text-xs font-semibold text-slate-700 mb-1">
                    থানা / এলাকা *
                  </label>
                  <input
                    id="cod-thana"
                    type="text"
                    value={thanaArea}
                    onChange={(e) => setThanaArea(e.target.value)}
                    placeholder="যেমন: মিরপুর-১০ / হালিশহর"
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
                  />
                </div>
              </div>

              {/* Auto Delivery Charge & ETA Info Strip */}
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-teal-50/70 border border-teal-200/80 text-xs text-[#034e54]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Truck className="w-3.5 h-3.5" />
                  সম্ভাব্য ডেলিভারি: {selectedDistrict.etaBn}
                </span>
                <span className="font-bold tabular-nums">
                  চার্জ: {deliveryFee === 0 ? 'ফ্রি (0৳)' : `${deliveryFee}৳`}
                </span>
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-semibold text-slate-700 mb-1">
                  বাসা / রোড নম্বর ও বিস্তারিত ঠিকানা *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <textarea
                    id="cod-address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="বাসা নং, রোড নং, ব্লক বা বাজারের নাম লিখুন"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
                  />
                </div>
              </div>
            </div>

            {/* Promo / Coupon Code Box */}
            <div className="border border-slate-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="promo-input" className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#034e54]" />
                  <span>ডিসকাউন্ট কুপন কোড</span>
                </label>
                <span className="text-[11px] text-slate-500">কুপন: EID10 · SMART100 · FREEDEL</span>
              </div>
              <div className="flex gap-2">
                <input
                  id="promo-input"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="EID10"
                  className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg uppercase focus:outline-none focus:border-[#034e54]"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p className={`text-xs font-medium ${promoFeedback.ok ? 'text-[#034e54]' : 'text-red-600'}`}>
                  {promoFeedback.msg}
                </p>
              )}
            </div>

            {/* Payment Method: COD / bKash / Nagad */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-slate-700">
                পেমেন্ট মেথড নির্বাচন করুন *
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`py-2.5 px-2 rounded-lg border text-xs font-semibold text-center transition-colors cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-[#034e54] bg-teal-50/70 text-[#034e54]'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  Cash on Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bkash')}
                  className={`py-2.5 px-2 rounded-lg border text-xs font-semibold text-center transition-colors cursor-pointer ${
                    paymentMethod === 'bkash'
                      ? 'border-[#E2136E] bg-pink-50/70 text-[#E2136E]'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  bKash বিকাশ
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('nagad')}
                  className={`py-2.5 px-2 rounded-lg border text-xs font-semibold text-center transition-colors cursor-pointer ${
                    paymentMethod === 'nagad'
                      ? 'border-[#F7941D] bg-amber-50/80 text-[#c2410c]'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  Nagad নগদ
                </button>
              </div>

              {paymentMethod !== 'cod' && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                  <p className="text-slate-700 leading-relaxed">
                    নিচের <strong>{paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} পার্সোনাল</strong> নম্বরে{' '}
                    <strong className="text-slate-900 tabular-nums">{grandTotal.toLocaleString()}৳</strong>{' '}
                    Send Money করে আপনার নম্বর ও Transaction ID (TrxID) লিখুন:
                  </p>
                  <div className="flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded-lg">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                      <Smartphone className="w-4 h-4 text-[#034e54]" />
                      <span>{paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Number:</span>
                    </span>
                    <span className="font-bold text-sm text-slate-900 tabular-nums">01700-000000</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      placeholder="আপনার পেমেন্ট নম্বর"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54] tabular-nums"
                    />
                    <input
                      type="text"
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      placeholder="Transaction ID (TrxID)"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg uppercase focus:outline-none focus:border-[#034e54]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="border-t border-slate-200 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>পণ্যের মূল্য</span>
                <span className="tabular-nums">{subtotal.toLocaleString()}৳</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-teal-700 font-medium">
                  <span>কুপন ছাড় ({appliedPromoCode})</span>
                  <span className="tabular-nums">-{discountAmount.toLocaleString()}৳</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>ডেলিভারি চার্জ ({selectedDistrict.nameBn})</span>
                <span className="tabular-nums">{deliveryFee}৳</span>
              </div>
              <div className="flex justify-between font-bold text-base text-[#034e54] pt-1 border-t border-slate-100">
                <span>
                  {paymentMethod === 'cod' ? 'সর্বমোট পরিশোধযোগ্য (COD)' : 'সর্বমোট পেমেন্ট'}
                </span>
                <span className="tabular-nums">{grandTotal.toLocaleString()}৳</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-md bg-[#034e54] hover:bg-[#023b40] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              অর্ডার কনফার্ম করুন — {grandTotal.toLocaleString()}৳
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
