import { EnrollmentInput, EnrollmentOutput, EnrollmentPeriodData } from "@/types/enrollment";
import { NUM_PERIODOS } from "@/types/common";

export function calculateEnrollment(input: EnrollmentInput): EnrollmentOutput {
  const {
    estudiantesPrimeraCohorte,
    periodicidad,
    duracionSemestres,
    tasaDesercion,
    tasaGraduacion,
    pctMatricula0,
  } = input;

  const periodos: EnrollmentPeriodData[] = [];
  let maxEstudiantes = 0;
  let totalGraduados = 0;

  for (let p = 1; p <= NUM_PERIODOS; p++) {
    const prevNetos = p > 1 ? periodos[p - 2].netos : 0;

    // Determine new students based on periodicity
    let nuevos = 0;
    if (periodicidad === "semestral") {
      nuevos = estudiantesPrimeraCohorte;
    } else if (periodicidad === "anual") {
      // New students enter every 2 semesters (odd periods: 1, 3, 5...)
      nuevos = p % 2 === 1 ? estudiantesPrimeraCohorte : 0;
    } else if (periodicidad === "bianual") {
      // New students every 4 semesters (periods 1, 5, 9...)
      nuevos = (p - 1) % 4 === 0 ? estudiantesPrimeraCohorte : 0;
    }

    const acumulados = nuevos + prevNetos;

    // Dropouts from previous net students
    const desertores = Math.round(prevNetos * tasaDesercion);

    // Graduates start from period (duracion + 1)
    let graduados = 0;
    if (p > duracionSemestres) {
      // Graduate a percentage of the net students from the cohort that should be graduating
      const cohortePeriodo = p - duracionSemestres;
      if (cohortePeriodo >= 1 && cohortePeriodo <= periodos.length) {
        const netosCohorte = periodos[cohortePeriodo - 1].netos;
        graduados = Math.round(netosCohorte * tasaGraduacion / duracionSemestres);
      }
      // Ensure we don't graduate more than available
      graduados = Math.min(graduados, acumulados - desertores);
      graduados = Math.max(graduados, 0);
    }

    const netos = acumulados - desertores - graduados;
    const matricula0 = Math.round(netos * pctMatricula0);
    const pagantes = netos - matricula0;

    totalGraduados += graduados;
    maxEstudiantes = Math.max(maxEstudiantes, netos);

    periodos.push({
      periodo: p,
      nuevos,
      acumulados,
      desertores,
      graduados,
      netos,
      matricula0,
      pagantes,
    });
  }

  return { periodos, totalGraduados, maxEstudiantes };
}
