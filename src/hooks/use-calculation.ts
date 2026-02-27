"use client";

import { useState, useCallback } from "react";
import { useVFPAStore } from "@/store/vfpa-store";
import { runStudy } from "@/lib/calculations/orchestrator";
import { VFPAStudyInput } from "@/types/study-input";
import { VFPAStudyOutput } from "@/types/study-output";

export function useCalculation() {
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const store = useVFPAStore();

  const calculate = useCallback((): VFPAStudyOutput | null => {
    setIsCalculating(true);
    setError(null);

    try {
      const input: VFPAStudyInput = {
        programa: store.programParams,
        planEstudios: store.studyPlan,
        matricula: {
          ...store.enrollmentParams,
          duracionSemestres: store.programParams.duracionSemestres,
        },
        tuition: {
          ubicacion: store.programParams.ubicacion,
          modalidad: store.programParams.modalidad,
          nivelFormacion: store.programParams.nivelFormacion,
          ipcAnual: 0.051, // from constants
        },
        personalAdmin: store.adminStaff,
        gastosIndirectos: store.gastosIndirectos,
        inversiones: store.investmentItems,
        config: store.config,
      };

      const results = runStudy(input);
      store.setResults(results);
      return results;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido en el cálculo";
      setError(message);
      return null;
    } finally {
      setIsCalculating(false);
    }
  }, [store]);

  return { calculate, isCalculating, error };
}
