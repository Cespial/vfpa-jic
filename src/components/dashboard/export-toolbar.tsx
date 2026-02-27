"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";
import { SubjectDefinition } from "@/types/faculty-cost";
import { usePdfExport } from "@/hooks/use-pdf-export";
import { FileSpreadsheet, FileText, Download } from "lucide-react";

interface ExportToolbarProps {
  output: VFPAStudyOutput;
  programa: ProgramParams;
  planEstudios: SubjectDefinition[];
}

export function ExportToolbar({ output, programa, planEstudios }: ExportToolbarProps) {
  const { exportPdf, isExporting: isExportingPdf } = usePdfExport();
  const [isExportingExcel, setIsExportingExcel] = useState(false);

  const handleExcelExport = async () => {
    setIsExportingExcel(true);
    try {
      const { exportWorkbook } = await import("@/lib/excel/export-workbook");
      await exportWorkbook(output, programa, planEstudios);
    } finally {
      setIsExportingExcel(false);
    }
  };

  return (
    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border">
      <Download className="h-5 w-5 text-gray-500" />
      <span className="text-sm font-medium text-gray-700 mr-2">Exportar:</span>
      <Button
        variant="outline"
        size="sm"
        onClick={handleExcelExport}
        disabled={isExportingExcel}
      >
        <FileSpreadsheet className="h-4 w-4 mr-2" />
        {isExportingExcel ? "Generando..." : "Excel"}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => exportPdf(output, programa)}
        disabled={isExportingPdf}
      >
        <FileText className="h-4 w-4 mr-2" />
        {isExportingPdf ? "Generando..." : "PDF"}
      </Button>
    </div>
  );
}
