export type Periodicidad = "semestral" | "anual" | "bianual";
export type NivelFormacion = "tecnica_profesional" | "tecnologia" | "profesional_universitario" | "especializacion_tecnologica" | "especializacion" | "maestria";
export type Ubicacion = "medellin" | "rionegro" | "apartado";
export type Modalidad = "presencial" | "virtual";
export type TipoDocente = "regular" | "ocasional" | "catedra";
export type CategoriaInversion = "edificaciones" | "instalaciones" | "mobiliario" | "equipos" | "software" | "bibliografico" | "otros";

export const NUM_PERIODOS = 24;
export type PeriodArray<T> = T[] & { length: 24 };

// Helper to create a 24-element array
export function createPeriodArray<T>(fill: T): T[] {
  return Array.from({ length: NUM_PERIODOS }, () => fill);
}
