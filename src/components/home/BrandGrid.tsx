'use client';

import Link from 'next/link';

interface Brand {
  id: string;
  name: string;
  logo: string;
  slug: string;
}

/**
 * Brand Grid Component
 * 12 brand logos in responsive grid layout
 * Each brand is clickable and links to brand-specific cars
 */
export default function BrandGrid() {
  const brands: Brand[] = [
    { id: '1', name: 'Toyota', logo: '🚗', slug: 'toyota' },
    { id: '2', name: 'Honda', logo: '🚙', slug: 'honda' },
    { id: '3', name: 'Daihatsu', logo: '🚗', slug: 'daihatsu' },
    { id: '4', name: 'Suzuki', logo: '🚙', slug: 'suzuki' },
    { id: '5', name: 'Mitsubishi', logo: '🚗', slug: 'mitsubishi' },
    { id: '6', name: 'Nissan', logo: '🚙', slug: 'nissan' },
    { id: '7', name: 'Hyundai', logo: '🚗', slug: 'hyundai' },
    { id: '8', name: 'Kia', logo: '🚙', slug: 'kia' },
    { id: '9', name: 'BMW', logo: '🚗', slug: 'bmw' },
    { id: '10', name: 'Mercedes', logo: '🚙', slug: 'mercedes' },
    { id: '11', name: 'Volkswagen', logo: '🚗', slug: 'volkswagen' },
    { id: '12', name: 'Ford', logo: '🚙', slug: 'ford' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Jelajahi Merek Favorit Anda
        </h2>
        <p className="text-lg text-gray-600">
          Koleksi lengkap dari berbagai merek mobil terpercaya
        </p>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={`/cars?brand=${brand.slug}`}
            className="group"
          >
            <div className="h-32 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center cursor-pointer transform hover:-translate-y-1 border border-gray-100 hover:border-blue-500 overflow-hidden">
              <div className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {brand.logo}
              </div>
              <p className="text-sm font-semibold text-gray-900 text-center px-2 group-hover:text-blue-600 transition-colors">
                {brand.name}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-12 text-center">
        <p className="text-gray-600 mb-4">
          Tidak menemukan merek yang Anda cari?
        </p>
        <Link
          href="/cars"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Lihat Semua Merek
        </Link>
      </div>
    </section>
  );
}
