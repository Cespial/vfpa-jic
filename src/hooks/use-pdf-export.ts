"use client";

import { useState, useCallback } from "react";
import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";

export function usePdfExport() {
  const [isExporting, setIsExporting] = useState(false);

  const exportPdf = useCallback(
    async (output: VFPAStudyOutput, programa: ProgramParams) => {
      setIsExporting(true);
      try {
        const { generatePdf } = await import("@/lib/pdf/pdf-generator");
        generatePdf(output, programa);
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  return { exportPdf, isExporting };
}
