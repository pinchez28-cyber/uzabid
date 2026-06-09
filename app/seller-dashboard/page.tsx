'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import Navbar from '../../components/Navbar';

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
};

export default function SellerDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', price: '', category: '', image_url: ''
  });

  useEffect(() => {
    fetchMyProducts();
  }, []);

  async function fetchMyProducts() {
    const { data } = await supabase.from('products').select('*');
    if (data) setProducts(data);
  }

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('products').insert({
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      image_url: newProduct.image_url || null
    });
    if (!error) {
      alert('Product added!');
      setNewProduct({ name: '', description: '', price: '', category: '', image_url: '' });
      fetchMyProducts();
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    fetchMyProducts();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Seller Dashboard</h1>

        {/* Add Product Form */}
        <div className="bg-white p-8 rounded-3xl border mb-10">
          <h2 className="text-xl font-semibold mb-6">Add New Product</h2>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Product Name" className="border p-4 rounded-2xl" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
            <input type="number" placeholder="Price" className="border p-4 rounded-2xl" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
            <input type="text" placeholder="Category" className="border p-4 rounded-2xl" required value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} />
            <input type="text" placeholder="Image URL" className="border p-4 rounded-2xl" value={newProduct.image_url} onChange={e => setNewProduct({...newProduct, image_url: e.target.value})} />
            <textarea placeholder="Description" className="border p-4 rounded-2xl md:col-span-2" required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
            <button type="submit" className="md:col-span-2 bg-black text-white py-4 rounded-2xl">Add Product</button>
          </form>
        </div>

        {/* My Products */}
        <div>
          <h2 className="text-xl font-semibold mb-6">My Products</h2>
          {products.length === 0 ? (
            <p className="text-gray-500">No products yet.</p>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="bg-white border p-6 rounded-3xl flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-gray-500">${product.price} • {product.category}</p>
                  </div>
                  <button onClick={() => deleteProduct(product.id)} className="text-red-500 text-sm">Delete</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
