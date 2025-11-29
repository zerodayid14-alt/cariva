// Car Card Component

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { formatPrice, formatNumber } from '@/lib/utils';

interface CarCardProps {
  id: string; // JSON data uses string IDs
  slug: string;
  brand: string;
  model: string;
  year: number;
  thumbnail: string;
  photos?: string[];
  priceOtr: number;
  priceFormatted?: string;
  mileageKm: number;
  condition: string;
  transmission: string;
  fuelType: string;
  location: string;
  isFeatured?: boolean;
  isSold?: boolean;
  className?: string;
}

export default function CarCard({
  id,
  slug,
  brand,
  model,
  year,
  thumbnail,
  photos,
  priceOtr,
  priceFormatted,
  mileageKm,
  condition,
  transmission,
  fuelType,
  location,
  isFeatured = false,
  isSold = false,
  className = '',
}: CarCardProps) {
  const [comparisonCars, setComparisonCars] = useState<string[]>([]);
  const isInComparison = comparisonCars.includes(id);
  const priceLabel = priceFormatted || formatPrice(priceOtr);

  const handleComparisonToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInComparison) {
      setComparisonCars(prev => prev.filter(carId => carId !== id));
    } else {
      setComparisonCars(prev => [...prev, id]);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${className}`}>
      {/* Image */}
      <div className="relative h-48 bg-gray-100">
        <Image
          src={thumbnail}
          alt={`${brand} ${model}`}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxin/8A"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isFeatured && (
            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-500 text-white">
              Featured
            </span>
          )}
          {isSold && (
            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-500 text-white">
              Terjual
            </span>
          )}
        </div>

        {/* Comparison Button */}
        <button
          onClick={handleComparisonToggle}
          className={`absolute top-3 right-3 p-2 rounded-lg transition-colors ${
            isInComparison
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-white/90 text-gray-700 hover:bg-white'
          }`}
          title={isInComparison ? 'Hapus dari perbandingan' : 'Tambah ke perbandingan'}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-semibold text-gray-900 mb-1">{brand} {model}</h3>
        <p className="text-sm text-gray-600 mb-3">{year} • {condition} • {transmission}</p>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-blue-600">{priceLabel}</span>
          <span className="text-sm text-gray-500">{formatNumber(mileageKm)} km</span>
        </div>

        {/* Location */}
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {location}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/cars/${slug}`}
            className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-center"
          >
            Lihat Detail
          </Link>
          <button
            onClick={handleComparisonToggle}
            className={`px-4 py-2 font-medium rounded-lg transition-colors ${
              isInComparison
                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {isInComparison ? 'Bandingkan' : '+ Bandingkan'}
          </button>
        </div>
      </div>
    </div>
  );
}

interface CarMetaProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

function CarMeta({ icon, label, value }: CarMetaProps) {
  return (
    <div className="flex flex-col rounded-lg bg-slate-50 px-3 py-2">
      <span className="flex items-center gap-1 text-slate-400 uppercase tracking-wide text-[10px]">{icon} {label}</span>
      <span className="font-semibold text-slate-900 text-sm mt-1">{value}</span>
    </div>
  );
}
