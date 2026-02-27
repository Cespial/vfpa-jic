"use client";

import { useState, useCallback } from "react";
import { SubjectDefinition } from "@/types/faculty-cost";

interface UploadResult {
  subjects: SubjectDefinition[];
  warnings: string[];
}

export function useExcelUpload() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UploadResult | null>(null);

  const processFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);

    try {
      const { parseStudyPlan } = await import("@/lib/excel/study-plan-parser");
      const { validateStudyPlan } = await import("@/lib/excel/study-plan-validator");

      const buffer = await file.arrayBuffer();
      const parsed = parseStudyPlan(buffer);
      const validated = validateStudyPlan(parsed);

      setResult(validated);
      return validated;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error procesando archivo Excel";
      setError(message);
      return null;
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { processFile, isProcessing, error, result, reset };
}
