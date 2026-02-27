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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminStaffMember } from "@/types/admin-cost";
import { CARGOS_ADMIN } from "@/data/dropdowns";
import { ADMIN_SALARIES } from "@/data/admin-salaries";
import { formatCOP } from "@/lib/format";
import { Plus, Trash2, UserCog } from "lucide-react";

export function StepPersonal() {
  const { adminStaff, setAdminStaff } = useVFPAStore();

  const addStaff = () => {
    const newMember: AdminStaffMember = {
      id: crypto.randomUUID(),
      cargo: "Profesional Universitario",
      cantidad: 1,
      dedicacionPct: 1.0,
      tipoEscala: "profesional_1",
    };
    setAdminStaff([...adminStaff, newMember]);
  };

  const updateStaff = (index: number, updates: Partial<AdminStaffMember>) => {
    const updated = [...adminStaff];
    updated[index] = { ...updated[index], ...updates };
    setAdminStaff(updated);
  };

  const removeStaff = (index: number) => {
    setAdminStaff(adminStaff.filter((_, i) => i !== index));
  };

  const handleCargoChange = (index: number, tipoEscala: string) => {
    const entry = ADMIN_SALARIES.find((s) => s.tipoEscala === tipoEscala);
    updateStaff(index, {
      tipoEscala,
      cargo: entry?.cargo || "",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Personal Administrativo</h2>
        <p className="text-gray-500 mt-1">
          Personal asignado al programa con su dedicación.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <UserCog className="h-5 w-5 text-green-700" />
            Personal ({adminStaff.length})
          </CardTitle>
          <Button size="sm" onClick={addStaff} className="bg-green-700 hover:bg-green-800">
            <Plus className="h-4 w-4 mr-1" /> Agregar
          </Button>
        </CardHeader>
        <CardContent>
          {adminStaff.length === 0 ? (
            <p className="text-center text-gray-400 py-8">
              No hay personal administrativo. Haz clic en &quot;Agregar&quot; para añadir.
            </p>
          ) : (
            <div className="space-y-3">
              {adminStaff.map((member, index) => {
                const salaryEntry = ADMIN_SALARIES.find(
                  (s) => s.tipoEscala === member.tipoEscala
                );
                return (
                  <div
                    key={member.id}
                    className="grid grid-cols-12 gap-3 items-end border rounded-lg p-3 bg-gray-50"
                  >
                    <div className="col-span-4">
                      <Label className="text-xs">Cargo</Label>
                      <Select
                        value={member.tipoEscala}
                        onValueChange={(v) => handleCargoChange(index, v)}
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {CARGOS_ADMIN.map((c) => (
                            <SelectItem key={c.value} value={c.value}>
                              {c.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2">
                      <Label className="text-xs">Cantidad</Label>
                      <Input
                        type="number"
                        min={0}
                        value={member.cantidad}
                        onChange={(e) =>
                          updateStaff(index, {
                            cantidad: parseInt(e.target.value) || 0,
                          })
                        }
                        className="h-9"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label className="text-xs">Dedicación %</Label>
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        value={Math.round(member.dedicacionPct * 100)}
                        onChange={(e) =>
                          updateStaff(index, {
                            dedicacionPct: (parseInt(e.target.value) || 0) / 100,
                          })
                        }
                        className="h-9"
                      />
                    </div>
                    <div className="col-span-3">
                      <Label className="text-xs">Salario Base</Label>
                      <p className="text-sm font-medium text-gray-700 h-9 flex items-center">
                        {salaryEntry ? formatCOP(salaryEntry.salarioMensual) : "-"}
                      </p>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeStaff(index)}
                        className="h-9 w-9 p-0 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
