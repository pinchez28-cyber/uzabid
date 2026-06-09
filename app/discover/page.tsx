'use client';

import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { supabase } from '@/lib/supabase';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string | null;
  sellers: { store_name: string } | null;
};

export default function Discover() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase.from('products').select(`*, sellers (store_name)`);
      if (data) setProducts(data);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  if (loading) return <p className="p-10">Loading products...</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight mb-8">Discover Products</h1>

        {products.length === 0 ? (
          <p className="text-gray-500">No products available yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl overflow-hidden border hover:shadow-md transition">
                <div className="h-56 bg-gray-100">
                  <img 
                    src={product.image_url || 'https://picsum.photos/id/20/300/200'} 
                    alt={product.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl">{product.name}</h3>
                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">{product.description}</p>
                  <p className="text-xs text-emerald-600 mt-2">by {product.sellers?.store_name || 'Unknown'}</p>
                  
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-2xl font-semibold">${product.price}</span>
                    <button className="bg-black text-white px-5 py-2.5 rounded-2xl text-sm hover:bg-gray-800">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
