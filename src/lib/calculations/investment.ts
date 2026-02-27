import { InvestmentItem, InvestmentOutput, InvestmentPeriodData } from "@/types/investment";
import { NUM_PERIODOS } from "@/types/common";
import { CONSTANTS } from "@/data/constants";

export function calculateInvestment(items: InvestmentItem[]): InvestmentOutput {
  const periodos: InvestmentPeriodData[] = [];
  let inversionTotal = 0;

  for (let p = 1; p <= NUM_PERIODOS; p++) {
    const desglose: InvestmentPeriodData["desglose"] = [];

    if (p <= CONSTANTS.MAX_PERIODOS_INVERSION) {
      for (const item of items) {
        const montoIdx = p - 1;
        const monto = montoIdx < item.montos.length ? item.montos[montoIdx] : 0;
        if (monto > 0) {
          desglose.push({
            categoria: item.categoria,
            descripcion: item.descripcion,
            monto,
          });
        }
      }
    }

    const montoTotal = desglose.reduce((sum, d) => sum + d.monto, 0);
    inversionTotal += montoTotal;

    periodos.push({
      periodo: p,
      montoTotal,
      desglose,
    });
  }

  return { periodos, inversionTotal };
}
