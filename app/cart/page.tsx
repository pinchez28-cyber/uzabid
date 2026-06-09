'use client';

import React, { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key, useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';

// Local fallback useCart hook to avoid missing external CartContext module
function useCart() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart');
      if (raw) setCart(JSON.parse(raw));
    } catch {
      setCart([]);
    }
  }, []);

  const removeFromCart = (index: number | null | undefined) => {
    if (index == null) return;
    setCart(prev => {
      const next = prev.slice();
      next.splice(Number(index), 1);
      try { localStorage.setItem('cart', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return { cart, removeFromCart };
}

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const subtotal = cart.reduce((sum: any, item: { price: any; }) => sum + item.price, 0);
  const platformFee = Math.round(subtotal * 0.05);
  const total = subtotal + platformFee;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight mb-8">Your Cart</h1>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, index: number) => (
  <div key={index} className="bg-white border p-6 rounded-3xl flex justify-between items-center">
    <div>
      <p className="font-semibold">{item.name}</p>
      <p className="text-sm text-gray-500">${item.price}</p>
    </div>
    <button onClick={() => removeFromCart(index)} className="text-red-500 text-sm">Remove</button>
  </div>
))}

            <div className="bg-white border p-6 rounded-3xl mt-6">
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee (5%)</span>
                  <span>${platformFee}</span>
                </div>
                <div className="flex justify-between font-semibold text-black pt-2 border-t">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <button className="mt-6 w-full py-4 bg-black text-white rounded-2xl text-lg">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
