import { SubjectDefinition, FacultyCostOutput, FacultyCostPeriodData } from "@/types/faculty-cost";
import { NUM_PERIODOS } from "@/types/common";
import { getSalaryByGrade } from "@/data/salary-scales";
import { getCatedraRate } from "@/data/catedra-rates";
import { CONSTANTS } from "@/data/constants";

interface FacultyCostInput {
  planEstudios: SubjectDefinition[];
  duracionSemestres: number;
  excelCompatMode: boolean;
}

/**
 * Calculate cost for a single subject.
 * For Regular/Ocasional: hours x ((salary + salary x 0.6629) / 160)
 * For Catedra (corrected): hours x rate x 1.49162
 * For Catedra (excel compat - bug): hours x rate + rate x 0.49162
 */
function calculateSubjectCost(
  subject: SubjectDefinition,
  excelCompatMode: boolean
): number {
  const totalHoras = subject.horasSemanales * subject.grupos * 16; // 16 weeks per semester

  if (subject.tipoDocente === "regular" || subject.tipoDocente === "ocasional") {
    const salario = getSalaryByGrade(subject.grado);
    const costoHora = (salario + salario * CONSTANTS.FACTOR_PRESTACIONES) / CONSTANTS.HORAS_MES;
    return Math.round(totalHoras * costoHora);
  }

  // Catedra
  const tarifa = getCatedraRate(subject.grado);
  if (excelCompatMode) {
    // Bug del Excel: horas x tarifa + tarifa x 0.49162 (solo aplica CP a 1 hora)
    return Math.round(totalHoras * tarifa + tarifa * CONSTANTS.FACTOR_CATEDRA_CP);
  }
  // Corrected: horas x tarifa x (1 + 0.49162)
  return Math.round(totalHoras * tarifa * (1 + CONSTANTS.FACTOR_CATEDRA_CP));
}

export function calculateFacultyCost(input: FacultyCostInput): FacultyCostOutput {
  const { planEstudios, duracionSemestres, excelCompatMode } = input;

  const periodos: FacultyCostPeriodData[] = [];
  let costoTotalProyeccion = 0;

  for (let p = 1; p <= NUM_PERIODOS; p++) {
    // In period p, we teach semesters 1..min(p, duracion)
    // As the program fills up, more semesters are being taught simultaneously
    const maxSemestre = Math.min(p, duracionSemestres);

    const asignaturasActivas = planEstudios.filter(
      (s) => s.semestre >= 1 && s.semestre <= maxSemestre
    );

    const detalle = asignaturasActivas.map((s) => ({
      asignatura: s.nombre,
      semestre: s.semestre,
      costo: calculateSubjectCost(s, excelCompatMode),
      tipo: s.tipoDocente,
    }));

    const costoDocentes = detalle.reduce((sum, d) => sum + d.costo, 0);
    costoTotalProyeccion += costoDocentes;

    periodos.push({
      periodo: p,
      costoDocentes,
      numAsignaturas: asignaturasActivas.length,
      detalle,
    });
  }

  return { periodos, costoTotalProyeccion };
}
