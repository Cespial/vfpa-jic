import { TuitionInput, TuitionOutput, TuitionPeriodData } from "@/types/tuition";
import { NUM_PERIODOS } from "@/types/common";
import { getTuitionRate } from "@/data/tuition-rates";

export function calculateTuition(input: TuitionInput): TuitionOutput {
  const { ubicacion, modalidad, nivelFormacion, ipcAnual } = input;

  const matriculaBase = getTuitionRate(nivelFormacion, ubicacion, modalidad);
  const ipcSemestral = ipcAnual / 2;

  const periodos: TuitionPeriodData[] = [];

  for (let p = 1; p <= NUM_PERIODOS; p++) {
    const factorIpc = Math.pow(1 + ipcSemestral, p - 1);
    const matriculaAjustada = Math.round(matriculaBase * factorIpc);

    periodos.push({
      periodo: p,
      matriculaAjustada,
      factorIpc,
    });
  }

  return { matriculaBase, ipcSemestral, periodos };
}
