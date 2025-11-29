// Financial calculations - no circular dependencies

import { NumericLike, toNumber } from './formatting';

/**
 * Calculate monthly installment
 */
export function calculateInstallment(
  price: NumericLike,
  dp: NumericLike,
  tenorMonths: number,
  annualInterestRate: number = 0.08
): {
  installment: number;
  totalInterest: number;
  totalPayment: number;
} {
  const loan = Math.max(toNumber(price) - toNumber(dp), 0);
  const tenor = Math.max(tenorMonths, 1);
  const years = tenor / 12;
  const totalInterest = loan * annualInterestRate * years; // flat interest
  const totalPayment = loan + totalInterest;
  const installment = totalPayment / tenor;
  return {
    installment: Math.round(installment),
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(totalPayment),
  };
}
