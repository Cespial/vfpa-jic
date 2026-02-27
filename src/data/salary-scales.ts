// Escala salarial docente - 26 grados
// Based on Decreto 1279 and institutional salary table
export interface SalaryGrade {
  grado: number;
  salarioMensual: number;
}

export const SALARY_SCALES: SalaryGrade[] = [
  { grado: 1, salarioMensual: 3_200_000 },
  { grado: 2, salarioMensual: 3_400_000 },
  { grado: 3, salarioMensual: 3_600_000 },
  { grado: 4, salarioMensual: 3_850_000 },
  { grado: 5, salarioMensual: 4_100_000 },
  { grado: 6, salarioMensual: 4_400_000 },
  { grado: 7, salarioMensual: 4_700_000 },
  { grado: 8, salarioMensual: 5_000_000 },
  { grado: 9, salarioMensual: 5_350_000 },
  { grado: 10, salarioMensual: 5_700_000 },
  { grado: 11, salarioMensual: 6_100_000 },
  { grado: 12, salarioMensual: 6_500_000 },
  { grado: 13, salarioMensual: 6_900_000 },
  { grado: 14, salarioMensual: 7_350_000 },
  { grado: 15, salarioMensual: 7_800_000 },
  { grado: 16, salarioMensual: 8_300_000 },
  { grado: 17, salarioMensual: 8_800_000 },
  { grado: 18, salarioMensual: 9_350_000 },
  { grado: 19, salarioMensual: 9_900_000 },
  { grado: 20, salarioMensual: 10_500_000 },
  { grado: 21, salarioMensual: 11_100_000 },
  { grado: 22, salarioMensual: 11_700_000 },
  { grado: 23, salarioMensual: 12_350_000 },
  { grado: 24, salarioMensual: 13_000_000 },
  { grado: 25, salarioMensual: 13_300_000 },
  { grado: 26, salarioMensual: 13_600_000 },
];

export function getSalaryByGrade(grado: number): number {
  const entry = SALARY_SCALES.find((s) => s.grado === grado);
  if (!entry) throw new Error(`Grado salarial ${grado} no encontrado`);
  return entry.salarioMensual;
}
