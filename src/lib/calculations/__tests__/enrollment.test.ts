import { describe, it, expect } from "vitest";
import { calculateEnrollment } from "../enrollment";
import { EnrollmentInput } from "@/types/enrollment";

const baseInput: EnrollmentInput = {
  estudiantesPrimeraCohorte: 40,
  periodicidad: "semestral",
  duracionSemestres: 6,
  tasaDesercion: 0.07,
  tasaGraduacion: 0.75,
  pctMatricula0: 0.33,
};

describe("calculateEnrollment", () => {
  it("should produce 24 periods", () => {
    const result = calculateEnrollment(baseInput);
    expect(result.periodos).toHaveLength(24);
  });

  it("should have 40 new students per period (semestral)", () => {
    const result = calculateEnrollment(baseInput);
    expect(result.periodos[0].nuevos).toBe(40);
    expect(result.periodos[5].nuevos).toBe(40);
    expect(result.periodos[23].nuevos).toBe(40);
  });

  it("should have new students only on odd periods (anual)", () => {
    const input: EnrollmentInput = { ...baseInput, periodicidad: "anual" };
    const result = calculateEnrollment(input);
    expect(result.periodos[0].nuevos).toBe(40); // P1 (odd)
    expect(result.periodos[1].nuevos).toBe(0);  // P2 (even)
    expect(result.periodos[2].nuevos).toBe(40); // P3 (odd)
    expect(result.periodos[3].nuevos).toBe(0);  // P4 (even)
  });

  it("should have new students every 4 periods (bianual)", () => {
    const input: EnrollmentInput = { ...baseInput, periodicidad: "bianual" };
    const result = calculateEnrollment(input);
    expect(result.periodos[0].nuevos).toBe(40);  // P1
    expect(result.periodos[1].nuevos).toBe(0);   // P2
    expect(result.periodos[2].nuevos).toBe(0);   // P3
    expect(result.periodos[3].nuevos).toBe(0);   // P4
    expect(result.periodos[4].nuevos).toBe(40);  // P5
  });

  it("should start graduates after duracion + 1 periods", () => {
    const result = calculateEnrollment(baseInput);
    // No graduates in first 6 periods
    for (let i = 0; i < 6; i++) {
      expect(result.periodos[i].graduados).toBe(0);
    }
    // Graduates should start from period 7
    expect(result.periodos[6].graduados).toBeGreaterThanOrEqual(0);
  });

  it("should calculate netos = acumulados - desertores - graduados", () => {
    const result = calculateEnrollment(baseInput);
    for (const p of result.periodos) {
      expect(p.netos).toBe(p.acumulados - p.desertores - p.graduados);
    }
  });

  it("should calculate pagantes = netos - matricula0", () => {
    const result = calculateEnrollment(baseInput);
    for (const p of result.periodos) {
      expect(p.pagantes).toBe(p.netos - p.matricula0);
    }
  });

  it("should track maxEstudiantes correctly", () => {
    const result = calculateEnrollment(baseInput);
    const actualMax = Math.max(...result.periodos.map((p) => p.netos));
    expect(result.maxEstudiantes).toBe(actualMax);
  });

  it("should never produce negative netos", () => {
    const result = calculateEnrollment(baseInput);
    for (const p of result.periodos) {
      expect(p.netos).toBeGreaterThanOrEqual(0);
    }
  });
});
