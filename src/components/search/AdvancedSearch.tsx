'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, X, ChevronDown, MapPin, DollarSign, Calendar, Settings, Fuel } from 'lucide-react';
import { getAllCars } from '@/lib/data-service';
import { InventoryCar } from '@/lib/data-service';
import { formatPrice, formatNumber } from '@/lib/utils';

interface SearchFilters {
  query: string;
  brand: string;
  model: string;
  yearMin: string;
  yearMax: string;
  priceMin: string;
  priceMax: string;
  mileageMax: string;
  condition: string;
  transmission: string;
  fuelType: string;
  location: string;
  radius: string;
  sortBy: string;
}

const defaultFilters: SearchFilters = {
  query: '',
  brand: '',
  model: '',
  yearMin: '',
  yearMax: '',
  priceMin: '',
  priceMax: '',
  mileageMax: '',
  condition: '',
  transmission: '',
  fuelType: '',
  location: '',
  radius: '10',
  sortBy: 'relevance',
};

export default function AdvancedSearch() {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);
  const [results, setResults] = useState<InventoryCar[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [allCars, setAllCars] = useState<InventoryCar[]>([]);

  // Get unique values for filters
  const brands = [...new Set(allCars.map(car => car.brand))].sort();
  const models = filters.brand ? [...new Set(allCars.filter(car => car.brand === filters.brand).map(car => car.model))].sort() : [];
  const years = [...new Set(allCars.map(car => car.year))].sort((a, b) => b - a);
  const conditions = [...new Set(allCars.map(car => car.condition))];
  const transmissions = [...new Set(allCars.map(car => car.transmission))];
  const fuelTypes = [...new Set(allCars.map(car => car.fuelType))];
  const locations = [...new Set(allCars.map(car => car.location))].sort();

  useEffect(() => {
    const cars = getAllCars();
    setAllCars(cars);
    setResults(cars.slice(0, 12)); // Initial results
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let filtered = allCars;

    // Text search
    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter(car => 
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.description.toLowerCase().includes(query)
      );
    }

    // Brand filter
    if (filters.brand) {
      filtered = filtered.filter(car => car.brand === filters.brand);
    }

    // Model filter
    if (filters.model) {
      filtered = filtered.filter(car => car.model === filters.model);
    }

    // Year range
    if (filters.yearMin) {
      filtered = filtered.filter(car => car.year >= parseInt(filters.yearMin));
    }
    if (filters.yearMax) {
      filtered = filtered.filter(car => car.year <= parseInt(filters.yearMax));
    }

    // Price range
    if (filters.priceMin) {
      filtered = filtered.filter(car => car.priceOtr >= parseInt(filters.priceMin.replace(/\D/g, '')));
    }
    if (filters.priceMax) {
      filtered = filtered.filter(car => car.priceOtr <= parseInt(filters.priceMax.replace(/\D/g, '')));
    }

    // Mileage filter
    if (filters.mileageMax) {
      filtered = filtered.filter(car => (car.mileageKm || 0) <= parseInt(filters.mileageMax.replace(/\D/g, '')));
    }

    // Condition filter
    if (filters.condition) {
      filtered = filtered.filter(car => car.condition.toLowerCase() === filters.condition.toLowerCase());
    }

    // Transmission filter
    if (filters.transmission) {
      filtered = filtered.filter(car => car.transmission.toLowerCase() === filters.transmission.toLowerCase());
    }

    // Fuel type filter
    if (filters.fuelType) {
      filtered = filtered.filter(car => car.fuelType.toLowerCase() === filters.fuelType.toLowerCase());
    }

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(car => (car.location || '').toLowerCase().includes(filters.location.toLowerCase()));
    }

    // Sort results
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.priceOtr - b.priceOtr);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.priceOtr - a.priceOtr);
        break;
      case 'year-new':
        filtered.sort((a, b) => b.year - a.year);
        break;
      case 'year-old':
        filtered.sort((a, b) => a.year - b.year);
        break;
      case 'mileage-low':
        filtered.sort((a, b) => (a.mileageKm || 0) - (b.mileageKm || 0));
        break;
      case 'relevance':
      default:
        // Keep original order or apply relevance logic
        break;
    }

    setResults(filtered);
    setLoading(false);
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setResults(allCars.slice(0, 12));
  };

  const updateFilter = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Main Search Input */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari merek, model, atau kata kunci..."
                value={filters.query}
                onChange={(e) => updateFilter('query', e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Search & Filter Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              {loading ? 'Mencari...' : 'Cari Mobil'}
            </button>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filter
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
          <span>{results.length} mobil ditemukan</span>
          {Object.values(filters).filter(v => v && v !== defaultFilters.query && v !== defaultFilters.radius && v !== defaultFilters.sortBy).length > 0 && (
            <button
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Hapus filter
            </button>
          )}
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Brand & Model */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Merek</label>
              <select
                value={filters.brand}
                onChange={(e) => updateFilter('brand', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Merek</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
              <select
                value={filters.model}
                onChange={(e) => updateFilter('model', e.target.value)}
                disabled={!filters.brand}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              >
                <option value="">Semua Model</option>
                {models.map(model => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
            </div>

            {/* Year Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tahun</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Dari"
                  value={filters.yearMin}
                  onChange={(e) => updateFilter('yearMin', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Sampai"
                  value={filters.yearMax}
                  onChange={(e) => updateFilter('yearMax', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Harga (Rp)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Minimal"
                  value={filters.priceMin}
                  onChange={(e) => updateFilter('priceMin', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Maksimal"
                  value={filters.priceMax}
                  onChange={(e) => updateFilter('priceMax', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Mileage */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kilometer Maksimal</label>
              <input
                type="text"
                placeholder="Contoh: 50000"
                value={filters.mileageMax}
                onChange={(e) => updateFilter('mileageMax', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Urutkan</label>
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="relevance">Relevansi</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
                <option value="year-new">Tahun Terbaru</option>
                <option value="year-old">Tahun Terlama</option>
                <option value="mileage-low">Kilometer Terendah</option>
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kondisi</label>
              <select
                value={filters.condition}
                onChange={(e) => updateFilter('condition', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Kondisi</option>
                {conditions.map(condition => (
                  <option key={condition} value={condition}>{condition}</option>
                ))}
              </select>
            </div>

            {/* Transmission */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Transmisi</label>
              <select
                value={filters.transmission}
                onChange={(e) => updateFilter('transmission', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Transmisi</option>
                {transmissions.map(transmission => (
                  <option key={transmission} value={transmission}>{transmission}</option>
                ))}
              </select>
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bahan Bakar</label>
              <select
                value={filters.fuelType}
                onChange={(e) => updateFilter('fuelType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Bahan Bakar</option>
                {fuelTypes.map(fuelType => (
                  <option key={fuelType} value={fuelType}>{fuelType}</option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">Lokasi</label>
              <input
                type="text"
                placeholder="Cari berdasarkan kota atau provinsi..."
                value={filters.location}
                onChange={(e) => updateFilter('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="mt-6 flex gap-3 justify-end">
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Reset Filter
            </button>
            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Terapkan Filter
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Hasil Pencarian</h2>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada mobil ditemukan</h3>
            <p className="text-gray-600 mb-4">Coba ubah filter atau kata kunci pencarian Anda</p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Hapus Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((car) => (
              <div key={car.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-gray-100">
                  <img
                    src={car.thumbnail}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover"
                  />
                  {car.isFeatured && (
                    <span className="absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded-full bg-orange-500 text-white">
                      Featured
                    </span>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{car.brand} {car.model}</h3>
                  <p className="text-sm text-gray-600 mb-3">{car.year} • {car.condition} • {car.transmission}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl font-bold text-blue-600">{formatPrice(car.priceOtr)}</span>
                    <span className="text-sm text-gray-500">{formatNumber(car.mileageKm || 0)} km</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {car.location}
                  </div>
                  
                  <button className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                    Lihat Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
