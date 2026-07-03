import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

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
        <Link to="/" className="btn-primary mt-8">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-surface-50 min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-surface-900 mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10">
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-surface-200 overflow-hidden">
              <ul className="divide-y divide-surface-200">
                {cart.map((item) => (
                  <li key={item.id} className="flex py-6 px-6 sm:py-8 sm:px-8">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-surface-200 sm:h-32 sm:w-32">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex flex-1 flex-col sm:ml-6">
                      <div>
                        <div className="flex justify-between">
                          <h4 className="text-lg font-semibold text-surface-900">
                            <Link to={`/product/${item.id}`} className="hover:text-brand-600 transition-colors">
                              {item.name}
                            </Link>
                          </h4>
                          <p className="ml-4 text-lg font-bold text-surface-900">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="mt-1 text-sm text-surface-500">{item.category}</p>
                      </div>

                      <div className="mt-auto flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center rounded-lg border border-surface-200 bg-surface-50">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center text-surface-500 hover:text-surface-900 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="flex h-8 w-8 items-center justify-center font-medium text-surface-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center text-surface-500 hover:text-surface-900 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-1.5 font-medium text-red-500 hover:text-red-600 transition-colors"
                        >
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

          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-surface-200 p-6 sm:p-8 sticky top-24">
              <h2 className="text-lg font-semibold text-surface-900 mb-6">Order Summary</h2>
              
              <div className="flow-root">
                <dl className="-my-4 text-sm divide-y divide-surface-200">
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-surface-500">Subtotal</dt>
                    <dd className="font-medium text-surface-900">${cartTotal.toFixed(2)}</dd>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-surface-500">Shipping</dt>
                    <dd className="font-medium text-surface-900">Free</dd>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-surface-500">Tax</dt>
                    <dd className="font-medium text-surface-900">Calculated at checkout</dd>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <dt className="text-base font-bold text-surface-900">Order Total</dt>
                    <dd className="text-2xl font-bold text-brand-600">${cartTotal.toFixed(2)}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => navigate('/checkout')}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                >
                  Checkout <ArrowRight size={18} />
                </button>
              </div>
              
              <div className="mt-6 text-center text-sm text-surface-500">
                <p>
                  or{' '}
                  <Link to="/" className="font-medium text-brand-600 hover:text-brand-500 transition-colors">
                    Continue Shopping
                    <span aria-hidden="true"> &rarr;</span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
