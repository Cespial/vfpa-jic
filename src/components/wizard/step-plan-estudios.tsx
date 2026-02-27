"use client";

import { useState } from "react";
import { useVFPAStore } from "@/store/vfpa-store";
import { useExcelUpload } from "@/hooks/use-excel-upload";
import { ExcelDropzone } from "@/components/upload/excel-dropzone";
import { ExcelPreviewTable } from "@/components/upload/excel-preview-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubjectDefinition } from "@/types/faculty-cost";
import { TipoDocente } from "@/types/common";
import { TIPOS_DOCENTE } from "@/data/dropdowns";
import { Plus, Trash2, FileSpreadsheet } from "lucide-react";

export function StepPlanEstudios() {
  const { studyPlan, setStudyPlan } = useVFPAStore();
  const { processFile, isProcessing, error, result } = useExcelUpload();
  const [mode, setMode] = useState<"upload" | "manual">(
    studyPlan.length > 0 ? "manual" : "upload"
  );

  const handleFileSelected = async (file: File) => {
    const res = await processFile(file);
    if (res) {
      setStudyPlan(res.subjects);
      setMode("manual");
    }
  };

  const addSubject = () => {
    const newSubject: SubjectDefinition = {
      semestre: 1,
      nombre: "",
      horasSemanales: 4,
      grupos: 1,
      tipoDocente: "catedra",
      grado: 1,
    };
    setStudyPlan([...studyPlan, newSubject]);
  };

  const updateSubject = (index: number, field: keyof SubjectDefinition, value: string | number) => {
    const updated = [...studyPlan];
    updated[index] = { ...updated[index], [field]: value };
    setStudyPlan(updated);
  };

  const removeSubject = (index: number) => {
    setStudyPlan(studyPlan.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Plan de Estudios</h2>
        <p className="text-gray-500 mt-1">
          Sube un archivo Excel con las asignaturas o ingrésalas manualmente.
        </p>
      </div>

      {mode === "upload" && studyPlan.length === 0 && (
        <div className="space-y-4">
          <ExcelDropzone
            onFileSelected={handleFileSelected}
            isProcessing={isProcessing}
          />
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
          <div className="text-center">
            <Button variant="link" onClick={() => setMode("manual")}>
              O ingresar manualmente
            </Button>
          </div>
        </div>
      )}

      {(mode === "manual" || studyPlan.length > 0) && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">
              <FileSpreadsheet className="inline h-5 w-5 mr-2" />
              Asignaturas ({studyPlan.length})
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => { setStudyPlan([]); setMode("upload"); }}>
                Cargar Excel
              </Button>
              <Button size="sm" onClick={addSubject} className="bg-green-700 hover:bg-green-800">
                <Plus className="h-4 w-4 mr-1" /> Agregar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {studyPlan.length === 0 ? (
              <p className="text-center text-gray-400 py-8">
                No hay asignaturas. Haz clic en &quot;Agregar&quot; para empezar.
              </p>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {studyPlan.map((subject, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-12 gap-2 items-end border rounded-lg p-3 bg-gray-50"
                  >
                    <div className="col-span-1">
                      <Label className="text-xs">Sem</Label>
                      <Input
                        type="number"
                        min={1}
                        max={12}
                        value={subject.semestre}
                        onChange={(e) => updateSubject(index, "semestre", parseInt(e.target.value) || 1)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="col-span-3">
                      <Label className="text-xs">Asignatura</Label>
                      <Input
                        value={subject.nombre}
                        onChange={(e) => updateSubject(index, "nombre", e.target.value)}
                        placeholder="Nombre..."
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="col-span-1">
                      <Label className="text-xs">Hrs</Label>
                      <Input
                        type="number"
                        min={1}
                        value={subject.horasSemanales}
                        onChange={(e) => updateSubject(index, "horasSemanales", parseInt(e.target.value) || 1)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="col-span-1">
                      <Label className="text-xs">Grp</Label>
                      <Input
                        type="number"
                        min={1}
                        value={subject.grupos}
                        onChange={(e) => updateSubject(index, "grupos", parseInt(e.target.value) || 1)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="col-span-3">
                      <Label className="text-xs">Tipo Docente</Label>
                      <Select
                        value={subject.tipoDocente}
                        onValueChange={(v) => updateSubject(index, "tipoDocente", v as TipoDocente)}
                      >
                        <SelectTrigger className="h-8 text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TIPOS_DOCENTE.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                              {t.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2">
                      <Label className="text-xs">Grado</Label>
                      <Input
                        type="number"
                        min={1}
                        max={subject.tipoDocente === "catedra" ? 10 : 26}
                        value={subject.grado}
                        onChange={(e) => updateSubject(index, "grado", parseInt(e.target.value) || 1)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSubject(index)}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {result && result.warnings.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm font-medium text-yellow-800 mb-1">Advertencias al importar:</p>
          <ul className="text-xs text-yellow-700 space-y-0.5">
            {result.warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
