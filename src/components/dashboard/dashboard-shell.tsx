"use client";

import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";
import { SubjectDefinition } from "@/types/faculty-cost";
import { VerdictCard } from "./verdict-card";
import { MetricsRow } from "./metrics-row";
import { StudentProjectionChart } from "./student-projection-chart";
import { RevenueCostsChart } from "./revenue-costs-chart";
import { CashFlowChart } from "./cash-flow-chart";
import { SensitivityTable } from "./sensitivity-table";
import { DetailTables } from "./detail-tables";
import { NarrativeSection } from "./narrative-section";
import { ExportToolbar } from "./export-toolbar";

interface DashboardShellProps {
  output: VFPAStudyOutput;
  programa: ProgramParams;
  planEstudios: SubjectDefinition[];
}

export function DashboardShell({ output, programa, planEstudios }: DashboardShellProps) {
  const base = output.cashFlow.escenarioBase;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Resultados: {programa.nombre}
          </h1>
          <p className="text-sm text-gray-500">
            {programa.ubicacion} | {programa.modalidad} | {programa.nivelFormacion} |{" "}
            {programa.duracionSemestres} semestres
          </p>
        </div>
        <ExportToolbar output={output} programa={programa} planEstudios={planEstudios} />
      </div>

      <VerdictCard indicadores={base.indicadores} />

      <MetricsRow indicadores={base.indicadores} enrollment={output.enrollment} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StudentProjectionChart enrollment={output.enrollment} />
        <RevenueCostsChart escenario={base} />
      </div>

      <CashFlowChart cashFlow={output.cashFlow} />

      <SensitivityTable sensitivity={output.sensitivity} />

      <DetailTables escenario={base} facultyCost={output.facultyCost} />

      <NarrativeSection output={output} programa={programa} />
    </div>
  );
}
