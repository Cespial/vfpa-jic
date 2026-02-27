import { SubjectDefinition, } from "@/types/faculty-cost";
import { TipoDocente } from "@/types/common";
import { ParsedStudyPlan } from "./study-plan-parser";
import { autoMapColumns } from "./column-mapper";

interface ValidationResult {
  subjects: SubjectDefinition[];
  warnings: string[];
}

function parseTipoDocente(value: string | number | undefined): TipoDocente {
  const str = String(value).toLowerCase().trim();
  if (str.includes("regular") || str.includes("planta") || str === "r") return "regular";
  if (str.includes("ocasional") || str === "o") return "ocasional";
  if (str.includes("catedra") || str.includes("cátedra") || str === "c") return "catedra";
  return "catedra"; // default
}

export function validateStudyPlan(parsed: ParsedStudyPlan): ValidationResult {
  const mapping = autoMapColumns(parsed.headers);
  const warnings: string[] = [];
  const subjects: SubjectDefinition[] = [];

  parsed.rows.forEach((row, index) => {
    const rowNum = index + 2; // Excel row (1-indexed + header)

    // Extract values using mapping
    const semestreRaw = mapping.semestre ? row[mapping.semestre] : undefined;
    const nombreRaw = mapping.nombre ? row[mapping.nombre] : undefined;
    const horasRaw = mapping.horasSemanales ? row[mapping.horasSemanales] : undefined;
    const gruposRaw = mapping.grupos ? row[mapping.grupos] : undefined;
    const tipoRaw = mapping.tipoDocente ? row[mapping.tipoDocente] : undefined;
    const gradoRaw = mapping.grado ? row[mapping.grado] : undefined;
    const creditosRaw = mapping.creditos ? row[mapping.creditos] : undefined;

    // Parse semestre
    const semestre = Number(semestreRaw);
    if (isNaN(semestre) || semestre < 1) {
      warnings.push(`Fila ${rowNum}: Semestre inválido "${semestreRaw}", se omite`);
      return;
    }

    // Parse nombre
    const nombre = String(nombreRaw || "").trim();
    if (!nombre) {
      warnings.push(`Fila ${rowNum}: Nombre vacío, se omite`);
      return;
    }

    // Parse hours
    const horasSemanales = Number(horasRaw) || 4;
    if (!horasRaw) {
      warnings.push(`Fila ${rowNum}: Horas no encontradas, usando 4`);
    }

    // Parse groups
    const grupos = Number(gruposRaw) || 1;

    // Parse tipo docente
    const tipoDocente = parseTipoDocente(tipoRaw);

    // Parse grado
    const grado = Number(gradoRaw) || 1;

    // Parse creditos
    const creditos = creditosRaw ? Number(creditosRaw) : undefined;

    subjects.push({
      semestre,
      nombre,
      horasSemanales,
      grupos,
      tipoDocente,
      grado,
      creditos,
    });
  });

  if (subjects.length === 0) {
    warnings.push("No se encontraron asignaturas válidas en el archivo");
  }

  return { subjects, warnings };
}
