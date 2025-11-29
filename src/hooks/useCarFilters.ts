// Hook for managing car filters with URL sync

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { buildQueryString, parseQueryString } from '@/lib/query-utils';

// Define filters interface locally to avoid circular dependency
export interface CarFilters {
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  transmission?: string[];
  fuelType?: string[];
  condition?: string[];
  province?: string;
  city?: string;
  search?: string;
  page?: number;
  limit?: number;
  sort?: "price_asc" | "price_desc" | "year_desc" | "newest";
}

export function useCarFilters(initialQueryString?: string) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialFilters = useMemo(() => {
    if (initialQueryString) {
      return parseQueryString(initialQueryString);
    }
    return parseQueryString(searchParams.toString());
  }, [initialQueryString, searchParams]);

  const [filters, setFilters] = useState<CarFilters>(initialFilters);

  useEffect(() => {
    if (!initialQueryString) {
      const latest = parseQueryString(searchParams.toString());
      setFilters((prev) => {
        const prevString = buildQueryString(prev as any);
        const latestString = buildQueryString(latest);
        return prevString === latestString ? prev : latest;
      });
    }
  }, [initialQueryString, searchParams]);

  const updateFilters = useCallback(
    (newFilters: Partial<CarFilters>) => {
      setFilters((prev) => {
        const merged: CarFilters = {
          ...prev,
          ...newFilters,
        };

        if (!('page' in newFilters)) {
          merged.page = 1;
        }

        const queryString = buildQueryString(merged as any);
        router.push(queryString ? `/cars?${queryString}` : '/cars');
        return merged;
      });
    },
    [router]
  );

  const resetFilters = useCallback(() => {
    setFilters({});
    router.push('/cars');
  }, [router]);

  const clearFilter = useCallback(
    (filterKey: keyof CarFilters) => {
      setFilters((prev) => {
        const next = { ...prev };
        delete next[filterKey];
        const queryString = buildQueryString(next);
        router.push(queryString ? `/cars?${queryString}` : '/cars');
        return next;
      });
    },
    [router]
  );

  return {
    filters,
    updateFilters,
    resetFilters,
    clearFilter,
  };
}
