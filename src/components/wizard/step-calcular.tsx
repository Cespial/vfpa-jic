"use client";

import { useRouter } from "next/navigation";
import { useVFPAStore } from "@/store/vfpa-store";
import { useCalculation } from "@/hooks/use-calculation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Calculator,
  FileSpreadsheet,
  GraduationCap,
  Users,
  UserCog,
  Receipt,
  Building,
  AlertCircle,
} from "lucide-react";

export function StepCalcular() {
  const router = useRouter();
  const store = useVFPAStore();
  const { calculate, isCalculating, error } = useCalculation();

  const handleCalculate = () => {
    const result = calculate();
    if (result) {
      router.push("/resultados");
    }
  };

  const summaryItems = [
    {
      icon: FileSpreadsheet,
      label: "Plan de Estudios",
      value: `${store.studyPlan.length} asignaturas`,
      ok: store.studyPlan.length > 0,
    },
    {
      icon: GraduationCap,
      label: "Programa",
      value: store.programParams.nombre || "Sin nombre",
      ok: !!store.programParams.nombre,
    },
    {
      icon: Users,
      label: "Estudiantes/Cohorte",
      value: `${store.enrollmentParams.estudiantesPrimeraCohorte} (${store.enrollmentParams.periodicidad})`,
      ok: store.enrollmentParams.estudiantesPrimeraCohorte > 0,
    },
    {
      icon: UserCog,
      label: "Personal Admin",
      value: `${store.adminStaff.length} cargos`,
      ok: true,
    },
    {
      icon: Receipt,
      label: "Gastos Indirectos",
      value: `${store.gastosIndirectos.conceptos.filter((c) => c.selected).length} conceptos`,
      ok: true,
    },
    {
      icon: Building,
      label: "Inversiones",
      value: `${store.investmentItems.length} ítems`,
      ok: true,
    },
  ];

  const canCalculate = store.studyPlan.length > 0 && !!store.programParams.nombre;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Calcular Viabilidad</h2>
        <p className="text-gray-500 mt-1">
          Revisa el resumen y ejecuta el estudio de viabilidad financiera.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumen de Datos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {summaryItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">{item.value}</span>
                  <Badge variant={item.ok ? "default" : "destructive"} className="text-xs">
                    {item.ok ? "OK" : "Pendiente"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Switch
                checked={store.config.excelCompatMode}
                onCheckedChange={store.setExcelCompatMode}
              />
              <Label className="text-sm">Modo compatibilidad Excel</Label>
            </div>
            <p className="text-xs text-gray-500 max-w-xs text-right">
              Reproduce el comportamiento exacto del Excel original (incluye bugs conocidos)
            </p>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800">Error en el cálculo</p>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="text-center">
        <Button
          size="lg"
          onClick={handleCalculate}
          disabled={!canCalculate || isCalculating}
          className="bg-green-700 hover:bg-green-800 text-lg px-12 py-6"
        >
          {isCalculating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
              Calculando...
            </>
          ) : (
            <>
              <Calculator className="mr-2 h-5 w-5" />
              Calcular Viabilidad
            </>
          )}
        </Button>
        {!canCalculate && (
          <p className="text-sm text-gray-500 mt-2">
            Completa al menos el plan de estudios y el nombre del programa.
          </p>
        )}
      </div>
    </div>
  );
}
