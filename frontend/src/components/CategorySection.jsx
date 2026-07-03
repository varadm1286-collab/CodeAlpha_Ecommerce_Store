import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

function CategoryProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="category-product-card group flex flex-col overflow-hidden bg-white rounded-2xl ring-1 ring-surface-200/50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-surface-200">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-square overflow-hidden bg-surface-100"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-surface-900 backdrop-blur-sm shadow-sm">
          {product.category}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-surface-700">{product.rating}</span>
          <span className="text-xs text-surface-400">({product.reviews})</span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h4 className="font-semibold text-sm text-surface-900 group-hover:text-brand-600 transition-colors line-clamp-1 leading-snug">
            {product.name}
          </h4>
        </Link>

        <p className="mt-1 text-xs text-surface-500 line-clamp-2 flex-1 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-surface-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-all duration-200 hover:bg-brand-600 hover:text-white active:scale-95 shadow-sm"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CategorySection({ category }) {
  return (
    <section className="py-12">
      {/* Category Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">{category.icon}</span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#14213D] tracking-tight">
            {category.name}
          </h2>
          <span className="hidden md:inline-block h-px flex-1 bg-surface-200 ml-2" />
        </div>
        <Link
          to={`/category/${category.id}`}
          className="text-black hover:text-brand-600 transition-colors"
        >
          View All
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover/link:translate-x-1"
          />
        </Link>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-brand-200 via-surface-200 to-transparent mb-7" />

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
        {category.products.map((product) => (
          <CategoryProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
