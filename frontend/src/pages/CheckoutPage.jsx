import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, Lock } from 'lucide-react';
import { API_URL } from '../config';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // If not logged in, redirect to login first
    if (!token) {
      navigate('/login');
      return;
    }

    setIsSubmitting(true);
    setOrderError(null);

    const orderPayload = {
      shippingAddress: {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zip: document.getElementById('zip').value,
      },
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalAmount: cartTotal,
      paymentMethod: 'Credit Card',
    };

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Send the JWT so the backend links this order to the logged-in user
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderPayload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to place order');
      }

      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-surface-900">Your cart is empty</h2>
        <Link to="/" className="mt-4 text-brand-600 hover:text-brand-500 font-medium">
          Start Shopping
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12">
        <div className="rounded-full bg-green-100 p-3 mb-6 text-green-600">
          <CheckCircle2 size={64} />
        </div>
        <h2 className="text-3xl font-extrabold text-surface-900 mb-2">Order Confirmed!</h2>
        <p className="text-surface-500 text-center max-w-md mb-8">
          Thank you{user ? `, ${user.name}` : ''}! We've received your order and will email you with shipping details soon.
        </p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface-50 min-h-screen py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-surface-900 mb-8">Checkout</h1>

        {/* Not logged in warning */}
        {!token && (
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
            <Lock size={16} className="shrink-0" />
            <span>
              You're checking out as a guest. <Link to="/login" className="font-semibold underline">Sign in</Link> to save your order history.
            </span>
          </div>
        )}

        {orderError && (
          <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
            {orderError}
          </div>
        )}

        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm ring-1 ring-surface-200">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-surface-900 mb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-surface-700">First Name</label>
                  <input type="text" id="firstName" name="firstName" required className="mt-1 input-field" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-surface-700">Last Name</label>
                  <input type="text" id="lastName" name="lastName" required className="mt-1 input-field" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-surface-700">Address</label>
                  <input type="text" id="address" name="address" required className="mt-1 input-field" />
                </div>
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-surface-700">City</label>
                  <input type="text" id="city" name="city" required className="mt-1 input-field" />
                </div>
                <div>
                  <label htmlFor="zip" className="block text-sm font-medium text-surface-700">ZIP / Postal Code</label>
                  <input type="text" id="zip" name="zip" required className="mt-1 input-field" />
                </div>
              </div>
            </div>

            <div className="border-t border-surface-200 pt-8">
              <h2 className="text-xl font-bold text-surface-900 mb-4">Payment Method</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <input type="radio" id="card" name="payment" defaultChecked className="h-4 w-4 text-brand-600 focus:ring-brand-600 border-surface-300" />
                  <label htmlFor="card" className="text-sm font-medium text-surface-900">Credit Card</label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-7">
                  <div className="sm:col-span-2">
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-surface-700">Card Number</label>
                    <input type="text" id="cardNumber" name="cardNumber" placeholder="0000 0000 0000 0000" className="mt-1 input-field" />
                  </div>
                  <div>
                    <label htmlFor="exp" className="block text-sm font-medium text-surface-700">Expiration Date</label>
                    <input type="text" id="exp" name="exp" placeholder="MM/YY" className="mt-1 input-field" />
                  </div>
                  <div>
                    <label htmlFor="cvc" className="block text-sm font-medium text-surface-700">CVC</label>
                    <input type="text" id="cvc" name="cvc" placeholder="123" className="mt-1 input-field" />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-surface-200 pt-8 flex items-center justify-between">
              <span className="text-xl font-bold text-surface-900">Total</span>
              <span className="text-2xl font-extrabold text-brand-600">${cartTotal.toFixed(2)}</span>
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-lg disabled:opacity-50">
              {isSubmitting ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
