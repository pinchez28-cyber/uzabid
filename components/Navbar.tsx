'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold tracking-tight">UzaBid</Link>
        
        <div className="flex gap-5 text-sm">
          <Link href="/discover" className="hover:text-emerald-600">Discover</Link>
          <Link href="/auctions" className="hover:text-emerald-600">Auctions</Link>
          <Link href="/shipping" className="hover:text-emerald-600">Shipping</Link>
          <Link href="/seller-dashboard" className="hover:text-emerald-600">Sell</Link>
        </div>

        <div className="flex gap-3 items-center">
          {user ? (
            <>
              <span className="text-sm text-gray-600 hidden md:block">{user.email}</span>
              <button onClick={handleSignOut} className="px-4 py-2 text-sm border rounded-2xl hover:bg-gray-50">Sign Out</button>
            </>
          ) : (
            <Link href="/auth" className="px-5 py-2 bg-black text-white rounded-2xl text-sm">Sign In</Link>
          )}

          <Link href="/cart" className="px-3 py-2 text-sm border rounded-2xl hover:bg-gray-50">🛒 Cart</Link>
          <Link href="/subscriptions" className="px-4 py-2 text-sm border rounded-2xl">Plans</Link>
          <Link href="/messages" className="px-4 py-2 text-sm border rounded-2xl">Messages</Link>
          <Link href="/dashboard" className="px-4 py-2 text-sm border rounded-2xl">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}
