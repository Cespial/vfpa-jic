import * as XLSX from "xlsx";

export interface RawStudyPlanRow {
  [key: string]: string | number | undefined;
}

export interface ParsedStudyPlan {
  rows: RawStudyPlanRow[];
  headers: string[];
  sheetName: string;
}

export function parseStudyPlan(buffer: ArrayBuffer): ParsedStudyPlan {
  const workbook = XLSX.read(buffer, { type: "array" });

  // Use first sheet
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    throw new Error("El archivo Excel está vacío");
  }

  const sheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json<RawStudyPlanRow>(sheet, {
    defval: "",
  });

  if (jsonData.length === 0) {
    throw new Error("La hoja de cálculo no contiene datos");
  }

  // Extract headers from first row keys
  const headers = Object.keys(jsonData[0]);

  return {
    rows: jsonData,
    headers,
    sheetName,
  };
}
