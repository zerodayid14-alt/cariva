// Security utilities and best practices

export interface SecurityHeaders {
  'Content-Security-Policy': string;
  'X-Frame-Options': string;
  'X-Content-Type-Options': string;
  'Referrer-Policy': string;
  'Permissions-Policy': string;
  'Strict-Transport-Security': string;
  'X-XSS-Protection': string;
}

export class SecurityService {
  // Generate security headers
  static getSecurityHeaders(): SecurityHeaders {
    const isDev = process.env.NODE_ENV === 'development';
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cariva.id';

    return {
      'Content-Security-Policy': this.getContentSecurityPolicy(isDev, baseUrl),
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': this.getPermissionsPolicy(),
      'Strict-Transport-Security': isDev ? 'max-age=0' : 'max-age=31536000; includeSubDomains; preload',
      'X-XSS-Protection': '1; mode=block',
    };
  }

  // Content Security Policy
  private static getContentSecurityPolicy(isDev: boolean, baseUrl: string): string {
    const scriptSrc = isDev 
      ? `'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live`
      : `'self' 'unsafe-inline' https://vercel.live https://www.googletagmanager.com https://www.google-analytics.com`;

    const connectSrc = isDev
      ? `'self' ws://localhost:3000 ws://localhost:3001 https://api.openstreetmap.org https://nominatim.openstreetmap.org`
      : `'self' https://api.openstreetmap.org https://nominatim.openstreetmap.org https://www.google-analytics.com`;

    const imgSrc = `'self' data: blob: https:`;

    const styleSrc = `'self' 'unsafe-inline' https://fonts.googleapis.com`;

    const fontSrc = `'self' https://fonts.gstatic.com`;

    return [
      `default-src 'self'`,
      `script-src ${scriptSrc}`,
      `connect-src ${connectSrc}`,
      `img-src ${imgSrc}`,
      `style-src ${styleSrc}`,
      `font-src ${fontSrc}`,
      `frame-src 'none'`,
      `object-src 'none'`,
      `base-uri 'self'`,
      `form-action 'self'`,
      `manifest-src 'self'`,
      `worker-src 'self' blob:`,
    ].join('; ');
  }

  // Permissions Policy
  private static getPermissionsPolicy(): string {
    const permissions = [
      'geolocation=(self)',
      'camera=()',
      'microphone=()',
      'payment=()',
      'usb=()',
      'magnetometer=()',
      'gyroscope=()',
      'accelerometer=()',
      'ambient-light-sensor=()',
      'autoplay=(self)',
      'encrypted-media=(self)',
      'fullscreen=(self)',
      'picture-in-picture=(self)',
    ];

    return permissions.join(', ');
  }

  // Input sanitization
  static sanitizeInput(input: string): string {
    if (!input) return '';
    
    return input
      .trim()
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .replace(/javascript:/gi, '') // Remove javascript protocol
      .replace(/on\w+\s*=/gi, '') // Remove event handlers
      .slice(0, 1000); // Limit length
  }

  // Sanitize email
  static sanitizeEmail(email: string): string {
    if (!email) return '';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const sanitized = this.sanitizeInput(email.toLowerCase());
    
    return emailRegex.test(sanitized) ? sanitized : '';
  }

  // Sanitize phone number (Indonesia format)
  static sanitizePhone(phone: string): string {
    if (!phone) return '';
    
    // Remove all non-digit characters
    const digitsOnly = phone.replace(/\D/g, '');
    
    // Validate Indonesian phone number format
    if (digitsOnly.startsWith('0')) {
      return digitsOnly;
    } else if (digitsOnly.startsWith('62')) {
      return '0' + digitsOnly.substring(2);
    }
    
    return digitsOnly;
  }

  // Validate URL
  static isValidUrl(url: string): boolean {
    try {
      const urlObj = new URL(url);
      return ['http:', 'https:'].includes(urlObj.protocol);
    } catch {
      return false;
    }
  }

  // Generate CSRF token
  static generateCSRFToken(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  // Rate limiting (in-memory for demo)
  private static rateLimitMap = new Map<string, { count: number; resetTime: number }>();

  static checkRateLimit(
    identifier: string, 
    maxRequests: number = 10, 
    windowMs: number = 60000 // 1 minute
  ): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const key = identifier;
    const record = this.rateLimitMap.get(key);

    if (!record || now > record.resetTime) {
      // New window or expired
      const newRecord = {
        count: 1,
        resetTime: now + windowMs,
      };
      this.rateLimitMap.set(key, newRecord);
      return { allowed: true, remaining: maxRequests - 1, resetTime: newRecord.resetTime };
    }

    if (record.count >= maxRequests) {
      return { allowed: false, remaining: 0, resetTime: record.resetTime };
    }

    record.count++;
    return { 
      allowed: true, 
      remaining: maxRequests - record.count, 
      resetTime: record.resetTime 
    };
  }

  // XSS Protection
  static escapeHtml(unsafe: string): string {
    if (!unsafe) return '';
    
    return unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // SQL Injection Protection (basic)
  static sanitizeSqlInput(input: string): string {
    if (!input) return '';
    
    return input
      .replace(/['"\\]/g, '') // Remove quotes and backslashes
      .replace(/--/g, '') // Remove SQL comments
      .replace(/;/g, '') // Remove semicolons
      .replace(/\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b/gi, '') // Remove SQL keywords
      .trim();
  }

  // File upload validation
  static validateFileUpload(file: File): { valid: boolean; error?: string } {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: 'File type not allowed' };
    }

    if (file.size > maxSize) {
      return { valid: false, error: 'File size too large' };
    }

    return { valid: true };
  }

  // Password strength validation
  static validatePassword(password: string): { 
    valid: boolean; 
    score: number; 
    feedback: string[] 
  } {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) {
      score += 1;
    } else {
      feedback.push('Password should be at least 8 characters long');
    }

    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain lowercase letters');
    }

    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain uppercase letters');
    }

    if (/[0-9]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain numbers');
    }

    if (/[^a-zA-Z0-9]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain special characters');
    }

    return {
      valid: score >= 4,
      score,
      feedback,
    };
  }

  // Generate secure random string
  static generateSecureRandom(length: number = 32): string {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  // Check for common security headers
  static checkSecurityHeaders(headers: Headers): {
    secure: boolean;
    missing: string[];
  } {
    const requiredHeaders = [
      'x-frame-options',
      'x-content-type-options',
      'x-xss-protection',
      'referrer-policy',
    ];

    const missing = requiredHeaders.filter(header => !headers.has(header));

    return {
      secure: missing.length === 0,
      missing,
    };
  }
}

// React hook for security
export function useSecurity() {
  const sanitizeInput = (input: string) => SecurityService.sanitizeInput(input);
  const sanitizeEmail = (email: string) => SecurityService.sanitizeEmail(email);
  const sanitizePhone = (phone: string) => SecurityService.sanitizePhone(phone);
  const escapeHtml = (unsafe: string) => SecurityService.escapeHtml(unsafe);

  return {
    sanitizeInput,
    sanitizeEmail,
    sanitizePhone,
    escapeHtml,
    validatePassword: SecurityService.validatePassword,
    isValidUrl: SecurityService.isValidUrl,
  };
}
