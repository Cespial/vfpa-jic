import { FACULTY_CATALOG } from "./faculty-catalog";

export const UBICACIONES = [
  { value: "medellin", label: "Medellín" },
  { value: "rionegro", label: "Rionegro" },
  { value: "apartado", label: "Apartadó" },
] as const;

export const MODALIDADES = [
  { value: "presencial", label: "Presencial" },
  { value: "virtual", label: "Virtual" },
] as const;

export const NIVELES_FORMACION = [
  { value: "tecnica_profesional", label: "Técnica Profesional" },
  { value: "tecnologia", label: "Tecnología" },
  { value: "profesional_universitario", label: "Profesional Universitario" },
  { value: "especializacion_tecnologica", label: "Especialización Tecnológica" },
  { value: "especializacion", label: "Especialización" },
  { value: "maestria", label: "Maestría" },
] as const;

export const PERIODICIDADES = [
  { value: "semestral", label: "Semestral" },
  { value: "anual", label: "Anual" },
  { value: "bianual", label: "Bianual (cada 2 años)" },
] as const;

export const TIPOS_DOCENTE = [
  { value: "regular", label: "Planta (Regular)" },
  { value: "ocasional", label: "Ocasional" },
  { value: "catedra", label: "Cátedra" },
] as const;

export const CATEGORIAS_INVERSION = [
  { value: "edificaciones", label: "Edificaciones" },
  { value: "instalaciones", label: "Instalaciones" },
  { value: "mobiliario", label: "Mobiliario" },
  { value: "equipos", label: "Equipos" },
  { value: "software", label: "Software" },
  { value: "bibliografico", label: "Material Bibliográfico" },
  { value: "otros", label: "Otros" },
] as const;

export const FACULTADES = FACULTY_CATALOG.map((f) => ({
  value: f.id,
  label: f.nombre,
}));

export const CARGOS_ADMIN = [
  { value: "directivo_3", label: "Decano" },
  { value: "directivo_4", label: "Director de Programa" },
  { value: "profesional_1", label: "Profesional Universitario" },
  { value: "profesional_2", label: "Profesional Especializado" },
  { value: "tecnico_1", label: "Técnico" },
  { value: "tecnico_2", label: "Técnico Operativo" },
  { value: "asistencial_1", label: "Auxiliar Administrativo" },
  { value: "asistencial_2", label: "Secretario" },
] as const;
