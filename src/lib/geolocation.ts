// Geolocation utilities for location-based features

import { useState, useEffect } from 'react';

export interface UserLocation {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
}

export interface LocationSearchOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export class GeolocationService {
  private static instance: GeolocationService;
  private currentLocation: UserLocation | null = null;
  private watchId: number | null = null;
  private listeners: ((location: UserLocation | null) => void)[] = [];

  static getInstance(): GeolocationService {
    if (!GeolocationService.instance) {
      GeolocationService.instance = new GeolocationService();
    }
    return GeolocationService.instance;
  }

  // Check if geolocation is supported
  static isSupported(): boolean {
    return typeof navigator !== 'undefined' && 'geolocation' in navigator;
  }

  // Get current position once
  async getCurrentPosition(options: LocationSearchOptions = {}): Promise<UserLocation> {
    if (!GeolocationService.isSupported()) {
      throw new Error('Geolocation is not supported by this browser');
    }

    const {
      enableHighAccuracy = true,
      timeout = 10000,
      maximumAge = 300000, // 5 minutes
    } = options;

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location: UserLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          };

          this.currentLocation = location;
          this.notifyListeners(location);
          resolve(location);
        },
        (error) => {
          let errorMessage = 'Unknown geolocation error';
          
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied by user';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out';
              break;
          }

          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy,
          timeout,
          maximumAge,
        }
      );
    });
  }

  // Watch position changes
  watchPosition(options: LocationSearchOptions = {}): void {
    if (!GeolocationService.isSupported()) {
      console.warn('Geolocation is not supported');
      return;
    }

    if (this.watchId) {
      this.stopWatching();
    }

    const {
      enableHighAccuracy = true,
      timeout = 10000,
      maximumAge = 300000,
    } = options;

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const location: UserLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        };

        this.currentLocation = location;
        this.notifyListeners(location);
      },
      (error) => {
        console.warn('Geolocation watch error:', error);
      },
      {
        enableHighAccuracy,
        timeout,
        maximumAge,
      }
    );
  }

  // Stop watching position changes
  stopWatching(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }

  // Get cached current location
  getCurrentLocation(): UserLocation | null {
    return this.currentLocation;
  }

  // Add listener for location changes
  addListener(listener: (location: UserLocation | null) => void): void {
    this.listeners.push(listener);
  }

  // Remove listener
  removeListener(listener: (location: UserLocation | null) => void): void {
    const index = this.listeners.indexOf(listener);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  }

  // Notify all listeners
  private notifyListeners(location: UserLocation | null): void {
    this.listeners.forEach(listener => listener(location));
  }

  // Calculate distance between two points (Haversine formula)
  static calculateDistance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  // Calculate distance from user to a point
  async getDistanceFromUser(
    targetLat: number,
    targetLng: number
  ): Promise<number | null> {
    try {
      const userLocation = await this.getCurrentPosition();
      return GeolocationService.calculateDistance(
        userLocation.lat,
        userLocation.lng,
        targetLat,
        targetLng
      );
    } catch (error) {
      console.warn('Could not get user location for distance calculation:', error);
      return null;
    }
  }

  // Get location name from coordinates (reverse geocoding)
  async reverseGeocode(lat: number, lng: number): Promise<string> {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      
      if (!response.ok) {
        throw new Error('Reverse geocoding failed');
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      // Extract meaningful location name
      const address = data.address;
      if (address) {
        const parts = [
          address.road,
          address.suburb,
          address.city || address.town || address.village,
          address.state,
          address.country,
        ].filter(Boolean);

        return parts.length > 0 ? parts.join(', ') : 'Unknown Location';
      }

      return data.display_name || 'Unknown Location';
    } catch (error) {
      console.warn('Reverse geocoding failed:', error);
      return 'Unknown Location';
    }
  }

  // Search for places near coordinates
  async searchNearby(
    lat: number,
    lng: number,
    query: string = 'car dealer',
    radius: number = 5000 // 5km
  ): Promise<any[]> {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&lat=${lat}&lon=${lng}&radius=${radius}&limit=10`
      );

      if (!response.ok) {
        throw new Error('Nearby search failed');
      }

      const data = await response.json();
      return data.map((item: any) => ({
        name: item.display_name,
        lat: parseFloat(item.lat),
        lng: parseFloat(item.lon),
        type: item.class,
        importance: item.importance,
      }));
    } catch (error) {
      console.warn('Nearby search failed:', error);
      return [];
    }
  }
}

// React hook for geolocation
export function useGeolocation(options?: LocationSearchOptions) {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getLocation = async () => {
    if (!GeolocationService.isSupported()) {
      setError('Geolocation is not supported');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const geoService = GeolocationService.getInstance();
      const userLocation = await geoService.getCurrentPosition(options);
      setLocation(userLocation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const watchLocation = (watchOptions?: LocationSearchOptions) => {
    if (!GeolocationService.isSupported()) {
      setError('Geolocation is not supported');
      return;
    }

    const geoService = GeolocationService.getInstance();
    
    // Add listener
    geoService.addListener((newLocation) => {
      setLocation(newLocation);
    });

    // Start watching
    geoService.watchPosition(watchOptions || options);

    // Return cleanup function
    return () => {
      geoService.stopWatching();
    };
  };

  return {
    location,
    loading,
    error,
    getLocation,
    watchLocation,
    isSupported: GeolocationService.isSupported(),
  };
}
