'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Check, AlertCircle, Star, Gauge, Fuel, Calendar } from 'lucide-react';
import { getAllCars } from '@/lib/data-service';
import { InventoryCar } from '@/lib/data-service';
import { formatPrice, formatNumber } from '@/lib/formatting';

interface ComparisonItem {
  car: InventoryCar;
  selected: boolean;
}

export default function CarComparison() {
  const [cars, setCars] = useState<InventoryCar[]>([]);
  const [comparison, setComparison] = useState<ComparisonItem[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    const allCars = getAllCars();
    setCars(allCars);
    
    // Load comparison from localStorage
    const savedComparison = localStorage.getItem('car-comparison');
    if (savedComparison) {
      const parsed = JSON.parse(savedComparison);
      const comparisonItems = parsed.map((carId: string) => {
        const car = allCars.find(c => c.id === carId);
        return car ? { car, selected: true } : null;
      }).filter(Boolean) as ComparisonItem[];
      
      setComparison(comparisonItems);
      if (comparisonItems.length > 0) {
        setShowComparison(true);
      }
    }
  }, []);

  const addToComparison = (car: InventoryCar) => {
    if (comparison.length >= 3) {
      alert('Maksimal 3 mobil untuk perbandingan');
      return;
    }

    if (comparison.some(item => item.car.id === car.id)) {
      return;
    }

    const newComparison = [...comparison, { car, selected: true }];
    setComparison(newComparison);
    setShowComparison(true);
    
    // Save to localStorage
    localStorage.setItem('car-comparison', JSON.stringify(newComparison.map(item => item.car.id)));
  };

  const removeFromComparison = (carId: string) => {
    const newComparison = comparison.filter(item => item.car.id !== carId);
    setComparison(newComparison);
    
    if (newComparison.length === 0) {
      setShowComparison(false);
    }
    
    // Update localStorage
    localStorage.setItem('car-comparison', JSON.stringify(newComparison.map(item => item.car.id)));
  };

  const clearComparison = () => {
    setComparison([]);
    setShowComparison(false);
    localStorage.removeItem('car-comparison');
  };

  const getComparisonData = () => {
    if (comparison.length === 0) return null;

    return {
      specs: {
        'Brand': comparison.map(item => item.car.brand),
        'Model': comparison.map(item => item.car.model),
        'Tahun': comparison.map(item => item.car.year),
        'Harga': comparison.map(item => formatPrice(item.car.priceOtr)),
        'Kilometer': comparison.map(item => `${formatNumber(item.car.mileageKm || 0)} km`),
        'Kondisi': comparison.map(item => item.car.condition),
        'Transmisi': comparison.map(item => item.car.transmission),
        'Bahan Bakar': comparison.map(item => item.car.fuelType),
        'Lokasi': comparison.map(item => item.car.location),
      },
      features: comparison.map(item => [
        item.car.isFeatured ? 'Featured' : 'Standard',
        'Inspeksi 175 Titik',
        'Garansi 1 Tahun',
        'Free Test Drive',
      ]),
    };
  };

  const comparisonData = getComparisonData();

  if (!showComparison) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada mobil untuk dibandingkan</h3>
          <p className="text-gray-600 mb-6">Pilih mobil dari katalog untuk mulai membandingkan</p>
          <a
            href="/cars"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Jelajahi Mobil
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Perbandingan Mobil</h1>
          <p className="text-gray-600 mt-1">Bandingkan hingga 3 mobil side-by-side</p>
        </div>
        <button
          onClick={clearComparison}
          className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
        >
          Hapus Semua
        </button>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Cars Header */}
        <div className="grid grid-cols-4 border-b border-gray-200">
          <div className="p-4 font-semibold text-gray-900">Spesifikasi</div>
          {comparison.map((item, index) => (
            <div key={item.car.id} className="p-4 border-l border-gray-200">
              <div className="relative">
                <button
                  onClick={() => removeFromComparison(item.car.id)}
                  className="absolute top-0 right-0 p-1 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="pr-8">
                  <img
                    src={item.car.thumbnail}
                    alt={`${item.car.brand} ${item.car.model}`}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-semibold text-gray-900">{item.car.brand} {item.car.model}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.car.year}</p>
                  <p className="text-lg font-bold text-blue-600">{formatPrice(item.car.priceOtr)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Specifications */}
        {comparisonData && Object.entries(comparisonData.specs).map(([key, values]) => (
          <div key={key} className="grid grid-cols-4 border-b border-gray-200">
            <div className="p-4 font-medium text-gray-700 bg-gray-50">{key}</div>
            {values.map((value, index) => (
              <div key={index} className="p-4 border-l border-gray-200 text-gray-900">
                {value}
              </div>
            ))}
          </div>
        ))}

        {/* Features */}
        <div className="grid grid-cols-4 border-b border-gray-200">
          <div className="p-4 font-medium text-gray-700 bg-gray-50">Fitur Utama</div>
          {comparison.map((item, index) => (
            <div key={item.car.id} className="p-4 border-l border-gray-200">
              <div className="space-y-2">
                {comparisonData?.features[index].map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-4">
          <div className="p-4 font-medium text-gray-700 bg-gray-50">Aksi</div>
          {comparison.map((item, index) => (
            <div key={item.car.id} className="p-4 border-l border-gray-200">
              <div className="space-y-2">
                <a
                  href={`/cars/${item.car.slug}`}
                  className="block w-full px-4 py-2 bg-blue-600 text-white text-center font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Lihat Detail
                </a>
                <button
                  onClick={() => {
                    const message = `Halo Admin, saya mau bandingkan mobil: ${comparison.map(c => `${c.car.brand} ${c.car.model}`).join(' vs ')}. Bisa info lebih lanjut?`;
                    const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6282174996877'}?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, '_blank');
                  }}
                  className="block w-full px-4 py-2 border border-gray-300 text-gray-700 text-center font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Konsultasi
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add More Cars */}
      {comparison.length < 3 && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-blue-900">Tambah Mobil untuk Perbandingan</h3>
              <p className="text-blue-700 text-sm mt-1">
                Anda bisa menambahkan {3 - comparison.length} mobil lagi
              </p>
            </div>
            <a
              href="/cars"
              className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Tambah Mobil
            </a>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Rekomendasi</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Check className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-green-900">Harga Terbaik</h3>
            </div>
            <p className="text-green-700 text-sm">
              {comparison.length > 0 && 
                `${comparison.reduce((best, item) => 
                  item.car.priceOtr < best.car.priceOtr ? item : best
                ).car.brand} ${comparison.reduce((best, item) => 
                  item.car.priceOtr < best.car.priceOtr ? item : best
                ).car.model} memiliki harga paling kompetitif`
              }
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-blue-900">Kilometer Terendah</h3>
            </div>
            <p className="text-blue-700 text-sm">
              {comparison.length > 0 && 
                `${comparison.reduce((best, item) => 
                  (item.car.mileageKm || 0) < (best.car.mileageKm || 0) ? item : best
                ).car.brand} ${comparison.reduce((best, item) => 
                  (item.car.mileageKm || 0) < (best.car.mileageKm || 0) ? item : best
                ).car.model} memiliki kilometer paling rendah`
              }
            </p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-purple-900">Tahun Terbaru</h3>
            </div>
            <p className="text-purple-700 text-sm">
              {comparison.length > 0 && 
                `${comparison.reduce((best, item) => 
                  item.car.year > best.car.year ? item : best
                ).car.brand} ${comparison.reduce((best, item) => 
                  item.car.year > best.car.year ? item : best
                ).car.model} adalah mobil paling baru`
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Hook for car comparison
export function useCarComparison() {
  const [comparison, setComparison] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('car-comparison');
    if (saved) {
      setComparison(JSON.parse(saved));
    }
  }, []);

  const addToComparison = (carId: string) => {
    if (comparison.length >= 3) return false;
    if (comparison.includes(carId)) return false;

    const newComparison = [...comparison, carId];
    setComparison(newComparison);
    localStorage.setItem('car-comparison', JSON.stringify(newComparison));
    return true;
  };

  const removeFromComparison = (carId: string) => {
    const newComparison = comparison.filter(id => id !== carId);
    setComparison(newComparison);
    localStorage.setItem('car-comparison', JSON.stringify(newComparison));
  };

  const isInComparison = (carId: string) => comparison.includes(carId);

  return {
    comparison,
    addToComparison,
    removeFromComparison,
    isInComparison,
    count: comparison.length,
  };
}
