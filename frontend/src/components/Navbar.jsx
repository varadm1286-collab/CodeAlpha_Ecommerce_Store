import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const fullText = 'StoreFront';
  const [typed, setTyped] = useState('');
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
        setFinished(true);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#242424]/95 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="p-2 rounded-full bg-[#444444]">
                <ShoppingCart size={24} className="text-[#2DD4BF]" />
              </div>
              <span className="text-3xl font-bold text-white tracking-wide">
                {typed}
                {!finished && <span className="animate-pulse">|</span>}
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/cart" className="relative group">
              <div className="flex h-10 w-10 items-center justify-center rounded-full text-base-200 transition-colors group-hover:bg-base-700 group-hover:text-brand-400">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-400 text-[10px] font-bold text-surface-900 shadow-sm ring-2 ring-base-800">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                {/* Greeting */}
                <span className="hidden sm:block text-sm text-white/70 font-medium">
                  Hi, <span className="text-white font-semibold">{user.name.split(' ')[0]}</span>
                </span>
                {/* Logout button */}
                <button
                  onClick={handleLogout}
                  title="Log out"
                  className="flex items-center gap-2 btn-outline !py-2 !rounded-full text-red-400 border-red-400/50 hover:bg-red-400/10"
                >
                  <LogOut size={18} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 btn-outline !py-2 !rounded-full">
                <User size={18} />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
