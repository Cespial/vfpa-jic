"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CashFlowOutput } from "@/types/cash-flow";
import { formatCOP } from "@/lib/format";

interface CashFlowChartProps {
  cashFlow: CashFlowOutput;
}

export function CashFlowChart({ cashFlow }: CashFlowChartProps) {
  const data = cashFlow.escenarios[0].periodos.map((_, i) => ({
    name: `P${i + 1}`,
    "Sin Transferencias": cashFlow.escenarios[0].periodos[i].flujoAcumulado,
    "Parciales": cashFlow.escenarios[1].periodos[i].flujoAcumulado,
    "Completas": cashFlow.escenarios[2].periodos[i].flujoAcumulado,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Flujo de Caja Acumulado (3 Escenarios)</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
            />
            <Tooltip formatter={(value) => formatCOP(Number(value))} />
            <Legend />
            <ReferenceLine y={0} stroke="#666" strokeDasharray="3 3" />
            <Line
              type="monotone"
              dataKey="Sin Transferencias"
              stroke="#dc2626"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="Parciales"
              stroke="#d97706"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="Completas"
              stroke="#16a34a"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
