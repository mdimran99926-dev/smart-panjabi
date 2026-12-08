import React, { useState } from 'react';
import { Heart, ZoomIn } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onBuyNow,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white rounded-xl border border-slate-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
    >
      {/* Product Portrait Image with Hover Detail Framing + Wishlist Heart */}
      <div className="relative w-full aspect-[3/4] bg-slate-100 overflow-hidden">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#034e54]"
          aria-label={`View details for ${product.titleBn}`}
        >
          {!imgFailed ? (
            <>
              {/* Primary Full Portrait */}
              <img
                src={product.image}
                alt={`${product.titleBn} - কোড: ${product.codeBn}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`w-full h-full object-cover transition-all duration-300 ${
                  product.imagePositionClass || 'object-top'
                } ${product.imageFilterClass || ''} ${
                  isHovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                }`}
              />
              {/* Hover Secondary Macro Placket / Fabric Detail Crop */}
              <img
                src={product.image}
                alt={`${product.titleBn} fabric detail`}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover object-[50%_38%] transition-all duration-300 ${
                  product.imageFilterClass || ''
                } ${isHovered ? 'opacity-100 scale-[1.45]' : 'opacity-0 scale-110'}`}
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
              <svg viewBox="0 0 48 48" className="w-10 h-10 mb-2 text-[#034e54]" fill="none">
                <path
                  d="M16 8L24 12L32 8L38 16L34 22V40H14V22L10 16L16 8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M24 12V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-xs font-semibold text-center">{product.titleBn}</span>
            </div>
          )}
        </button>

        {/* Functional 1-click Wishlist Heart Affordance */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.titleBn} from wishlist` : `Save ${product.titleBn} to wishlist`}
          className={`absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-red-50 border-red-200 text-red-600'
              : 'bg-white/90 border-slate-200 text-slate-600 hover:text-red-600'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Subtle Zoom Cue on Hover */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2.5 right-2.5 w-7 h-7 rounded-md bg-white/90 border border-slate-200 text-slate-700 flex items-center justify-center transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Product Info + Buy Now CTA (identical field order, zero pill clutter) */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3
            onClick={() => onSelectProduct(product)}
            className="text-[14px] sm:text-[15px] font-semibold text-slate-900 leading-snug line-clamp-1 cursor-pointer hover:text-[#034e54] transition-colors"
          >
            {product.titleBn}
          </h3>
          <p className="text-[13px] sm:text-[14px] font-medium text-slate-700 mt-0.5">
            কোড: {product.codeBn}
          </p>
          <p className="text-[15px] sm:text-[17px] font-semibold text-[#034e54] mt-1 tabular-nums">
            {product.priceFormatted}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onBuyNow(product)}
          className="mt-3 w-full py-2.5 px-4 rounded-md bg-[#034e54] hover:bg-[#023b40] active:scale-[0.99] text-white text-[14px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap"
        >
          Buy Now
        </button>
      </div>
    </article>
  );
};
