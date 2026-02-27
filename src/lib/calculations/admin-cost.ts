import { AdminStaffMember, AdminCostOutput, AdminCostPeriodData } from "@/types/admin-cost";
import { NUM_PERIODOS } from "@/types/common";
import { getAdminSalary } from "@/data/admin-salaries";
import { CONSTANTS } from "@/data/constants";

interface AdminCostInput {
  personalAdmin: AdminStaffMember[];
  ipcAnual: number;
  totalProgramas?: number;
}

export function calculateAdminCost(input: AdminCostInput): AdminCostOutput {
  const {
    personalAdmin,
    ipcAnual,
    totalProgramas = CONSTANTS.TOTAL_PROGRAMAS_JIC,
  } = input;

  const ipcSemestral = ipcAnual / 2;
  const periodos: AdminCostPeriodData[] = [];
  let costoTotalProyeccion = 0;

  // Calculate direct admin cost (staff assigned to program)
  const costoDirectoBase = personalAdmin.reduce((sum, member) => {
    const salario = getAdminSalary(member.tipoEscala);
    // salary x quantity x (1 + prestaciones) x dedication x 6 months
    const costoAnual = salario * member.cantidad * (1 + CONSTANTS.FACTOR_PRESTACIONES) * member.dedicacionPct * 6;
    return sum + costoAnual;
  }, 0);

  // Institutional admin cost: (alta_direccion_cost x 6 months) / 34 programs
  // Using rector + vicerrector salaries as high-level admin
  const costoAltaDireccion = (getAdminSalary("directivo_1") + getAdminSalary("directivo_2")) * (1 + CONSTANTS.FACTOR_PRESTACIONES);
  const costoInstitucionalBase = (costoAltaDireccion * 6) / CONSTANTS.PROGRAMAS_ALTA_DIRECCION;

  for (let p = 1; p <= NUM_PERIODOS; p++) {
    // IPC adjustment: grows annually (every 2 semesters), applied at start of each year
    const yearIndex = Math.floor((p - 1) / 2);
    const factorIpc = Math.pow(1 + ipcAnual, yearIndex);

    const costoAdminDirecto = Math.round(costoDirectoBase * factorIpc);
    const costoAdminInstitucional = Math.round(costoInstitucionalBase * factorIpc);

    // Faculty admin: net admin cost x 6 months, grows by IPC, only applies in semester I (odd periods)
    const costoAdminFacultad = p % 2 === 1
      ? Math.round((costoDirectoBase * 0.15) * factorIpc) // 15% overhead for faculty-level
      : 0;

    const costoTotal = costoAdminDirecto + costoAdminInstitucional + costoAdminFacultad;
    costoTotalProyeccion += costoTotal;

    periodos.push({
      periodo: p,
      costoAdminDirecto,
      costoAdminInstitucional,
      costoAdminFacultad,
      costoTotal,
    });
  }

  return { periodos, costoTotalProyeccion };
}
