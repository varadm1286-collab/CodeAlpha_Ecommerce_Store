## 8. `src/pages/ProductDetailsPage.jsx`
Displays detailed information for a single product and handles adding multiple quantities.

```javascript
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, ArrowLeft, Truck, Shield, RotateCcw } from 'lucide-react';
import { products } from '../data';
import { useCart } from '../context/CartContext';

export default function ProductDetailsPage() {
  const { id } = useParams(); // Retrieves the dynamic ':id' from the URL (e.g. /product/1 gets '1')
  const { addToCart } = useCart();
  
  // Find the specific product from our mock data that matches the URL id
  // parseInt is used because URL parameters are always strings, but our IDs are numbers
  const product = products.find(p => p.id === parseInt(id));
  
  const [quantity, setQuantity] = useState(1); // Local state for how many to add to cart at once (currently set to 1)

  // Fallback UI if someone types a product ID that doesn't exist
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
        
        {/* Back Button linking to Home Page */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-surface-500 hover:text-surface-900 mb-8 transition-colors">
          <ArrowLeft size={16} />
          Back to Shop
        </Link>
        
        {/* 2-Column Grid on large screens: Left is Image, Right is Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
          
          {/* Left Column: Image gallery container */}
          <div className="aspect-square overflow-hidden rounded-3xl bg-surface-100 ring-1 ring-surface-200">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center" />
          </div>

          {/* Right Column: Product info */}
          <div className="flex flex-col justify-center">
            {/* Category Tag */}
            <div className="mb-4 text-sm font-semibold text-brand-600 uppercase tracking-wider">
              {product.category}
            </div>
            
            {/* Product Title */}
            <h1 className="text-4xl font-extrabold tracking-tight text-surface-900 sm:text-5xl">
              {product.name}
            </h1>
            
            {/* Price and Rating Row */}
            <div className="mt-4 flex items-center gap-4">
              <p className="text-3xl font-bold tracking-tight text-surface-900">
                ${product.price.toFixed(2)}
              </p>
              {/* Divider and Rating block */}
              <div className="flex items-center gap-1 border-l border-surface-200 pl-4">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-surface-700">{product.rating}</span>
                <span className="text-surface-500">({product.reviews} reviews)</span>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="mt-8 space-y-6">
              <p className="text-base text-surface-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Add to Cart Action */}
            <div className="mt-10 flex gap-4">
              <button
                // When clicked, loop through 'quantity' state and call addToCart that many times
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
            
            {/* Trust Badges (Free Shipping, Returns, Secure Checkout) */}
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
```

---

## 9. `src/pages/CheckoutPage.jsx`
Handles the form for placing an order and showing the success state.

```javascript
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle2 } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();
  const navigate = useNavigate();
  // State to track if the user has successfully submitted the form
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the browser from reloading the page
    setOrderPlaced(true); // Triggers the success UI
  };

  // Condition 1: Prevent checkout if cart is empty (and order hasn't just been placed)
  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-surface-900">Your cart is empty</h2>
        <Link to="/" className="mt-4 text-brand-600 hover:text-brand-500 font-medium">Start Shopping</Link>
      </div>
    );
  }

  // Condition 2: Show Success screen if orderPlaced state is true
  if (orderPlaced) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12">
        <div className="rounded-full bg-green-100 p-3 mb-6 text-green-600">
          <CheckCircle2 size={64} />
        </div>
        <h2 className="text-3xl font-extrabold text-surface-900 mb-2">Order Confirmed!</h2>
        <p className="text-surface-500 text-center max-w-md mb-8">
          Thank you for your purchase. We've received your order and will email you with shipping details soon.
        </p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  // Condition 3: Show the normal checkout form
  return (
    <div className="bg-surface-50 min-h-screen py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-surface-900 mb-8">Checkout</h1>
        
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm ring-1 ring-surface-200">
          {/* HTML Form calling handleSubmit on submit */}
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Shipping Info Section */}
            <div>
              <h2 className="text-xl font-bold text-surface-900 mb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Inputs apply the custom .input-field class from index.css. 'required' makes them mandatory. */}
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-surface-700">First Name</label>
                  <input type="text" id="firstName" required className="mt-1 input-field" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-surface-700">Last Name</label>
                  <input type="text" id="lastName" required className="mt-1 input-field" />
                </div>
                <div className="sm:col-span-2"> {/* Takes up 2 columns on small screens and above */}
                  <label htmlFor="address" className="block text-sm font-medium text-surface-700">Address</label>
                  <input type="text" id="address" required className="mt-1 input-field" />
                </div>
                {/* City and Zip fields... */}
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-surface-700">City</label>
                  <input type="text" id="city" required className="mt-1 input-field" />
                </div>
                <div>
                  <label htmlFor="zip" className="block text-sm font-medium text-surface-700">ZIP / Postal Code</label>
                  <input type="text" id="zip" required className="mt-1 input-field" />
                </div>
              </div>
            </div>

            {/* Payment Info Section */}
            <div className="border-t border-surface-200 pt-8">
              <h2 className="text-xl font-bold text-surface-900 mb-4">Payment Method</h2>
              {/* Fake Credit Card Inputs */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <input type="radio" id="card" name="payment" defaultChecked className="h-4 w-4 text-brand-600 focus:ring-brand-600 border-surface-300" />
                  <label htmlFor="card" className="text-sm font-medium text-surface-900">Credit Card</label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-7">
                  <div className="sm:col-span-2">
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-surface-700">Card Number</label>
                    <input type="text" id="cardNumber" placeholder="0000 0000 0000 0000" className="mt-1 input-field" />
                  </div>
                  {/* Exp and CVC... */}
                  <div>
                    <label htmlFor="exp" className="block text-sm font-medium text-surface-700">Expiration Date</label>
                    <input type="text" id="exp" placeholder="MM/YY" className="mt-1 input-field" />
                  </div>
                  <div>
                    <label htmlFor="cvc" className="block text-sm font-medium text-surface-700">CVC</label>
                    <input type="text" id="cvc" placeholder="123" className="mt-1 input-field" />
                  </div>
                </div>
              </div>
            </div>

            {/* Final Total and Submit Button */}
            <div className="border-t border-surface-200 pt-8 flex items-center justify-between">
              <span className="text-xl font-bold text-surface-900">Total</span>
              <span className="text-2xl font-extrabold text-brand-600">${cartTotal.toFixed(2)}</span>
            </div>
            
            {/* The type="submit" triggers the form's onSubmit event */}
            <button type="submit" className="btn-primary w-full py-4 text-lg">
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
```

---

## 10. `src/pages/LoginPage.jsx`
Handles user authentication forms and state.

```javascript
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package2 } from 'lucide-react';

export default function LoginPage() {
  // State to toggle between "Login" mode (true) and "Register" mode (false)
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send an API request to your Node.js backend here.
    // For now, it simply simulates a successful login by redirecting to the Home page.
    navigate('/');
  };

  return (
    <div className="flex min-h-[80vh] flex-col justify-center py-12 sm:px-6 lg:px-8 bg-surface-50">
      
      {/* Header text dynamically changes based on isLogin state */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-white">
            <Package2 size={28} />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-surface-900 tracking-tight">
          {isLogin ? 'Sign in to your account' : 'Create a new account'}
        </h2>
        
        {/* Toggle Button: Swaps the state of isLogin when clicked */}
        <p className="mt-2 text-center text-sm text-surface-600">
          Or{' '}
          <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-brand-600 hover:text-brand-500 transition-colors">
            {isLogin ? 'start your 14-day free trial' : 'sign in to your existing account'}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm ring-1 ring-surface-200 sm:rounded-2xl sm:px-10">
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* If NOT isLogin (meaning it's Register mode), show the Full Name input field */}
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-surface-900">Full Name</label>
                <div className="mt-2">
                  <input id="name" name="name" type="text" required className="input-field" placeholder="John Doe" />
                </div>
              </div>
            )}
            
            {/* Email Field (Always visible) */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-surface-900">Email address</label>
              <div className="mt-2">
                <input id="email" name="email" type="email" autoComplete="email" required className="input-field" placeholder="you@example.com" />
              </div>
            </div>

            {/* Password Field (Always visible) */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium leading-6 text-surface-900">Password</label>
              <div className="mt-2">
                <input id="password" name="password" type="password" autoComplete="current-password" required className="input-field" placeholder="••••••••" />
              </div>
            </div>

            {/* If isLogin mode, show the "Remember Me" checkbox and "Forgot Password" link */}
            {isLogin && (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-600" />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-surface-900">Remember me</label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-brand-600 hover:text-brand-500">Forgot password?</a>
                </div>
              </div>
            )}

            {/* Submit button text also changes dynamically */}
            <div>
              <button type="submit" className="btn-primary w-full py-2.5">
                {isLogin ? 'Sign in' : 'Create account'}
              </button>
            </div>
          </form>
          
        </div>
      </div>
    </div>
  );
}
```

---

## 11. `src/components/Navbar.jsx`
The top navigation bar showing links and the cart badge.

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Package2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  // We grab cartCount from context to display a red notification badge if > 0
  const { cartCount } = useCart();

  return (
    // sticky top-0 ensures the navbar stays at the top of the screen when scrolling.
    // backdrop-blur-lg creates an Apple-style glass effect.
    <nav className="sticky top-0 z-50 w-full border-b border-surface-200 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Left side: Logo */}
          <div className="flex items-center">
            {/* Link prevents the page from fully reloading and uses React Router instead */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white transition-transform group-hover:scale-105 group-active:scale-95">
                <Package2 size={24} />
              </div>
              <span className="font-display text-xl font-bold text-surface-900">StoreFront</span>
            </Link>
          </div>

          {/* Right side: Actions */}
          <div className="flex items-center gap-6">
            
            {/* Cart Icon */}
            <Link to="/cart" className="relative group">
              <div className="flex h-10 w-10 items-center justify-center rounded-full text-surface-600 transition-colors group-hover:bg-surface-100 group-hover:text-surface-900">
                <ShoppingCart size={22} />
                
                {/* Conditional Rendering: Only show the badge if cartCount is greater than 0 */}
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
            
            {/* Login Link */}
            <Link to="/login" className="flex items-center gap-2 rounded-full border border-surface-200 px-4 py-2 text-sm font-medium text-surface-700 transition-colors hover:bg-surface-50 hover:text-surface-900">
              <User size={18} />
              <span>Login</span>
            </Link>
            
          </div>
        </div>
      </div>
    </nav>
  );
}
```

---

## 12. `src/data.js`
This file acts as our "Mock Database". Before we connect a Node.js/MongoDB backend, this hardcoded Javascript array provides data so we can see what the frontend looks like.

```javascript
export const products = [
  {
    id: 1, // Unique identifier
    name: 'Premium Wireless Headphones',
    price: 299.99, // Float used for calculations later
    description: 'High-fidelity audio with active noise cancellation and 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-...', // URL from Unsplash for realistic placeholder images
    category: 'Electronics',
    rating: 4.8,
    reviews: 124
  },
  // ... more objects follow this exact structure
];
```
