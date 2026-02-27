"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { ScenarioResult } from "@/types/cash-flow";
import { FacultyCostOutput } from "@/types/faculty-cost";
import { formatCOP, formatPeriodo } from "@/lib/format";

interface DetailTablesProps {
  escenario: ScenarioResult;
  facultyCost: FacultyCostOutput;
}

function CollapsibleSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
            <CardTitle className="text-lg flex items-center gap-2">
              {open ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              {title}
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent>{children}</CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}

export function DetailTables({ escenario, facultyCost }: DetailTablesProps) {
  return (
    <div className="space-y-4">
      <CollapsibleSection title="Estado de Resultados por Periodo">
        <div className="overflow-auto max-h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="sticky left-0 bg-white">Periodo</TableHead>
                <TableHead className="text-right">Ingresos</TableHead>
                <TableHead className="text-right">Docentes</TableHead>
                <TableHead className="text-right">Admin</TableHead>
                <TableHead className="text-right">Indirectos</TableHead>
                <TableHead className="text-right">Inversiones</TableHead>
                <TableHead className="text-right">Total Egresos</TableHead>
                <TableHead className="text-right">Flujo Neto</TableHead>
                <TableHead className="text-right">Acumulado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {escenario.periodos.map((p) => (
                <TableRow key={p.periodo}>
                  <TableCell className="sticky left-0 bg-white font-medium">
                    {formatPeriodo(p.periodo)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCOP(p.ingresos)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCOP(p.costoDocentes)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCOP(p.costoAdmin)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCOP(p.gastosIndirectos)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCOP(p.inversiones)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-medium">
                    {formatCOP(p.totalEgresos)}
                  </TableCell>
                  <TableCell
                    className={`text-right font-mono text-sm font-medium ${
                      p.flujoNeto >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {formatCOP(p.flujoNeto)}
                  </TableCell>
                  <TableCell
                    className={`text-right font-mono text-sm ${
                      p.flujoAcumulado >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {formatCOP(p.flujoAcumulado)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Desglose Costos Docentes por Periodo">
        <div className="overflow-auto max-h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="sticky left-0 bg-white">Periodo</TableHead>
                <TableHead className="text-right">Asignaturas</TableHead>
                <TableHead className="text-right">Costo Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {facultyCost.periodos.map((p) => (
                <TableRow key={p.periodo}>
                  <TableCell className="sticky left-0 bg-white font-medium">
                    {formatPeriodo(p.periodo)}
                  </TableCell>
                  <TableCell className="text-right">{p.numAsignaturas}</TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCOP(p.costoDocentes)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CollapsibleSection>
    </div>
  );
}
