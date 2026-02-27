import ExcelJS from "exceljs";
import { VFPAStudyOutput } from "@/types/study-output";
import { ProgramParams } from "@/types/study-input";
import { SubjectDefinition } from "@/types/faculty-cost";
import { formatPeriodo } from "@/lib/format";

export async function exportWorkbook(
  output: VFPAStudyOutput,
  programa: ProgramParams,
  planEstudios: SubjectDefinition[]
): Promise<void> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "VFPA - Politécnico JIC";
  workbook.created = new Date();

  const headerStyle: Partial<ExcelJS.Style> = {
    font: { bold: true, color: { argb: "FFFFFFFF" }, size: 11 },
    fill: { type: "pattern", pattern: "solid", fgColor: { argb: "FF1B5E20" } },
    alignment: { horizontal: "center", vertical: "middle" },
    border: {
      top: { style: "thin" },
      bottom: { style: "thin" },
      left: { style: "thin" },
      right: { style: "thin" },
    },
  };

  const currencyFormat = '"$"#,##0';

  // Sheet 1: RESUMEN
  const resumen = workbook.addWorksheet("RESUMEN");
  resumen.columns = [
    { header: "Indicador", key: "indicador", width: 35 },
    { header: "Valor", key: "valor", width: 25 },
  ];
  resumen.getRow(1).eachCell((cell) => Object.assign(cell, { style: headerStyle }));

  const base = output.cashFlow.escenarioBase;
  resumen.addRow({ indicador: "Programa", valor: programa.nombre });
  resumen.addRow({ indicador: "Facultad", valor: programa.facultad });
  resumen.addRow({ indicador: "Ubicación", valor: programa.ubicacion });
  resumen.addRow({ indicador: "Modalidad", valor: programa.modalidad });
  resumen.addRow({ indicador: "Nivel de Formación", valor: programa.nivelFormacion });
  resumen.addRow({ indicador: "Duración (semestres)", valor: programa.duracionSemestres });
  resumen.addRow({ indicador: "", valor: "" });
  resumen.addRow({ indicador: "VEREDICTO", valor: base.indicadores.esViable ? "VIABLE" : "INVIABLE" });
  resumen.addRow({ indicador: "VPN", valor: base.indicadores.vpn });
  resumen.addRow({ indicador: "TIR", valor: base.indicadores.tir ? `${(base.indicadores.tir * 100).toFixed(2)}%` : "N/A" });
  resumen.addRow({ indicador: "Punto de Equilibrio (estudiantes)", valor: base.indicadores.puntoEquilibrio });
  resumen.addRow({ indicador: "Excedente %", valor: `${(base.indicadores.excedentePct * 100).toFixed(1)}%` });
  resumen.addRow({ indicador: "Máximo Estudiantes", valor: output.enrollment.maxEstudiantes });
  resumen.addRow({ indicador: "Total Graduados", valor: output.enrollment.totalGraduados });

  // Sheet 2: PROYECCION ESTUDIANTES
  const est = workbook.addWorksheet("PROYECCION ESTUDIANTES");
  est.columns = [
    { header: "Periodo", key: "periodo", width: 18 },
    { header: "Nuevos", key: "nuevos", width: 12 },
    { header: "Acumulados", key: "acumulados", width: 14 },
    { header: "Desertores", key: "desertores", width: 12 },
    { header: "Graduados", key: "graduados", width: 12 },
    { header: "Netos", key: "netos", width: 12 },
    { header: "Matrícula $0", key: "matricula0", width: 14 },
    { header: "Pagantes", key: "pagantes", width: 12 },
  ];
  est.getRow(1).eachCell((cell) => Object.assign(cell, { style: headerStyle }));
  output.enrollment.periodos.forEach((p) => {
    est.addRow({
      periodo: formatPeriodo(p.periodo),
      nuevos: p.nuevos,
      acumulados: p.acumulados,
      desertores: p.desertores,
      graduados: p.graduados,
      netos: p.netos,
      matricula0: p.matricula0,
      pagantes: p.pagantes,
    });
  });

  // Sheet 3: ESTADO DE RESULTADOS
  const er = workbook.addWorksheet("ESTADO DE RESULTADOS");
  er.columns = [
    { header: "Periodo", key: "periodo", width: 18 },
    { header: "Ingresos", key: "ingresos", width: 18 },
    { header: "Costo Docentes", key: "costoDocentes", width: 18 },
    { header: "Costo Admin", key: "costoAdmin", width: 18 },
    { header: "Gastos Indirectos", key: "gastosIndirectos", width: 18 },
    { header: "Inversiones", key: "inversiones", width: 18 },
    { header: "Total Egresos", key: "totalEgresos", width: 18 },
    { header: "Flujo Neto", key: "flujoNeto", width: 18 },
  ];
  er.getRow(1).eachCell((cell) => Object.assign(cell, { style: headerStyle }));
  base.periodos.forEach((p) => {
    const row = er.addRow({
      periodo: formatPeriodo(p.periodo),
      ingresos: p.ingresos,
      costoDocentes: p.costoDocentes,
      costoAdmin: p.costoAdmin,
      gastosIndirectos: p.gastosIndirectos,
      inversiones: p.inversiones,
      totalEgresos: p.totalEgresos,
      flujoNeto: p.flujoNeto,
    });
    // Apply currency format
    for (let col = 2; col <= 8; col++) {
      const cell = row.getCell(col);
      cell.numFmt = currencyFormat;
    }
  });

  // Sheet 4: FLUJO DE CAJA
  const fc = workbook.addWorksheet("FLUJO DE CAJA");
  fc.columns = [
    { header: "Periodo", key: "periodo", width: 18 },
    { header: "Sin Transferencias", key: "sinTransf", width: 20 },
    { header: "Transferencias Parciales", key: "parcial", width: 22 },
    { header: "Transferencias Completas", key: "completo", width: 22 },
  ];
  fc.getRow(1).eachCell((cell) => Object.assign(cell, { style: headerStyle }));
  for (let i = 0; i < output.cashFlow.escenarios[0].periodos.length; i++) {
    const row = fc.addRow({
      periodo: formatPeriodo(i + 1),
      sinTransf: output.cashFlow.escenarios[0].periodos[i].flujoNeto,
      parcial: output.cashFlow.escenarios[1].periodos[i].flujoNeto,
      completo: output.cashFlow.escenarios[2].periodos[i].flujoNeto,
    });
    for (let col = 2; col <= 4; col++) {
      row.getCell(col).numFmt = currencyFormat;
    }
  }

  // Sheet 5: ANALISIS SENSIBILIDAD
  const sens = workbook.addWorksheet("ANALISIS SENSIBILIDAD");
  sens.columns = [
    { header: "Escenario", key: "escenario", width: 22 },
    { header: "Factor", key: "factor", width: 12 },
    { header: "VPN", key: "vpn", width: 20 },
    { header: "TIR", key: "tir", width: 12 },
    { header: "Excedente %", key: "excedente", width: 14 },
    { header: "Viable", key: "viable", width: 12 },
  ];
  sens.getRow(1).eachCell((cell) => Object.assign(cell, { style: headerStyle }));
  output.sensitivity.forEach((s) => {
    sens.addRow({
      escenario: s.label,
      factor: `${(s.factor * 100).toFixed(0)}%`,
      vpn: s.escenario.indicadores.vpn,
      tir: s.escenario.indicadores.tir ? `${(s.escenario.indicadores.tir * 100).toFixed(2)}%` : "N/A",
      excedente: `${(s.escenario.indicadores.excedentePct * 100).toFixed(1)}%`,
      viable: s.escenario.indicadores.esViable ? "SÍ" : "NO",
    });
  });

  // Sheet 6: PLAN DE ESTUDIOS
  const pe = workbook.addWorksheet("PLAN DE ESTUDIOS");
  pe.columns = [
    { header: "Semestre", key: "semestre", width: 12 },
    { header: "Asignatura", key: "nombre", width: 35 },
    { header: "Horas/Semana", key: "horas", width: 14 },
    { header: "Grupos", key: "grupos", width: 10 },
    { header: "Tipo Docente", key: "tipo", width: 14 },
    { header: "Grado", key: "grado", width: 10 },
    { header: "Créditos", key: "creditos", width: 10 },
  ];
  pe.getRow(1).eachCell((cell) => Object.assign(cell, { style: headerStyle }));
  planEstudios.forEach((s) => {
    pe.addRow({
      semestre: s.semestre,
      nombre: s.nombre,
      horas: s.horasSemanales,
      grupos: s.grupos,
      tipo: s.tipoDocente,
      grado: s.grado,
      creditos: s.creditos || "",
    });
  });

  // Generate and download
  const arrayBuffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([arrayBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `VFPA_${programa.nombre.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.xlsx`;
  a.click();
  URL.revokeObjectURL(url);
}
