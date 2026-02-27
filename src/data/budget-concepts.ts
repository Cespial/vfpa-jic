export interface BudgetConceptDefinition {
  codigo: string;
  nombre: string;
  porcentajeHistorico: number; // percentage of total expenses
  aplicaInfraestructura: boolean; // if true, only 1/3 applies
  defaultSelected: boolean;
}

export const BUDGET_CONCEPTS: BudgetConceptDefinition[] = [
  { codigo: "A01", nombre: "Servicios Personales Indirectos", porcentajeHistorico: 0.045, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A02", nombre: "Gastos Generales - Adquisición de Bienes", porcentajeHistorico: 0.012, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A03", nombre: "Gastos Generales - Adquisición de Servicios", porcentajeHistorico: 0.038, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A04", nombre: "Gastos Generales - Impuestos y Multas", porcentajeHistorico: 0.008, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A05", nombre: "Transferencias Corrientes", porcentajeHistorico: 0.155, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A06", nombre: "Transferencias de Capital", porcentajeHistorico: 0.005, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A07", nombre: "Gastos de Comercialización y Producción", porcentajeHistorico: 0.003, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A08", nombre: "Infraestructura - Edificaciones", porcentajeHistorico: 0.025, aplicaInfraestructura: true, defaultSelected: true },
  { codigo: "A09", nombre: "Infraestructura - Instalaciones", porcentajeHistorico: 0.015, aplicaInfraestructura: true, defaultSelected: false },
  { codigo: "A10", nombre: "Maquinaria y Equipo", porcentajeHistorico: 0.018, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A11", nombre: "Equipo de Transporte", porcentajeHistorico: 0.004, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A12", nombre: "Muebles, Enseres y Equipo de Oficina", porcentajeHistorico: 0.006, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A13", nombre: "Equipo de Comunicación y Cómputo", porcentajeHistorico: 0.022, aplicaInfraestructura: false, defaultSelected: true },
  { codigo: "A14", nombre: "Equipo de Investigación", porcentajeHistorico: 0.008, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A15", nombre: "Bienes de Arte y Cultura", porcentajeHistorico: 0.002, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A16", nombre: "Libros y Material Bibliográfico", porcentajeHistorico: 0.007, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A17", nombre: "Software", porcentajeHistorico: 0.012, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A18", nombre: "Semovientes", porcentajeHistorico: 0.001, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A19", nombre: "Servicio de la Deuda", porcentajeHistorico: 0.015, aplicaInfraestructura: false, defaultSelected: false },
  { codigo: "A20", nombre: "Otros Gastos Institucionales", porcentajeHistorico: 0.010, aplicaInfraestructura: false, defaultSelected: false },
];
