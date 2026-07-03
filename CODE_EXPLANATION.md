# E-Commerce Store - Code Explanation Guide

This document provides a detailed explanation of the core files in our React + Tailwind E-commerce frontend. This is designed to help you understand the codebase for your resume and project explanations.

---

## 1. `tailwind.config.js`
This file configures Tailwind CSS, defining where it should look for classes and setting up our custom design system.

```javascript
import colors from 'tailwindcss/colors'; // Imports all default Tailwind color palettes

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // Tells Tailwind to scan the main HTML file for classes
    "./src/**/*.{js,ts,jsx,tsx}", // Tells Tailwind to scan all React component files in the src folder
  ],
  theme: {
    extend: { // 'extend' means we add to default Tailwind features rather than overwriting them entirely
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Sets 'Inter' as the default font for body text
        display: ['Outfit', 'sans-serif'], // Sets 'Outfit' as a custom font for headings
      },
      colors: {
        brand: colors.emerald, // Creates a custom color name 'brand' mapping to Tailwind's 'emerald' (green) palette
        surface: colors.slate // Creates a custom color name 'surface' mapping to Tailwind's 'slate' (grayish-blue) palette
      }
    },
  },
  plugins: [], // Array for adding external Tailwind plugins (none used currently)
}
```

---

## 2. `src/index.css`
This is the global stylesheet. It injects Tailwind's base styles and defines our own reusable custom CSS classes.

```css
/* Imports the Inter and Outfit fonts from Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap');

/* Tailwind Directives: injects Tailwind's pre-built CSS resets, components, and utility classes */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base { /* The base layer is for default HTML element styling */
  html {
    -webkit-tap-highlight-color: transparent; /* Removes the blue tap highlight on mobile devices */
  }
  body {
    /* @apply lets us use Tailwind utility classes inside normal CSS. Here we set the default font, background color, text color, and text smoothing */
    @apply font-sans bg-surface-50 text-surface-900 antialiased; 
  }
  h1, h2, h3, h4, h5, h6 {
    /* Sets all headings to use our custom 'display' font (Outfit) and tight letter spacing */
    @apply font-display tracking-tight; 
  }
}

@layer components { /* The components layer is for defining custom reusable CSS classes */
  .btn-primary {
    /* Styles for our main primary button: flexbox alignment, rounded corners, brand color background, padding, text styles, shadow, hover effects, and click animation (active:scale-95) */
    @apply inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-all duration-200 active:scale-95;
  }
  .btn-secondary {
    /* Styles for secondary buttons: white background with a border ring, and hover/click animations */
    @apply inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-surface-900 shadow-sm ring-1 ring-inset ring-surface-200 hover:bg-surface-50 transition-all duration-200 active:scale-95;
  }
  .card {
    /* Reusable card container styling used for products: white background, rounded corners, subtle border ring, and a hover effect that increases shadow and border color */
    @apply rounded-2xl bg-white shadow-sm ring-1 ring-surface-200/50 transition-all duration-300 hover:shadow-md hover:ring-surface-200;
  }
  .input-field {
    /* Reusable style for form inputs: full width, padding, border ring, focus outline in brand color, and transition effects */
    @apply block w-full rounded-xl border-0 py-3 text-surface-900 shadow-sm ring-1 ring-inset ring-surface-200 placeholder:text-surface-400 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm sm:leading-6 transition-shadow duration-200;
  }
}
```

---

## 3. `src/context/CartContext.jsx`
This file uses React's Context API to manage the shopping cart globally so any component can access the cart data without "prop drilling".

```javascript
import React, { createContext, useContext, useState } from 'react'; // Import React hooks

const CartContext = createContext(); // Create a new Context object to hold our cart data

export const useCart = () => useContext(CartContext); // Custom hook so components can easily say "const { cart } = useCart()"

// The Provider component that wraps our app and gives everything inside it access to the cart
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // State hook holding the array of cart items. Default is empty array [].

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCart((prevCart) => { // prevCart represents the current state of the cart
      const existingItem = prevCart.find(item => item.id === product.id); // Check if the product is already in the cart
      if (existingItem) {
        // If it exists, map through the cart and increase the quantity of the matching item by 1
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // If it doesn't exist, return a new array with all previous items PLUS the new product with quantity 1
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Function to remove a product entirely
  const removeFromCart = (productId) => {
    // Filters out the item that matches the given productId
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  // Function to change the specific quantity of an item
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return; // Prevent quantity from going below 1
    // Maps through cart, updating the quantity of the matched item
    setCart((prevCart) =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Calculates the total price by multiplying each item's price by its quantity and summing them up
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  
  // Calculates the total number of physical items in the cart
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // The Provider component makes all these variables and functions available to 'children' (the rest of the app)
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
```

---

## 4. `src/App.jsx`
The root component that stitches the application together, handling routing and wrapping the app in the `CartProvider`.

```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Import routing tools from react-router-dom
import Navbar from './components/Navbar'; // Import Navbar component
import Footer from './components/Footer'; // Import Footer component
// Import all our page components
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import { CartProvider } from './context/CartContext'; // Import our global cart state provider

function App() {
  return (
    <CartProvider> {/* Wraps the entire app so all pages can access the cart */}
      <Router> {/* Enables routing via the browser's URL */}
        {/* flex-col min-h-screen ensures the footer sticks to the bottom if content is short */}
        <div className="flex flex-col min-h-screen">
          <Navbar /> {/* Displayed on every single page */}
          
          <main className="flex-grow"> {/* This section expands to fill available space between Navbar and Footer */}
            <Routes> {/* Container for all our page routes */}
              {/* If URL path is "/", render HomePage */}
              <Route path="/" element={<HomePage />} />
              {/* If URL path is "/product/123", render ProductDetailsPage. ":id" is a dynamic parameter */}
              <Route path="/product/:id" element={<ProductDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </main>
          
          <Footer /> {/* Displayed on every single page */}
        </div>
      </Router>
    </CartProvider>
  );
}

export default App; // Expose the component to be rendered in main.jsx
```

---

## 5. `src/pages/HomePage.jsx`
The main landing page showing a hero banner and a list of all products.

```javascript
import React from 'react';
import ProductCard from '../components/ProductCard'; // Import our reusable product card component
import { products } from '../data'; // Import our mock database of products

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* --- HERO SECTION --- */}
      {/* relative positioning, overflow hidden, brand color background */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        
        {/* Decorative background blur shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-brand-800/50 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-brand-600/30 blur-3xl" />
        </div>
        
        {/* Container restricting max width, centering it, with padding */}
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            {/* Main heading using the custom display font set in tailwind config */}
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white">
              Elevate Your Everyday Essentials
            </h1>
            {/* Subtext description */}
            <p className="mt-6 max-w-xl text-xl text-brand-100">
              Discover our curated collection of premium products designed to bring style, comfort, and innovation to your life.
            </p>
            
            {/* Call to action buttons */}
            <div className="mt-10 flex items-center gap-x-6">
              {/* Anchor linking to the #products section below */}
              <a href="#products" className="rounded-xl bg-white px-8 py-4 text-base font-semibold text-brand-900 shadow-sm hover:bg-brand-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Shop Now
              </a>
              <a href="#" className="text-base font-semibold leading-6 text-white hover:text-brand-200 transition-colors">
                View Offers <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRODUCT GRID SECTION --- */}
      {/* Given id="products" so the "Shop Now" button can scroll here */}
      <section id="products" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-surface-900">Featured Products</h2>
          </div>
          
          {/* Responsive CSS Grid: 1 col on mobile, 2 on small screens, 3 on large, 4 on extra large */}
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {/* Loop through the mock products array and render a ProductCard for each one */}
            {products.map((product) => (
              <ProductCard key={product.id} product={product} /> // key is required by React for list rendering
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

---

## 6. `src/components/ProductCard.jsx`
A reusable component for displaying a single product preview.

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react'; // Importing icons
import { useCart } from '../context/CartContext'; // Import cart functionality

export default function ProductCard({ product }) { // Accepts 'product' data as a prop
  const { addToCart } = useCart(); // Extracts the addToCart function from our global context

  return (
    <div className="card group flex flex-col overflow-hidden bg-white"> {/* Applies the custom .card class from index.css */}
      
      {/* Link to navigate to the specific product details page when the image is clicked */}
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-surface-100">
        <img 
          src={product.image} 
          alt={product.name} 
          // Image scales up slightly on hover using group-hover
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Floating badge for the product category */}
        <div className="absolute top-3 left-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-surface-900 backdrop-blur-sm shadow-sm">
          {product.category}
        </div>
      </Link>
      
      {/* Text Content area */}
      <div className="flex flex-1 flex-col p-5">
        
        {/* Star Rating display */}
        <div className="mb-2 flex items-center gap-1">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium text-surface-700">{product.rating}</span>
          <span className="text-xs text-surface-400">({product.reviews})</span>
        </div>
        
        {/* Product Title, linking to details page. line-clamp-1 truncates it if it gets too long */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-lg font-semibold text-surface-900 group-hover:text-brand-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        {/* Product Description, truncates at 2 lines */}
        <p className="mt-1 text-sm text-surface-500 line-clamp-2 flex-1">{product.description}</p>
        
        {/* Price and Add to Cart button container */}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-surface-900">${product.price.toFixed(2)}</span>
          
          {/* Add to Cart button. On click, it triggers the global addToCart function */}
          <button 
            onClick={() => addToCart(product)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors hover:bg-brand-600 hover:text-white active:scale-95"
            aria-label="Add to cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 7. `src/pages/CartPage.jsx`
The shopping cart page where users review their items.

```javascript
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext'; // Get cart state and functions

export default function CartPage() {
  // Extract all needed data and functions from our global Context
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate(); // React Router hook to programmatically navigate pages

  // Conditionally render an Empty State if the cart has no items
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-surface-50 px-4">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-surface-200 mb-6 text-surface-400">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-extrabold text-surface-900 tracking-tight">Your cart is empty</h2>
        <p className="mt-4 text-surface-500 text-center max-w-md">
          Looks like you haven't added anything to your cart yet. Discover our premium products and find something you love.
        </p>
        {/* Button to go back to home page */}
        <Link to="/" className="btn-primary mt-8">
          Start Shopping
        </Link>
      </div>
    );
  }

  // If cart has items, render the full cart page
  return (
    <div className="bg-surface-50 min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-surface-900 mb-8">Shopping Cart</h1>
        
        {/* Grid layout: Left side takes 8 cols, Right side takes 4 cols on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10">
          
          {/* Left Column: List of Cart Items */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-surface-200 overflow-hidden">
              <ul className="divide-y divide-surface-200">
                {/* Loop through each item in the cart array */}
                {cart.map((item) => (
                  <li key={item.id} className="flex py-6 px-6 sm:py-8 sm:px-8">
                    {/* Item Image */}
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-surface-200 sm:h-32 sm:w-32">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                    </div>

                    <div className="ml-4 flex flex-1 flex-col sm:ml-6">
                      <div>
                        <div className="flex justify-between">
                          {/* Item Title linking to details */}
                          <h4 className="text-lg font-semibold text-surface-900">
                            <Link to={`/product/${item.id}`} className="hover:text-brand-600 transition-colors">
                              {item.name}
                            </Link>
                          </h4>
                          {/* Item Subtotal Price (price * quantity) */}
                          <p className="ml-4 text-lg font-bold text-surface-900">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="mt-1 text-sm text-surface-500">{item.category}</p>
                      </div>

                      <div className="mt-auto flex flex-1 items-end justify-between text-sm">
                        {/* Quantity Controls Box */}
                        <div className="flex items-center rounded-lg border border-surface-200 bg-surface-50">
                          {/* Minus Button: calls updateQuantity subtracting 1 */}
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-8 w-8 items-center justify-center text-surface-500 hover:text-surface-900 transition-colors">
                            <Minus size={14} />
                          </button>
                          {/* Current Quantity display */}
                          <span className="flex h-8 w-8 items-center justify-center font-medium text-surface-900">
                            {item.quantity}
                          </span>
                          {/* Plus Button: calls updateQuantity adding 1 */}
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-8 w-8 items-center justify-center text-surface-500 hover:text-surface-900 transition-colors">
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Remove from Cart button */}
                        <button type="button" onClick={() => removeFromCart(item.id)} className="flex items-center gap-1.5 font-medium text-red-500 hover:text-red-600 transition-colors">
                          <Trash2 size={16} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4">
            {/* sticky top-24 makes this box stay visible while scrolling down the items list */}
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-surface-200 p-6 sm:p-8 sticky top-24">
              <h2 className="text-lg font-semibold text-surface-900 mb-6">Order Summary</h2>
              
              <div className="flow-root">
                <dl className="-my-4 text-sm divide-y divide-surface-200">
                  {/* Dynamic subtotal from context */}
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-surface-500">Subtotal</dt>
                    <dd className="font-medium text-surface-900">${cartTotal.toFixed(2)}</dd>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-surface-500">Shipping</dt>
                    <dd className="font-medium text-surface-900">Free</dd>
                  </div>
                  {/* Final Total */}
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-base font-bold text-surface-900">Order Total</dt>
                    <dd className="text-2xl font-bold text-brand-600">${cartTotal.toFixed(2)}</dd>
                  </div>
                </dl>
              </div>

              {/* Checkout Button: routes to /checkout */}
              <div className="mt-8">
                <button onClick={() => navigate('/checkout')} className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                  Checkout <ArrowRight size={18} />
                </button>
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

*Note: For the sake of brevity, I have omitted `CheckoutPage.jsx`, `LoginPage.jsx`, `Navbar.jsx`, `Footer.jsx`, and `ProductDetailsPage.jsx` as they follow the exact same logic and React patterns (using Tailwind classes, importing Icons, mapping arrays, and using React Router hooks `Link` and `useNavigate`).*
