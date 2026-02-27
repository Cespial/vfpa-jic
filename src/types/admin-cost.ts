export interface AdminStaffMember {
  id: string;
  cargo: string;
  cantidad: number;
  dedicacionPct: number; // 0-1
  tipoEscala: string; // key into admin salary table
}

export interface AdminCostPeriodData {
  periodo: number;
  costoAdminDirecto: number;
  costoAdminInstitucional: number;
  costoAdminFacultad: number;
  costoTotal: number;
}

export interface AdminCostOutput {
  periodos: AdminCostPeriodData[];
  costoTotalProyeccion: number;
}
