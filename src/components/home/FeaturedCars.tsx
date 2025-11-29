// Featured Cars Component - Stable Implementation

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatPrice, formatNumber } from '@/lib/utils';
import carData from '@/data/car_data.json';

export default function FeaturedCars() {
  const featuredCars = carData.inventory
    .slice(0, 6)
    .map((car) => ({
      ...car,
      slug: car.id.toLowerCase(),
      thumbnail: car.photos?.[0] || 'https://images.unsplash.com/photo-1494976388535-d105d494faab?q=80&w=1000&auto=format&fit=crop',
      priceOtr: car.price_otr,
      priceFormatted: car.price_formatted,
      mileageKm: car.mileage_km || 0,
      fuelType: car.fuel_type,
      isVerified: car.condition.toLowerCase() === 'new',
    }));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Mobil Pilihan Minggu Ini
        </h2>
        <p className="text-lg text-gray-600">
          Koleksi mobil terbaik yang telah melalui inspeksi 175 titik
        </p>
      </div>

      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {featuredCars.map((car) => (
          <Link key={car.id} href={`/cars/${car.slug}`}>
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1">
              {/* Image Container */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                <Image
                  src={car.thumbnail}
                  alt={`${car.brand} ${car.model}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  priority={car.id === 'CAR-001'} // Priority untuk first image
                />
                {car.isVerified && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <span className="text-xs font-semibold">✓ Verifikasi</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {car.model}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {car.year} • {car.brand}
                </p>

                {/* Features */}
                <div className="flex items-center gap-4 text-gray-600 text-sm mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-1">
                    <span>⚙️</span>
                    <span>{car.mileageKm ? formatNumber(car.mileageKm) + ' KM' : 'Baru'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>⚡</span>
                    <span>{car.transmission}</span>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Harga</p>
                    <p className="text-xl font-bold text-blue-600">
                      {car.priceFormatted}
                    </p>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                    Lihat Detail
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <Link 
          href="/cars" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
        >
          Lihat Semua Mobil →
        </Link>
      </div>
    </section>
  );
}
