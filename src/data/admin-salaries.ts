export interface AdminSalaryEntry {
  tipoEscala: string;
  cargo: string;
  salarioMensual: number;
}

export const ADMIN_SALARIES: AdminSalaryEntry[] = [
  { tipoEscala: "directivo_1", cargo: "Rector", salarioMensual: 15_500_000 },
  { tipoEscala: "directivo_2", cargo: "Vicerrector", salarioMensual: 13_200_000 },
  { tipoEscala: "directivo_3", cargo: "Decano", salarioMensual: 11_000_000 },
  { tipoEscala: "directivo_4", cargo: "Director de Programa", salarioMensual: 9_500_000 },
  { tipoEscala: "asesor_1", cargo: "Asesor", salarioMensual: 8_800_000 },
  { tipoEscala: "profesional_1", cargo: "Profesional Universitario", salarioMensual: 5_500_000 },
  { tipoEscala: "profesional_2", cargo: "Profesional Especializado", salarioMensual: 7_200_000 },
  { tipoEscala: "tecnico_1", cargo: "Técnico", salarioMensual: 3_200_000 },
  { tipoEscala: "tecnico_2", cargo: "Técnico Operativo", salarioMensual: 2_800_000 },
  { tipoEscala: "asistencial_1", cargo: "Auxiliar Administrativo", salarioMensual: 2_200_000 },
  { tipoEscala: "asistencial_2", cargo: "Secretario", salarioMensual: 2_000_000 },
];

export function getAdminSalary(tipoEscala: string): number {
  const entry = ADMIN_SALARIES.find((s) => s.tipoEscala === tipoEscala);
  if (!entry) throw new Error(`Escala administrativa ${tipoEscala} no encontrada`);
  return entry.salarioMensual;
}
