import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products as mockProducts, categories as mockCategories } from '../data';
import { ArrowRight } from 'lucide-react';
import { API_URL } from '../config';

const CATEGORY_ICONS = {
  Electronics: '🖥️',
  Accessories: '👜',
  Furniture: '🛋️',
  Home: '🏠',
  Fashion: '👗',
};

const PRODUCTS_PER_CATEGORY = 4;

export default function HomePage() {
  const [products, setProducts] = useState(mockProducts);
  const [categories, setCategories] = useState(mockCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch(`${API_URL}/products`),
          fetch(`${API_URL}/categories`)
        ]);

        if (productsRes.ok && categoriesRes.ok) {
          const productsData = await productsRes.json();
          const categoriesData = await categoriesRes.json();
          
          if (productsData.length > 0) {
            setProducts(productsData);
          }
          if (categoriesData.length > 0) {
            setCategories(categoriesData);
          }
        } else {
          console.warn('API returned non-ok status, falling back to mock data');
        }
      } catch (err) {
        console.warn('Could not fetch from backend, using mock fallback:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#004f9f] via-[#0079c8] to-[#1ea9e8]"></div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-brand-400/20 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-base-600/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-10 py-28 lg:py-36 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <h1 className="text-6xl lg:text-7xl font-bold leading-tight text-white">
              Elevate Your Daily Essentials
            </h1>
            <p className="mt-8 max-w-xl text-2xl text-white/90 font-sans">
              Discover our curated collection of premium products designed to bring style, comfort, and innovation to your life.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href="#products"
                className="px-10 py-4 rounded-2xl bg-[#3bd3c1] text-black font-semibold text-xl shadow-lg hover:scale-105 transition"
              >
                Shop Now
              </a>
              <a
                href="#products"
                className="px-8 py-3 rounded-full text-white font-semibold text-lg hover:bg-white/20 transition"
              >
                View Offers <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <img
            src="/shopping-cart.png"
            alt="Shopping Cart"
            className="w-[600px] xl:w-[750px] opacity-95"
          />
        </div>
      </section>

      {/* Category quick-nav */}
      <section className="bg-white border-b border-slate-100 sticky top-0 z-30 shadow-sm" id="products">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {categories.map(cat => (
              <Link
                key={cat}
                to={`/category/${encodeURIComponent(cat)}`}
                className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:bg-sky-50 hover:text-sky-700 transition"
              >
                <span>{CATEGORY_ICONS[cat] || '🛒'}</span>
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Per-category sections */}
      {categories.map(cat => {
        const catProducts = products.filter(p => p.category === cat);
        const preview = catProducts.slice(0, PRODUCTS_PER_CATEGORY);
        const brands = [...new Set(catProducts.map(p => p.brand))];

        return (
          <section key={cat} className="py-16 sm:py-20 even:bg-white odd:bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Section header */}
              <div className="flex items-start justify-between mb-8 gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{CATEGORY_ICONS[cat] || '🛒'}</span>
                    <h2 className="text-3xl font-bold text-[#14213D]">{cat}</h2>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {brands.map(brand => (
                      <span
                        key={brand}
                        className="text-xs px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 font-medium"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/category/${encodeURIComponent(cat)}`}
                  className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-sky-600 text-sky-700 font-semibold text-sm hover:bg-sky-600 hover:text-white transition"
                >
                  View All
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Product grid preview */}
              <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                {preview.map(product => (
                  <div key={product.id} className="relative">
                    {product.brand && (
                      <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm text-xs font-semibold text-slate-600 px-2 py-1 rounded-full shadow-sm">
                        {product.brand}
                      </div>
                    )}
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* Footer link */}
              {catProducts.length > PRODUCTS_PER_CATEGORY && (
                <div className="mt-10 text-center">
                  <Link
                    to={`/category/${encodeURIComponent(cat)}`}
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-700 transition shadow-md"
                  >
                    View all {catProducts.length} products in {cat}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

