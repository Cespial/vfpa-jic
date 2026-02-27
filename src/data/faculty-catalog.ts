export interface Facultad {
  id: string;
  nombre: string;
  programas: {
    nombre: string;
    nivel: string;
    estudiantes: number;
  }[];
}

export const FACULTY_CATALOG: Facultad[] = [
  {
    id: "ingenieria",
    nombre: "Facultad de Ingenierías",
    programas: [
      { nombre: "Ingeniería de Productividad y Calidad", nivel: "profesional_universitario", estudiantes: 450 },
      { nombre: "Ingeniería en Higiene y Seguridad Ocupacional", nivel: "profesional_universitario", estudiantes: 380 },
      { nombre: "Ingeniería Informática", nivel: "profesional_universitario", estudiantes: 520 },
      { nombre: "Ingeniería de Software", nivel: "profesional_universitario", estudiantes: 410 },
      { nombre: "Tecnología en Análisis de Costos y Presupuestos", nivel: "tecnologia", estudiantes: 280 },
      { nombre: "Tecnología en Instrumentación Industrial", nivel: "tecnologia", estudiantes: 220 },
      { nombre: "Tecnología en Sistemas de Información", nivel: "tecnologia", estudiantes: 350 },
      { nombre: "Tecnología en Desarrollo de Software", nivel: "tecnologia", estudiantes: 310 },
    ],
  },
  {
    id: "ciencias_agrarias",
    nombre: "Facultad de Ciencias Agrarias",
    programas: [
      { nombre: "Ingeniería Agropecuaria", nivel: "profesional_universitario", estudiantes: 320 },
      { nombre: "Tecnología Agropecuaria", nivel: "tecnologia", estudiantes: 250 },
      { nombre: "Biotecnología", nivel: "profesional_universitario", estudiantes: 180 },
      { nombre: "Tecnología en Gestión del Recurso Hídrico", nivel: "tecnologia", estudiantes: 150 },
    ],
  },
  {
    id: "ciencias_basicas",
    nombre: "Facultad de Ciencias Básicas, Sociales y Humanas",
    programas: [
      { nombre: "Profesional en Deporte", nivel: "profesional_universitario", estudiantes: 380 },
      { nombre: "Licenciatura en Matemáticas y Estadística", nivel: "profesional_universitario", estudiantes: 200 },
      { nombre: "Licenciatura en Educación Física", nivel: "profesional_universitario", estudiantes: 290 },
      { nombre: "Tecnología en Regencia de Farmacia", nivel: "tecnologia", estudiantes: 340 },
    ],
  },
  {
    id: "administracion",
    nombre: "Facultad de Administración",
    programas: [
      { nombre: "Administración de Empresas", nivel: "profesional_universitario", estudiantes: 580 },
      { nombre: "Administración Financiera", nivel: "profesional_universitario", estudiantes: 420 },
      { nombre: "Contaduría Pública", nivel: "profesional_universitario", estudiantes: 490 },
      { nombre: "Tecnología en Gestión Empresarial", nivel: "tecnologia", estudiantes: 310 },
      { nombre: "Tecnología en Costos y Auditoría", nivel: "tecnologia", estudiantes: 270 },
      { nombre: "Tecnología en Gestión de Comercio Exterior y Logística", nivel: "tecnologia", estudiantes: 230 },
      { nombre: "Tecnología en Gestión del Talento Humano", nivel: "tecnologia", estudiantes: 190 },
    ],
  },
  {
    id: "comunicacion",
    nombre: "Facultad de Comunicación Audiovisual",
    programas: [
      { nombre: "Comunicación Audiovisual", nivel: "profesional_universitario", estudiantes: 350 },
      { nombre: "Tecnología en Comunicación Gráfica", nivel: "tecnologia", estudiantes: 280 },
      { nombre: "Tecnología en Animación Digital", nivel: "tecnologia", estudiantes: 260 },
    ],
  },
  {
    id: "posgrados",
    nombre: "Facultad de Posgrados",
    programas: [
      { nombre: "Especialización en Gestión Empresarial", nivel: "especializacion", estudiantes: 120 },
      { nombre: "Especialización en Gerencia de Producción y Operaciones", nivel: "especializacion", estudiantes: 90 },
      { nombre: "Especialización en Seguridad y Salud en el Trabajo", nivel: "especializacion", estudiantes: 150 },
      { nombre: "Maestría en Gestión Tecnológica", nivel: "maestria", estudiantes: 60 },
      { nombre: "Maestría en Gestión Energética Industrial", nivel: "maestria", estudiantes: 45 },
    ],
  },
];

export const TOTAL_ESTUDIANTES = FACULTY_CATALOG.reduce(
  (sum, f) => sum + f.programas.reduce((s, p) => s + p.estudiantes, 0),
  0
);
