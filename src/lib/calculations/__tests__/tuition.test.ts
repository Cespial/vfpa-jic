import { describe, it, expect } from "vitest";
import { calculateTuition } from "../tuition";
import { TuitionInput } from "@/types/tuition";

describe("calculateTuition", () => {
  const baseInput: TuitionInput = {
    ubicacion: "medellin",
    modalidad: "presencial",
    nivelFormacion: "tecnologia",
    ipcAnual: 0.051,
  };

  it("should produce 24 periods", () => {
    const result = calculateTuition(baseInput);
    expect(result.periodos).toHaveLength(24);
  });

  it("should have correct base tuition for tecnologia medellin presencial", () => {
    const result = calculateTuition(baseInput);
    expect(result.matriculaBase).toBe(993_005);
  });

  it("should calculate semestral IPC correctly", () => {
    const result = calculateTuition(baseInput);
    expect(result.ipcSemestral).toBeCloseTo(0.0255, 4);
  });

  it("should apply compound IPC growth", () => {
    const result = calculateTuition(baseInput);
    // Period 1 should be base (factor = 1)
    expect(result.periodos[0].matriculaAjustada).toBe(result.matriculaBase);
    // Period 2 should be higher
    expect(result.periodos[1].matriculaAjustada).toBeGreaterThan(result.matriculaBase);
    // Each period should be >= previous
    for (let i = 1; i < result.periodos.length; i++) {
      expect(result.periodos[i].matriculaAjustada).toBeGreaterThanOrEqual(
        result.periodos[i - 1].matriculaAjustada
      );
    }
  });

  it("should use flat rate for rionegro presencial", () => {
    const input: TuitionInput = {
      ...baseInput,
      ubicacion: "rionegro",
      nivelFormacion: "profesional_universitario",
    };
    const result = calculateTuition(input);
    expect(result.matriculaBase).toBe(827_504);
  });

  it("should use virtual rate for virtual modality", () => {
    const input: TuitionInput = {
      ...baseInput,
      modalidad: "virtual",
      nivelFormacion: "tecnologia",
    };
    const result = calculateTuition(input);
    expect(result.matriculaBase).toBe(563_696);
  });
});
