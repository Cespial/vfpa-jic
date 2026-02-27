import { Periodicidad } from "./common";

export interface EnrollmentInput {
  estudiantesPrimeraCohorte: number;
  periodicidad: Periodicidad;
  duracionSemestres: number;
  tasaDesercion: number; // 0.07 default
  tasaGraduacion: number; // 0.75 default
  pctMatricula0: number; // 0.33 default
}

export interface EnrollmentPeriodData {
  periodo: number;
  nuevos: number;
  acumulados: number;
  desertores: number;
  graduados: number;
  netos: number;
  matricula0: number;
  pagantes: number;
}

export interface EnrollmentOutput {
  periodos: EnrollmentPeriodData[];
  totalGraduados: number;
  maxEstudiantes: number;
}
