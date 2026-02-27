import { EnrollmentOutput } from "./enrollment";
import { TuitionOutput } from "./tuition";
import { FacultyCostOutput } from "./faculty-cost";
import { AdminCostOutput } from "./admin-cost";
import { IndirectExpensesOutput } from "./indirect-expenses";
import { InvestmentOutput } from "./investment";
import { CashFlowOutput, ScenarioResult } from "./cash-flow";

export interface SensitivityResult {
  label: string;
  factor: number;
  escenario: ScenarioResult;
}

export interface VFPAStudyOutput {
  enrollment: EnrollmentOutput;
  tuition: TuitionOutput;
  facultyCost: FacultyCostOutput;
  adminCost: AdminCostOutput;
  indirectExpenses: IndirectExpensesOutput;
  investment: InvestmentOutput;
  cashFlow: CashFlowOutput;
  sensitivity: SensitivityResult[];
  timestamp: string;
  version: string;
}
