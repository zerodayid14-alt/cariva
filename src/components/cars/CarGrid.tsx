// Car Grid Component - Simple Implementation

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatPrice, formatNumber } from '@/lib/formatting';
import { getInventory, InventoryFilters } from '@/lib/data-service';
import CarCard from './CarCard';

interface CarsResponse {
  success: boolean;
  data: any[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export default function CarGrid() {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<any>(null);

  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true);
        setError(null);
        
        // Direct data service call
        const result = getInventory({ page: 1, limit: 12 });
        
        setCars(result.data);
        setPagination({
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
        });
      } catch (err) {
        console.error('Error loading cars:', err);
        setError('Gagal memuat data mobil');
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 animate-pulse">
            <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
        <h3 className="text-xl font-semibold text-red-900 mb-2">⚠️ Error</h3>
        <p className="text-red-700">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Refresh
        </button>
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="bg-white border border-dashed border-gray-200 rounded-xl p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">🚗 Belum Ada Mobil</h3>
        <p className="text-gray-600">Belum ada mobil yang tersedia saat ini.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {cars.map((car) => (
          <CarCard
            key={car.id}
            id={car.id}
            slug={car.slug || car.id.toLowerCase()}
            brand={car.brand}
            model={car.model}
            year={car.year}
            thumbnail={car.thumbnail || car.photos?.[0] || 'https://images.unsplash.com/photo-1494976388535-d105d494faab?q=80&w=1000&auto=format&fit=crop'}
            photos={car.photos}
            priceOtr={car.priceOtr}
            priceFormatted={car.priceFormatted}
            mileageKm={car.mileageKm}
            condition={car.condition}
            transmission={car.transmission}
            fuelType={car.fuelType}
            location={car.location}
            isFeatured={car.isFeatured}
            isSold={car.stock <= 0}
          />
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            disabled={pagination.page === 1}
            className="px-3 py-1 rounded-lg border border-gray-200 text-sm disabled:opacity-50"
          >
            Sebelumnya
          </button>
          <span className="text-sm text-gray-500">
            Halaman {pagination.page} dari {pagination.totalPages}
          </span>
          <button
            disabled={pagination.page === pagination.totalPages}
            className="px-3 py-1 rounded-lg border border-gray-200 text-sm disabled:opacity-50"
          >
            Selanjutnya
          </button>
        </div>
      )}
    </div>
  );
}
