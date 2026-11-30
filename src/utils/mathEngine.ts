export interface SimpleInterestResult {
  principal: number;
  rateDecimal: number;
  periods: number;
  interestPerPeriod: number;
  totalInterest: number;
  finalAmount: number;
  schedule: Array<{
    period: number;
    interest: number;
    totalBalance: number;
  }>;
}

export interface CompoundInterestResult {
  principal: number;
  rateDecimal: number;
  periods: number;
  growthFactor: number;
  finalAmount: number;
  totalInterest: number;
  schedule: Array<{
    period: number;
    openingBalance: number;
    interest: number;
    closingBalance: number;
  }>;
}

export interface AnnuityScheduleRow {
  period: number;
  annuity: number;
  interest: number;
  principalPayment: number;
  remainingBalance: number;
}

export interface AnnuityResult {
  principal: number;
  rateDecimal: number;
  periods: number;
  annuityPayment: number;
  totalPayment: number;
  totalInterest: number;
  schedule: AnnuityScheduleRow[];
}

export function formatRupiah(value: number, fractionDigits = 0): string {
  const rounded = fractionDigits === 0 ? Math.round(value) : value;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(rounded);
}

export function formatNumberID(value: number, maxFractionDigits = 2): string {
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

export function calculateSimpleInterest(
  principal: number,
  ratePercentPerPeriod: number,
  periods: number
): SimpleInterestResult {
  const rateDecimal = ratePercentPerPeriod / 100;
  const interestPerPeriod = principal * rateDecimal;
  const totalInterest = interestPerPeriod * periods;
  const finalAmount = principal + totalInterest;

  const schedule: SimpleInterestResult['schedule'] = [];
  for (let p = 1; p <= periods; p++) {
    schedule.push({
      period: p,
      interest: interestPerPeriod,
      totalBalance: principal + interestPerPeriod * p,
    });
  }

  return {
    principal,
    rateDecimal,
    periods,
    interestPerPeriod,
    totalInterest,
    finalAmount,
    schedule,
  };
}

export function calculateCompoundInterest(
  principal: number,
  ratePercentPerPeriod: number,
  periods: number
): CompoundInterestResult {
  const rateDecimal = ratePercentPerPeriod / 100;
  const growthFactor = Math.pow(1 + rateDecimal, periods);
  const finalAmount = principal * growthFactor;
  const totalInterest = finalAmount - principal;

  const schedule: CompoundInterestResult['schedule'] = [];
  let current = principal;
  for (let p = 1; p <= periods; p++) {
    const interest = current * rateDecimal;
    const closingBalance = current + interest;
    schedule.push({
      period: p,
      openingBalance: current,
      interest,
      closingBalance,
    });
    current = closingBalance;
  }

  return {
    principal,
    rateDecimal,
    periods,
    growthFactor,
    finalAmount,
    totalInterest,
    schedule,
  };
}

export function calculateAnnuity(
  principal: number,
  ratePercentPerPeriod: number,
  periods: number
): AnnuityResult {
  const rateDecimal = ratePercentPerPeriod / 100;
  let annuityPayment = 0;

  if (periods <= 0) {
    return {
      principal,
      rateDecimal,
      periods: 0,
      annuityPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      schedule: [],
    };
  }

  if (rateDecimal === 0) {
    annuityPayment = principal / periods;
  } else {
    annuityPayment =
      (principal * rateDecimal) / (1 - Math.pow(1 + rateDecimal, -periods));
  }

  const schedule: AnnuityScheduleRow[] = [];
  let remaining = principal;

  for (let p = 1; p <= periods; p++) {
    const interest = remaining * rateDecimal;
    const principalPayment =
      p === periods ? remaining : annuityPayment - interest;
    const actualAnnuity =
      p === periods ? principalPayment + interest : annuityPayment;
    remaining = Math.max(0, remaining - principalPayment);

    schedule.push({
      period: p,
      annuity: actualAnnuity,
      interest,
      principalPayment,
      remainingBalance: remaining,
    });
  }

  const totalPayment = annuityPayment * periods;
  const totalInterest = totalPayment - principal;

  return {
    principal,
    rateDecimal,
    periods,
    annuityPayment,
    totalPayment,
    totalInterest,
    schedule,
  };
}

export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error('n harus bilangan bulat non-negatif');
  }
  if (n > 20) {
    throw new Error('n maksimal 20 untuk presisi bilangan bulat');
  }
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

export function permutation(n: number, r: number): number {
  if (n < 0 || r < 0 || r > n) return 0;
  let res = 1;
  for (let i = 0; i < r; i++) {
    res *= n - i;
  }
  return res;
}

export function combination(n: number, r: number): number {
  if (n < 0 || r < 0 || r > n) return 0;
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

export function circularPermutation(n: number): number {
  if (n <= 0) return 0;
  return factorial(n - 1);
}

export function permutationWithRepeats(n: number, counts: number[]): number {
  const denom = counts.reduce((acc, c) => acc * factorial(c), 1);
  return Math.round(factorial(n) / denom);
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(numerator: number, denominator: number): string {
  if (denominator === 0) return '0';
  const divisor = gcd(numerator, denominator);
  const num = numerator / divisor;
  const den = denominator / divisor;
  if (den === 1) return `${num}`;
  return `${num}/${den}`;
}
