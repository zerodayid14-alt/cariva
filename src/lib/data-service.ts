import { formatPrice } from '@/lib/utils';
import { CACHE_CONFIG, CacheHelper, memoryCache } from '@/lib/cache';
import carData from '@/data/car_data.json';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1494976388535-d105d494faab?q=80&w=1000&auto=format&fit=crop';
const INVENTORY_RAW = carData.inventory as InventoryCarRaw[];

export type InventoryCarRaw = typeof carData.inventory[number];
export type TestimonialEntry = typeof carData.testimonials[number];
export type FinancingPartner = typeof carData.financing_data.partners[number];
export type FinancingPromo = typeof carData.financing_data.active_promos[number];

// Frontend interface for JSON data (string IDs)
export interface InventoryCar {
  id: string; // JSON data uses string IDs
  brand: string;
  model: string;
  year: number;
  priceOtr: number;
  priceFormatted: string;
  condition: string;
  transmission: string;
  fuelType: string;
  mileageKm: number | null;
  location?: string;
  city?: string;
  province?: string;
  stock: number;
  description: string;
  features: string[];
  photos: string[];
  slug: string;
  thumbnail: string;
  isFeatured: boolean;
  isPromoted: boolean;
  installmentEstimate?: number;
}

// Database interface (number IDs) - for when using Prisma
export interface DatabaseCar {
  id: number; // Database uses number IDs
  brandId: number;
  model: string;
  variant?: string | null;
  year: number;
  price: number;
  condition: string;
  color?: string | null;
  slug: string;
  description?: string | null;
  thumbnail?: string | null;
  images: string[];
  engineCapacity?: number | null;
  power?: number | null;
  torque?: number | null;
  transmission: string;
  fuelType: string;
  seats?: number | null;
  doors?: number | null;
  mileage?: number | null;
  features: string[];
  city?: string | null;
  province?: string | null;
  stock: string;
  isFeatured: boolean;
  isPromoted: boolean;
  dpMinimum?: number | null;
  installmentEstimate?: number | null;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export type InventorySort = 'price_asc' | 'price_desc' | 'year_desc' | 'newest';

export interface InventoryFilters {
  search?: string;
  brands?: string[];
  condition?: string[];
  transmission?: string[];
  fuelType?: string[];
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  page?: number;
  limit?: number;
  sort?: InventorySort;
}

function normalizeCar(car: InventoryCarRaw): InventoryCar {
  const slug = car.id.toLowerCase();
  const city = car.location?.split(',')[0]?.trim();
  const province = car.location?.split(',')[1]?.trim();
  const installmentEstimate = Math.round(car.price_otr / 60);

  return {
    id: car.id,
    brand: car.brand,
    model: car.model,
    year: car.year,
    priceOtr: car.price_otr,
    priceFormatted: formatPrice(car.price_otr), // Use consistent formatting
    condition: car.condition,
    transmission: car.transmission,
    fuelType: car.fuel_type,
    mileageKm: car.mileage_km,
    location: car.location,
    city,
    province,
    stock: car.stock,
    description: car.description,
    features: car.features,
    photos: car.photos || [],
    slug,
    thumbnail: car.photos?.[0] || PLACEHOLDER_IMAGE,
    isFeatured: car.condition.toLowerCase() === 'new',
    isPromoted: car.stock <= 2,
    installmentEstimate,
  };
}

function applyFilters(cars: InventoryCar[], filters: InventoryFilters): InventoryCar[] {
  let filtered = [...cars];

  if (filters.brands?.length) {
    const brandSet = new Set(filters.brands.map((b) => b.toLowerCase()));
    filtered = filtered.filter((car) => brandSet.has(car.brand.toLowerCase()));
  }

  if (filters.condition?.length) {
    const conditionSet = new Set(filters.condition.map((c) => c.toLowerCase()));
    filtered = filtered.filter((car) => conditionSet.has(car.condition.toLowerCase()));
  }

  if (filters.transmission?.length) {
    const transmissionSet = new Set(filters.transmission.map((t) => t.toLowerCase()));
    filtered = filtered.filter((car) => transmissionSet.has(car.transmission.toLowerCase()));
  }

  if (filters.fuelType?.length) {
    const fuelSet = new Set(filters.fuelType.map((f) => f.toLowerCase()));
    filtered = filtered.filter((car) => fuelSet.has(car.fuelType.toLowerCase()));
  }

  if (filters.search) {
    const term = filters.search.toLowerCase();
    filtered = filtered.filter((car) =>
      car.model.toLowerCase().includes(term) ||
      car.brand.toLowerCase().includes(term) ||
      car.description.toLowerCase().includes(term)
    );
  }

  if (typeof filters.minPrice === 'number') {
    filtered = filtered.filter((car) => car.priceOtr >= (filters.minPrice as number));
  }

  if (typeof filters.maxPrice === 'number') {
    filtered = filtered.filter((car) => car.priceOtr <= (filters.maxPrice as number));
  }

  if (typeof filters.minYear === 'number') {
    filtered = filtered.filter((car) => car.year >= (filters.minYear as number));
  }

  if (typeof filters.maxYear === 'number') {
    filtered = filtered.filter((car) => car.year <= (filters.maxYear as number));
  }

  if (filters.sort) {
    filtered.sort((a, b) => {
      switch (filters.sort) {
        case 'price_asc':
          return a.priceOtr - b.priceOtr;
        case 'price_desc':
          return b.priceOtr - a.priceOtr;
        case 'year_desc':
          return b.year - a.year;
        default:
          return 0;
      }
    });
  }

  return filtered;
}

export function getInventory(filters: InventoryFilters = {}) {
  const page = filters.page && filters.page > 0 ? filters.page : 1;
  const limit = filters.limit && filters.limit > 0 ? filters.limit : 12;

  const cars = INVENTORY_RAW.map((car) => normalizeCar(car));
  const filtered = applyFilters(cars, filters);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return {
    data,
    total,
    totalPages,
    page,
    limit,
  };
}

export function getAllCars(): InventoryCar[] {
  const cacheKey = CacheHelper.generateKey('all-cars');
  const cached = memoryCache.get(cacheKey);
  
  if (cached) {
    return cached;
  }
  
  const cars = INVENTORY_RAW.map(normalizeCar);
  memoryCache.set(cacheKey, cars, CACHE_CONFIG.CAR_INVENTORY.revalidate * 1000);
  
  return cars;
}

export function getCarBySlug(slug: string): InventoryCar | undefined {
  return getAllCars().find((car) => car.slug === slug.toLowerCase());
}

export function getTestimonials(): TestimonialEntry[] {
  return carData.testimonials;
}

export function getFinancingData() {
  return {
    partners: carData.financing_data.partners,
    activePromos: carData.financing_data.active_promos,
  };
}
