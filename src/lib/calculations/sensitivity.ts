import { SensitivityResult } from "@/types/study-output";
import { VFPAStudyInput } from "@/types/study-input";
import { ScenarioResult } from "@/types/cash-flow";

// Import individual calculators to re-run with modified enrollment
import { calculateEnrollment } from "./enrollment";
import { calculateTuition } from "./tuition";
import { calculateFacultyCost } from "./faculty-cost";
import { calculateAdminCost } from "./admin-cost";
import { calculateIndirectExpenses } from "./indirect-expenses";
import { calculateInvestment } from "./investment";
import { calculateCashFlow } from "./cash-flow";

/**
 * Run sensitivity analysis by scaling enrollment up/down.
 * Re-executes the full pipeline with modified student count.
 */
export function calculateSensitivity(
  input: VFPAStudyInput
): SensitivityResult[] {
  const factors = [
    { label: "Pesimista (-25%)", factor: 0.75 },
    { label: "Base", factor: 1.0 },
    { label: "Optimista (+25%)", factor: 1.25 },
  ];

  return factors.map(({ label, factor }) => {
    // Modify enrollment input
    const modifiedEnrollmentInput = {
      ...input.matricula,
      estudiantesPrimeraCohorte: Math.round(
        input.matricula.estudiantesPrimeraCohorte * factor
      ),
    };

    // Re-run full pipeline
    const enrollment = calculateEnrollment(modifiedEnrollmentInput);
    const tuition = calculateTuition(input.tuition);
    const facultyCost = calculateFacultyCost({
      planEstudios: input.planEstudios,
      duracionSemestres: input.programa.duracionSemestres,
      excelCompatMode: input.config.excelCompatMode,
    });
    const adminCost = calculateAdminCost({
      personalAdmin: input.personalAdmin,
      ipcAnual: input.tuition.ipcAnual,
    });
    const indirectExpenses = calculateIndirectExpenses(input.gastosIndirectos);
    const investment = calculateInvestment(input.inversiones);

    const cashFlow = calculateCashFlow({
      enrollment,
      tuition,
      facultyCost,
      adminCost,
      indirectExpenses,
      investment,
    });

    // Use the base scenario (sin transferencias) for sensitivity comparison
    const escenario: ScenarioResult = cashFlow.escenarioBase;

    return { label, factor, escenario };
  });
}
