"use client";

import { useVFPAStore } from "@/store/vfpa-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCOP } from "@/lib/format";
import { CONSTANTS } from "@/data/constants";
import { Receipt } from "lucide-react";

export function StepGastosIndirectos() {
  const { gastosIndirectos, setGastosIndirectos } = useVFPAStore();

  const toggleConcept = (codigo: string) => {
    const conceptos = gastosIndirectos.conceptos.map((c) =>
      c.codigo === codigo ? { ...c, selected: !c.selected } : c
    );
    setGastosIndirectos({ conceptos });
  };

  const selectedCount = gastosIndirectos.conceptos.filter((c) => c.selected).length;
  const basePorPrograma = gastosIndirectos.totalEgresosJIC / (gastosIndirectos.totalProgramas + 1);

  const montoSemestralTotal = gastosIndirectos.conceptos
    .filter((c) => c.selected)
    .reduce((sum, c) => {
      let pct = c.porcentajeHistorico;
      if (c.aplicaInfraestructura) pct = pct / 3;
      return sum + Math.round((basePorPrograma * pct) / 2);
    }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Gastos Indirectos</h2>
        <p className="text-gray-500 mt-1">
          Conceptos presupuestales indirectos asignados al programa.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-green-700" />
            Parámetros Institucionales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Total Egresos JIC (anual)</Label>
              <Input
                type="number"
                value={gastosIndirectos.totalEgresosJIC}
                onChange={(e) =>
                  setGastosIndirectos({
                    totalEgresosJIC: parseInt(e.target.value) || 0,
                  })
                }
              />
              <p className="text-xs text-gray-500">
                Valor actual: {formatCOP(CONSTANTS.TOTAL_EGRESOS_JIC)}
              </p>
            </div>
            <div className="space-y-2">
              <Label>Total Programas JIC</Label>
              <Input
                type="number"
                value={gastosIndirectos.totalProgramas}
                onChange={(e) =>
                  setGastosIndirectos({
                    totalProgramas: parseInt(e.target.value) || 1,
                  })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Conceptos Presupuestales ({selectedCount} seleccionados)</CardTitle>
          <CardDescription>
            Selecciona los conceptos que aplican. Monto semestral estimado:{" "}
            <span className="font-bold text-green-700">{formatCOP(montoSemestralTotal)}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {gastosIndirectos.conceptos.map((concepto) => {
              let pct = concepto.porcentajeHistorico;
              if (concepto.aplicaInfraestructura) pct = pct / 3;
              const monto = Math.round((basePorPrograma * pct) / 2);

              return (
                <label
                  key={concepto.codigo}
                  className="flex items-center gap-3 p-3 rounded-lg border hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <Checkbox
                    checked={concepto.selected}
                    onCheckedChange={() => toggleConcept(concepto.codigo)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      <span className="text-gray-400 mr-2">{concepto.codigo}</span>
                      {concepto.nombre}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(concepto.porcentajeHistorico * 100).toFixed(1)}% histórico
                      {concepto.aplicaInfraestructura && " (infraestructura: aplica 1/3)"}
                    </p>
                  </div>
                  <span className="text-sm font-mono text-gray-600 whitespace-nowrap">
                    {formatCOP(monto)}/sem
                  </span>
                </label>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
