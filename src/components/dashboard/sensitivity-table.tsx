"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SensitivityResult } from "@/types/study-output";
import { formatCOP, formatPercent } from "@/lib/format";

interface SensitivityTableProps {
  sensitivity: SensitivityResult[];
}

export function SensitivityTable({ sensitivity }: SensitivityTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Análisis de Sensibilidad</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Escenario</TableHead>
              <TableHead>Factor</TableHead>
              <TableHead className="text-right">VPN</TableHead>
              <TableHead className="text-right">TIR</TableHead>
              <TableHead className="text-right">Excedente</TableHead>
              <TableHead className="text-center">Viable</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sensitivity.map((s) => (
              <TableRow key={s.label}>
                <TableCell className="font-medium">{s.label}</TableCell>
                <TableCell>{(s.factor * 100).toFixed(0)}%</TableCell>
                <TableCell
                  className={`text-right font-mono ${
                    s.escenario.indicadores.vpn >= 0
                      ? "text-green-700"
                      : "text-red-700"
                  }`}
                >
                  {formatCOP(s.escenario.indicadores.vpn)}
                </TableCell>
                <TableCell className="text-right font-mono">
                  {s.escenario.indicadores.tir
                    ? formatPercent(s.escenario.indicadores.tir)
                    : "N/A"}
                </TableCell>
                <TableCell className="text-right font-mono">
                  {formatPercent(s.escenario.indicadores.excedentePct)}
                </TableCell>
                <TableCell className="text-center">
                  <Badge
                    variant={
                      s.escenario.indicadores.esViable
                        ? "default"
                        : "destructive"
                    }
                  >
                    {s.escenario.indicadores.esViable ? "SÍ" : "NO"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
