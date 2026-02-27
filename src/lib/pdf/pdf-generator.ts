import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";
import { formatCOP, formatPercent, formatPeriodo } from "@/lib/format";

export function generatePdf(
  output: VFPAStudyOutput,
  programa: ProgramParams
): void {
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const base = output.cashFlow.escenarioBase;

  // Cover page
  doc.setFontSize(24);
  doc.setTextColor(27, 94, 32);
  doc.text("Estudio de Viabilidad Financiera", pageWidth / 2, 60, { align: "center" });
  doc.setFontSize(18);
  doc.setTextColor(0, 0, 0);
  doc.text(programa.nombre, pageWidth / 2, 80, { align: "center" });
  doc.setFontSize(12);
  doc.text(`Facultad: ${programa.facultad}`, pageWidth / 2, 95, { align: "center" });
  doc.text(`${programa.ubicacion} - ${programa.modalidad}`, pageWidth / 2, 105, { align: "center" });
  doc.text(`Nivel: ${programa.nivelFormacion}`, pageWidth / 2, 115, { align: "center" });
  doc.text(`Duración: ${programa.duracionSemestres} semestres`, pageWidth / 2, 125, { align: "center" });

  doc.setFontSize(14);
  const veredicto = base.indicadores.esViable ? "VIABLE" : "INVIABLE";
  doc.setTextColor(base.indicadores.esViable ? 27 : 183, base.indicadores.esViable ? 94 : 28, base.indicadores.esViable ? 32 : 28);
  doc.text(`VEREDICTO: ${veredicto}`, pageWidth / 2, 150, { align: "center" });

  doc.setTextColor(100, 100, 100);
  doc.setFontSize(10);
  doc.text(`Generado: ${new Date().toLocaleDateString("es-CO")}`, pageWidth / 2, 170, { align: "center" });
  doc.text(`VFPA v${output.version}`, pageWidth / 2, 178, { align: "center" });

  // Page 2: Executive Summary
  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(27, 94, 32);
  doc.text("Resumen Ejecutivo", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [["Indicador", "Valor"]],
    body: [
      ["VPN (Valor Presente Neto)", formatCOP(base.indicadores.vpn)],
      ["TIR (Tasa Interna de Retorno)", base.indicadores.tir ? formatPercent(base.indicadores.tir) : "N/A"],
      ["Punto de Equilibrio", `${base.indicadores.puntoEquilibrio} estudiantes`],
      ["Excedente", formatPercent(base.indicadores.excedentePct)],
      ["Máximo Estudiantes", String(output.enrollment.maxEstudiantes)],
      ["Total Graduados (proyección)", String(output.enrollment.totalGraduados)],
    ],
    headStyles: { fillColor: [27, 94, 32] },
    styles: { fontSize: 10 },
  });

  // Page 3: Student Projection
  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(27, 94, 32);
  doc.text("Proyección de Estudiantes", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [["Periodo", "Nuevos", "Netos", "Desertores", "Graduados", "Pagantes"]],
    body: output.enrollment.periodos.map((p) => [
      formatPeriodo(p.periodo),
      String(p.nuevos),
      String(p.netos),
      String(p.desertores),
      String(p.graduados),
      String(p.pagantes),
    ]),
    headStyles: { fillColor: [27, 94, 32] },
    styles: { fontSize: 8 },
  });

  // Page 4: Income Statement
  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(27, 94, 32);
  doc.text("Estado de Resultados", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [["Periodo", "Ingresos", "Egresos", "Flujo Neto", "Acumulado"]],
    body: base.periodos.map((p) => [
      formatPeriodo(p.periodo),
      formatCOP(p.ingresos),
      formatCOP(p.totalEgresos),
      formatCOP(p.flujoNeto),
      formatCOP(p.flujoAcumulado),
    ]),
    headStyles: { fillColor: [27, 94, 32] },
    styles: { fontSize: 8 },
  });

  // Page 5: Sensitivity Analysis
  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(27, 94, 32);
  doc.text("Análisis de Sensibilidad", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [["Escenario", "VPN", "TIR", "Excedente %", "Viable"]],
    body: output.sensitivity.map((s) => [
      s.label,
      formatCOP(s.escenario.indicadores.vpn),
      s.escenario.indicadores.tir ? formatPercent(s.escenario.indicadores.tir) : "N/A",
      formatPercent(s.escenario.indicadores.excedentePct),
      s.escenario.indicadores.esViable ? "SÍ" : "NO",
    ]),
    headStyles: { fillColor: [27, 94, 32] },
    styles: { fontSize: 10 },
  });

  // Download
  doc.save(`VFPA_${programa.nombre.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.pdf`);
}
