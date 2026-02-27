"use client";

import { useVFPAStore } from "@/store/vfpa-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PERIODICIDADES } from "@/data/dropdowns";
import { Periodicidad } from "@/types/common";
import { Users } from "lucide-react";

export function StepMatricula() {
  const { enrollmentParams, setEnrollmentParams, programParams } = useVFPAStore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Matrícula y Estudiantes</h2>
        <p className="text-gray-500 mt-1">
          Parámetros de proyección de estudiantes, deserción y graduación.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-green-700" />
            Proyección de Estudiantes
          </CardTitle>
          <CardDescription>
            Estos valores se proyectan a 24 periodos semestrales (12 años)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Estudiantes Primera Cohorte</Label>
              <Input
                type="number"
                min={1}
                value={enrollmentParams.estudiantesPrimeraCohorte}
                onChange={(e) =>
                  setEnrollmentParams({
                    estudiantesPrimeraCohorte: parseInt(e.target.value) || 1,
                  })
                }
              />
              <p className="text-xs text-gray-500">Nuevos estudiantes por cohorte</p>
            </div>

            <div className="space-y-2">
              <Label>Periodicidad de Ingreso</Label>
              <Select
                value={enrollmentParams.periodicidad}
                onValueChange={(v) =>
                  setEnrollmentParams({ periodicidad: v as Periodicidad })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PERIODICIDADES.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tasa de Deserción (%)</Label>
              <Input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={(enrollmentParams.tasaDesercion * 100).toFixed(1)}
                onChange={(e) =>
                  setEnrollmentParams({
                    tasaDesercion: (parseFloat(e.target.value) || 0) / 100,
                  })
                }
              />
              <p className="text-xs text-gray-500">Porcentaje semestral (típico: 7%)</p>
            </div>

            <div className="space-y-2">
              <Label>Tasa de Graduación (%)</Label>
              <Input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={(enrollmentParams.tasaGraduacion * 100).toFixed(1)}
                onChange={(e) =>
                  setEnrollmentParams({
                    tasaGraduacion: (parseFloat(e.target.value) || 0) / 100,
                  })
                }
              />
              <p className="text-xs text-gray-500">Porcentaje de graduación (típico: 75%)</p>
            </div>

            <div className="space-y-2">
              <Label>Matrícula $0 (%)</Label>
              <Input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={(enrollmentParams.pctMatricula0 * 100).toFixed(1)}
                onChange={(e) =>
                  setEnrollmentParams({
                    pctMatricula0: (parseFloat(e.target.value) || 0) / 100,
                  })
                }
              />
              <p className="text-xs text-gray-500">Estudiantes con matrícula $0 (típico: 33%)</p>
            </div>

            <div className="space-y-2">
              <Label>Duración del Programa</Label>
              <Input
                type="number"
                value={programParams.duracionSemestres}
                disabled
                className="bg-gray-100"
              />
              <p className="text-xs text-gray-500">Definida en el paso anterior</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
