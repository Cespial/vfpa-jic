import { describe, it, expect } from "vitest";
import { calculateFacultyCost } from "../faculty-cost";
import { SubjectDefinition } from "@/types/faculty-cost";

describe("calculateFacultyCost", () => {
  const samplePlan: SubjectDefinition[] = [
    {
      semestre: 1,
      nombre: "Matemáticas I",
      horasSemanales: 4,
      grupos: 1,
      tipoDocente: "catedra",
      grado: 3,
    },
    {
      semestre: 2,
      nombre: "Matemáticas II",
      horasSemanales: 4,
      grupos: 1,
      tipoDocente: "catedra",
      grado: 3,
    },
    {
      semestre: 1,
      nombre: "Programación I",
      horasSemanales: 6,
      grupos: 1,
      tipoDocente: "regular",
      grado: 5,
    },
  ];

  it("should produce 24 periods", () => {
    const result = calculateFacultyCost({
      planEstudios: samplePlan,
      duracionSemestres: 6,
      excelCompatMode: false,
    });
    expect(result.periodos).toHaveLength(24);
  });

  it("period 1 should only include semester 1 subjects", () => {
    const result = calculateFacultyCost({
      planEstudios: samplePlan,
      duracionSemestres: 6,
      excelCompatMode: false,
    });
    expect(result.periodos[0].numAsignaturas).toBe(2); // Mat I + Prog I
  });

  it("period 2 should include semesters 1 and 2", () => {
    const result = calculateFacultyCost({
      planEstudios: samplePlan,
      duracionSemestres: 6,
      excelCompatMode: false,
    });
    expect(result.periodos[1].numAsignaturas).toBe(3); // Mat I + Prog I + Mat II
  });

  it("catedra cost should differ between compat and corrected mode", () => {
    const catedraPlan: SubjectDefinition[] = [
      {
        semestre: 1,
        nombre: "Test Catedra",
        horasSemanales: 4,
        grupos: 1,
        tipoDocente: "catedra",
        grado: 1,
      },
    ];

    const corrected = calculateFacultyCost({
      planEstudios: catedraPlan,
      duracionSemestres: 6,
      excelCompatMode: false,
    });

    const compat = calculateFacultyCost({
      planEstudios: catedraPlan,
      duracionSemestres: 6,
      excelCompatMode: true,
    });

    // They should produce different costs for catedra (bug vs corrected)
    expect(corrected.periodos[0].costoDocentes).not.toBe(
      compat.periodos[0].costoDocentes
    );
  });

  it("regular docente cost should use salary + prestaciones formula", () => {
    const regularPlan: SubjectDefinition[] = [
      {
        semestre: 1,
        nombre: "Test Regular",
        horasSemanales: 4,
        grupos: 1,
        tipoDocente: "regular",
        grado: 1,
      },
    ];

    const result = calculateFacultyCost({
      planEstudios: regularPlan,
      duracionSemestres: 6,
      excelCompatMode: false,
    });

    // Grado 1 = $3,200,000
    // costoHora = (3200000 + 3200000 * 0.6629) / 160 = 5321,200 / 160 = 33257.5
    // totalHoras = 4 * 1 * 16 = 64
    // costo = 64 * 33257.5 = 2,128,480
    expect(result.periodos[0].costoDocentes).toBeCloseTo(2_128_480, -2);
  });
});
