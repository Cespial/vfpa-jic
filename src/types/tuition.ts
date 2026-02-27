import { Ubicacion, Modalidad, NivelFormacion } from "./common";

export interface TuitionInput {
  ubicacion: Ubicacion;
  modalidad: Modalidad;
  nivelFormacion: NivelFormacion;
  ipcAnual: number; // 0.051 default
}

export interface TuitionPeriodData {
  periodo: number;
  matriculaAjustada: number;
  factorIpc: number;
}

export interface TuitionOutput {
  matriculaBase: number;
  ipcSemestral: number;
  periodos: TuitionPeriodData[];
}
