"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";
import { formatCOP, formatPercent, formatNumber } from "@/lib/format";
import { FileText } from "lucide-react";

interface NarrativeSectionProps {
  output: VFPAStudyOutput;
  programa: ProgramParams;
}

export function NarrativeSection({ output, programa }: NarrativeSectionProps) {
  const base = output.cashFlow.escenarioBase;
  const ind = base.indicadores;

  const vpnText = ind.vpn >= 0
    ? `positivo de ${formatCOP(ind.vpn)}`
    : `negativo de ${formatCOP(ind.vpn)}`;

  const tirText = ind.tir
    ? formatPercent(ind.tir)
    : "no calculable";

  const pessimistic = output.sensitivity.find((s) => s.factor === 0.75);
  const optimistic = output.sensitivity.find((s) => s.factor === 1.25);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="h-5 w-5 text-green-700" />
          Conclusiones
        </CardTitle>
      </CardHeader>
      <CardContent className="prose prose-sm max-w-none">
        <p>
          El programa <strong>{programa.nombre}</strong> de la{" "}
          <strong>{programa.facultad}</strong>, ofrecido en modalidad{" "}
          <strong>{programa.modalidad}</strong> en{" "}
          <strong>{programa.ubicacion}</strong>, con una duración de{" "}
          <strong>{programa.duracionSemestres} semestres</strong>, presenta un
          Valor Presente Neto (VPN) {vpnText}, lo que indica que el programa{" "}
          <strong>{ind.esViable ? "es financieramente viable" : "no es financieramente viable"}</strong>{" "}
          bajo las condiciones evaluadas.
        </p>

        <p>
          La Tasa Interna de Retorno Social es del <strong>{tirText}</strong>.
          El punto de equilibrio se alcanza con{" "}
          <strong>
            {ind.puntoEquilibrio === Infinity
              ? "un número no determinable de"
              : formatNumber(ind.puntoEquilibrio)}
          </strong>{" "}
          estudiantes por periodo. La proyección indica un máximo de{" "}
          <strong>{formatNumber(output.enrollment.maxEstudiantes)}</strong>{" "}
          estudiantes simultáneos y un total de{" "}
          <strong>{formatNumber(output.enrollment.totalGraduados)}</strong>{" "}
          graduados en la ventana de evaluación de 24 periodos.
        </p>

        <p>
          El margen de excedentes sobre ingresos es del{" "}
          <strong>{formatPercent(ind.excedentePct)}</strong>.
          {ind.excedentePct > 0.1
            ? " Este margen es saludable y permite absorber variaciones."
            : ind.excedentePct > 0
            ? " Este margen es ajustado y requiere monitoreo."
            : " El programa genera pérdidas operativas."}
        </p>

        {pessimistic && optimistic && (
          <p>
            En el análisis de sensibilidad, el escenario pesimista (-25%
            estudiantes) muestra un VPN de{" "}
            <strong>{formatCOP(pessimistic.escenario.indicadores.vpn)}</strong>{" "}
            ({pessimistic.escenario.indicadores.esViable ? "viable" : "inviable"}),
            mientras que el escenario optimista (+25% estudiantes) arroja un VPN de{" "}
            <strong>{formatCOP(optimistic.escenario.indicadores.vpn)}</strong>{" "}
            ({optimistic.escenario.indicadores.esViable ? "viable" : "inviable"}).
          </p>
        )}
      </CardContent>
    </Card>
  );
}
