import { z } from "zod";

export const subjectSchema = z.object({
  semestre: z.number().int().min(1).max(12),
  nombre: z.string().min(1, "Nombre requerido"),
  horasSemanales: z.number().min(1, "Mínimo 1 hora"),
  grupos: z.number().int().min(1, "Mínimo 1 grupo"),
  tipoDocente: z.enum(["regular", "ocasional", "catedra"]),
  grado: z.number().int().min(1),
  creditos: z.number().optional(),
});

export const programParamsSchema = z.object({
  nombre: z.string().min(1, "Nombre del programa requerido"),
  facultad: z.string().min(1, "Facultad requerida"),
  ubicacion: z.enum(["medellin", "rionegro", "apartado"]),
  modalidad: z.enum(["presencial", "virtual"]),
  creditos: z.number().int().min(1),
  duracionSemestres: z.number().int().min(1).max(12),
  nivelFormacion: z.enum([
    "tecnica_profesional",
    "tecnologia",
    "profesional_universitario",
    "especializacion_tecnologica",
    "especializacion",
    "maestria",
  ]),
  anoInicio: z.number().int().min(2020).max(2040),
});

export const enrollmentParamsSchema = z.object({
  estudiantesPrimeraCohorte: z.number().int().min(1, "Mínimo 1 estudiante"),
  periodicidad: z.enum(["semestral", "anual", "bianual"]),
  duracionSemestres: z.number().int().min(1),
  tasaDesercion: z.number().min(0).max(1),
  tasaGraduacion: z.number().min(0).max(1),
  pctMatricula0: z.number().min(0).max(1),
});

export const adminStaffSchema = z.object({
  id: z.string(),
  cargo: z.string().min(1),
  cantidad: z.number().int().min(0),
  dedicacionPct: z.number().min(0).max(1),
  tipoEscala: z.string().min(1),
});

export const investmentItemSchema = z.object({
  id: z.string(),
  categoria: z.enum([
    "edificaciones",
    "instalaciones",
    "mobiliario",
    "equipos",
    "software",
    "bibliografico",
    "otros",
  ]),
  descripcion: z.string().min(1),
  montos: z.array(z.number().min(0)),
});

export const studyInputSchema = z.object({
  programa: programParamsSchema,
  planEstudios: z.array(subjectSchema).min(1, "Al menos una asignatura requerida"),
  matricula: enrollmentParamsSchema,
  tuition: z.object({
    ubicacion: z.enum(["medellin", "rionegro", "apartado"]),
    modalidad: z.enum(["presencial", "virtual"]),
    nivelFormacion: z.enum([
      "tecnica_profesional",
      "tecnologia",
      "profesional_universitario",
      "especializacion_tecnologica",
      "especializacion",
      "maestria",
    ]),
    ipcAnual: z.number().min(0).max(0.5),
  }),
  personalAdmin: z.array(adminStaffSchema),
  gastosIndirectos: z.object({
    totalEgresosJIC: z.number().min(0),
    totalProgramas: z.number().int().min(1),
    conceptos: z.array(z.object({
      codigo: z.string(),
      nombre: z.string(),
      porcentajeHistorico: z.number(),
      aplicaInfraestructura: z.boolean(),
      selected: z.boolean(),
      montoOverride: z.number().optional(),
    })),
  }),
  inversiones: z.array(investmentItemSchema),
  config: z.object({
    excelCompatMode: z.boolean(),
  }),
});
