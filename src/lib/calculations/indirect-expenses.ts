import { IndirectExpensesInput, IndirectExpensesOutput, IndirectExpensesPeriodData } from "@/types/indirect-expenses";
import { NUM_PERIODOS } from "@/types/common";

export function calculateIndirectExpenses(input: IndirectExpensesInput): IndirectExpensesOutput {
  const { totalEgresosJIC, totalProgramas, conceptos } = input;

  // Base amount per program per semester
  const basePorPrograma = totalEgresosJIC / (totalProgramas + 1);

  // Calculate semester amount for each selected concept
  const conceptosActivos = conceptos.filter((c) => c.selected);

  const montoSemestral = conceptosActivos.reduce((sum, concepto) => {
    let pct = concepto.porcentajeHistorico;
    // Infrastructure concepts only apply 1/3 of the percentage
    if (concepto.aplicaInfraestructura) {
      pct = pct / 3;
    }
    const monto = concepto.montoOverride ?? Math.round((basePorPrograma * pct) / 2);
    return sum + monto;
  }, 0);

  const periodos: IndirectExpensesPeriodData[] = [];
  let costoTotalProyeccion = 0;

  for (let p = 1; p <= NUM_PERIODOS; p++) {
    const desglose = conceptosActivos.map((concepto) => {
      let pct = concepto.porcentajeHistorico;
      if (concepto.aplicaInfraestructura) {
        pct = pct / 3;
      }
      const monto = concepto.montoOverride ?? Math.round((basePorPrograma * pct) / 2);
      return {
        concepto: concepto.nombre,
        monto,
      };
    });

    const montoTotal = desglose.reduce((sum, d) => sum + d.monto, 0);
    costoTotalProyeccion += montoTotal;

    periodos.push({
      periodo: p,
      montoTotal,
      desglose,
    });
  }

  return { periodos, costoTotalProyeccion, montoSemestral };
}
