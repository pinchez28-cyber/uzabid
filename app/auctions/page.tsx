'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';

type AuctionItem = {
  id: number;
  name: string;
  currentBid: number;
  endTime: string;
};

export default function Auctions() {
  const [auctions, setAuctions] = useState<AuctionItem[]>([
    { id: 1, name: "Vintage Watch", currentBid: 120, endTime: "2h 15m" },
    { id: 2, name: "Limited Edition Sneakers", currentBid: 85, endTime: "5h 40m" },
    { id: 3, name: "Original Painting", currentBid: 310, endTime: "1d 3h" },
    { id: 4, name: "Rare Sneakers", currentBid: 150, endTime: "4h 20m" },
  ]);

  const placeBid = (id: number) => {
    setAuctions(auctions.map(auction =>
      auction.id === id ? { ...auction, currentBid: auction.currentBid + 10 } : auction
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold tracking-tight mb-8">Live Auctions</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auctions.map((auction) => (
            <div key={auction.id} className="bg-white border rounded-3xl p-8">
              <h3 className="font-semibold text-2xl">{auction.name}</h3>
              <p className="text-4xl font-bold mt-4">${auction.currentBid}</p>
              <p className="text-sm text-gray-500 mt-1">Current bid • Ends in {auction.endTime}</p>
              <button 
                onClick={() => placeBid(auction.id)}
                className="mt-6 w-full py-3 bg-black text-white rounded-2xl hover:bg-gray-800"
              >
                Place Bid (+$10)
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
