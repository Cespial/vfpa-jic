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
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EnrollmentOutput } from "@/types/enrollment";
import { formatPeriodo } from "@/lib/format";

interface StudentProjectionChartProps {
  enrollment: EnrollmentOutput;
}

export function StudentProjectionChart({ enrollment }: StudentProjectionChartProps) {
  const data = enrollment.periodos.map((p) => ({
    name: `P${p.periodo}`,
    tooltip: formatPeriodo(p.periodo),
    Nuevos: p.nuevos,
    Netos: p.netos,
    Graduados: p.graduados,
    Pagantes: p.pagantes,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Proyección de Estudiantes</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              labelFormatter={(_, payload) => {
                if (payload && payload.length > 0) {
                  return payload[0]?.payload?.tooltip || '';
                }
                return '';
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="Nuevos"
              stroke="#16a34a"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="Netos"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="Graduados"
              stroke="#d97706"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="Pagantes"
              stroke="#7c3aed"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
