"use client";

import { SubjectDefinition } from "@/types/faculty-cost";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface ExcelPreviewTableProps {
  subjects: SubjectDefinition[];
  warnings?: string[];
}

export function ExcelPreviewTable({ subjects, warnings }: ExcelPreviewTableProps) {
  return (
    <div className="space-y-4">
      {warnings && warnings.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm font-medium text-yellow-800 mb-1">Advertencias:</p>
          <ul className="text-xs text-yellow-700 space-y-0.5">
            {warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="border rounded-lg overflow-auto max-h-[400px]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">Semestre</TableHead>
              <TableHead>Asignatura</TableHead>
              <TableHead className="w-24">Horas/Sem</TableHead>
              <TableHead className="w-20">Grupos</TableHead>
              <TableHead className="w-24">Tipo</TableHead>
              <TableHead className="w-20">Grado</TableHead>
              <TableHead className="w-20">Créditos</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subjects.map((s, i) => (
              <TableRow key={i}>
                <TableCell>{s.semestre}</TableCell>
                <TableCell className="font-medium">{s.nombre}</TableCell>
                <TableCell>{s.horasSemanales}</TableCell>
                <TableCell>{s.grupos}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      s.tipoDocente === "regular"
                        ? "default"
                        : s.tipoDocente === "ocasional"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {s.tipoDocente}
                  </Badge>
                </TableCell>
                <TableCell>{s.grado}</TableCell>
                <TableCell>{s.creditos || "-"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="text-sm text-gray-500">
        {subjects.length} asignaturas encontradas
      </p>
    </div>
  );
}
