// Zod schemas for form validation

import { z } from 'zod';

// Enums (defined locally to avoid circular dependency)
export const CarCondition = {
  NEW: "NEW",
  USED: "USED",
} as const;

export const Transmission = {
  MANUAL: "MANUAL",
  AUTOMATIC: "AUTOMATIC",
} as const;

export const FuelType = {
  GASOLINE: "GASOLINE",
  DIESEL: "DIESEL",
  HYBRID: "HYBRID",
  ELECTRIC: "ELECTRIC",
} as const;

export const InquiryType = {
  GENERAL: "GENERAL",
  APPOINTMENT: "APPOINTMENT",
  TEST_DRIVE: "TEST_DRIVE",
  FINANCING: "FINANCING",
  SELL_CAR: "SELL_CAR",
} as const;

export const StockStatus = {
  AVAILABLE: "AVAILABLE",
  RESERVED: "RESERVED",
  SOLD: "SOLD",
} as const;

const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;

// Login Schema
export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter').max(100),
  email: z.string().email('Email tidak valid'),
  phone: z
    .string()
    .regex(phoneRegex, 'Nomor telepon harus format Indonesia (08 / +62)')
    .max(15, 'Nomor telepon maksimal 15 digit'),
  message: z.string().min(10, 'Pesan minimal 10 karakter').max(1000),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Inquiry Form Schema
export const inquiryFormSchema = z.object({
  carId: z.coerce.number().optional(),
  type: z.enum([InquiryType.GENERAL, InquiryType.TEST_DRIVE, InquiryType.FINANCING, InquiryType.SELL_CAR]),
  name: z.string().min(3, 'Nama minimal 3 karakter').max(100),
  email: z.string().email('Email tidak valid'),
  phone: z
    .string()
    .regex(phoneRegex, 'Nomor telepon harus format Indonesia (08 / +62)')
    .max(15, 'Nomor telepon maksimal 15 digit'),
  message: z.string().min(10, 'Pesan minimal 10 karakter').max(1000),
});

export type InquiryFormData = z.infer<typeof inquiryFormSchema>;

// Review Form Schema
export const reviewFormSchema = z.object({
  rating: z.number().int().min(1, 'Rating minimal 1').max(5, 'Rating maksimal 5'),
  title: z.string().min(5, 'Judul minimal 5 karakter').max(100),
  comment: z.string().min(10, 'Komentar minimal 10 karakter').max(1000),
  name: z.string().min(2, 'Nama minimal 2 karakter').max(50),
  email: z.string().email('Email tidak valid'),
  carId: z.coerce.number().int().positive('Car ID harus valid'),
});

export type ReviewFormData = z.infer<typeof reviewFormSchema>;

// Sell Car Form Schema
export const sellCarFormSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter').max(100),
  email: z.string().email('Email tidak valid'),
  phone: z
    .string()
    .regex(phoneRegex, 'Nomor telepon harus format Indonesia (08 / +62)')
    .max(15, 'Nomor telepon maksimal 15 digit'),
  brand: z.string().min(1, 'Pilih merek'),
  model: z.string().min(2, 'Model minimal 2 karakter').max(100),
  year: z.coerce.number().int().min(1990).max(new Date().getFullYear()),
  mileage: z.coerce.number().int().min(0),
  condition: z.enum([CarCondition.NEW, CarCondition.USED]),
  description: z.string().max(1000).optional(),
});

export type SellCarFormData = z.infer<typeof sellCarFormSchema>;

// Car Form Schema (Admin)
export const carFormSchema = z.object({
  brand: z.coerce.number().int().positive('Pilih merek'),
  model: z.string().min(2, 'Model minimal 2 karakter').max(100),
  variant: z.string().max(100).optional(),
  year: z.coerce.number().int().min(1990).max(new Date().getFullYear() + 1),
  price: z.coerce.number().positive('Harga harus lebih dari 0'),
  condition: z.enum([CarCondition.NEW, CarCondition.USED]),
  color: z.string().max(50).optional(),
  engineCapacity: z.coerce.number().int().positive().optional().nullable(),
  power: z.coerce.number().int().positive().optional().nullable(),
  torque: z.coerce.number().int().positive().optional().nullable(),
  transmission: z.enum([Transmission.MANUAL, Transmission.AUTOMATIC]),
  fuelType: z.enum([FuelType.GASOLINE, FuelType.DIESEL, FuelType.HYBRID, FuelType.ELECTRIC]),
  seats: z.coerce.number().int().min(2).max(8).optional().nullable(),
  doors: z.coerce.number().int().min(2).max(5).optional().nullable(),
  mileage: z.coerce.number().int().min(0).optional().nullable(),
  features: z.array(z.string()).default([]),
  province: z.string().min(1, 'Pilih provinsi'),
  city: z.string().min(1, 'Pilih kota'),
  stock: z.enum([StockStatus.AVAILABLE, StockStatus.RESERVED, StockStatus.SOLD]),
  isFeatured: z.boolean().default(false),
  isPromoted: z.boolean().default(false),
  dpMinimum: z.coerce.number().min(0).optional().nullable(),
  installmentEstimate: z.coerce.number().min(0).optional().nullable(),
  description: z.string().max(5000).optional(),
  images: z.array(z.string()).min(1, 'Minimal 1 foto'),
  thumbnail: z.string().optional().nullable(),
});

export type CarFormData = z.infer<typeof carFormSchema>;

// Credit Calculator Schema
export const creditCalculatorSchema = z.object({
  price: z.coerce.number().positive('Harga harus lebih dari 0'),
  dp: z.coerce.number().min(0, 'DP tidak boleh negatif'),
  tenor: z.coerce.number().int().min(12).max(60),
});

export type CreditCalculatorData = z.infer<typeof creditCalculatorSchema>;

// Validate and provide custom error messages
export function validateSchema<T>(schema: z.ZodSchema, data: unknown): T | null {
  try {
    return schema.parse(data) as T;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.errors);
    }
    return null;
  }
}

export function getValidationErrors(schema: z.ZodSchema, data: unknown): Record<string, string> {
  try {
    schema.parse(data);
    return {};
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.errors.forEach((err) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      return errors;
    }
    return {};
  }
}
