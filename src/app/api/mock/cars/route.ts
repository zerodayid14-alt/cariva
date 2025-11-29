import { NextRequest, NextResponse } from 'next/server';
import { getInventory, InventoryFilters, InventorySort } from '@/lib/data-service';

function parseBoolArray(value: string | null) {
  if (!value) return undefined;
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

function parseNumber(value: string | null) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function parseFilters(searchParams: URLSearchParams): InventoryFilters {
  const sort = searchParams.get('sort') as InventorySort | null;

  return {
    search: searchParams.get('search') || undefined,
    brands: parseBoolArray(searchParams.get('brands')),
    condition: parseBoolArray(searchParams.get('condition')), // Keep as string[]
    transmission: parseBoolArray(searchParams.get('transmission')), // Keep as string[]
    fuelType: parseBoolArray(searchParams.get('fuelType')), // Keep as string[]
    minPrice: parseNumber(searchParams.get('minPrice')),
    maxPrice: parseNumber(searchParams.get('maxPrice')),
    minYear: parseNumber(searchParams.get('minYear')),
    maxYear: parseNumber(searchParams.get('maxYear')),
    page: parseNumber(searchParams.get('page')),
    limit: parseNumber(searchParams.get('limit')),
    sort: sort || 'newest',
  };
}

export async function GET(request: NextRequest) {
  try {
    const filters = parseFilters(request.nextUrl.searchParams);
    const result = getInventory(filters);

    return NextResponse.json({
      success: true,
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
