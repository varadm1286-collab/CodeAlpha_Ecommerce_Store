import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, categories } from '../data';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, SlidersHorizontal, X } from 'lucide-react';

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Most Reviews', value: 'reviews' },
];

export default function AllProductsPage() {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category || '');

  const [sort, setSort] = useState('featured');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const categoryProducts = useMemo(
    () => products.filter(p => p.category === decodedCategory),
    [decodedCategory]
  );

  const brands = useMemo(
    () => [...new Set(categoryProducts.map(p => p.brand))].sort(),
    [categoryProducts]
  );

  const filtered = useMemo(() => {
    let list = selectedBrands.length
      ? categoryProducts.filter(p => selectedBrands.includes(p.brand))
      : [...categoryProducts];

    switch (sort) {
      case 'price_asc': return list.sort((a, b) => a.price - b.price);
      case 'price_desc': return list.sort((a, b) => b.price - a.price);
      case 'rating': return list.sort((a, b) => b.rating - a.rating);
      case 'reviews': return list.sort((a, b) => b.reviews - a.reviews);
      default: return list;
    }
  }, [categoryProducts, sort, selectedBrands]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  if (!categories.includes(decodedCategory)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-3xl font-bold text-[#14213D] mb-4">Category not found</h2>
        <Link to="/" className="text-sky-600 hover:underline">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header banner */}
      <div className="bg-gradient-to-r from-[#004f9f] via-[#0079c8] to-[#1ea9e8] text-white py-12 px-6">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold">{decodedCategory}</h1>
          <p className="mt-1 text-white/70">{filtered.length} products</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition text-sm font-medium shadow-sm"
          >
            <SlidersHorizontal size={16} />
            Filter by Brand
            {selectedBrands.length > 0 && (
              <span className="ml-1 bg-sky-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {selectedBrands.length}
              </span>
            )}
          </button>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Brand filter pills */}
        {showFilters && (
          <div className="mb-8 p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800">Brands</h3>
              {selectedBrands.length > 0 && (
                <button
                  onClick={() => setSelectedBrands([])}
                  className="text-xs text-sky-600 hover:underline flex items-center gap-1"
                >
                  <X size={12} /> Clear all
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                    selectedBrands.includes(brand)
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p className="text-lg">No products match your filters.</p>
            <button onClick={() => setSelectedBrands([])} className="mt-3 text-sky-600 hover:underline">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {filtered.map(product => (
              <div key={product.id} className="relative">
                <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm text-xs font-semibold text-slate-600 px-2 py-1 rounded-full shadow-sm">
                  {product.brand}
                </div>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
