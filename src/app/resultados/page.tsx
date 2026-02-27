"use client";

import { useVFPAStore } from "@/store/vfpa-store";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calculator } from "lucide-react";

export default function ResultadosPage() {
  const { results, programParams, studyPlan } = useVFPAStore();

  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Calculator className="h-16 w-16 text-gray-300 mx-auto" />
          <h2 className="text-xl font-bold text-gray-700">
            No hay resultados disponibles
          </h2>
          <p className="text-gray-500">
            Completa el wizard y ejecuta el cálculo de viabilidad.
          </p>
          <Link href="/estudio">
            <Button className="bg-green-700 hover:bg-green-800">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Ir al Estudio
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/estudio">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Estudio
            </Button>
          </Link>
        </div>
        <div className="text-sm text-gray-400">
          VFPA v{results.version} | {new Date(results.timestamp).toLocaleString("es-CO")}
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <DashboardShell
          output={results}
          programa={programParams}
          planEstudios={studyPlan}
        />
      </main>
    </div>
  );
}
