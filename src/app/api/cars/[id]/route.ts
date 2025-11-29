import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = parseInt(id);
    
    if (isNaN(carId)) {
      return NextResponse.json(
        { success: false, message: 'ID mobil tidak valid' },
        { status: 400 }
      );
    }

    const car = await prisma.car.findUnique({
      where: { id: carId },
      include: {
        brand: true,
        reviews: {
          where: { isApproved: true },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!car) {
      return NextResponse.json(
        { success: false, message: 'Mobil tidak ditemukan' },
        { status: 404 }
      );
    }

    // Increment views
    await prisma.car.update({
      where: { id: carId },
      data: { views: { increment: 1 } },
    });

    // Calculate review stats
    const allReviews = await prisma.review.findMany({
      where: { carId: carId, isApproved: true },
    });

    const totalReviews = allReviews.length;
    const averageRating =
      totalReviews > 0
        ? allReviews.reduce((sum: number, r: any) => sum + r.rating, 0) / totalReviews
        : 0;

    const reviewStats = {
      totalReviews,
      averageRating: Number(averageRating.toFixed(1)),
      ratingDistribution: {
        5: allReviews.filter((r: any) => r.rating === 5).length,
        4: allReviews.filter((r: any) => r.rating === 4).length,
        3: allReviews.filter((r: any) => r.rating === 3).length,
        2: allReviews.filter((r: any) => r.rating === 2).length,
        1: allReviews.filter((r: any) => r.rating === 1).length,
      },
    };

    // Get similar cars
    const similarCars = await prisma.car.findMany({
      where: {
        id: { not: carId },
        brandId: car.brand.id,
        stock: 'AVAILABLE',
      },
      include: { brand: true },
      take: 4,
      orderBy: { views: 'desc' },
    });

    return NextResponse.json({
      success: true,
      data: {
        car,
        reviewStats,
        similarCars,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = parseInt(id);
    
    if (isNaN(carId)) {
      return NextResponse.json(
        { success: false, message: 'ID mobil tidak valid' },
        { status: 400 }
      );
    }

    const body = await request.json();

    // Remove fields that shouldn't be updated directly
    const { id: bodyId, createdAt, views, ...updateData } = body;

    const car = await prisma.car.update({
      where: { id: carId },
      data: {
        ...updateData,
        updatedAt: new Date(),
      },
      include: { brand: true },
    });

    return NextResponse.json({
      success: true,
      data: car,
      message: 'Mobil berhasil diupdate',
    });
  } catch (error: any) {
    console.error('PUT /api/cars/[id] error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = parseInt(id);
    
    if (isNaN(carId)) {
      return NextResponse.json(
        { success: false, message: 'ID mobil tidak valid' },
        { status: 400 }
      );
    }

    // Check if car exists
    const existingCar = await prisma.car.findUnique({
      where: { id: carId },
    });

    if (!existingCar) {
      return NextResponse.json(
        { success: false, message: 'Mobil tidak ditemukan' },
        { status: 404 }
      );
    }

    // Delete the car (cascade will handle reviews and inquiries)
    await prisma.car.delete({
      where: { id: carId },
    });

    // TODO: Delete images from Cloudinary
    // if (existingCar.images.length > 0) {
    //   for (const imageUrl of existingCar.images) {
    //     await deleteImageFromCloudinary(imageUrl);
    //   }
    // }

    return NextResponse.json({
      success: true,
      message: 'Mobil berhasil dihapus',
    });
  } catch (error: any) {
    console.error('DELETE /api/cars/[id] error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}
