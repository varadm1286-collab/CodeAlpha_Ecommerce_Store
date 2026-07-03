import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import AllProductsPage from './pages/AllProductsPage';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

// Sky-400 (bright sky cyan): rgb(56, 189, 248)
// Sky-900 (deep foundation blue): rgb(12, 74, 110)
const COLOR_START = { r: 56, g: 189, b: 248 };
const COLOR_END = { r: 12, g: 74, b: 110 };

function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function App() {
  const [bgColor, setBgColor] = useState(
    `rgb(${COLOR_START.r}, ${COLOR_START.g}, ${COLOR_START.b})`
  );

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    const r = lerp(COLOR_START.r, COLOR_END.r, progress);
    const g = lerp(COLOR_START.g, COLOR_END.g, progress);
    const b = lerp(COLOR_START.b, COLOR_END.b, progress);

    setBgColor(`rgb(${r}, ${g}, ${b})`);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // set initial color
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <AuthProvider>
    <CartProvider>
      <Router>
        <div
          className="flex flex-col min-h-screen transition-colors duration-100"
          style={{ backgroundColor: bgColor }}
        >
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/category/:category" element={<AllProductsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
    </AuthProvider>
  );
}

export default App;
