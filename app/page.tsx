'use client';

import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string | null;
  sellers: { store_name: string } | null;
};

type AuctionItem = {
  id: number;
  name: string;
  currentBid: number;
  endTime: string;
};

export default function UzaBid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [auctions, setAuctions] = useState<AuctionItem[]>([
    { id: 1, name: "Vintage Watch", currentBid: 120, endTime: "2h 15m" },
    { id: 2, name: "Limited Edition Sneakers", currentBid: 85, endTime: "5h 40m" },
    { id: 3, name: "Original Painting", currentBid: 310, endTime: "1d 3h" },
  ]);

  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase.from('products').select(`*, sellers (store_name)`);
      if (data) setProducts(data);
    }
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 text-center">
        <h2 className="text-5xl font-bold tracking-tight">Buy & Sell with Ease,<br />From Local to Global</h2>
        <p className="mt-4 text-lg text-gray-600">Africa’s trusted marketplace for auctions, trading, and delivery</p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="/discover" className="px-8 py-3 bg-emerald-600 text-white rounded-2xl">Start Shopping</a>
          <a href="/seller-dashboard" className="px-8 py-3 border rounded-2xl">Start Selling</a>
        </div>
      </div>

      {/* Discover Products */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-semibold">Discover Products</h3>
          <a href="/discover" className="text-sm text-emerald-600">View all →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((product) => (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden border hover:shadow-md transition">
              <div className="h-52 bg-gray-100">
                <img src={product.image_url || 'https://picsum.photos/id/20/300/200'} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h4 className="font-semibold">{product.name}</h4>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-semibold text-lg">${product.price}</span>
                  <button 
                    onClick={() => addToCart({ id: product.id, name: product.name, price: product.price })}
                    className="text-sm bg-black text-white px-4 py-2 rounded-2xl"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Auctions */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-semibold">Live Auctions</h3>
          <a href="/auctions" className="text-sm text-emerald-600">View all →</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {auctions.map((auction) => (
            <div key={auction.id} className="bg-white border rounded-3xl p-6">
              <h4 className="font-semibold text-xl">{auction.name}</h4>
              <p className="text-3xl font-bold mt-3">${auction.currentBid}</p>
              <p className="text-sm text-gray-500 mt-1">Current bid • Ends in {auction.endTime}</p>
              <button className="mt-6 w-full py-3 bg-black text-white rounded-2xl hover:bg-gray-800">Place Bid (+$10)</button>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Teaser */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-white border rounded-3xl p-10 text-center">
          <h3 className="text-2xl font-semibold">Need reliable shipping?</h3>
          <p className="text-gray-600 mt-2">Connect with trusted local and international delivery partners.</p>
          <a href="/shipping" className="mt-6 inline-block px-8 py-3 bg-emerald-600 text-white rounded-2xl">Explore Shipping Partners</a>
        </div>
      </div>
    </div>
  );
}
