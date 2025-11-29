'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getInventory } from '@/lib/data-service';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Beli Mobil - CARIVA',
  description: 'Temukan mobil impian Anda dari koleksi pilihan kami',
};

export default function CarsPage() {
  const searchParams = useSearchParams();
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get search parameters
    const search = searchParams.get('search') || '';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';

    // Build filters
    const filters: any = { page: 1, limit: 12 };
    if (search) filters.search = search;
    if (minPrice) filters.minPrice = parseInt(minPrice);
    if (maxPrice) filters.maxPrice = parseInt(maxPrice);

    // Fetch cars
    try {
      const inventory = getInventory(filters);
      setCars(inventory.data);
    } catch (error) {
      console.error('Error fetching cars:', error);
      setCars([]);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  if (loading) {
    return (
      <div className="bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🚗 Katalog Mobil
          </h1>
          <p className="text-gray-600">
            Temukan mobil impian Anda dari {cars.length} mobil tersedia
          </p>
          {searchParams.toString() && (
            <p className="text-sm text-blue-600 mt-2">
              Filter aktif: {searchParams.toString()}
            </p>
          )}
        </div>

        {/* Cars Grid */}
        {cars.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">🚗 Tidak Ada Mobil</h3>
            <p className="text-gray-600">Tidak ada mobil yang sesuai dengan filter Anda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <div key={car.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                {/* Image */}
                <div className="relative h-48 bg-gray-100">
                  <img
                    src={car.thumbnail || car.photos?.[0] || 'https://images.unsplash.com/photo-1494976388535-d105d494faab?q=80&w=1000&auto=format&fit=crop'}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover"
                  />
                  {car.isFeatured && (
                    <div className="absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded-full bg-orange-500 text-white">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {car.brand} {car.model}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {car.year}
                  </p>

                  {/* Specs */}
                  <div className="flex items-center gap-4 text-gray-600 text-sm mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-1">
                      <span>⚙️</span>
                      <span>{car.mileageKm ? `${car.mileageKm.toLocaleString()} KM` : 'Baru'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>⚡</span>
                      <span>{car.transmission}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Harga</p>
                      <p className="text-xl font-bold text-blue-600">
                        {car.priceFormatted}
                      </p>
                    </div>
                    <a 
                      href={`/cars/${car.slug}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Lihat Detail
                    </a>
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