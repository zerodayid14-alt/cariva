// GET /api/cars - List all cars with filters and pagination

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ITEMS_PER_PAGE } from '@/lib/constants';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Extract filters
    const brandsParam = searchParams.get('brands');
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const transmission = searchParams.get('transmission')?.split(',');
    const fuelType = searchParams.get('fuelType')?.split(',');
    const condition = searchParams.get('condition');
    const province = searchParams.get('province');
    const city = searchParams.get('city');
    const search = searchParams.get('search');
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || ITEMS_PER_PAGE;
    const sort = searchParams.get('sort') || 'newest';

    // Build where clause
    const where: any = {
      stock: 'AVAILABLE',
    };

    if (brandsParam) {
      const brands = brandsParam.split(',');
      where.brand = { name: { in: brands } };
    }

    if (minPrice) where.price = { gte: minPrice };
    if (maxPrice) where.price = { ...where.price, lte: maxPrice };
    if (transmission?.length) where.transmission = { in: transmission };
    if (fuelType?.length) where.fuelType = { in: fuelType };
    if (condition) where.condition = condition;
    if (province) where.province = province;
    if (city) where.city = city;
    if (search) {
      where.OR = [
        { model: { contains: search, mode: 'insensitive' } },
        { variant: { contains: search, mode: 'insensitive' } },
        { brand: { name: { contains: search, mode: 'insensitive' } } },
      ];
    }

    // Build sort
    let orderBy: any = { createdAt: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    else if (sort === 'price_desc') orderBy = { price: 'desc' };
    else if (sort === 'year_desc') orderBy = { year: 'desc' };

    // Get total count
    const total = await prisma.car.count({ where });

    // Get paginated results
    const cars = await prisma.car.findMany({
      where,
      include: { brand: true },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json(
      {
        success: true,
        data: cars,
        pagination: { page, limit, total, totalPages },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/cars error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch cars' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Generate slug dari brand + model
    const slug = `${body.brandId.toLowerCase()}-${body.model.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;

    const car = await prisma.car.create({
      data: {
        slug,
        brandId: body.brandId,
        model: body.model,
        variant: body.variant || null,
        year: body.year,
        price: body.price,
        mileage: body.mileage || 0,
        condition: body.condition || 'USED',
        transmission: body.transmission,
        fuelType: body.fuelType,
        color: body.color || null,
        engineCapacity: body.engineCapacity || null,
        power: body.power || null,
        torque: body.torque || null,
        seats: body.seats ? parseInt(body.seats) : 5,
        doors: body.doors ? parseInt(body.doors) : 4,
        features: body.features || [],
        province: body.province,
        city: body.city,
        stock: body.stock || 1,
        isFeatured: body.isFeatured || false,
        isPromoted: body.isPromoted || false,
        thumbnail: body.thumbnail || null,
        images: body.images || [],
        description: body.description || null,
      },
      include: { brand: true },
    });

    return NextResponse.json(
      { success: true, data: car },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('POST /api/cars error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}

