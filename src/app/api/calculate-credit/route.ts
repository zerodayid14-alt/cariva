// GET /api/calculate-credit - Calculate monthly installment

import { NextRequest, NextResponse } from 'next/server';
import { calculateInstallment } from '@/lib/utils';
import { creditCalculatorSchema } from '@/lib/validators';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validationResult = creditCalculatorSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { success: false, error: 'Validation failed' },
        { status: 400 }
      );
    }

    const { price, dp, tenor } = validationResult.data;

    // Calculate with 8% annual interest rate
    const principal = price - dp;
    const result = calculateInstallment(principal, 0.08, tenor);

    return NextResponse.json(
      {
        success: true,
        data: {
          monthlyPayment: result,
          totalInterest: result * tenor - principal,
          totalPayment: result * tenor,
          principalAmount: principal,
          interestRate: 8,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('POST /api/calculate-credit error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to calculate credit' },
      { status: 500 }
    );
  }
}
