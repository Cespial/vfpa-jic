import { SubjectDefinition } from "./faculty-cost";
import { EnrollmentInput } from "./enrollment";
import { TuitionInput } from "./tuition";
import { AdminStaffMember } from "./admin-cost";
import { BudgetConcept } from "./indirect-expenses";
import { InvestmentItem } from "./investment";
import { NivelFormacion, Ubicacion, Modalidad } from "./common";

export interface ProgramParams {
  nombre: string;
  facultad: string;
  ubicacion: Ubicacion;
  modalidad: Modalidad;
  creditos: number;
  duracionSemestres: number;
  nivelFormacion: NivelFormacion;
  anoInicio: number;
}

export interface VFPAStudyInput {
  programa: ProgramParams;
  planEstudios: SubjectDefinition[];
  matricula: EnrollmentInput;
  tuition: TuitionInput;
  personalAdmin: AdminStaffMember[];
  gastosIndirectos: {
    totalEgresosJIC: number;
    totalProgramas: number;
    conceptos: BudgetConcept[];
  };
  inversiones: InvestmentItem[];
  config: {
    excelCompatMode: boolean;
  };
}
