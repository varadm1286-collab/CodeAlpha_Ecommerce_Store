import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-surface-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
              <ShoppingCart size={18} className="text-[#F5F5DC]" />
            </div>
            <span className="font-display text-lg font-bold text-surface-900">StoreFront</span>
          </div>
          
          <nav className="flex gap-6 text-sm font-medium text-surface-500">
            <Link to="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <Link to="/cart" className="hover:text-brand-600 transition-colors">Cart</Link>
            <Link to="/login" className="hover:text-brand-600 transition-colors">Login</Link>
          </nav>
          
          <p className="text-sm text-surface-400">
            &copy; {new Date().getFullYear()} StoreFront. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
