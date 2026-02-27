export interface BudgetConcept {
  codigo: string;
  nombre: string;
  porcentajeHistorico: number;
  aplicaInfraestructura: boolean;
  selected: boolean;
  montoOverride?: number;
}

export interface IndirectExpensesPeriodData {
  periodo: number;
  montoTotal: number;
  desglose: {
    concepto: string;
    monto: number;
  }[];
}

export interface IndirectExpensesInput {
  totalEgresosJIC: number;
  totalProgramas: number;
  conceptos: BudgetConcept[];
}

export interface IndirectExpensesOutput {
  periodos: IndirectExpensesPeriodData[];
  costoTotalProyeccion: number;
  montoSemestral: number;
}
