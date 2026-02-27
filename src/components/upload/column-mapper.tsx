"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ColumnMapperProps {
  headers: string[];
  mapping: Record<string, string | null>;
  onMappingChange: (field: string, column: string | null) => void;
}

const REQUIRED_FIELDS = [
  { key: "semestre", label: "Semestre" },
  { key: "nombre", label: "Nombre Asignatura" },
  { key: "horasSemanales", label: "Horas Semanales" },
  { key: "grupos", label: "Grupos" },
  { key: "tipoDocente", label: "Tipo de Docente" },
  { key: "grado", label: "Grado / Escala" },
  { key: "creditos", label: "Créditos (opcional)" },
];

export function ColumnMapper({
  headers,
  mapping,
  onMappingChange,
}: ColumnMapperProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Asigna las columnas de tu archivo a los campos requeridos:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {REQUIRED_FIELDS.map((field) => (
          <div key={field.key} className="space-y-1.5">
            <Label htmlFor={field.key} className="text-sm">
              {field.label}
            </Label>
            <Select
              value={mapping[field.key] || ""}
              onValueChange={(val) =>
                onMappingChange(field.key, val || null)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar columna..." />
              </SelectTrigger>
              <SelectContent>
                {headers.map((h) => (
                  <SelectItem key={h} value={h}>
                    {h}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>
    </div>
  );
}
