"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FinancialIndicators } from "@/types/cash-flow";
import { EnrollmentOutput } from "@/types/enrollment";
import { formatCOP, formatPercent, formatNumber } from "@/lib/format";
import { TrendingUp, Target, Percent, Users } from "lucide-react";

interface MetricsRowProps {
  indicadores: FinancialIndicators;
  enrollment: EnrollmentOutput;
}

export function MetricsRow({ indicadores, enrollment }: MetricsRowProps) {
  const metrics = [
    {
      icon: TrendingUp,
      label: "TIR Social",
      value: indicadores.tir ? formatPercent(indicadores.tir) : "N/A",
      sublabel: "Tasa Interna de Retorno",
    },
    {
      icon: Target,
      label: "Punto de Equilibrio",
      value: indicadores.puntoEquilibrio === Infinity
        ? "N/A"
        : `${formatNumber(indicadores.puntoEquilibrio)} est.`,
      sublabel: "Estudiantes necesarios",
    },
    {
      icon: Percent,
      label: "Excedentes",
      value: formatPercent(indicadores.excedentePct),
      sublabel: "Margen sobre ingresos",
    },
    {
      icon: Users,
      label: "Max. Estudiantes",
      value: formatNumber(enrollment.maxEstudiantes),
      sublabel: `${formatNumber(enrollment.totalGraduados)} graduados proy.`,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-3">
              <metric.icon className="h-5 w-5 text-green-700 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">{metric.label}</p>
                <p className="text-lg font-bold text-gray-900">{metric.value}</p>
                <p className="text-xs text-gray-400">{metric.sublabel}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
