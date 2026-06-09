'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';

type ShippingCompany = {
  id: number;
  name: string;
  type: 'International' | 'Local';
  deliveryTime: string;
  coverage: string;
  affiliateLink: string;
};

const shippingCompanies: ShippingCompany[] = [
  { id: 1, name: "DHL Express", type: "International", deliveryTime: "2-5 days", coverage: "Worldwide", affiliateLink: "#" },
  { id: 2, name: "FedEx", type: "International", deliveryTime: "3-7 days", coverage: "Worldwide", affiliateLink: "#" },
  { id: 3, name: "UPS", type: "International", deliveryTime: "3-6 days", coverage: "Worldwide", affiliateLink: "#" },
  { id: 4, name: "Sendy", type: "Local", deliveryTime: "Same day / Next day", coverage: "Kenya", affiliateLink: "#" },
  { id: 5, name: "Glovo", type: "Local", deliveryTime: "30-60 mins", coverage: "Kenya, Nigeria, Ghana", affiliateLink: "#" },
  { id: 6, name: "Jumia Logistics", type: "Local", deliveryTime: "1-3 days", coverage: "Kenya & East Africa", affiliateLink: "#" },
  { id: 7, name: "Aramex", type: "International", deliveryTime: "4-8 days", coverage: "Africa & Middle East", affiliateLink: "#" },
];

export default function Shipping() {
  const [filter, setFilter] = useState<'All' | 'International' | 'Local'>('All');

  const filteredCompanies = filter === 'All' 
    ? shippingCompanies 
    : shippingCompanies.filter(c => c.type === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight">Shipping Partners</h1>
          <p className="text-gray-600 mt-3 text-lg">
            Reliable delivery options for local and international shipping
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-10">
          {['All', 'International', 'Local'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-5 py-2 rounded-2xl text-sm border ${
                filter === f ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Shipping Companies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div key={company.id} className="bg-white border rounded-3xl p-6 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-xl">{company.name}</h3>
                  <span className={`text-xs px-3 py-1 rounded-full mt-2 inline-block ${
                    company.type === 'International' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {company.type}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2 text-sm text-gray-600">
                <p><span className="font-medium">Delivery Time:</span> {company.deliveryTime}</p>
                <p><span className="font-medium">Coverage:</span> {company.coverage}</p>
              </div>

              <a 
                href={company.affiliateLink} 
                target="_blank"
                className="mt-6 block text-center py-3 bg-black text-white rounded-2xl text-sm hover:bg-gray-800"
              >
                Get Quote / Sign Up
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          UzaBid earns a small commission when you use our partner links. This helps us keep the platform running.
        </div>
      </div>
    </div>
  );
}
