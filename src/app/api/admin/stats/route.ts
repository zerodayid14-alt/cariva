import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const [
      totalCars,
      totalInquiries,
      totalReviews,
      newInquiries,
      averageRating,
    ] = await Promise.all([
      prisma.car.count(),
      prisma.inquiry.count(),
      prisma.review.count(),
      prisma.inquiry.count({ where: { status: 'NEW' } }),
      prisma.review.aggregate({
        _avg: { rating: true },
      }),
    ]);

    // Get today's views (mock data for now)
    const todayViews = 1245;

    return NextResponse.json({
      success: true,
      data: {
        totalCars,
        totalInquiries,
        totalReviews,
        newInquiries,
        todayViews,
        averageRating: (averageRating._avg.rating || 0).toFixed(1),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
