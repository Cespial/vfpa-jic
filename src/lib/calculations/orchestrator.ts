/**
 * Orchestrator: Pure function that takes VFPAStudyInput and produces VFPAStudyOutput.
 * This is the main entry point for all calculations.
 */
import { VFPAStudyInput } from "@/types/study-input";
import { VFPAStudyOutput } from "@/types/study-output";
import { calculateEnrollment } from "./enrollment";
import { calculateTuition } from "./tuition";
import { calculateFacultyCost } from "./faculty-cost";
import { calculateAdminCost } from "./admin-cost";
import { calculateIndirectExpenses } from "./indirect-expenses";
import { calculateInvestment } from "./investment";
import { calculateCashFlow } from "./cash-flow";
import { calculateSensitivity } from "./sensitivity";
import { CONSTANTS } from "@/data/constants";

export function runStudy(input: VFPAStudyInput): VFPAStudyOutput {
  // Phase 1: Independent modules (can run in parallel conceptually)
  const enrollment = calculateEnrollment(input.matricula);

  const tuition = calculateTuition(input.tuition);

  const facultyCost = calculateFacultyCost({
    planEstudios: input.planEstudios,
    duracionSemestres: input.programa.duracionSemestres,
    excelCompatMode: input.config.excelCompatMode,
  });

  // Phase 2: Modules that may depend on IPC from tuition
  const adminCost = calculateAdminCost({
    personalAdmin: input.personalAdmin,
    ipcAnual: input.tuition.ipcAnual,
  });

  const indirectExpenses = calculateIndirectExpenses(input.gastosIndirectos);

  const investment = calculateInvestment(input.inversiones);

  // Phase 3: Aggregate - depends on all previous
  const cashFlow = calculateCashFlow({
    enrollment,
    tuition,
    facultyCost,
    adminCost,
    indirectExpenses,
    investment,
  });

  // Phase 4: Sensitivity analysis - re-runs everything with modified inputs
  const sensitivity = calculateSensitivity(input);

  return {
    enrollment,
    tuition,
    facultyCost,
    adminCost,
    indirectExpenses,
    investment,
    cashFlow,
    sensitivity,
    timestamp: new Date().toISOString(),
    version: CONSTANTS.VERSION,
  };
}
