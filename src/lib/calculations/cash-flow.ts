import {
  CashFlowOutput,
  CashFlowPeriodData,
  ScenarioResult,
  FinancialIndicators,
  EscenarioTipo,
} from "@/types/cash-flow";
import { EnrollmentOutput } from "@/types/enrollment";
import { TuitionOutput } from "@/types/tuition";
import { FacultyCostOutput } from "@/types/faculty-cost";
import { AdminCostOutput } from "@/types/admin-cost";
import { IndirectExpensesOutput } from "@/types/indirect-expenses";
import { InvestmentOutput } from "@/types/investment";
import { NUM_PERIODOS } from "@/types/common";
import { CONSTANTS } from "@/data/constants";
import { npv, irr, breakEven, annualToSemestral } from "./financial-math";

export interface CashFlowInput {
  enrollment: EnrollmentOutput;
  tuition: TuitionOutput;
  facultyCost: FacultyCostOutput;
  adminCost: AdminCostOutput;
  indirectExpenses: IndirectExpensesOutput;
  investment: InvestmentOutput;
}

function buildScenario(
  tipo: EscenarioTipo,
  nombre: string,
  input: CashFlowInput
): ScenarioResult {
  const { enrollment, tuition, facultyCost, adminCost, indirectExpenses, investment } = input;

  const periodos: CashFlowPeriodData[] = [];
  let flujoAcumulado = 0;
  const flujosNetos: number[] = [];

  for (let p = 0; p < NUM_PERIODOS; p++) {
    const enrollData = enrollment.periodos[p];
    const tuitionData = tuition.periodos[p];

    // Revenue: paying students × adjusted tuition
    const ingresos = enrollData.pagantes * tuitionData.matriculaAjustada;

    // Costs
    const costoDocentes = facultyCost.periodos[p].costoDocentes;
    const costoAdmin = adminCost.periodos[p].costoTotal;
    const gastosIndirectos = indirectExpenses.periodos[p].montoTotal;
    const inversiones = investment.periodos[p].montoTotal;

    // Total expenses vary by scenario (transfer deductions)
    let totalEgresos: number;
    switch (tipo) {
      case "sin_transferencias":
        // Full costs: all expenses including transfers (highest cost scenario)
        totalEgresos = costoDocentes + costoAdmin + gastosIndirectos + inversiones;
        break;
      case "con_transferencias_parciales":
        // Only catedra costs count (no regular/occasional faculty overhead transfers)
        // Approximate: use 60% of faculty cost (catedra portion)
        totalEgresos = Math.round(costoDocentes * 0.6) + costoAdmin + gastosIndirectos + inversiones;
        break;
      case "con_transferencias_completas":
        // No faculty cost transfers at all
        totalEgresos = costoAdmin + gastosIndirectos + inversiones;
        break;
    }

    const flujoNeto = ingresos - totalEgresos;
    flujoAcumulado += flujoNeto;
    flujosNetos.push(flujoNeto);

    periodos.push({
      periodo: p + 1,
      ingresos,
      costoDocentes,
      costoAdmin,
      gastosIndirectos,
      inversiones,
      totalEgresos,
      flujoNeto,
      flujoAcumulado,
    });
  }

  // Financial indicators
  const tasaSemestral = annualToSemestral(CONSTANTS.TASA_SOCIAL_DESCUENTO);
  const vpnValue = npv(tasaSemestral, flujosNetos);
  const tirValue = irr(flujosNetos);

  // Break-even: use average values
  const totalIngresos = periodos.reduce((s, p) => s + p.ingresos, 0);
  const totalEgresosFull = periodos.reduce((s, p) => s + p.totalEgresos, 0);
  const avgMatricula = tuition.periodos.length > 0
    ? tuition.periodos.reduce((s, t) => s + t.matriculaAjustada, 0) / tuition.periodos.length
    : 0;

  // Approximate fixed costs (admin + indirect + investment) and variable (faculty per student)
  const avgFixedCosts = periodos.reduce(
    (s, p) => s + p.costoAdmin + p.gastosIndirectos + p.inversiones, 0
  ) / NUM_PERIODOS;
  const avgStudents = enrollment.periodos.reduce((s, e) => s + e.pagantes, 0) / NUM_PERIODOS;
  const avgVariableCost = avgStudents > 0
    ? periodos.reduce((s, p) => s + p.costoDocentes, 0) / NUM_PERIODOS / avgStudents
    : 0;

  const puntoEquilibrioValue = breakEven(avgFixedCosts, avgMatricula, avgVariableCost);

  const excedentePct = totalIngresos > 0
    ? (totalIngresos - totalEgresosFull) / totalIngresos
    : 0;

  const indicadores: FinancialIndicators = {
    vpn: Math.round(vpnValue),
    tir: tirValue,
    puntoEquilibrio: puntoEquilibrioValue,
    excedentePct,
    esViable: vpnValue > 0,
  };

  return { tipo, nombre, periodos, indicadores };
}

export function calculateCashFlow(input: CashFlowInput): CashFlowOutput {
  const escenarios: ScenarioResult[] = [
    buildScenario(
      "sin_transferencias",
      "Sin Transferencias",
      input
    ),
    buildScenario(
      "con_transferencias_parciales",
      "Con Transferencias Parciales (Solo Cátedra)",
      input
    ),
    buildScenario(
      "con_transferencias_completas",
      "Con Transferencias Completas",
      input
    ),
  ];

  return {
    escenarios,
    escenarioBase: escenarios[0],
  };
}
