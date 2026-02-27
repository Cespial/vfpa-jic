export type EscenarioTipo = "sin_transferencias" | "con_transferencias_parciales" | "con_transferencias_completas";

export interface CashFlowPeriodData {
  periodo: number;
  ingresos: number;
  costoDocentes: number;
  costoAdmin: number;
  gastosIndirectos: number;
  inversiones: number;
  totalEgresos: number;
  flujoNeto: number;
  flujoAcumulado: number;
}

export interface FinancialIndicators {
  vpn: number;
  tir: number | null; // null if can't converge
  puntoEquilibrio: number;
  excedentePct: number;
  esViable: boolean;
}

export interface ScenarioResult {
  tipo: EscenarioTipo;
  nombre: string;
  periodos: CashFlowPeriodData[];
  indicadores: FinancialIndicators;
}

export interface CashFlowOutput {
  escenarios: ScenarioResult[];
  escenarioBase: ScenarioResult; // reference to sin_transferencias
}
