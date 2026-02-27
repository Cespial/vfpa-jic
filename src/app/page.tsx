"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FileSpreadsheet,
  Calculator,
  BarChart3,
  Download,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: FileSpreadsheet,
    title: "Carga tu Plan de Estudios",
    description:
      "Sube el Excel con las asignaturas o ingrésalas manualmente en la tabla editable.",
  },
  {
    icon: Calculator,
    title: "Configura Parámetros",
    description:
      "Define matrícula, personal administrativo, gastos e inversiones en un wizard de 7 pasos.",
  },
  {
    icon: BarChart3,
    title: "Dashboard Interactivo",
    description:
      "Visualiza VPN, TIR, flujo de caja, sensibilidad y el veredicto de viabilidad.",
  },
  {
    icon: Download,
    title: "Exporta Resultados",
    description:
      "Descarga el estudio completo en Excel (6 hojas) o PDF profesional.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Politécnico Colombiano Jaime Isaza Cadavid
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Viabilidad Financiera de{" "}
            <span className="text-green-700">Programas Académicos</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Automatiza el estudio de viabilidad financiera. Carga un plan de
            estudios, configura parámetros y obtén resultados con dashboard
            interactivo, exportable a Excel y PDF.
          </p>
          <Link href="/estudio">
            <Button size="lg" className="bg-green-700 hover:bg-green-800 text-lg px-8 py-6">
              Nuevo Estudio
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature) => (
            <Card key={feature.title} className="border-green-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <feature.icon className="h-10 w-10 text-green-700 mb-2" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 text-sm text-gray-400">
          VFPA v1.0.0 — Herramienta de cálculo sin base de datos
        </div>
      </div>
    </main>
  );
}
