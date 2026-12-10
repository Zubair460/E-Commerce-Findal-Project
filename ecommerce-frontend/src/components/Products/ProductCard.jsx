import React, { useState } from 'react';
import { Heart, Eye, Star, ShoppingCart } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      {/* Image & Overlay Action Icons */}
      <div className="relative aspect-square bg-slate-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            aria-label="Add to wishlist"
            className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-700'
              }`}
            />
          </button>

          <button
            onClick={() => onQuickView?.(product)}
            aria-label="Quick view"
            className="p-2 bg-white/90 hover:bg-white rounded-full shadow-sm text-slate-700 transition"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
        <div>
          <span className="text-xs text-slate-500 uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="font-semibold text-slate-900 line-clamp-1 mt-0.5">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-slate-700">
              {product.rating}
            </span>
            <span className="text-xs text-slate-400">
              ({product.reviews})
            </span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-lg font-bold text-slate-900">
            Rs. {product.price.toLocaleString()}
          </span>

          <button
            onClick={() => onAddToCart?.(product)}
            className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-indigo-600 text-white text-sm font-medium px-3.5 py-2 rounded-lg transition"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
