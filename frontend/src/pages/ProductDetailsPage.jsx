import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, ArrowLeft, Truck, Shield, RotateCcw } from 'lucide-react';
import { products as mockProducts } from '../data';
import { useCart } from '../context/CartContext';
import { API_URL } from '../config';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // Try to find in mock data initially for quick rendering / fallback
  const initialProduct = mockProducts.find(p => p.id === parseInt(id));
  const [product, setProduct] = useState(initialProduct);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        } else {
          console.warn('Could not fetch product details from server, status code:', res.status);
        }
      } catch (err) {
        console.warn('Failed to load product details from server, using local mock data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-surface-900">Product Not Found</h2>
        <Link to="/" className="mt-4 text-brand-600 hover:text-brand-500 font-medium">
          &larr; Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-surface-500 hover:text-surface-900 mb-8 transition-colors">
          <ArrowLeft size={16} />
          Back to Shop
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
          {/* Image gallery */}
          <div className="aspect-square overflow-hidden rounded-3xl bg-surface-100 ring-1 ring-surface-200">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Product info */}
          <div className="flex flex-col justify-center">
            <div className="mb-4 text-sm font-semibold text-brand-600 uppercase tracking-wider">
              {product.category}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-surface-900 sm:text-5xl">
              {product.name}
            </h1>
            
            <div className="mt-4 flex items-center gap-4">
              <p className="text-3xl font-bold tracking-tight text-surface-900">
                ${product.price.toFixed(2)}
              </p>
              <div className="flex items-center gap-1 border-l border-surface-200 pl-4">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-surface-700">{product.rating}</span>
                <span className="text-surface-500">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <p className="text-base text-surface-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="mt-10 flex gap-4">
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    addToCart(product);
                  }
                }}
                className="btn-primary flex-1 flex items-center justify-center gap-2 py-4 text-lg"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
            </div>
            
            <div className="mt-10 border-t border-surface-200 pt-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-surface-50">
                  <Truck className="h-6 w-6 text-brand-600 mb-3" />
                  <span className="text-sm font-semibold text-surface-900">Free Shipping</span>
                  <span className="text-xs text-surface-500 mt-1">On orders over $50</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-surface-50">
                  <RotateCcw className="h-6 w-6 text-brand-600 mb-3" />
                  <span className="text-sm font-semibold text-surface-900">Free Returns</span>
                  <span className="text-xs text-surface-500 mt-1">Within 30 days</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-surface-50">
                  <Shield className="h-6 w-6 text-brand-600 mb-3" />
                  <span className="text-sm font-semibold text-surface-900">Secure Checkout</span>
                  <span className="text-xs text-surface-500 mt-1">256-bit encryption</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
