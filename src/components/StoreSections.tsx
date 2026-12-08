import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { COMBO_OFFERS, CUSTOMER_REVIEWS, ComboOffer, Product } from '../data/products';
import { BrandLogo } from './BrandLogo';

interface StoreSectionsProps {
  onSelectCategoryAll: () => void;
  onOrderCombo: (product: Product) => void;
  onOpenTrackOrder: () => void;
}

export const StoreSections: React.FC<StoreSectionsProps> = ({
  onSelectCategoryAll,
  onOrderCombo,
  onOpenTrackOrder,
}) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [contactSheet, setContactSheet] = useState<'whatsapp' | 'messenger' | 'call' | null>(null);
  const [quickInquirySent, setQuickInquirySent] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 260);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Eid Special Combo Offer Cards */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-12">
        <div className="eid-banner-gradient flex items-stretch justify-between overflow-hidden rounded-sm mb-5">
          <h2 className="px-4 sm:px-5 py-2.5 sm:py-3 text-white text-base sm:text-xl font-semibold tracking-tight flex items-center">
            Eid Special Combo Offers
          </h2>
          <span className="bg-[#034e54] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 flex items-center justify-center whitespace-nowrap shrink-0">
            সাশ্রয়ী সেট
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COMBO_OFFERS.map((combo: ComboOffer) => (
            <article
              key={combo.id}
              className="bg-white rounded-xl border border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col"
            >
              <div className="flex gap-4 p-4">
                <img
                  src={combo.product.image}
                  alt={combo.titleBn}
                  referrerPolicy="no-referrer"
                  className="w-24 h-32 rounded-lg object-cover object-top bg-slate-100 shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#034e54]">
                      {combo.savingsBn} · কোড: {combo.product.codeBn}
                    </p>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-1 leading-snug">
                      {combo.titleBn}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{combo.subtitleBn}</p>
                  </div>

                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-lg font-bold text-[#034e54] tabular-nums">
                      {combo.comboPrice.toLocaleString()}৳
                    </span>
                    <span className="text-xs text-slate-400 line-through tabular-nums">
                      {combo.regularPrice.toLocaleString()}৳
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-slate-100 mt-auto space-y-3">
                <ul className="space-y-1 text-xs text-slate-600">
                  {combo.includesBn.map((line, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#034e54] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onOrderCombo(combo.product)}
                  className="w-full py-2.5 px-4 rounded-md bg-[#034e54] hover:bg-[#023b40] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  কম্বো অর্ডার করুন
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Customer Reviews & Delivery Photo Gallery */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 pb-3 border-b border-slate-200">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              ক্রেতাদের রিভিউ ও ডেলিভারি গ্যালারি
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              সারা বাংলাদেশ থেকে আমাদের পাঞ্জাবী ব্যবহারকারী সন্তুষ্ট ক্রেতাদের মতামত
            </p>
          </div>
          <span className="text-xs font-semibold text-[#034e54] tabular-nums">
            ৪.৯ / ৫.০ গড় রেটিং · ১,২০০+ সফল ডেলিভারি
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CUSTOMER_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.image}
                    alt={`${rev.productTitleBn} ডেলিভারি`}
                    referrerPolicy="no-referrer"
                    className="w-12 h-14 rounded-lg object-cover object-top bg-slate-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{rev.name}</p>
                    <p className="text-xs text-slate-500 truncate">{rev.district}</p>
                    <div className="flex items-center gap-0.5 text-amber-500 mt-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  “{rev.comment}”
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="truncate pr-2">কোড: {rev.productCodeBn}</span>
                <span className="shrink-0">{rev.dateBn}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Trust & About Section */}
      <section id="about-section" className="max-w-7xl mx-auto px-3 sm:px-6 mt-12 pt-8 border-t border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
            <Truck className="w-6 h-6 text-[#034e54] mb-2.5" />
            <h3 className="text-base font-bold text-slate-900">সারা দেশে হোম ডেলিভারি</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              ঢাকা সিটিতে ৭০৳, সাব-আরবানে ১০০৳ এবং সারা বাংলাদেশে ১৩০৳ ডেলিভারি চার্জে নিরাপদ হোম ডেলিভারি।
            </p>
          </div>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
            <ShieldCheck className="w-6 h-6 text-[#034e54] mb-2.5" />
            <h3 className="text-base font-bold text-slate-900">১০০% কোয়ালিটি ফেব্রিক গ্যারান্টি</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              প্রিমিয়াম জ্যাকার্ড কটন, কাতান ও চিকনকারি এমব্রয়ডারি—পণ্য হাতে পেয়ে যাচাই করে মূল্য পরিশোধের সুবিধা।
            </p>
          </div>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
            <CheckCircle2 className="w-6 h-6 text-[#034e54] mb-2.5" />
            <h3 className="text-base font-bold text-slate-900">৭ দিনের সহজ সাইজ এক্সচেঞ্জ</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              সাইজ ছোট-বড় হলে ডেলিভারির ৭ দিনের মধ্যে ঝামেলাহীনভাবে পরিবর্তন করে নেওয়ার নিশ্চয়তা।
            </p>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact-section" className="mt-10 bg-slate-900 text-slate-300 pb-20 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="inline-block bg-white px-3 py-1.5 rounded-lg mb-3">
              <BrandLogo />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              স্মার্ট পাঞ্জাবী শপ — বাংলাদেশের অন্যতম বিশ্বস্ত অনলাইন পাঞ্জাবী ব্র্যান্ড। ঐতিহ্য ও আধুনিকতার সমন্বয়ে তৈরি প্রতিটি পাঞ্জাবী।
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">যোগাযোগ করুন</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="tel:+8801700000000" className="hover:text-white transition-colors tabular-nums">
                  +880 1700-000000
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>support@smartpanjabishop.com.bd</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>বাড়ি-২৪, রোড-০৭, মিরপুর-১০, ঢাকা-১২১৬, বাংলাদেশ</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">দ্রুত লিংক</h4>
            <div className="flex flex-col items-start gap-2 text-sm text-slate-400">
              <button
                type="button"
                onClick={scrollToTop}
                className="hover:text-white transition-colors cursor-pointer"
              >
                হোম পেজ
              </button>
              <button
                type="button"
                onClick={onSelectCategoryAll}
                className="hover:text-white transition-colors cursor-pointer"
              >
                সকল পাঞ্জাবী কালেকশন
              </button>
              <button
                type="button"
                onClick={onOpenTrackOrder}
                className="hover:text-white transition-colors cursor-pointer"
              >
                অর্ডার ট্র্যাকিং (Track Order)
              </button>
              <button
                type="button"
                onClick={() => setContactSheet('whatsapp')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                হোয়াটসঅ্যাপ অর্ডার সাপোর্ট
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500 px-4">
          © ২০২৬ Smart Panjabi Shop. সর্বস্বত্ব সংরক্ষিত।
        </div>
      </footer>

      {/* Scroll-to-Top Floating Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed right-4 bottom-[68px] md:bottom-6 z-30 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-lg text-slate-700 hover:text-[#034e54] flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 stroke-[1.8]" />
        </button>
      )}

      {/* Fixed Bottom Action Bar on Mobile */}
      <nav
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[54px] bg-white border-t border-slate-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)] grid grid-cols-3"
      >
        <button
          type="button"
          onClick={() => {
            setQuickInquirySent(false);
            setContactSheet('whatsapp');
          }}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <span className="w-6 h-6 rounded-md bg-[#25D366] text-white flex items-center justify-center">
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
          </span>
          <span className="text-[11px] font-medium leading-none">Whatsapp</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setQuickInquirySent(false);
            setContactSheet('messenger');
          }}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#0084FF] to-[#A033FF] text-white flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.03 2 11c0 2.83 1.44 5.36 3.7 7.01V22l3.48-1.91c.9.25 1.85.39 2.82.39 5.52 0 10-4.03 10-9S17.52 2 12 2zm1.07 12.1l-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z" />
            </svg>
          </span>
          <span className="text-[11px] font-medium leading-none">Messenger</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setQuickInquirySent(false);
            setContactSheet('call');
          }}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <span className="w-6 h-6 rounded-md bg-[#0ea5e9] text-white flex items-center justify-center">
            <Phone className="w-3.5 h-3.5 fill-current" />
          </span>
          <span className="text-[11px] font-medium leading-none">Call Now</span>
        </button>
      </nav>

      {/* Contact Quick Modal */}
      {contactSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Direct Contact"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setContactSheet(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full sm:max-w-sm bg-white rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                {contactSheet === 'whatsapp' && 'WhatsApp অর্ডার ও সাপোর্ট'}
                {contactSheet === 'messenger' && 'Messenger চ্যাট সাপোর্ট'}
                {contactSheet === 'call' && 'সরাসরি কল করুন'}
              </h3>
              <button
                type="button"
                onClick={() => setContactSheet(null)}
                aria-label="Close contact dialog"
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {quickInquirySent ? (
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-center space-y-2">
                <CheckCircle2 className="w-7 h-7 text-[#034e54] mx-auto" />
                <p className="text-sm font-semibold text-slate-900">
                  আপনার বার্তাটি পাঠানো হয়েছে!
                </p>
                <p className="text-xs text-slate-600">
                  আমাদের টিম দ্রুত আপনার সাথে যোগাযোগ করবে।
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-slate-600">
                  সকাল ১০টা থেকে রাত ১১টা পর্যন্ত আমাদের কাস্টমার কেয়ার খোলা থাকে। হটলাইন:{' '}
                  <span className="font-bold text-slate-900 tabular-nums">+880 1700-000000</span>
                </p>

                {contactSheet === 'call' ? (
                  <a
                    href="tel:+8801700000000"
                    className="w-full py-3 rounded-lg bg-[#034e54] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#023b40] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+880 1700-000000 এ কল করুন</span>
                  </a>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setQuickInquirySent(true);
                    }}
                    className="space-y-2.5"
                  >
                    <input
                      type="tel"
                      required
                      placeholder="আপনার মোবাইল নম্বর (017XXXXXXXX)"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="প্রোডাক্ট কোড বা প্রশ্ন লিখুন (যেমন: কোড ৩৫১)"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#034e54]"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-[#034e54] text-white text-sm font-semibold hover:bg-[#023b40] transition-colors cursor-pointer"
                    >
                      মেসেজ পাঠান
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
