import { TipoDocente } from "./common";

export interface SubjectDefinition {
  semestre: number;
  nombre: string;
  horasSemanales: number;
  grupos: number;
  tipoDocente: TipoDocente;
  grado: number; // 1-26 for regular/ocasional, 1-10 for catedra
  creditos?: number;
}

export interface FacultyCostPeriodData {
  periodo: number;
  costoDocentes: number;
  numAsignaturas: number;
  detalle: {
    asignatura: string;
    semestre: number;
    costo: number;
    tipo: TipoDocente;
  }[];
}

export interface FacultyCostOutput {
  periodos: FacultyCostPeriodData[];
  costoTotalProyeccion: number;
}
