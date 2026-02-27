export interface CatedraRate {
  tipo: number;
  descripcion: string;
  tarifaHora: number;
}

export const CATEDRA_RATES: CatedraRate[] = [
  { tipo: 1, descripcion: "Profesional", tarifaHora: 28_273 },
  { tipo: 2, descripcion: "Profesional con Especialización", tarifaHora: 33_928 },
  { tipo: 3, descripcion: "Profesional con Maestría", tarifaHora: 42_410 },
  { tipo: 4, descripcion: "Profesional con Doctorado", tarifaHora: 56_546 },
  { tipo: 5, descripcion: "Profesional Especializado 1", tarifaHora: 63_614 },
  { tipo: 6, descripcion: "Profesional Especializado 2", tarifaHora: 70_682 },
  { tipo: 7, descripcion: "Profesional Especializado 3", tarifaHora: 77_750 },
  { tipo: 8, descripcion: "Profesional Especializado 4", tarifaHora: 84_818 },
  { tipo: 9, descripcion: "Profesional Especializado 5", tarifaHora: 98_955 },
  { tipo: 10, descripcion: "Profesional Especializado 6", tarifaHora: 112_029 },
];

export function getCatedraRate(tipo: number): number {
  const entry = CATEDRA_RATES.find((r) => r.tipo === tipo);
  if (!entry) throw new Error(`Tipo cátedra ${tipo} no encontrado`);
  return entry.tarifaHora;
}
