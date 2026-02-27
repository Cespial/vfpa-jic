import { CategoriaInversion } from "./common";

export interface InvestmentItem {
  id: string;
  categoria: CategoriaInversion;
  descripcion: string;
  montos: number[]; // up to 12 periodos
}

export interface InvestmentPeriodData {
  periodo: number;
  montoTotal: number;
  desglose: {
    categoria: CategoriaInversion;
    descripcion: string;
    monto: number;
  }[];
}

export interface InvestmentOutput {
  periodos: InvestmentPeriodData[];
  inversionTotal: number;
}
