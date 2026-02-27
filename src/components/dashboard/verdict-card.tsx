"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FinancialIndicators } from "@/types/cash-flow";
import { formatCOP, formatPercent } from "@/lib/format";
import { CheckCircle2, XCircle } from "lucide-react";

interface VerdictCardProps {
  indicadores: FinancialIndicators;
}

export function VerdictCard({ indicadores }: VerdictCardProps) {
  const isViable = indicadores.esViable;

  return (
    <Card
      className={`border-2 ${
        isViable ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
      }`}
    >
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isViable ? (
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
            ) : (
              <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-10 w-10 text-red-600" />
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-gray-500">Veredicto</p>
              <h2
                className={`text-3xl font-bold ${
                  isViable ? "text-green-700" : "text-red-700"
                }`}
              >
                {isViable ? "VIABLE" : "INVIABLE"}
              </h2>
            </div>
          </div>
          <div className="text-right space-y-1">
            <p className="text-sm text-gray-500">VPN</p>
            <p
              className={`text-xl font-bold ${
                indicadores.vpn >= 0 ? "text-green-700" : "text-red-700"
              }`}
            >
              {formatCOP(indicadores.vpn)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
