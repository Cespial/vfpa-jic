"use client";

import { useCallback } from "react";
import { Upload, FileSpreadsheet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ExcelDropzoneProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
}

export function ExcelDropzone({ onFileSelected, isProcessing }: ExcelDropzoneProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && (file.name.endsWith(".xlsx") || file.name.endsWith(".xls"))) {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFileSelected(file);
    },
    [onFileSelected]
  );

  return (
    <Card
      className="border-2 border-dashed border-green-300 hover:border-green-500 transition-colors cursor-pointer"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <CardContent className="flex flex-col items-center justify-center py-10">
        <label className="cursor-pointer text-center">
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={handleChange}
            className="hidden"
            disabled={isProcessing}
          />
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto mb-4" />
              <p className="text-sm text-gray-500">Procesando archivo...</p>
            </>
          ) : (
            <>
              <Upload className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-1">
                Arrastra tu archivo Excel aquí
              </p>
              <p className="text-sm text-gray-500 mb-4">
                o haz clic para seleccionar (.xlsx, .xls)
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-green-700 bg-green-50 px-3 py-1.5 rounded-full">
                <FileSpreadsheet className="h-3 w-3" />
                Plan de estudios con asignaturas
              </div>
            </>
          )}
        </label>
      </CardContent>
    </Card>
  );
}
