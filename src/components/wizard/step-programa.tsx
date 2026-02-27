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
import { Card, CardContent } from "@/components/ui/card";
import {
  UBICACIONES,
  MODALIDADES,
  NIVELES_FORMACION,
  FACULTADES,
} from "@/data/dropdowns";
import { Ubicacion, Modalidad, NivelFormacion } from "@/types/common";

export function StepPrograma() {
  const { programParams, setProgramParams } = useVFPAStore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Datos del Programa</h2>
        <p className="text-gray-500 mt-1">
          Información general del programa académico a evaluar.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="nombre">Nombre del Programa</Label>
              <Input
                id="nombre"
                value={programParams.nombre}
                onChange={(e) => setProgramParams({ nombre: e.target.value })}
                placeholder="Ej: Tecnología en Desarrollo de Software"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="facultad">Facultad</Label>
              <Select
                value={programParams.facultad}
                onValueChange={(v) => setProgramParams({ facultad: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar facultad..." />
                </SelectTrigger>
                <SelectContent>
                  {FACULTADES.map((f) => (
                    <SelectItem key={f.value} value={f.value}>
                      {f.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nivel">Nivel de Formación</Label>
              <Select
                value={programParams.nivelFormacion}
                onValueChange={(v) => setProgramParams({ nivelFormacion: v as NivelFormacion })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {NIVELES_FORMACION.map((n) => (
                    <SelectItem key={n.value} value={n.value}>
                      {n.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ubicacion">Ubicación</Label>
              <Select
                value={programParams.ubicacion}
                onValueChange={(v) => setProgramParams({ ubicacion: v as Ubicacion })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {UBICACIONES.map((u) => (
                    <SelectItem key={u.value} value={u.value}>
                      {u.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="modalidad">Modalidad</Label>
              <Select
                value={programParams.modalidad}
                onValueChange={(v) => setProgramParams({ modalidad: v as Modalidad })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MODALIDADES.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duracion">Duración (semestres)</Label>
              <Input
                id="duracion"
                type="number"
                min={1}
                max={12}
                value={programParams.duracionSemestres}
                onChange={(e) => setProgramParams({ duracionSemestres: parseInt(e.target.value) || 6 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditos">Total Créditos</Label>
              <Input
                id="creditos"
                type="number"
                min={1}
                value={programParams.creditos}
                onChange={(e) => setProgramParams({ creditos: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="anoInicio">Año de Inicio</Label>
              <Input
                id="anoInicio"
                type="number"
                min={2020}
                max={2040}
                value={programParams.anoInicio}
                onChange={(e) => setProgramParams({ anoInicio: parseInt(e.target.value) || new Date().getFullYear() })}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
