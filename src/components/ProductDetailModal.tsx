import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Product, SIZE_GUIDE } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, qty: number) => void;
  onOrderNow: (product: Product, size: string, qty: number) => void;
}

type GalleryView = 'full' | 'collar' | 'fabric';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
  onOrderNow,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('L (42)');
  const [qty, setQty] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showSizeHelper, setShowSizeHelper] = useState(false);
  const [helperHeightFt, setHelperHeightFt] = useState<number>(5.7);
  const [helperWeightKg, setHelperWeightKg] = useState<number>(68);
  const [addedNotice, setAddedNotice] = useState(false);
  const [galleryView, setGalleryView] = useState<GalleryView>('full');
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setQty(1);
      setShowSizeGuide(false);
      setShowSizeHelper(false);
      setAddedNotice(false);
      setGalleryView('full');
      setIsZoomed(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const computeRecommendedSize = (): 'M (40)' | 'L (42)' | 'XL (44)' | 'XXL (46)' => {
    if (helperWeightKg >= 86 || helperHeightFt >= 6.0) return 'XXL (46)';
    if (helperWeightKg >= 74 || helperHeightFt >= 5.85) return 'XL (44)';
    if (helperWeightKg >= 62 || helperHeightFt >= 5.55) return 'L (42)';
    return 'M (40)';
  };

  const recommendedSize = computeRecommendedSize();

  const handleAdd = () => {
    onAddToCart(product, selectedSize, qty);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 1800);
  };

  const getViewTransformClass = () => {
    if (isZoomed) return 'scale-[1.85] object-[50%_38%] cursor-zoom-out';
    if (galleryView === 'collar') return 'scale-[1.45] object-[50%_28%] cursor-zoom-in';
    if (galleryView === 'fabric') return 'scale-[1.9] object-[50%_58%] cursor-zoom-in';
    return `${product.imagePositionClass || 'object-top'} scale-100 cursor-zoom-in`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.titleBn}
    >
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full sm:max-w-3xl bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`w-9 h-9 rounded-full border flex items-center justify-center shadow-sm cursor-pointer transition-colors ${
              isWishlisted
                ? 'bg-red-50 border-red-200 text-red-600'
                : 'bg-white/95 border-slate-200 text-slate-700 hover:text-red-600'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-9 h-9 rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Interactive Zoom & Multi-Angle Gallery */}
          <div className="bg-slate-100 flex flex-col">
            <div
              onClick={() => setIsZoomed((z) => !z)}
              className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100"
            >
              <img
                src={product.image}
                alt={product.titleBn}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-300 ${
                  product.imageFilterClass || ''
                } ${getViewTransformClass()}`}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed((z) => !z);
                }}
                aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-md bg-white/95 border border-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 shadow-sm cursor-pointer"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" />
                    <span>Zoom Out</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Zoom</span>
                  </>
                )}
              </button>
            </div>

            {/* Thumbnail Angle Switcher */}
            <div className="grid grid-cols-3 gap-2 p-2.5 bg-white border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setGalleryView('full');
                  setIsZoomed(false);
                }}
                className={`py-1.5 px-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  galleryView === 'full' && !isZoomed
                    ? 'border-[#034e54] bg-teal-50/70 text-[#034e54]'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Full Look
              </button>
              <button
                type="button"
                onClick={() => {
                  setGalleryView('collar');
                  setIsZoomed(false);
                }}
                className={`py-1.5 px-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  galleryView === 'collar' && !isZoomed
                    ? 'border-[#034e54] bg-teal-50/70 text-[#034e54]'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Collar & Placket
              </button>
              <button
                type="button"
                onClick={() => {
                  setGalleryView('fabric');
                  setIsZoomed(false);
                }}
                className={`py-1.5 px-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  galleryView === 'fabric' && !isZoomed
                    ? 'border-[#034e54] bg-teal-50/70 text-[#034e54]'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Fabric Detail
              </button>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Smart Panjabi Shop</span>
                <span aria-hidden="true">·</span>
                <span>কোড: {product.codeBn}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#034e54] font-medium">In Stock</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1.5 leading-snug">
                {product.titleBn}
              </h2>
              <p className="text-2xl font-bold text-[#034e54] mt-2 tabular-nums">
                {product.priceFormatted}
              </p>

              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{product.descriptionBn}</p>

              <div className="mt-3 text-xs text-slate-600 space-y-1 border-t border-slate-100 pt-3">
                <p>
                  <span className="font-semibold text-slate-800">ফেব্রিক:</span> {product.fabric}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">কালার:</span> {product.colorBn}
                </p>
              </div>

              {/* Size Selector + Size Guide + Size Helper */}
              <div className="mt-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold text-slate-800">সাইজ নির্বাচন করুন:</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowSizeHelper((v) => !v);
                        setShowSizeGuide(false);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#034e54] hover:underline cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>সাইজ হেল্পার</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowSizeGuide((v) => !v);
                        setShowSizeHelper(false);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#034e54] hover:underline cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>চার্ট</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 px-2 rounded-md text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#034e54] text-white border-[#034e54]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-[#034e54]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Size Suggester */}
                {showSizeHelper && (
                  <div className="mt-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-3 text-xs">
                    <p className="font-semibold text-slate-800">
                      উচ্চতা ও ওজন দিন — সঠিক সাইজ জেনে নিন:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="size-height" className="block text-slate-600 mb-1">
                          উচ্চতা (ফুট)
                        </label>
                        <select
                          id="size-height"
                          value={helperHeightFt}
                          onChange={(e) => setHelperHeightFt(Number(e.target.value))}
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:border-[#034e54]"
                        >
                          <option value={5.3}>৫'৩" - ৫'৪"</option>
                          <option value={5.55}>৫'৫" - ৫'৬"</option>
                          <option value={5.7}>৫'৭" - ৫'৮"</option>
                          <option value={5.85}>৫'৯" - ৫'১০"</option>
                          <option value={6.0}>৫'১১" - ৬'২"</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="size-weight" className="block text-slate-600 mb-1">
                          ওজন (কেজি)
                        </label>
                        <input
                          id="size-weight"
                          type="number"
                          min={40}
                          max={130}
                          value={helperWeightKg}
                          onChange={(e) => setHelperWeightKg(Number(e.target.value) || 65)}
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-slate-800 tabular-nums focus:outline-none focus:border-[#034e54]"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                      <span className="text-slate-700">
                        আপনার জন্য সেরা সাইজ:{' '}
                        <strong className="text-[#034e54]">{recommendedSize}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSize(recommendedSize);
                          setShowSizeHelper(false);
                        }}
                        className="px-3 py-1 rounded-md bg-[#034e54] text-white font-semibold hover:bg-[#023b40] cursor-pointer"
                      >
                        সিলেক্ট করুন
                      </button>
                    </div>
                  </div>
                )}

                {showSizeGuide && (
                  <div className="mt-3 border border-slate-200 rounded-lg overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 text-slate-700">
                        <tr>
                          <th className="py-1.5 px-2.5 font-semibold">সাইজ</th>
                          <th className="py-1.5 px-2.5 font-semibold">বুক</th>
                          <th className="py-1.5 px-2.5 font-semibold">লম্বা</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-600">
                        {SIZE_GUIDE.map((row) => (
                          <tr key={row.size}>
                            <td className="py-1.5 px-2.5 font-medium text-slate-800">{row.size}</td>
                            <td className="py-1.5 px-2.5">{row.chest}</td>
                            <td className="py-1.5 px-2.5">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Quantity Stepper */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-800">পরিমাণ:</span>
                <div className="inline-flex items-center border border-slate-200 rounded-md">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full py-2.5 px-4 rounded-md border border-[#034e54] text-[#034e54] hover:bg-teal-50 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {addedNotice ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>কার্টে যোগ হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onOrderNow(product, selectedSize, qty)}
                  className="w-full py-2.5 px-4 rounded-md bg-[#034e54] hover:bg-[#023b40] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  অর্ডার করুন (Order Now)
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#034e54]" />
                  সারা বাংলাদেশে হোম ডেলিভারি
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#034e54]" />
                  ৭ দিনের সহজ এক্সচেঞ্জ
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
