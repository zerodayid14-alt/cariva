'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Hero Section Component
 * Full-width hero with gradient background, search bar, and trust stats
 * Features brand/model/budget search inputs
 */
export default function HeroSection() {
  const router = useRouter();
  const [searchData, setSearchData] = useState({
    brand: '',
    model: '',
    budget: '',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build search parameters
    const params = new URLSearchParams();
    
    if (searchData.brand.trim()) {
      params.set('search', searchData.brand.trim());
    }
    
    if (searchData.model.trim()) {
      params.set('search', params.get('search') ? 
        `${params.get('search')} ${searchData.model.trim()}` : 
        searchData.model.trim()
      );
    }
    
    if (searchData.budget) {
      if (searchData.budget === '300+') {
        params.set('minPrice', '300000000');
      } else if (searchData.budget === '500+') {
        params.set('minPrice', '500000000');
      } else {
        const [min, max] = searchData.budget.split('-');
        if (min && min !== '0') {
          params.set('minPrice', min + '000000');
        }
        if (max && max !== '+') {
          params.set('maxPrice', max + '000000');
        }
      }
    }
    
    // Navigate to cars page with search parameters
    const queryString = params.toString();
    router.push(`/cars${queryString ? '?' + queryString : ''}`);
  };

  const trustStats = [
    { label: 'Mobil Terverifikasi', value: '2,500+' },
    { label: 'Pelanggan Puas', value: '15,000+' },
    { label: 'Inspeksi 175 Titik', value: '100%' },
    { label: 'Garansi 1 Tahun', value: 'Terjamin' },
  ];

  return (
    <section className="relative w-full min-h-screen md:min-h-[600px] bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-[500px] md:min-h-[400px]">
          {/* Left Content */}
          <div className="flex flex-col justify-center text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Drive Your Dream,<br className="hidden sm:block" /> Trust CARIVA
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
              Platform terpercaya untuk membeli mobil dengan inspeksi menyeluruh, harga transparan, dan proses cepat.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Merek
                  </label>
                  <input
                    type="text"
                    placeholder="Toyota, Honda..."
                    value={searchData.brand}
                    onChange={(e) =>
                      setSearchData({ ...searchData, brand: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Model
                  </label>
                  <input
                    type="text"
                    placeholder="Avanza, Brio..."
                    value={searchData.model}
                    onChange={(e) =>
                      setSearchData({ ...searchData, model: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Budget
                  </label>
                  <select
                    value={searchData.budget}
                    onChange={(e) =>
                      setSearchData({ ...searchData, budget: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
                  >
                    <option value="">Pilih Budget</option>
                    <option value="0-100">Rp 0 - 100 Juta</option>
                    <option value="100-200">Rp 100 - 200 Juta</option>
                    <option value="200-300">Rp 200 - 300 Juta</option>
                    <option value="300+">Rp 300+ Juta</option>
                    <option value="500+">Rp 500+ Juta</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Search size={20} />
                    <span>Cari</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right Image */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Luxury Car"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 bg-white/95 backdrop-blur-md rounded-xl p-6 border border-gray-200 shadow-xl">
          {trustStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <p className="text-gray-700 text-sm md:text-base font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
