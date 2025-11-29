'use client';

import { useState } from 'react';

interface Location {
  lat: number;
  lng: number;
  name: string;
  address?: string;
  type?: 'dealer' | 'car' | 'user';
}

interface InteractiveMapProps {
  locations?: Location[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  showUserLocation?: boolean;
  onLocationSelect?: (location: Location) => void;
}

export default function InteractiveMap({
  locations = [],
  center = [5.5483, 95.3238], // Banda Aceh coordinates
  zoom = 13,
  height = '400px',
  showUserLocation = true,
  onLocationSelect,
}: InteractiveMapProps) {
  const [userLocation, setUserLocation] = useState<Location | null>(null);

  // Default dealer locations in Banda Aceh
  const defaultLocations: Location[] = [
    {
      lat: 5.5483,
      lng: 95.3238,
      name: 'Nanggroe Mobil - Utama',
      address: 'Banda Aceh, Aceh, Indonesia',
      type: 'dealer',
    },
    {
      lat: 5.5600,
      lng: 95.3170,
      name: 'Nanggroe Mobil - Syiah Kuala',
      address: 'Syiah Kuala, Banda Aceh',
      type: 'dealer',
    },
  ];

  const allLocations = [...defaultLocations, ...locations];

  // Open Google Maps for directions
  const openDirections = (location: Location) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`;
    window.open(url, '_blank');
  };

  // Open Google Maps search
  const openMapSearch = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${center[0]},${center[1]}`;
    window.open(url, '_blank');
  };

  return (
    <div className="relative">
      {/* Static Map Preview */}
      <div 
        className="rounded-lg overflow-hidden border border-gray-200 bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-center p-8">
          {/* Map Icon */}
          <div className="mb-6">
            <div className="w-24 h-24 mx-auto bg-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Lokasi Nanggroe Mobil</h3>
          <p className="text-gray-600 mb-4">Banda Aceh, Aceh, Indonesia</p>
          
          <div className="space-y-2">
            <button
              onClick={openMapSearch}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Buka di Google Maps
            </button>
          </div>
        </div>
      </div>
      
      {/* Location Cards */}
      <div className="mt-4 space-y-2">
        {allLocations.map((location, index) => (
          <div 
            key={index}
            className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{location.name}</h3>
                {location.address && (
                  <p className="text-sm text-gray-600 mt-1">{location.address}</p>
                )}
                <div className="mt-2 text-xs text-gray-500">
                  Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openDirections(location)}
                  className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition"
                >
                  Petunjuk Arah
                </button>
                {onLocationSelect && (
                  <button
                    onClick={() => onLocationSelect(location)}
                    className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition"
                  >
                    Pilih
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Map Legend */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-lg text-xs">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span>Dealer</span>
        </div>
        {showUserLocation && (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Lokasi Anda</span>
          </div>
        )}
      </div>
    </div>
  );
}
