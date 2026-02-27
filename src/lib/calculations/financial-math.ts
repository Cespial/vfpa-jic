/**
 * Financial math utilities: NPV, IRR (Newton-Raphson with bisection fallback), break-even
 */

/**
 * Net Present Value
 * @param rate - discount rate per period (semestral)
 * @param cashFlows - array of cash flows, index 0 = period 1
 */
export function npv(rate: number, cashFlows: number[]): number {
  if (rate === 0) {
    return cashFlows.reduce((sum, cf) => sum + cf, 0);
  }
  return cashFlows.reduce((sum, cf, i) => {
    return sum + cf / Math.pow(1 + rate, i + 1);
  }, 0);
}

/**
 * Internal Rate of Return using Newton-Raphson with bisection fallback
 * @param cashFlows - array of cash flows (period 0 is initial investment, can be negative)
 * @param guess - initial guess (default 0.1)
 * @param maxIter - max iterations
 * @param tolerance - convergence tolerance
 * @returns IRR as decimal, or null if can't converge
 */
export function irr(
  cashFlows: number[],
  guess: number = 0.1,
  maxIter: number = 1000,
  tolerance: number = 1e-7
): number | null {
  // First try Newton-Raphson
  let rate = guess;

  for (let i = 0; i < maxIter; i++) {
    let fValue = 0;
    let fDerivative = 0;

    for (let j = 0; j < cashFlows.length; j++) {
      const denominator = Math.pow(1 + rate, j);
      if (!isFinite(denominator) || denominator === 0) break;
      fValue += cashFlows[j] / denominator;
      if (j > 0) {
        fDerivative -= (j * cashFlows[j]) / Math.pow(1 + rate, j + 1);
      }
    }

    if (Math.abs(fValue) < tolerance) {
      return rate;
    }

    if (fDerivative === 0) break;

    const newRate = rate - fValue / fDerivative;
    if (!isFinite(newRate)) break;

    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }

    rate = newRate;
  }

  // Fallback: bisection method
  return irrBisection(cashFlows, maxIter, tolerance);
}

function irrBisection(
  cashFlows: number[],
  maxIter: number,
  tolerance: number
): number | null {
  let lo = -0.99;
  let hi = 10.0;

  const npvAt = (r: number) => {
    let sum = 0;
    for (let j = 0; j < cashFlows.length; j++) {
      sum += cashFlows[j] / Math.pow(1 + r, j);
    }
    return sum;
  };

  let fLo = npvAt(lo);
  const fHi = npvAt(hi);

  if (fLo * fHi > 0) return null; // No sign change, can't find root

  for (let i = 0; i < maxIter; i++) {
    const mid = (lo + hi) / 2;
    const fMid = npvAt(mid);

    if (Math.abs(fMid) < tolerance || (hi - lo) / 2 < tolerance) {
      return mid;
    }

    if (fLo * fMid < 0) {
      hi = mid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }

  return null;
}

/**
 * Break-even point in number of students
 * @param costosFijos - total fixed costs per period
 * @param matriculaPorEstudiante - tuition revenue per student
 * @param costoVariablePorEstudiante - variable cost per student
 * @returns number of students needed to break even
 */
export function breakEven(
  costosFijos: number,
  matriculaPorEstudiante: number,
  costoVariablePorEstudiante: number
): number {
  const margenContribucion = matriculaPorEstudiante - costoVariablePorEstudiante;
  if (margenContribucion <= 0) return Infinity;
  return Math.ceil(costosFijos / margenContribucion);
}

/**
 * Convert annual rate to semestral using geometric conversion
 * @param annualRate - annual rate (e.g. 0.12 for 12%)
 * @returns semestral rate
 */
export function annualToSemestral(annualRate: number): number {
  return Math.pow(1 + annualRate, 0.5) - 1;
}
