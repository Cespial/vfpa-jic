import { NivelFormacion, Ubicacion, Modalidad } from "@/types/common";

export interface TuitionRate {
  nivel: NivelFormacion;
  ubicacion: Ubicacion;
  modalidad: Modalidad;
  matriculaSemestral: number;
}

export const TUITION_RATES: TuitionRate[] = [
  // Medellin Presencial
  { nivel: "tecnica_profesional", ubicacion: "medellin", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "tecnologia", ubicacion: "medellin", modalidad: "presencial", matriculaSemestral: 993_005 },
  { nivel: "profesional_universitario", ubicacion: "medellin", modalidad: "presencial", matriculaSemestral: 1_158_506 },
  { nivel: "especializacion_tecnologica", ubicacion: "medellin", modalidad: "presencial", matriculaSemestral: 1_489_507 },
  { nivel: "especializacion", ubicacion: "medellin", modalidad: "presencial", matriculaSemestral: 2_482_512 },
  { nivel: "maestria", ubicacion: "medellin", modalidad: "presencial", matriculaSemestral: 3_310_016 },
  // Medellin Virtual
  { nivel: "tecnica_profesional", ubicacion: "medellin", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "tecnologia", ubicacion: "medellin", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "profesional_universitario", ubicacion: "medellin", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "especializacion_tecnologica", ubicacion: "medellin", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "especializacion", ubicacion: "medellin", modalidad: "virtual", matriculaSemestral: 1_489_507 },
  { nivel: "maestria", ubicacion: "medellin", modalidad: "virtual", matriculaSemestral: 2_482_512 },
  // Rionegro Presencial - flat rate
  { nivel: "tecnica_profesional", ubicacion: "rionegro", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "tecnologia", ubicacion: "rionegro", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "profesional_universitario", ubicacion: "rionegro", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "especializacion_tecnologica", ubicacion: "rionegro", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "especializacion", ubicacion: "rionegro", modalidad: "presencial", matriculaSemestral: 2_482_512 },
  { nivel: "maestria", ubicacion: "rionegro", modalidad: "presencial", matriculaSemestral: 3_310_016 },
  // Rionegro Virtual
  { nivel: "tecnica_profesional", ubicacion: "rionegro", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "tecnologia", ubicacion: "rionegro", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "profesional_universitario", ubicacion: "rionegro", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "especializacion_tecnologica", ubicacion: "rionegro", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "especializacion", ubicacion: "rionegro", modalidad: "virtual", matriculaSemestral: 1_489_507 },
  { nivel: "maestria", ubicacion: "rionegro", modalidad: "virtual", matriculaSemestral: 2_482_512 },
  // Apartado Presencial - flat rate
  { nivel: "tecnica_profesional", ubicacion: "apartado", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "tecnologia", ubicacion: "apartado", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "profesional_universitario", ubicacion: "apartado", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "especializacion_tecnologica", ubicacion: "apartado", modalidad: "presencial", matriculaSemestral: 827_504 },
  { nivel: "especializacion", ubicacion: "apartado", modalidad: "presencial", matriculaSemestral: 2_482_512 },
  { nivel: "maestria", ubicacion: "apartado", modalidad: "presencial", matriculaSemestral: 3_310_016 },
  // Apartado Virtual
  { nivel: "tecnica_profesional", ubicacion: "apartado", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "tecnologia", ubicacion: "apartado", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "profesional_universitario", ubicacion: "apartado", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "especializacion_tecnologica", ubicacion: "apartado", modalidad: "virtual", matriculaSemestral: 563_696 },
  { nivel: "especializacion", ubicacion: "apartado", modalidad: "virtual", matriculaSemestral: 1_489_507 },
  { nivel: "maestria", ubicacion: "apartado", modalidad: "virtual", matriculaSemestral: 2_482_512 },
];

export function getTuitionRate(
  nivel: NivelFormacion,
  ubicacion: Ubicacion,
  modalidad: Modalidad
): number {
  const entry = TUITION_RATES.find(
    (r) => r.nivel === nivel && r.ubicacion === ubicacion && r.modalidad === modalidad
  );
  if (!entry)
    throw new Error(
      `Tarifa de matrícula no encontrada para ${nivel}/${ubicacion}/${modalidad}`
    );
  return entry.matriculaSemestral;
}
