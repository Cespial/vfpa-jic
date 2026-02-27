"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScenarioResult } from "@/types/cash-flow";
import { formatCOP } from "@/lib/format";

interface RevenueCostsChartProps {
  escenario: ScenarioResult;
}

export function RevenueCostsChart({ escenario }: RevenueCostsChartProps) {
  const data = escenario.periodos.map((p) => ({
    name: `P${p.periodo}`,
    Ingresos: p.ingresos,
    Egresos: p.totalEgresos,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Ingresos vs Costos</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `$${(v / 1_000_000).toFixed(0)}M`}
            />
            <Tooltip
              formatter={(value) => formatCOP(Number(value))}
            />
            <Legend />
            <Bar dataKey="Ingresos" fill="#16a34a" radius={[2, 2, 0, 0]} />
            <Bar dataKey="Egresos" fill="#dc2626" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
