export interface ColumnMapping {
  semestre: string | null;
  nombre: string | null;
  horasSemanales: string | null;
  grupos: string | null;
  tipoDocente: string | null;
  grado: string | null;
  creditos: string | null;
}

const FIELD_PATTERNS: Record<keyof ColumnMapping, RegExp[]> = {
  semestre: [/semestre/i, /sem/i, /periodo/i, /nivel/i],
  nombre: [/nombre/i, /asignatura/i, /materia/i, /curso/i, /subject/i],
  horasSemanales: [/hora/i, /horas.*semana/i, /h\.?\s*sem/i, /intensidad/i, /horas_semanales/i],
  grupos: [/grupo/i, /grupos/i, /num.*grupo/i, /no.*grupo/i, /secciones/i],
  tipoDocente: [/tipo.*docente/i, /tipo/i, /vinculac/i, /contratac/i, /docente/i],
  grado: [/grado/i, /escal/i, /categor/i, /nivel.*salarial/i, /grade/i],
  creditos: [/credito/i, /crédito/i, /credit/i],
};

export function autoMapColumns(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {
    semestre: null,
    nombre: null,
    horasSemanales: null,
    grupos: null,
    tipoDocente: null,
    grado: null,
    creditos: null,
  };

  for (const field of Object.keys(FIELD_PATTERNS) as (keyof ColumnMapping)[]) {
    const patterns = FIELD_PATTERNS[field];
    for (const header of headers) {
      const normalizedHeader = header.trim();
      for (const pattern of patterns) {
        if (pattern.test(normalizedHeader)) {
          mapping[field] = normalizedHeader;
          break;
        }
      }
      if (mapping[field]) break;
    }
  }

  return mapping;
}

export function getMissingRequiredFields(mapping: ColumnMapping): string[] {
  const required: (keyof ColumnMapping)[] = [
    "semestre",
    "nombre",
    "horasSemanales",
    "tipoDocente",
    "grado",
  ];
  return required.filter((field) => !mapping[field]);
}
