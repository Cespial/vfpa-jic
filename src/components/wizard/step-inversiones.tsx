"use client";

import { useVFPAStore } from "@/store/vfpa-store";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { InvestmentItem } from "@/types/investment";
import { CategoriaInversion } from "@/types/common";
import { CATEGORIAS_INVERSION } from "@/data/dropdowns";
import { formatCOP } from "@/lib/format";
import { Plus, Trash2, Building } from "lucide-react";

export function StepInversiones() {
  const { investmentItems, setInvestmentItems } = useVFPAStore();

  const addItem = () => {
    const newItem: InvestmentItem = {
      id: crypto.randomUUID(),
      categoria: "equipos",
      descripcion: "",
      montos: [0],
    };
    setInvestmentItems([...investmentItems, newItem]);
  };

  const updateItem = (index: number, updates: Partial<InvestmentItem>) => {
    const updated = [...investmentItems];
    updated[index] = { ...updated[index], ...updates };
    setInvestmentItems(updated);
  };

  const updateMonto = (itemIndex: number, periodoIndex: number, value: number) => {
    const updated = [...investmentItems];
    const montos = [...updated[itemIndex].montos];
    while (montos.length <= periodoIndex) montos.push(0);
    montos[periodoIndex] = value;
    updated[itemIndex] = { ...updated[itemIndex], montos };
    setInvestmentItems(updated);
  };

  const removeItem = (index: number) => {
    setInvestmentItems(investmentItems.filter((_, i) => i !== index));
  };

  const totalInversion = investmentItems.reduce(
    (sum, item) => sum + item.montos.reduce((s, m) => s + m, 0),
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Inversiones</h2>
        <p className="text-gray-500 mt-1">
          Inversiones requeridas en los primeros 12 periodos (opcional).
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5 text-green-700" />
              Ítems de Inversión ({investmentItems.length})
            </CardTitle>
            <CardDescription>
              Total: <span className="font-bold">{formatCOP(totalInversion)}</span>
            </CardDescription>
          </div>
          <Button size="sm" onClick={addItem} className="bg-green-700 hover:bg-green-800">
            <Plus className="h-4 w-4 mr-1" /> Agregar
          </Button>
        </CardHeader>
        <CardContent>
          {investmentItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 mb-2">No hay inversiones registradas.</p>
              <p className="text-sm text-gray-500">
                Este paso es opcional. Si el programa no requiere inversiones, continúa al siguiente paso.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {investmentItems.map((item, index) => (
                <div key={item.id} className="border rounded-lg p-4 bg-gray-50 space-y-3">
                  <div className="grid grid-cols-12 gap-3 items-end">
                    <div className="col-span-4">
                      <Label className="text-xs">Categoría</Label>
                      <Select
                        value={item.categoria}
                        onValueChange={(v) =>
                          updateItem(index, { categoria: v as CategoriaInversion })
                        }
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIAS_INVERSION.map((c) => (
                            <SelectItem key={c.value} value={c.value}>
                              {c.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-7">
                      <Label className="text-xs">Descripción</Label>
                      <Input
                        value={item.descripcion}
                        onChange={(e) =>
                          updateItem(index, { descripcion: e.target.value })
                        }
                        placeholder="Descripción de la inversión..."
                        className="h-9"
                      />
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(index)}
                        className="h-9 w-9 p-0 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs">Montos por Periodo (primeros 6)</Label>
                    <div className="grid grid-cols-6 gap-2 mt-1">
                      {Array.from({ length: 6 }, (_, pi) => (
                        <div key={pi}>
                          <p className="text-[10px] text-gray-400 mb-0.5">P{pi + 1}</p>
                          <Input
                            type="number"
                            min={0}
                            value={item.montos[pi] || 0}
                            onChange={(e) =>
                              updateMonto(index, pi, parseInt(e.target.value) || 0)
                            }
                            className="h-8 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
