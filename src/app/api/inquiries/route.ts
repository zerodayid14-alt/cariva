// POST /api/inquiries - Create inquiry from contact/sell/financing forms

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { inquiryFormSchema } from '@/lib/validators';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validationResult = inquiryFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', errors: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { carId, type, name, email, phone, message } = validationResult.data;

    // Create inquiry
    const inquiry = await prisma.inquiry.create({
      data: {
        carId: carId || null,
        type,
        name,
        email,
        phone,
        message,
        status: 'NEW',
      },
    });

    return NextResponse.json(
      { success: true, data: inquiry },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/inquiries error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create inquiry' },
      { status: 500 }
    );
  }
}
