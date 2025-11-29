// Constants for CARIVA - no type dependencies

// Business Info
export const BUSINESS_NAME = 'Nanggroe Mobil';
export const BUSINESS_TAGLINE = 'Showroom Jual Beli Cash / Credit - Banda Aceh';
export const BUSINESS_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6282174996877';
export const BUSINESS_EMAIL = 'zerodayid14@gmail.com';
export const BUSINESS_ADDRESS = 'Jl. Banda Aceh, Banda Aceh';
export const BUSINESS_CITY = 'Banda Aceh';

// Pagination
export const ITEMS_PER_PAGE = 12;

// Car Features
export const FEATURES_LIST = [
  'Airbags', 'ABS', 'EBD', 'ESP', 'Traction Control', 'Cruise Control',
  'Parking Sensors', 'Rear Camera', '360 Camera', 'Blind Spot Monitor',
  'Lane Assist', 'Adaptive Cruise', 'Auto Emergency Braking', 'Apple CarPlay',
  'Android Auto', 'Bluetooth', 'USB', 'Wireless Charging', 'Sunroof',
  'Leather Seats', 'Heated Seats', 'Climate Control', 'Keyless Entry'
] as const;

// Color Palette
export const COLORS = {
  primary: '#3b82f6',
  primaryDark: '#2563eb',
  secondary: '#10b981',
  accent: '#f59e0b',
  gray: '#6b7280',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
};

// Car Brands
export const BRANDS = [
  'Toyota', 'Honda', 'Suzuki', 'Daihatsu', 'Mitsubishi', 'Nissan', 
  'Mazda', 'Hyundai', 'Kia', 'Mercedes-Benz', 'BMW', 'Audi', 'Volkswagen',
  'Isuzu', 'Wuling', 'BMW', 'Lexus', 'Jeep', 'Land Rover', 'Mini'
] as const;

export const BRAND_NAMES = Object.fromEntries(
  BRANDS.map(brand => [brand, brand])
) as Record<string, string>;

// Car Options
export const TRANSMISSION_OPTIONS = [
  { value: 'MANUAL', label: 'Manual' },
  { value: 'AUTOMATIC', label: 'Automatic' },
] as const;

export const FUEL_TYPE_OPTIONS = [
  { value: 'GASOLINE', label: 'Bensin' },
  { value: 'DIESEL', label: 'Diesel' },
  { value: 'HYBRID', label: 'Hybrid' },
  { value: 'ELECTRIC', label: 'Listrik' },
] as const;

export const CONDITION_OPTIONS = [
  { value: 'NEW', label: 'Baru' },
  { value: 'USED', label: 'Bekas' },
] as const;

// Location Data
export const PROVINCES = [
  'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Sumatera Selatan', 
  'Riau', 'Kepulauan Riau', 'Jambi', 'Bengkulu', 'Lampung',
  'DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 
  'DI Yogyakarta', 'Banten'
] as const;

export const CITIES_BY_PROVINCE = {
  'Aceh': ['Banda Aceh', 'Sabang', 'Langsa', 'Lhokseumawe'],
  'Sumatera Utara': ['Medan', 'Binjai', 'Tebing Tinggi', 'Tanjung Balai'],
  'DKI Jakarta': ['Jakarta Pusat', 'Jakarta Utara', 'Jakarta Barat', 'Jakarta Selatan', 'Jakarta Timur'],
  'Jawa Barat': ['Bandung', 'Bogor', 'Sukabumi', 'Cirebon', 'Bekasi', 'Depok'],
  'Jawa Tengah': ['Semarang', 'Surakarta', 'Tegal', 'Pekalongan', 'Salatiga'],
  'Jawa Timur': ['Surabaya', 'Malang', 'Kediri', 'Blitar', 'Madiun', 'Jember'],
} as const;

// Price Ranges
export const PRICE_RANGES = [
  { min: 0, max: 200_000_000, label: '< 200 Juta' },
  { min: 200_000_000, max: 400_000_000, label: '200 - 400 Juta' },
  { min: 400_000_000, max: 600_000_000, label: '400 - 600 Juta' },
  { min: 600_000_000, max: 1_000_000_000, label: '600 Juta - 1 Miliar' },
  { min: 1_000_000_000, max: Infinity, label: '> 1 Miliar' },
] as const;

// Year Ranges
export const YEAR_RANGES = [
  { min: 2020, max: 2025, label: '2020 - 2025' },
  { min: 2015, max: 2019, label: '2015 - 2019' },
  { min: 2010, max: 2014, label: '2010 - 2014' },
  { min: 2005, max: 2009, label: '2005 - 2009' },
  { min: 2000, max: 2004, label: '2000 - 2004' },
] as const;

// Contact Options
export const INQUIRY_TYPES = [
  { value: 'GENERAL', label: 'Informasi Umum' },
  { value: 'APPOINTMENT', label: 'Janji Temu' },
  { value: 'TEST_DRIVE', label: 'Test Drive' },
  { value: 'FINANCING', label: 'Informasi Kredit' },
  { value: 'SELL_CAR', label: 'Jual Mobil' },
] as const;

// Social Media
export const SOCIAL_MEDIA = {
  instagram: 'https://instagram.com/nanggroemobil',
  facebook: 'https://facebook.com/nanggroemobil',
  whatsapp: 'https://wa.me/6282174996877',
  youtube: 'https://youtube.com/@nanggroemobil',
} as const;

// API Configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
  timeout: 10000,
  retries: 3,
} as const;

// Pagination
export const PAGINATION = {
  defaultLimit: 12,
  maxLimit: 100,
} as const;

// Cache Configuration
export const CACHE_CONFIG = {
  staticData: 3600 * 24, // 24 hours
  carInventory: 3600, // 1 hour
  userData: 300, // 5 minutes
  apiResponse: 1800, // 30 minutes
} as const;

// Credit Tenor Options for Financing Calculator
export const CREDIT_TENOR_OPTIONS = [
  { value: 12, label: '12 Bulan (1 Tahun)' },
  { value: 24, label: '24 Bulan (2 Tahun)' },
  { value: 36, label: '36 Bulan (3 Tahun)' },
  { value: 48, label: '48 Bulan (4 Tahun)' },
  { value: 60, label: '60 Bulan (5 Tahun)' },
] as const;
