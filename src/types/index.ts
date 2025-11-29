// Type definitions for CARIVA

// Enums (matching Prisma)
export enum CarCondition {
  NEW = "NEW",
  USED = "USED",
}

export enum Transmission {
  MANUAL = "MANUAL",
  AUTOMATIC = "AUTOMATIC",
  CVT = "CVT",
  DCT = "DCT",
}

export enum FuelType {
  GASOLINE = "GASOLINE",
  DIESEL = "DIESEL",
  HYBRID = "HYBRID",
  ELECTRIC = "ELECTRIC",
}

export enum StockStatus {
  AVAILABLE = "AVAILABLE",
  RESERVED = "RESERVED",
  SOLD = "SOLD",
  INDENT = "INDENT",
}

export enum InquiryType {
  GENERAL = "GENERAL",
  TEST_DRIVE = "TEST_DRIVE",
  FINANCING = "FINANCING",
  SELL_CAR = "SELL_CAR",
}

export enum InquiryStatus {
  NEW = "NEW",
  CONTACTED = "CONTACTED",
  QUALIFIED = "QUALIFIED",
  CLOSED = "CLOSED",
}

export enum UserRole {
  ADMIN = "ADMIN",
  SALES = "SALES",
}

// Database Models
export interface Brand {
  id: number;
  name: string;
  logo?: string | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Car {
  id: number;
  brandId: number;
  brand?: Brand;
  model: string;
  variant?: string | null;
  year: number;
  price: number;
  condition: CarCondition;
  color?: string | null;
  slug: string;
  description?: string | null;
  thumbnail?: string | null;
  images: string[];
  engineCapacity?: number | null;
  power?: number | null;
  torque?: number | null;
  transmission: Transmission;
  fuelType: FuelType;
  seats?: number | null;
  doors?: number | null;
  mileage?: number | null;
  features: string[];
  city?: string | null;
  province?: string | null;
  stock: StockStatus;
  isFeatured: boolean;
  isPromoted: boolean;
  dpMinimum?: number | null;
  installmentEstimate?: number | null; // Changed from string to number for consistency
  views: number;
  reviews?: Review[];
  inquiries?: Inquiry[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: number;
  carId: number;
  car?: Car;
  name: string;
  email: string;
  rating: number;
  title: string;
  comment: string;
  isApproved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Inquiry {
  id: number;
  carId?: number | null;
  car?: Car | null;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: InquiryStatus;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Setting {
  id: number;
  key: string;
  value: string;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
  message?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

export interface CarsListResponse extends PaginatedResponse<Car> {}

export interface CarDetailResponse {
  car: Car;
  reviews?: ReviewStats;
  similarCars?: Car[];
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: Record<number, number>;
  reviews: Review[];
}

export interface CreditCalculationResponse {
  installment: number;
  totalInterest: number;
  totalPayment: number;
  monthlyPayment: number;
}

export interface AdminStatsResponse {
  totalCars: number;
  soldCars: number;
  totalInquiries: number;
  totalRevenue: number;
  trends: {
    cars: number;
    inquiries: number;
    revenue: number;
  };
  chartData: {
    monthly: Array<{ month: string; sales: number; revenue: number }>;
    topCars: Array<{ model: string; views: number; sales: number }>;
  };
}

// Filter Types
export interface CarFilters {
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  transmission?: Transmission[];
  fuelType?: FuelType[];
  condition?: CarCondition[];
  province?: string;
  city?: string;
  search?: string;
  page?: number;
  limit?: number;
  sort?: "price_asc" | "price_desc" | "year_desc" | "newest";
}

export interface CompareStore {
  cars: Car[];
  addCar: (car: Car) => void;
  removeCar: (carId: number) => void;
  clearAll: () => void;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface InquiryFormData {
  carId?: number;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ReviewFormData {
  rating: number;
  title: string;
  comment: string;
}

export interface SellCarFormData {
  name: string;
  email: string;
  phone: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  condition: CarCondition;
  description?: string;
  images?: File[];
}

export interface CarFormData {
  brand: number;
  model: string;
  variant?: string;
  year: number;
  price: number;
  condition: CarCondition;
  color?: string;
  engineCapacity?: number;
  power?: number;
  torque?: number;
  transmission: Transmission;
  fuelType: FuelType;
  seats?: number;
  doors?: number;
  mileage?: number;
  features: string[];
  province: string;
  city: string;
  stock: StockStatus;
  isFeatured: boolean;
  isPromoted: boolean;
  dpMinimum?: number;
  installmentEstimate?: number; // Changed from string to number for consistency
  description?: string;
  images: string[];
  thumbnail?: string;
}

// Session Types
export interface NextAuthSession {
  user: {
    id: number;
    name: string;
    email: string;
    role: UserRole;
  };
  expires: string;
}

export interface NextAuthCredentials {
  email: string;
  password: string;
}
