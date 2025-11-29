// Cache utilities for performance optimization

/**
 * Cache configuration for different data types
 */
export const CACHE_CONFIG = {
  // Static data - cache for long time
  STATIC_DATA: {
    revalidate: 60 * 60 * 24, // 24 hours
    tags: ['static-data'],
  },
  
  // Car inventory - cache for medium time
  CAR_INVENTORY: {
    revalidate: 60 * 15, // 15 minutes
    tags: ['cars', 'inventory'],
  },
  
  // User data - short cache
  USER_DATA: {
    revalidate: 60 * 5, // 5 minutes
    tags: ['users'],
  },
  
  // API responses - no cache
  API_RESPONSES: {
    revalidate: 0, // no cache
    tags: ['api'],
  },
} as const;

/**
 * Cache helper functions
 */
export class CacheHelper {
  /**
   * Generate cache key with prefix and parameters
   */
  static generateKey(prefix: string, params: Record<string, any> = {}): string {
    const paramString = Object.keys(params)
      .sort()
      .map(key => `${key}:${params[key]}`)
      .join('|');
    return paramString ? `${prefix}:${paramString}` : prefix;
  }
  
  /**
   * Check if data is stale based on timestamp
   */
  static isStale(timestamp: number, maxAge: number): boolean {
    return Date.now() - timestamp > maxAge;
  }
  
  /**
   * Get cache headers for API responses
   */
  static getCacheHeaders(config: typeof CACHE_CONFIG[keyof typeof CACHE_CONFIG]): Record<string, string> {
    if (config.revalidate === 0) {
      return {
        'Cache-Control': 'no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      };
    }
    
    return {
      'Cache-Control': `public, max-age=${config.revalidate}, must-revalidate`,
      'ETag': Date.now().toString(),
    };
  }
}

/**
 * In-memory cache for development
 */
class MemoryCache {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>();
  
  set(key: string, data: any, ttl: number): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  }
  
  get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (CacheHelper.isStale(item.timestamp, item.ttl)) {
      this.cache.delete(key);
      return null;
    }
    
    return item.data;
  }
  
  clear(): void {
    this.cache.clear();
  }
  
  size(): number {
    return this.cache.size;
  }
}

export const memoryCache = new MemoryCache();

/**
 * React hook for caching data
 */
export function useCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttl: number = 60 * 1000 // 1 minute default
) {
  // This would be implemented with React Query or SWR in production
  // For now, we'll use the memory cache
  
  const getCachedData = (): T | null => {
    return memoryCache.get(key);
  };
  
  const setCachedData = (data: T): void => {
    memoryCache.set(key, data, ttl);
  };
  
  return {
    getCachedData,
    setCachedData,
  };
}
