// Location service for real-time dealer and stock location management

import { useState, useEffect } from 'react';
import { GeolocationService } from './geolocation';

export interface DealerLocation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  hours: {
    [key: string]: string;
  };
  services: string[];
  stockCount: number;
  lastUpdated: Date;
}

export interface CarLocation {
  id: string;
  carId: string;
  dealerId: string;
  lat: number;
  lng: number;
  available: boolean;
  lastUpdated: Date;
}

export class LocationService {
  private static instance: LocationService;
  private dealers: Map<string, DealerLocation> = new Map();
  private carLocations: Map<string, CarLocation> = new Map();

  static getInstance(): LocationService {
    if (!LocationService.instance) {
      LocationService.instance = new LocationService();
    }
    return LocationService.instance;
  }

  constructor() {
    this.initializeDefaultDealers();
  }

  // Initialize default dealer locations in Banda Aceh
  private initializeDefaultDealers(): void {
    const defaultDealers: DealerLocation[] = [
      {
        id: 'dealer-utama',
        name: 'CARIVA Showroom - Utama',
        address: 'Jl. Teuku Nyak Arief, Banda Aceh',
        lat: 5.5483,
        lng: 95.3238,
        phone: '+62 821 7499 6877',
        email: 'zerodayid14@gmail.com',
        hours: {
          'Senin - Jumat': '09:00 - 18:00',
          'Sabtu': '09:00 - 17:00',
          'Minggu': '10:00 - 15:00',
        },
        services: ['Sales', 'Service', 'Test Drive', 'Trade-in'],
        stockCount: 15,
        lastUpdated: new Date(),
      },
      {
        id: 'dealer-syiah',
        name: 'CARIVA Showroom - Syiah Kuala',
        address: 'Jl. Syiah Kuala, Banda Aceh',
        lat: 5.5600,
        lng: 95.3170,
        phone: '+62 821 7499 6877',
        email: 'zerodayid14@gmail.com',
        hours: {
          'Senin - Jumat': '08:00 - 17:00',
          'Sabtu': '08:00 - 16:00',
          'Minggu': 'Tutup',
        },
        services: ['Sales', 'Service'],
        stockCount: 8,
        lastUpdated: new Date(),
      },
    ];

    defaultDealers.forEach(dealer => {
      this.dealers.set(dealer.id, dealer);
    });
  }

  // Get all dealers
  getAllDealers(): DealerLocation[] {
    return Array.from(this.dealers.values());
  }

  // Get dealer by ID
  getDealerById(id: string): DealerLocation | undefined {
    return this.dealers.get(id);
  }

  // Add or update dealer
  updateDealer(dealer: DealerLocation): void {
    dealer.lastUpdated = new Date();
    this.dealers.set(dealer.id, dealer);
  }

  // Get dealers near user location
  async getDealersNearUser(
    userLat: number,
    userLng: number,
    radiusKm: number = 10
  ): Promise<DealerLocation[]> {
    const dealers = this.getAllDealers();
    const nearbyDealers: DealerLocation[] = [];

    for (const dealer of dealers) {
      const distance = GeolocationService.calculateDistance(
        userLat,
        userLng,
        dealer.lat,
        dealer.lng
      );

      if (distance <= radiusKm) {
        nearbyDealers.push({
          ...dealer,
          // Add distance property for sorting
          ...{ distance } as any,
        });
      }
    }

    // Sort by distance
    return nearbyDealers.sort((a, b) => (a as any).distance - (b as any).distance);
  }

  // Get car locations by dealer
  getCarLocationsByDealer(dealerId: string): CarLocation[] {
    const carLocations: CarLocation[] = [];
    
    for (const [_, carLocation] of this.carLocations) {
      if (carLocation.dealerId === dealerId) {
        carLocations.push(carLocation);
      }
    }

    return carLocations;
  }

  // Add or update car location
  updateCarLocation(carLocation: CarLocation): void {
    carLocation.lastUpdated = new Date();
    this.carLocations.set(carLocation.id, carLocation);
  }

  // Get available cars near user
  async getAvailableCarsNearUser(
    userLat: number,
    userLng: number,
    radiusKm: number = 15
  ): Promise<CarLocation[]> {
    const availableCars: CarLocation[] = [];

    for (const [_, carLocation] of this.carLocations) {
      if (!carLocation.available) continue;

      const dealer = this.getDealerById(carLocation.dealerId);
      if (!dealer) continue;

      const distance = GeolocationService.calculateDistance(
        userLat,
        userLng,
        dealer.lat,
        dealer.lng
      );

      if (distance <= radiusKm) {
        availableCars.push({
          ...carLocation,
          // Add distance and dealer info
          ...{ distance, dealer } as any,
        });
      }
    }

    // Sort by distance
    return availableCars.sort((a, b) => (a as any).distance - (b as any).distance);
  }

  // Simulate real-time stock updates
  startRealTimeUpdates(): void {
    setInterval(() => {
      // Randomly update stock counts
      for (const [_, dealer] of this.dealers) {
        // Simulate stock changes
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        dealer.stockCount = Math.max(0, dealer.stockCount + change);
        dealer.lastUpdated = new Date();
      }

      // Notify listeners of changes
      this.notifyStockUpdate();
    }, 30000); // Update every 30 seconds
  }

  // Stock update listeners
  private stockListeners: ((dealers: DealerLocation[]) => void)[] = [];

  addStockListener(listener: (dealers: DealerLocation[]) => void): void {
    this.stockListeners.push(listener);
  }

  removeStockListener(listener: (dealers: DealerLocation[]) => void): void {
    const index = this.stockListeners.indexOf(listener);
    if (index > -1) {
      this.stockListeners.splice(index, 1);
    }
  }

  private notifyStockUpdate(): void {
    const dealers = this.getAllDealers();
    this.stockListeners.forEach(listener => listener(dealers));
  }

  // Get dealer with availability information
  getDealerWithAvailability(dealerId: string): (DealerLocation & { availableCars: CarLocation[] }) | undefined {
    const dealer = this.getDealerById(dealerId);
    if (!dealer) return undefined;

    const availableCars = this.getCarLocationsByDealer(dealerId).filter(car => car.available);

    return {
      ...dealer,
      availableCars,
    };
  }

  // Search dealers by service
  getDealersByService(service: string): DealerLocation[] {
    return this.getAllDealers().filter(dealer => 
      dealer.services.some(s => s.toLowerCase().includes(service.toLowerCase()))
    );
  }

  // Get operating status
  getDealerOperatingStatus(dealerId: string): 'open' | 'closed' | 'closing-soon' {
    const dealer = this.getDealerById(dealerId);
    if (!dealer) return 'closed';

    const now = new Date();
    const dayName = now.toLocaleDateString('id-ID', { weekday: 'long' });
    const currentTime = now.getHours() * 60 + now.getMinutes();

    for (const [days, hours] of Object.entries(dealer.hours)) {
      if (days.includes(dayName)) {
        const [open, close] = hours.split(' - ').map(time => {
          const [hour, minute] = time.split(':').map(Number);
          return hour * 60 + minute;
        });

        if (currentTime >= open && currentTime < close) {
          // Check if closing within 30 minutes
          if (close - currentTime <= 30) {
            return 'closing-soon';
          }
          return 'open';
        }
      }
    }

    return 'closed';
  }

  // Format distance for display
  static formatDistance(distanceKm: number): string {
    if (distanceKm < 1) {
      return `${Math.round(distanceKm * 1000)} m`;
    }
    return `${distanceKm.toFixed(1)} km`;
  }

  // Get estimated travel time (simplified)
  static getEstimatedTravelTime(distanceKm: number): string {
    // Average speed in city: 30 km/h
    const avgSpeed = 30;
    const minutes = Math.round((distanceKm / avgSpeed) * 60);
    
    if (minutes < 60) {
      return `${minutes} menit`;
    }
    
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (remainingMinutes === 0) {
      return `${hours} jam`;
    }
    
    return `${hours} jam ${remainingMinutes} menit`;
  }
}

// React hook for location service
export function useLocationService() {
  const [dealers, setDealers] = useState<DealerLocation[]>([]);
  const [nearbyDealers, setNearbyDealers] = useState<DealerLocation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const locationService = LocationService.getInstance();
    setDealers(locationService.getAllDealers());

    // Listen for stock updates
    locationService.addStockListener(setDealers);

    // Start real-time updates
    locationService.startRealTimeUpdates();

    return () => {
      locationService.removeStockListener(setDealers);
    };
  }, []);

  const findNearbyDealers = async (userLat: number, userLng: number, radiusKm: number = 10) => {
    setLoading(true);
    setError(null);

    try {
      const locationService = LocationService.getInstance();
      const nearby = await locationService.getDealersNearUser(userLat, userLng, radiusKm);
      setNearbyDealers(nearby);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to find nearby dealers');
    } finally {
      setLoading(false);
    }
  };

  const getDealerStatus = (dealerId: string) => {
    const locationService = LocationService.getInstance();
    return locationService.getDealerOperatingStatus(dealerId);
  };

  return {
    dealers,
    nearbyDealers,
    loading,
    error,
    findNearbyDealers,
    getDealerStatus,
    formatDistance: LocationService.formatDistance,
    getTravelTime: LocationService.getEstimatedTravelTime,
  };
}
